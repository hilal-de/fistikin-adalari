/* Müzik adası — MEB 1. sınıf Müzik Ders Kitabı (TYMM): Müzik Dili ve Müzik Kültürü temaları */
'use strict';
const NOTES = [['do', 261.63, '#e5484d'], ['re', 293.66, '#ff7a3d'], ['mi', 329.63, '#ffb020'], ['fa', 349.23, '#2fbf71'], ['sol', 392.0, '#14b8a6'], ['la', 440.0, '#2463eb'], ['si', 493.88, '#7c3aed'], ['do²', 523.25, '#d946ef']];
const SONGS = [
  { t: 'Leylek Leylek Havada', ytId: 'GxzqLOAbYpo', yt: 'Leylek Leylek Havada tekerleme çocuk şarkısı', k: 'Tekerleme', lines: ['Leylek leylek havada', 'Yumurtası tavada', 'Yumurtanın içi yok', 'Sarı kızın suçu yok', 'Leylek leylek lekirdek', 'Hani bana çekirdek', 'Çekirdeğin içi yok', 'Sarı kızın suçu yok'] },
  { t: 'Elim Elim Epelek', yt: 'Elim Elim Epelek sayışmaca', k: 'Sayışmaca', lines: ['Elim elim epelek', 'Elden çıkan topalak', 'Topalağın yarısı', 'Bit pirenin karısı', 'Adem budem sil bunu, süpür bunu, çıkar bunu', 'Bindim deve boynuna', 'Sürdüm Halep yoluna', 'Halep yolu bit pazar', 'İçinde ayı gezer'] },
  { t: 'Dandini Dandini Dastana', ytId: 'VosY7L4XvJQ', yt: 'Dandini Dandini Dastana ninni', k: 'Ninni', lines: ['Dandini dandini dastana', 'Danalar girmiş bostana', 'Kov bostancı danayı', 'Yemesin lahanayı', 'Dandini dandini danalı bebek', 'Elleri kolları kınalı bebek', 'Annesi babası çok sever', 'Uyusun da büyüsün nazlı bebek'] },
  { t: 'Şeftali Ağaçları', ytId: '7dkn1OAW27Q', yt: 'Şeftali Ağaçları Sinop türküsü', k: 'Türkü (Sinop)', lines: ['Şeftali ağaçları', 'Türlü çiçek başları', 'Yaktı yandırdı beni', 'Yarin hilal kaşları', 'Tin tin tinimini hanım', 'Seni seviyor canım'] },
  { t: 'Kâtibim', ytId: 'SymcEAeYGOw', yt: 'Üsküdara Gider İken Kâtibim türküsü', k: 'Türkü (İstanbul)', lines: ['Üsküdar’a gider iken aldı da bir yağmur', 'Kâtibimin setresi uzun, eteği çamur', 'Kâtip uykudan uyanmış gözleri mahmur', 'Kâtip benim ben kâtibin, el ne karışır', 'Kâtibime kolalı da gömlek ne güzel yaraşır'] }
];
const Muzik = {
  sections: [['🇹🇷', 'İstiklâl Marşı’nın Ögeleri', 'bayrak, saygı duruşu', 'anthem'], ['🌳', 'Doğadan ve Çevreden Sesler', 'doğal mı, yapay mı?', 'sounds'], ['🎚️', 'Sesin Özellikleri', 'ince-kalın, uzun-kısa…', 'props'], ['👏', 'Ritim Yankısı', 'dinle ve tekrar et', 'rhythm'], ['🎹', 'Renkli Ksilofon', 'do re mi', 'xylo'], ['🎤', 'Birlikte Söyleyelim', 'tekerleme, sayışmaca, ninni, türkü', 'songs'], ['🥁', 'Çalgıları Tanıyalım', 'vurmalı çalgılar', 'instr'], ['🎧', 'Dinleme ve Şarkı Kuralları', 'kulak ve ses sağlığı', 'rules']],
  home() {
    const b = screen('Müzik Adası');
    coach(b, 'Müzik = Ritim + Ezgi. Haydi sesleri keşfedelim!', 'Müzik, ritim ve ezgiden oluşur. Haydi sesleri keşfedelim.');
    const g = h('<div class="grid" style="margin-top:14px"></div>'); b.appendChild(g);
    this.sections.forEach(([i, n, s, k]) => { const t = h(`<button class="tile"><span class="badge">${Store.isDone('mz:' + k) ? '⭐' : ''}</span><div class="ti">${i}</div><div class="tn">${n}</div><div class="ts">${s}</div></button>`); t.onclick = () => { SFX.ac(); Nav.go(() => this[k]()); }; g.appendChild(t); });
  },
  done(k, r, t) { Store.markDone('mz:' + k); return celebrate(r && r.rate > .7 ? 3 : 2, t || 'Müzik çalışmasını bitirdin!'); },
  note(f, d = .5, type = 'triangle', v = .3) { SFX.tone(f, d, type, v); },
  async anthem() {
    const b = screen('İstiklâl Marşı’nın Ögeleri', { cls: 'stage' });
    const c = coach(b, 'Türk milletinin bağımsızlık sembolleri Türk bayrağı ve İstiklâl Marşı’dır. İstiklâl Marşı’nı yüzümüz bayrağa dönük, saygı duruşunda dinler ve söyleriz.', 'Türk milletinin bağımsızlık sembolleri Türk bayrağı ve İstiklal Marşıdır. İstiklal Marşını yüzümüz bayrağa dönük, saygı duruşunda dinler ve söyleriz.');
    b.appendChild(h('<div style="font-size:90px">🇹🇷 🧍</div>')); const yt = ytLink('İstiklal Marşı', 'İstiklâl Marşı’nı YouTube’da dinle', 'Y75Km7dlt94'); b.appendChild(yt);
    await c.spoken; await waitGo(b); c.remove(); $$('div[style*="font-size:90px"]', b).forEach(x => x.remove()); yt.remove();
    const r = await runQuiz(b, [
      () => ({ text: 'İstiklâl Marşı okunurken nasıl dururuz?', speak: 'İstiklal Marşı okunurken nasıl dururuz?', options: [['🧍 Saygı duruşunda', 'a'], ['🏃 Koşarak', 'b'], ['🪑 Oturup konuşarak', 'c']].map(([x, v]) => ({ html: x, v, speak: x.slice(2) })), answer: 'a', skill: 'mz1', cls: 'long', pics: true }),
      () => ({ text: 'Bayrağımızın kırmızı rengi neyi temsil eder?', speak: 'Bayrağımızın kırmızı rengi neyi temsil eder?', options: ['Şehitlerimizin kanını', 'Gül çiçeğini', 'Domatesi'].map(x => ({ html: x, v: x, speak: x })), answer: 'Şehitlerimizin kanını', skill: 'mz1', cls: 'long', pics: true }),
      () => ({ text: 'Bağımsızlık sembollerimiz hangileridir?', speak: 'Bağımsızlık sembollerimiz hangileridir?', options: ['Türk bayrağı ve İstiklâl Marşı', 'Top ve kale', 'Kalem ve defter'].map(x => ({ html: x, v: x, speak: x })), answer: 'Türk bayrağı ve İstiklâl Marşı', skill: 'mz1', cls: 'long', pics: true })
    ]);
    await this.done('anthem', r);
  },
  async sounds() {
    const b = screen('Doğadan ve Çevreden Sesler', { cls: 'stage' });
    const c = coach(b, 'Doğadan gelen seslere <b>doğal ses</b>, insanların yaptığı araçlardan gelen seslere <b>yapay ses</b> denir.', 'Doğadan gelen seslere doğal ses, insanların yaptığı araçlardan gelen seslere yapay ses denir.');
    await c.spoken; c.remove();
    const S = [['🐦', 'kuş cıvıltısı', 'doğal'], ['🌧️', 'yağmur sesi', 'doğal'], ['🌊', 'dalga sesi', 'doğal'], ['🐶', 'köpek havlaması', 'doğal'], ['⛈️', 'gök gürültüsü', 'doğal'], ['🚗', 'korna sesi', 'yapay'], ['⏰', 'çalar saat', 'yapay'], ['📱', 'telefon zili', 'yapay'], ['🚂', 'tren düdüğü', 'yapay'], ['🔔', 'okul zili', 'yapay']];
    const sh = shuffle(S), ex = [sh.find(x => x[2] === 'doğal'), sh.find(x => x[2] === 'yapay')];
    await learnCards(b, ex.map(([e, n, k]) => ({ pic: e, q: `<b>${esc(n)}</b>`, a: k === 'doğal' ? '<span class="oe">🌳</span>doğal ses' : '<span class="oe">🏭</span>yapay ses', say: `${n}. Bu ${k} bir ses. ${k === 'doğal' ? 'Doğadan gelir.' : 'İnsanların yaptığı bir araçtan gelir.'}` })), 'Önce örneklere bakalım');
    const r = await runQuiz(b, sh.filter(x => !ex.includes(x)).slice(0, 6).map(([e, n, k]) => () => ({ text: `<span class="qimg">${e}</span><br><b>${esc(n)}</b> doğal mı, yapay mı?`, speak: `${n}. Bu ses doğal mı, yapay mı?`, options: [{ html: '🌳<small>Doğal</small>', v: 'doğal', speak: 'doğal' }, { html: '🏭<small>Yapay</small>', v: 'yapay', speak: 'yapay' }], answer: k, skill: 'mzses', fixed: true, hint: 'Bu sesi doğa mı çıkarıyor, yoksa bir makine mi?' })));
    await this.done('sounds', r);
  },
  async props() {
    const b = screen('Sesin Özellikleri', { cls: 'stage' });
    const kinds = [
      ['ince', 'İnce ses', (a) => this.note(a ? 880 : 220, .6), 'Hangisi daha ince ses?'],
      ['kalın', 'Kalın ses', (a) => this.note(a ? 196 : 784, .6), 'Hangisi daha kalın ses?'],
      ['uzun', 'Uzun ses', (a) => this.note(440, a ? 1.4 : .25), 'Hangisi daha uzun ses?'],
      ['kısa', 'Kısa ses', (a) => this.note(440, a ? .2 : 1.3), 'Hangisi daha kısa ses?'],
      ['gürlü', 'Gürlü (yüksek) ses', (a) => this.note(523, .6, 'triangle', a ? .5 : .05), 'Hangisi daha gürlü ses?'],
      ['hızlı', 'Hızlı', (a) => { for (let i = 0; i < (a ? 8 : 3); i++) SFX.tone(660, .08, 'square', .12, i * (a ? .15 : .45)); }, 'Hangisi daha hızlı?']
    ];
    const c = coach(b, 'Kutulara dokun ve dinle. Sonra soruyu cevapla.', 'Kutulara dokun ve dinle. Sonra soruyu cevapla.');
    await c.spoken; c.remove();
    let ok = 0;
    for (const [k, nm, play, q] of shuffle(kinds)) {
      if (!document.body.contains(b)) return;
      const first = Math.random() < .5; // hedef ses 1. mi?
      const lr = h('<div class="row"><button class="go alt">🔊 1. ses</button><button class="go alt">🔊 2. ses</button></div>'); b.appendChild(lr);
      lr.children[0].onclick = () => play(first); lr.children[1].onclick = () => play(!first);
      (async () => { await sleep(900); lr.children[0].classList.add('glow'); play(first); await sleep(1700); lr.children[0].classList.remove('glow'); lr.children[1].classList.add('glow'); play(!first); await sleep(1500); lr.children[1].classList.remove('glow'); })();
      const r = await ask(b, { text: q, speak: q, options: [{ html: '1️⃣<small>1. ses</small>', v: 1, speak: 'birinci ses' }, { html: '2️⃣<small>2. ses</small>', v: 2, speak: 'ikinci ses' }], answer: first ? 1 : 2, fixed: true, skill: 'mzprop', noErrorless: true, sayWrong: false, hint: 'Mavi düğmelerle iki sesi de tekrar dinle.' });
      lr.remove();
      if (r.ind) ok++;
    }
    await this.done('props', { rate: ok / kinds.length });
  },
  async rhythm() {
    const b = screen('Ritim Yankısı', { cls: 'stage' });
    const c = coach(b, 'Ben davula vuracağım. Dinle, sonra sen aynısını çal!', 'Ben davula vuracağım. Dinle, sonra sen aynısını çal.');
    const drum = h('<button class="drum">🥁</button>'); b.appendChild(drum);
    const info = h('<div class="row" style="font-size:30px;min-height:40px"></div>'); b.appendChild(info);
    await c.spoken;
    const pats = [[0, 1], [0, 1, 2], [0, 1, 1.5, 2], [0, .5, 1, 2], [0, 1, 2, 2.5, 3], [0, .5, 1, 1.5, 2]];
    let ok = 0;
    for (let k = 0; k < 5; k++) {
      if (!document.body.contains(b)) return;
      const p = pats[Math.min(pats.length - 1, k + (ok > 2 ? 1 : 0))]; const beat = 450;
      let tries = 0, passed = false;
      while (!passed && tries < 3 && document.body.contains(b)) {
        c.set('👂 Dinle…'); drum.disabled = true; info.textContent = '';
        await sleep(400);
        for (let i = 0; i < p.length; i++) { await sleep(i ? (p[i] - p[i - 1]) * beat : 0); SFX.tone(140, .18, 'sine', .6); SFX.tone(90, .25, 'triangle', .4); drum.classList.add('on'); setTimeout(() => drum.classList.remove('on'), 120); info.textContent += '👏'; }
        await sleep(500); info.textContent = '';
        c.set('🥁 Şimdi sen çal!'); drum.disabled = false; say('Şimdi sen çal.', { rate: 1.2 });
        const taps = [];
        await new Promise(res => {
          let to; drum.onclick = () => { taps.push(performance.now()); SFX.tone(140, .18, 'sine', .6); info.textContent += '👏'; clearTimeout(to); to = setTimeout(res, 1600); if (taps.length >= p.length + 3) res(); };
          to = setTimeout(res, 6000);
        });
        drum.onclick = null;
        /* doğru vuruş sayısı ve yaklaşık aralıklar */
        let good = taps.length === p.length;
        if (good && p.length > 1) { const t0 = taps[0], unit = (taps[taps.length - 1] - t0) / (p[p.length - 1] || 1); good = p.every((x, i) => Math.abs((taps[i] - t0) / unit - x) < .45); }
        tries++;
        if (good) { passed = true; if (tries === 1) ok++; SFX.ok(); await say(pick(PRAISE)); }
        else { SFX.no(); await say(taps.length !== p.length ? `Ben ${numWord(p.length)} kez vurdum, sen ${numWord(taps.length)} kez vurdun. Bir daha dinle.` : 'Vuruş sayısı doğru! Hızına dikkat et, bir daha dinle.'); }
      }
    }
    await this.done('rhythm', { rate: ok / 5 }, 'Ritim ustası oldun!');
  },
  xylo() {
    const b = screen('Renkli Ksilofon', { cls: 'stage' });
    coach(b, 'Çubuklara dokun ve çal! Sonra ışıklı çubukları takip ederek şarkı çal.', 'Çubuklara dokun ve çal. Sonra ışıklı çubukları takip ederek şarkı çal.');
    const x = h(`<div class="xylo">${NOTES.map(([n, f, col], i) => `<button data-i="${i}" style="background:${col};height:${220 - i * 14}px">${n}</button>`).join('')}</div>`); b.appendChild(x);
    const bars = $$('button', x);
    let expect = null;
    bars.forEach((bt, i) => bt.onclick = () => { this.note(NOTES[i][1], .7, 'sine', .35); bt.classList.add('on'); setTimeout(() => bt.classList.remove('on'), 160); if (expect) expect(i); });
    const melodies = [['Do-re-mi merdiveni', [0, 1, 2, 3, 4, 5, 6, 7]], ['Geri iniyoruz', [7, 6, 5, 4, 3, 2, 1, 0]], ['Daha Dün Annemizin (ezgi)', [4, 2, 2, 3, 1, 1, 0, 1, 2, 3, 4, 4, 4]]];
    const row = h('<div class="row"></div>'); b.appendChild(row);
    melodies.forEach(([n, seq]) => {
      const bt = h(`<button class="chip">🎵 ${esc(n)}</button>`); row.appendChild(bt);
      bt.onclick = async () => {
        say(n + '. Işıklı çubuğa dokun.');
        for (const k of seq) {
          bars[k].classList.add('glow');
          await new Promise(res => { expect = i => { if (i === k) { expect = null; res(); } else { SFX.no(); say('Işıklı çubuğa dokun.'); } }; });
          bars[k].classList.remove('glow');
        }
        SFX.win(); Store.markDone('mz:xylo'); say(pick(PRAISE) + ' Şarkıyı çaldın!');
      };
    });
    doneBtn(b, 'Ksilofon çaldın!', 1);
  },
  songs() {
    const b = screen('Birlikte Söyleyelim');
    coach(b, 'Bir tekerleme, sayışmaca, ninni ya da türkü seç. Önce sözleri dinle, sonra her hecede alkışla!', 'Bir tekerleme, sayışmaca, ninni ya da türkü seç. Önce sözleri dinle, sonra her hecede alkışla.');
    const g = h('<div class="grid" style="margin-top:12px"></div>'); b.appendChild(g);
    SONGS.forEach((S, k) => { const t = h(`<button class="tile"><span class="badge">${Store.isDone('mz:song' + k) ? '⭐' : ''}</span><div class="ti">🎤</div><div class="tn">${esc(S.t)}</div><div class="ts">${esc(S.k)}</div></button>`); t.onclick = () => Nav.go(() => this.song(S, k)); g.appendChild(t); });
    b.appendChild(h('<p class="note" style="text-align:center;margin-top:14px">Sözler MEB Müzik 1. Sınıf Ders Kitabı’ndaki anonim halk eserlerindendir.</p>'));
  },
  song(S, k) {
    const b = screen(S.t, { cls: 'stage' });
    coach(b, 'Önce dinle. Sonra “Ritimle söyle” düğmesine bas: her hece yanınca bir alkış yap!', 'Önce dinle. Sonra ritimle söyle düğmesine bas. Her hece yanınca bir alkış yap.');
    b.appendChild(ytLink(S.yt || S.t, 'Şarkıyı YouTube’da dinle', S.ytId));
    const r = reader(b, S.lines, { title: S.t, mode: 'akici', center: true, rec: true, rate: 1.15, gap: 120 });
    const row = h('<div class="row"><button class="go alt">👏 Ritimle söyle</button></div>'); b.appendChild(row);
    row.firstChild.onclick = async () => {
      TTS.stop(); const g = ++TTS.gen;
      for (const w of r.words) {
        for (const s of w.syls) { if (g !== TTS.gen || !document.body.contains(b)) return; s.classList.add('on'); SFX.tone(150, .12, 'triangle', .4); await sleep(380); s.classList.remove('on'); }
      }
      Store.markDone('mz:song' + k); Store.markDone('mz:songs'); SFX.win(); say(pick(PRAISE));
    };
    doneBtn(b, 'Şarkıyı söyledin!', 1);
  },
  async instr() {
    const b = screen('Çalgıları Tanıyalım', { cls: 'stage' });
    const I = [['🥁', 'davul', 'vurmalı'], ['🪘', 'darbuka', 'vurmalı'], ['🔔', 'zil', 'vurmalı'], ['🎸', 'gitar', 'telli'], ['🎻', 'keman', 'telli'], ['🎺', 'trompet', 'üflemeli'], ['🪈', 'kaval', 'üflemeli'], ['🎹', 'piyano', 'tuşlu']];
    const c = coach(b, 'Ritim veren vurmalı çalgılar: davul, darbuka, def, zil, kaşık… Onlara vurarak ses çıkarırız.', 'Ritim veren vurmalı çalgılar davul, darbuka, def, zil ve kaşıktır. Onlara vurarak ses çıkarırız.');
    await c.spoken; c.remove();
    const vur = I.filter(x => x[2] === 'vurmalı'), oth = I.filter(x => x[2] !== 'vurmalı');
    const items = [];
    for (let i = 0; i < 3; i++) items.push(() => { const a = pick(vur); return { text: 'Hangisi vurmalı çalgıdır?', speak: 'Hangisi vurmalı çalgıdır?', options: [a, ...shuffle(oth).slice(0, 2)].map(([e, n]) => ({ html: `${e}<small>${n}</small>`, v: n, speak: n })), answer: a[1], skill: 'cal' }; });
    shuffle(I).slice(0, 3).forEach(([e, n]) => items.push(() => ({ text: `<span class="qimg">${e}</span><br>Bu çalgının adı ne?`, speak: 'Bu çalgının adı ne?', options: [n, ...shuffle(I.filter(x => x[1] !== n)).slice(0, 2).map(x => x[1])].map(x => ({ html: x, v: x, speak: x })), answer: n, skill: 'cal2', cls: 'long' })));
    await learnCards(b, I.map(([e, n, t]) => ({ pic: e, q: `<b>${esc(n)}</b>`, a: `${esc(t)} çalgı`, say: `Bu ${n}. ${t} bir çalgı.` })), 'Önce çalgıları tanıyalım');
    const r = await runQuiz(b, items); await this.done('instr', r);
  },
  async rules() {
    const b = screen('Dinleme ve Şarkı Kuralları', { cls: 'stage' });
    const R = [['🎧', 'Müziği nasıl dinlemeliyiz?', 'Çok yüksek olmayan sesle', ['Kulağımızı acıtacak kadar yüksek', 'Komşuları rahatsız ederek']], ['🚌', 'Otobüste müzik dinlerken ne kullanırız?', 'Kulaklık', ['Hoparlör', 'Davul']], ['🎤', 'Şarkı söylerken nasıl dururuz?', 'Dik dururuz', ['Kamburlaşırız', 'Yere uzanırız']], ['🗣️', 'Şarkıyı nasıl söyleriz?', 'Bağırmadan, nefesimizi doğru kullanarak', ['Bağırarak', 'Hiç nefes almadan']], ['🎭', 'Konserde nasıl dinleriz?', 'Sessizce', ['Konuşarak', 'Telefonla oynayarak']]];
    await learnCards(b, R.map(([e, q, a]) => ({ pic: e, q: esc(q), a: aPic(a), say: `${q} ${a}` })), 'Önce kuralları öğrenelim');
    const r = await runQuiz(b, R.map(([e, q, a, d]) => () => ({ pics: true, text: `<span class="qimg">${e}</span><br><b>${esc(q)}</b>`, speak: q, options: [a, ...d].map(x => ({ html: esc(x), v: x, speak: x })), answer: a, skill: 'kural', cls: 'long' })));
    await this.done('rules', r);
  }
};
