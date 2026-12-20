/* Matematik adası — MEB 1. sınıf Matematik 1-2 (TYMM) temaları */
'use strict';
const OBJS = ['🍎', '🍐', '🍊', '🍓', '⚽', '🎈', '🐟', '🐤', '🌸', '⭐', '🚗', '🧸', '🍪', '🐞', '✏️', '🥕'];
const OBJ_NAME = { '🍎': 'elma', '🍐': 'armut', '🍊': 'portakal', '🍓': 'çilek', '⚽': 'top', '🎈': 'balon', '🐟': 'balık', '🐤': 'civciv', '🌸': 'çiçek', '⭐': 'yıldız', '🚗': 'araba', '🧸': 'ayıcık', '🍪': 'kurabiye', '🐞': 'uğur böceği', '✏️': 'kalem', '🥕': 'havuç' };
const nOpts = (n, max = 20, k = 4) => { const s = new Set([n]); let g = 0; while (s.size < k && g++ < 50) { const d = n + pick([-3, -2, -1, 1, 2, 3, 10, -10]); if (d >= 0 && d <= max) s.add(d); } return shuffle([...s]).map(x => ({ html: String(x), v: x, speak: numWord(x) })); };
const ORD = ['birinci', 'ikinci', 'üçüncü', 'dördüncü', 'beşinci', 'altıncı', 'yedinci', 'sekizinci', 'dokuzuncu', 'onuncu'];

