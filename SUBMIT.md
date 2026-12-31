# SUBMIT — Sign-Speak IRIS 5 Hackathon (paket siap, DURUNG submit)

Status 31 Des 2026: prototype LIVE + tes logic 12/12 + tes API live 3 jalur kasil (detail live-test/RESULTS.md). Publishable key loket-isyarat-demo batas 40 credits/30 dina wes mlebu app.js. Kari: host publik, video demo upload, submit form. Login Google cah.mbengkok@gmail.com kasil neng SignCaption, kredit 60 menit, Pro gratis nganti 31 Des 2026; durung ono pembayaran/top-up lan API key durung dijupuk/ditampilke. API v1 resmi: `POST https://api.sign-speak.com/v1/sign/translations` nganggo `Authorization: Bearer` (dicek 28 Des 2026); key privat ora oleh mlebu frontend, nganggo public key utawa backend proxy. Bro wes setuju wiring live 28 Des 14.12 WIB (akun cah.mbengkok, login kesimpen). Wiring proxy rampung bengi 28 Des: `server.mjs` nyekel key neng env server wae (ora neng frontend/chat), frontend auto-detect `/api/health` — tanpa key tetep mock jujur, nganggo key langsung live menyang `https://api.sign-speak.com/v1`. Sing isih kurang: jupuk/aktivasi API key neng portal resmi liwat browser/jalur aman banjur lebokke env host, tes video ASL live, host prototype, video demo ≤3 menit, submit sadurunge 1 Jan 2027 11.59 WIB (persetujuan submit dewe).

## Aturan resmi (dicek 19 Des 2026)
Sumber: https://www.sign-speak.com/hackathon lan https://www.sign-speak.com/hackathon/rules ; docs https://docs.sign-speak.com

- **Deadline: 31 Des 2026 23.59 ET = Jumat 1 Jan 2027 11.59 WIB.** Registrasi uga tutup wektu kuwi. API access wis bukak 16 Des 08.00 ET; sing daftar saiki langsung entuk akses pas daftar.
- Hadiah: **$5.000 / $1.500 / $1.000** (total $7.500), pemenang diumumke ±6 Jan 2027 neng CES, ora kudu teko, travel ora ditanggung.
- **Gratis**: ora ono pembelian/pembayaran kanggo melu utawa menang. Kredit API gratis **$100** saben wong (siji saben wong, kadaluwarsa 12 wulan, sisa tetep neng akun, nek entek ora ditagih — lanjut kudu milih paket berbayar dewe).
- Eligible: dewasa 18+, solo utawa tim (mung wakil sing daftar). **Indonesia eligible** — sing dilarang mung penduduk Brazil, Crimea, Cuba, Iran, Korea Utara, Rusia.
- Syarat proyek: nganggo Sign-Speak API kanthi migunani (IRIS 5 dianjurke), prototype sing jalan, karya dewe, video ASL/data pribadi kudu ana idin wonge, ora ono konten ilegal/benci/eksplisit.
- Submit (form neng halaman hackathon, **final ora iso diedit**): jeneng, email, jeneng tim (opsional), kolaborator (opsional), jeneng proyek, deskripsi singkat, masalah + kanggo sapa (≤1000 karakter), bagean sing anyar (≤1000), **prototype sing iso dijajal juri gratis nganti 5 Jan 2027 lan kudu nganggo Sign-Speak API**, **video demo ≤3 menit** publik/unlisted YouTube/Vimeo (Inggris utawa ASL, tanpa materi copyright wong liya), penjelasan integrasi API (≤1000), verifikasi teknis siji wujud (repo publik/privat kanggo juri, walkthrough, hosted demo, utawa penjelasan sing iso dicek karo cathetan panggunaan API), link repo opsional, feedback produk.
- Penjurian: dampak komunitas Tuli 30%, implementasi teknis 25%, inovasi 20%, aksesibilitas/UX 15%, demo 10%.
- Kepemilikan: peserta tetep duwe proyeke. Sponsor entuk lisensi royalty-free 3 taun kanggo jeneng/ide/deskripsi/screenshot proyek kanggo promosi (ora kalebu source code lan ora kalebu gambar rai wong).
- Larangan: reverse engineer/ekstrak model, latihan model saingan saka API/output, ngakali rate limit, **nuduhake/ngedol/transfer kredensial API**.

