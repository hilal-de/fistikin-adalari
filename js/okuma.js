/* İlk Okuma Yazma adası */
'use strict';
const Okuma = {
  /* kaç harf ustalıkla tamamlandı → şu anki harf sırası */
  /* veli/öğretmen "öğrendiğimiz harfler" şeridinden son harfi seçer (upTo); seçilmemişse ilerlemeye göre */
  sel() { const u = Store.s.upTo; return Number.isInteger(u) && u >= 0 ? Math.min(u, LETTERS.length - 1) : -1; },
  cur() { if (this.sel() >= 0) return this.sel(); let c = 0; while (c < LETTERS.length && Store.d.letters[LETTERS[c].l] && Store.d.letters[LETTERS[c].l].m) c++; return Math.min(c, LETTERS.length - 1); },
  open(i) { return Store.s.unlockAll || i <= this.cur(); },
  maxIdx() { return Store.s.unlockAll ? LETTERS.length - 1 : this.cur(); },
  /* öğrenilmiş harflerle okunabilir öğeler */
  known(kind) {
    const mx = this.maxIdx(); const out = [];
    LETTERS.forEach((L, i) => { if (i > mx) return; (L[kind] || []).forEach(x => out.push({ x, L })); });
    return out;
  },
  progress() { const n = LETTERS.filter(L => Store.d.letters[L.l] && Store.d.letters[L.l].m).length; return n / LETTERS.length; },

  home() {
    const b = screen('İlk Okuma Yazma');
    const cur = this.cur(); const L = LETTERS[cur];
    coach(b, `Bugünkü sesimiz: <b style="font-size:30px">${L.l}</b>. Harf Yolu’ndan başlayalım!`, `Merhaba! Bugünkü sesimiz ${letterSay(L.l)}. Harf yolundan başlayalım.`);
    const due = SRS.due('ok:', 8);
    const items = [
      ['🛤️', 'Harf Yolu', `Sıradaki: ${L.l} ${L.U}`, () => Nav.go(() => this.path())],
      ['🔁', 'Günün Tekrarı', due.length ? `${due.length} tekrar seni bekliyor` : 'Bugünlük tekrar yok', () => due.length ? Nav.go(() => this.review()) : say('Bugünlük tekrarın yok. Aferin!')],
      ['🔤', 'Harfler', 'Dinle, bul, yaz', () => Nav.go(() => this.letters())],
      ['🧩', 'İki Harfli Heceler', 'ne, ta, la…', () => Nav.go(() => this.syllables('h2'))],
      ['🧱', 'Üç Harfli Heceler', 'tat, kek, nar…', () => Nav.go(() => this.syllables('h3'))],
      ['🔠', 'Hece Tablosu', 'Sessiz + sesli', () => Nav.go(() => this.sylTable())],
      ['📝', 'Kelimeler', 'Heceden kelimeye', () => Nav.go(() => this.words())],
      ['💬', 'Cümleler', 'Kelimeden cümleye', () => Nav.go(() => this.sentences())],
      ['📖', 'Metinler', 'Oku ve anla', () => Nav.go(() => this.texts())]
    ];
    /* öğrendiğimiz harfler: aynı sırayla; son öğrenilen harfe dokununca ona kadar olanlar seçilir, aşağıdaki her şey yalnızca bu harflerle çalışır */
    const strip = h(`<div class="card" style="padding:10px 12px;margin-top:10px"><div style="font-weight:700;font-size:17px;margin-bottom:6px">Öğrendiğimiz harfler <small style="font-weight:400;color:#667">(son öğrendiğiniz harfe dokunun)</small></div><div class="row" style="gap:6px;justify-content:flex-start;flex-wrap:wrap"></div></div>`);
    const sr = strip.querySelector('.row'); const upTo = this.cur();
    LETTERS.forEach((x, i) => {
      const on = i <= upTo;
      const bt = h(`<button class="lsel" style="min-width:40px;height:44px;border-radius:12px;font:700 22px Andika,'Andika New Basic',sans-serif;border:2px solid ${on ? (isVowel(x.l) ? '#e5484d' : '#2463eb') : '#d6dbe6'};background:${on ? (isVowel(x.l) ? '#ffe9ea' : '#e6eeff') : '#fff'};color:${on ? (isVowel(x.l) ? '#e5484d' : '#2463eb') : '#9aa3b5'}">${x.l}</button>`);
      bt.onclick = () => { SFX.click(); Store.s.upTo = i; Store.s.unlockAll = false; Store.save(); Nav.stack.pop(); Nav.go(() => this.home()); };
      sr.appendChild(bt);
    });
    b.appendChild(strip);
    const g = h('<div class="grid" style="margin-top:14px"></div>'); b.appendChild(g);
    items.forEach(([i, n, s, f]) => { const t = h(`<button class="tile"><div class="ti">${i}</div><div class="tn">${n}</div><div class="ts">${esc(s)}</div></button>`); t.onclick = () => { SFX.click(); f(); }; g.appendChild(t); });
  },

  path() {
    const b = screen('Harf Yolu');
    coach(b, 'Harflere sırayla dokun. Yıldızlı harfleri öğrendin!', 'Harflere sırayla dokun. Yıldızlı harfleri öğrendin.');
    const g = h('<div class="lettergrid" style="margin-top:14px"></div>'); b.appendChild(g);
    const cur = this.cur();
    LETTERS.forEach((L, i) => {
      const st = Store.d.letters[L.l] || {};
      const cls = st.m ? 'done' : (i === cur ? 'cur' : (this.open(i) ? '' : 'lock'));
      const t = h(`<button class="lt ${cls}"><span class="${isVowel(L.l) ? 'vow' : 'cons'}">${L.l}</span><small>${st.m ? '⭐' : (this.open(i) ? '' : '🔒')}</small></button>`);
      t.onclick = () => { if (!this.open(i)) { SFX.no(); say('Bu harf için önce ' + letterSay(LETTERS[cur].l) + ' sesini bitirelim.'); return; } Nav.go(() => this.lesson(i)); };
      g.appendChild(t);
    });
    b.appendChild(h('<p class="note" style="text-align:center;margin-top:16px">Harf sırası MEB İlk Okuma Yazma Kitabı (TYMM) ile aynıdır.</p>'));
  },

  /* ---------- harf dersi ---------- */
  lesson(i) {
    const L = LETTERS[i]; const prev = LETTERS.slice(0, i + 1);
    const steps = [];
    steps.push({ name: 'Tanış', run: st => this.stIntro(st, L) });
    steps.push({ name: 'Sesi duy', run: st => this.stHearSound(st, L) });
    steps.push({ name: 'Küçük harfi yaz', run: st => trace(st, L.l) });
    steps.push({ name: 'Büyük harfi yaz', run: st => trace(st, L.U, { text: `Şimdi büyük <b>${L.U}</b> harfini yaz.`, speak: `Şimdi büyük ${letterSay(L.l)} harfini yaz.` }) });
    steps.push({ name: 'Harfi bul', run: st => this.stFind(st, L) });
    if (L.h2.length) steps.push({ name: 'Heceleri birleştir', run: st => this.stBlend(st, L) });
    if (L.h2.length) steps.push({ name: 'Heceyi bul', run: st => this.stSylQuiz(st, L, prev) });
    if (L.w.length) steps.push({ name: 'Kelimeler', run: st => this.stWords(st, L) });
    if (L.w.length) steps.push({ name: 'Kelimeyi kur', run: st => this.stBuild(st, L) });
    if (L.w.length) steps.push({ name: 'Resim–kelime', run: st => this.stWordPic(st, L, prev) });
    if (L.s.length) steps.push({ name: 'Cümleler', run: st => this.stSentences(st, L) });
    if (L.t) steps.push({ name: 'Metin', run: st => this.stText(st, L.t, 'ok:t:' + L.l) });
    if (L.t2) steps.push({ name: 'Uzun metin', run: st => this.stText(st, L.t2, 'ok:t2:' + L.l) });
    steps.push({ name: 'Ustalık', run: st => this.stMastery(st, L, prev) });
    runLesson({ id: 'ok:' + L.l, title: `${L.l} ${L.U} sesi`, steps, reward: 3, doneText: `${L.l} sesini bitirdin!` });
  },

  async stIntro(st, L) {
    const c = coach(st, `Yeni sesimiz <b>${L.l}</b>. Harfe dokun, sesini dinle.`, `Yeni sesimiz ${letterSay(L.l)}. Dinle: ${letterSay(L.l)}. ${letterSay(L.l)}. Bu küçük ${letterSay(L.l)}, bu da büyük ${letterSay(L.l)}. Harfe dokun.`);
    const card = h(`<div class="card"><div class="pair big-letter ${isVowel(L.l) ? 'vow' : 'cons'}"><span data-k="l">${L.l}</span><span data-k="u" style="font-size:.75em">${L.U}</span></div></div>`);
    st.appendChild(card);
    let tapped = false;
    $$('[data-k]', card).forEach(s => s.onclick = () => { tapped = true; SFX.pop(); s.classList.add('tok', 'on'); setTimeout(() => s.classList.remove('on'), 600); say(letterSay(L.l)); });
    st.appendChild(h('<h3 style="font-size:22px">Bu kelimelerde de var. Dokun, dinle:</h3>'));
    const ex = h('<div class="examples"></div>'); st.appendChild(ex);
    L.ex.forEach(([w, e]) => {
      const hl = esc(w).replace(new RegExp(L.l, 'g'), `<b>${L.l}</b>`);
      const d = h(`<button class="ex"><div class="e">${e}</div><div class="w">${hl}</div></button>`);
      d.onclick = async () => { TTS.stop(); SFX.pop(); await say(w); await say(`${w} kelimesinde ${letterSay(L.l)} sesi var.`); };
      ex.appendChild(d);
    });
    if (L.dinle) st.appendChild(h(`<p class="note">Kitaptaki dinleme metni: “${esc(L.dinle)}”. Öğretmeninizle dinleyebilirsiniz.</p>`));
    await Promise.race([c.spoken, sleep(9000)]);
    /* harfe dokunmadıysa: harfi parlat ve kısa süre bekle; Devam düğmesi her durumda gelir */
    if (!tapped) {
      $$('[data-k]', card).forEach(x => x.classList.add('glow'));
      await new Promise(r => { const t0 = Date.now(); const iv = setInterval(() => { if (tapped || Date.now() - t0 > 7000 || !document.body.contains(st)) { clearInterval(iv); r(); } }, 300); });
      $$('[data-k]', card).forEach(x => x.classList.remove('glow'));
    }
    await waitGo(st);
  },

  /* işitsel ayırt etme: kelimede bu ses var mı? */
  async stHearSound(st, L) {
    const yes = L.ex.map(x => x).slice(0, 3);
    const others = shuffle(LETTERS.filter(o => o.l !== L.l).flatMap(o => o.ex)).filter(([w]) => !trLower(w).includes(L.l)).slice(0, 2);
    const items = shuffle([...yes.map(x => [x, true]), ...others.map(x => [x, false])]);
    let first = true;
    await runQuiz(st, items.map(([[w, e], has]) => () => {
      const q = {
        text: `<span class="qimg">${e}</span><br><b>${esc(w)}</b> kelimesinde <b>${L.l}</b> sesi var mı?`,
        speak: `${w}. ${w} kelimesinde ${letterSay(L.l)} sesi var mı?`,
        options: [{ html: '👍<small>Var</small>', v: 'y', speak: 'Var' }, { html: '👎<small>Yok</small>', v: 'n', speak: 'Yok' }],
        answer: has ? 'y' : 'n', skill: 'ses', fixed: true, forceErrorless: first,
        modelSay: has ? `${w}. Duydun mu? ${letterSay(L.l)} sesi var. Var düğmesine dokun.` : `${w}. Bu kelimede ${letterSay(L.l)} sesi yok. Yok düğmesine dokun.`
      };
      first = false; return q;
    }), { noRepeat: true });
  },

  async stFind(st, L) {
    const pool = uniq(L.find.split(' ').filter(Boolean));
    const targets = [L.l, L.U, L.l, L.U, L.l];
    let first = true;
    await runQuiz(st, targets.map(t => () => {
      const dis = shuffle(pool.filter(x => x !== t && trLower(x) !== L.l)).slice(0, 3);
      while (dis.length < 3) { const r = pick(LETTERS).l; if (r !== L.l && !dis.includes(r)) dis.push(t === L.U ? trUpper(r) : r); }
      const q = {
        text: `<b style="font-size:40px">${t}</b> harfini bul ve dokun.`, speak: `${t === L.U ? 'Büyük' : 'Küçük'} ${letterSay(L.l)} harfini bul.`,
        options: [t, ...dis].map(x => ({ html: x, v: x, speak: letterSay(x) })), answer: t, skill: 'harf', cls: 'txt', forceErrorless: first, srsKey: 'ok:l:' + L.l
      }; first = false; return q;
    }));
  },

  /* hece birleştirme: sessiz harfle başlayan heceler önce */
  async stBlend(st, L) {
    const cv = L.h2.filter(s => !isVowel(s[0])), vc = L.h2.filter(s => isVowel(s[0]));
    const list = [...cv, ...vc, ...L.h3];
    const c = coach(st, 'Sesleri birleştirip hece yapıyoruz. Dinle ve izle.', 'Sesleri birleştirip hece yapıyoruz. Dinle ve izle.');
    await c.spoken;
    const area = h('<div class="card"></div>'); st.appendChild(area);
    const nav = h('<div class="row"></div>');
    for (let k = 0; k < list.length; k++) {
      if (!document.body.contains(st)) return;
      area.innerHTML = '';
      const s = list[k];
      await blend(area, s.split(''), s);
      area.appendChild(h(`<p class="note">${k + 1} / ${list.length} — heceye dokunup tekrar dinleyebilirsin.</p>`));
      /* çocuk heceyi kendisi söylesin (taklit) */
      await say('Şimdi sen söyle: ' + s);
      await sleep(1200);
    }
    area.innerHTML = '';
    const all = h(`<div class="read center">${list.map(s => `<span class="tok">${esc(s)}</span>`).join(' &nbsp; ')}</div>`);
    area.appendChild(all);
    $$('.tok', all).forEach(t => t.onclick = () => { t.classList.add('on'); setTimeout(() => t.classList.remove('on'), 600); say(t.textContent); });
    st.appendChild(nav);
    await waitGo(st);
  },

  async stSylQuiz(st, L, prev) {
    const mine = [...L.h2.filter(s => !isVowel(s[0])), ...L.h2, ...L.h3].slice(0, 6);
    const pool = uniq(prev.flatMap(p => [...p.h2, ...p.h3]));
    let first = true;
    await runQuiz(st, shuffle(uniq(mine)).map(s => () => {
      const dis = shuffle(pool.filter(x => x !== s && x.length === s.length)).slice(0, 3);
      const q = { text: '🔊 Dinle. Duyduğun heceye dokun.', speak: `${s}. ${s} hecesini bul.`, options: [s, ...dis].map(x => ({ html: esc(x), v: x, speak: x })), answer: s, skill: 'hece', cls: 'txt', forceErrorless: first, srsKey: 'ok:h:' + s };
      first = false; return q;
    }));
  },

  async stWords(st, L) {
    const c = coach(st, 'Heceleri birleştirip kelime okuyoruz.', 'Heceleri birleştirip kelime okuyoruz. Dinle ve izle.');
    await c.spoken;
    const area = h('<div class="card"></div>'); st.appendChild(area);
    for (const w of L.w) {
      if (!document.body.contains(st)) return;
      area.innerHTML = '';
      const e = emoOf(w); if (e) area.appendChild(h(`<div class="qimg">${e}</div>`));
      const parts = w.split('-');
      await blend(area, parts, wordPlain(w));
      await sleep(400);
    }
    area.innerHTML = '';
    const list = h(`<div class="examples"></div>`); area.appendChild(list);
    L.w.forEach(w => {
      const d = h(`<button class="ex"><div class="e">${emoOf(w) || '📘'}</div><div class="w">${w.split('-').map(p => `<span class="syl">${esc(p)}</span>`).join('')}</div></button>`);
      d.onclick = () => TTS.seq([...w.split('-').map(p => ({ text: trLower(p), rate: .85 })), wordPlain(w)]);
      list.appendChild(d);
    });
    await waitGo(st);
  },

  async stBuild(st, L) {
    const ws = shuffle(L.w).slice(0, Math.min(3, L.w.length));
    const pool = uniq(LETTERS.slice(0, L.i + 1).flatMap(x => [...x.h2, ...x.h3]));
    for (const w of ws) {
      if (!document.body.contains(st)) return;
      const parts = w.split('-');
      const extra = shuffle(pool.filter(p => !parts.map(trLower).includes(p))).slice(0, 2);
      await build(st, parts, [...parts, ...extra], { text: `🔊 Dinle: “${wordPlain(w)}”. Heceleri sırayla dokunarak kelimeyi kur.`, speak: `${wordPlain(w)}. Heceleri sırayla dokunarak ${wordPlain(w)} kelimesini kur.`, final: wordPlain(w), skill: 'kur' });
      SRS.touch('ok:w:' + wordPlain(w), true);
    }
  },

  /* sessiz okuma kanıtı: resme bak, doğru kelimeyi seç (kelime söylenmez) */
  async stWordPic(st, L, prev) {
    const withE = L.w.filter(w => emoOf(w));
    const pool = uniq(prev.flatMap(p => p.w));
    const items = (withE.length ? withE : L.w).slice(0, 4);
    let first = true;
    await runQuiz(st, shuffle(items).map(w => () => {
      const wp = wordPlain(w); const e = emoOf(w);
      const dis = shuffle(pool.filter(x => x !== w)).slice(0, 3).map(wordPlain);
      const q = e ? { text: `<span class="qimg">${e}</span><br>Resimdeki ne? Kelimeleri oku, doğru olana dokun.`, speak: 'Resme bak. Kelimeleri oku, doğru olana dokun.' }
        : { text: `🔊 Dinle ve doğru kelimeye dokun.`, speak: `${wp}. ${wp} kelimesini bul.` };
      Object.assign(q, { options: [wp, ...dis].map(x => ({ html: esc(x), v: x, speak: x })), answer: wp, skill: 'kelime', cls: 'txt', forceErrorless: first, srsKey: 'ok:w:' + wp, hint: e ? `İpucu: ilk hecesi ${trLower(w.split('-')[0])}.` : null, modelSay: `Bu ${wp}. Sen de ${wp} kelimesine dokun.` });
      first = false; return q;
    }));
  },

  async stSentences(st, L) {
    const c = coach(st, 'Cümleleri birlikte okuyalım. ▶️ ile dinle, kelimelere dokunarak kendin oku.', 'Cümleleri birlikte okuyalım. Önce dinle, sonra kelimelere dokunarak kendin oku.');
    await c.spoken;
    const r = reader(st, L.s, { mode: 'hece' });
    await r.play();
    await waitGo(st, 'Okudum, sorulara geç ➡️');
    r.remove();
    await this.sentenceProof(st, L.s.slice(0, 4), L);
  },

  /* cümleyi anladığını kanıtla: cümle sesli okunmaz; içindeki varlığın resmini seç ya da cümleyi kur */
  async sentenceProof(st, sents, L) {
    const allE = Object.entries(EMO);
    for (const s of sents) {
      if (!document.body.contains(st)) return;
      const ws = tokenize(s).filter(t => t.w).map(t => t.w);
      const key = ws.map(w => [w, EMO[trLower(w)] || EMO[trLower(w).replace(/(ı|i|u|ü|a|e|ya|ye|yı|yi|yu|yü|nı|ni|nu|nü)$/, '')]]).find(x => x[1]);
      if (key) {
        const dis = shuffle(allE.filter(([k, v]) => v !== key[1] && !ws.map(trLower).includes(k))).slice(0, 2).map(x => x[1]);
        await ask(st, {
          text: `<div class="read center" style="font-size:34px">${esc(s)}</div>Cümleyi oku. Cümlede hangisi var?`, speak: 'Cümleyi kendin oku. Cümlede hangisi var? Resme dokun.',
          options: [key[1], ...uniq(dis)].map(e => ({ html: e, v: e })), answer: key[1], skill: 'cumle', sayWrong: false,
          hint: 'Cümleyi bir daha oku. Kelimelere dokunursan sana okurum.', modelSay: `Cümlede ${key[0]} var. Bu resme dokun.`, srsKey: 'ok:s:' + s
        });
      } else {
        await build(st, ws, ws, { text: `🔊 Dinle ve kelimeleri sırayla dokunarak cümleyi kur.`, speak: s, joiner: ' ', final: s, skill: 'cumlekur' });
      }
    }
  },

  async stText(st, T, id) {
    if (T.pre) { const p = coach(st, '🤔 Okumadan önce düşünelim: <b>' + esc(T.pre) + '</b>', 'Okumadan önce düşünelim. ' + T.pre); await p.spoken; await waitGo(st, 'Düşündüm ➡️'); p.remove(); }
    const c = coach(st, 'Metni önce dinle, sonra kendin oku. Sonra sorulara cevap ver.', 'Metni önce dinle, sonra kendin oku. Sonra sorulara cevap vereceksin.');
    await c.spoken;
    const r = reader(st, T.lines, { title: T.title, mode: T.lines.length === 1 ? 'kelime' : 'hece' });
    const row = h('<div class="row"></div>'); st.appendChild(row);
    togetherBtn(row, id);
    await waitGo(st, 'Okudum, sorulara geç ➡️');
    r.remove(); row.remove(); c.remove();
    if (T.q && T.q.length) await this.textQuestions(st, T);
    if (T.qs && T.qs.length) {
      const k = coach(st, '🗣️ Konuşalım: Soruları dinle, cevabını yüksek sesle söyle.', 'Konuşalım. Soruları dinle, cevabını yüksek sesle söyle.');
      await k.spoken;
      for (const q of T.qs) { if (!document.body.contains(st)) return; const qc = coach(st, '<b>' + esc(q) + '</b>', q); await qc.spoken; await waitGo(st, '🗣️ Söyledim'); qc.remove(); }
      k.remove();
    }
    Store.markDone(id);
  },
  async textQuestions(st, T) {
    const first = { v: true };
    await runQuiz(st, T.q.map(([q, a, d]) => () => {
      const o = { text: `<b>${esc(q)}</b>`, speak: q, options: [a, ...d].map(x => ({ html: esc(x), v: x, speak: x, cls: 'long' })), answer: a, skill: 'anlama', cls: 'long', forceErrorless: first.v, maxOpts: 3, hint: 'Metni hatırla. İstersen geri dönüp tekrar okuyabiliriz.' };
      first.v = false; return o;
    }));
  },

  async stMastery(st, L, prev) {
    const c = coach(st, 'Son adım! Şimdi tek başına yap bakalım. 💪', 'Son adım! Şimdi tek başına yap bakalım.');
    await c.spoken; c.remove();
    const items = [];
    const lpool = prev.map(p => p.l);
    items.push({ text: '🔊 Dinle. Duyduğun harfe dokun.', speak: letterSay(L.l), options: uniq([L.l, ...shuffle(lpool.filter(x => x !== L.l)).slice(0, 3), 'o', 'e', 'k']).slice(0, 4).map(x => ({ html: x, v: x, speak: letterSay(x) })), answer: L.l, cls: 'txt', fixed: true, noSkill: true, noErrorless: true });
    items.push({ text: `Büyük harfi bul: <b style="font-size:40px">${L.l}</b> harfinin büyüğü hangisi?`, speak: `Küçük ${letterSay(L.l)} harfinin büyüğü hangisi?`, options: uniq([L.U, ...shuffle(LETTERS.map(x => x.U).filter(x => x !== L.U)).slice(0, 3)]).map(x => ({ html: x, v: x })), answer: L.U, cls: 'txt', fixed: true, noSkill: true, noErrorless: true });
    const syl = [...L.h2, ...L.h3];
    const spool = uniq(prev.flatMap(p => [...p.h2, ...p.h3]));
    shuffle(syl).slice(0, 2).forEach(s => items.push({ text: '🔊 Dinle. Duyduğun heceye dokun.', speak: s, options: shuffle([s, ...shuffle(spool.filter(x => x !== s)).slice(0, 3)]).map(x => ({ html: x, v: x, speak: x })), answer: s, cls: 'txt', fixed: true, noSkill: true, noErrorless: true }));
    const wpool = uniq(prev.flatMap(p => p.w)).map(wordPlain);
    shuffle(L.w.filter(w => emoOf(w))).slice(0, 2).forEach(w => { const wp = wordPlain(w); items.push({ text: `<span class="qimg">${emoOf(w)}</span><br>Doğru kelimeyi oku ve dokun.`, speak: 'Resme bak. Doğru kelimeyi oku ve dokun.', options: shuffle([wp, ...shuffle(wpool.filter(x => x !== wp)).slice(0, 2)]).map(x => ({ html: x, v: x, speak: x })), answer: wp, cls: 'txt', fixed: true, noSkill: true, noErrorless: true }); });
    let ok = 0;
    for (const it of items) { if (!document.body.contains(st)) return; const r = await ask(st, it); if (r.ind) ok++; }
    const rate = ok / items.length;
    const rec = Store.d.letters[L.l] || (Store.d.letters[L.l] = {});
    rec.tries = (rec.tries || 0) + 1; rec.last = rate;
    if (rate >= .75) {
      rec.m = true; Store.save(); SRS.touch('ok:l:' + L.l, true);
      [...L.h2, ...L.h3].forEach(s => { if (!Store.d.srs['ok:h:' + s]) SRS.touch('ok:h:' + s, true); });
      Store.logEvent('harf:' + L.l + ':' + Math.round(rate * 100));
    } else {
      Store.save();
      const m = coach(st, `${ok} / ${items.length} doğru. Biraz daha çalışıp tekrar deneyelim. Sen yaparsın! 🌱`, `${items.length} sorudan ${ok} tanesini bildin. Biraz daha çalışıp tekrar deneyelim. Sen yaparsın!`);
      await m.spoken;
      const row = h('<div class="row"></div>'); st.appendChild(row);
      const again = h('<button class="go">🔁 Dersi baştan yap</button>');
      const just = h('<button class="go soft">Sadece son testi tekrarla</button>');
      row.appendChild(again); row.appendChild(just);
      return await new Promise(res => { again.onclick = () => { Nav.back(); Nav.go(() => this.lesson(L.i)); }; just.onclick = () => res('redo'); });
    }
  },

  /* ---------- pratik bölümleri ---------- */
  letters() {
    const b = screen('Harfler');
    coach(b, 'Bir harfe dokun, sesini dinle. Ya da oyun seç.', 'Bir harfe dokun, sesini dinle. Ya da oyun seç.');
    const row = h('<div class="row" style="margin:12px 0"><button class="go" data-a="g1">🎯 Dinle-bul oyunu</button><button class="go alt" data-a="g2">🔡 Büyük-küçük eşle</button></div>'); b.appendChild(row);
    row.querySelector('[data-a=g1]').onclick = () => Nav.go(() => this.letterGame('dinle'));
    row.querySelector('[data-a=g2]').onclick = () => Nav.go(() => this.letterGame('eşle'));
    const g = h('<div class="lettergrid"></div>'); b.appendChild(g);
    LETTERS.forEach((L, i) => {
      const op = this.open(i);
      const t = h(`<button class="lt ${op ? '' : 'lock'}"><span class="${isVowel(L.l) ? 'vow' : 'cons'}">${L.l}${L.U}</span></button>`);
      t.style.fontSize = '36px';
      t.onclick = () => { if (!op) { say('Bu harfi henüz öğrenmedik.'); return; } Nav.go(() => this.letterCard(L)); };
      g.appendChild(t);
    });
  },
  letterCard(L) {
    const b = screen(`${L.l} ${L.U}`, { cls: 'stage' });
    coach(b, `Bu <b>${L.l}</b> sesi.`, `Bu ${letterSay(L.l)} sesi. ${letterSay(L.l)}.`);
    const c = h(`<div class="card"><div class="pair big-letter ${isVowel(L.l) ? 'vow' : 'cons'}"><span>${L.l}</span><span style="font-size:.75em">${L.U}</span></div></div>`); b.appendChild(c);
    $$('.pair span', c).forEach(s => s.onclick = () => say(letterSay(L.l)));
    const ex = h('<div class="examples"></div>'); b.appendChild(ex);
    L.ex.forEach(([w, e]) => { const d = h(`<button class="ex"><div class="e">${e}</div><div class="w">${esc(w)}</div></button>`); d.onclick = () => say(w); ex.appendChild(d); });
    /* alt düğmeler her zaman görünür: çocuk hiçbir zaman ekranda takılı kalmaz */
    const i = LETTERS.indexOf(L), nx = LETTERS[i + 1];
    const row = h(`<div class="row" style="flex-wrap:wrap;justify-content:center;gap:10px">
      <button class="go" data-a="yaz">✍️ Yaz</button>
      <button class="go" data-a="ders" style="background:#2463eb;box-shadow:0 6px 0 #1a47ad">📘 Dersi aç</button>
      ${nx && this.open(i + 1) ? '<button class="go" data-a="next" style="background:#ff7a3d;box-shadow:0 6px 0 #c95a26">Sonraki harf ➡️</button>' : ''}</div>`);
    b.appendChild(row);
    $('[data-a=yaz]', row).onclick = async () => {
      row.hidden = true;
      try { await trace(b, L.l); await trace(b, L.U); say(pick(PRAISE)); } catch (e) { }
      row.hidden = false; row.scrollIntoView({ behavior: 'smooth', block: 'center' });
    };
    $('[data-a=ders]', row).onclick = () => Nav.go(() => this.lesson(i));
    if ($('[data-a=next]', row)) $('[data-a=next]', row).onclick = () => { Nav.stack.pop(); Nav.go(() => this.letterCard(nx)); };
  },
  async letterGame(kind) {
    const b = screen(kind === 'dinle' ? 'Dinle-bul' : 'Büyük-küçük', { cls: 'stage' });
    const pool = LETTERS.slice(0, this.maxIdx() + 1);
    if (pool.length < 2) { coach(b, 'Bu oyun için en az iki harf öğrenmeliyiz. Harf Yolu’na devam!'); toPath(b); return; }
    const items = shuffle(pool).concat(shuffle(pool)).slice(0, 8).map(L => () => {
      const dis = shuffle(pool.filter(x => x !== L)).slice(0, 3);
      if (kind === 'dinle') return { text: '🔊 Dinle. Duyduğun harfe dokun.', speak: letterSay(L.l), options: [L, ...dis].map(x => ({ html: x.l, v: x.l, speak: letterSay(x.l) })), answer: L.l, skill: 'harf', cls: 'txt', srsKey: 'ok:l:' + L.l };
      return { text: `<b style="font-size:48px">${L.l}</b> harfinin büyüğü hangisi?`, speak: `Küçük ${letterSay(L.l)} harfinin büyüğü hangisi?`, options: [L, ...dis].map(x => ({ html: x.U, v: x.U, speak: 'büyük ' + letterSay(x.l) })), answer: L.U, skill: 'harfU', cls: 'txt' };
    });
    const r = await runQuiz(b, items);
    await celebrate(r.rate > .7 ? 2 : 1, 'Oyunu bitirdin!');
  },

  syllables(kind) {
    const b = screen(kind === 'h2' ? 'İki Harfli Heceler' : 'Üç Harfli Heceler');
    const list = this.known(kind);
    if (!list.length) { coach(b, 'Henüz bu türden hece öğrenmedik. Harf Yolu’na devam edelim!', 'Henüz bu türden hece öğrenmedik. Harf yoluna devam edelim.'); toPath(b); return; }
    coach(b, 'Heceye dokun ve dinle. Sessiz harfle başlayanlar en üstte.', 'Heceye dokun ve dinle.');
    const row = h('<div class="row" style="margin:12px 0"><button class="go">🎯 Hece oyunu</button></div>'); b.appendChild(row);
    row.firstChild.onclick = () => Nav.go(() => this.sylGame(kind));
    const byL = {};
    list.forEach(({ x, L }) => (byL[L.l] = byL[L.l] || []).push(x));
    Object.entries(byL).forEach(([l, arr]) => {
      const sorted = [...arr.filter(s => !isVowel(s[0])), ...arr.filter(s => isVowel(s[0]))];
      b.appendChild(h(`<div class="sec-h">${l} sesiyle</div>`));
      const g = h('<div class="row" style="justify-content:flex-start"></div>'); b.appendChild(g);
      sorted.forEach(s => {
        const t = h(`<button class="tl" style="${isVowel(s[0]) ? '' : 'background:#fff4dc'}">${esc(s)}</button>`);
        t.onclick = () => TTS.seq([{ text: s, rate: .8 }], i => { t.classList.toggle('glow', i >= 0); });
        g.appendChild(t);
      });
    });
    endRow(b, [['🎯 Hece oyunu', () => Nav.go(() => this.sylGame(kind))], ['Bitirdim ⭐', () => celebrate(1, 'Heceleri dinledin!'), 'alt']]);
  },
  async sylGame(kind) {
    const b = screen('Hece oyunu', { cls: 'stage' });
    const list = this.known(kind).map(o => o.x);
    if (list.length < 2) { coach(b, 'Önce birkaç hece öğrenelim.'); toPath(b); return; }
    /* sessiz harfle başlayan hecelere iki kat ağırlık */
    const weighted = list.flatMap(s => isVowel(s[0]) ? [s] : [s, s]);
    const items = shuffle(weighted).slice(0, 8).map(s => () => ({ text: '🔊 Dinle. Duyduğun heceye dokun.', speak: s, options: [s, ...shuffle(uniq(list).filter(x => x !== s)).slice(0, 3)].map(x => ({ html: x, v: x, speak: x })), answer: s, skill: 'hece', cls: 'txt', srsKey: 'ok:h:' + s }));
    const r = await runQuiz(b, items);
    await celebrate(r.rate > .7 ? 2 : 1, 'Hece oyununu bitirdin!');
  },
  sylTable() {
    const b = screen('Hece Tablosu');
    const mx = this.maxIdx();
    const vow = ORDER.slice(0, mx + 1).filter(isVowel);
    const cons = ORDER.slice(0, mx + 1).filter(l => !isVowel(l) && l !== 'ğ');
    coach(b, 'Sessiz harf ile sesli harf birleşince hece olur. Kutulara dokun!', 'Sessiz harf ile sesli harf birleşince hece olur. Kutulara dokun.');
    if (!cons.length || !vow.length) { b.appendChild(h('<p>Tablo, ilk sessiz harfi öğrenince açılacak.</p>')); return; }
    const t = h(`<div class="card" style="overflow-x:auto"><table style="border-collapse:separate;border-spacing:6px;margin:auto;font-size:30px"></table></div>`);
    const tb = t.querySelector('table');
    tb.innerHTML = `<tr><td></td>${vow.map(v => `<th class="vow">${v}</th>`).join('')}</tr>` + cons.map(c => `<tr><th class="cons">${c}</th>${vow.map(v => `<td><button class="tl" style="font-size:28px;padding:6px 12px" data-s="${c + v}">${c + v}</button></td>`).join('')}</tr>`).join('');
    $$('[data-s]', tb).forEach(x => x.onclick = () => { const s = x.dataset.s; TTS.seq([{ text: s, rate: .8 }], i => x.classList.toggle('glow', i >= 0)); });
    b.appendChild(t);
    b.appendChild(h('<p class="note" style="text-align:center">Tablo yalnızca öğrenilmiş harflerle oluşturulur; her yeni harfte büyür.</p>'));
    endRow(b, [['🎯 Hece oyunu', () => Nav.go(() => this.sylGame('h2'))], ['Bitirdim ⭐', () => celebrate(1, 'Hece tablosunu inceledin!'), 'alt']]);
  },

  words() {
    const b = screen('Kelimeler');
    const list = this.known('w');
    if (!list.length) { coach(b, 'Kelimeler e sesinden sonra açılacak. Harf Yolu’na devam!', 'Kelimeler e sesinden sonra açılacak. Harf yoluna devam edelim.'); toPath(b); return; }
    coach(b, 'Kelimeye dokun: heceler birleşsin. Oyunla kendini dene!', 'Kelimeye dokun, heceler birleşsin. Sonra oyunla kendini dene.');
    const row = h('<div class="row" style="margin:12px 0"><button class="go">🖼️ Resim–kelime oyunu</button><button class="go alt">🧩 Kelime kur</button></div>'); b.appendChild(row);
    row.children[0].onclick = () => Nav.go(() => this.wordGame());
    row.children[1].onclick = () => Nav.go(() => this.buildGame());
    const g = h('<div class="examples" style="margin-top:10px"></div>'); b.appendChild(g);
    list.forEach(({ x: w }) => {
      const d = h(`<button class="ex"><div class="e">${emoOf(w) || '📘'}</div><div class="w">${w.split('-').map(p => `<span class="syl">${esc(p)}</span>`).join('')}</div></button>`);
      d.onclick = () => TTS.seq([...w.split('-').map(p => ({ text: trLower(p), rate: .85 })), wordPlain(w)], i => d.classList.toggle('glow', i >= 0));
      g.appendChild(d);
    });
    endRow(b, [['🖼️ Resim–kelime oyunu', () => Nav.go(() => this.wordGame())], ['🧩 Kelime kur', () => Nav.go(() => this.buildGame()), 'alt'], ['Bitirdim ⭐', () => celebrate(1, 'Kelimeleri dinledin!'), 'alt']]);
  },
  async wordGame() {
    const b = screen('Resim–kelime', { cls: 'stage' });
    const all = this.known('w').map(o => o.x);
    const withE = all.filter(w => emoOf(w));
    if (withE.length < 2) { coach(b, 'Önce birkaç kelime öğrenelim.'); toPath(b); return; }
    const items = shuffle(withE).slice(0, 8).map(w => () => { const wp = wordPlain(w); return { text: `<span class="qimg">${emoOf(w)}</span><br>Doğru kelimeyi oku ve dokun.`, speak: 'Resme bak. Doğru kelimeyi oku ve dokun.', options: [wp, ...shuffle(all.filter(x => x !== w)).slice(0, 3).map(wordPlain)].map(x => ({ html: x, v: x, speak: x })), answer: wp, skill: 'kelime', cls: 'txt', srsKey: 'ok:w:' + wp, hint: `İlk hecesi ${trLower(w.split('-')[0])}.` }; });
    const r = await runQuiz(b, items);
    await celebrate(r.rate > .7 ? 2 : 1, 'Kelime oyununu bitirdin!');
  },
  async buildGame() {
    const b = screen('Kelime kur', { cls: 'stage' });
    const all = this.known('w').map(o => o.x);
    if (!all.length) { coach(b, 'Önce birkaç kelime öğrenelim.'); toPath(b); return; }
    const pool = uniq(this.known('h2').map(o => o.x));
    for (const w of shuffle(all).slice(0, 5)) {
      if (!document.body.contains(b)) return;
      const parts = w.split('-');
      await build(b, parts, [...parts, ...shuffle(pool.filter(p => !parts.includes(p))).slice(0, 2)], { text: `🔊 “${wordPlain(w)}” kelimesini kur.`, speak: `${wordPlain(w)} kelimesini kur.`, final: wordPlain(w), skill: 'kur' });
    }
    await celebrate(2, 'Kelimeleri kurdun!');
  },

  sentences() {
    const b = screen('Cümleler');
    const list = this.known('s');
    if (!list.length) { coach(b, 'Cümleler o sesinden sonra açılacak.', 'Cümleler o sesinden sonra açılacak.'); toPath(b); return; }
    coach(b, 'Bir cümle seç. Dinle, oku, sonra anladığını göster.', 'Bir cümle seç. Dinle, oku, sonra anladığını göster.');
    const byL = {}; list.forEach(({ x, L }) => (byL[L.l] = byL[L.l] || []).push(x));
    Object.entries(byL).forEach(([l, arr]) => {
      b.appendChild(h(`<div class="sec-h">${l} sesiyle (${arr.length} cümle)</div>`));
      const t = h(`<button class="tile" style="width:100%;text-align:left;padding:14px 18px"><div style="font-size:24px">${arr.slice(0, 3).map(esc).join(' ')}${arr.length > 3 ? ' …' : ''}</div></button>`);
      t.onclick = () => Nav.go(async () => {
        const st = screen(`${l} cümleleri`, { cls: 'stage' });
        const r = reader(st, arr, { mode: 'kelime' });
        await waitGo(st, 'Okudum, sorulara geç ➡️');
        r.remove();
        await this.sentenceProof(st, shuffle(arr).slice(0, 4));
        await celebrate(2, 'Cümleleri okudun!');
      });
      b.appendChild(t);
    });
  },

  /* kitaplık metinleri için otomatik okuma kanıtı soruları (boşluk doldurma + başlık) */
  autoQs(T, pool) {
    const qs = [];
    const cand = T.lines.filter(l => tokenize(l).filter(t => t.w).length >= 3);
    const words = l => tokenize(l).filter(t => t.w && t.w.length >= 3 && !/['’]/.test(t.w)).map(t => t.w);
    shuffle(cand).slice(0, 3).forEach(l => {
      const ws = words(l).slice(1); if (!ws.length) return;
      const w = pick(ws);
      const nd = needIdx(T.lines.join(' '));
      const inSent = words(l).map(trLower);
      const own = uniq(T.lines.flatMap(words)).filter(x => !inSent.includes(trLower(x)));
      const ok = x => trLower(x) !== trLower(w) && needIdx(x) <= nd && Math.abs(x.length - w.length) <= 3;
      const dis = uniq([...shuffle(own.filter(ok)), ...shuffle(pool.filter(ok))]).slice(0, 2);
      if (dis.length < 2) return;
      qs.push(['Boşluğa hangi kelime gelir?  “' + l.replace(new RegExp('(^|[^A-Za-zÇĞİÖŞÜçğıöşü])' + w.replace(/[.*+?^${}()|[\]\\]/g, '') + '(?![A-Za-zÇĞİÖŞÜçğıöşü])'), '$1 _____ ') + '”', w, dis]);
    });
    return qs;
  },
  texts() {
    const b = screen('Metinler');
    const mx = this.maxIdx();
    coach(b, 'Bir metin seç. Önce dinle, sonra kendin oku ve soruları cevapla.', 'Bir metin seç. Önce dinle, sonra kendin oku ve soruları cevapla.');
    const all = [];
    LETTERS.forEach((L, i) => { if (L.t) all.push({ T: L.t, id: 'ok:t:' + L.l, i, src: 'İlk Okuma Yazma Kitabı' }); if (L.t2) all.push({ T: L.t2, id: 'ok:t2:' + L.l, i, src: 'İlk Okuma Yazma Kitabı' }); });
    (typeof LIBRARY !== 'undefined' ? LIBRARY : []).forEach((T, k) => all.push({ T, id: 'ok:lib:' + k, i: needIdx(T.lines.join(' ') + ' ' + T.title), src: T.src }));
    EXTRA_TEXTS.forEach((T, k) => all.push({ T, id: 'ok:x:' + k, i: needIdx(T.lines.join(' ') + ' ' + T.title), src: 'Fıstık’ın okuma parçaları' }));
    const srcs = uniq(all.map(x => x.src));
    const pool = uniq(all.flatMap(x => x.T.lines.join(' ').split(/[^A-Za-zÇĞİÖŞÜçğıöşüâîû]+/)).filter(w => w.length >= 3));
    srcs.forEach(src => {
      const list = all.filter(x => x.src === src).sort((a, b) => a.i - b.i);
      const openN = list.filter(x => Store.s.unlockAll || x.i <= mx).length;
      b.appendChild(h(`<div class="sec-h">${esc(src)} <span class="note">(${openN}/${list.length} açık)</span></div>`));
      const g = h('<div class="grid"></div>'); b.appendChild(g);
      list.forEach(({ T, id, i }) => {
        const op = Store.s.unlockAll || i <= mx;
        const done = Store.isDone(id) || Store.d.adult[id];
        const t = h(`<button class="tile ${op ? '' : 'lock'}"><span class="badge">${done ? '⭐' : op ? '' : '🔒'}</span><div class="ti">📖</div><div class="tn">${esc(T.title)}</div><div class="ts">${op ? T.lines.length + ' satır' : esc(LETTERS[i].l + ' sesinden sonra')}</div></button>`);
        t.onclick = () => {
          if (!op) { say('Bu metni okumak için önce ' + letterSay(LETTERS[i].l) + ' sesini öğrenelim.'); return; }
          const TT = T.q ? T : Object.assign({}, T, { q: this.autoQs(T, pool) });
          Nav.go(async () => { const st = screen(T.title, { cls: 'stage' }); await this.stText(st, TT, id); await celebrate(3, 'Metni okudun ve anladın!'); });
        };
        g.appendChild(t);
      });
    });
  },

  async review() {
    const b = screen('Günün Tekrarı', { cls: 'stage' });
    const due = SRS.due('ok:', 8);
    const lp = LETTERS.slice(0, this.maxIdx() + 1);
    const sylPool = uniq(lp.flatMap(x => [...x.h2, ...x.h3]));
    const wPool = uniq(lp.flatMap(x => x.w)).map(wordPlain);
    const items = due.map(k => () => {
      const [, t, v] = k.split(':');
      if (t === 'l') return { text: '🔊 Dinle. Duyduğun harfe dokun.', speak: letterSay(v), options: [v, ...shuffle(lp.map(x => x.l).filter(x => x !== v)).slice(0, 3)].map(x => ({ html: x, v: x, speak: letterSay(x) })), answer: v, skill: 'harf', cls: 'txt', srsKey: k };
      if (t === 'h') return { text: '🔊 Dinle. Duyduğun heceye dokun.', speak: v, options: [v, ...shuffle(sylPool.filter(x => x !== v)).slice(0, 3)].map(x => ({ html: x, v: x, speak: x })), answer: v, skill: 'hece', cls: 'txt', srsKey: k };
      if (t === 'w') { const e = EMO[v]; return { text: e ? `<span class="qimg">${e}</span><br>Doğru kelimeyi oku.` : '🔊 Dinle ve doğru kelimeye dokun.', speak: e ? 'Resme bak. Doğru kelimeyi oku.' : v, options: [v, ...shuffle(wPool.filter(x => x !== v)).slice(0, 3)].map(x => ({ html: x, v: x, speak: x })), answer: v, skill: 'kelime', cls: 'txt', srsKey: k }; }
      const words = tokenize(v).filter(t => t.w).map(t => t.w);
      return { text: `<div class="read center" style="font-size:30px">${esc(v)}</div>Bu cümlede hangi kelime var?`, speak: 'Cümleyi oku. Bu cümlede hangi kelime var?', options: [words[0], ...shuffle(wPool.filter(x => !words.includes(x))).slice(0, 2)].map(x => ({ html: x, v: x, speak: x })), answer: words[0], skill: 'cumle', cls: 'txt', srsKey: k };
    });
    if (!items.length) { coach(b, 'Bugünlük tekrar yok!'); toPath(b); return; }
    const r = await runQuiz(b, items);
    await celebrate(r.rate > .7 ? 3 : 2, 'Günün tekrarını bitirdin!');
  }
};
