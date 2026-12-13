/* Tunehaven × Meld Global Edition: Full-Stack Email Auth, 18+ Languages, App Import, Synced Lyrics, 10-Band EQ & Downloads */
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const store = {
  get(k, d) { try { return JSON.parse(localStorage.getItem('tunehaven.' + k)) ?? d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem('tunehaven.' + k, JSON.stringify(v)); } catch {} }
};

const API = 'https://api.audius.co/v1';
const API_KEY = ''; // optional: paste your free key from https://api.audius.co/plans
const ITUNES = 'https://itunes.apple.com';
const inPreview = !!window.claude || /claudeusercontent|claude\.ai/.test(location.hostname);

const P = {
  home: '<path d="M3 11l9-8 9 8v10h-6v-6H9v6H3z"/>',
  world: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c5 5 5 13 0 18M12 3c-5 5-5 13 0 18"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="M21 21l-5-5"/>',
  lib: '<path d="M4 4v16M9 4v16M14 5l5 15"/>',
  play: '<path d="M8 5l11 7-11 7z" fill="currentColor"/>',
  pause: '<path d="M8 5v14M16 5v14" stroke-width="3.6"/>',
  next: '<path d="M6 5l9 7-9 7zM18 5v14"/>',
  prev: '<path d="M18 5l-9 7 9 7zM6 5v14"/>',
  shuf: '<path d="M3 7h3c6 0 6 10 12 10h3M3 17h3c6 0 6-10 12-10h3"/>',
  rep: '<path d="M17 3l4 4-4 4M3 11V9a2 2 0 012-2h16M7 21l-4-4 4-4M21 13v2a2 2 0 01-2 2H3"/>',
  heart: '<path d="M12 20S3 14.5 3 8.5A4.5 4.5 0 0112 6a4.5 4.5 0 019 2.5C21 14.5 12 20 12 20z"/>',
  x: '<path d="M6 6l12 12M18 6L6 18"/>',
  out: '<path d="M10 4H4v16h6M15 8l4 4-4 4M19 12H9"/>',
  stats: '<path d="M4 20V12M10 20V6M16 20v-9M21 20V3"/>',
  hist: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  gear: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1L7 17M17 7l2.1-2.1"/>',
  more: '<circle cx="12" cy="5" r="1.4" fill="currentColor"/><circle cx="12" cy="12" r="1.4" fill="currentColor"/><circle cx="12" cy="19" r="1.4" fill="currentColor"/>',
  pin: '<path d="M12 17v5M9 4h6l1 6 3 3H5l3-3 1-6z"/>',
  queue: '<path d="M4 6h16M4 12h12M4 18h8M17 14l4 2.5-4 2.5z"/>',
  lyrics: '<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',
  eq: '<path d="M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"/>',
  chevdown: '<path d="M6 9l6 6 6-6"/>',
  folder: '<path d="M3 7a2 2 0 012-2h4l2 2h8a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2z"/>',
  download: '<path d="M12 3v12M7 10l5 5 5-5M4 19h16"/>',
  share: '<circle cx="18" cy="5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="19" r="2.5"/><path d="M8.2 11l7.6-4.7M8.2 13l7.6 4.7"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>'
};
const ic = n => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${P[n] || ''}</svg>`;
const fmt = s => isFinite(s) && s > 0 ? `${s / 60 | 0}:${String(s % 60 | 0).padStart(2, '0')}` : '0:00';
const hashSeed = str => [...String(str || 'th')].reduce((a, c) => (a * 31 + c.charCodeAt(0)) % 999983, 17);

let toastTimer = 0;
function toast(msg) {
  const el = $('#toast');
  if (!el) return;
  el.textContent = msg;
  el.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { el.hidden = true; }, 2400);
}

/* ---------- World Languages Catalog (18+ Languages) ---------- */
const LANGUAGES = [
  { id: 'all',        name: 'All Languages',  query: 'top world hits',   hue: 340, region: 'Worldwide Mix' },
  { id: 'english',    name: 'English',        query: 'english pop hits', hue: 210, region: 'Global Pop & Indie' },
  { id: 'hindi',      name: 'Hindi',          query: 'hindi bollywood',  hue: 26,  region: 'India' },
  { id: 'tamil',      name: 'Tamil',          query: 'tamil hits',       hue: 15,  region: 'South India' },
  { id: 'telugu',     name: 'Telugu',         query: 'telugu songs',     hue: 38,  region: 'Tollywood' },
  { id: 'punjabi',    name: 'Punjabi',        query: 'punjabi hits',     hue: 48,  region: 'Punjab & Global' },
  { id: 'korean',     name: 'Korean',         query: 'kpop hits',        hue: 318, region: 'Seoul / K-Pop' },
  { id: 'japanese',   name: 'Japanese',       query: 'jpop anime city pop', hue: 235, region: 'Tokyo / J-Pop' },
  { id: 'spanish',    name: 'Spanish',        query: 'latin reggaeton',  hue: 4,   region: 'Latin America & Spain' },
  { id: 'arabic',     name: 'Arabic',         query: 'arabic pop',       hue: 42,  region: 'Middle East & North Africa' },
  { id: 'portuguese', name: 'Portuguese',     query: 'brazilian funk sertanejo', hue: 140, region: 'Brazil & Portugal' },
  { id: 'french',     name: 'French',         query: 'french pop chansons', hue: 262, region: 'France & Francophone' },
  { id: 'german',     name: 'German',         query: 'german pop electronic', hue: 195, region: 'Germany & Austria' },
  { id: 'afrobeats',  name: 'Afrobeats',      query: 'afrobeats amapiano', hue: 95,  region: 'Nigeria, Ghana & South Africa' },
  { id: 'mandarin',   name: 'Mandarin',       query: 'cpop mandopop',    hue: 355, region: 'East Asia' },
  { id: 'turkish',    name: 'Turkish',        query: 'turkish pop',      hue: 10,  region: 'Turkey' },
  { id: 'indonesian', name: 'Indonesian',     query: 'indonesian pop',   hue: 175, region: 'Southeast Asia' },
  { id: 'italian',    name: 'Italian',        query: 'italian pop',      hue: 155, region: 'Italy' },
  { id: 'instrumental', name: 'Instrumental', query: 'lofi chill beats', hue: 275, region: 'Study & Focus' }
];
const LANG_MAP = new Map(LANGUAGES.map(l => [l.id, l]));

/* ---------- Full-Stack Backend Client + LocalStorage Fallback ---------- */
let serverMode = false;
let authToken = store.get('token', null);

async function checkServer() {
  const pill = $('#serverBadge');
  if (location.protocol === 'file:') {
    serverMode = false;
    if (pill) pill.textContent = 'Offline / Browser Mode';
    return false;
  }
  try {
    const c = new AbortController(), t = setTimeout(() => c.abort(), 1600);
    const r = await fetch('/api/health', { signal: c.signal });
    clearTimeout(t);
    if (r.ok) {
      const info = await r.json();
      serverMode = !!info.ok;
      if (pill) pill.textContent = serverMode ? `Full-Stack Server Live (${info.mode})` : 'Static Web / PWA Mode';
      return serverMode;
    }
  } catch {}
  serverMode = false;
  if (pill) pill.textContent = 'Static Web / GitHub Pages Mode';
  return false;
}

/* ---------- Accounts, Email/Gmail Auth & Sync ---------- */
let user = null, data = null, mode = 'in', signupFavLangs = ['english', 'hindi', 'korean'];
const DEFAULT_PREFS = () => ({
  theme: 'meld-dark',
  playerBg: 'blur',
  speed: 1,
  eqOn: true,
  eqPreset: 'Flat',
  eqGains: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
  bassBoost: 0,
  clarity: true,
  crossfade: 0,
  dataSaver: false
});
const blank = () => ({
  likes: [],
  lists: [],
  recent: [],
  history: [],
  plays: {},
  secs: 0,
  songs: {},
  albums: {},
  savedAlbums: [],
  speedDial: ['t0', 't5', 't30', 't35', 'alb-first-light', 'alb-seoul-skyline'],
  favLangs: ['english', 'hindi', 'korean'],
  connectedApps: [],
  importedQueries: [],
  prefs: DEFAULT_PREFS()
});

function renderSignupLangs() {
  const el = $('#signupLangs');
  if (!el) return;
  el.innerHTML = LANGUAGES.filter(l => l.id !== 'all').slice(0, 12).map(l =>
    `<button type="button" class="chip ${signupFavLangs.includes(l.id) ? 'on' : ''}" data-slang="${l.id}">${esc(l.name)}</button>`
  ).join('');
}
renderSignupLangs();
$('#signupLangs')?.addEventListener('click', e => {
  const b = e.target.closest('[data-slang]');
  if (!b) return;
  const id = b.dataset.slang;
  signupFavLangs = signupFavLangs.includes(id) ? signupFavLangs.filter(x => x !== id) : [...signupFavLangs, id];
  renderSignupLangs();
});

const hex = b => [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join('');
async function hash(pass, salt) {
  const e = new TextEncoder(), k = await crypto.subtle.importKey('raw', e.encode(pass), 'PBKDF2', false, ['deriveBits']);
  return hex(await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: e.encode(salt), iterations: 150000 }, k, 256));
}

function setMode(m) {
  mode = m;
  $$('.tabs button').forEach(b => b.classList.toggle('on', b.dataset.mode === m));
  const isUp = m === 'up';
  $('#namewrap').hidden = !isUp;
  $('#emailwrap').hidden = !isUp;
  $('#tasteWrap').hidden = !isUp;
  $('#unamelabel').textContent = isUp ? 'Username (optional)' : 'Email / Gmail or Username';
  $('#uname').placeholder = isUp ? 'e.g. sameer_music' : 'you@gmail.com or username';
  $('#submit').textContent = isUp ? 'Create Account with Email' : 'Sign in';
  $('#pass').autocomplete = isUp ? 'new-password' : 'current-password';
  $('#authmsg').textContent = '';
}
$$('.tabs button').forEach(b => b.onclick = () => setMode(b.dataset.mode));

$('#authform').addEventListener('submit', async e => {
  e.preventDefault();
  const msg = t => $('#authmsg').textContent = t;
  const pass = $('#pass').value;

  if (mode === 'up') {
    const email = $('#uemail').value.trim().toLowerCase();
    const dname = $('#dname').value.trim();
    const uname = $('#uname').value.trim().toLowerCase().replace(/[^a-z0-9_.-]/g, '');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return msg('Please enter a valid Email / Gmail address.');
    if (pass.length < 6) return msg('Password needs at least 6 characters.');

    const initialData = { ...blank(), favLangs: [...signupFavLangs] };
    msg('Creating your email-synced account…');

    if (serverMode) {
      try {
        const res = await fetch('/api/auth/register', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email, name: dname || email.split('@')[0], username: uname || email.split('@')[0], password: pass, initialData })
        });
        const json = await res.json();
        if (!res.ok) return msg(json.error || 'Registration failed.');
        authToken = json.token;
        store.set('token', authToken);
        $('#authform').reset();
        return enter(json.user.id, json.user.name, json.user.email, json.data || initialData);
      } catch { /* fallback below */ }
    }

    if (!window.crypto?.subtle) return msg('Account hashing needs https or localhost. Use Guest Mode here.');
    const users = store.get('users', {});
    if (Object.hasOwn(users, email)) return msg('This email is already registered on this device. Please sign in.');
    const salt = hex(crypto.getRandomValues(new Uint8Array(16)));
    const username = uname || email.split('@')[0];
    users[email] = { email, name: dname || username, username, salt, hash: await hash(pass, salt) };
    store.set('users', users);
    store.set('data.' + email, initialData);
    $('#authform').reset();
    return enter(email, users[email].name, email, initialData);
  }

  // Sign in mode
  const loginId = $('#uname').value.trim().toLowerCase();
  if (!loginId) return msg('Enter your Email / Gmail or username.');
  if (pass.length < 6) return msg('Password needs at least 6 characters.');
  msg('Signing in…');

  if (serverMode) {
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: loginId, password: pass })
      });
      const json = await res.json();
      if (!res.ok) return msg(json.error || 'Invalid email or password.');
      authToken = json.token;
      store.set('token', authToken);
      $('#authform').reset();
      return enter(json.user.id, json.user.name, json.user.email, json.data);
    } catch { /* fallback below */ }
  }

  if (!window.crypto?.subtle) return msg('Sign in needs https or localhost. Use Guest Mode here.');
  const users = store.get('users', {});
  const found = users[loginId] || Object.values(users).find(u => u.username === loginId || u.email === loginId);
  if (!found || found.hash !== await hash(pass, found.salt)) {
    return msg('Email/username or password is incorrect. New here? Tap Create account.');
  }
  $('#authform').reset();
  enter(found.email || loginId, found.name, found.email || '', null);
});

$('#guest').onclick = () => enter('~guest', 'Guest Listener', 'guest@tunehaven.local', null);

function applyPrefs() {
  const p = data?.prefs || DEFAULT_PREFS();
  document.documentElement.dataset.theme = p.theme || 'meld-dark';
  document.documentElement.dataset.playerBg = p.playerBg || 'blur';
  const colorMap = {
    light: '#f4f6f5',
    'echo-cream': '#fffaf0',
    'teal-dark': '#081515',
    amoled: '#000000',
    'bytune-dark': '#050507',
    'meld-dark': '#140e0f'
  };
  const metaTheme = document.querySelector('meta[name="theme-color"]');
  if (metaTheme) metaTheme.content = colorMap[p.theme] || '#140e0f';
  if (audio) audio.playbackRate = p.speed || 1;
  applyEQGains();
}

function enter(id, name, email, serverData) {
  user = { id, name, email: email || (id.includes('@') ? id : 'local-device') };
  const loaded = serverData || store.get('data.' + id, {}) || {};
  const def = blank();
  data = {
    ...def,
    ...loaded,
    likes: Array.isArray(loaded.likes) ? loaded.likes : def.likes,
    lists: Array.isArray(loaded.lists) ? loaded.lists : def.lists,
    recent: Array.isArray(loaded.recent) ? loaded.recent : def.recent,
    history: Array.isArray(loaded.history) ? loaded.history : def.history,
    savedAlbums: Array.isArray(loaded.savedAlbums) ? loaded.savedAlbums : def.savedAlbums,
    speedDial: Array.isArray(loaded.speedDial) ? loaded.speedDial : def.speedDial,
    favLangs: Array.isArray(loaded.favLangs) ? loaded.favLangs : def.favLangs,
    connectedApps: Array.isArray(loaded.connectedApps) ? loaded.connectedApps : def.connectedApps,
    importedQueries: Array.isArray(loaded.importedQueries) ? loaded.importedQueries : def.importedQueries,
    plays: loaded.plays && typeof loaded.plays === 'object' ? loaded.plays : def.plays,
    songs: loaded.songs && typeof loaded.songs === 'object' ? loaded.songs : def.songs,
    albums: loaded.albums && typeof loaded.albums === 'object' ? loaded.albums : def.albums,
    prefs: { ...DEFAULT_PREFS(), ...(loaded.prefs || {}) }
  };
  store.set('session', user);
  $('#auth').hidden = true;
  $('#app').hidden = false;
  $('#whoname').textContent = name;
  $('#whoemail').textContent = user.email;
  applyPrefs();
  if (location.hash) history.replaceState(null, '', location.pathname + location.search);
  render();
  sync();
}

function leave() {
  if (serverMode && authToken) {
    fetch('/api/auth/logout', { method: 'POST', headers: { Authorization: 'Bearer ' + authToken } }).catch(() => {});
  }
  authToken = null;
  store.set('token', null);
  audio.pause(); audio.removeAttribute('src');
  cur = null; queue = []; token++; user = null;
  store.set('session', null);
  $('#sheet').hidden = true;
  $('#app').hidden = true;
  $('#auth').hidden = false;
  setMode('in');
  showNow();
  audio.load();
  progress();
}

let saveTimer = 0;
function save() {
  if (!user) return;
  store.set('data.' + user.id, data);
  if (serverMode && authToken && user.id !== '~guest') {
    clearTimeout(saveTimer);
    saveTimer = setTimeout(() => {
      fetch('/api/user/data', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + authToken },
        body: JSON.stringify({ data })
      }).catch(() => {});
    }, 600);
  }
}

/* ---------- Catalog Registry ---------- */
const known = new Map();
const albumStore = new Map();
const artistStore = new Map();
const studio = TRACKS.map(t => ({ ...t, local: true, source: 'Studio', hue: MOODS[t.mood].hue }));
studio.forEach(t => known.set(t.id, t));
STUDIO_ALBUMS.forEach(a => {
  const tracks = studio.filter(t => t.albumId === a.id).map(t => t.id);
  albumStore.set(a.id, { ...a, local: true, source: 'Studio', tracks });
});

const find = id => known.get(id) || data?.songs[id];
const findAlbum = id => albumStore.get(id) || data?.albums?.[id];

function fromAudius(x, albumTitle, albumId) {
  const t = {
    id: 'a-' + x.id,
    aid: x.id,
    title: x.title,
    artist: x.user?.name || 'Unknown artist',
    artistId: x.user?.id ? 'au-' + x.user.id : '',
    album: albumTitle || x.genre || 'Audius Stream',
    albumId: albumId || '',
    dur: x.duration,
    img: x.artwork?.['480x480'] || x.artwork?.['150x150'] || '',
    link: x.permalink ? 'https://audius.co' + x.permalink : 'https://audius.co',
    streamUrl: x.stream?.url || '',
    source: 'Full Stream',
    seed: hashSeed(x.id)
  };
  known.set(t.id, t);
  return t;
}

function fromAudiusPlaylist(p) {
  const tracks = Array.isArray(p.tracks) && p.tracks.length
    ? p.tracks.filter(x => x.is_streamable !== false && !x.is_stream_gated && !x.is_delete).map(x => fromAudius(x, p.playlist_name, 'ap-' + p.id))
    : [];
  const a = {
    id: 'ap-' + p.id,
    apid: p.id,
    title: p.playlist_name || 'Untitled Album',
    artist: p.user?.name || 'Audius Artist',
    year: p.release_date ? new Date(p.release_date).getFullYear() : 2026,
    genre: p.is_album ? 'Album' : 'Playlist',
    description: p.description || '',
    img: p.artwork?.['480x480'] || p.artwork?.['150x150'] || '',
    link: p.permalink ? 'https://audius.co' + p.permalink : '',
    source: 'Audius',
    seed: hashSeed(p.id),
    hue: hashSeed(p.id) % 360,
    tracks: tracks.map(t => t.id)
  };
  albumStore.set(a.id, a);
  return a;
}

function fromItunesSong(x) {
  const size = data?.prefs?.dataSaver ? '150x150bb' : '600x600bb';
  const artUrl = (x.artworkUrl100 || '').replace('100x100bb', size);
  const t = {
    id: 'it-' + x.trackId,
    title: x.trackName || 'Untitled',
    artist: x.artistName || 'Unknown Artist',
    album: x.collectionName || 'Single',
    albumId: x.collectionId ? 'ita-' + x.collectionId : '',
    year: x.releaseDate ? new Date(x.releaseDate).getFullYear() : 2025,
    genre: x.primaryGenreName || 'Pop',
    dur: Math.round((x.trackTimeMillis || 30000) / 1000),
    previewUrl: x.previewUrl || '',
    img: artUrl,
    link: x.trackViewUrl || '',
    explicit: x.trackExplicitness === 'explicit',
    source: 'Preview',
    seed: hashSeed(x.trackId)
  };
  known.set(t.id, t);
  return t;
}

const ECHO_BYTUNE_SONGS = [
  'Blinding Lights The Weeknd',
  'Starboy The Weeknd',
  'Dreams Fleetwood Mac',
  'Easy On Me Adele',
  'Levitating Dua Lipa',
  'STAY Justin Bieber',
  'Peaches Justin Bieber',
  'Sunflower Post Malone',
  'Thats So True Gracie Abrams',
  'Espresso Sabrina Carpenter',
  'Birds of a Feather Billie Eilish',
  'Kesariya Arijit Singh'
];

async function loadEchoBytuneSpotlight() {
  const results = await Promise.allSettled(ECHO_BYTUNE_SONGS.map(q => itunesSongs(q, 1)));
  const tracks = results
    .filter(r => r.status === 'fulfilled' && r.value[0])
    .map(r => r.value[0]);
  return tracks.length ? tracks : studio.slice(0, 12);
}

async function loadPodcasts(term = 'music stories technology') {
  const json = await fetchJSON(`${ITUNES}/search?term=${encodeURIComponent(term)}&media=podcast&entity=podcastEpisode&limit=15`);
  const list = (json.results || []).filter(x => x.previewUrl || x.episodeUrl).map(x => {
    const t = {
      id: 'pod-' + (x.trackId || hashSeed(x.trackName)),
      title: x.trackName || 'Podcast Episode',
      artist: x.collectionName || 'Podcast',
      album: 'Echo Podcasts',
      dur: Math.round((x.trackTimeMillis || 120000) / 1000),
      previewUrl: x.episodeUrl || x.previewUrl,
      img: x.artworkUrl600 || x.artworkUrl160 || '',
      link: x.trackViewUrl || '',
      source: 'Podcast',
      seed: hashSeed(x.trackId || x.trackName)
    };
    known.set(t.id, t);
    return t;
  });
  return list;
}

function fromItunesAlbum(x) {
  const artUrl = (x.artworkUrl100 || '').replace('100x100bb', '600x600bb');
  const a = {
    id: 'ita-' + x.collectionId,
    collectionId: x.collectionId,
    title: x.collectionName || 'Album',
    artist: x.artistName || 'Artist',
    year: x.releaseDate ? new Date(x.releaseDate).getFullYear() : 2025,
    genre: x.primaryGenreName || 'Album',
    img: artUrl,
    link: x.collectionViewUrl || '',
    source: 'Catalog',
    seed: hashSeed(x.collectionId),
    hue: hashSeed(x.collectionId) % 360,
    tracks: []
  };
  albumStore.set(a.id, a);
  return a;
}

const memo = new Map();
async function fetchJSON(url) {
  if (memo.has(url)) return memo.get(url);
  const c = new AbortController(), timer = setTimeout(() => c.abort(), 11000);
  try {
    const r = await fetch(url, { signal: c.signal });
    if (!r.ok) throw new Error(r.status);
    const json = await r.json();
    memo.set(url, json);
    return json;
  } finally {
    clearTimeout(timer);
  }
}

async function api(path, params = {}) {
  const q = new URLSearchParams({ ...params, app_name: 'Tunehaven' });
  if (API_KEY) q.set('api_key', API_KEY);
  const json = await fetchJSON(`${API}${path}?${q}`);
  return (json.data || []).filter(x => x.is_streamable !== false && !x.is_stream_gated && !x.is_delete).map(x => fromAudius(x));
}

async function apiPlaylists(path, params = {}) {
  const q = new URLSearchParams({ ...params, app_name: 'Tunehaven' });
  if (API_KEY) q.set('api_key', API_KEY);
  const json = await fetchJSON(`${API}${path}?${q}`);
  return (json.data || []).filter(p => !p.is_private && !p.is_delete).map(fromAudiusPlaylist);
}

async function apiArtists(query) {
  const q = new URLSearchParams({ query, limit: 12, app_name: 'Tunehaven' });
  const json = await fetchJSON(`${API}/users/search?${q}`);
  return (json.data || []).map(u => ({
    id: 'au-' + u.id,
    auid: u.id,
    name: u.name || u.handle,
    handle: u.handle || '',
    img: u.profile_picture?.['480x480'] || u.profile_picture?.['150x150'] || '',
    bio: u.bio || '',
    followers: u.follower_count || 0
  }));
}

async function itunesSongs(term, limit = 18) {
  const json = await fetchJSON(`${ITUNES}/search?term=${encodeURIComponent(term)}&entity=song&limit=${limit}`);
  return (json.results || []).filter(x => x.previewUrl).map(fromItunesSong);
}

async function itunesAlbums(term, limit = 12) {
  const json = await fetchJSON(`${ITUNES}/search?term=${encodeURIComponent(term)}&entity=album&limit=${limit}`);
  return (json.results || []).map(fromItunesAlbum);
}

async function loadLanguageFeed(langId, limit = 24) {
  const lang = LANG_MAP.get(langId) || LANGUAGES[0];
  const studioMatches = langId === 'all'
    ? studio.slice(0, 12)
    : studio.filter(t => (t.lang || '').toLowerCase() === lang.name.toLowerCase());
  const [aRes, iRes] = await Promise.allSettled([
    api('/tracks/search', { query: lang.query, limit: Math.ceil(limit / 2) }),
    itunesSongs(lang.query, Math.ceil(limit / 2))
  ]);
  const live = [
    ...(iRes.status === 'fulfilled' ? iRes.value : []),
    ...(aRes.status === 'fulfilled' ? aRes.value : [])
  ];
  return [...live, ...studioMatches];
}

async function loadAlbumTracks(album) {
  if (!album) return [];
  if (album.local) return album.tracks.map(find).filter(Boolean);
  if (album.tracks?.length) return album.tracks.map(find).filter(Boolean);
  if (album.id.startsWith('ap-')) {
    const q = new URLSearchParams({ app_name: 'Tunehaven' });
    const json = await fetchJSON(`${API}/playlists/${encodeURIComponent(album.apid)}/tracks?${q}`);
    const list = (json.data || []).filter(x => x.is_streamable !== false && !x.is_stream_gated && !x.is_delete).map(x => fromAudius(x, album.title, album.id));
    album.tracks = list.map(t => t.id);
    return list;
  }
  if (album.id.startsWith('ita-')) {
    const json = await fetchJSON(`${ITUNES}/lookup?id=${encodeURIComponent(album.collectionId)}&entity=song`);
    const list = (json.results || []).filter(x => x.wrapperType === 'track' && x.previewUrl).map(fromItunesSong);
    album.tracks = list.map(t => t.id);
    return list;
  }
  return [];
}

const WORLD = {
  global: ['Global Top Now', 'Trending worldwide across languages', 12, () => api('/tracks/trending', { time: 'week', limit: 30 })],
  india:  ['India Express', 'Hindi, Tamil, Telugu, Punjabi & desi', 28, 'bollywood'],
  korea:  ['Seoul Lights', 'K-pop and Korean artists', 320, 'kpop'],
  japan:  ['Tokyo Drift', 'J-pop, anime & city pop', 350, 'japanese'],
  africa: ['Lagos Heat', 'Afrobeats & amapiano', 45, 'afrobeats'],
  latin:  ['Latin Fiesta', 'Spanish, reggaeton & salsa', 5, () => api('/tracks/trending', { genre: 'Latin', time: 'month', limit: 30 })],
  arabia: ['Desert Nights', 'Arabic & Middle Eastern', 38, 'arabic'],
  brazil: ['Rio Rhythm', 'Portuguese & Brazilian funk', 140, 'brazil'],
  europe: ['Euro Club', 'French, German & Euro house', 230, () => api('/tracks/trending', { genre: 'House', time: 'month', limit: 30 })],
  chill:  ['Slow Tide', 'Instrumental & lo-fi study beats', 190, 'lofi']
};
const GENRES = ['Pop', 'Hip-Hop/Rap', 'Electronic', 'Rock', 'R&B/Soul', 'Classical', 'Jazz', 'Ambient'];
const loadWorld = k => typeof WORLD[k][3] === 'function' ? WORLD[k][3]() : api('/tracks/search', { query: WORLD[k][3], limit: 30 });

/* ---------- Cover Art ---------- */
const thumbs = new Map();
function drawn(t) {
  const key = t?.id || 'default';
  if (!thumbs.has(key)) {
    const c = document.createElement('canvas');
    c.width = c.height = 180;
    art(c, t?.seed || 13, t?.hue ?? hueOf(t || { mood: 'dawn' }));
    thumbs.set(key, c.toDataURL());
  }
  return thumbs.get(key);
}
const artSrc = t => (t && t.img) ? t.img : drawn(t);
const img = (t, cls = 'art') => `<img class="${cls}" src="${esc(artSrc(t))}" alt="" loading="lazy" data-id="${esc(t?.id || '')}">`;

document.addEventListener('error', e => {
  const el = e.target;
  if (el.tagName === 'IMG' && el.dataset.id) {
    const t = find(el.dataset.id) || findAlbum(el.dataset.id);
    if (t && !el.src.startsWith('data:')) el.src = drawn(t);
  }
}, true);

/* ---------- 10-Band Web Audio Equalizer + Mastering Limiter & Visualizer ---------- */
const EQ_BANDS = [32, 64, 125, 250, 500, 1000, 2000, 4000, 8000, 16000];
const EQ_PRESETS = {
  Flat:        [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
  'Bass Boost':[6, 5, 4, 2, 0, 0, 0, 1, 2, 2],
  Vocal:       [-2, -2, 0, 2, 4, 5, 4, 2, 0, -1],
  Electronic:  [5, 4, 2, 0, -1, 1, 2, 4, 5, 4],
  Rock:        [4, 3, 1, -1, -1, 1, 3, 4, 4, 3],
  'Late Night':[2, 2, 1, 0, 0, -1, -1, -2, -3, -4]
};
let audioCtx = null, eqFilters = [], bassFilter = null, clarityFilter = null, masterComp = null, analyser = null, eqReady = false;
let vizRaf = 0;

function initEQ() {
  if (eqReady || (!window.AudioContext && !window.webkitAudioContext)) return;
  try {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    audioCtx = new Ctx();
    const src = audioCtx.createMediaElementSource(audio);
    let node = src;
    eqFilters = EQ_BANDS.map((freq, i) => {
      const f = audioCtx.createBiquadFilter();
      f.type = i === 0 ? 'lowshelf' : i === EQ_BANDS.length - 1 ? 'highshelf' : 'peaking';
      f.frequency.value = freq;
      f.Q.value = 1.1;
      node.connect(f);
      node = f;
      return f;
    });
    bassFilter = audioCtx.createBiquadFilter();
    bassFilter.type = 'lowshelf';
    bassFilter.frequency.value = 85;
    node.connect(bassFilter);

    clarityFilter = audioCtx.createBiquadFilter();
    clarityFilter.type = 'highshelf';
    clarityFilter.frequency.value = 6500;
    bassFilter.connect(clarityFilter);

    masterComp = audioCtx.createDynamicsCompressor();
    masterComp.threshold.value = -10;
    masterComp.knee.value = 14;
    masterComp.ratio.value = 3.5;
    masterComp.attack.value = 0.005;
    masterComp.release.value = 0.16;
    clarityFilter.connect(masterComp);

    analyser = audioCtx.createAnalyser();
    analyser.fftSize = 64;
    masterComp.connect(analyser);
    analyser.connect(audioCtx.destination);
    eqReady = true;
    applyEQGains();
  } catch { eqReady = false; }
}

function applyEQGains() {
  if (!eqReady || !eqFilters.length) return;
  const p = data?.prefs || DEFAULT_PREFS();
  const gains = p.eqOn ? (p.eqGains || EQ_PRESETS.Flat) : EQ_PRESETS.Flat;
  eqFilters.forEach((f, i) => { f.gain.value = gains[i] || 0; });
  if (bassFilter) bassFilter.gain.value = p.eqOn ? (p.bassBoost || 0) : 0;
  if (clarityFilter) clarityFilter.gain.value = (p.eqOn && p.clarity !== false) ? 2.5 : 0;
}

function drawViz() {
  cancelAnimationFrame(vizRaf);
  const cv = $('#vizCanvas');
  if (!cv || $('#sheet').hidden) return;
  const ctx = cv.getContext('2d');
  const w = cv.width, h = cv.height;
  ctx.clearRect(0, 0, w, h);
  const bars = 28;
  const bw = (w - (bars - 1) * 4) / bars;
  const bins = analyser ? new Uint8Array(analyser.frequencyBinCount) : null;
  if (analyser && !audio.paused) analyser.getByteFrequencyData(bins);
  const style = getComputedStyle(document.documentElement);
  ctx.fillStyle = style.getPropertyValue('--accent').trim() || '#efb8c8';

  for (let i = 0; i < bars; i++) {
    let amp = 0.12;
    if (!audio.paused) {
      if (bins && bins.length) {
        const val = bins[Math.min(bins.length - 1, Math.floor(i * bins.length / bars))] / 255;
        amp = Math.max(0.14, val);
      } else {
        amp = 0.25 + 0.5 * Math.abs(Math.sin(Date.now() * 0.006 + i * 0.45));
      }
    }
    const bh = Math.max(4, amp * (h - 6));
    const x = i * (bw + 4), y = h - bh;
    ctx.beginPath();
    ctx.roundRect ? ctx.roundRect(x, y, bw, bh, 3) : ctx.rect(x, y, bw, bh);
    ctx.fill();
  }
  if (!audio.paused && !$('#sheet').hidden) vizRaf = requestAnimationFrame(drawViz);
}

/* ---------- Audio Player ---------- */
const audio = $('#audio'), made = new Map();
let queue = [], qi = 0, cur = null, curSourceName = 'Tunehaven × Meld', token = 0;
let shuffle = false, repeat = 0, counted = false, sleepTimer = 0, lastTime = 0, fails = 0;

function showNow(note) {
  const src = cur ? artSrc(cur) : drawn(studio[0]);
  $('#npt').textContent = cur ? cur.title : 'Nothing playing';
  $('#npa').textContent = note || (cur ? `${cur.artist}${cur.source ? ' • ' + cur.source : ''}` : 'Pick a song or album to start');
  $('#npimg').src = src;
  $('#npimg').dataset.id = cur?.id || '';
  $('#nplink').hidden = !cur?.link;
  if (cur?.link) $('#nplink').href = cur.link;

  $('#sheetFrom').textContent = curSourceName || (cur?.album || 'Tunehaven × Meld');
  $('#sheetArt').src = src;
  $('#sheetArt').dataset.id = cur?.id || '';
  $('#sheetBg').style.backgroundImage = `url("${src.replace(/"/g, '\\"')}")`;
  $('#sheetTitle').textContent = cur ? cur.title : 'Nothing playing';
  $('#sheetArtist').textContent = note || (cur ? cur.artist : 'Select a track to listen');
  const albBtn = $('#sheetAlbumBtn');
  if (cur?.album) {
    albBtn.hidden = false;
    albBtn.textContent = cur.album;
    albBtn.dataset.albumId = cur.albumId || '';
  } else {
    albBtn.hidden = true;
  }
  $('#sheetDlBtn').hidden = !(cur && cur.local);
  renderLyrics();
  renderQueue();
}

