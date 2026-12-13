# Tunehaven — Meld × Echo × ByTune Global Music Web & Mobile App

A full-stack, responsive music streaming web app and installable PWA combining **Meld**, **Echo Music**, and **ByTune** workflows: 50 built-in browser-synthesized studio songs across 10 global albums, live streaming across **18+ languages**, podcasts, email/Gmail account sync, external playlist import, 10-band EQ + bass boost + stereo clarity limiter, smooth crossfade, live spectrum visualizer, and offline downloads.

**Done by SYED SAMEER AHAMED**  
Email: `sameerahamedsyed777@gmail.com`

---

## Features

- **50 Built-In Studio Songs (10 Global Albums):** Works 100% offline with time-synced lyrics, procedural artwork, and `.wav` track/album downloads (`studio.js`).
- **Echo × ByTune Spotlight + Global Music:** Live streams via Audius & iTunes across **18+ languages** (English, Hindi, Tamil, Telugu, Punjabi, Korean, Japanese, Spanish, Arabic, Portuguese, French, German, Afrobeats, Mandarin, Turkish, Indonesian, Italian, Instrumental) plus **Podcasts**.
- **Full-Stack Email / Gmail Account Sync (`server.js` / `server.py`):** Salted PBKDF2 password authentication and JSON database (`data/db.json`) with automatic fallback to device storage when hosted statically on GitHub Pages.
- **Sync From Other Music Apps:** Paste tracklists or import `.csv` / `.m3u` / `.json` exports from Spotify, YouTube Music, or Apple Music directly into your email profile.
- **Studio-Grade Audio Engine:** 10-band EQ (`32Hz–16kHz`) with 6 presets, Bass Boost, Stereo Clarity Dynamics Limiter, Smooth Crossfade (`3s`/`6s`), Playback Speed (`0.75x–1.5x`), Data Saver mode, and real-time Spectrum Visualizer.
- **Every Device + Keyboard Shortcuts:** Mobile floating mini-player + bottom tab bar, Tablet grid, Desktop left rail + full dock (`Space` Play/Pause, `←/→` Seek ±5s, `Shift+←/→` Prev/Next, `↑/↓` Volume, `L` Lyrics, `Q` Queue, `E` EQ, `M` Mute).
- **Downloads & Export Page (`#downloads`):** Download Studio `.wav` tracks/albums, `.m3u` playlists, `.json` library backups, and install as a mobile/desktop PWA.

---

## Run Locally (Full-Stack Mode)

### Option A: Node.js (zero dependencies)
```bash
node server.js
```
Then open `http://localhost:8000`.

### Option B: Python 3 (zero dependencies)
```bash
python server.py
```
Then open `http://localhost:8000`.

---

## Deploy to GitHub & Publish on the Internet

### 1. Publish Static PWA on GitHub Pages (Free)
1. Create a new public repository on GitHub (e.g. `tunehaven-music`).
2. Upload all files in this folder (or push via git):
   ```bash
   git init
   git add .
   git commit -m "Deploy Tunehaven Meld x Echo x ByTune Music App"
   git branch -M main
   git remote add origin https://github.com/<your-username>/tunehaven-music.git
   git push -u origin main
   ```
3. Go to **Repository → Settings → Pages**.
4. Under **Build and deployment**, select **Deploy from a branch**, choose `main` and `/ (root)`, and click **Save**.
5. Your app will be live at `https://<your-username>.github.io/tunehaven-music/` and installable on Android, iPhone, and Desktop!

### 2. Publish Full-Stack Server (Render / Railway / Fly.io)
1. Connect your GitHub repository to Render or Railway.
2. Set the Start Command to `node server.js` (or `python server.py`).
3. Your full-stack email account sync API (`/api/auth/register`, `/api/auth/login`, `/api/user/data`) runs automatically alongside the frontend.
