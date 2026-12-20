/* Öğretim motoru: ekranlar, koç, soru (ipucu hiyerarşisi), okuyucu, birleştirme, iz sürme */
'use strict';

/* ---------- gezinme ---------- */
const Nav = {
  stack: [],
  go(fn, push = true) { TTS.stop(); if (push) this.stack.push(fn); fn(); window.scrollTo(0, 0); },
  back() { TTS.stop(); this.stack.pop(); const f = this.stack[this.stack.length - 1]; if (f) f(); else App.home(); window.scrollTo(0, 0); },
  home() { TTS.stop(); this.stack = []; App.home(); }
};

/* sayfa iskeleti: üst bar + içerik */
function screen(title, opts = {}) {
  const app = $('#app'); app.innerHTML = '';
  const bar = h(`<div class="bar">
    <button class="ibtn" data-a="back" aria-label="Geri">⬅️</button>
    <h2>${esc(title)}</h2>
    <span class="stars">⭐ ${Store.d.stars}</span>
    <button class="ibtn" data-a="home" aria-label="Adalar">🏝️</button></div>`);
  bar.querySelector('[data-a=back]').onclick = () => opts.onBack ? opts.onBack() : Nav.back();
  bar.querySelector('[data-a=home]').onclick = () => Nav.home();
  app.appendChild(bar);
  const body = h(`<div class="${opts.cls || 'page'}"></div>`);
  app.appendChild(body);
  return body;
}

/* koç: baykuş + konuşma balonu + tekrar dinle düğmesi */
function coach(parent, text, speakText, opts = {}) {
  const c = h(`<div class="coach">${OWL_SVG}<div class="bubble"></div><button class="say" aria-label="Tekrar dinle">🔊</button></div>`);
  const b = c.querySelector('.bubble'); b.innerHTML = text;
  const st = speakText == null ? b.textContent : speakText;
  c.querySelector('.say').onclick = () => { SFX.click(); say(st); };
  parent.appendChild(c);
  c.set = (t, s) => { b.innerHTML = t; c.querySelector('.say').onclick = () => say(s == null ? b.textContent : s); };
  if (!opts.silent) c.spoken = Promise.race([say(st), sleep(Math.min(20000, 3000 + String(st).length * 110))]); else c.spoken = Promise.resolve();
  return c;
}

/* ---------- beceri düzeyi (ipucunun azaltılması) ---------- */
const Skill = {
  get(k) { return Store.d.skill[k] || (Store.d.skill[k] = { lvl: 0, st: 0, n: 0, ok: 0 }); },
  /* ind: bağımsız doğru mu; prompts: kaç ipucu gerekti */
  update(k, ind, prompts) {
    const s = this.get(k); s.n++;
    if (ind) { s.ok++; s.st++; if (s.st >= 2 && s.lvl < 3) { s.lvl++; s.st = 0; } }
    else { s.st = 0; if (prompts >= 2 && s.lvl > 0) s.lvl--; }
    Store.save();
  },
  /* en az 3 seçenek (seçenek yeterliyse); ustalaştıkça 4 */
  nOpts(k, max) { const l = this.get(k).lvl; return Math.min(max, [3, 3, 4, 4][l]); },
  errorless(k) { return this.get(k).lvl === 0; }
};

/* ---------- aralıklı tekrar (Leitner kutuları) ---------- */
const SRS = {
  days: [0, 1, 2, 4, 8, 16, 32],
  touch(key, ok) {
    const r = Store.d.srs[key] || { b: 0, due: 0 };
    r.b = ok ? Math.min(6, r.b + 1) : 1;
    r.due = Date.now() + this.days[r.b] * 864e5 - 36e5;
    Store.d.srs[key] = r; Store.save();
  },
  due(prefix, max = 6) {
    const now = Date.now();
    return Object.entries(Store.d.srs).filter(([k, r]) => k.startsWith(prefix) && r.due <= now)
      .sort((a, b) => a[1].b - b[1].b || a[1].due - b[1].due).slice(0, max).map(x => x[0]);
  }
};

/* ---------- çoktan seçmeli soru: hatasız öğretim + ipucu hiyerarşisi ----------
   q = { text, speak, options:[{html, v, speak, cls}], answer, skill, maxOpts, modelSay }
   Sonuç: {ind: bağımsız doğru mu, prompts}                                          */
