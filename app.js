// Loket Isyarat — UI + Sign-Speak live adapter (tested live 2026-12-31).
// Publishable key (s8k_pk_...) is designed for browsers/apps and protected by a
// per-key credit quota (40 credits / 30 days); docs: https://docs.sign-speak.com/authentication
// Live paths verified against https://api.sign-speak.com/v1 on 2026-12-31:
//   POST /sign/translations {model:'iris.5.glance', input:{data:<base64>, mime_type}} -> 202, poll GET /sign/translations/{id}
//   POST /sign/generations  {model:'slg.3.sm', input:{text}} -> 202, poll GET /sign/generations/{id}, output.url = avatar MP4
//   POST /audio/speech      {model:'tts.1', input:<text>} -> 200 MP3 (synchronous)
// IRIS 5 recognizes ASL -> English. It does NOT recognize BISINDO.
window.SIGN_SPEAK_CONFIG = {
  mode: 'live',
  baseUrl: 'https://api.sign-speak.com/v1',
  publishableKey: 's8k_pk_466fb7df5ec770a5aaaca3c81a7ac48ddfb9bb775e973b4a307b0032030bf7e4',
  model: 'iris.5.glance',
  avatarModel: 'slg.3.sm',
  ttsModel: 'tts.1'
};

(function () {
  'use strict';
  var L = window.LoketLogic, cfg = window.SIGN_SPEAK_CONFIG;
  var seq = 0, mockIdx = 0;
  var $ = function (id) { return document.getElementById(id); };

  function log(msg) { var el = $('log'); if (el) el.textContent = msg + '\n' + el.textContent; }
  function setModeBadge() {
    var b = $('modeBadge');
    if (cfg.mode === 'live') { b.textContent = 'LIVE MODE — Sign-Speak API (IRIS 5)'; b.className = 'badge live'; }
    else { b.textContent = 'MOCK MODE — simulated, nothing sent'; b.className = 'badge mock'; }
  }

  async function apiFetch(path, options) {
    options = options || {};
    options.headers = Object.assign({ 'Authorization': 'Bearer ' + cfg.publishableKey }, options.headers || {});
    var res = await fetch(cfg.baseUrl + path, options);
    if (!res.ok) {
      var detail = '';
      try { detail = (await res.clone().json()).error.message; } catch (e) { /* ignore */ }
      throw new Error('Sign-Speak ' + path + ' HTTP ' + res.status + (detail ? ': ' + detail : ''));
    }
    return res;
  }
  function apiPost(path, body) {
    return apiFetch(path, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
  }
  async function pollJob(path, label) {
    for (var i = 0; i < 60; i++) {
      var job = await (await apiFetch(path)).json();
      log(label + ' status: ' + job.status);
      if (job.status === 'completed' || job.status === 'succeeded') return job;
      if (job.status === 'failed' || job.status === 'error' || job.status === 'cancelled') {
        throw new Error(label + ' failed: ' + JSON.stringify(job.error || job.status));
      }
      await new Promise(function (r) { setTimeout(r, 3000); });
    }
    throw new Error(label + ' timed out while polling');
  }

  var SignSpeak = {
    // Signing video (File/Blob) -> English text via IRIS 5.
    translateSignVideo: async function (file) {
      var buf = await file.arrayBuffer();
      var bytes = new Uint8Array(buf), bin = '';
      for (var i = 0; i < bytes.length; i += 0x8000) {
        bin += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000));
      }
      var created = await (await apiPost('/sign/translations', {
        model: cfg.model,
        input: { data: btoa(bin), mime_type: file.type || 'video/mp4' }
      })).json();
      log('IRIS 5 job created: ' + created.id);
      var done = await pollJob('/sign/translations/' + created.id, 'IRIS 5');
      return { text: done.text || '', confidence: (typeof done.confidence === 'number' ? done.confidence : 0.9), model: done.model, mock: false };
    },
    // Staff reply text -> signing avatar video URL.
    generateSigningAvatar: async function (textEn) {
      var created = await (await apiPost('/sign/generations', {
        model: cfg.avatarModel, input: { text: textEn }
      })).json();
      log('Avatar job created: ' + created.id);
      var done = await pollJob('/sign/generations/' + created.id, 'Avatar');
      return done.output && done.output.url;
    },
    // Staff reply text -> MP3 speech (plays in browser).
    speak: async function (textEn) {
      var res = await apiPost('/audio/speech', { model: cfg.ttsModel, input: textEn });
      var blob = await res.blob();
      return URL.createObjectURL(blob);
    }
  };
  function mockResult() {
    var s = L.MOCK_SAMPLES[mockIdx % L.MOCK_SAMPLES.length]; mockIdx++;
    return { mock: true, text: s.text, confidence: s.confidence, model: cfg.model + ' (simulated)' };
  }

  async function staffReplyLive(replyEn) {
    try {
      log('Generating signing avatar + speech via Sign-Speak API…');
      var results = await Promise.allSettled([SignSpeak.generateSigningAvatar(replyEn), SignSpeak.speak(replyEn)]);
      if (results[0].status === 'fulfilled' && results[0].value) {
        var v = $('avatar'); v.src = results[0].value; v.hidden = false; v.play().catch(function () {});
        log('Avatar ready (live).');
      } else { log('Avatar failed: ' + (results[0].reason && results[0].reason.message)); }
      if (results[1].status === 'fulfilled' && results[1].value) {
        var a = $('speech'); a.src = results[1].value; a.hidden = false;
        log('Speech ready (live) — press play on the audio player.');
      } else { log('Speech failed: ' + (results[1].reason && results[1].reason.message)); }
    } catch (e) { log('Live reply error: ' + e.message); }
  }

  function showResult(result) {
    $('transcript').textContent = result.text;
    $('confidence').textContent = 'Confidence: ' + Math.round((result.confidence || 0) * 100) + '%' + (result.mock ? ' · MOCK (simulated)' : ' · LIVE IRIS 5');
    var d = L.decideAction(result.text, result.confidence);
    if (d.action === 'clarify') {
      $('ticket').textContent = '—';
      $('service').textContent = 'Mohon ulangi / please sign again 🙏';
      $('reply').textContent = 'Kami belum yakin maksudnya. Silakan ulangi perlahan, atau ketuk kartu layanan di bawah. / We are not sure yet — please sign again slowly, or tap a service card below.';
      log('Clarify (' + d.reason + '): "' + result.text + '"');
      return;
    }
    seq++;
    var ticket = L.makeTicket(seq, d.intent.id);
    $('ticket').textContent = ticket;
    $('service').textContent = d.intent.icon + ' ' + d.intent.idLabel + ' / ' + d.intent.en;
    $('reply').textContent = d.intent.replyId + '  ·  ' + d.intent.replyEn;
    log('Ticket ' + ticket + ' → ' + d.intent.idLabel + ' from "' + result.text + '"');
    if (!result.mock && cfg.mode === 'live') staffReplyLive(d.intent.replyEn);
    else log('Mock: avatar/speech would be generated via POST /sign/generations + /audio/speech.');
  }

  function renderCards() {
    var wrap = $('cards'); wrap.innerHTML = '';
    L.INTENTS.forEach(function (it) {
      var b = document.createElement('button');
      b.className = 'card'; b.type = 'button';
      b.innerHTML = '<span class="ic" aria-hidden="true">' + it.icon + '</span><span>' + it.idLabel + '</span><small>' + it.en + '</small>';
      b.addEventListener('click', function () { showResult({ text: it.en, confidence: 1, mock: false }); });
      wrap.appendChild(b);
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    setModeBadge(); renderCards();
    log('Live mode: publishable key, quota-capped. Upload an ASL video, type, or tap a service card.');
    $('mockBtn').addEventListener('click', function () { showResult(mockResult()); });
    $('typedBtn').addEventListener('click', function () {
      showResult({ text: $('typed').value, confidence: 1, mock: false });
    });
    $('videoBtn').addEventListener('click', async function () {
      var f = $('videoFile').files[0];
      if (!f) { log('Choose an ASL signing video first.'); return; }
      $('videoBtn').disabled = true;
      try {
        log('Sending signing video to IRIS 5 (' + cfg.model + ')…');
        showResult(await SignSpeak.translateSignVideo(f));
      } catch (e) {
        log('IRIS 5 error: ' + e.message + ' — falling back to labelled mock sample.');
        showResult(mockResult());
      } finally { $('videoBtn').disabled = false; }
    });
    if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
      $('camBtn').addEventListener('click', function () {
        navigator.mediaDevices.getUserMedia({ video: true }).then(function (stream) {
          $('cam').srcObject = stream; $('cam').hidden = false;
          log('Camera preview on. For recognition in this demo, upload a short ASL clip above (POST /sign/translations).');
        }).catch(function (e) { log('Camera not available: ' + e.message); });
      });
    }
  });
})();
