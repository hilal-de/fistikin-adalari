/* Çalgı Atölyesi — çalgıları dokunarak çal: davula vur, flüte üfle, gitarı tıngırdat, piyanoya bas.
   Bütün sesler Web Audio ile cihazda üretilir; ses dosyası gerekmez. */
'use strict';
const Synth = {
  ac() { return SFX.ac(); },
  out() {
    const ac = this.ac(); if (!ac) return null;
    if (!this.bus || this.bus.context !== ac) { this.bus = ac.createGain(); this.bus.gain.value = .9; this.bus.connect(ac.destination); }
    return this.bus;
  },
  noise(ac, dur) {
    const n = Math.max(1, Math.floor(ac.sampleRate * dur)), buf = ac.createBuffer(1, n, ac.sampleRate), d = buf.getChannelData(0);
    for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1;
    const s = ac.createBufferSource(); s.buffer = buf; return s;
  },
  env(ac, peak, a, dcy, t) { const g = ac.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(peak, t + a); g.gain.exponentialRampToValueAtTime(0.0001, t + a + dcy); return g; },
  /* vurmalılar */
  davul(strong = 1) {
    const ac = this.ac(), o = this.out(); if (!ac) return; const t = ac.currentTime;
    const os = ac.createOscillator(); os.type = 'sine'; os.frequency.setValueAtTime(150, t); os.frequency.exponentialRampToValueAtTime(48, t + .35);
    const g = this.env(ac, .9 * strong, .005, .5, t); os.connect(g); g.connect(o); os.start(t); os.stop(t + .6);
    const nz = this.noise(ac, .08), f = ac.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 900; const ng = this.env(ac, .35 * strong, .002, .07, t);
    nz.connect(f); f.connect(ng); ng.connect(o); nz.start(t);
  },
  darbuka(edge) {
    const ac = this.ac(), o = this.out(); if (!ac) return; const t = ac.currentTime;
    if (!edge) { /* düm */
      const os = ac.createOscillator(); os.frequency.setValueAtTime(220, t); os.frequency.exponentialRampToValueAtTime(90, t + .25);
      const g = this.env(ac, .8, .004, .35, t); os.connect(g); g.connect(o); os.start(t); os.stop(t + .45);
    } else { /* tek */
      const nz = this.noise(ac, .06), f = ac.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 3200; f.Q.value = 1.5;
      const g = this.env(ac, .7, .001, .06, t); nz.connect(f); f.connect(g); g.connect(o); nz.start(t);
      const os = ac.createOscillator(); os.frequency.value = 700; const g2 = this.env(ac, .25, .001, .05, t); os.connect(g2); g2.connect(o); os.start(t); os.stop(t + .1);
    }
  },
  zil() {
    const ac = this.ac(), o = this.out(); if (!ac) return; const t = ac.currentTime;
    [1, 2.76, 5.4, 8.93].forEach((m, i) => { const os = ac.createOscillator(); os.type = 'sine'; os.frequency.value = 880 * m; const g = this.env(ac, .18 / (i + 1), .002, 1.6 - i * .3, t); os.connect(g); g.connect(o); os.start(t); os.stop(t + 1.8); });
  },
  def() {
    const ac = this.ac(), o = this.out(); if (!ac) return; const t = ac.currentTime;
    const os = ac.createOscillator(); os.frequency.setValueAtTime(180, t); os.frequency.exponentialRampToValueAtTime(110, t + .15); const g = this.env(ac, .5, .003, .2, t); os.connect(g); g.connect(o); os.start(t); os.stop(t + .3);
    for (let k = 0; k < 3; k++) { const nz = this.noise(ac, .12), f = ac.createBiquadFilter(); f.type = 'highpass'; f.frequency.value = 6000; const gg = this.env(ac, .22, .002, .12, t + k * .03); nz.connect(f); f.connect(gg); gg.connect(o); nz.start(t + k * .03); }
  },
  marakas() {
    const ac = this.ac(), o = this.out(); if (!ac) return; const t = ac.currentTime;
    [0, .07].forEach(dt => { const nz = this.noise(ac, .1), f = ac.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 5000; f.Q.value = .8; const g = this.env(ac, .5, .008, .08, t + dt); nz.connect(f); f.connect(g); g.connect(o); nz.start(t + dt); });
  },
  /* telliler: Karplus-Strong tel sesi */
  pluck(freq, vol = .5) {
    const ac = this.ac(), o = this.out(); if (!ac) return; const t = ac.currentTime;
    const sr = ac.sampleRate, dur = 1.6, n = Math.floor(sr * dur), buf = ac.createBuffer(1, n, sr), d = buf.getChannelData(0);
    const p = Math.max(2, Math.round(sr / freq)); const ring = new Float32Array(p); for (let i = 0; i < p; i++) ring[i] = Math.random() * 2 - 1;
    let idx = 0; for (let i = 0; i < n; i++) { const nx = (idx + 1) % p; const v = (ring[idx] + ring[nx]) * .5 * .996; d[i] = ring[idx]; ring[idx] = v; idx = nx; }
    const s = ac.createBufferSource(); s.buffer = buf; const g = ac.createGain(); g.gain.value = vol; s.connect(g); g.connect(o); s.start(t);
  },
  /* sürekli sesler (üflemeliler, keman): basılı tutunca çalar, bırakınca susar */
  hold(kind, freq) {
    const ac = this.ac(), o = this.out(); if (!ac) return () => {}; const t = ac.currentTime;
    const g = ac.createGain(); g.gain.setValueAtTime(0.0001, t); g.connect(o);
    const nodes = [];
    const osc = (type, f, v) => { const x = ac.createOscillator(); x.type = type; x.frequency.value = f; const gg = ac.createGain(); gg.gain.value = v; x.connect(gg); gg.connect(g); x.start(t); nodes.push(x); return x; };
    const vib = (target, rate, depth) => { const l = ac.createOscillator(); l.frequency.value = rate; const lg = ac.createGain(); lg.gain.value = depth; l.connect(lg); lg.connect(target.frequency); l.start(t); nodes.push(l); };
    let peak = .4;
    if (kind === 'flut') { const m = osc('sine', freq, .8); osc('sine', freq * 2, .12); vib(m, 5, 3);
      const nz = this.noise(ac, 4), f = ac.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = freq * 2; f.Q.value = 2; const ng = ac.createGain(); ng.gain.value = .12; nz.loop = true; nz.connect(f); f.connect(ng); ng.connect(g); nz.start(t); nodes.push(nz); peak = .35; }
    else if (kind === 'trompet') { const lp = ac.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.setValueAtTime(600, t); lp.frequency.linearRampToValueAtTime(2600, t + .12); g.disconnect(); g.connect(lp); lp.connect(o);
      osc('sawtooth', freq, .5); osc('square', freq, .15); peak = .3; }
    else if (kind === 'keman') { const lp = ac.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 3000; g.disconnect(); g.connect(lp); lp.connect(o);
      const m = osc('sawtooth', freq, .5); vib(m, 5.5, 4); peak = .25; }
    g.gain.exponentialRampToValueAtTime(peak, t + (kind === 'keman' ? .15 : .06));
    return () => { const e = ac.currentTime; try { g.gain.cancelScheduledValues(e); g.gain.setValueAtTime(Math.max(g.gain.value, .0002), e); g.gain.exponentialRampToValueAtTime(0.0001, e + .12); } catch (x) { } nodes.forEach(n => { try { n.stop(e + .15); } catch (x) { } }); };
  },
  piyano(freq) {
    const ac = this.ac(), o = this.out(); if (!ac) return; const t = ac.currentTime;
    [[1, .5], [2, .18], [3, .08], [4, .04]].forEach(([m, v]) => { const os = ac.createOscillator(); os.type = 'triangle'; os.frequency.value = freq * m; const g = this.env(ac, v, .004, 1.4 / m, t); os.connect(g); g.connect(o); os.start(t); os.stop(t + 1.6); });
  }
};