function ask(stage, q) {
  return new Promise(resolve => {
    const wrap = h('<div style="width:100%;display:flex;flex-direction:column;align-items:center;gap:14px"></div>');
    stage.appendChild(wrap);
    const sk = q.skill || 'genel';
    const correct = q.options.find(o => o.v === q.answer);
    const others = shuffle(q.options.filter(o => o.v !== q.answer));
    const n = q.fixed ? q.options.length : Skill.nOpts(sk, q.maxOpts || q.options.length);
    const shown = q.fixed ? q.options.slice() : shuffle([correct, ...others.slice(0, Math.max(1, n - 1))]);
    /* doğru cevap hiçbir zaman önceden gösterilmez; ipucu (parlama, el) yalnızca yanlış denemeden sonra gelir */
    const errorless = false;
    if (q.pics) shown.forEach(o => { if (!o._p) { o._p = 1; o.html = withPic(o.html, o.speak != null ? o.speak : o.v); } });
    const cc = coach(wrap, q.text, q.speak);
    const grid = h(`<div class="opts"></div>`);
    if (q.cols) grid.style.gridTemplateColumns = `repeat(${q.cols},minmax(0,1fr))`;
    wrap.appendChild(grid);
    let prompts = 0, done = false;
    const btns = shown.map(o => {
      const b = h(`<button class="opt ${o.cls || q.cls || ''}">${o.html}</button>`);
      b._o = o; grid.appendChild(b); return b;
    });
    const right = btns.find(b => b._o.v === q.answer); right.dataset.a = 1;
    const showModel = () => {
      btns.forEach(b => { if (b !== right) b.classList.add('dim'); });
      right.classList.add('glow');
      if (!right.querySelector('.hand')) right.appendChild(h('<span class="hand" style="right:6px;bottom:0">👆</span>'));
    };
    if (errorless) { right.classList.add('glow'); }
    btns.forEach(b => b.onclick = async () => {
      if (done) return;
      if (b === right) {
        done = true; b.classList.add('right'); b.classList.remove('glow'); SFX.ok();
        const ind = prompts === 0 && !errorless;
        if (!q.noSkill) Skill.update(sk, ind, prompts);
        if (q.srsKey) SRS.touch(q.srsKey, prompts === 0);
        const hand = b.querySelector('.hand'); if (hand) hand.remove();
        if (q.after) await q.after(b, prompts);
        await say(prompts === 0 ? pick(PRAISE) : 'Doğru. ' + (correct.speak || ''), { rate: 1.1 });
        await sleep(250);
        wrap.remove(); resolve({ ind, prompts });
        return;
      }
      prompts++; SFX.no(); b.classList.add('wrong'); setTimeout(() => b.classList.remove('wrong'), 450);
      if (b._o.speak && q.sayWrong !== false) await say(b._o.speak);
      if (prompts === 1) {                      // 1. düzey: ipucu + doğru kart parlar, yanlış seçilen söner
        b.classList.add('dim'); right.classList.add('glow');
        await say(pick(ENCOURAGE)); if (q.hint) await say(q.hint);
        if (!done) await say(q.hint2 ? q.hint2 + ' Parlayan karta dokun.' : 'Parlayan karta dokun.');
      } else {                                   // 2. düzey: model ol, el işaretiyle göster, çocuk taklit etsin
        showModel();
        await say(q.modelSay || ('Bak, doğrusu bu: ' + (correct.speak || '') + '. Parlayan karta dokun.'));
      }
    });
    wrap.replay = () => say(q.speak || q.text);
  });
}

/* soru dizisi: ipucuyla bilinenler biraz sonra tekrar sorulur (bol tekrar) */
async function runQuiz(stage, items, opts = {}) {
  const queue = items.slice(); let ind = 0, total = 0; const again = new Set();
  const dots = opts.dots;
  while (queue.length) {
    const it = queue.shift();
    const r = await ask(stage, typeof it === 'function' ? it() : it);
    total++; if (r.ind) ind++;
    if (!r.ind && !again.has(it) && !opts.noRepeat) { again.add(it); queue.splice(Math.min(2, queue.length), 0, it); }
    if (dots) dots(total, items.length);
  }
  return { ind, total, rate: total ? ind / total : 1 };
}

