# Tunehaven — Meld × Echo × ByTune Global Music Web & Mobile App

<PRIVATE>

**Live website:** https://tunehaven-music-pwrb.onrender.com  
**GitHub repository:** https://github.com/sameer1710-project/Tunehaven-Music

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

## Live Deployment (Render)

The full-stack Tunehaven application is deployed on Render:

**Live URL:** https://tunehaven-music-pwrb.onrender.com

The Render service is connected to this repository's `main` branch with automatic deployment enabled. New commits pushed to `main` trigger a deployment.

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

### 1. GitHub Repository
Repository: https://github.com/sameer1710-project/Tunehaven-Music

### 2. Full-Stack Deployment on Render
This project is configured for Render using the `render.yaml` Blueprint file.
- Runtime: Node.js
- Build command: `npm install`
- Start command: `npm start`
- Health check: `/api/health`

Render dashboard: https://dashboard.render.com/web/srv-dcf7b2g473hc739mpkpg

**Note:** The current server stores account/session data in a local JSON file. Render's free service filesystem is ephemeral, so this data may be lost after service restarts or redeployments. Use persistent storage or a managed database before relying on durable user accounts.
