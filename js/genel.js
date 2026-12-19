/* Genel Kültür adası — WISC-R alt alanlarını (genel bilgi, benzerlikler, aritmetik muhakeme, sözcük bilgisi,
   kavrama, resim düzenleme) temel alan ÖZGÜN, yaşa uygun sorular. Gerçek test maddeleri kullanılmamıştır. */
'use strict';
/* BENZERLİKLER: [a, emojiA, b, emojiB, doğru (üst kavram), kısmi/somut cevap, yanlış cevap, düzey] */
const SIM = [
  ['elma', '🍎', 'muz', '🍌', 'İkisi de meyve', 'İkisi de sarı', 'İkisi de oyuncak', 1],
  ['kedi', '🐱', 'köpek', '🐶', 'İkisi de hayvan', 'İkisi de evde uyur', 'İkisi de bitki', 1],
  ['araba', '🚗', 'otobüs', '🚌', 'İkisi de taşıt', 'İkisi de kırmızı', 'İkisi de meyve', 1],
  ['gömlek', '👕', 'pantolon', '👖', 'İkisi de giysi', 'İkisi de mavi', 'İkisi de yiyecek', 1],
  ['masa', '🪑', 'dolap', '🗄️', 'İkisi de eşya (mobilya)', 'İkisi de odada durur', 'İkisi de hayvan', 1],
  ['domates', '🍅', 'havuç', '🥕', 'İkisi de sebze', 'İkisi de turuncu', 'İkisi de giysi', 1],
  ['gül', '🌹', 'lale', '🌷', 'İkisi de çiçek', 'İkisi de kırmızı', 'İkisi de taşıt', 1],
  ['kırmızı', '🟥', 'mavi', '🟦', 'İkisi de renk', 'İkisi de kare', 'İkisi de hayvan', 1],
  ['kartal', '🦅', 'serçe', '🐦', 'İkisi de kuş', 'İkisi de ağaçta durur', 'İkisi de balık', 1],
  ['davul', '🥁', 'gitar', '🎸', 'İkisi de çalgı', 'İkisi de ses çıkarır', 'İkisi de yiyecek', 1],
  ['top', '⚽', 'bebek', '🧸', 'İkisi de oyuncak', 'İkisi de yuvarlak', 'İkisi de hayvan', 1],
  ['kaşık', '🥄', 'çatal', '🍴', 'İkisiyle de yemek yeriz', 'İkisi de parlak', 'İkisiyle de yazı yazarız', 2],
  ['kalem', '✏️', 'tebeşir', '🖍️', 'İkisiyle de yazı yazarız', 'İkisi de uzun', 'İkisini de yeriz', 2],
  ['uçak', '✈️', 'helikopter', '🚁', 'İkisi de havada uçan taşıt', 'İkisi de büyük', 'İkisi de denizde yüzer', 2],
  ['gemi', '🚢', 'kayık', '🛶', 'İkisi de denizde giden taşıt', 'İkisi de ahşaptır', 'İkisi de uçar', 2],
  ['süt', '🥛', 'su', '💧', 'İkisi de içecek', 'İkisi de bardakta durur', 'İkisi de giyilir', 2],
  ['ayakkabı', '👟', 'çorap', '🧦', 'İkisi de ayağa giyilir', 'İkisinin de bağı var', 'İkisi de başa takılır', 2],
  ['makas', '✂️', 'bıçak', '🔪', 'İkisi de keser', 'İkisi de mutfakta', 'İkisi de yazı yazar', 2],
  ['göz', '👁️', 'kulak', '👂', 'İkisi de duyu organı', 'İkisi de başta', 'İkisi de ayakta', 2],
  ['doktor', '🧑‍⚕️', 'öğretmen', '🧑‍🏫', 'İkisi de meslek', 'İkisi de önlük giyer', 'İkisi de hayvan', 2],
  ['buzdolabı', '🧊', 'fırın', '🔥', 'İkisi de mutfakta kullanılan elektrikli eşya', 'İkisi de beyaz', 'İkisi de giyilir', 2],
  ['yağmur', '🌧️', 'kar', '❄️', 'İkisi de gökten yağar (hava olayı)', 'İkisi de soğuk', 'İkisi de yenir', 2],
  ['Ay', '🌙', 'Güneş', '☀️', 'İkisi de gökyüzünde', 'İkisi de sarı', 'İkisi de denizde', 2],
  ['ekmek', '🍞', 'peynir', '🧀', 'İkisi de yiyecek', 'İkisi de kahvaltıda', 'İkisi de giysi', 2],
  ['saat', '⌚', 'takvim', '📅', 'İkisi de zamanı gösterir', 'İkisi de duvarda asılır', 'İkisi de yenir', 3],
  ['sevinç', '😄', 'üzüntü', '😢', 'İkisi de duygu', 'İkisi de yüzde görünür', 'İkisi de renk', 3],
  ['kitap', '📕', 'gazete', '📰', 'İkisi de okunur', 'İkisi de kâğıttan', 'İkisi de çalınır', 3],
  ['bir', '1️⃣', 'beş', '5️⃣', 'İkisi de sayı', 'İkisi de yazılır', 'İkisi de harf', 3],
  ['yaz', '🏖️', 'kış', '⛄', 'İkisi de mevsim', 'İkisinde de tatil olur', 'İkisi de gün', 3],
  ['pazartesi', '📆', 'cuma', '🗓️', 'İkisi de haftanın günü', 'İkisinde de okul var', 'İkisi de ay', 3],
  ['dağ', '⛰️', 'göl', '🏞️', 'İkisi de doğadaki yeryüzü şekli', 'İkisi de büyük', 'İkisi de ev eşyası', 3],
  ['telefon', '📱', 'mektup', '✉️', 'İkisiyle de haberleşiriz', 'İkisi de cepte durur', 'İkisiyle de yemek yeriz', 3],
  ['tuz', '🧂', 'şeker', '🍬', 'İkisi de yemeğe tat verir', 'İkisi de beyaz', 'İkisi de içilir', 3],
  ['arı', '🐝', 'kelebek', '🦋', 'İkisi de böcek', 'İkisi de çiçeğe konar', 'İkisi de balık', 3],
  ['ağaç', '🌳', 'çimen', '🌱', 'İkisi de bitki (canlı)', 'İkisi de yeşil', 'İkisi de taş', 3]
];
/* hangisi farklı? [üç aynı türden, bir farklı, kavram] */
const ODD = [[['🍎', '🍌', '🍇'], '🚗', 'meyve'], [['🐶', '🐱', '🐰'], '🌹', 'hayvan'], [['🚗', '🚌', '🚲'], '🍕', 'taşıt'], [['👕', '👖', '🧦'], '🥕', 'giysi'], [['🥕', '🍅', '🥦'], '⚽', 'sebze'], [['🥁', '🎸', '🎹'], '🍞', 'çalgı'], [['🔴', '🔵', '🟢'], '🐟', 'renk'], [['✏️', '🖍️', '🖊️'], '🍌', 'yazı aracı'], [['🐟', '🐬', '🐙'], '🐫', 'denizde yaşayan'], [['☀️', '🌙', '⭐'], '🪑', 'gökyüzünde olan']];
/* sözcük bilgisi: [sözcük, emoji, doğru tanım, yanlış tanımlar] */
const VOCAB = [
  ['şemsiye', '☂️', 'Yağmurdan korunmak için kullanılır.', ['Çorba içmek için kullanılır.', 'Ayağa giyilir.']],
  ['bisiklet', '🚲', 'Pedal çevirerek sürülen iki tekerlekli taşıt.', ['Uçan bir kuş.', 'Bir meyve.']],
  ['saat', '⌚', 'Zamanı gösteren araç.', ['Saçı tarayan araç.', 'Bir hayvan.']],
  ['cüzdan', '👛', 'İçine para konulan küçük çanta.', ['Kafaya takılan şapka.', 'Bir çiçek.']],
  ['merdiven', '🪜', 'Yukarı çıkmak için kullanılan basamaklar.', ['Yemek pişirilen kap.', 'Bir oyuncak bebek.']],
  ['termometre', '🌡️', 'Sıcaklığı ölçen araç.', ['Uzunluğu ölçen araç.', 'Çalgı.']],
  ['itfaiyeci', '🧑‍🚒', 'Yangınları söndüren kişi.', ['Ekmek yapan kişi.', 'Saç kesen kişi.']],
  ['kütüphane', '🏛️', 'Kitapların bulunduğu ve okunduğu yer.', ['Yemek yenen yer.', 'Araba tamir edilen yer.']],
  ['yastık', '🛏️', 'Uyurken başımızı koyduğumuz şey.', ['Yazı yazdığımız şey.', 'Ayağa giydiğimiz şey.']],
  ['cesur', '🦁', 'Korkmadan doğru olanı yapan.', ['Çok uyuyan.', 'Hiç konuşmayan.']],
  ['paylaşmak', '🤝', 'Bir şeyi başkalarıyla birlikte kullanmak.', ['Bir şeyi saklamak.', 'Bir şeyi kırmak.']],
  ['ada', '🏝️', 'Dört yanı suyla çevrili kara parçası.', ['Çok yüksek bir dağ.', 'Bir tür yemek.']]
];
/* kavrama (sosyal muhakeme) */
const COMP = [
  ['Elini kessen ne yaparsın?', '🩹', 'Büyüğüme söyler, yarayı temizletirim.', ['Hiçbir şey yapmam.', 'Saklarım, kimseye söylemem.']],
  ['Arkadaşının oyuncağını kırarsan ne yaparsın?', '🧸', 'Özür dilerim, düzeltmeye çalışırım.', ['Kaçarım.', 'Gülerim.']],
  ['Dışarı çıkınca yağmur yağıyorsa ne yaparsın?', '🌧️', 'Şemsiye ya da yağmurluk alırım.', ['Güneş gözlüğü takarım.', 'Ayakkabımı çıkarırım.']],
  ['Markette annenden ayrılıp kaybolursan ne yaparsın?', '🛒', 'Kasadaki görevliye söylerim, olduğum yerde beklerim.', ['Tek başıma eve giderim.', 'Tanımadığım biriyle giderim.']],
  ['Neden dişlerimizi fırçalarız?', '🪥', 'Dişlerimiz sağlıklı kalsın diye.', ['Diş fırçası bitsin diye.', 'Uykumuz gelsin diye.']],
  ['Neden trafik ışıklarına uyarız?', '🚦', 'Kaza olmasın, güvende olalım diye.', ['Işıklar güzel olduğu için.', 'Yorulmak için.']],
  ['Yere çöp atan birini görürsen ne yaparsın?', '🗑️', 'Kibarca çöp kutusuna atmasını söylerim.', ['Ben de atarım.', 'Çöpleri tekmelerim.']],
  ['Neden kitap okuruz?', '📚', 'Yeni şeyler öğrenmek ve eğlenmek için.', ['Kitaplar ağır olsun diye.', 'Uyumamak için.']]
];
/* genel bilgi */
const INFO = [
  ['Bir haftada kaç gün vardır?', '📅', '7', ['5', '10']], ['Kedinin kaç bacağı vardır?', '🐱', '4', ['2', '6']], ['Kuşların vücudu neyle örtülüdür?', '🐦', 'tüy', ['pul', 'kabuk']],
  ['Bir yılda kaç mevsim vardır?', '🍂', '4', ['2', '12']], ['Balıklar nerede yaşar?', '🐟', 'suda', ['ağaçta', 'çölde']], ['Arılar ne yapar?', '🐝', 'bal', ['süt', 'yumurta']],
  ['Ekmeği kim yapar?', '🍞', 'fırıncı', ['doktor', 'pilot']], ['Hasta olunca kime gideriz?', '🤒', 'doktora', ['berbere', 'manava']], ['Kardan adam hangi mevsimde yapılır?', '⛄', 'kışın', ['yazın', 'ilkbaharda']],
  ['Gökkuşağı ne zaman çıkar?', '🌈', 'yağmurdan sonra güneş açınca', ['gece yarısı', 'kar yağarken hep']], ['Örümceğin kaç bacağı vardır?', '🕷️', '8', ['4', '6']], ['Ellerimizde toplam kaç parmak vardır?', '🖐️', '10', ['5', '20']],
  ['Hangi hayvan süt verir?', '🐄', 'inek', ['kartal', 'balık']], ['Güneş nereden doğar?', '🌅', 'doğudan', ['batıdan', 'denizden hiç']], ['Türkiye’nin başkenti neresidir?', '🏛️', 'Ankara', ['İstanbul', 'Antalya']]
];
/* aritmetik muhakeme (sözel problemler) */
const ARITH = [
  ['Ali’nin 3 elması vardı. Annesi 2 elma daha verdi. Kaç elması oldu?', '🍎', 5], ['Ağaçta 5 kuş vardı. 2 kuş uçtu. Kaç kuş kaldı?', '🐦', 3],
  ['Elif’in 4 kalemi var. Ayşe’nin de 4 kalemi var. İkisinin toplam kaç kalemi var?', '✏️', 8], ['Bir tabakta 6 kurabiye vardı. 6’sı da yendi. Kaç kurabiye kaldı?', '🍪', 0],
  ['2 kedinin toplam kaç kulağı vardır?', '🐱', 4], ['Bir masanın 4 ayağı var. 2 masanın kaç ayağı vardır?', '🪑', 8],
  ['Can’ın 10 lirası vardı. 3 liralık simit aldı. Kaç lirası kaldı?', '🥯', 7], ['Sepette 7 yumurta vardı. 1 tanesi kırıldı. Kaç sağlam yumurta kaldı?', '🥚', 6]
];
/* resim düzenleme (olay sırası) */
const ORDERS = [[['🥚', '🐣', '🐥', '🐔'], 'Yumurtadan tavuğa'], [['🌱', '🌿', '🌳', '🍎'], 'Fidandan meyveye'], [['🛁', '🧼', '🚿', '🧺'], 'Banyo'], [['🌑', '🌒', '🌓', '🌕'], 'Ay büyüyor'], [['🐛', '🛌', '🦋'], 'Tırtıldan kelebeğe'], [['🥣', '🥄', '😋'], 'Yemek zamanı']];