/* ---------- okuyucu: hece/kelime vurgulamalı sesli okuma ---------- */
function reader(stage, lines, opts = {}) {
  const box = h(`<div class="card" style="text-align:left"></div>`);
  if (opts.title) box.appendChild(h(`<h3 style="text-align:center;font-size:30px;margin-bottom:8px" class="tok">${esc(opts.title)}</h3>`));
  const rd = h(`<div class="read ${opts.center ? 'center' : ''}"></div>`);
  box.appendChild(rd);
  let mode = opts.mode || 'kelime';
  const words = []; // {el, text, syls:[el]}
  const sentences = []; // [startWordIdx, endWordIdx, text]
  const render = () => {
    rd.innerHTML = ''; words.length = 0; sentences.length = 0;
    rd.classList.toggle('mono', !Store.s.sylColor || mode === 'akici');
    lines.forEach(line => {
      const ln = h('<span class="line"></span>'); rd.appendChild(ln);
      let sStart = words.length;
      tokenize(line).forEach(t => {
        if (t.p) { ln.appendChild(document.createTextNode(t.p)); if (/[.!?]/.test(t.p)) { sentences.push([sStart, words.length - 1]); sStart = words.length; } return; }
        const we = h(`<span class="tok"></span>`);
        const parts = /^\d+$/.test(t.w) ? [t.w] : syllabify(t.w.replace('’', "'"));
        const syls = parts.map(p => { const s = h(`<span class="syl">${esc(p)}</span>`); we.appendChild(s); return s; });
        const wo = { el: we, text: t.w, syls, parts };
        we.onclick = e => {
          e.stopPropagation(); TTS.stop();
          if (mode === 'hece' && e.target.classList.contains('syl')) { flash(e.target); say(trLower(e.target.textContent)); }
          else { flash(we); say(t.w); }
          opts.onTap && opts.onTap(t.w);
        };
        words.push(wo); ln.appendChild(we);
      });
      if (sStart < words.length) sentences.push([sStart, words.length - 1]);
    });
  };
  const flash = el => { el.classList.add('on'); setTimeout(() => el.classList.remove('on'), 700); };
  const clear = () => $$('.on', rd).forEach(x => x.classList.remove('on'));
  const tb = h(`<div class="toolbar" style="margin-top:12px">
    <button class="go" data-a="play">▶️ Dinle</button>
    <button class="chip" data-m="hece">Hece hece</button>
    <button class="chip" data-m="kelime">Kelime kelime</button>
    ${opts.noFluent ? '' : '<button class="chip" data-m="akici">Akıcı</button>'}
    <button class="chip" data-a="stop">⏹️</button></div>`);
  box.appendChild(tb);
  const setMode = m => { mode = m; $$('[data-m]', tb).forEach(b => b.classList.toggle('on', b.dataset.m === m)); render(); };
  $$('[data-m]', tb).forEach(b => b.onclick = () => { TTS.stop(); setMode(b.dataset.m); });
  tb.querySelector('[data-a=stop]').onclick = () => { TTS.stop(); clear(); };
  const play = async () => {
    TTS.stop(); clear(); $$('.done', rd).forEach(x => x.classList.remove('done'));
    let res;
    if (mode === 'hece') {
      const parts = []; const map = [];
      words.forEach((w, wi) => {
        if (w.syls.length > 1) { w.syls.forEach((s, si) => { parts.push({ text: trLower(s.textContent), rate: .9 }); map.push([wi, si]); }); }
        parts.push({ text: w.text, pause: 260 }); map.push([wi, -1]);
      });
      res = await TTS.seq(parts, i => {
        clear(); if (i < 0) return; const [wi, si] = map[i];
        for (let k = 0; k < wi; k++) words[k].el.classList.add('done');
        if (si >= 0) words[wi].syls[si].classList.add('on'); else words[wi].el.classList.add('on');
      }, 80);
    } else if (mode === 'kelime') {
      res = await TTS.seq(words.map(w => ({ text: w.text })), i => { clear(); if (i >= 0) { words[i].el.classList.add('on'); for (let k = 0; k < i; k++) words[k].el.classList.add('done'); } }, 120);
    } else {
      /* akıcı: cümle cümle; tarayıcı kelime sınırı bildirirse kelimeyi, yoksa tahminle vurgula */
      const g = ++TTS.gen;
      for (const [a, b] of sentences) {
        if (g !== TTS.gen) break;
        const ws = words.slice(a, b + 1); const text = ws.map(w => w.text).join(' ');
        const offs = []; let o = 0; ws.forEach(w => { offs.push(o); o += w.text.length + 1; });
        let got = false; let timer;
        const mark = k => { clear(); if (ws[k]) ws[k].el.classList.add('on'); };
        const est = TTS.estimate(text, Store.s.rate);
        let k = 0; mark(0);
        timer = setInterval(() => { if (got) return; k = Math.min(ws.length - 1, k + 1); mark(k); }, est / ws.length);
        await TTS.say(text, { _g: g, dev: !opts.rec, rate: opts.rate, onb: e => { if (e.name && e.name !== 'word') return; got = true; let idx = offs.findIndex((x, i) => e.charIndex >= x && (i === offs.length - 1 || e.charIndex < offs[i + 1])); if (idx >= 0) mark(idx); } });
        clearInterval(timer); ws.forEach(w => w.el.classList.add('done'));
        await sleep(opts.gap != null ? opts.gap : 300);
      }
      res = g === TTS.gen; clear();
    }
    clear();
    if (res && opts.onPlayed) opts.onPlayed();
  };
  tb.querySelector('[data-a=play]').onclick = play;
  setMode(mode);
  stage.appendChild(box);
  box.play = play; box.words = words;
  return box;
}