const Mat = {
  sections: [
    ['👆', 'Birebir Sayma', 'Dokun, birlikte sayalım', 'count'],
    ['🔢', 'Rakamlar', '0’dan 9’a', 'digits'],
    ['💯', 'Ritmik Sayma', 'Birer, ikişer, beşer, onar', 'rhythm'],
    ['🧮', 'Onluk ve Birlik', 'Sayıları çözümle', 'tens'],
    ['⚖️', 'Karşılaştırma', 'Çok mu, az mı?', 'compare'],
    ['🥇', 'Sıra Sayıları', 'Birinci, ikinci…', 'ordinal'],
    ['🔁', 'Örüntüler', 'Sıradaki ne?', 'pattern'],
    ['➕', 'Toplama', 'Ekle ve say', 'add'],
    ['➖', 'Çıkarma', 'Çıkar ve say', 'sub'],
    ['🤔', 'Tahmin Et', 'Yaklaşık kaç tane?', 'estimate'],
    ['📏', 'Uzunluk ve Kütle', 'Uzun-kısa, ağır-hafif', 'measure'],
    ['💰', 'Paralarımız', 'Lira ve kuruş', 'money'],
    ['🔺', 'Geometrik Şekiller', 'Kare, üçgen, daire…', 'shapes'],
    ['🧭', 'Uzamsal İlişkiler', 'Altında, üstünde, yanında', 'spatial'],
    ['📊', 'Veri ve Grafik', 'Say, karşılaştır, karar ver', 'data']
  ],
  home() {
    const b = screen('Matematik Adası');
    coach(b, 'Sayılarla oynamaya hazır mısın? Bir bölüm seç!', 'Sayılarla oynamaya hazır mısın? Bir bölüm seç.');
    const g = h('<div class="grid" style="margin-top:14px"></div>'); b.appendChild(g);
    this.sections.forEach(([i, n, s, k]) => {
      const t = h(`<button class="tile"><span class="badge">${Store.isDone('mat:' + k) ? '⭐' : ''}</span><div class="ti">${i}</div><div class="tn">${n}</div><div class="ts">${s}</div></button>`);
      t.onclick = () => { SFX.click(); Nav.go(() => this[k]()); }; g.appendChild(t);
    });
  },
  finish(k, r, txt) { Store.markDone('mat:' + k); return celebrate(r && r.rate > .7 ? 3 : 2, txt || 'Harika çalıştın!'); },

  /* ---------- birebir sayma ---------- */
  count() {
    const b = screen('Birebir Sayma');
    coach(b, 'Her nesneye bir kez dokun. Ben de seninle birlikte sayacağım!', 'Her nesneye bir kez dokun. Ben de seninle birlikte sayacağım.');
    const g = h('<div class="grid" style="margin-top:14px"></div>'); b.appendChild(g);
    [['1-5', 1, 5], ['1-10', 3, 10], ['10-20', 10, 20]].forEach(([n, a, z]) => {
      const t = h(`<button class="tile"><div class="ti">👆</div><div class="tn">${n} arası</div></button>`);
      t.onclick = () => Nav.go(() => this.countRun(a, z)); g.appendChild(t);
    });
  },
  async countRun(a, z) {
    const b = screen('Birlikte sayalım', { cls: 'stage' });
    const rounds = 4; let indep = 0;
    for (let r = 0; r < rounds; r++) {
      if (!document.body.contains(b)) return;
      const n = a + rnd(z - a + 1), o = pick(OBJS);
      const area = h('<div style="width:100%;display:flex;flex-direction:column;align-items:center;gap:12px"></div>'); b.appendChild(area);
      const c = coach(area, `${OBJ_NAME[o]}lara tek tek dokun, birlikte sayalım.`, `${OBJ_NAME[o]}lara tek tek dokun. Birlikte sayalım.`);
      const f = h('<div class="field"></div>'); area.appendChild(f);
      let cnt = 0;
      const els = Array.from({ length: n }, () => { const e = h(`<button class="obj">${o}</button>`); f.appendChild(e); return e; });
      /* ilk turda hatasız öğretim: sıradaki nesneyi el ile göster */
      const guide = () => { if (r > 0) return; const nx = els.find(e => !e.classList.contains('c')); els.forEach(e => { const hd = e.querySelector('.hand'); if (hd) hd.remove(); }); if (nx) nx.appendChild(h('<span class="hand" style="position:absolute;right:-6px;bottom:-14px;font-size:32px">👆</span>')); };
      await c.spoken; guide();
      await new Promise(res => els.forEach(e => e.onclick = () => {
        if (e.classList.contains('c')) { SFX.no(); say('Bunu saydık. Sayılmamış olana dokun.'); return; }
        cnt++; e.classList.add('c'); e.appendChild(h(`<span class="n">${cnt}</span>`)); SFX.pop(); say(numWord(cnt), { rate: 1.1 }); guide();
        if (cnt === n) setTimeout(res, 700);
      }));
      await say(`Son söylediğimiz sayı ${numWord(n)}. Demek ki ${numWord(n)} tane ${OBJ_NAME[o]} var.`);
      c.remove();
      const res = await ask(area, { text: `Kaç tane ${OBJ_NAME[o]} var?`, speak: `Kaç tane ${OBJ_NAME[o]} var?`, options: nOpts(n, z + 3, 3), answer: n, skill: 'sayma', cls: 'txt' });
      if (res.ind) indep++;
      area.remove();
    }
    await this.finish('count', { rate: indep / rounds }, 'Saymayı çok iyi yaptın!');
  },

  /* ---------- rakamlar ---------- */
  digits() {
    const b = screen('Rakamlar', { cls: 'stage' });
    coach(b, 'Rakama dokun: adını duy, kaç tane olduğunu gör.', 'Rakama dokun. Adını duy, kaç tane olduğunu gör.');
    const g = h('<div class="lettergrid" style="width:100%;max-width:760px"></div>'); b.appendChild(g);
    const show = h('<div class="card"></div>'); b.appendChild(show);
    for (let d = 0; d <= 9; d++) {
      const t = h(`<button class="lt">${d}</button>`);
      t.onclick = () => { show.innerHTML = `<div class="big-letter cons">${d}</div><div style="font-size:40px">${d ? '🍎'.repeat(d) : '∅ hiç yok'}</div>`; say(`${numWord(d)}. ${d ? numWord(d) + ' tane elma' : 'Sıfır, hiç yok demek'}.`); };
      g.appendChild(t);
    }
    const row = h('<div class="row"><button class="go">✍️ Rakam yaz</button><button class="go alt">🎯 Oyun</button></div>'); b.appendChild(row);
    row.children[0].onclick = () => Nav.go(async () => { const s = screen('Rakam yaz', { cls: 'stage' }); for (const d of shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9, 0]).slice(0, 4)) { await trace(s, String(d), { text: `<b>${d}</b> rakamını yaz.`, speak: `${numWord(d)} rakamını yaz.` }); } await this.finish('digits', null, 'Rakamları yazdın!'); });
    row.children[1].onclick = () => Nav.go(async () => {
      const s = screen('Rakam oyunu', { cls: 'stage' });
      const items = shuffle([0, 1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 6).map((d, i) => () => i % 2 ?
        { text: `<div style="font-size:44px">${d ? pick(OBJS).repeat(d) : '—'}</div>Kaç tane var? Rakamı seç.`, speak: 'Kaç tane var? Doğru rakamı seç.', options: nOpts(d, 9), answer: d, skill: 'rakam', cls: 'txt' } :
        { text: '🔊 Dinle ve rakama dokun.', speak: numWord(d), options: nOpts(d, 9), answer: d, skill: 'rakam', cls: 'txt' });
      const r = await runQuiz(s, items); await this.finish('digits', r, 'Rakam oyununu bitirdin!');
    });
  },

  /* ---------- ritmik sayma ve yüzlük tablo ---------- */
  rhythm() {
    const b = screen('Ritmik Sayma');
    coach(b, 'Önce beni izle, sonra sen devam et. 100’e kadar sayıyoruz!', 'Önce beni izle, sonra sen devam et. Yüze kadar sayıyoruz.');
    const g = h('<div class="grid" style="margin-top:14px"></div>'); b.appendChild(g);
    [['Birer', 1, 1, 100], ['İkişer', 2, 2, 100], ['Beşer', 5, 5, 100], ['Onar', 10, 10, 100], ['Geriye birer', -1, 20, 1], ['Geriye ikişer', -2, 20, 2], ['100’den sonra', 1, 100, 120]].forEach(([n, st, a, z]) => {
      const t = h(`<button class="tile"><div class="ti">${st > 0 ? '⏩' : '⏪'}</div><div class="tn">${n} sayma</div><div class="ts">${a} → ${z}</div></button>`);
      t.onclick = () => Nav.go(() => this.rhythmRun(n, st, a, z)); g.appendChild(t);
    });
  },
  async rhythmRun(name, step, a, z) {
    const b = screen(name + ' sayma', { cls: 'stage' });
    const base = z > 100 || a > 100 ? 100 : 0;
    const c = coach(b, 'İzle ve dinle.', `${name} sayıyoruz. İzle ve dinle.`);
    const grid = h('<div class="hundred"></div>'); b.appendChild(grid);
    const cells = {};
    for (let i = 1; i <= 100; i++) { const n = base + i; const e = h(`<b>${n}</b>`); e.onclick = () => say(numWord(n)); cells[n] = e; grid.appendChild(e); }
    await c.spoken;
    const seq = []; for (let n = a; step > 0 ? n <= z : n >= z; n += step) seq.push(n);
    const demo = seq.slice(0, Math.min(seq.length, step === 1 && a === 1 ? 100 : 30));
    const tb = h('<div class="row"><button class="chip">⏩ Hızlı geç</button></div>'); b.appendChild(tb);
    let fast = false; tb.firstChild.onclick = () => { fast = true; TTS.stop(); };
    for (const n of demo) {
      if (!document.body.contains(b)) return;
      if (cells[n]) cells[n].classList.add('on');
      if (!fast) await say(numWord(n), { rate: 1.3 }); else await sleep(15);
    }
    tb.remove();
    Object.values(cells).forEach(x => x.classList.remove('on'));
    /* sıra sende: devamını tabloda bul */
    c.set('Şimdi sıra sende! Sıradaki sayıyı tabloda bul ve dokun.', 'Şimdi sıra sende. Sıradaki sayıyı tabloda bul ve dokun.');
    await say('Şimdi sıra sende. Sıradaki sayıyı tabloda bul ve dokun.');
    const startI = Math.max(0, rnd(Math.max(1, seq.length - 6)));
    const shown = seq.slice(startI, startI + 2), ask5 = seq.slice(startI + 2, startI + 7);
    shown.forEach(n => cells[n] && cells[n].classList.add('hl'));
    await TTS.seq(shown.map(n => numWord(n)));
    let indep = 0;
    for (const target of ask5) {
      if (!document.body.contains(b)) return;
      let tries = 0;
      await new Promise(res => {
        Object.entries(cells).forEach(([n, e]) => e.onclick = async () => {
          if (+n === target) { SFX.ok(); e.classList.remove('q', 'glow'); e.classList.add('hl'); say(numWord(target)); if (!tries) indep++; Object.values(cells).forEach(x => x.onclick = null); setTimeout(res, 500); }
          else { tries++; SFX.no(); cells[target].classList.add('q', 'glow'); say(tries === 1 ? `${numWord(+n)} değil. ${step > 0 ? step + ' ileri' : (-step) + ' geri'} say. Parlayan kutuya dokun.` : 'Parlayan kutuya dokun.'); }
        });
      });
    }
    await this.finish('rhythm', { rate: indep / ask5.length }, name + ' saymayı öğrendin!');
  },

  /* ---------- onluk birlik ---------- */
  async tens() {
    const b = screen('Onluk ve Birlik', { cls: 'stage' });
    const c = coach(b, '10 tane birlik bir araya gelince 1 onluk olur.', 'On tane birlik bir araya gelince bir onluk olur. İzle.');
    const demo = h('<div class="card" style="font-size:20px"></div>'); b.appendChild(demo);
    demo.innerHTML = `<div>${'<span class="unit"></span> '.repeat(10)}</div><div style="font-size:40px">⬇️</div><div class="tenblock">${'<i></i>'.repeat(10)}</div><p><b>10 birlik = 1 onluk</b></p>`;
    await c.spoken; await waitGo(b);
    demo.remove(); c.remove();
    const view = n => `<div style="display:flex;gap:10px;justify-content:center;align-items:flex-end;flex-wrap:wrap">${Array.from({ length: Math.floor(n / 10) }, () => '<div class="tenblock">' + '<i></i>'.repeat(10) + '</div>').join('')}<div style="display:flex;flex-wrap:wrap;width:60px;gap:3px">${'<span class="unit"></span>'.repeat(n % 10)}</div></div>`;
    const items = Array.from({ length: 6 }, (_, i) => () => {
      const n = 11 + rnd(i < 3 ? 19 : 89);
      if (i % 2 === 0) return { text: `${view(n)}<p>Kaç onluk, kaç birlik? Hangi sayı?</p>`, speak: 'Onlukları ve birlikleri say. Hangi sayı?', options: nOpts(n, 99), answer: n, skill: 'onluk', cls: 'txt', hint: `Önce mavi onlukları say, onar onar: ${Array.from({ length: Math.floor(n / 10) }, (_, k) => numWord((k + 1) * 10)).join(', ')}.` };
      const t = Math.floor(n / 10), u = n % 10;
      return { text: `<div class="big-letter cons" style="font-size:90px">${n}</div>Bu sayıda kaç onluk var?`, speak: `${numWord(n)}. Bu sayıda kaç onluk var?`, options: uniq([t, u, t + 1, Math.max(0, t - 1)]).slice(0, 4).map(x => ({ html: x + ' onluk', v: x, speak: numWord(x) + ' onluk' })), answer: t, skill: 'onluk2', cls: 'long', hint: 'Soldaki rakam onlukları gösterir.' };
    });
    const r = await runQuiz(b, items); await this.finish('tens', r, 'Sayıları çözümledin!');
  },

  /* ---------- karşılaştırma ---------- */
  async compare() {
    const b = screen('Karşılaştırma', { cls: 'stage' });
    const items = Array.from({ length: 6 }, (_, i) => () => {
      if (i < 3) {
        let x = 1 + rnd(9), y = 1 + rnd(9); if (x === y) y = x + 1; const o1 = pick(OBJS), o2 = pick(OBJS);
        const more = i !== 1; const ans = (x > y) === more ? 'a' : 'b';
        return { text: `Hangi grupta daha ${more ? 'çok' : 'az'} var?`, speak: `Hangi grupta daha ${more ? 'çok' : 'az'} var?`, options: [{ html: `<div style="font-size:30px;line-height:1.2">${o1.repeat(x)}</div>`, v: 'a', speak: numWord(x) + ' tane' }, { html: `<div style="font-size:30px;line-height:1.2">${o2.repeat(y)}</div>`, v: 'b', speak: numWord(y) + ' tane' }], answer: ans, skill: 'karsilas', fixed: true, cls: 'long', hint: 'İki grubu da tek tek say.' };
      }
      let x = rnd(100), y = rnd(100); if (x === y) y = (x + 7) % 100; const big = i !== 4;
      return { text: `Hangisi daha ${big ? 'büyük' : 'küçük'}?`, speak: `${qMi(numWord(x))}, ${qMi(numWord(y))}? Hangisi daha ${big ? 'büyük' : 'küçük'}?`, options: [x, y].map(n => ({ html: String(n), v: n, speak: numWord(n) })), answer: big ? Math.max(x, y) : Math.min(x, y), skill: 'karsilas2', fixed: true, cls: 'txt', hint: 'Önce onlukları karşılaştır.' };
    });
    const r = await runQuiz(b, items); await this.finish('compare', r);
  },

  /* ---------- sıra sayıları ---------- */
  async ordinal() {
    const b = screen('Sıra Sayıları', { cls: 'stage' });
    const ani = shuffle(['🐢', '🐇', '🐌', '🐕', '🐈', '🦆', '🐿️', '🦔']).slice(0, 6);
    const nm = { '🐢': 'kaplumbağa', '🐇': 'tavşan', '🐌': 'salyangoz', '🐕': 'köpek', '🐈': 'kedi', '🦆': 'ördek', '🐿️': 'sincap', '🦔': 'kirpi' };
    const c = coach(b, 'Hayvanlar yarışıyor! Bitiş çizgisine en yakın olan birinci.', 'Hayvanlar yarışıyor. Bitiş çizgisine en yakın olan birinci.');
    const line = h(`<div class="card" style="font-size:46px;display:flex;gap:8px;justify-content:flex-end;flex-direction:row-reverse;align-items:center"><span style="font-size:50px">🏁</span>${ani.map((a, i) => `<span class="tok" title="${ORD[i]}">${a}</span>`).join('')}</div>`);
    b.appendChild(line);
    await c.spoken;
    const toks = $$('.tok', line);
    for (let i = 0; i < toks.length; i++) { toks[i].classList.add('on'); await say(`${ORD[i]} ${nm[ani[i]]}`); toks[i].classList.remove('on'); }
    c.remove();
    const items = shuffle([0, 1, 2, 3, 4, 5]).slice(0, 4).map(k => () => ({ text: `Yarışta <b>${ORD[k]}</b> olan hangisi?`, speak: `Yarışta ${ORD[k]} olan hangisi?`, options: ani.map(a => ({ html: a, v: a, speak: nm[a] })), answer: ani[k], skill: 'sira', fixed: true, cols: 3, hint: 'Bayraktan başlayarak say: birinci, ikinci, üçüncü.' }));
    const r = await runQuiz(b, items); await this.finish('ordinal', r);
  },

  /* ---------- örüntüler ---------- */
  async pattern() {
    const b = screen('Örüntüler', { cls: 'stage' });
    const items = Array.from({ length: 6 }, (_, i) => () => {
      if (i < 3) {
        const [x, y, z] = shuffle(['🔴', '🔵', '🟡', '🟢', '⭐', '🔺']);
        const unit = [[x, y], [x, x, y], [x, y, z]][i];
        const seq = Array.from({ length: unit.length * 2 + 1 }, (_, k) => unit[k % unit.length]);
        const ans = unit[seq.length % unit.length];
        return { text: `<div style="font-size:42px">${seq.join(' ')} ❓</div>Sıradaki hangisi?`, speak: 'Örüntüye bak. Sıradaki hangisi?', options: uniq([x, y, z]).map(e => ({ html: e, v: e })), answer: ans, skill: 'oruntu', fixed: true, hint: 'Tekrar eden parçayı bul. Sesli söyle: ' + unit.join(' ') };
      }
      const st = [2, 5, 10][i - 3], a = st * rnd(4);
      const seq = [a, a + st, a + 2 * st, a + 3 * st];
      return { text: `<div style="font-size:42px">${seq.join(', ')}, ❓</div>Sıradaki sayı hangisi?`, speak: `${seq.map(numWord).join(', ')}. Sıradaki sayı hangisi?`, options: nOpts(a + 4 * st, 100), answer: a + 4 * st, skill: 'oruntu2', cls: 'txt', hint: `Sayılar ${DIST[st] || numWord(st)} ${DIST[st] || numWord(st)} artıyor.` };
    });
    const r = await runQuiz(b, items); await this.finish('pattern', r);
  },

  /* ---------- toplama ---------- */
  async add() {
    const b = screen('Toplama', { cls: 'stage' });
    const c = coach(b, 'Toplama: iki grubu birleştirip hepsini sayarız.', 'Toplama, iki grubu birleştirip hepsini saymaktır. İzle.');
    const a0 = 3, b0 = 2, o = '🍎';
    const d = h(`<div class="card"><div style="font-size:46px">${o.repeat(a0)} <span style="color:var(--pri)">+</span> ${o.repeat(b0)}</div><div style="font-size:40px">3 + 2 = 5</div></div>`); b.appendChild(d);
    await c.spoken; await say('Üç elma, iki elma daha. Hepsini sayalım: bir, iki, üç, dört, beş. Üç artı iki eşittir beş.');
    await waitGo(b); d.remove(); c.remove();
    const items = Array.from({ length: 8 }, (_, i) => () => {
      const x = 1 + rnd(i < 4 ? 5 : 9), y = (i % 4 === 3) ? 0 : 1 + rnd(i < 4 ? 4 : 9), o = pick(OBJS);
      return { text: `<div style="font-size:34px;line-height:1.2">${o.repeat(x)} <b style="color:var(--pri)">+</b> ${y ? o.repeat(y) : '∅'}</div><div style="font-size:40px">${x} + ${y} = ?</div>`, speak: `${numWord(x)} artı ${numWord(y)} kaç eder?`, options: nOpts(x + y, 20), answer: x + y, skill: 'toplama', cls: 'txt', hint: y === 0 ? 'Sıfır eklersek sayı değişmez.' : `Büyük sayıyı aklında tut: ${numWord(Math.max(x, y))}. Sonra üstüne say.` };
    });
    const r = await runQuiz(b, items); await this.finish('add', r, 'Toplamayı öğrendin!');
  },
  async sub() {
    const b = screen('Çıkarma', { cls: 'stage' });
    const c = coach(b, 'Çıkarma: bir gruptan bazılarını alırız, kalanları sayarız.', 'Çıkarma, bir gruptan bazılarını alıp kalanları saymaktır. İzle.');
    const d = h(`<div class="field"></div>`); b.appendChild(d);
    const els = Array.from({ length: 5 }, () => { const e = h('<span class="obj">🎈</span>'); d.appendChild(e); return e; });
    await c.spoken; await say('Beş balon vardı.');
    for (let i = 0; i < 2; i++) { els[4 - i].classList.add('x'); SFX.pop(); await sleep(500); }
    await say('İki balon uçtu. Kalanları sayalım: bir, iki, üç. Beş eksi iki eşittir üç.');
    await waitGo(b); d.remove(); c.remove();
    const items = Array.from({ length: 8 }, (_, i) => () => {
      const x = 2 + rnd(i < 4 ? 6 : 12), y = i % 4 === 3 ? x : rnd(x), o = pick(OBJS);
      const vis = `<div style="font-size:32px;line-height:1.2">${Array.from({ length: x }, (_, k) => k >= x - y ? `<span style="opacity:.3;text-decoration:line-through">${o}</span>` : o).join('')}</div>`;
      return { text: `${vis}<div style="font-size:40px">${x} − ${y} = ?</div>`, speak: `${numWord(x)} eksi ${numWord(y)} kaç eder?`, options: nOpts(x - y, 20), answer: x - y, skill: 'cikarma', cls: 'txt', hint: x === y ? 'Bir sayıdan kendisini çıkarırsak sıfır kalır.' : 'Silik olanlar gitti. Kalanları say.' };
    });
    const r = await runQuiz(b, items); await this.finish('sub', r, 'Çıkarmayı öğrendin!');
  },

  /* ---------- tahmin ---------- */
  async estimate() {
    const b = screen('Tahmin Et', { cls: 'stage' });
    const items = Array.from({ length: 4 }, () => () => {
      const n = pick([5, 10, 20, 30]); const real = n + pick([-2, -1, 0, 1, 2]); const o = pick(OBJS);
      return { text: `<div style="font-size:26px;line-height:1.15">${o.repeat(real)}</div>Saymadan tahmin et: yaklaşık kaç tane?`, speak: 'Saymadan tahmin et. Yaklaşık kaç tane var?', options: [5, 10, 20, 30].map(x => ({ html: 'yaklaşık ' + x, v: x, speak: 'yaklaşık ' + numWord(x) })), answer: n, skill: 'tahmin', fixed: true, cls: 'long', hint: 'Onar onar gruplayarak bak.' };
    });
    const r = await runQuiz(b, items); await this.finish('estimate', r);
  },

  /* ---------- uzunluk ve kütle ---------- */
  async measure() {
    const b = screen('Uzunluk ve Kütle', { cls: 'stage' });
    const pairs = [['🐘', 'fil', '🐭', 'fare'], ['🍉', 'karpuz', '🍒', 'kiraz'], ['🚌', 'otobüs', '🚲', 'bisiklet'], ['🎒', 'dolu çanta', '🪶', 'tüy']];
    const items = [];
    for (let i = 0; i < 3; i++) items.push(() => {
      const w1 = 30 + rnd(60); let w2 = 25 + rnd(65); if (Math.abs(w1 - w2) < 8) w2 = w1 > 55 ? w1 - 20 : w1 + 20; const long = i !== 1;
      const ans = (w1 > w2) === long ? 'a' : 'b';
      const bar = (w, col) => `<div style="height:26px;width:${w}%;background:${col};border-radius:8px"></div>`;
      return { text: `Hangi kalem daha ${long ? 'uzun' : 'kısa'}?`, speak: `Hangi kalem daha ${long ? 'uzun' : 'kısa'}?`, options: [{ html: bar(w1, '#ff7a3d'), v: 'a', speak: 'turuncu kalem' }, { html: bar(w2, '#2463eb'), v: 'b', speak: 'mavi kalem' }], answer: ans, skill: 'uzunluk', fixed: true, cls: 'long', hint: 'Sol uçları aynı yerden başlıyor. Hangisi daha ileri gidiyor?' };
    });
    items.push(() => { const n = 3 + rnd(6); return { text: `<div style="font-size:30px">✏️ = ${'📎'.repeat(n)}</div>Kalem kaç ataş uzunluğunda?`, speak: 'Kalemin boyunu ataşlarla ölçtük. Kalem kaç ataş uzunluğunda?', options: nOpts(n, 12), answer: n, skill: 'olcme', cls: 'txt' }; });
    shuffle(pairs).slice(0, 3).forEach(([e1, n1, e2, n2]) => items.push(() => { const heavy = Math.random() < .6; return { text: `<div class="balance">${e1} ⚖️ ${e2}</div>Hangisi daha ${heavy ? 'ağır' : 'hafif'}?`, speak: `${qMi(n1)}, ${qMi(n2)}? Hangisi daha ${heavy ? 'ağır' : 'hafif'}?`, options: [{ html: e1, v: 1, speak: n1 }, { html: e2, v: 2, speak: n2 }], answer: heavy ? 1 : 2, skill: 'kutle', fixed: true, hint: 'Elimizde tutsak hangisi bizi daha çok zorlar?' }; }));
    const r = await runQuiz(b, items); await this.finish('measure', r);
  },

  /* ---------- paralarımız ---------- */
  coin(v) {
    if (v < 1) return `<span style="display:inline-grid;place-items:center;width:58px;height:58px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#fff3c4,#d9a521);font:700 15px var(--title);color:#6b4b00;box-shadow:0 3px 0 #a67b10;margin:3px">${Math.round(v * 100)} kr</span>`;
    if (v === 1) return `<span style="display:inline-grid;place-items:center;width:66px;height:66px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#fff,#c0c7d1 55%,#d9a521 56%);font:700 17px var(--title);color:#333;box-shadow:0 3px 0 #8d96a3;margin:3px">1 ₺</span>`;
    const col = { 5: '#a77bc8', 10: '#e0607e', 20: '#3fa66b', 50: '#f08a2c', 100: '#4c8fd6', 200: '#c58d6b' }[v];
    return `<span style="display:inline-grid;place-items:center;width:110px;height:58px;border-radius:8px;background:${col};font:800 20px var(--title);color:#fff;box-shadow:0 3px 0 rgba(0,0,0,.25);margin:3px">${v} ₺</span>`;
  },
  async money() {
    const b = screen('Paralarımız', { cls: 'stage' });
    const c = coach(b, 'Paralarımız: madenî paralar ve kâğıt paralar. Dokun, dinle.', 'Bunlar paralarımız. Madeni paralar ve kağıt paralar. Dokunup dinle.');
    const vals = [0.05, 0.1, 0.25, 0.5, 1, 5, 10, 20, 50, 100, 200];
    const d = h(`<div class="card">${vals.map(v => `<button data-v="${v}">${this.coin(v)}</button>`).join('')}</div>`); b.appendChild(d);
    $$('[data-v]', d).forEach(x => x.onclick = () => { const v = +x.dataset.v; say(v < 1 ? numWord(Math.round(v * 100)) + ' kuruş' : numWord(v) + ' lira'); });
    await c.spoken; await waitGo(b); d.remove(); c.remove();
    const items = [];
    for (let i = 0; i < 3; i++) items.push(() => { const v = pick([1, 5, 10, 20, 50, 100]); return { text: '🔊 Dinle ve doğru parayı seç.', speak: numWord(v) + ' lira', options: uniq([v, ...shuffle([1, 5, 10, 20, 50, 100].filter(x => x !== v)).slice(0, 2)]).map(x => ({ html: this.coin(x), v: x, speak: numWord(x) + ' lira' })), answer: v, skill: 'para', cls: 'long' }; });
    for (let i = 0; i < 3; i++) items.push(() => { const set = Array.from({ length: 2 + rnd(3) }, () => pick([1, 1, 5, 10])); const t = set.reduce((a, x) => a + x, 0); return { text: `<div>${set.map(v => this.coin(v)).join('')}</div>Toplam kaç lira?`, speak: 'Paraları topla. Toplam kaç lira?', options: nOpts(t, 50), answer: t, skill: 'para2', cls: 'txt', hint: 'Büyük paradan başlayarak say.' }; });
    items.push(() => ({ text: '<div style="font-size:50px">🍦 = 10 ₺</div>Dondurma almak için hangisi yeterli?', speak: 'Dondurma on lira. Hangisi yeterli?', options: [{ html: this.coin(5) + this.coin(5), v: 'a', speak: 'beş lira ve beş lira' }, { html: this.coin(5) + this.coin(1), v: 'b', speak: 'beş lira ve bir lira' }], answer: 'a', skill: 'para3', fixed: true, cls: 'long' }));
    const r = await runQuiz(b, items); await this.finish('money', r, 'Paraları tanıdın!');
  },

  /* ---------- geometrik şekiller ---------- */
  shapeSvg(k, col = '#2463eb') {
    const s = { kare: '<rect x="15" y="15" width="70" height="70"/>', dikdörtgen: '<rect x="5" y="28" width="90" height="46"/>', üçgen: '<polygon points="50,10 92,88 8,88"/>', daire: '<circle cx="50" cy="50" r="40"/>' }[k];
    return `<svg viewBox="0 0 100 100" class="shape" fill="${col}" stroke="#24324a" stroke-width="3">${s}</svg>`;
  },
  async shapes() {
    const b = screen('Geometrik Şekiller', { cls: 'stage' });
    const S = ['kare', 'dikdörtgen', 'üçgen', 'daire'];
    const info = { kare: 'Kare: dört kenarı da eşit, dört köşesi var.', dikdörtgen: 'Dikdörtgen: dört kenarı, dört köşesi var. Karşılıklı kenarları eşit.', üçgen: 'Üçgen: üç kenarı, üç köşesi var.', daire: 'Daire: yuvarlak, hiç köşesi yok.' };
    const c = coach(b, 'Şekillere dokun ve özelliklerini dinle.', 'Şekillere dokun ve özelliklerini dinle.');
    const d = h(`<div class="row">${S.map(k => `<button class="ex" data-k="${k}">${this.shapeSvg(k, pick(['#ff7a3d', '#2fbf71', '#2463eb', '#ffb020']))}<small>${k}</small></button>`).join('')}</div>`); b.appendChild(d);
    $$('[data-k]', d).forEach(x => x.onclick = () => say(info[x.dataset.k]));
    await c.spoken; await waitGo(b); d.remove(); c.remove();
    const real = [['🍕', 'üçgen', 'pizza dilimi'], ['🕐', 'daire', 'saat'], ['📺', 'dikdörtgen', 'televizyon'], ['🎲', 'kare', 'zarın yüzü'], ['🚪', 'dikdörtgen', 'kapı'], ['🍪', 'daire', 'kurabiye'], ['⛺', 'üçgen', 'çadır'], ['🖼️', 'kare', 'çerçeve']];
    const items = [];
    shuffle(S).forEach(k => items.push(() => ({ text: `<b>${k}</b> hangisi?`, speak: `${k} hangisi?`, options: S.map(x => ({ html: this.shapeSvg(x), v: x, speak: x })), answer: k, skill: 'sekil', cols: 2 })));
    shuffle(real).slice(0, 4).forEach(([e, k, n]) => items.push(() => ({ text: `<span class="qimg">${e}</span><br>${esc(n)} hangi şekle benziyor?`, speak: `${n} hangi şekle benziyor?`, options: S.map(x => ({ html: this.shapeSvg(x, '#ffb020'), v: x, speak: x })), answer: k, skill: 'sekil2', cols: 2 })));
    items.push(() => ({ text: `${this.shapeSvg('üçgen')}<br>Üçgenin kaç köşesi var?`, speak: 'Üçgenin kaç köşesi var?', options: nOpts(3, 6), answer: 3, skill: 'sekil3', cls: 'txt' }));
    const r = await runQuiz(b, items); await this.finish('shapes', r, 'Şekilleri tanıdın!');
  },

  /* ---------- uzamsal ilişkiler ---------- */
  async spatial() {
    const b = screen('Uzamsal İlişkiler', { cls: 'stage' });
    const scenes = [
      ['altında', '<span style="left:110px;top:40px;font-size:90px">🪑</span><span style="left:135px;top:120px">🐱</span>', 'Kedi sandalyenin neresinde?', ['altında', 'üstünde']],
      ['üstünde', '<span style="left:110px;top:90px;font-size:90px">🪑</span><span style="left:130px;top:20px">🐱</span>', 'Kedi sandalyenin neresinde?', ['üstünde', 'altında']],
      ['içinde', '<span style="left:100px;top:60px;font-size:110px">📦</span><span style="left:135px;top:85px;font-size:44px">🧸</span>', 'Ayıcık kutunun neresinde?', ['içinde', 'dışında']],
      ['dışında', '<span style="left:60px;top:60px;font-size:110px">📦</span><span style="left:200px;top:120px;font-size:44px">🧸</span>', 'Ayıcık kutunun neresinde?', ['dışında', 'içinde']],
      ['sağında', '<span style="left:60px;top:80px">🌳</span><span style="left:170px;top:80px">🐶</span>', 'Köpek ağacın hangi tarafında? (Senin sağın)', ['sağında', 'solunda']],
      ['solunda', '<span style="left:170px;top:80px">🌳</span><span style="left:60px;top:80px">🐶</span>', 'Köpek ağacın hangi tarafında? (Senin solun)', ['solunda', 'sağında']],
      ['önünde', '<span style="left:110px;top:40px;font-size:110px">🏠</span><span style="left:140px;top:140px;font-size:58px">🚲</span>', 'Bisiklet evin neresinde?', ['önünde', 'arkasında']],
      ['yanında', '<span style="left:70px;top:70px">⚽</span><span style="left:150px;top:70px">🏀</span>', 'Futbol topu basketbol topunun neresinde?', ['yanında', 'içinde']]
    ];
    const items = shuffle(scenes).slice(0, 6).map(([ans, sc, q, opts]) => () => ({ text: `<div class="scene">${sc}</div>${esc(q)}`, speak: q, options: opts.map(o => ({ html: o, v: o, speak: o })), answer: ans, skill: 'uzam', fixed: true, cls: 'long' }));
    const r = await runQuiz(b, items); await this.finish('spatial', r);
  },

  /* ---------- veri ---------- */
  async data() {
    const b = screen('Veri ve Grafik', { cls: 'stage' });
    const fr = shuffle([['🍎', 'elma'], ['🍌', 'muz'], ['🍓', 'çilek'], ['🍊', 'portakal']]).slice(0, 3);
    const n = fr.map(() => 1 + rnd(7)); if (new Set(n).size < 3) n[0] = Math.max(...n) + 1;
    const c = coach(b, 'Sınıfta en sevilen meyveyi sorduk. Her resim bir öğrenciyi gösteriyor.', 'Sınıfta en sevilen meyveyi sorduk. Her resim bir öğrenciyi gösteriyor.');
    const chart = h(`<div class="card" style="text-align:left">${fr.map(([e, nm], i) => `<div style="display:flex;align-items:center;gap:8px;margin:6px 0"><b style="width:110px">${nm}</b><span style="font-size:34px">${e.repeat(n[i])}</span></div>`).join('')}</div>`);
    b.appendChild(chart);
    await c.spoken; c.remove();
    const mx = Math.max(...n), mn = Math.min(...n);
    const items = [
      () => ({ text: 'En çok sevilen meyve hangisi?', speak: 'En çok sevilen meyve hangisi?', options: fr.map(([e, nm]) => ({ html: e, v: nm, speak: nm })), answer: fr[n.indexOf(mx)][1], skill: 'veri', fixed: true }),
      () => ({ text: 'En az sevilen meyve hangisi?', speak: 'En az sevilen meyve hangisi?', options: fr.map(([e, nm]) => ({ html: e, v: nm, speak: nm })), answer: fr[n.indexOf(mn)][1], skill: 'veri', fixed: true }),
      () => ({ text: `Kaç öğrenci <b>${fr[1][1]}</b> sevdiğini söyledi?`, speak: `Kaç öğrenci ${fr[1][1]} sevdiğini söyledi?`, options: nOpts(n[1], 10), answer: n[1], skill: 'veri2', cls: 'txt' }),
      () => ({ text: 'Sınıf için hangi meyveyi en çok almalıyız?', speak: 'Sınıf için hangi meyveyi en çok almalıyız? Veriye göre karar ver.', options: fr.map(([e, nm]) => ({ html: e, v: nm, speak: nm })), answer: fr[n.indexOf(mx)][1], skill: 'veri', fixed: true, hint: 'En çok öğrencinin sevdiği meyveyi seçersek daha çok kişi mutlu olur.' })
    ];
    const r = await runQuiz(b, items); await this.finish('data', r, 'Veriyi okudun ve karar verdin!');
  }
};
