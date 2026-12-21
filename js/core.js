/* Fıstık'ın Adaları — çekirdek: depolama, ses, yardımcılar */
'use strict';
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const sleep = ms => new Promise(r => setTimeout(r, ms));
const rnd = n => Math.floor(Math.random() * n);
const pick = a => a[rnd(a.length)];
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = rnd(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const uniq = a => Array.from(new Set(a));
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const trLower = s => s.replace(/I/g, 'ı').replace(/İ/g, 'i').toLowerCase();
const trUpper = s => s.replace(/i/g, 'İ').replace(/ı/g, 'I').toUpperCase();
const VOWELS = 'aeıioöuüâîû';
const isVowel = ch => VOWELS.includes(trLower(ch));

/* ---------- kalıcı ilerleme ---------- */
const Store = {
  key: 'fistik_adalar_v1',
  d: null,
  load() {
    try { this.d = JSON.parse(localStorage.getItem(this.key) || 'null'); } catch (e) { this.d = null; }
    if (!this.d) this.d = {};
    const def = { stars: 0, done: {}, skill: {}, srs: {}, letters: {}, settings: { rate: 0.8, voice: '', engine: 'fistik', unlockAll: false, upTo: -1, sylColor: true }, adult: {}, log: [] };
    for (const k in def) if (!(k in this.d)) this.d[k] = def[k];
    for (const k in def.settings) if (!(k in this.d.settings)) this.d.settings[k] = def.settings[k];
        /* harfler artık "Öğrendiğimiz harfler" şeridinden seçiliyor; önceki "hepsi açık" ayarını bir kez geri al */
    if (!this.d.settings.unlock3) { this.d.settings.unlockAll = false; this.d.settings.unlock3 = 1; }
    /* tarayıcıdan ilerlemenin silinmemesini iste */
    try { navigator.storage && navigator.storage.persist && navigator.storage.persist(); } catch (e) { }
    return this.d;
  },
  save() { try { localStorage.setItem(this.key, JSON.stringify(this.d)); } catch (e) { } },
  get s() { return this.d.settings; },
  markDone(id, extra) { this.d.done[id] = Object.assign({ t: Date.now() }, this.d.done[id] || {}, extra || {}); this.save(); },
  isDone(id) { return !!this.d.done[id]; },
  addStars(n) { this.d.stars += n; this.save(); updateStars(); },
  logEvent(what) { this.d.log.push([Date.now(), what]); if (this.d.log.length > 400) this.d.log.splice(0, 100); this.save(); }
};

/* ---------- sesli okuma (Türkçe TTS) ---------- */

/* ---------- Fıstık'ın kayıtlı erkek sesi (Piper, tr_TR dfki) ----------
   ses/index.json: { k: { anahtar: [paket, başlangıç_ms, süre_ms] } }, ses/pN.mp3: paketler.
   Cümle bulunamazsa parçalara, sonra kelimelere bölünür; yine eksik varsa cihaz sesi kullanılır. */
const VOICE = {
  idx: null, loading: null, cache: new Map(), cur: null,
  key(t) { return trLower(String(t).replace(/<[^>]*>/g, ' ')).replace(/[^a-zçğıöşüâîû0-9]+/g, ' ').trim(); },
  idx2: null, loading2: null, t0: Date.now(),
  load() {
    if (this.loading) return this.loading;
    if (Store.s.engine !== 'cihaz') this.loadFull();
    this.loading = fetch('ses/index.json?v=5').then(r => r.ok ? r.json() : null).then(j => { this.idx = j && j.k ? j.k : false; }).catch(() => { this.idx = false; });
    return this.loading;
  },
  /* cihazda Türkçe konuşma yoksa (ör. bazı uygulama içi tarayıcılar) tüm harf, hece, kelime ve metinler
     için kayıtlı erkek sesin tam paketi (ses2) kullanılır */
  noDevice() { return !TTS.ok || TTS.mute >= 2 || (TTS.ready && !TTS.voices.length && Date.now() - this.t0 > 2500); },
  loadFull() {
    if (this.loading2) return this.loading2;
    this.loading2 = fetch('ses2/index.json?v=5').then(r => r.ok ? r.json() : null).then(j => { this.idx2 = j && j.k ? j.k : false; }).catch(() => { this.idx2 = false; });
    return this.loading2;
  },
  on() { return !!this.idx && (Store.s.engine !== 'cihaz' || this.noDevice()); },
  get1(k, full) { return (this.idx && this.idx[k]) || (full && this.idx2 && this.idx2[k]) || null; },
  /* normalde yalnızca en az 3 kelimelik ifadeler kayıtlı sesle söylenir; tek harf, hece ve kelimeler
     netlik için cihazın sesiyle okunur. Cihazda Türkçe ses yoksa (full) her şey kayıtlı sesle söylenir. */
  find(text, full) {
    const k = this.key(text); if (!k) return null;
    const c0 = this.get1(k, full); if (c0) return [{ c: c0, t: text }];
    const parts = String(text).replace(/<[^>]*>/g, ' ').split(/[.!?…:;,]+/).map(x => x.trim()).filter(x => this.key(x));
    const out = [];
    for (const p of parts) {
      const c = this.get1(this.key(p), full);
      if (c && (parts.length > 1 || full)) { out.push({ c, t: p }); continue; }
      if (!full) return null;
      for (const w of this.key(p).split(' ')) { const cw = this.get1(w, true); if (!cw) return null; out.push({ c: cw, t: w }); }
    }
    return out.length ? out : null;
  },
  async buf(b) {
    if (this.cache.has(b)) { const v = this.cache.get(b); this.cache.delete(b); this.cache.set(b, v); return v; }
    const url = typeof b === 'string' && b[0] === 'x' ? 'ses2/p' + b.slice(1) + '.mp3?v=5' : 'ses/p' + b + '.mp3?v=5';
    const p = fetch(url).then(r => r.arrayBuffer()).then(a => new Promise((res, rej) => SFX.ac().decodeAudioData(a, res, rej)));
    this.cache.set(b, p); if (this.cache.size > 5) this.cache.delete(this.cache.keys().next().value);
    try { return await p; } catch (e) { this.cache.delete(b); throw e; }
  },
  stop() { const r = this.curRes; this.curRes = null; if (this.cur) { try { this.cur.onended = null; this.cur.stop(); } catch (e) { } this.cur = null; } if (r) r(); },
  /* parçaları sırayla çalar; onb ile tahmini kelime sınırı bildirir */
  async play(segs, g, onb) {
    let base = 0;
    for (const s of segs) {
      if (g !== TTS.gen) return;
      const buf = await this.buf(s.c[0]);
      if (g !== TTS.gen) return;
      const ac = SFX.ac(); try { if (ac.state === 'suspended') await ac.resume(); } catch (e) { }
      const src = ac.createBufferSource(); src.buffer = buf; src.connect(ac.destination);
      const dur = s.c[2] / 1000; this.cur = src;
      const timers = [];
      if (onb) {
        const t = String(s.t); const tot = t.length || 1; let o = 0;
        t.split(' ').forEach(w => { const at = o; timers.push(setTimeout(() => onb({ name: 'word', charIndex: base + at }), dur * 1000 * (at / tot) * .92)); o += w.length + 1; });
      }
      await new Promise(res => { this.curRes = res; src.onended = res; src.start(0, s.c[1] / 1000, dur); setTimeout(res, dur * 1000 + 400); });
      this.curRes = null;
      timers.forEach(clearTimeout); try { src.stop(); } catch (e) { }
      base += String(s.t).length + 1;
    }
    this.cur = null;
  }
};

const TTS = {
  voice: null, voices: [], ok: !!window.speechSynthesis, ready: false, gen: 0,
  init() {
    VOICE.load();
    if (!this.ok) return;
    const load = () => {
      try { this.voices = speechSynthesis.getVoices().filter(v => /^tr/i.test(v.lang)); } catch (e) { this.voices = []; }
      const want = Store.s.voice;
      const male = this.voices.filter(v => TTS.isMale(v));
      const good = v => /neural|natural|online|enhanced|premium|geli/i.test(v.name);
      this.voice = this.voices.find(v => v.name === want) ||
        male.find(good) || male[0] ||
        this.voices.find(v => /yelda|google|neural|natural|online|emel|filiz/i.test(v.name)) || this.voices[0] || null;
      this.ready = true;
    };
    load();
    try { speechSynthesis.onvoiceschanged = load; } catch (e) { }
    setTimeout(load, 800); setTimeout(load, 2500);
  },
  /* erkek ses adları: Ahmet (Microsoft Edge/Android), Tolga (Windows), Cem, Emre, Kerem vb. */
  isMale(v) { return /ahmet|tolga|cem\b|emre|kerem|murat|mehmet|can\b|ali\b|erkek|\bmale/i.test(v.name) && !/female/i.test(v.name); },
  stop() { this.gen++; VOICE.stop(); try { speechSynthesis.cancel(); } catch (e) { } Owl.talk(false); },
  estimate(text, rate) { return Math.max(450, (String(text).length * 80 + 250) / (rate || 1)); },
  /* bir parça söyler; kesilmeden biterse true döner. Ses motoru yoksa tahmini süre bekler */
  say(text, opt = {}) {
    const g = opt._g != null ? opt._g : ++this.gen;
    const rate = (opt.rate || 1) * (Store.s.rate || 0.8);
    text = String(text);
    return new Promise(resolve => {
      let finished = false;
      const fin = () => { if (finished) return; finished = true; Owl.talk(false); resolve(g === this.gen); };
      Owl.talk(true);
      const est = this.estimate(text, rate);
      /* Fıstık'ın sesi seçiliyse harf, hece ve kelimeler dahil her şey aynı erkek sesle söylenir */
      /* tek harf ve heceler (en çok 3 harflik tek parça) kayıtlı seste net çıkmıyor: cihaz sesi varsa onunla söylenir */
      const k0 = VOICE.key(text), V0 = /[aeıioöuüâîû]/;
      /* cihaz sesine yalnızca tek harf ve sessiz+sesli heceler (na, fı) gider; "üm", "an", "tık" gibi heceleri
         telefon sesi harf harf okuyabildiği için bunlar Fıstık'ın kayıtlı sesiyle söylenir */
      /* telefonun kısaltma sandığı heceler (no → numara, sa → saat) de kayıtlı sesle */
      const ABBR = { no: 1, sa: 1, dk: 1, sn: 1 };
      const tiny = !k0.includes(' ') && !ABBR[k0] && (k0.length === 1 || (k0.length === 2 && !V0.test(k0[0]) && V0.test(k0[1]))) && this.ok && this.voices.length > 0;
      const full = !opt._nofull && !tiny && (VOICE.noDevice() || Store.s.engine !== 'cihaz');
      if (full) VOICE.loadFull();
      if (VOICE.on() && (!opt.dev || full) ) {
        let segs = VOICE.find(text, full);
        if ((!segs || !segs.length) && full && VOICE.idx2 == null && VOICE.loading2) {
          VOICE.loading2.then(() => { const s2 = VOICE.find(text, true); if (g !== this.gen) return fin(); if (s2 && s2.length) { VOICE.stop(); try { speechSynthesis.cancel(); } catch (e) { } VOICE.play(s2, g, opt.onb).then(fin, fin); } else { this.say(text, Object.assign({}, opt, { _g: g, _nofull: true })).then(fin, fin); } });
          return;
        }
        if (segs && segs.length) {
          VOICE.stop(); try { speechSynthesis.cancel(); } catch (e) { }
          VOICE.play(segs, g, opt.onb).then(fin, fin); return;
        }
      }
      if (!this.ok) { setTimeout(fin, Math.min(est, 1200)); return; }
      try {
        VOICE.stop(); speechSynthesis.cancel();
        const u = new SpeechSynthesisUtterance(text);
        u.lang = 'tr-TR'; if (this.voice) u.voice = this.voice;
        u.rate = Math.max(.4, Math.min(1.6, rate)); u.pitch = opt.pitch || (this.voice && this.isMale(this.voice) ? 1 : 1.08);
        if (opt.onb) u.onboundary = opt.onb;
        let started = false; u.onstart = () => { started = true; this.mute = 0; };
        u.onend = fin; u.onerror = fin;
        speechSynthesis.speak(u);
        setTimeout(fin, est * 2.2 + 1500);
        /* bazı tarayıcılar sesi hiç başlatmaz: 2 sn içinde başlamadıysa tahmini süreyle devam */
        setTimeout(() => {
          if (finished || started || tiny) return;
          /* cihaz sesi başlamadı: iki kez olursa bundan sonra her şey Fıstık'ın kayıtlı sesiyle söylenir */
          this.mute = (this.mute || 0) + 1;
          try { speechSynthesis.cancel(); } catch (e) { }
          VOICE.loadFull().then(() => { const segs = VOICE.idx && VOICE.find(text, true); if (segs && segs.length && !finished && g === this.gen) VOICE.play(segs, g, opt.onb).then(fin, fin); else setTimeout(fin, Math.max(0, est - 1800)); });
        }, 1800);
      } catch (e) { setTimeout(fin, est); }
    });
  },
  /* sırayla söyler; her parçadan önce onEach(i) (vurgulama), sonunda onEach(-1) */
  async seq(parts, onEach, gap = 140) {
    const g = ++this.gen;
    for (let i = 0; i < parts.length; i++) {
      if (g !== this.gen) return false;
      onEach && onEach(i);
      const p = parts[i];
      const o = typeof p === 'string' ? { _g: g } : Object.assign({}, p, { _g: g });
      await this.say(typeof p === 'string' ? p : p.text, o);
      if (g !== this.gen) return false;
      if (p && p.pause) await sleep(p.pause); else await sleep(gap);
    }
    onEach && onEach(-1);
    return true;
  }
};
/* söylenecek metin düzeltmeleri: harf sesleri ve hece okunuşu */
const LETTER_SOUND = { b: 'bı', c: 'cı', ç: 'çı', d: 'dı', f: 'fı', g: 'gı', ğ: 'yumuşak ge', h: 'hı', j: 'jı', k: 'kı', l: 'lı', m: 'mı', n: 'nı', p: 'pı', r: 'rı', s: 'sı', ş: 'şı', t: 'tı', v: 'vı', y: 'yı', z: 'zı' };
const letterSay = l => { const x = trLower(l); return LETTER_SOUND[x] || x; };
const say = (t, o) => TTS.say(t, o);

/* ---------- efekt sesleri (WebAudio) ---------- */
const SFX = {
  ctx: null,
  ac() { if (!this.ctx) { try { this.ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { } } if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume(); return this.ctx; },
  tone(freq, dur = .18, type = 'sine', vol = .22, when = 0) {
    const ac = this.ac(); if (!ac) return;
    const t = ac.currentTime + when, o = ac.createOscillator(), g = ac.createGain();
    o.type = type; o.frequency.value = freq; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + .01); g.gain.exponentialRampToValueAtTime(.001, t + dur);
    o.connect(g); g.connect(ac.destination); o.start(t); o.stop(t + dur + .05);
  },
  ok() { this.tone(660, .12, 'triangle'); this.tone(990, .2, 'triangle', .2, .1); },
  no() { this.tone(260, .18, 'sine', .15); },
  pop() { this.tone(880, .07, 'triangle', .15); },
  win() { [523, 659, 784, 1047].forEach((f, i) => this.tone(f, .25, 'triangle', .2, i * .12)); },
  click() { this.tone(500, .04, 'square', .05); }
};

/* ---------- iPhone/iPad ses kilidini açma ----------
   1) audioSession 'playback': sessiz modda da çalsın (iOS 17+)
   2) gerçek bir <audio> çalmak oturumu 'oynatma' moduna alır (sessiz mod düğmesi Web Audio'yu kısmasın)
   3) AudioContext'i dokunuş içinde başlat, 1 örneklik boş ses çal
   4) speechSynthesis'i dokunuş içinde bir kez konuştur */
const AudioUnlock = {
  el: null, spoke: false, tries: 0,
  run() {
    this.tries++;
    try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch (e) { }
    try {
      if (!this.el) { this.el = new Audio('ses/sessiz.mp3'); this.el.setAttribute('playsinline', ''); this.el.preload = 'auto'; }
      if (this.el.paused) { const p = this.el.play(); if (p && p.catch) p.catch(() => { }); }
    } catch (e) { }
    try {
      const ac = SFX.ac();
      if (ac) { if (ac.state !== 'running') ac.resume(); const b = ac.createBuffer(1, 1, 22050), s = ac.createBufferSource(); s.buffer = b; s.connect(ac.destination); s.start(0); }
    } catch (e) { }
    if (!this.spoke) {
      try { if (window.speechSynthesis) { const u = new SpeechSynthesisUtterance(' '); u.volume = 0; u.lang = 'tr-TR'; speechSynthesis.speak(u); this.spoke = true; } } catch (e) { }
    }
  },
  report() {
    const ac = SFX.ctx;
    return [
      'Ses motoru: ' + (window.speechSynthesis ? 'var' : 'yok'),
      'Türkçe ses: ' + (TTS.voices ? TTS.voices.length : 0) + (TTS.voice ? ' (' + TTS.voice.name + ')' : ''),
      'Fıstık sesi: ' + (VOICE.idx ? 'yüklendi' : VOICE.idx === false ? 'yüklenemedi' : 'yükleniyor'),
      'Ses çıkışı: ' + (ac ? ac.state : 'başlamadı')
    ].join(' · ');
  }
};

/* ---------- maskot: Fıstık baykuş (SVG) ---------- */
const OWL_SVG = `<svg viewBox="0 0 120 120" class="owl" aria-label="Fıstık baykuş"><defs><radialGradient id="ob" cx=".45" cy=".35" r=".7"><stop offset="0" stop-color="#c98a4b"/><stop offset="1" stop-color="#8a5523"/></radialGradient><radialGradient id="obl" cx=".5" cy=".3" r=".7"><stop offset="0" stop-color="#fff3d9"/><stop offset="1" stop-color="#f4cf94"/></radialGradient></defs>
<path d="M28 30 L36 8 L48 24 Z M92 30 L84 8 L72 24 Z" fill="#8a5523"/>
<ellipse cx="60" cy="68" rx="42" ry="46" fill="url(#ob)"/>
<ellipse cx="60" cy="80" rx="27" ry="30" fill="url(#obl)"/>
<path d="M48 82q4 4 8 0M62 90q4 4 8 0M50 98q4 4 8 0M62 74q4 4 8 0" stroke="#d9a35c" stroke-width="2" fill="none"/>
<circle cx="42" cy="50" r="17" fill="#fff"/><circle cx="78" cy="50" r="17" fill="#fff"/>
<circle cx="44" cy="51" r="8" fill="#24324a"/><circle cx="76" cy="51" r="8" fill="#24324a"/>
<circle cx="47" cy="48" r="3" fill="#fff"/><circle cx="79" cy="48" r="3" fill="#fff"/>
<path class="beak" d="M55 60 L65 60 L60 70 Z" fill="#ffb020"/>
<path d="M20 70 q-8 14 6 26 M100 70 q8 14 -6 26" stroke="#7a4518" stroke-width="7" fill="none" stroke-linecap="round"/>
<path d="M48 113 l-4 6 M52 113 l0 6 M68 113 l0 6 M72 113 l4 6" stroke="#ffb020" stroke-width="4" stroke-linecap="round"/>
<rect x="38" y="22" width="44" height="8" rx="3" fill="#2463eb"/><rect x="50" y="10" width="20" height="14" rx="3" fill="#2463eb"/><circle cx="82" cy="27" r="4" fill="#ffb020"/>
</svg>`;
const Owl = {
  talk(on) { $$('.coach .owl').forEach(o => o.classList.toggle('talk', !!on)); }
};

/* ---------- DOM yardımcıları ---------- */
function h(html) { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstElementChild; }
function updateStars() { $$('.stars').forEach(s => s.textContent = '⭐ ' + Store.d.stars); }

/* Türkçe heceleme (kurala dayalı) */
function syllabify(word) {
  const w = word; const lw = trLower(w);
  const isV = i => VOWELS.includes(lw[i]);
  const vIdx = []; for (let i = 0; i < lw.length; i++) if (isV(i)) vIdx.push(i);
  if (vIdx.length <= 1) return [w];
  const cuts = [];
  for (let k = 0; k < vIdx.length - 1; k++) {
    const a = vIdx[k], b = vIdx[k + 1];
    const cons = b - a - 1;
    if (cons <= 0) cuts.push(b);           // ünlü + ünlü: sa-at
    else if (cons === 1) cuts.push(b - 1); // a-ta
    else cuts.push(b - 1);                 // ar-mut, Türk-çe (son ünsüz sonraki heceye)
  }
  const out = []; let s = 0; for (const c of cuts) { out.push(w.slice(s, c)); s = c; } out.push(w.slice(s));
  return out;
}
/* metni kelime belirteçlerine ayır (noktalama korunur) */
function tokenize(text) {
  const re = /([A-Za-zÇĞİÖŞÜçğıöşüÂÎÛâîû]+(?:['’][A-Za-zÇĞİÖŞÜçğıöşüâîû]+)?|\d+)|([^A-Za-zÇĞİÖŞÜçğıöşüÂÎÛâîû\d]+)/g;
  const out = []; let m;
  while ((m = re.exec(text))) out.push(m[1] ? { w: m[1] } : { p: m[2] });
  return out;
}
/* konfeti */
function confetti() {
  const c = h('<div class="confetti"></div>');
  const cols = ['#ff7a3d', '#ffb020', '#2fbf71', '#2463eb', '#e5484d', '#9b5de5'];
  for (let i = 0; i < 40; i++) {
    const p = document.createElement('i');
    p.style.left = rnd(100) + 'vw'; p.style.background = pick(cols); p.style.animationDelay = (Math.random() * .5) + 's';
    c.appendChild(p);
  }
  document.body.appendChild(c); setTimeout(() => c.remove(), 2300);
}
/* modal */
function modal(html, opts = {}) {
  const ov = $('#overlay'); ov.innerHTML = ''; const m = h(`<div class="modal">${html}</div>`); ov.appendChild(m); ov.hidden = false;
  const close = () => { ov.hidden = true; ov.innerHTML = ''; };
  if (opts.dismiss) ov.onclick = e => { if (e.target === ov) close(); }; else ov.onclick = null;
  return { el: m, close };
}
const PRAISE = ['Aferin!', 'Harika!', 'Çok güzel!', 'Süpersin!', 'Bravo!', 'İşte bu!', 'Çok iyi!', 'Tebrikler!'];
const ENCOURAGE = ['Bir daha deneyelim.', 'Haydi tekrar bakalım.', 'Az kaldı, birlikte bulalım.'];

/* sayıyı yazıyla (TTS yedeği ve ekranda) */
/* soru eki: son ünlüye göre mı / mi / mu / mü */
function qMi(w) { const v = (String(w).match(/[aeıioöuü](?=[^aeıioöuü]*$)/i) || ['a'])[0]; return w + ' ' + ({ a: 'mı', ı: 'mı', e: 'mi', i: 'mi', o: 'mu', u: 'mu', ö: 'mü', ü: 'mü' })[v]; }
/* üleştirme: ikişer, beşer, onar */
const DIST = { 1: 'birer', 2: 'ikişer', 3: 'üçer', 4: 'dörder', 5: 'beşer', 6: 'altışar', 7: 'yedişer', 8: 'sekizer', 9: 'dokuzar', 10: 'onar', 20: 'yirmişer', 100: 'yüzer' };
function numWord(n) {
  const b = ['sıfır', 'bir', 'iki', 'üç', 'dört', 'beş', 'altı', 'yedi', 'sekiz', 'dokuz'];
  const o = ['', 'on', 'yirmi', 'otuz', 'kırk', 'elli', 'altmış', 'yetmiş', 'seksen', 'doksan'];
  if (n < 10) return b[n];
  if (n === 100) return 'yüz';
  if (n > 100 && n < 1000) { const y = Math.floor(n / 100), r = n % 100; return (y > 1 ? b[y] + ' ' : '') + 'yüz' + (r ? ' ' + numWord(r) : ''); }
  return o[Math.floor(n / 10)] + (n % 10 ? ' ' + b[n % 10] : '');
}