/* ---------- birleştirme animasyonu: n + e → ne ---------- */
async function blend(stage, parts, result, opts = {}) {
  const b = h(`<div class="blend"></div>`);
  const letters = parts.every(p => p.length === 1);
  parts.forEach((p, i) => {
    if (i) b.appendChild(h('<span class="plus">+</span>'));
    const s = h(`<span class="${isVowel(p[0]) && p.length === 1 ? 'vow' : (p.length === 1 ? 'cons' : '')}">${esc(p)}</span>`);
    /* hecede harfler tek tek seslendirilmez (birleştirerek okumayı bozar): harfe dokununca hecenin tamamı söylenir */
    s.onclick = () => say(letters ? result : p);
    b.appendChild(s);
  });
  stage.appendChild(b);
  const spans = $$('span:not(.plus)', b);
  for (let i = 0; i < parts.length; i++) {
    spans[i].classList.add('tok', 'on');
    if (letters) await sleep(450); else await say(parts[i], { rate: .8 });
    spans[i].classList.remove('on');
    await sleep(150);
  }
  /* sesleri uzatarak birleştir */
  b.classList.add('join'); await sleep(650);
  spans.forEach(s => s.classList.add('on'));
  await say(result, { rate: .7 });
  await sleep(200);
  await say(result);
  spans.forEach(s => s.classList.remove('on'));
  b.onclick = () => say(result);
  return b;
}

/* ---------- parçalardan kelime/cümle kurma ---------- */
function build(stage, target, pool, opts = {}) {
  return new Promise(resolve => {
    const wrap = h('<div style="width:100%;display:flex;flex-direction:column;align-items:center;gap:14px"></div>');
    stage.appendChild(wrap);
    coach(wrap, opts.text || 'Dinle ve parçaları sırayla dokunarak yerleştir.', opts.speak);
    const slots = h('<div class="slots"></div>'); wrap.appendChild(slots);
    const tiles = h('<div class="tiles"></div>'); wrap.appendChild(tiles);
    const all = shuffle(pool.map((p, i) => ({ p, i })));
    let pos = 0, errs = 0, totalErr = 0;
    const btns = all.map(o => { const b = h(`<button class="tl">${esc(o.p)}</button>`); b._o = o; tiles.appendChild(b); return b; });
    const nextBtn = () => btns.find(b => !b.classList.contains('used') && b._o.p === target[pos]);
    const ctl = h('<div class="row"><button class="chip">🔊 Tekrar dinle</button></div>'); wrap.appendChild(ctl);
    ctl.firstChild.onclick = () => say(opts.speak || target.join(opts.joiner ?? ''));
    btns.forEach(b => b.onclick = async () => {
      if (b._o.p === target[pos]) {
        SFX.pop(); b.classList.add('used'); $$('.glow', tiles).forEach(x => x.classList.remove('glow'));
        slots.appendChild(h(`<span class="tl">${esc(b._o.p)}</span>`));
        say(b._o.p.toLowerCase ? trLower(b._o.p) : b._o.p, { rate: .9 });
        pos++; errs = 0;
        if (pos === target.length) {
          await sleep(500); SFX.ok();
          await say(opts.final || target.join(opts.joiner ?? ''));
          await say(totalErr ? 'Doğru.' : pick(PRAISE), { rate: 1.1 });
          if (opts.skill) Skill.update(opts.skill, totalErr === 0, totalErr);
          wrap.remove(); resolve({ ind: totalErr === 0, errs: totalErr });
        }
      } else {
        errs++; totalErr++; SFX.no(); b.classList.add('wrong'); setTimeout(() => b.classList.remove('wrong'), 450);
        { const nb = nextBtn(); if (nb) nb.classList.add('glow'); await say(errs === 1 ? 'Şimdi hangisi gelecek? ' + target[pos] + '. Parlayan parçaya dokun.' : 'Parlayan parçaya dokun.'); }
      }
    });
  });
}