async function start(id) {
  const t = find(id);
  if (!t) return;
  const mine = ++token;
  cur = t;
  counted = false;
  lastTime = 0;
  audio.pause();
  audio.removeAttribute('src');
  showNow('Loading…');
  mark();
  initEQ();
  if (audioCtx && audioCtx.state === 'suspended') audioCtx.resume().catch(() => {});

  try {
    let url;
    if (t.local) {
      if (!made.has(id)) made.set(id, URL.createObjectURL(toWav(await compose(t))));
      url = made.get(id);
    } else if (t.blobUrl) {
      url = t.blobUrl;
    } else if (t.previewUrl) {
      url = t.previewUrl;
    } else {
      url = t.streamUrl || `${API}/tracks/${encodeURIComponent(t.aid)}/stream?app_name=Tunehaven${API_KEY ? '&api_key=' + encodeURIComponent(API_KEY) : ''}`;
    }
    if (mine !== token) return;
    audio.src = url;
    audio.playbackRate = data?.prefs?.speed || 1;
    const targetVol = parseFloat($('#vol')?.value ?? 1);
    const cf = data?.prefs?.crossfade || 0;
    if (cf > 0) {
      audio.volume = 0.05;
      await audio.play();
      const stepVol = () => {
        if (mine !== token || audio.paused) return;
        if (audio.volume < targetVol - 0.05) {
          audio.volume = Math.min(targetVol, audio.volume + 0.08);
          setTimeout(stepVol, (cf * 1000) / 14);
        } else {
          audio.volume = targetVol;
        }
      };
      stepVol();
    } else {
      audio.volume = targetVol;
      await audio.play();
    }
    if (mine !== token) return;
    showNow();
    drawViz();
    if ('mediaSession' in navigator) {
      navigator.mediaSession.metadata = new MediaMetadata({
        title: t.title,
        artist: t.artist,
        album: t.album || 'Tunehaven',
        artwork: [{ src: artSrc(t), sizes: '512x512', type: 'image/png' }]
      });
    }
  } catch (err) {
    if (mine !== token) return;
    if (err.name === 'NotAllowedError') showNow('Tap play to start');
    else failed();
  }
  sync();
}

