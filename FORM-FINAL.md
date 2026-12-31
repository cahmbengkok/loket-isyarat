# Form final Sign-Speak — siap salin (isi link dhisik)

- Name: Noer Renand
- Email: cah.mbengkok@gmail.com
- Team name: (kosong / solo)
- Project name: Loket Isyarat — Visual Service Counter
- Short description: A visual counter app that lets Deaf customers at Indonesian warungs, BRILink agents, and public-service desks sign their request in ASL, see a big-print queue ticket and staff reply, and get served without speaking or hearing.
- Problem / who it's for: Millions of people sign, but small service counters expect speech. Deaf customers must write notes or bring an interpreter for everyday transactions like transfers, electricity tokens, and phone credit. Loket Isyarat is for Deaf customers and the small counters that serve them.
- Which parts are new: Everything is new, built during the Submission Period: the counter UI, intent mapping, queue tickets, confidence/clarify flow, and the Sign-Speak integration. No pre-existing project.
- How Sign-Speak is integrated: Tested live on 2026-12-31 with a quota-capped publishable key: IRIS 5 (iris.5.glance) via POST /sign/translations turns an uploaded ASL clip into English text with confidence (our test clip was read back at 94% confidence); the app maps it to a local service and big-print ticket. Staff replies go back through POST /sign/generations (slg.3.sm) as a signing avatar video and POST /audio/speech (tts.1) as MP3 speech, both verified end-to-end. Low-confidence transcripts (below 55%) trigger a clarify prompt instead of guessing a transaction. IRIS 5 is ASL to English, not BISINDO; pictogram cards and typed input serve Indonesian customers today, and the ASL path shows where a future BISINDO model plugs in.
- Prototype link: <ISI LINK GITHUB PAGES>
- Demo video link: <ISI LINK YOUTUBE>
- Repository / technical verification: <ISI LINK REPO> — includes live-test/RESULTS.md with API job IDs, statuses, and usage from the 2026-12-31 live tests. Mock is a clearly labelled fallback button only; the submitted build runs against the live API.
- Feedback: The publishable-key + per-key quota model made a public judge demo possible without exposing a secret key. Clearer quickstart examples for the v1 request shapes (input.text / input.data) would help hackathon builders move faster.

Cathetan: form final ora iso diedit. Priksa link prototype (LIVE badge, kartu layanan jalan, avatar/speech metu), link video (iso dibukak tanpa login, ≤3 menit), lan repo sadurunge submit.