/* ---------- harf izi sürme (parmakla yazma) ---------- */
function trace(stage, ch, opts = {}) {
  return new Promise(resolve => {
    const wrap = h(`<div style="display:flex;flex-direction:column;align-items:center;gap:12px;width:100%"></div>`);
    stage.appendChild(wrap);
    coach(wrap, opts.text || `Parmağınla <b>${esc(ch)}</b> harfinin üzerinden geç.`, opts.speak || `Parmağınla ${letterSay(ch)} harfinin üzerinden geç.`);
    const tw = h(`<div class="tracewrap"><div class="lines"></div><canvas class="g"></canvas><canvas class="d"></canvas></div>`);
    wrap.appendChild(tw);
    const tb = h(`<div class="row"><button class="chip" data-a="show">👀 Göster</button><button class="chip" data-a="clr">🧽 Sil</button><button class="chip" data-a="skip" style="display:none">Geç ➡️</button></div>`);
    wrap.appendChild(tb);
    const gC = $('.g', tw), dC = $('.d', tw);
    let W, gx, dx, mask, maskN = 0, hit = new Set(), out = 0, inn = 0, finished = false, tries = 0;
    const font = (s) => `${s}px Andika, 'Andika New Basic', sans-serif`;
    const setup = () => {
      const r = tw.getBoundingClientRect(); W = Math.round(r.width) || 360; const dpr = 1;
      [gC, dC].forEach(c => { c.width = W * dpr; c.height = W * dpr; });
      gx = gC.getContext('2d'); dx = dC.getContext('2d');
      const size = ch.length > 1 ? W * .5 : W * .78;
      gx.clearRect(0, 0, W, W);
      gx.font = font(size); gx.textAlign = 'center'; gx.textBaseline = 'alphabetic';
      gx.fillStyle = '#e8eef7'; gx.strokeStyle = '#9fb3cf'; gx.lineWidth = 3; gx.setLineDash([10, 8]);
      const y = W * .72;
      gx.fillText(ch, W / 2, y); gx.strokeText(ch, W / 2, y); gx.setLineDash([]);
      /* maske: harfin pikselleri (ızgara 6px) */
      const data = gx.getImageData(0, 0, W, W).data; mask = new Set(); const step = 6;
      for (let yy = 0; yy < W; yy += step) for (let xx = 0; xx < W; xx += step) { const i = (yy * W + xx) * 4; if (data[i + 3] > 40) mask.add((yy / step | 0) * 1000 + (xx / step | 0)); }
      maskN = mask.size;
      dx.lineCap = 'round'; dx.lineJoin = 'round'; dx.lineWidth = W * .07; dx.strokeStyle = '#ff7a3d';
    };
    setup(); setTimeout(setup, 300);
    setTimeout(() => { if (!finished && wrap.isConnected) $('[data-a=skip]', tb).style.display = ''; }, 25000);
    let drawing = false, last = null;
    const pt = e => { const r = dC.getBoundingClientRect(); const t = e.touches ? e.touches[0] : e; return [(t.clientX - r.left) * W / r.width, (t.clientY - r.top) * W / r.height]; };
    const mark = (x, y) => {
      const step = 6, rad = Math.round(W * .05 / step); let any = false;
      for (let a = -rad; a <= rad; a++) for (let b = -rad; b <= rad; b++) { const k = ((y / step | 0) + a) * 1000 + ((x / step | 0) + b); if (mask.has(k)) { hit.add(k); any = true; } }
      if (any) inn++; else out++;
    };
    const down = e => { if (!dx) setup(); e.preventDefault(); SFX.ac(); drawing = true; last = pt(e); mark(...last); };
    const move = e => { if (!drawing) return; e.preventDefault(); const p = pt(e); dx.beginPath(); dx.moveTo(...last); dx.lineTo(...p); dx.stroke(); last = p; mark(...p); };
    const up = async () => {
      if (!drawing) return; drawing = false;
      const cov = hit.size / (maskN || 1), acc = inn / Math.max(1, inn + out);
      if (!finished && cov > (opts.need || .55) && acc > .6) {
        finished = true; SFX.ok(); dx.strokeStyle = '#2fbf71';
        await say(pick(PRAISE)); wrap.remove(); resolve({ ok: true });
      } else if (!finished && cov > .3 && acc < .5) { tries++; await say('Çizginin içinde kalmaya çalış.'); if (tries > 1) $('[data-a=skip]', tb).style.display = ''; }
    };
    dC.addEventListener('pointerdown', down); dC.addEventListener('pointermove', move); window.addEventListener('pointerup', up, { once: false });
    tb.querySelector('[data-a=clr]').onclick = () => { dx.clearRect(0, 0, W, W); hit.clear(); inn = out = 0; dx.strokeStyle = '#ff7a3d'; };
    tb.querySelector('[data-a=show]').onclick = async () => {
      /* model olma: harf yukarıdan aşağı yavaşça belirir */
      tries++; if (tries > 1) $('[data-a=skip]', tb).style.display = '';
      const c = document.createElement('canvas'); c.width = W; c.height = W; const x = c.getContext('2d');
      x.font = font(ch.length > 1 ? W * .5 : W * .78); x.textAlign = 'center'; x.fillStyle = '#2463eb'; x.fillText(ch, W / 2, W * .72);
      say(ch.length === 1 ? letterSay(ch) : ch);
      for (let i = 0; i <= 30; i++) { dx.save(); dx.globalAlpha = .9; dx.drawImage(c, 0, 0, W, W * i / 30, 0, 0, W, W * i / 30); dx.restore(); await sleep(35); }
      await sleep(700); dx.clearRect(0, 0, W, W); hit.clear(); inn = out = 0;
      say('Şimdi sen yaz.');
    };
    tb.querySelector('[data-a=skip]').onclick = () => { finished = true; wrap.remove(); resolve({ ok: false }); };
  });
}