function failed() {
  if (!cur) return;
  showNow('Could not play this track');
  if (++fails < 3 && queue.length > 1) {
    const mine = token;
    setTimeout(() => { if (mine === token) step(1); }, 1400);
  }
}
audio.addEventListener('error', () => { if (audio.getAttribute('src')) failed(); });

function playFrom(ids, i = 0, sourceLabel = 'Queue') {
  if (!ids || !ids.length) return;
  queue = [...ids];
  qi = Math.max(0, Math.min(i, queue.length - 1));
  fails = 0;
  curSourceName = sourceLabel;
  start(queue[qi]);
}

function playNext(id) {
  keep(id);
  if (!queue.length || !cur) return playFrom([id], 0, 'Up Next');
  queue.splice(qi + 1, 0, id);
  renderQueue();
  toast('Playing next');
}

function addToQueue(id) {
  keep(id);
  if (!queue.length || !cur) return playFrom([id], 0, 'Queue');
  queue.push(id);
  renderQueue();
  toast('Added to queue');
}

function step(d, auto) {
  if (!queue.length) return;
  if (auto && repeat === 2) { audio.currentTime = 0; audio.play(); return; }
  if (shuffle && d > 0 && queue.length > 1) {
    let n;
    do n = Math.random() * queue.length | 0; while (n === qi);
    qi = n;
  } else {
    if (auto && !repeat && qi === queue.length - 1) return;
    qi = (qi + d + queue.length) % queue.length;
  }
  start(queue[qi]);
}

function toggle() {
  if (!cur) return playFrom(studio.map(t => t.id), 0, 'Studio Offline');
  if (!audio.getAttribute('src')) return start(cur.id);
  if (audioCtx && audioCtx.state === 'suspended') audioCtx.resume().catch(() => {});
  audio.paused ? audio.play().catch(() => {}) : audio.pause();
}

function keep(id) {
  const t = find(id);
  if (t && !t.local && !t.blobUrl) data.songs[id] = t;
}

function prune() {
  const used = new Set([
    ...data.likes,
    ...data.recent,
    ...(data.history || []).map(h => h.id),
    ...data.lists.flatMap(l => l.ids),
    ...(data.speedDial || []),
    ...Object.keys(data.plays)
  ]);
  for (const k in data.songs) if (!used.has(k)) delete data.songs[k];
}

audio.addEventListener('playing', () => {
  fails = 0;
  if (counted || !user) return;
  counted = true;
  const id = cur.id;
  keep(id);
  data.recent = [id, ...data.recent.filter(x => x !== id)].slice(0, 16);
  data.history = [{ id, at: Date.now() }, ...(data.history || [])].slice(0, 100);
  data.plays[id] = (data.plays[id] || 0) + 1;
  prune();
  save();
});

let lastActiveLyric = -1;
audio.addEventListener('timeupdate', () => {
  const now = audio.currentTime, d = now - lastTime;
  lastTime = now;
  if (user && d > 0 && d < 2) {
    const m = data.secs / 10 | 0;
    data.secs += d;
    if ((data.secs / 10 | 0) !== m) save();
  }
  progress();
  updateLyricHighlight(now);
});

function progress() {
  const d = audio.duration;
  const val = d && isFinite(d) ? audio.currentTime / d * 1000 : 0;
  $('#seek').value = val;
  $('#sheetSeek').value = val;
  $('#tcur').textContent = fmt(audio.currentTime);
  $('#stcur').textContent = fmt(audio.currentTime);
  const durStr = fmt(isFinite(d) ? d : cur?.dur);
  $('#tdur').textContent = durStr;
  $('#stdur').textContent = durStr;
}
['loadedmetadata', 'emptied'].forEach(e => audio.addEventListener(e, progress));

function sync() {
  const on = !audio.paused;
  const playHtml = ic(on ? 'pause' : 'play');
  $('#play').innerHTML = playHtml;
  $('#mplay').innerHTML = playHtml;
  $('#sPlay').innerHTML = playHtml;
  $('#play').setAttribute('aria-label', on ? 'Pause' : 'Play');
  $('#mplay').setAttribute('aria-label', on ? 'Pause' : 'Play');
  $('#sPlay').setAttribute('aria-label', on ? 'Pause' : 'Play');

  ['#shuf', '#sShuf'].forEach(sel => {
    $(sel).classList.toggle('on', shuffle);
    $(sel).setAttribute('aria-pressed', shuffle);
  });
  const repLabel = ['Repeat off', 'Repeat all', 'Repeat one'][repeat];
  ['#rep', '#sRep'].forEach(sel => {
    $(sel).classList.toggle('on', repeat > 0);
    $(sel).innerHTML = ic('rep') + (repeat === 2 ? '<span style="font-size:9px;font-weight:700">1</span>' : '');
    $(sel).setAttribute('aria-label', repLabel);
    $(sel).title = repLabel;
  });

  const liked = !!(cur && data?.likes.includes(cur.id));
  $('#nplike').className = 'ic' + (liked ? ' on liked' : '');
  $('#sheetLike').className = 'ic' + (liked ? ' on liked' : '');
  const pinned = !!(cur && data?.speedDial?.includes(cur.id));
  $('#sheetPin').classList.toggle('on', pinned);
  $('#speedBtn').textContent = (data?.prefs?.speed || 1) + 'x';
}