/* do re mi … (4. oktav) */
const DO_RE = [['do', 261.63], ['re', 293.66], ['mi', 329.63], ['fa', 349.23], ['sol', 392.0], ['la', 440.0], ['si', 493.88], ['do', 523.25]];

/* çalgılar: [emoji, ad, tür, nasıl çalınır (söz), çizim] */
const ATOLYE = [
  { e: '🥁', n: 'Davul', t: 'vurmalı', say: 'Davula vurarak ses çıkarırız. Haydi, davula vur!', kind: 'hit', play: () => Synth.davul() },
  { e: '🪘', n: 'Darbuka', t: 'vurmalı', say: 'Darbukanın ortasına vurunca düm, kenarına vurunca tek sesi çıkar. Haydi, sen de vur!', kind: 'darbuka' },
  { e: '🔔', n: 'Zil', t: 'vurmalı', say: 'Zile vurunca uzun ve ince bir ses çıkar. Haydi, zile vur!', kind: 'hit', play: () => Synth.zil() },
  { e: '🪇', n: 'Marakas', t: 'vurmalı', say: 'Marakası sallayarak çalarız. İçindeki taneler şıkır şıkır ses çıkarır. Haydi, salla!', kind: 'hit', play: () => Synth.marakas(), tip: 'Dokun ve salla!' },
  { e: '🪈', n: 'Flüt', t: 'üflemeli', say: 'Flüte üfleyerek ses çıkarırız. Bir deliğe parmağını bas ve basılı tut, flüt çalsın!', kind: 'blow', sound: 'flut' },
  { e: '🎺', n: 'Trompet', t: 'üflemeli', say: 'Trompete güçlü üfleriz. Bir düğmeye bas ve basılı tut!', kind: 'blow', sound: 'trompet', low: true },
  { e: '🎸', n: 'Gitar', t: 'telli', say: 'Gitarın tellerine dokunarak çalarız. Parmağını tellerin üstünden kaydır!', kind: 'strum' },
  { e: '🎻', n: 'Keman', t: 'telli', say: 'Kemanı yayla çalarız. Bir tele bas ve basılı tut, yay gidip gelsin!', kind: 'blow', sound: 'keman', low: true },
  { e: '🎹', n: 'Piyano', t: 'tuşlu', say: 'Piyanonun tuşlarına basarak çalarız. Haydi, tuşlara bas!', kind: 'keys' }
];
const ATOLYE_RENK = ['#ff5d6c', '#ff9f43', '#ffd84d', '#7bd389', '#4cc3ff', '#6c8cff', '#b07cff', '#ff7ab6'];