## Risiko / sing kudu digatekke bro
1. **Mock durung cukup kanggo submit.** Aturan njaluk prototype *kudu nganggo Sign-Speak API* lan juri mriksa integrasine (25%) + iso mbandhingke karo cathetan panggunaan API. Dadi kudu daftar → aktivasi API → tes live nganggo video ASL tenanan sadurunge submit. Nek mung mock, risiko gugur neng tahap eligibility.
2. **IRIS 5 = ASL → Inggris, dudu BISINDO.** Konsep Loket Isyarat wis jujur bab iki (kartu visual kanggo pelanggan Indonesia + jalur ASL). Aja ngaku-ngaku BISINDO neng form/video.
3. **Affidavit pemenang cepet banget:** calon pemenang diemail ±5 Jan 2027 lan kudu mbalekke winner affidavit + formulir liyane **sajrone 1 dina kerja**, nek ora hadiah angus lan diwenehke peserta sabanjure. Email sing didaftarke kudu aktif dipantau awal Jan.
4. **Pajak & pembayaran:** hadiah USD via wire transfer utawa cara pilihan sponsor sajrone 60 dina sakwise formulir lengkap. Pemenang tanggung pajak/biaya bank/konversi, kudu nyedhiyakke formulir pajak (W-9 utawa **W-8BEN** kanggo wong njaba AS), sponsor motong pajak nek diwajibke hukum. Siapke data kanggo W-8BEN (jeneng persis, alamat, negara) nek menang — ojo dikirim menyang sapa wae kajaba sponsor resmi.
5. Entry final ora iso diowahi; siji entry saben wong/tim. Priksa kabeh link sadurunge submit, prototype kudu urip nganti 5 Jan 2027.
6. Sengketa: hukum New York, arbitrase neng New York. Data registrasi: jeneng, email, negara.

## Langkah signup (BUTUH PERSETUJUAN BRO — durung dilakokake)
1. Bro setuju daftar nganggo jeneng + email + negara (Indonesia) neng https://www.sign-speak.com/hackathon lan nampa Official Rules. Email sing endi: takon bro dhisik (usul: cah.mbengkok@gmail.com kaya lomba liyane, nanging keputusan bro).
2. Login portal API https://client.sign-speak.com nganggo email sing padha, aktivasi akses, nampa syarat API → kredit $100 mlebu.
3. Gawe API key neng portal. **Key ojo tau ditempel neng chat** — bro nempel dewe neng konfigurasi lokal, utawa asisten nuntun layar-layar. Key ora oleh dituduhake/ditransfer.
4. Tes live: `POST /sign/translations` nganggo video ASL conto (idin wonge cetha), priksa base URL + format auth header saka docs sawise login (fetch publik ora nuduhake detail kuwi, mula ora ditebak neng kode). Isi `SIGN_SPEAK_CONFIG` lokal, `mode:'live'`.
5. Host prototype (link publik gratis nganti 5 Jan 2027) + repo kanggo verifikasi teknis.
6. Rekam video demo ≤3 menit (naskah neng DEMO-SCRIPT.md), upload YouTube/Vimeo unlisted/publik.
7. Isi form submit nganggo draf ing ngisor, priksa maneh, submit sadurunge 1 Jan 2027 11.59 WIB (target aman: 31 Des 2026 bengi WIB).

## Draf isian form (Inggris, siap salin — sesuaike sakwise tes live)
- **Project name:** Loket Isyarat — Visual Service Counter
- **Short description:** A visual counter app that lets Deaf customers at Indonesian warungs, BRILink agents, and public-service desks sign their request in ASL, see a big-print queue ticket and staff reply, and get served without speaking or hearing.
- **Problem / who:** Millions of people sign, but small service counters expect speech. Deaf customers must write notes or bring an interpreter for everyday transactions like transfers, electricity tokens, and phone credit. Loket Isyarat is for Deaf customers and the small counters that serve them.
- **Which parts are new:** Everything is new, built during the Submission Period: the counter UI, intent mapping, queue tickets, confidence/clarify flow, and the Sign-Speak integration. No pre-existing project.
- **How Sign-Speak is integrated:** Tested live on 2026-12-31 with a quota-capped publishable key: IRIS 5 (`iris.5.glance`) via `POST /sign/translations` turns an uploaded ASL clip into English text with confidence (our test: avatar clip read back at 94% confidence); the app maps it to a local service and big-print ticket. Staff replies go back through `POST /sign/generations` (`slg.3.sm`) as a signing avatar video and `POST /audio/speech` (`tts.1`) as MP3 speech — both verified end-to-end. Low-confidence transcripts (<55%) trigger a clarify prompt instead of guessing a transaction. Real-time WebRTC camera recognition is not claimed; the submitted demo uses uploaded clips, typed input, and pictogram cards.
- **Technical verification:** Repository + hosted demo (links to add after hosting) + live-test/RESULTS.md with job IDs and usage. Mock is a clearly labelled fallback button only; the submitted build runs against the live API with a quota-capped publishable key.