audio.addEventListener('play', () => { sync(); drawViz(); });
audio.addEventListener('pause', () => { sync(); save(); cancelAnimationFrame(vizRaf); drawViz(); });
audio.addEventListener('ended', () => step(1, true));

const onSeek = e => { if (isFinite(audio.duration)) audio.currentTime = e.target.value / 1000 * audio.duration; };
$('#seek').oninput = onSeek;
$('#sheetSeek').oninput = onSeek;

$('#play').onclick = toggle;
$('#mplay').onclick = toggle;
$('#sPlay').onclick = toggle;
$('#next').onclick = () => step(1);
$('#sNext').onclick = () => step(1);
const doPrev = () => audio.currentTime > 3 ? audio.currentTime = 0 : step(-1);
$('#prev').onclick = doPrev;
$('#sPrev').onclick = doPrev;

const doShuf = () => { shuffle = !shuffle; sync(); toast(shuffle ? 'Shuffle on' : 'Shuffle off'); };
const doRep = () => { repeat = (repeat + 1) % 3; sync(); toast(['Repeat off', 'Repeat all', 'Repeat one'][repeat]); };
$('#shuf').onclick = doShuf;
$('#sShuf').onclick = doShuf;
$('#rep').onclick = doRep;
$('#sRep').onclick = doRep;

const setVol = v => { audio.volume = v; $('#vol').value = v; $('#sVol').value = v; };
$('#vol').oninput = e => setVol(e.target.value);
$('#sVol').oninput = e => setVol(e.target.value);

const setSleep = mins => {
  clearTimeout(sleepTimer);
  const m = +mins;
  $('#sleep').value = String(m);
  $('#sSleep').value = String(m);
  if (m) {
    sleepTimer = setTimeout(() => { audio.pause(); $('#sleep').value = '0'; $('#sSleep').value = '0'; toast('Sleep timer paused playback'); }, m * 60000);
    toast(`Sleep timer: ${m} min`);
  }
};
$('#sleep').onchange = e => setSleep(e.target.value);
$('#sSleep').onchange = e => setSleep(e.target.value);

$('#speedBtn').onclick = () => {
  const speeds = [0.75, 1, 1.15, 1.25, 1.5];
  const curSpd = data.prefs.speed || 1;
  const nextSpd = speeds[(speeds.indexOf(curSpd) + 1) % speeds.length];
  data.prefs.speed = nextSpd;
  audio.playbackRate = nextSpd;
  save();
  sync();
  toast(`Speed: ${nextSpd}x`);
};

function like(id) {
  keep(id);
  data.likes = data.likes.includes(id) ? data.likes.filter(x => x !== id) : [id, ...data.likes];
  prune();
  save();
  if (['liked', 'library'].includes(location.hash.slice(1))) render();
  else mark();
  sync();
}
$('#nplike').onclick = () => cur && user && like(cur.id);
$('#sheetLike').onclick = () => cur && user && like(cur.id);

function togglePin(id) {
  keep(id);
  const sd = data.speedDial || [];
  const exists = sd.includes(id);
  data.speedDial = exists ? sd.filter(x => x !== id) : [id, ...sd].slice(0, 12);
  prune();
  save();
  sync();
  toast(exists ? 'Removed from Speed Dial' : 'Pinned to Speed Dial');
  if (!location.hash || location.hash === '#home') render();
}
$('#sheetPin').onclick = () => cur && user && togglePin(cur.id);

function saveAlbum(album) {
  if (!album) return;
  data.albums = data.albums || {};
  data.savedAlbums = data.savedAlbums || [];
  const exists = data.savedAlbums.includes(album.id);
  if (exists) {
    data.savedAlbums = data.savedAlbums.filter(x => x !== album.id);
    toast('Removed album from Library');
  } else {
    if (!album.local) data.albums[album.id] = album;
    data.savedAlbums = [album.id, ...data.savedAlbums];
    toast('Saved album to Library');
  }
  save();
  render();
}

