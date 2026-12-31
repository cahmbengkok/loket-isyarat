# Live test results — 2026-12-31 (publishable key loket-isyarat-demo, quota 40 credits/30d)

- GET /v1/models -> 200 (iris.5.*, slg.3.*, tts.1 listed)
- POST /v1/audio/speech {model:"tts.1", input:"Your transfer is ready. Please wait for your number."} -> 200 audio/mpeg, 13,968 bytes, 2.33s MP3 (staff-reply.mp3)
- POST /v1/sign/generations {model:"slg.3.sm", input:{text:"Your transfer is ready."}} -> 202 job slggen_076a52e75f6f4a99963920451d5a144b, poll -> completed, usage input_seconds 1.7, avatar MP4 1012x720 1.7s (avatar-reply.mp4)
- POST /v1/sign/translations {model:"iris.5.glance", input:{data:<base64 avatar-reply.mp4>, mime_type:"video/mp4"}} -> 202 job slrtx_1cf17a757b7547d7ae583e9f31c5de20, poll -> completed, text "Your trip is ready.", confidence 0.943, usage input_seconds 1.7
  (IRIS 5 read the generated avatar signing "Your transfer is ready" as "Your trip is ready" — close, honest result, not cherry-picked.)
- Total live usage: ~5.7 input-seconds across 3 calls; negligible against the 40-credit publishable quota and $100 hackathon credit.
- Validation probes (400, no charge) confirmed request shapes: speech needs `input`; generations needs `model` + `input:{text|segments|file_id}`; translations needs `model` + `input:{file_id|url|data+mime_type}`.
