# Loket Isyarat — Sign-Speak IRIS 5 Hackathon prototype

Visual service counter for Deaf customers at Indonesian warungs, BRILink agents, and public-service desks. A customer signs in ASL to a camera; IRIS 5 (Sign-Speak API) turns it into English text; the app maps it to a local service (transfer, cash, electricity token, phone credit, print, price, help), issues a big-print queue ticket, and shows the staff reply in large Indonesian + English text — then, in live mode, as a signing avatar and speech.

**Honest scope:** IRIS 5 recognizes ASL → English. It does **not** recognize BISINDO (Indonesian Sign Language). This prototype never claims otherwise: pictogram service cards + typed input serve Indonesian customers today, and the ASL path serves ASL users and shows exactly where a future BISINDO model would plug in.

## Run it (mock mode, no key needed)

Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000   # then open http://localhost:8000
node test.mjs                 # logic tests: 12/12
```

Mock mode is the default and is labelled on screen ("MOCK MODE — simulated, no API key, nothing sent"). The "Simulasi hasil IRIS 5" button cycles simulated transcripts, including a low-confidence one that triggers the clarify flow instead of guessing a transaction.

## Sign-Speak integration (LIVE, tested 2026-12-31)

Checked against https://docs.sign-speak.com on 2026-12-19:

| Need | Endpoint | Notes |
|---|---|---|
| Signing video → English text | `POST /sign/translations` | Async: returns `202`, poll for result. Models `iris.5.glimpse/glance/view/gaze` |
| Live camera → text while signing | `POST /realtime/calls` | WebRTC from browser; `iris.5.glance` is the realtime default |
| Staff reply text → signing avatar video | `POST /sign/generations` | Async `202` |
| Staff reply text → MP3 speech | `POST /audio/speech` | Synchronous |

Live mode uses a **publishable key** (`s8k_pk_...`, designed for browsers/apps, protected by a 40-credit/30-day quota) directly against `https://api.sign-speak.com/v1` with `Authorization: Bearer`. Secret keys are never used in the frontend. Tested live 2026-12-31 (see `live-test/RESULTS.md`): TTS `POST /audio/speech` 200 MP3; avatar `POST /sign/generations` (`slg.3.sm`) 202→completed; IRIS 5 `POST /sign/translations` (`iris.5.glance`) 202→completed, reading the generated avatar clip back as "Your trip is ready." at 94% confidence. Mock mode remains only as a clearly labelled fallback button. `server.mjs` (secret-key proxy) is kept for a future production deployment.

## Files

- `index.html` — accessible UI (large text, focus rings, aria-live result, works without camera)
- `logic.js` — pure intent/ticket/confidence logic (browser + Node)
- `app.js` — UI wiring + Sign-Speak adapter (mock default, live paths prepared)
- `test.mjs` — logic tests
- `SUBMIT.md` — rules summary, signup steps needing owner approval, risks, submission copy
- `DEMO-SCRIPT.md` — ≤3-minute demo video script

All code is original, written for this hackathon. No third-party assets.
