
# RAZACK Personal AI Assistant

Created by **Abdul Razack Jalloh**, founder and creator of RAZACK Personal AI Assistant.

My RAZACK Android app project. This repository is the official RAZACK project.

## Files (Stage 1, version 1.0.0)

| File | What it is for |
|---|---|
| `index.html` | The app: Home, Business Centre, Learning Centre, Security Centre, Creator Profile |
| `config.js` | Public settings. The AI server address goes here. **Never put secret keys here.** |
| `manifest.webmanifest` | Lets the app be installed on a phone |
| `sw.js` | Lets the app open offline |
| `icon-192.png`, `icon-512.png` | Simple placeholder app icons |
| `features.json` | The list of all 61 features and their honest status |
| `backend-worker.js` | Template for the secure server that holds the AI key. Not deployed yet |

## Honest status

- The chat is **not connected** to an AI yet. It says so instead of pretending.
- Creator login, creator dashboard, accounts, memory, history and payments are **not built yet**.
- Nothing here has been tested on a real phone yet.
- See `features.json` for all 61 features.

## Security rules

- This repository is public. Never add passwords, API keys or private photos.
- The AI key lives only on the server.
- A typed name or a voice phrase never gives administrator access. Only verified login will.
