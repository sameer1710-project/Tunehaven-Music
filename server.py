"""Tunehaven Full-Stack Python Server (Zero-dependency stdlib http.server + PBKDF2 Auth + JSON DB)."""
import hashlib
import hmac
import json
import mimetypes
import os
import secrets
from datetime import datetime, timezone
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import unquote, urlparse

ROOT = Path(__file__).resolve().parent
DATA_DIR = ROOT / "data"
DB_FILE = DATA_DIR / "db.json"
PORT = int(os.environ.get("PORT", "8000"))

mimetypes.add_type("application/manifest+json", ".webmanifest")


def read_db():
    DATA_DIR.mkdir(parents=True, exist_ok=True)
    if not DB_FILE.exists():
        DB_FILE.write_text(json.dumps({"users": {}, "sessions": {}}, indent=2), encoding="utf-8")
    try:
        return json.loads(DB_FILE.read_text(encoding="utf-8"))
    except Exception:
        return {"users": {}, "sessions": {}}


def write_db(db):
    DATA_DIR.mkdir(parents=True, exist_ok=True)
    DB_FILE.write_text(json.dumps(db, indent=2), encoding="utf-8")


def hash_pw(pw: str, salt: str) -> str:
    return hashlib.pbkdf2_hmac("sha256", pw.encode("utf-8"), salt.encode("utf-8"), 120000).hex()


class Handler(BaseHTTPRequestHandler):
    def send_json(self, status: int, payload: dict):
        body = json.dumps(payload).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Cache-Control", "no-store")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def read_json(self) -> dict:
        length = int(self.headers.get("Content-Length", "0"))
        if length > 2 * 1024 * 1024:
            raise ValueError("Payload too large")
        raw = self.rfile.read(length) if length else b"{}"
        return json.loads(raw.decode("utf-8"))

    def session_user(self, db: dict):
        auth = self.headers.get("Authorization", "")
        token = auth[7:].strip() if auth.startswith("Bearer ") else ""
        email = db["sessions"].get(token)
        if not email or email not in db["users"]:
            return None
        return token, db["users"][email]

    def do_GET(self):
        path = unquote(urlparse(self.path).path)
        if path == "/api/health":
            db = read_db()
            return self.send_json(200, {"ok": True, "mode": "fullstack-python", "usersCount": len(db["users"])})
        if path == "/api/auth/me":
            db = read_db()
            res = self.session_user(db)
            if not res:
                return self.send_json(401, {"error": "Unauthorized"})
            _, u = res
            return self.send_json(200, {"user": {"id": u["email"], "email": u["email"], "name": u["name"], "username": u["username"]}, "data": u.get("data")})

        rel = "index.html" if path == "/" else path.lstrip("/")
        target = (ROOT / rel).resolve()
        if not str(target).startswith(str(ROOT)) or str(target).startswith(str(DATA_DIR)) or target.name in {"server.js", "server.py"}:
            self.send_error(403)
            return
        if not target.is_file():
            self.send_error(404)
            return
        ctype, _ = mimetypes.guess_type(str(target))
        content = target.read_bytes()
        self.send_response(200)
        self.send_header("Content-Type", ctype or "application/octet-stream")
        self.send_header("Content-Length", str(len(content)))
        self.end_headers()
        self.wfile.write(content)

    def do_POST(self):
        path = unquote(urlparse(self.path).path)
        try:
            body = self.read_json()
        except Exception as exc:
            return self.send_json(400, {"error": str(exc)})

        db = read_db()
        if path == "/api/auth/register":
            email = str(body.get("email", "")).strip().lower()
            pw = str(body.get("password", ""))
            if "@" not in email or "." not in email.split("@")[-1]:
                return self.send_json(400, {"error": "Please enter a valid email / Gmail address."})
            if len(pw) < 6:
                return self.send_json(400, {"error": "Password must be at least 6 characters."})
            if email in db["users"]:
                return self.send_json(409, {"error": "An account with this email already exists."})
            name = str(body.get("name", "")).strip() or email.split("@")[0]
            username = str(body.get("username", email.split("@")[0])).strip().lower()
            salt = secrets.token_hex(16)
            token = secrets.token_hex(24)
            db["users"][email] = {
                "email": email,
                "name": name,
                "username": username,
                "salt": salt,
                "hash": hash_pw(pw, salt),
                "createdAt": datetime.now(timezone.utc).isoformat(),
                "data": body.get("initialData"),
            }
            db["sessions"][token] = email
            write_db(db)
            return self.send_json(201, {"token": token, "user": {"id": email, "email": email, "name": name, "username": username}, "data": db["users"][email]["data"]})

        if path == "/api/auth/login":
            ident = str(body.get("email") or body.get("identifier") or "").strip().lower()
            pw = str(body.get("password", ""))
            match = db["users"].get(ident) or next((u for u in db["users"].values() if u.get("username") == ident), None)
            if not match or not hmac.compare_digest(match["hash"], hash_pw(pw, match["salt"])):
                return self.send_json(401, {"error": "Invalid email/username or password."})
            token = secrets.token_hex(24)
            db["sessions"][token] = match["email"]
            write_db(db)
            return self.send_json(200, {"token": token, "user": {"id": match["email"], "email": match["email"], "name": match["name"], "username": match["username"]}, "data": match.get("data")})

        if path == "/api/auth/logout":
            res = self.session_user(db)
            if res:
                token, _ = res
                db["sessions"].pop(token, None)
                write_db(db)
            return self.send_json(200, {"ok": True})

        self.send_error(404)

    def do_PUT(self):
        path = unquote(urlparse(self.path).path)
        if path != "/api/user/data":
            return self.send_error(404)
        db = read_db()
        res = self.session_user(db)
        if not res:
            return self.send_json(401, {"error": "Unauthorized"})
        _, u = res
        try:
            body = self.read_json()
        except Exception as exc:
            return self.send_json(400, {"error": str(exc)})
        u["data"] = body.get("data", u.get("data"))
        u["updatedAt"] = datetime.now(timezone.utc).isoformat()
        write_db(db)
        return self.send_json(200, {"ok": True, "updatedAt": u["updatedAt"]})


if __name__ == "__main__":
    print(f"Tunehaven Full-Stack Python Server running at http://localhost:{PORT}")
    ThreadingHTTPServer(("0.0.0.0", PORT), Handler).serve_forever()