async function downloadStudioTrack(t) {
  if (!t || !t.local) return toast('Direct WAV download works for Studio tracks');
  toast('Rendering WAV for ' + t.title + '…');
  if (!made.has(t.id)) made.set(t.id, URL.createObjectURL(toWav(await compose(t))));
  const a = document.createElement('a');
  a.href = made.get(t.id);
  a.download = `${t.artist} - ${t.title}.wav`;
  a.click();
}
function downloadM3U(name, ids) {
  const items = ids.map(find).filter(Boolean);
  if (!items.length) return toast('No songs in this list to export');
  const lines = ['#EXTM3U', ...items.map(t => `#EXTINF:${t.dur || 180},${t.artist} - ${t.title}\n${t.previewUrl || t.streamUrl || t.link || (t.title + '.wav')}`)];
  const blob = new Blob([lines.join('\n')], { type: 'audio/x-mpegurl' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `${name.replace(/[^a-z0-9_-]/gi, '_')}.m3u`;
  a.click();
  toast(`Downloaded ${name}.m3u`);
}
function exportLibraryJson() {
  const payload = {
    exportedAt: new Date().toISOString(),
    account: user,
    favLangs: data.favLangs,
    connectedApps: data.connectedApps,
    likes: data.likes,
    lists: data.lists,
    savedAlbums: data.savedAlbums,
    plays: data.plays,
    secs: data.secs
  };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `tunehaven-${(user.email || user.id).replace(/[^a-z0-9]/gi, '_')}.json`;
  a.click();
  toast('Downloaded full library backup (.json)');
}

$('#sheetDlBtn').onclick = () => cur && downloadStudioTrack(cur);
$('#sheetShareBtn').onclick = async () => {
  if (!cur) return;
  const text = `${cur.title} — ${cur.artist}`;
  if (navigator.share) {
    try { await navigator.share({ title: text, url: cur.link || location.href }); return; } catch {}
  }
  try { await navigator.clipboard.writeText(cur.link || text); toast('Copied song info'); } catch { toast(text); }
};
$('#sheetAlbumBtn').onclick = () => {
  const aid = $('#sheetAlbumBtn').dataset.albumId;
  if (aid && findAlbum(aid)) { closeSheet(); location.hash = 'album-' + aid; }
};

if ('mediaSession' in navigator) {
  for (const [a, f] of [['play', toggle], ['pause', toggle], ['nexttrack', () => step(1)], ['previoustrack', () => step(-1)]]) {
    try { navigator.mediaSession.setActionHandler(a, f); } catch {}
  }
}

/* ---------- Full-Screen Sheet (Player, Lyrics, Queue, EQ) ---------- */
function openSheet(tab = 'player') {
  $('#sheet').hidden = false;
  setSheetTab(tab);
  renderLyrics();
  renderQueue();
  renderEQ();
  drawViz();
}
function closeSheet() { $('#sheet').hidden = true; cancelAnimationFrame(vizRaf); }
function setSheetTab(tab) {
  $$('.sheet-tabs button').forEach(b => b.classList.toggle('on', b.dataset.stab === tab));
  $$('.sheet-pane').forEach(p => p.classList.toggle('on', p.id === 'pane-' + tab));
}
$('#openSheet').onclick = () => openSheet('player');
$('#closeSheet').onclick = closeSheet;
$('#openLyricsBtn').onclick = () => openSheet('lyrics');
$('#openQueueBtn').onclick = () => openSheet('queue');
$('#openEqBtn').onclick = () => openSheet('eq');
$('#npqueuebtn').onclick = () => openSheet('queue');
$('#sheetMenuBtn').onclick = () => cur && openContextMenu(cur.id);
$$('.sheet-tabs button').forEach(b => b.onclick = () => setSheetTab(b.dataset.stab));

function renderLyrics() {
  const box = $('#lyricsBox');
  if (!box) return;
  lastActiveLyric = -1;
  if (!cur) { box.innerHTML = '<p class="sub">Play a song to view synced lyrics.</p>'; return; }
  if (cur.lyrics && cur.lyrics.length) {
    box.innerHTML = cur.lyrics.map((l, i) => `<button type="button" class="lyric-line" data-lt="${l.t}" data-li="${i}">${esc(l.text)}</button>`).join('') +
      `<p class="sub" style="margin-top:16px">Synced lyrics • Tap any line to seek</p>`;
  } else {
    box.innerHTML = `<div style="padding:12px 0"><h3>${esc(cur.title)}</h3><p class="sub">${esc(cur.artist)}${cur.album ? ' • ' + esc(cur.album) : ''}</p><p class="sub" style="margin-top:16px">Time-synced lyrics are built into all 50 Studio tracks. External streams display track metadata here.</p></div>`;
  }
}
$('#lyricsBox').addEventListener('click', e => {
  const btn = e.target.closest('.lyric-line');
  if (!btn) return;
  const t = parseFloat(btn.dataset.lt);
  if (isFinite(t) && isFinite(audio.duration)) audio.currentTime = Math.min(t, audio.duration);
});

function updateLyricHighlight(now) {
  if (!cur?.lyrics?.length || $('#sheet').hidden) return;
  let active = 0;
  for (let i = 0; i < cur.lyrics.length; i++) if (now >= cur.lyrics[i].t) active = i;
  if (active === lastActiveLyric) return;
  lastActiveLyric = active;
  $$('#lyricsBox .lyric-line').forEach((el, i) => {
    el.classList.toggle('active', i === active);
    if (i === active) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });
}

function renderQueue() {
  const ul = $('#queueList');
  if (!ul) return;
  if (!queue.length) { ul.innerHTML = '<li class="sub">Queue is empty. Play any song or album!</li>'; return; }
  ul.innerHTML = queue.map((id, idx) => {
    const t = find(id);
    if (!t) return '';
    return `<li class="q-item ${idx === qi ? 'now' : ''}" data-qi="${idx}">
      ${img(t, '')}
      <button type="button" class="meta" data-qplay="${idx}"><b>${esc(t.title)}</b><small>${esc(t.artist)}</small></button>
      <button type="button" class="ic" data-qmove="-1" data-qi="${idx}" aria-label="Move up">↑</button>
      <button type="button" class="ic" data-qmove="1" data-qi="${idx}" aria-label="Move down">↓</button>
      <button type="button" class="ic" data-qdel="${idx}" aria-label="Remove">${ic('x')}</button>
    </li>`;
  }).join('');
}
$('#queueList').addEventListener('click', e => {
  const b = e.target.closest('button');
  if (!b) return;
  if (b.dataset.qplay !== undefined) { qi = +b.dataset.qplay; start(queue[qi]); }
  else if (b.dataset.qmove !== undefined) {
    const idx = +b.dataset.qi, dir = +b.dataset.qmove, target = idx + dir;
    if (target < 0 || target >= queue.length) return;
    [queue[idx], queue[target]] = [queue[target], queue[idx]];
    if (qi === idx) qi = target; else if (qi === target) qi = idx;
    renderQueue();
  } else if (b.dataset.qdel !== undefined) {
    const idx = +b.dataset.qdel;
    queue.splice(idx, 1);
    if (idx < qi) qi--;
    else if (idx === qi && queue.length) { qi = Math.min(qi, queue.length - 1); start(queue[qi]); }
    renderQueue();
  }
});
$('#clearQueueBtn').onclick = () => {
  if (!cur) return;
  queue = [cur.id];
  qi = 0;
  renderQueue();
  toast('Cleared upcoming queue');
};

function renderEQ() {
  const p = data?.prefs || DEFAULT_PREFS();
  $('#eqToggle').checked = !!p.eqOn;
  if ($('#eqBass')) $('#eqBass').value = p.bassBoost || 0;
  if ($('#crossfadeSel')) $('#crossfadeSel').value = String(p.crossfade || 0);
  if ($('#eqClarityToggle')) $('#eqClarityToggle').checked = p.clarity !== false;
  if ($('#dataSaverToggle')) $('#dataSaverToggle').checked = !!p.dataSaver;
  $('#eqPresets').innerHTML = Object.keys(EQ_PRESETS).map(name =>
    `<button type="button" class="chip ${p.eqPreset === name ? 'on' : ''}" data-eqpreset="${esc(name)}">${esc(name)}</button>`
  ).join('');
  $('#eqSliders').innerHTML = EQ_BANDS.map((freq, i) => {
    const label = freq >= 1000 ? (freq / 1000) + 'k' : freq + 'Hz';
    const val = (p.eqGains || EQ_PRESETS.Flat)[i] || 0;
    return `<div class="eq-band">
      <b>${val > 0 ? '+' : ''}${val} dB</b>
      <input type="range" min="-12" max="12" step="1" value="${val}" data-eqband="${i}" aria-label="${label} gain">
      <span>${label}</span>
    </div>`;
  }).join('');
}
$('#eqBass')?.addEventListener('input', e => {
  data.prefs.bassBoost = +e.target.value;
  applyEQGains();
  save();
});
$('#crossfadeSel')?.addEventListener('change', e => {
  data.prefs.crossfade = +e.target.value;
  save();
  toast(data.prefs.crossfade ? `Smooth crossfade: ${data.prefs.crossfade}s` : 'Crossfade off');
});
$('#eqClarityToggle')?.addEventListener('change', e => {
  data.prefs.clarity = e.target.checked;
  applyEQGains();
  save();
  toast(data.prefs.clarity ? 'Stereo clarity enabled' : 'Stereo clarity off');
});
$('#dataSaverToggle')?.addEventListener('change', e => {
  data.prefs.dataSaver = e.target.checked;
  save();
  toast(data.prefs.dataSaver ? 'Data Saver Mode ON' : 'Data Saver Mode OFF');
});
$('#eqToggle').onchange = e => {
  data.prefs.eqOn = e.target.checked;
  applyEQGains();
  save();
  toast(data.prefs.eqOn ? 'Equalizer enabled' : 'Equalizer bypassed');
};
$('#eqPresets').addEventListener('click', e => {
  const btn = e.target.closest('[data-eqpreset]');
  if (!btn) return;
  const name = btn.dataset.eqpreset;
  data.prefs.eqPreset = name;
  data.prefs.eqGains = [...EQ_PRESETS[name]];
  data.prefs.eqOn = true;
  applyEQGains();
  save();
  renderEQ();
});
$('#eqSliders').addEventListener('input', e => {
  const inp = e.target;
  if (inp.dataset.eqband === undefined) return;
  const idx = +inp.dataset.eqband;
  data.prefs.eqGains[idx] = +inp.value;
  data.prefs.eqPreset = 'Custom';
  applyEQGains();
  save();
  inp.previousElementSibling.textContent = (+inp.value > 0 ? '+' : '') + inp.value + ' dB';
  $$('#eqPresets .chip').forEach(c => c.classList.remove('on'));
});

/* ---------- Context Menu ---------- */
function openContextMenu(songId) {
  const t = find(songId);
  if (!t) return;
  const liked = data.likes.includes(songId);
  const pinned = (data.speedDial || []).includes(songId);
  const ctx = $('#ctx');
  ctx.innerHTML = `
    <div class="ctx-head">
      ${img(t, '')}
      <div class="meta"><b>${esc(t.title)}</b><small>${esc(t.artist)}${t.album ? ' • ' + esc(t.album) : ''}</small></div>
    </div>
    <button class="ctx-item" data-act="play" data-id="${esc(songId)}">${ic('play')} Play now</button>
    <button class="ctx-item" data-act="next" data-id="${esc(songId)}">${ic('queue')} Play next</button>
    <button class="ctx-item" data-act="queue" data-id="${esc(songId)}">${ic('plus')} Add to queue</button>
    <button class="ctx-item" data-act="like" data-id="${esc(songId)}">${ic('heart')} ${liked ? 'Remove from Liked Songs' : 'Add to Liked Songs'}</button>
    <button class="ctx-item" data-act="pin" data-id="${esc(songId)}">${ic('pin')} ${pinned ? 'Unpin from Speed Dial' : 'Pin to Speed Dial'}</button>
    ${t.albumId ? `<button class="ctx-item" data-act="album" data-id="${esc(t.albumId)}">${ic('lib')} View Album (${esc(t.album || 'Album')})</button>` : ''}
    ${t.local ? `<button class="ctx-item" data-act="dl" data-id="${esc(songId)}">${ic('download')} Download WAV</button>` : ''}
    <div style="padding:8px 10px 4px;border-top:1px solid var(--line);margin-top:6px">
      <label>Add to playlist
        <select class="field" id="ctxPlSelect" data-id="${esc(songId)}" style="margin-top:4px;padding:8px 10px">
          <option value="">Choose playlist…</option>
          ${data.lists.map(l => `<option value="${esc(l.id)}">${esc(l.name)}</option>`).join('')}
          <option value="new">+ Create new playlist</option>
        </select>
      </label>
    </div>
  `;
  $('#ctxBackdrop').hidden = false;
}
function closeCtx() { $('#ctxBackdrop').hidden = true; }
$('#ctxBackdrop').addEventListener('click', e => { if (e.target.id === 'ctxBackdrop') closeCtx(); });
$('#ctx').addEventListener('click', e => {
  const b = e.target.closest('.ctx-item');
  if (!b) return;
  const act = b.dataset.act, id = b.dataset.id;
  closeCtx();
  if (act === 'play') playFrom([id], 0, 'Quick Play');
  else if (act === 'next') playNext(id);
  else if (act === 'queue') addToQueue(id);
  else if (act === 'like') like(id);
  else if (act === 'pin') togglePin(id);
  else if (act === 'album') { closeSheet(); location.hash = 'album-' + id; }
  else if (act === 'dl') downloadStudioTrack(find(id));
});
$('#ctx').addEventListener('change', e => {
  if (e.target.id !== 'ctxPlSelect' || !e.target.value) return;
  const sid = e.target.dataset.id;
  let l = data.lists.find(x => x.id === e.target.value);
  if (!l) l = newList('My Playlist ' + (data.lists.length + 1));
  keep(sid);
  if (!l.ids.includes(sid)) l.ids.push(sid);
  save();
  closeCtx();
  toast('Added to ' + l.name);
  if (location.hash === '#library') render();
});

/* ---------- Local Files & External App Playlist Importer ---------- */
const localTrackIds = [];
$('#localFilesInput').addEventListener('change', e => {
  const files = [...(e.target.files || [])];
  if (!files.length) return;
  const added = files.map((file, idx) => {
    const cleanName = file.name.replace(/\.[^/.]+$/, '');
    const id = 'loc-' + Date.now().toString(36) + '-' + idx;
    const t = {
      id, title: cleanName, artist: 'Local File', album: 'Device Audio',
      dur: 0, blobUrl: URL.createObjectURL(file), source: 'Local',
      seed: hashSeed(cleanName), hue: hashSeed(cleanName) % 360
    };
    known.set(id, t);
    return t;
  });
  localTrackIds.push(...added.map(t => t.id));
  toast(`Loaded ${added.length} local audio file${added.length > 1 ? 's' : ''}`);
  if (location.hash === '#library') render();
  else playFrom(added.map(t => t.id), 0, 'Local Files');
  e.target.value = '';
});

async function importMusicQueries(rawText, sourceAppName = 'Connected Apps') {
  const lines = String(rawText || '')
    .split(/\r?\n|,/)
    .map(s => s.replace(/^#.*$/, '').trim())
    .filter(s => s.length >= 2 && !/^https?:\/\//i.test(s))
    .slice(0, 12);
  if (!lines.length) return toast('Enter song titles, artists, or upload a CSV / M3U / JSON export');

  toast(`Syncing ${lines.length} favorite queries for ${user.email}…`);
  data.importedQueries = [...new Set([...lines, ...(data.importedQueries || [])])].slice(0, 30);
  if (sourceAppName && !(data.connectedApps || []).includes(sourceAppName)) {
    data.connectedApps = [...(data.connectedApps || []), sourceAppName];
  }

  const matchedIds = [];
  for (const q of lines) {
    // Match Studio tracks first
    const localHit = studio.find(t => (t.title + ' ' + t.artist).toLowerCase().includes(q.toLowerCase()));
    if (localHit) matchedIds.push(localHit.id);
    try {
      const [iHit, aHit] = await Promise.allSettled([itunesSongs(q, 2), api('/tracks/search', { query: q, limit: 2 })]);
      if (iHit.status === 'fulfilled' && iHit.value[0]) matchedIds.push(iHit.value[0].id);
      if (aHit.status === 'fulfilled' && aHit.value[0]) matchedIds.push(aHit.value[0].id);
    } catch {}
  }

  const unique = [...new Set(matchedIds)];
  unique.forEach(id => { keep(id); if (!data.likes.includes(id)) data.likes.unshift(id); });
  let pl = data.lists.find(l => l.name === 'Synced From Music Apps');
  if (!pl && unique.length) pl = newList('Synced From Music Apps', unique);
  else if (pl && unique.length) pl.ids = [...new Set([...unique, ...pl.ids])];

  prune();
  save();
  toast(unique.length ? `Synced ${unique.length} playable tracks to ${user.email}` : 'Saved favorites to your email profile');
  render();
}

$('#importListInput').addEventListener('change', async e => {
  const file = e.target.files?.[0];
  if (!file) return;
  const text = await file.text();
  try {
    if (file.name.endsWith('.json')) {
      const parsed = JSON.parse(text);
      const queries = Array.isArray(parsed)
        ? parsed.map(x => typeof x === 'string' ? x : `${x.title || x.name || ''} ${x.artist || ''}`).filter(Boolean)
        : (parsed.tracks || parsed.items || []).map(x => `${x.title || x.name || ''} ${x.artist || ''}`).filter(Boolean);
      await importMusicQueries(queries.join('\n'), 'JSON Export');
    } else {
      const cleaned = text.split(/\r?\n/).filter(l => l && !l.startsWith('#EXTM3U')).map(l => l.replace(/^#EXTINF:[^,]*,/, '').trim());
      await importMusicQueries(cleaned.join('\n'), 'Playlist File');
    }
  } catch { toast('Could not parse playlist file'); }
  e.target.value = '';
});

/* ---------- PWA Install Prompt ---------- */
let deferredInstallPrompt = null;
window.addEventListener('beforeinstallprompt', e => {
  e.preventDefault();
  deferredInstallPrompt = e;
});

/* ---------- Reusable View Builders ---------- */
let term = '', searchTab = 'all', activeHomeLang = 'all', view = 0;

function songs(ids, listId, sourceLabel = 'Tracklist') {
  const items = ids.map(find).filter(Boolean);
  return '<ol class="tracklist" data-srclabel="' + esc(sourceLabel) + '">' + items.map((t, i) => `
    <li class="song" data-song="${esc(t.id)}">
      ${img(t)}
      <button class="meta" data-i="${i}">
        <b>${esc(t.title)}</b>
        <small>${t.explicit ? '<span class="badge explicit">E</span> ' : ''}${esc(t.artist)}${t.album ? ' • ' + esc(t.album) : ''}${t.lang ? ' • ' + esc(t.lang) : ''}</small>
      </button>
      <span class="dur">${fmt(t.dur)}</span>
      <button class="ic" data-like="${esc(t.id)}" aria-label="Like">${ic('heart')}</button>
      ${listId
        ? `<button class="ic" data-remove="${esc(t.id)}" aria-label="Remove from playlist">${ic('x')}</button>`
        : `<button class="ic" data-more="${esc(t.id)}" aria-label="More options">${ic('more')}</button>`}
    </li>`).join('') + '</ol>';
}

function albumCards(albums) {
  if (!albums || !albums.length) return '<p class="sub">No albums found right now.</p>';
  return '<div class="rail">' + albums.map(a => `
    <a class="album-card" href="#album-${esc(a.id)}">
      <div class="art-box">
        ${img(a, '')}
        <button type="button" class="play-fab" data-playalbum="${esc(a.id)}" aria-label="Play ${esc(a.title)}">${ic('play')}</button>
      </div>
      <b>${esc(a.title)}</b>
      <small>${esc(a.lang || a.genre || 'Album')} • ${esc(a.artist)}</small>
    </a>`).join('') + '</div>';
}

function artistCards(artists) {
  if (!artists || !artists.length) return '';
  return '<div class="rail">' + artists.map(ar => `
    <a class="artist-card" href="#artist-${esc(ar.id)}">
      <img src="${esc(ar.img || drawn({ id: ar.id, seed: hashSeed(ar.name), hue: hashSeed(ar.name) % 360 }))}" alt="" loading="lazy">
      <b>${esc(ar.name)}</b>
    </a>`).join('') + '</div>';
}

function speedDialHtml() {
  const ids = (data.speedDial || []).filter(id => find(id) || findAlbum(id));
  if (!ids.length) return '';
  return `<div class="sec-head"><div class="sec-head-title"><small>PINNED FAVORITES</small><h2>Speed Dial</h2></div></div>
    <div class="speed-grid">` + ids.map(id => {
    const alb = findAlbum(id);
    if (alb) return `<a class="speed-card" href="#album-${esc(alb.id)}">${img(alb, '')}<div class="meta"><b>${esc(alb.title)}</b><small>Album • ${esc(alb.artist)}</small></div></a>`;
    const t = find(id);
    return `<button type="button" class="speed-card" data-playone="${esc(t.id)}">${img(t, '')}<div class="meta"><b>${esc(t.title)}</b><small>${esc(t.artist)}</small></div></button>`;
  }).join('') + '</div>';
}

function appBar(title) {
  return `<header class="app-bar">
    <div class="app-bar-left"><h1>${esc(title)}</h1></div>
    <div class="app-bar-actions">
      <a class="ic" href="#history" title="Listening History" aria-label="History">${ic('hist')}</a>
      <a class="ic" href="#stats" title="My Top 50 Stats" aria-label="My Top 50">${ic('stats')}</a>
      <a class="ic" href="#downloads" title="Downloads & App Export" aria-label="Downloads">${ic('download')}</a>
      <a class="ic" href="#settings" title="Settings & Appearance" aria-label="Settings">${ic('gear')}</a>
    </div>
  </header>`;
}

function footerCreditHtml() {
  return `<footer class="app-footer">
    <div>
      <div>Done by <strong>SYED SAMEER AHAMED</strong></div>
      <div class="sub">Email: <a href="mailto:sameerahamedsyed777@gmail.com">sameerahamedsyed777@gmail.com</a></div>
    </div>
    <div class="row" style="margin-top:0">
      <a class="btn sm go" href="#downloads">${ic('download')} Downloads &amp; App</a>
    </div>
  </footer>`;
}

function mark() {
  $$('li.song').forEach(li => {
    const id = li.dataset.song;
    li.classList.toggle('now', id === cur?.id);
    const lb = li.querySelector('[data-like]');
    if (lb) lb.className = 'ic' + (data.likes.includes(id) ? ' on liked' : '');
  });
}

const offlineFallback = () => `
  <div class="notice">${inPreview ? 'This hosted preview blocks external streaming. All 10 Studio Albums & 50 Songs work natively!' : 'Live streams are offline right now. Enjoy 50 built-in Studio Songs across 10 Albums!'} <button class="btn sm" data-retry>Retry</button></div>
  <div class="sec-head"><div class="sec-head-title"><h2>Studio Offline Albums</h2></div></div>
  ${albumCards(STUDIO_ALBUMS)}
  <div class="sec-head"><div class="sec-head-title"><h2>Studio Tracks</h2></div></div>
  ${songs(studio.slice(0, 20).map(t => t.id), null, 'Studio Offline')}`;

async function remote(box, job, empty, sourceLabel) {
  const mine = view, el = $(box);
  if (!el) return;
  el.innerHTML = '<p class="sub">Loading…</p>';
  try {
    const list = await job();
    if (mine !== view) return;
    el.innerHTML = list.length ? songs(list.map(t => t.id), null, sourceLabel) : `<p class="sub">${empty}</p>`;
  } catch {
    if (mine !== view) return;
    el.innerHTML = offlineFallback();
  }
  mark();
}

const header = (t, s, play = true) => `
  <div class="row" style="margin-top:0;justify-content:space-between">
    <div><h2 style="font-size:24px">${esc(t)}</h2><p class="sub" style="margin:4px 0 0">${esc(s)}</p></div>
    ${play ? '<div class="row" style="margin-top:0"><button class="btn go" data-all>Play all</button><button class="btn" data-mix>Shuffle</button></div>' : ''}
  </div>`;

const worldTiles = () => '<div class="grid">' + Object.entries(WORLD).map(([k, w]) =>
  `<a class="tile" style="--h:${w[2]}" href="#w-${k}"><b>${w[0]}</b><span>${w[1]}</span></a>`
).join('') + '</div>';

/* ---------- Route Renderer ---------- */
async function render() {
  if (!user) return;
  view++;
  const mine = view;
  const h = location.hash.slice(1) || 'home';
  const v = $('#view');

  $$('nav a').forEach(a => {
    const navKey = a.dataset.nav;
    const active = h === navKey ||
      (navKey === 'world' && (h.startsWith('w-') || h.startsWith('g-') || h.startsWith('lang-'))) ||
      (navKey === 'library' && ['liked', 'studio'].includes(h)) ||
      (navKey === 'home' && h.startsWith('album-'));
    a.classList.toggle('on', active);
  });

  const pl = data.lists.find(l => l.id === h);

  if (h === 'world') {
    v.innerHTML = appBar('World & Languages') +
      '<p class="sub">Music across the world in 18+ languages, regions and moods</p>' +
      '<div class="sec-head"><div class="sec-head-title"><small>EVERY LANGUAGE</small><h2>Browse by Language</h2></div></div>' +
      '<div class="mood-pills">' + LANGUAGES.map(l =>
        `<a class="mood-pill" style="--h:${l.hue}" href="#lang-${l.id}"><span>${esc(l.name)}</span></a>`
      ).join('') + '</div>' +
      '<div class="sec-head"><div class="sec-head-title"><h2>Around the World</h2></div></div>' + worldTiles() +
      '<div class="sec-head"><div class="sec-head-title"><small>ECHO × BYTUNE</small><h2>Spotlight &amp; Podcasts</h2></div></div>' +
      '<div class="chips"><a class="chip on" href="#podcasts">Podcasts &amp; Audio Shows</a></div>' +
      '<div class="sec-head"><div class="sec-head-title"><h2>Genres</h2></div></div>' +
      '<div class="chips">' + GENRES.map((g, idx) => `<a class="chip" href="#g-${idx}">${esc(g)}</a>`).join('') + '</div>' +
      footerCreditHtml();
  }
  else if (h === 'podcasts') {
    v.innerHTML = appBar('Podcasts') + header('Echo Podcasts', 'Listen to trending music & culture podcasts alongside your library') + '<div id="remote"></div>' + footerCreditHtml();
    remote('#remote', () => loadPodcasts('music podcast'), 'No podcasts found right now.', 'Podcasts');
  }
  else if (h.startsWith('lang-')) {
    const lid = h.slice(5);
    const lang = LANG_MAP.get(lid) || LANGUAGES[0];
    v.innerHTML = appBar(lang.name + ' Music') + header(lang.name, lang.region) + '<div id="remote"></div>' + footerCreditHtml();
    remote('#remote', () => loadLanguageFeed(lid, 30), 'No tracks found for this language.', lang.name);
  }
  else if (h.startsWith('w-') && WORLD[h.slice(2)]) {
    const w = WORLD[h.slice(2)];
    v.innerHTML = appBar(w[0]) + header(w[0], w[1]) + '<div id="remote"></div>' + footerCreditHtml();
    remote('#remote', () => loadWorld(h.slice(2)), 'No songs found right now.', w[0]);
  }
  else if (h.startsWith('g-') && GENRES[h.slice(2)]) {
    const g = GENRES[h.slice(2)];
    v.innerHTML = appBar(g) + header(g, 'Trending this month') + '<div id="remote"></div>' + footerCreditHtml();
    remote('#remote', () => api('/tracks/trending', { genre: g, time: 'month', limit: 30 }), 'No songs found right now.', g);
  }
  else if (h.startsWith('album-')) {
    const aid = h.slice(6);
    const alb = findAlbum(aid);
    if (!alb) { v.innerHTML = appBar('Album') + '<p class="sub">Album not found.</p>'; return; }
    const isSaved = (data.savedAlbums || []).includes(alb.id);
    const isPinned = (data.speedDial || []).includes(alb.id);
    v.innerHTML = appBar('Album') + `
      <div class="hero-card">
        ${img(alb, 'hero-art')}
        <div class="hero-info">
          <span class="badge">${esc(alb.source || 'Album')} • ${esc(alb.lang || alb.genre || 'Music')} • ${esc(alb.year || 2026)}</span>
          <h1 style="margin-top:8px">${esc(alb.title)}</h1>
          <p class="sub">${esc(alb.artist)} • ${esc(alb.genre || 'Album')}</p>
          ${alb.description ? `<p class="sub" style="margin-top:8px;max-width:56ch">${esc(alb.description)}</p>` : ''}
          <div class="row">
            <button class="btn go" data-all>Play Album</button>
            <button class="btn" data-mix>Shuffle</button>
            <button class="btn" data-savealbum="${esc(alb.id)}">${isSaved ? 'Saved ✓' : 'Save Album'}</button>
            <button class="btn" data-pinalbum="${esc(alb.id)}">${isPinned ? 'Pinned ✓' : 'Pin Speed Dial'}</button>
          </div>
        </div>
      </div>
      <div id="albumTracks"><p class="sub">Loading album tracks…</p></div>` + footerCreditHtml();
    try {
      const tracks = await loadAlbumTracks(alb);
      if (mine !== view) return;
      const box = $('#albumTracks');
      if (box) box.innerHTML = tracks.length ? songs(tracks.map(t => t.id), null, alb.title) : '<p class="sub">No playable tracks found in this album.</p>';
      mark();
    } catch {
      if (mine !== view) return;
      const box = $('#albumTracks');
      if (box) box.innerHTML = '<p class="sub">Could not load album tracks right now.</p>';
    }
  }
  else if (h.startsWith('artist-')) {
    const arid = h.slice(7);
    const ar = artistStore.get(arid);
    const aName = ar?.name || decodeURIComponent(arid.replace(/^it-/, ''));
    v.innerHTML = appBar('Artist') + `
      <div class="hero-card">
        <img class="hero-art round" src="${esc(ar?.img || drawn({ id: arid, seed: hashSeed(aName), hue: hashSeed(aName) % 360 }))}" alt="">
        <div class="hero-info">
          <span class="badge">Artist</span>
          <h1 style="margin-top:8px">${esc(aName)}</h1>
          ${ar?.bio ? `<p class="sub">${esc(ar.bio.slice(0, 140))}</p>` : ''}
          <div class="row"><button class="btn go" data-all>Play Top Tracks</button><button class="btn" data-mix>Shuffle</button></div>
        </div>
      </div>
      <div id="artistTracks"><p class="sub">Loading artist tracks…</p></div>` + footerCreditHtml();
    try {
      const list = ar?.auid ? await api(`/users/${encodeURIComponent(ar.auid)}/tracks`, { limit: 25 }) : await itunesSongs(aName, 20);
      if (mine !== view) return;
      const box = $('#artistTracks');
      if (box) box.innerHTML = list.length ? songs(list.map(t => t.id), null, aName) : '<p class="sub">No tracks available.</p>';
      mark();
    } catch {
      if (mine !== view) return;
      const box = $('#artistTracks');
      if (box) box.innerHTML = '<p class="sub">Could not load artist tracks right now.</p>';
    }
  }
  else if (h === 'search') {
    v.innerHTML = appBar('Search') + `
      <form id="sform" class="search-bar">
        ${ic('search')}
        <input id="q" type="search" placeholder="Songs, albums, artists or languages…" aria-label="Search music" value="${esc(term)}">
        ${term ? `<button type="button" class="ic" id="clearSearch" aria-label="Clear">${ic('x')}</button>` : ''}
        <button class="btn go sm">Search</button>
      </form>
      <div class="chips" id="searchTabs">
        ${[['all', 'All'], ['songs', 'Songs'], ['albums', 'Albums'], ['artists', 'Artists'], ['studio', 'Studio Offline']].map(([k, lbl]) =>
          `<button type="button" class="chip ${searchTab === k ? 'on' : ''}" data-searchtab="${k}">${lbl}</button>`
        ).join('')}
      </div>
      <div id="remote" style="margin-top:14px"></div>` + footerCreditHtml();
    if (term) runSearch();
    else $('#remote').innerHTML = `
      <div class="sec-head"><div class="sec-head-title"><h2>Global Quick Searches</h2></div></div>
      <div class="chips">
        ${['Arijit Singh', 'Justin Bieber', 'BTS', 'Anirudh Ravichander', 'Bad Bunny', 'Tame Impala', 'YOASOBI', 'Amr Diab', 'Burna Boy', 'Daft Punk'].map(q =>
          `<button type="button" class="chip" data-quicksearch="${esc(q)}">${esc(q)}</button>`
        ).join('')}
      </div>
      <div class="sec-head"><div class="sec-head-title"><h2>10 Studio Offline Albums (50 Songs)</h2></div></div>
      ${albumCards(STUDIO_ALBUMS)}`;
  }
  else if (h === 'library') {
    const savedAlbs = (data.savedAlbums || []).map(findAlbum).filter(Boolean);
    v.innerHTML = appBar('Library') + `
      <p class="sub">Synced to <b>${esc(user.email)}</b></p>
      <div class="row">
        <button type="button" class="btn go" id="pickLocalBtn">${ic('folder')} Add Local Audio</button>
        <button type="button" class="btn" id="importFileBtn">Import CSV / M3U / JSON</button>
        <a class="btn" href="#downloads">${ic('download')} Downloads Page</a>
      </div>
      <form id="newform" class="row">
        <input class="field" id="plname" placeholder="New playlist name" aria-label="Playlist name" maxlength="40" required style="flex:1 1 200px;width:auto">
        <button class="btn go">Create</button>
      </form>
      <div class="sec-head"><div class="sec-head-title"><h2>Collections</h2></div></div>
      <div class="grid">
        <a class="tile" style="--h:340" href="#liked"><b>Liked Songs</b><span>${data.likes.length} saved</span></a>
        <a class="tile" style="--h:170" href="#studio"><b>Studio Offline</b><span>${STUDIO_ALBUMS.length} albums • ${studio.length} songs</span></a>
        <a class="tile" style="--h:255" href="#stats"><b>My Top 50</b><span>Personal ranking</span></a>
        ${data.lists.map((l, i) => `<a class="tile" style="--h:${(i * 67 + 45) % 360}" href="#${l.id}"><b>${esc(l.name)}</b><span>${l.ids.length} songs</span></a>`).join('')}
      </div>
      ${savedAlbs.length ? `<div class="sec-head"><div class="sec-head-title"><h2>Saved Albums</h2></div></div>${albumCards(savedAlbs)}` : ''}
      ${localTrackIds.length ? `<div class="sec-head"><div class="sec-head-title"><h2>Local Files (${localTrackIds.length})</h2></div></div>${songs(localTrackIds, null, 'Local Files')}` : ''}
      <div class="row phoneonly" style="margin-top:24px"><button class="btn" data-out>Sign out</button></div>` + footerCreditHtml();
  }
  else if (h === 'liked') {
    v.innerHTML = appBar('Liked Songs') + header('Liked Songs', `${data.likes.length} songs synced to ${user.email}`, data.likes.length > 0) +
      (data.likes.length ? songs(data.likes, null, 'Liked Songs') : '<p class="sub">Tap the heart on any song to save it here.</p>') + footerCreditHtml();
  }
  else if (h === 'studio') {
    v.innerHTML = appBar('Studio Offline') + header('Studio Offline', `${STUDIO_ALBUMS.length} global albums & ${studio.length} songs with synced lyrics — 100% offline`) +
      albumCards(STUDIO_ALBUMS) +
      '<div class="sec-head"><div class="sec-head-title"><h2>All 50 Studio Songs</h2></div></div>' +
      songs(studio.map(t => t.id), null, 'Studio Offline') + footerCreditHtml();
  }
  else if (h === 'stats') {
    const top50 = Object.entries(data.plays).sort((a, b) => b[1] - a[1]).slice(0, 50);
    const totalPlays = Object.values(data.plays).reduce((a, b) => a + b, 0);
    const artistCount = {};
    top50.forEach(([id, cnt]) => { const t = find(id); if (t) artistCount[t.artist] = (artistCount[t.artist] || 0) + cnt; });
    const topArtists = Object.entries(artistCount).sort((a, b) => b[1] - a[1]).slice(0, 6);
    v.innerHTML = appBar('My Top 50') + `
      <p class="sub">Listening insights tracked for <b>${esc(user.email)}</b></p>
      <div class="stats">
        <div class="stat"><b>${totalPlays}</b><span>Total plays</span></div>
        <div class="stat"><b>${data.secs / 60 | 0}</b><span>Minutes listened</span></div>
        <div class="stat"><b>${data.likes.length}</b><span>Liked songs</span></div>
        <div class="stat"><b>${(data.savedAlbums || []).length + data.lists.length}</b><span>Albums &amp; lists</span></div>
      </div>
      ${topArtists.length ? `<div class="sec-head"><div class="sec-head-title"><h2>Top Artists</h2></div></div><div class="chips">${topArtists.map(([a, c]) => `<span class="chip">${esc(a)} • ${c} plays</span>`).join('')}</div>` : ''}
      <div class="sec-head"><div class="sec-head-title"><h2>My Top 50 Tracks</h2></div>${top50.length ? '<button class="btn sm go" data-all>Play Top 50</button>' : ''}</div>
      ${top50.length ? songs(top50.map(x => x[0]), null, 'My Top 50') : '<p class="sub">Start listening to build your Top 50 chart.</p>'}` + footerCreditHtml();
  }
  else if (h === 'history') {
    const histIds = (data.history || []).map(x => x.id).filter((id, i, arr) => find(id) && arr.indexOf(id) === i);
    v.innerHTML = appBar('History') +
      `<div class="row" style="margin-top:0;justify-content:space-between"><p class="sub">Tracks played on ${esc(user.email)}</p>${histIds.length ? '<button class="btn sm" id="clearHistBtn">Clear history</button>' : ''}</div>` +
      (histIds.length ? songs(histIds, null, 'Listening History') : '<p class="sub">No listening history yet.</p>') + footerCreditHtml();
  }
  else if (h === 'settings') {
    const p = data.prefs;
    v.innerHTML = appBar('Settings') + `
      <p class="sub">Customize theme, player backdrop, favorite languages &amp; account</p>
      <div class="sec-head"><div class="sec-head-title"><h2>Appearance</h2></div></div>
      <div class="settings-group">
        <div class="setting-row">
          <div><b>Color Theme</b><div class="sub">Meld Dynamic, Teal Haven, AMOLED Black or Light</div></div>
          <select id="setTheme">
            <option value="meld-dark" ${p.theme === 'meld-dark' ? 'selected' : ''}>Meld Rose Dark</option>
            <option value="bytune-dark" ${p.theme === 'bytune-dark' ? 'selected' : ''}>ByTune Obsidian</option>
            <option value="echo-cream" ${p.theme === 'echo-cream' ? 'selected' : ''}>Echo Cream Light</option>
            <option value="teal-dark" ${p.theme === 'teal-dark' ? 'selected' : ''}>Teal Haven Dark</option>
            <option value="amoled" ${p.theme === 'amoled' ? 'selected' : ''}>AMOLED Pure Black</option>
            <option value="light" ${p.theme === 'light' ? 'selected' : ''}>Clean Light</option>
            <option value="auto" ${p.theme === 'auto' ? 'selected' : ''}>Follow System</option>
          </select>
        </div>
        <div class="setting-row">
          <div><b>Player Background</b><div class="sub">Backdrop style in full-screen Now Playing</div></div>
          <select id="setPlayerBg">
            <option value="blur" ${p.playerBg === 'blur' ? 'selected' : ''}>Blurred Cover Art</option>
            <option value="gradient" ${p.playerBg === 'gradient' ? 'selected' : ''}>Dynamic Gradient</option>
            <option value="primary" ${p.playerBg === 'primary' ? 'selected' : ''}>Primary Tint</option>
            <option value="oled" ${p.playerBg === 'oled' ? 'selected' : ''}>AMOLED Black</option>
          </select>
        </div>
      </div>
      <div class="sec-head"><div class="sec-head-title"><h2>Player &amp; Audio</h2></div></div>
      <div class="settings-group">
        <div class="setting-row">
          <div><b>10-Band Equalizer</b><div class="sub">Current preset: ${esc(p.eqPreset)} (${p.eqOn ? 'On' : 'Off'})</div></div>
          <button class="btn sm go" id="openEqSettingsBtn">Open EQ</button>
        </div>
        <div class="setting-row">
          <div><b>Local Audio Files</b><div class="sub">Play MP3, WAV, M4A, OGG stored on your device</div></div>
          <button class="btn sm" id="pickLocalSettingsBtn">Browse Files</button>
        </div>
      </div>
      <div class="sec-head"><div class="sec-head-title"><h2>Email Account (${esc(user.email)})</h2></div></div>
      <div class="settings-group">
        <div class="setting-row">
          <div><b>${esc(user.name)}</b><div class="sub">${esc(user.email)} • ${serverMode ? 'Full-Stack Server Sync' : 'Browser Storage'}</div></div>
          <button class="btn sm" data-out>Sign out</button>
        </div>
      </div>` + footerCreditHtml();
  }
  else if (h === 'downloads') {
    v.innerHTML = appBar('Downloads & Export') + `
      <p class="sub">Download offline audio tracks, export your playlists &amp; install Tunehaven on mobile or desktop</p>
      <div class="dl-grid">
        <div class="dl-card">
          <div>
            <span class="badge">PWA App</span>
            <h3 style="margin-top:8px">Install Mobile &amp; Web App</h3>
            <p class="sub">Install Tunehaven onto Android, iPhone or Desktop home screen for standalone app mode.</p>
          </div>
          <button type="button" class="btn go" id="installAppBtn">${ic('download')} Install App</button>
        </div>
        <div class="dl-card">
          <div>
            <span class="badge">Account Backup</span>
            <h3 style="margin-top:8px">Export Account &amp; Stats</h3>
            <p class="sub">Save all liked songs, playlists &amp; Top 50 stats for <b>${esc(user.email)}</b> as JSON.</p>
          </div>
          <button type="button" class="btn" id="exportLibBtn">${ic('download')} Download Library (.json)</button>
        </div>
        <div class="dl-card">
          <div>
            <span class="badge">Playlist File</span>
            <h3 style="margin-top:8px">Download Liked Playlist (.m3u)</h3>
            <p class="sub">Export your ${data.likes.length} liked tracks to open in VLC or any media player.</p>
          </div>
          <button type="button" class="btn" id="dlLikedM3uBtn">${ic('download')} Download Liked .m3u</button>
        </div>
      </div>

      <div class="sec-head"><div class="sec-head-title"><small>OFFLINE WAV AUDIO</small><h2>Download Studio Albums (50 Songs)</h2></div></div>
      <div class="dl-grid">
        ${STUDIO_ALBUMS.map(a => `
          <div class="dl-card">
            <div style="display:flex;gap:12px;align-items:center">
              ${img(a, 'art')}
              <div class="meta"><b>${esc(a.title)}</b><small>${esc(a.artist)} • ${esc(a.lang)}</small></div>
            </div>
            <div class="row" style="margin-top:0">
              <a class="btn sm" href="#album-${esc(a.id)}">Open</a>
              <button type="button" class="btn sm go" data-dlalbum="${esc(a.id)}">${ic('download')} Download Tracks</button>
            </div>
          </div>`).join('')}
      </div>

      <div class="sec-head"><div class="sec-head-title"><small>SINGLE TRACK DOWNLOADS</small><h2>Studio Tracks (.wav)</h2></div></div>
      <ol class="tracklist">
        ${studio.slice(0, 20).map(t => `
          <li class="song" data-song="${esc(t.id)}">
            ${img(t)}
            <div class="meta"><b>${esc(t.title)}</b><small>${esc(t.artist)} • ${esc(t.album)} • ${esc(t.lang)}</small></div>
            <span class="dur">${fmt(t.dur)}</span>
            <button type="button" class="btn sm go" data-dltrack="${esc(t.id)}">${ic('download')} WAV</button>
          </li>`).join('')}
      </ol>

      <div class="notice" style="margin-top:26px">
        <h3 style="margin-bottom:6px">Developer &amp; Project Credits</h3>
        <p style="margin:4px 0"><strong>Done by SYED SAMEER AHAMED</strong></p>
        <p style="margin:4px 0">Email: <a href="mailto:sameerahamedsyed777@gmail.com">sameerahamedsyed777@gmail.com</a></p>
        <p class="sub" style="margin:6px 0 0">Full-stack Node/Python + GitHub Pages &amp; Mobile PWA ready.</p>
      </div>`;
  }
  else if (pl) {
    v.innerHTML = appBar(pl.name) + header(pl.name, `${pl.ids.length} saved songs`) +
      `<div class="row"><button class="btn sm" data-dlpl="${esc(pl.id)}">${ic('download')} Download .m3u</button><button class="btn sm" data-delete>Delete playlist</button></div>` +
      (pl.ids.length ? songs(pl.ids, pl.id, pl.name) : '<p class="sub">Empty playlist. Tap ⋮ on any song to add tracks here.</p>') + footerCreditHtml();
  }
  else {
    // HOME DASHBOARD
    const hr = new Date().getHours(), greet = hr < 12 ? 'Good morning' : hr < 17 ? 'Good afternoon' : 'Good evening';
    const favLangObjs = (data.favLangs || ['english', 'hindi']).map(id => LANG_MAP.get(id)).filter(Boolean);
    const totalPlays = Object.values(data.plays).reduce((a, b) => a + b, 0);

    v.innerHTML = appBar('Home') + `
      <p class="sub" style="margin-top:-10px">${greet}, ${esc(user.name)} • All languages, all albums</p>

      <!-- Real Email / Gmail Dashboard Column + Connected Music Apps Sync -->
      <div class="dash-account">
        <div class="account-card">
          <div class="account-card-head">
            <span class="badge">${serverMode ? 'Full-Stack Synced' : 'Device Synced'}</span>
            <span class="sub">${totalPlays} plays • ${data.likes.length} likes</span>
          </div>
          <h3 style="margin-top:2px">${esc(user.name)}</h3>
          <div class="email-chip" title="${esc(user.email)}">${ic('mail')} <span>${esc(user.email)}</span></div>
          <div class="chips" style="margin-top:4px">
            ${favLangObjs.map(l => `<a class="chip on" href="#lang-${l.id}">${esc(l.name)}</a>`).join('')}
            <a class="chip" href="#world">+ All 18 Languages</a>
          </div>
        </div>

        <div class="account-card">
          <div class="account-card-head">
            <h3>Sync Favorites From Music Apps</h3>
            <span class="badge mute">${(data.connectedApps || []).length ? esc(data.connectedApps.join(', ')) : 'Spotify / YT / Apple'}</span>
          </div>
          <p class="sub" style="margin:0;font-size:12.5px">External apps keep private history locked behind OAuth, so paste your favorite songs/artists or upload a CSV/M3U/JSON playlist export to sync them straight to <b>${esc(user.email)}</b>:</p>
          <textarea class="sync-textarea" id="appSyncInput" placeholder="e.g. Kesariya - Arijit Singh&#10;Blinding Lights - The Weeknd&#10;Seven - Jung Kook"></textarea>
          <div class="row" style="margin-top:2px">
            <button type="button" class="btn sm go" id="syncAppsBtn">Sync to My Email</button>
            <button type="button" class="btn sm" id="importFileBtn">Upload CSV / M3U / JSON</button>
          </div>
        </div>
      </div>

      ${speedDialHtml()}

      <div class="sec-head">
        <div class="sec-head-title"><small>GLOBAL LANGUAGES</small><h2>Music Across Every Language</h2></div>
        <a class="pill-btn" href="#world">All 18+ Languages</a>
      </div>
      <div class="chips" id="homeLangChips">
        ${LANGUAGES.slice(0, 12).map(l => `<button type="button" class="chip ${activeHomeLang === l.id ? 'on' : ''}" data-homelang="${l.id}">${esc(l.name)}</button>`).join('')}
      </div>
      <div id="langFeed"><p class="sub">Loading music across languages…</p></div>

      <div class="sec-head">
        <div class="sec-head-title"><small>ECHO × BYTUNE × MELD</small><h2 class="accent">Spotlight Hits</h2></div>
        <button class="btn sm" data-playspotlight>Play all</button>
      </div>
      <div id="spotlightHits"><p class="sub">Loading spotlight songs…</p></div>

      <div class="sec-head">
        <div class="sec-head-title"><small>FOR ${esc(user.email.toUpperCase())}</small><h2 class="accent">Quick picks</h2></div>
        <button class="btn sm" data-playpicks>Play all</button>
      </div>
      <div id="quickPicks"><p class="sub">Loading quick picks…</p></div>

      <div class="sec-head">
        <div class="sec-head-title"><small>FEATURED COLLECTION</small><h2>Global Albums &amp; Mixes (10 Studio + Live)</h2></div>
        <a class="pill-btn" href="#studio">All 50 Studio</a>
      </div>
      <div id="homeAlbums">${albumCards(STUDIO_ALBUMS)}</div>

      <div class="sec-head"><div class="sec-head-title"><small>DISCOVER ARTISTS</small><h2>Featured Artists</h2></div></div>
      <div id="homeArtists"><p class="sub">Loading artists…</p></div>

      ${data.recent.length ? `<div class="sec-head"><div class="sec-head-title"><h2>Played recently</h2></div></div>${songs(data.recent.slice(0, 6), null, 'Recently Played')}` : ''}

      <div class="sec-head"><div class="sec-head-title"><small>LIVE CHARTS</small><h2>Trending Worldwide</h2></div></div>
      <div id="homeTrending"><p class="sub">Loading worldwide trending…</p></div>
      ${footerCreditHtml()}`;

    loadHomeFeeds(mine);
  }
  mark();
}

async function loadHomeFeeds(mine) {
  // 0. Echo & ByTune Spotlight Hits (Blinding Lights, Starboy, Dreams, Easy On Me, Levitating, STAY, Peaches, etc.)
  try {
    const spotList = await loadEchoBytuneSpotlight();
    if (mine !== view) return;
    const spEl = $('#spotlightHits');
    if (spEl) {
      spEl.innerHTML = songs(spotList.map(t => t.id), null, 'Echo × ByTune Spotlight');
      mark();
    }
  } catch {
    if (mine !== view) return;
    const spEl = $('#spotlightHits');
    if (spEl) { spEl.innerHTML = songs(studio.slice(0, 8).map(t => t.id), null, 'Studio Spotlight'); mark(); }
  }

  // 1. Language Feed
  try {
    const langList = await loadLanguageFeed(activeHomeLang, 10);
    if (mine !== view) return;
    const lf = $('#langFeed');
    if (lf) {
      lf.innerHTML = langList.length ? songs(langList.slice(0, 8).map(t => t.id), null, (LANG_MAP.get(activeHomeLang)?.name || 'Global') + ' Mix') : songs(studio.slice(0, 6).map(t => t.id), null, 'Studio Mix');
      mark();
    }
  } catch {
    if (mine !== view) return;
    const lf = $('#langFeed');
    if (lf) { lf.innerHTML = songs(studio.slice(0, 6).map(t => t.id), null, 'Studio Mix'); mark(); }
  }

  // 2. Quick Picks (Personalized by user's favLangs + liked/imported artists + trending)
  try {
    const favLang = (data.favLangs && data.favLangs[0]) ? (LANG_MAP.get(data.favLangs[0])?.query || 'top hits') : 'top hits';
    const [audiusHot, favHits] = await Promise.allSettled([
      api('/tracks/trending', { time: 'week', limit: 8 }),
      itunesSongs(data.importedQueries?.[0] || favLang, 6)
    ]);
    if (mine !== view) return;
    const picks = [
      ...(favHits.status === 'fulfilled' ? favHits.value.slice(0, 5) : []),
      ...(audiusHot.status === 'fulfilled' ? audiusHot.value.slice(0, 5) : [])
    ];
    const qpEl = $('#quickPicks');
    if (qpEl) {
      qpEl.innerHTML = picks.length ? songs(picks.map(t => t.id), null, 'Quick Picks') : songs(studio.slice(0, 8).map(t => t.id), null, 'Studio Quick Picks');
      mark();
    }
  } catch {
    if (mine !== view) return;
    const qpEl = $('#quickPicks');
    if (qpEl) { qpEl.innerHTML = songs(studio.slice(0, 8).map(t => t.id), null, 'Studio Quick Picks'); mark(); }
  }

  // 3. Albums
  try {
    const [apRes, itRes] = await Promise.allSettled([
      apiPlaylists('/playlists/trending', { limit: 6 }),
      itunesAlbums('global top hits', 6)
    ]);
    if (mine !== view) return;
    const mergedAlbums = [
      ...STUDIO_ALBUMS,
      ...(itRes.status === 'fulfilled' ? itRes.value : []),
      ...(apRes.status === 'fulfilled' ? apRes.value : [])
    ];
    const haEl = $('#homeAlbums');
    if (haEl) haEl.innerHTML = albumCards(mergedAlbums);
  } catch {}

  // 4. Artists
  try {
    const artists = await apiArtists('music');
    if (mine !== view) return;
    artists.forEach(a => artistStore.set(a.id, a));
    const harEl = $('#homeArtists');
    if (harEl) harEl.innerHTML = artists.length ? artistCards(artists.slice(0, 10)) : '';
  } catch {
    if (mine !== view) return;
    const harEl = $('#homeArtists');
    if (harEl) harEl.innerHTML = '';
  }

  // 5. Trending Worldwide
  remote('#homeTrending', () => loadWorld('global'), 'No trending tracks right now.', 'Trending Worldwide');
}

async function runSearch() {
  const mine = view, el = $('#remote');
  if (!el || !term) return;
  el.innerHTML = '<p class="sub">Searching songs, albums, languages &amp; artists…</p>';

  const studioMatches = studio.filter(t => (t.title + ' ' + t.artist + ' ' + t.album + ' ' + t.genre + ' ' + (t.lang || '')).toLowerCase().includes(term.toLowerCase()));
  const studioAlbumMatches = STUDIO_ALBUMS.filter(a => (a.title + ' ' + a.artist + ' ' + a.genre + ' ' + (a.lang || '')).toLowerCase().includes(term.toLowerCase()));

  if (searchTab === 'studio') {
    el.innerHTML = (studioAlbumMatches.length ? '<h3>Studio Albums</h3>' + albumCards(studioAlbumMatches) : '') +
      (studioMatches.length ? '<h3>Studio Songs</h3>' + songs(studioMatches.map(t => t.id), null, 'Studio Search') : '<p class="sub">No Studio tracks match that search.</p>');
    mark();
    return;
  }

  try {
    const [aSongs, iSongs, aAlbums, iAlbums, aArtists] = await Promise.allSettled([
      api('/tracks/search', { query: term, limit: 15 }),
      itunesSongs(term, 12),
      apiPlaylists('/playlists/search', { query: term, limit: 8 }),
      itunesAlbums(term, 8),
      apiArtists(term)
    ]);
    if (mine !== view) return;

    const allSongs = [
      ...studioMatches,
      ...(iSongs.status === 'fulfilled' ? iSongs.value : []),
      ...(aSongs.status === 'fulfilled' ? aSongs.value : [])
    ];
    const allAlbums = [
      ...studioAlbumMatches,
      ...(iAlbums.status === 'fulfilled' ? iAlbums.value : []),
      ...(aAlbums.status === 'fulfilled' ? aAlbums.value : [])
    ];
    const allArtists = aArtists.status === 'fulfilled' ? aArtists.value : [];
    allArtists.forEach(a => artistStore.set(a.id, a));

    let html = '';
    if (searchTab === 'all' && allSongs[0]) {
      const top = allSongs[0];
      html += `<div class="sec-head" style="margin-top:4px"><div class="sec-head-title"><h2 class="accent">Top result</h2></div></div>
        <div class="top-result-card">
          ${img(top, '')}
          <div class="meta" style="flex:1"><b>${esc(top.title)}</b><small>${esc(top.artist)} • ${esc(top.source)}</small></div>
          <button class="btn go sm" data-playone="${esc(top.id)}">Play</button>
        </div>`;
    }
    if ((searchTab === 'all' || searchTab === 'albums') && allAlbums.length) {
      html += `<div class="sec-head"><div class="sec-head-title"><h2>Albums &amp; Playlists</h2></div></div>` + albumCards(allAlbums);
    }
    if ((searchTab === 'all' || searchTab === 'artists') && allArtists.length) {
      html += `<div class="sec-head"><div class="sec-head-title"><h2>Artists</h2></div></div>` + artistCards(allArtists);
    }
    if ((searchTab === 'all' || searchTab === 'songs')) {
      html += `<div class="sec-head"><div class="sec-head-title"><h2>Songs</h2></div></div>` +
        (allSongs.length ? songs(allSongs.map(t => t.id), null, `Search: ${term}`) : '<p class="sub">No songs matched.</p>');
    }
    el.innerHTML = html || '<p class="sub">No matches found.</p>';
    mark();
  } catch {
    if (mine !== view) return;
    el.innerHTML = offlineFallback();
    mark();
  }
}

/* ---------- View Event Delegation ---------- */
const queueOf = el => [...el.querySelectorAll('li.song')].map(li => li.dataset.song);
const V = $('#view');

V.addEventListener('click', async e => {
  const b = e.target.closest('button');
  if (!b) return;
  const d = b.dataset, h = location.hash.slice(1);

  if (d.i !== undefined) {
    const ol = b.closest('ol');
    playFrom(queueOf(ol), +d.i, ol.dataset.srclabel || 'Playlist');
  } else if (d.playone) {
    playFrom([d.playone], 0, 'Quick Play');
  } else if (d.playpicks !== undefined) {
    const ol = $('#quickPicks ol');
    if (ol) playFrom(queueOf(ol), 0, 'Quick Picks');
  } else if (d.playspotlight !== undefined) {
    const ol = $('#spotlightHits ol');
    if (ol) playFrom(queueOf(ol), 0, 'Echo × ByTune Spotlight');
  } else if (d.playalbum) {
    e.preventDefault();
    const alb = findAlbum(d.playalbum);
    if (!alb) return;
    toast('Loading ' + alb.title + '…');
    const list = await loadAlbumTracks(alb);
    if (list.length) playFrom(list.map(t => t.id), 0, alb.title);
    else toast('No playable tracks in album');
  } else if (d.all !== undefined || d.mix !== undefined) {
    const ol = V.querySelector('ol.tracklist');
    if (!ol) return;
    const ids = queueOf(ol);
    shuffle = d.mix !== undefined;
    playFrom(ids, shuffle ? Math.random() * ids.length | 0 : 0, ol.dataset.srclabel || 'Queue');
    sync();
  } else if (d.like) {
    like(d.like);
  } else if (d.more) {
    openContextMenu(d.more);
  } else if (d.remove) {
    const l = data.lists.find(x => x.id === h);
    if (l) { l.ids = l.ids.filter(x => x !== d.remove); prune(); save(); render(); }
  } else if (d.delete !== undefined) {
    if (d.sure) { data.lists = data.lists.filter(l => l.id !== h); prune(); save(); location.hash = 'library'; }
    else { d.sure = 1; b.textContent = 'Tap again to delete'; }
  } else if (d.savealbum) {
    saveAlbum(findAlbum(d.savealbum));
  } else if (d.pinalbum) {
    togglePin(d.pinalbum);
    render();
  } else if (d.homelang) {
    activeHomeLang = d.homelang;
    $$('#homeLangChips .chip').forEach(c => c.classList.toggle('on', c.dataset.homelang === activeHomeLang));
    const lf = $('#langFeed');
    if (lf) {
      lf.innerHTML = '<p class="sub">Loading ' + esc(LANG_MAP.get(activeHomeLang)?.name || '') + ' songs…</p>';
      const list = await loadLanguageFeed(activeHomeLang, 10);
      lf.innerHTML = list.length ? songs(list.slice(0, 8).map(t => t.id), null, LANG_MAP.get(activeHomeLang)?.name || 'Mix') : '<p class="sub">No tracks found.</p>';
      mark();
    }
  } else if (d.searchtab) {
    searchTab = d.searchtab;
    $$('#searchTabs .chip').forEach(c => c.classList.toggle('on', c.dataset.searchtab === searchTab));
    if (term) runSearch();
  } else if (d.quicksearch) {
    term = d.quicksearch;
    if ($('#q')) $('#q').value = term;
    runSearch();
  } else if (d.dltrack) {
    downloadStudioTrack(find(d.dltrack));
  } else if (d.dlalbum) {
    const alb = findAlbum(d.dlalbum);
    if (alb) {
      const tracks = await loadAlbumTracks(alb);
      for (const tr of tracks) await downloadStudioTrack(tr);
    }
  } else if (d.dlpl) {
    const plObj = data.lists.find(l => l.id === d.dlpl);
    if (plObj) downloadM3U(plObj.name, plObj.ids);
  } else if (b.id === 'syncAppsBtn') {
    await importMusicQueries($('#appSyncInput')?.value, 'Connected Music Apps');
  } else if (b.id === 'importFileBtn') {
    $('#importListInput').click();
  } else if (b.id === 'clearSearch') {
    term = '';
    render();
  } else if (b.id === 'pickLocalBtn' || b.id === 'pickLocalSettingsBtn') {
    $('#localFilesInput').click();
  } else if (b.id === 'openEqSettingsBtn') {
    openSheet('eq');
  } else if (b.id === 'clearHistBtn') {
    data.history = [];
    save();
    render();
    toast('History cleared');
  } else if (b.id === 'exportLibBtn') {
    exportLibraryJson();
  } else if (b.id === 'dlLikedM3uBtn') {
    downloadM3U('Liked_Songs', data.likes);
  } else if (b.id === 'installAppBtn') {
    if (deferredInstallPrompt) {
      deferredInstallPrompt.prompt();
      deferredInstallPrompt = null;
    } else {
      toast('Use Browser Menu → Add to Home Screen / Install App');
    }
  } else if (d.retry !== undefined) {
    render();
  } else if (d.out !== undefined) {
    leave();
  }
});

const newList = (name, ids = []) => {
  const l = { id: 'pl-' + Date.now().toString(36), name, ids };
  data.lists.push(l);
  save();
  return l;
};

V.addEventListener('change', e => {
  if (e.target.id === 'setTheme') {
    data.prefs.theme = e.target.value;
    applyPrefs();
    save();
    toast('Theme updated');
  } else if (e.target.id === 'setPlayerBg') {
    data.prefs.playerBg = e.target.value;
    applyPrefs();
    save();
    toast('Player backdrop updated');
  }
});

V.addEventListener('submit', e => {
  e.preventDefault();
  if (e.target.id === 'newform') {
    const n = $('#plname').value.trim();
    if (n) location.hash = newList(n).id;
  } else if (e.target.id === 'sform') {
    term = $('#q').value.trim();
    if (term) runSearch();
  }
});

$('#out').onclick = leave;
addEventListener('hashchange', () => { render(); V.scrollTop = 0; });
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') { closeCtx(); closeSheet(); }
  if (!user || /INPUT|SELECT|BUTTON|A|TEXTAREA/.test(e.target.tagName)) return;
  if (e.code === 'Space') { e.preventDefault(); toggle(); }
  else if (e.key === 'ArrowRight' && e.shiftKey) { e.preventDefault(); step(1); }
  else if (e.key === 'ArrowLeft' && e.shiftKey) { e.preventDefault(); doPrev(); }
  else if (e.key === 'ArrowRight' && isFinite(audio.duration)) { e.preventDefault(); audio.currentTime = Math.min(audio.duration, audio.currentTime + 5); }
  else if (e.key === 'ArrowLeft' && isFinite(audio.duration)) { e.preventDefault(); audio.currentTime = Math.max(0, audio.currentTime - 5); }
  else if (e.key === 'ArrowUp') { e.preventDefault(); setVol(Math.min(1, +(audio.volume + 0.05).toFixed(2))); }
  else if (e.key === 'ArrowDown') { e.preventDefault(); setVol(Math.max(0, +(audio.volume - 0.05).toFixed(2))); }
  else if (e.key === 'm' || e.key === 'M') { setVol(audio.volume > 0 ? 0 : 1); }
  else if (e.key === 'l' || e.key === 'L') { openSheet('lyrics'); }
  else if (e.key === 'q' || e.key === 'Q') { openSheet('queue'); }
  else if (e.key === 'e' || e.key === 'E') { openSheet('eq'); }
});

/* ---------- Boot ---------- */
$$('[data-ic]').forEach(el => el.insertAdjacentHTML('afterbegin', ic(el.dataset.ic)));
setMode('in');
showNow();
sync();

(async () => {
  await checkServer();
  if (serverMode && authToken) {
    try {
      const r = await fetch('/api/auth/me', { headers: { Authorization: 'Bearer ' + authToken } });
      if (r.ok) {
        const json = await r.json();
        enter(json.user.id, json.user.name, json.user.email, json.data);
        return;
      }
    } catch {}
  }
  const s = store.get('session', null);
  if (s) enter(s.id, s.name, s.email, null);
})();

if ('serviceWorker' in navigator && location.protocol.startsWith('http') && document.querySelector('link[rel=manifest]')) {
  navigator.serviceWorker.register('sw.js').catch(() => {});
}