const Genel = {
  sections: [['🔗', 'Benzerlikler', 'İkisi nasıl benzer?', 'sim', true], ['🧺', 'Hangisi Farklı?', 'Grupları tanı', 'odd'], ['💡', 'Genel Bilgi', 'Dünyayı tanı', 'info'], ['📖', 'Sözcük Bilgisi', 'Bu ne demek?', 'vocab'], ['🤔', 'Ne Yapmalı?', 'Düşün ve karar ver', 'comp'], ['🧮', 'Akıl Yürütme', 'Sözel problemler', 'arith'], ['🎞️', 'Sıraya Koy', 'Önce ne oldu?', 'order']],
  home() {
    const b = screen('Genel Kültür Adası');
    coach(b, 'Düşünme oyunları! En önemli oyunumuz: Benzerlikler.', 'Düşünme oyunlarına hoş geldin. En önemli oyunumuz benzerlikler.');
    const g = h('<div class="grid" style="margin-top:14px"></div>'); b.appendChild(g);
    this.sections.forEach(([i, n, s, k, big]) => {
      const t = h(`<button class="tile" ${big ? 'style="grid-column:1/-1"' : ''}><span class="badge">${Store.isDone('gk:' + k) ? '⭐' : ''}</span><div class="ti">${i}</div><div class="tn">${n}</div><div class="ts">${s}</div></button>`);
      t.onclick = () => Nav.go(() => k === 'sim' ? this.simHome() : this[k]()); g.appendChild(t);
    });
    b.appendChild(h('<p class="note" style="text-align:center;margin-top:16px">Sorular bu uygulama için özgün olarak hazırlanmıştır; herhangi bir testin maddesi değildir.</p>'));
  },
  simHome() {
    const b = screen('Benzerlikler');
    coach(b, 'İki şeyin nasıl benzediğini bulmak süper bir düşünme becerisi! Önce öğren, sonra oyna.', 'İki şeyin nasıl benzediğini bulmak süper bir düşünme becerisi. Önce öğren, sonra oyna.');
    const g = h('<div class="grid" style="margin-top:14px"></div>'); b.appendChild(g);
    [['🎓', 'Nasıl düşünürüz?', 'Fıstık gösteriyor', () => this.simTeach()], ['1️⃣', 'Düzey 1', 'Somut gruplar', () => this.sim(1)], ['2️⃣', 'Düzey 2', 'Ne işe yarar?', () => this.sim(2)], ['3️⃣', 'Düzey 3', 'Daha soyut', () => this.sim(3)], ['🧩', 'Grubu bul', 'Hangisi bu gruba girer?', () => this.simGroup()]].forEach(([i, n, s, f], k) => {
      const t = h(`<button class="tile"><span class="badge">${k && Store.isDone('gk:sim' + k) ? '⭐' : ''}</span><div class="ti">${i}</div><div class="tn">${n}</div><div class="ts">${s}</div></button>`); t.onclick = () => Nav.go(f); g.appendChild(t);
    });
  },
  /* model olma: düşünme adımlarını sesli göster */
  async simTeach() {
    const b = screen('Nasıl düşünürüz?', { cls: 'stage' });
    const ex = [SIM[0], SIM[11], SIM[25]];
    for (const [a, ea, bb, eb, ans] of ex) {
      if (!document.body.contains(b)) return;
      const card = h(`<div class="card"><div style="font-size:80px">${ea} <span style="font-size:40px">ve</span> ${eb}</div><div style="font-size:26px">${esc(a)} ve ${esc(bb)}</div></div>`); b.appendChild(card);
      const steps = [`${a} ve ${bb}. Nasıl benzerler?`, 'Önce kendime soruyorum: İkisi de ne çeşit şeyler?', 'Sonra soruyorum: İkisi de ne işe yarar, nerede bulunur?', `Buldum! ${ans}.`];
      const c = coach(b, '', null, { silent: true });
      for (const s of steps) { c.set(esc(s)); await say(s); await sleep(400); }
      card.appendChild(h(`<p style="font-size:24px;color:var(--ok)"><b>${esc(ans)}</b></p>`));
      await waitGo(b); card.remove(); c.remove();
    }
    const c = coach(b, 'İpucu: Renk ya da şekil değil, <b>ne olduklarını</b> düşün!', 'İpucu: renk ya da şekil değil, ne olduklarını düşün.'); await c.spoken;
    await waitGo(b, 'Oyuna geç ➡️'); if (document.body.contains(b)) { Nav.stack.pop(); Nav.go(() => this.sim(1)); }
  },
  async sim(lvl) {
    const b = screen('Benzerlikler – Düzey ' + lvl, { cls: 'stage' });
    const list = shuffle(SIM.filter(x => x[7] === lvl)).slice(0, 8);
    await learnCards(b, list.map(([a, ea, bb, eb, ans]) => ({ pic: `${ea} ${eb}`, q: `${esc(a)} ile ${esc(bb)}`, a: aPic(ans), say: `${a} ile ${bb}. ${ans}.` })), 'Önce benzerlikleri öğrenelim');
    const r = await runQuiz(b, list.map(([a, ea, bb, eb, ans, part, wrong]) => () => ({
      text: `<div style="font-size:70px">${ea} ${eb}</div><b>${esc(a)}</b> ile <b>${esc(bb)}</b> nasıl benzer?`, speak: `${a} ile ${bb} nasıl benzer?`,
      options: [ans, part, wrong].map(x => ({ html: esc(x), v: x, speak: x })), answer: ans, fixed: false, maxOpts: 3, cls: 'long', skill: 'benzer' + lvl, pics: true,
      hint: 'İkisi de ne çeşit şeyler? Renklerini değil, ne olduklarını düşün.', hint2: 'İkisini de nerede bulursun, ne işe yararlar?', modelSay: `${a} ve ${bb}: ${ans}. Bu cevaba dokun.`,
      after: async (btn, p) => { if (p === 0) return; }
    })));
    Store.markDone('gk:sim' + lvl); Store.markDone('gk:sim');
    await celebrate(r.rate > .7 ? 3 : 2, 'Benzerlikleri buldun!');
  },
  async simGroup() {
    const b = screen('Grubu bul', { cls: 'stage' });
    const groups = { meyve: ['🍎', '🍌', '🍇', '🍓', '🍐'], hayvan: ['🐶', '🐱', '🐄', '🐴', '🐰'], taşıt: ['🚗', '🚌', '🚲', '✈️', '🚢'], giysi: ['👕', '👖', '🧦', '🧥', '👗'], sebze: ['🥕', '🍅', '🥦', '🌽', '🥒'], çalgı: ['🥁', '🎸', '🎹', '🎺', '🎻'], kuş: ['🦅', '🐦', '🦉', '🦆', '🦜'], içecek: ['🥛', '🧃', '🍵', '💧', '☕'] };
    const keys = Object.keys(groups);
    const items = shuffle(keys).slice(0, 8).map(k => () => {
      const ans = pick(groups[k]); const others = shuffle(keys.filter(x => x !== k)).slice(0, 2).map(x => pick(groups[x]));
      return { text: `<div style="font-size:30px">${groups[k].filter(x => x !== ans).slice(0, 3).join(' ')} …</div>Bu grup: <b>${k}</b>. Hangisi bu gruba girer?`, speak: `Bu grup ${k} grubu. Hangisi bu gruba girer?`, options: [ans, ...others].map(e => ({ html: `<span class="oe">${e}</span><span class="ot" style="font-size:20px">${esc(EMO_NAME[e] || '')}</span>`, v: e, speak: EMO_NAME[e] || '' })), answer: ans, skill: 'grup' };
    });
    const r = await runQuiz(b, items); Store.markDone('gk:sim4'); await celebrate(r.rate > .7 ? 3 : 2, 'Grupları buldun!');
  },
  async odd() {
    const b = screen('Hangisi Farklı?', { cls: 'stage' });
    const set = shuffle(ODD).slice(0, 8);
    const nm = e => EMO_NAME[e] || '';
    await learnCards(b, set.slice(0, 2).map(([same, diff, cat]) => ({ pic: `${same.join(' ')} ${diff}`, q: `${same.map(nm).join(', ')}: üçü de <b>${esc(cat)}</b>.`, a: `<span class="oe">${diff}</span>${esc(nm(diff))} ${esc(cat)} değil`, say: `${same.map(nm).join(', ')}. Üçü de ${cat}. ${nm(diff)} ${cat} değil. Farklı olan ${nm(diff)}.` })), 'Önce nasıl bulunur, öğrenelim');
    const r = await runQuiz(b, set.map(([same, diff, cat]) => () => ({ text: 'Hangisi diğerlerinden farklı?', speak: 'Hangisi diğerlerinden farklı?', options: shuffle([...same, diff]).map(e => ({ html: `<span class="oe">${e}</span><span class="ot" style="font-size:20px">${esc(nm(e))}</span>`, v: e, speak: nm(e) })), answer: diff, skill: 'farkli', fixed: true, hint: `Üç tanesi ${cat}. Hangisi ${cat} değil?`, modelSay: `Diğerleri ${cat}, bu değil. Buna dokun.` })));
    Store.markDone('gk:odd'); await celebrate(r.rate > .7 ? 3 : 2, 'Farklı olanı buldun!');
  },
  async qa(k, data, title) {
    const b = screen(title, { cls: 'stage' });
    const set = shuffle(data).slice(0, 8);
    await learnCards(b, set.map(([q, e, a]) => ({ pic: e, q: esc(q), a: aPic(a), say: `${q} ${a}` })));
    const r = await runQuiz(b, set.map(([q, e, a, d]) => () => ({ pics: true, text: `<span class="qimg">${e}</span><br><b>${esc(q)}</b>`, speak: q, options: [a, ...d].map(x => ({ html: esc(x), v: x, speak: x })), answer: a, skill: 'gk' + k, cls: 'long', maxOpts: 3 })));
    Store.markDone('gk:' + k); await celebrate(r.rate > .7 ? 3 : 2, 'Harika düşündün!');
  },
  info() { return this.qa('info', INFO, 'Genel Bilgi'); },
  comp() { return this.qa('comp', COMP, 'Ne Yapmalı?'); },
  vocab() { return this.qa('vocab', VOCAB.map(([w, e, a, d]) => [`“${w}” ne demek?`, e, a, d]), 'Sözcük Bilgisi'); },
  async arith() {
    const b = screen('Akıl Yürütme', { cls: 'stage' });
    const all = shuffle(ARITH), ex = all.slice(0, 2), qs = all.slice(2, 10);
    await learnCards(b, ex.map(([q, e, a]) => ({ pic: e, q: esc(q), a: `<span class="oe">${a ? e.repeat(Math.min(a, 10)) : '∅'}</span>Cevap: ${a}`, say: `${q} Resimleri sayalım. Cevap ${numWord(a)}.` })), 'Önce birlikte çözelim');
    const r = await runQuiz(b, qs.map(([q, e, a]) => () => ({ pics: true, text: `<span class="qimg">${e}</span><br><b>${esc(q)}</b>`, speak: q, options: nOpts(a, 12, 3), answer: a, skill: 'gkarith', cls: 'txt', hint: 'Parmaklarınla say. Arttı mı, azaldı mı?' })));
    Store.markDone('gk:arith'); await celebrate(r.rate > .7 ? 3 : 2, 'Problemleri çözdün!');
  },
  async order() {
    const b = screen('Sıraya Koy', { cls: 'stage' });
    for (const [seq, name] of shuffle(ORDERS).slice(0, 5)) { if (!document.body.contains(b)) return; await build(b, seq, seq, { text: `<b>${esc(name)}</b>: Resimleri oluş sırasına göre dokun.`, speak: `${name}. Resimleri oluş sırasına göre dokun. Önce ne oldu?`, joiner: ' ', final: 'Doğru sıra!', skill: 'sira' }); }
    Store.markDone('gk:order'); await celebrate(2, 'Olayları sıraladın!');
  }
};