/* ---------- ders akışı ---------- */
async function runLesson(def) {
  /* def = {id, title, steps:[{name, run(stage)}], onDone, reward} */
  let i = def.start || 0;
  const renderStep = async () => {
    const body = screen(def.title, { cls: 'stage' });
    const dots = h(`<div class="steps">${def.steps.map((s, k) => `<i class="${k < i ? 'ok' : k === i ? 'on' : ''}" title="${esc(s.name)}"></i>`).join('')}</div>`);
    body.appendChild(dots);
    const stage = h('<div style="width:100%;display:flex;flex-direction:column;align-items:center;gap:14px"></div>');
    body.appendChild(stage);
    const r = await def.steps[i].run(stage);
    if (!document.body.contains(stage)) return; // kullanıcı çıktı
    if (r === 'redo') { renderStep(); return; }
    i++;
    if (i < def.steps.length) renderStep();
    else { await celebrate(def.reward || 3, def.doneText); def.onDone && def.onDone(); }
  };
  renderStep();
}

/* ---------- önce öğret: soru sormadan önce öğrenme kartları ----------
   cards: [{ pic, q, a, say }] — Fıstık kartı okur, çocuk "Anladım" der; sonra aynı bilgiler sorulur */
async function learnCards(stage, cards, title = 'Önce öğrenelim') {
  const c = coach(stage, `📘 <b>${esc(title)}</b>. Dinle ve resimlere bak.`, title + '. Dinle ve resimlere bak.');
  await c.spoken;
  for (let i = 0; i < cards.length; i++) {
    if (!document.body.contains(stage)) return;
    const k = cards[i];
    const el = h(`<div class="learn"><div class="lstep">${i + 1} / ${cards.length}</div>${k.pic ? `<div class="qimg">${k.pic}</div>` : ''}<div class="lq">${k.q}</div>${k.a ? `<div class="la">${k.a}</div>` : ''}</div>`);
    stage.appendChild(el);
    const sp = (k.say || '').trim();
    if (sp) await Promise.race([say(sp), sleep(Math.min(15000, 2500 + sp.length * 110))]);
    const again = h('<button class="chip" style="margin-top:10px">🔊 Tekrar dinle</button>'); el.appendChild(again);
    again.onclick = () => say(sp);
    await waitGo(stage, i < cards.length - 1 ? 'Anladım ➡️' : 'Şimdi sorulara geçelim ➡️');
    el.remove(); $$('.go', stage).forEach(b => { if (!b.closest('.learn')) b.remove(); });
  }
  c.remove();
}
const aPic = t => withPic(esc(t), t);

