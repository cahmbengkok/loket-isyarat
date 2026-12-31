// Loket Isyarat — pure logic (browser + Node testable). No API key, no network.
(function (root) {
  'use strict';
  // Intent rules: English keywords (IRIS 5 outputs English from ASL) -> Indonesian counter service.
  var INTENTS = [
    { id:'transfer', icon:'💸', idLabel:'Transfer uang', en:'Money transfer', keywords:['transfer','send money','bank','account'], replyEn:'Please write the destination account number.', replyId:'Silakan tulis nomor rekening tujuan.' },
    { id:'cash', icon:'🏧', idLabel:'Tarik tunai', en:'Cash withdrawal', keywords:['cash','withdraw','money out'], replyEn:'How much cash would you like to withdraw?', replyId:'Mau tarik tunai berapa?' },
    { id:'electricity', icon:'💡', idLabel:'Token listrik', en:'Electricity token', keywords:['electric','electricity','power','token'], replyEn:'Please show your electricity customer number.', replyId:'Silakan tunjukkan nomor pelanggan listrik.' },
    { id:'phone', icon:'📱', idLabel:'Pulsa / paket data', en:'Phone credit / data', keywords:['phone','credit','data','top up','top-up'], replyEn:'Please write your phone number and the amount.', replyId:'Silakan tulis nomor HP dan nominalnya.' },
    { id:'print', icon:'🖨️', idLabel:'Fotokopi / cetak', en:'Photocopy / print', keywords:['copy','photocopy','print','document'], replyEn:'How many copies do you need?', replyId:'Butuh berapa lembar?' },
    { id:'price', icon:'🏷️', idLabel:'Tanya harga', en:'Ask the price', keywords:['price','how much','cost'], replyEn:'I will show the price on the screen.', replyId:'Harganya saya tampilkan di layar.' },
    { id:'help', icon:'🆘', idLabel:'Butuh bantuan', en:'Need help', keywords:['help','emergency','sick','lost'], replyEn:'Please wait here, we will help you now.', replyId:'Silakan tunggu di sini, kami bantu sekarang.' },
    { id:'thanks', icon:'🙏', idLabel:'Terima kasih', en:'Thank you', keywords:['thank','thanks','done','finished'], replyEn:'You are welcome. Thank you for coming.', replyId:'Sama-sama. Terima kasih sudah datang.' }
  ];
  function classifyIntent(text) {
    var t = String(text || '').toLowerCase();
    var best = null, bestScore = 0;
    INTENTS.forEach(function (it) {
      var s = 0;
      it.keywords.forEach(function (k) { if (t.indexOf(k) !== -1) s += k.split(' ').length; });
      if (s > bestScore) { bestScore = s; best = it; }
    });
    return bestScore > 0 ? { intent: best, score: bestScore } : { intent: null, score: 0 };
  }
  // Low-confidence transcripts must ask for clarification instead of guessing a transaction.
  function decideAction(text, confidence) {
    var c = (typeof confidence === 'number') ? confidence : 1;
    if (!String(text || '').trim()) return { action:'clarify', reason:'empty' };
    if (c < 0.55) return { action:'clarify', reason:'low-confidence' };
    var r = classifyIntent(text);
    if (!r.intent) return { action:'clarify', reason:'unknown-intent' };
    return { action:'serve', intent:r.intent, score:r.score };
  }
  function makeTicket(seq, intentId) {
    var n = Math.max(1, Math.floor(seq) || 1);
    var prefix = { transfer:'TRF', cash:'TRK', electricity:'PLN', phone:'PLS', print:'CTK', price:'HRG', help:'SOS', thanks:'OK' }[intentId] || 'ANT';
    return prefix + '-' + String(n).padStart(3, '0');
  }
  function formatRupiah(n) {
    var v = Math.round(Number(n) || 0);
    return 'Rp' + String(Math.abs(v)).replace(/\B(?=(\d{3})+(?!\d))/g, '.') + (v < 0 ? ' (minus)' : '');
  }
  // Mock IRIS 5 results — SIMULATED, clearly labelled in UI. Never presented as real API output.
  var MOCK_SAMPLES = [
    { text:'I want to transfer money to my family', confidence:0.93 },
    { text:'How much is this?', confidence:0.91 },
    { text:'I need an electricity token please', confidence:0.89 },
    { text:'Please help me', confidence:0.62 },
    { text:'(unclear signing)', confidence:0.31 }
  ];
  var api = { INTENTS:INTENTS, classifyIntent:classifyIntent, decideAction:decideAction, makeTicket:makeTicket, formatRupiah:formatRupiah, MOCK_SAMPLES:MOCK_SAMPLES };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.LoketLogic = api;
})(typeof window !== 'undefined' ? window : globalThis);
