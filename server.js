/* Tunehaven Full-Stack Server (Zero-dependency Node.js HTTP + PBKDF2 Auth + JSON Database) */
const http = require('http');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const PORT = Number(process.env.PORT || 8000);
const ROOT = __dirname;
const DATA_DIR = path.join(ROOT, 'data');
const DB_FILE = path.join(DATA_DIR, 'db.json');

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml'
};

function ensureDb() {
  if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
  if (!fs.existsSync(DB_FILE)) fs.writeFileSync(DB_FILE, JSON.stringify({ users: {}, sessions: {} }, null, 2));
}

function readDb() {
  ensureDb();
  try { return JSON.parse(fs.readFileSync(DB_FILE, 'utf8')); }
  catch { return { users: {}, sessions: {} }; }
}

function writeDb(db) {
  ensureDb();
  fs.writeFileSync(DB_FILE, JSON.stringify(db, null, 2));
}

function hashPassword(password, salt) {
  return crypto.pbkdf2Sync(String(password), String(salt), 120000, 32, 'sha256').toString('hex');
}

function sendJson(res, status, payload) {
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store'
  });
  res.end(JSON.stringify(payload));
}

function parseBody(req) {
  return new Promise((resolve, reject) => {
    let raw = '';
    req.on('data', chunk => {
      raw += chunk;
      if (raw.length > 2 * 1024 * 1024) { reject(new Error('Payload too large')); req.destroy(); }
    });
    req.on('end', () => {
      try { resolve(raw ? JSON.parse(raw) : {}); }
      catch { reject(new Error('Invalid JSON')); }
    });
    req.on('error', reject);
  });
}

function getSessionUser(req, db) {
  const auth = req.headers.authorization || '';
  const token = auth.startsWith('Bearer ') ? auth.slice(7).trim() : '';
  const email = db.sessions[token];
  if (!email || !db.users[email]) return null;
  return { email, user: db.users[email], token };
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
  const pathname = decodeURIComponent(url.pathname);

  if (pathname === '/api/health' && req.method === 'GET') {
    const db = readDb();
    return sendJson(res, 200, { ok: true, mode: 'fullstack-node', usersCount: Object.keys(db.users).length });
  }

  if (pathname === '/api/auth/register' && req.method === 'POST') {
    try {
      const body = await parseBody(req);
      const email = String(body.email || '').trim().toLowerCase();
      const name = String(body.name || '').trim() || email.split('@')[0];
      const username = String(body.username || email.split('@')[0]).trim().toLowerCase().replace(/[^a-z0-9_.-]/g, '').slice(0, 24) || 'listener';
      const password = String(body.password || '');
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return sendJson(res, 400, { error: 'Please enter a valid email / Gmail address.' });
      if (password.length < 6) return sendJson(res, 400, { error: 'Password must be at least 6 characters.' });

      const db = readDb();
      if (db.users[email]) return sendJson(res, 409, { error: 'An account with this email already exists. Please sign in.' });

      const salt = crypto.randomBytes(16).toString('hex');
      const token = crypto.randomBytes(24).toString('hex');
      db.users[email] = {
        email,
        name,
        username,
        salt,
        hash: hashPassword(password, salt),
        createdAt: new Date().toISOString(),
        data: body.initialData || null
      };
      db.sessions[token] = email;
      writeDb(db);
      return sendJson(res, 201, { token, user: { id: email, email, name, username }, data: db.users[email].data });
    } catch (e) {
      return sendJson(res, 400, { error: e.message });
    }
  }

  if (pathname === '/api/auth/login' && req.method === 'POST') {
    try {
      const body = await parseBody(req);
      const loginId = String(body.email || body.identifier || '').trim().toLowerCase();
      const password = String(body.password || '');
      const db = readDb();
      const match = db.users[loginId] || Object.values(db.users).find(u => u.username === loginId);
      if (!match || match.hash !== hashPassword(password, match.salt)) {
        return sendJson(res, 401, { error: 'Invalid email/username or password.' });
      }
      const token = crypto.randomBytes(24).toString('hex');
      db.sessions[token] = match.email;
      writeDb(db);
      return sendJson(res, 200, {
        token,
        user: { id: match.email, email: match.email, name: match.name, username: match.username },
        data: match.data
      });
    } catch (e) {
      return sendJson(res, 400, { error: e.message });
    }
  }

  if (pathname === '/api/auth/me' && req.method === 'GET') {
    const db = readDb();
    const sess = getSessionUser(req, db);
    if (!sess) return sendJson(res, 401, { error: 'Unauthorized' });
    const { email, name, username, data } = sess.user;
    return sendJson(res, 200, { user: { id: email, email, name, username }, data });
  }

  if (pathname === '/api/auth/logout' && req.method === 'POST') {
    const db = readDb();
    const sess = getSessionUser(req, db);
    if (sess) { delete db.sessions[sess.token]; writeDb(db); }
    return sendJson(res, 200, { ok: true });
  }

  if (pathname === '/api/user/data' && req.method === 'PUT') {
    try {
      const db = readDb();
      const sess = getSessionUser(req, db);
      if (!sess) return sendJson(res, 401, { error: 'Unauthorized' });
      const body = await parseBody(req);
      sess.user.data = body.data || sess.user.data;
      sess.user.updatedAt = new Date().toISOString();
      writeDb(db);
      return sendJson(res, 200, { ok: true, updatedAt: sess.user.updatedAt });
    } catch (e) {
      return sendJson(res, 400, { error: e.message });
    }
  }

  // Static files
  const rel = pathname === '/' ? 'index.html' : pathname.replace(/^\/+/, '');
  const full = path.normalize(path.join(ROOT, rel));
  if (!full.startsWith(ROOT) || full.startsWith(DATA_DIR) || path.basename(full) === 'server.js' || path.basename(full) === 'server.py') {
    res.writeHead(403); return res.end('Forbidden');
  }
  fs.readFile(full, (err, content) => {
    if (err) { res.writeHead(404); return res.end('Not found'); }
    const ext = path.extname(full).toLowerCase();
    res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' });
    res.end(content);
  });
});

server.listen(PORT, () => {
  console.log(`Tunehaven Full-Stack Server running at http://localhost:${PORT}`);
});