/* ekranın altında her zaman görünen ilerleme düğmeleri */
/* YouTube'da dinle: şarkı ve marşların ezgili hâli (arama sayfası her zaman çalışır) */
function ytLink(query, label, id) {
  const search = `https://www.youtube.com/results?search_query=${encodeURIComponent(query)}`;
  const w = h(`<div class="row" style="justify-content:center;align-items:center;gap:10px;margin:10px 0;flex-wrap:wrap">
    <a class="go yt" target="_blank" rel="noopener" href="${id ? 'https://www.youtube.com/watch?v=' + id : search}">▶️ ${esc(label || 'YouTube’da dinle')}</a>
    ${id ? `<a class="chip" target="_blank" rel="noopener" href="${search}">🔎 Başka kayıt</a>` : ''}</div>`);
  $$('a', w).forEach(a => a.onclick = () => TTS.stop());
  return w;
}
function endRow(stage, items) {
  const r = h('<div class="row endrow" style="flex-wrap:wrap;justify-content:center;gap:10px;margin:18px 0 8px"></div>');
  items.forEach(([label, fn, cls]) => {
    const b = h(`<button class="go ${cls || ''}">${label}</button>`);
    b.onclick = () => { SFX.click(); TTS.stop(); fn(); };
    r.appendChild(b);
  });
  stage.appendChild(r); return r;
}
const doneBtn = (stage, text, stars = 1) => endRow(stage, [['Bitirdim ⭐', () => celebrate(stars, text)]]);
const toPath = stage => endRow(stage, [['🛤️ Harf Yolu’na git', () => { Nav.stack.pop(); Nav.go(() => Okuma.path()); }]]);

async function celebrate(stars = 3, text) {
  SFX.win(); confetti(); Store.addStars(stars);
  const m = modal(`<div class="cele">🏆</div><h3>${esc(text || 'Bölümü bitirdin!')}</h3><p style="font-size:26px">${'⭐'.repeat(Math.min(stars, 5))}</p><button class="go">Devam</button>`);
  say((text || 'Bölümü bitirdin!') + ' ' + stars + ' yıldız kazandın!');
  await new Promise(r => m.el.querySelector('.go').onclick = r);
  m.close(); TTS.stop(); Nav.back();
}

/* adım içinde "devam" düğmesi bekle */
function waitGo(stage, label = 'Devam ➡️', cls = '') {
  return new Promise(r => { const b = h(`<button class="go ${cls}">${label}</button>`); b.onclick = () => { SFX.click(); TTS.stop(); b.remove(); r(); }; stage.appendChild(b); });
}

/* ---------- yetişkin kapısı ---------- */
function parentGate(reason) {
  return new Promise(resolve => {
    const a = 6 + rnd(9), b = 7 + rnd(9), ans = a * b;
    const opts = shuffle([ans, ans + 6, ans - 4, ans + 10]);
    const m = modal(`<h3>Yetişkin onayı</h3><p>${esc(reason || 'Bu bölüm öğretmen veya ebeveyn içindir.')}</p>
      <p style="font-size:22px">${a} × ${b} = ?</p><div class="row">${opts.map(o => `<button class="chip" data-v="${o}">${o}</button>`).join('')}</div>
      <p><button class="go soft" data-x>Vazgeç</button></p>`, { dismiss: false });
    $$('[data-v]', m.el).forEach(btn => btn.onclick = () => { const ok = +btn.dataset.v === ans; m.close(); resolve(ok); });
    m.el.querySelector('[data-x]').onclick = () => { m.close(); resolve(false); };
  });
}

/* "birlikte okuduk" — yetişkin onaylı tamamlama */
function togetherBtn(stage, id, onOk) {
  const b = h(`<button class="chip">👩‍👧 Birlikte okuduk (yetişkin)</button>`);
  b.onclick = async () => {
    if (await parentGate('Çocuğunuzla bu metni birlikte okuduysanız onaylayın.')) {
      Store.d.adult[id] = Date.now(); Store.save(); SFX.ok(); say('Birlikte okuduğunuz kaydedildi.'); onOk && onOk();
    }
  };
  stage.appendChild(b); return b;
}