Object.assign(Muzik, {
  workshop() {
    const b = screen('Çalgı Atölyesi');
    coach(b, 'Bir çalgı seç ve çal! <b>Vur</b>, <b>üfle</b>, <b>tıngırdat</b>.', 'Bir çalgı seç ve çal. Vur, üfle, tıngırdat.');
    const groups = [['vurmalı', '🥁 Vurmalı çalgılar: vurarak çalarız'], ['üflemeli', '🪈 Üflemeli çalgılar: üfleyerek çalarız'], ['telli', '🎸 Telli çalgılar: tellere dokunarak çalarız'], ['tuşlu', '🎹 Tuşlu çalgılar: tuşlara basarak çalarız']];
    groups.forEach(([k, title]) => {
      b.appendChild(h(`<h3 class="wsh">${title}</h3>`));
      const g = h('<div class="grid"></div>'); b.appendChild(g);
      ATOLYE.forEach((I, i) => { if (I.t !== k) return;
        const t = h(`<button class="tile"><span class="badge">${Store.isDone('mz:ws' + i) ? '⭐' : ''}</span><div class="ti">${I.e}</div><div class="tn">${I.n}</div><div class="ts">${I.t}</div></button>`);
        t.onclick = () => { SFX.ac(); Nav.go(() => this.instrument(i)); }; g.appendChild(t); });
    });
  },
  instrument(i) {
    const I = ATOLYE[i];
    const b = screen(I.n, { cls: 'stage' });
    coach(b, esc(I.say), I.say);
    const area = h('<div class="ws"></div>'); b.appendChild(area);
    let count = 0;
    const hit = el => { count++; el.classList.remove('bump'); void el.offsetWidth; el.classList.add('bump'); if (count === 12) { Store.markDone('mz:ws' + i); say('Harika çalıyorsun!'); } };
    const press = (el, on, off) => {
      el.addEventListener('pointerdown', e => { e.preventDefault(); try { el.setPointerCapture(e.pointerId); } catch (x) { } on(e); });
      if (off) ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(ev => el.addEventListener(ev, off));
    };
    if (I.kind === 'hit') {
      const d = h(`<button class="ws-big">${I.e}<small>${I.tip || 'Dokun ve vur!'}</small></button>`); area.appendChild(d);
      press(d, () => { TTS.stop(); I.play(); hit(d); });
    } else if (I.kind === 'darbuka') {
      const d = h(`<div class="ws-drum"><button class="ws-edge" data-e="1">tek</button><button class="ws-mid">🪘<small>düm</small></button></div>`); area.appendChild(d);
      press(d.querySelector('.ws-mid'), e => { e.stopPropagation(); TTS.stop(); Synth.darbuka(false); hit(d); });
      press(d.querySelector('.ws-edge'), () => { TTS.stop(); Synth.darbuka(true); hit(d); });
      area.appendChild(h('<p class="note" style="text-align:center">Ortası: <b>düm</b> · Kenarı: <b>tek</b>. Düm – tek – tek, düm – tek!</p>'));
    } else if (I.kind === 'blow' || I.kind === 'keys') {
      area.appendChild(h(`<div class="ws-pic">${I.e}</div>`));
      const keys = h(`<div class="ws-keys ${I.kind === 'keys' ? 'piano' : ''}"></div>`); area.appendChild(keys);
      DO_RE.forEach(([n, f], k) => {
        const freq = I.low ? f / 2 : (I.sound === 'flut' ? f * 2 : f);
        const key = h(`<button style="--c:${ATOLYE_RENK[k]}"><span>${n}</span></button>`); keys.appendChild(key);
        if (I.kind === 'keys') press(key, () => { TTS.stop(); Synth.piyano(f); key.classList.add('on'); hit(key); }, () => key.classList.remove('on'));
        else { let stop = null; const end = () => { if (stop) { stop(); stop = null; } key.classList.remove('on'); area.classList.remove('blowing'); };
          press(key, () => { TTS.stop(); end(); stop = Synth.hold(I.sound, freq); key.classList.add('on'); area.classList.add('blowing'); hit(key); }, end); }
      });
      if (I.kind === 'blow') area.appendChild(h(`<p class="note" style="text-align:center">${I.sound === 'keman' ? 'Basılı tuttukça yay gidip gelir, bırakınca susar.' : 'Basılı tuttukça üflersin, bırakınca susar. 💨'}</p>`));
    } else if (I.kind === 'strum') {
      area.appendChild(h(`<div class="ws-pic">${I.e}</div>`));
      const strings = [[82.41, 'mi'], [110, 'la'], [146.83, 're'], [196, 'sol'], [246.94, 'si'], [329.63, 'mi']];
      const box = h('<div class="ws-strings"></div>'); area.appendChild(box);
      const els = strings.map(([f, n], k) => { const s = h(`<div class="str" style="--w:${6 - k}px"><span>${n}</span></div>`); box.appendChild(s); s._f = f; return s; });
      let last = null, down = false;
      const play = s => { if (!s || s === last) return; last = s; TTS.stop(); Synth.pluck(s._f, .55); s.classList.remove('on'); void s.offsetWidth; s.classList.add('on'); hit(box); };
      const at = e => { const el = document.elementFromPoint(e.clientX, e.clientY); return el && el.closest && el.closest('.str'); };
      box.addEventListener('pointerdown', e => { e.preventDefault(); down = true; last = null; try { box.setPointerCapture(e.pointerId); } catch (x) { } play(at(e)); });
      box.addEventListener('pointermove', e => { if (down) play(at(e)); });
      ['pointerup', 'pointercancel'].forEach(ev => box.addEventListener(ev, () => { down = false; last = null; }));
      area.appendChild(h('<p class="note" style="text-align:center">Tek tele dokun ya da parmağını tellerin üstünden kaydır.</p>'));
    }
    endRow(b, [['⬅️ Başka çalgı', () => Nav.back(), 'soft'], ['Bitirdim ⭐', () => { Store.markDone('mz:ws' + i); Store.markDone('mz:workshop'); celebrate(2, I.n + ' çaldın!'); }]]);
  }
});
Muzik.sections.splice(7, 0, ['🎼', 'Çalgı Atölyesi', 'vur, üfle, tıngırdat', 'workshop']);
