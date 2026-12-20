/* Türkçe adası — MEB 1. sınıf Türkçe Ders Kitabı 1-2 (5-8. temalar) konularına göre.
   Metinler kitaptaki konulardan esinlenerek bu uygulama için yazılmıştır (kitap metinleri telifli olduğundan birebir alınmadı). */
'use strict';
const TR_THEMES = [
  { id: 't5', n: '5. Tema: Yeteneklerimizi Keşfediyoruz', i: '🎨', texts: [
    { title: 'Herkes Bir Şeyi İyi Yapar', lines: ['Sınıfımızda herkes farklıdır.', 'Ece güzel şarkı söyler.', 'Mert resim yapmayı sever.', 'Zeynep hızlı koşar, Can bilmeceleri hemen çözer.', 'Öğretmenimiz “Her birinizin bir yeteneği var.” dedi.', 'Önce kendimizi tanıyalım, sonra yeteneğimizi geliştirelim.'],
      q: [['Ece ne yapmayı sever?', 'şarkı söylemeyi', ['koşmayı', 'resim yapmayı']], ['Öğretmen ne dedi?', 'Herkesin bir yeteneği var.', ['Kimse bir şey bilmez.', 'Sadece Can akıllı.']]],
      voc: [['enstrüman', 'Müzik yapmaya yarayan araç.'], ['başarı', 'Bir işte istenilen sonuca ulaşma.'], ['nağme', 'Güzel ve uyumlu ses.']] },
    { title: 'Düş Gezgini', lines: ['Arda babasına sordu: “Büyüyünce ne olacağım?”', 'Bazen bahçıvan olmayı, bazen yazar olmayı düşünüyordu.', 'Babası gülümsedi: “Gözlerini kapat ve hayal et.', 'Hayallerin de seninle birlikte büyüsün.”', 'Arda o gece yıldızların arasında gezdiğini hayal etti.'],
      q: [['Arda babasına ne sordu?', 'Büyüyünce ne olacağını', ['Akşam ne yiyeceğini', 'Saatin kaç olduğunu']], ['Babası Arda’ya ne önerdi?', 'Hayal etmesini', ['Uyumamasını', 'Televizyon izlemesini']]],
      voc: [['gezgin', 'Gezmek, görmek amacıyla geziye çıkan kişi.'], ['seyahat', 'Bir yerden bir yere gidiş, yolculuk.'], ['çare', 'Bir işin önündeki engeli kaldırmak için yapılması gereken.']] },
    { title: 'Uçurtma Nasıl Uçar?', lines: ['Rüzgâr çıkınca kardeşimle tepeye koştuk.', 'Kardeşim uçurtmayı tuttu, ben ipi tuttum.', '“Bırak!” dedim, uçurtma havalandı.', 'İpi yavaş yavaş saldım.', 'Uçurtmamız gökyüzünde süzüldü.'],
      q: [['Uçurtmanın uçması için ne gerekir?', 'rüzgâr', ['yağmur', 'kar']], ['Uçurtmayı kim tuttu?', 'kardeşim', ['annem', 'öğretmenim']]],
      voc: [['yumak', 'Sarılarak top hâline getirilmiş ip.'], ['tepe', 'Yüksekliği fazla olmayan, yanları yatık yer.'], ['özen', 'Bir işin iyi olması için gösterilen çaba.']] },
    { title: 'Şirin’in Kuş Resimleri', lines: ['Şirin sulu boya ile resim yapıyordu.', 'Fırçasından kâğıda turuncu bir damla düştü.', 'Şirin lekeye baktı ve aklına bir fikir geldi.', 'Lekeyi turuncu benekli bir kuşa dönüştürdü.', 'Gün boyu birçok kuş resmi yaptı ve bir sergi açtı.'],
      q: [['Kâğıda hangi renk damla düştü?', 'turuncu', ['mavi', 'yeşil']], ['Şirin leke ile ne yaptı?', 'Kuş resmi yaptı', ['Kâğıdı attı', 'Ağladı']]],
      voc: [['sergi', 'Resim gibi eserlerin gösterildiği yer.'], ['leke', 'Bir şeyin üstünde kalan iz.'], ['fikir', 'Düşünce.']] }
  ] },
  { id: 't6', n: '6. Tema: Minik Kâşifler', i: '🔭', texts: [
    { title: 'Astronot', lines: ['Astronotlar uzaya giden kişilerdir.', 'Roketle uzaya çıkarlar.', 'Uzayda yer çekimi azdır, eşyalar havada süzülür.', 'Astronotlar orada bilimsel çalışmalar yapar.', 'Belki bir gün sen de astronot olursun!'],
      q: [['Astronotlar uzaya ne ile gider?', 'roket', ['bisiklet', 'gemi']], ['Uzayda eşyalara ne olur?', 'havada süzülür', ['yere yapışır', 'kaybolur']]],
      voc: [['astronot', 'Uzay yolculuğu yapan kişi.'], ['roket', 'Uzaya gitmek için kullanılan araç.'], ['uzay', 'Dünya’nın dışındaki sonsuz boşluk.']] },
    { title: 'Büyüleyici Büyüteç', lines: ['Orhan ile Türkan’ın bir büyüteci vardı.', 'Bahçede kırmızı benekli bir uğur böceği buldular.', 'Büyüteçle bakınca böceğin ayrıntıları kocaman göründü.', 'Sonra bir karahindibanın tüylerine baktılar.', '“Doğada daha nice güzellik var!” dediler.'],
      q: [['Büyüteç ne işe yarar?', 'Küçük şeyleri büyük gösterir', ['Ses çıkarır', 'Işık yakar']], ['Çocuklar bahçede ne buldu?', 'uğur böceği', ['kedi', 'top']]],
      voc: [['büyüteç', 'Küçük şeyleri büyük gösteren mercek.'], ['ayrıntı', 'Küçük, ince nokta.'], ['mercek', 'Işığı kırarak görüntüyü büyüten cam.']] },
    { title: 'Teknofest’e Gidiyoruz', lines: ['Yiğit’in ablası Yağmur ve arkadaşları bir hava aracı tasarlıyordu.', 'Bu araç içinde insan olmadan uçabiliyordu.', 'Böyle araçlar yük taşır, arama kurtarma yapar.', 'Yiğit onlara yardım etti.', 'O gece rüyasında kendi uçağının pilotu oldu.'],
      q: [['Yağmur ve arkadaşları ne tasarlıyordu?', 'Hava aracı', ['Bisiklet', 'Ev']], ['Yiğit rüyasında ne oldu?', 'pilot', ['aşçı', 'doktor']]],
      voc: [['festival', 'Belli bir amaç için düzenlenen şenlik.'], ['pilot', 'Bir hava taşıtını kullanan kişi.'], ['mesafe', 'İki nokta arasındaki uzaklık.']] },
    { title: 'Gökyüzü Okulu', lines: ['Babam akşam bir haber verdi: “Gökyüzü okulu varmış!”', 'Belediyenin çatısında, akşamları gökyüzünü anlatıyorlarmış.', 'Teleskopla yıldızlara ve Ay’a bakılıyormuş.', 'Ali teleskobu duyunca çok sevindi.', 'Ertesi gün kardeşiyle etkinliğe kaydoldu.'],
      q: [['Gökyüzü okulu nerede yapılıyordu?', 'Belediyenin çatısında', ['Denizde', 'Ormanda']], ['Gökyüzünü neyle inceliyorlardı?', 'teleskop', ['gözlük', 'kaşık']]],
      voc: [['teleskop', 'Uzaktaki gök cisimlerini yakın gösteren alet.'], ['etkinlik', 'Bir amaçla yapılan çalışma.'], ['gökyüzü', 'Başımızın üstündeki mavi boşluk.']] }
  ] },
  { id: 't7', n: '7. Tema: Atalarımızın İzleri', i: '🇹🇷', texts: [
    { title: 'Bayrağım', lines: ['Bayrağımız kırmızı renklidir.', 'Üzerinde beyaz ay ve yıldız vardır.', 'Göklerde dalgalanır.', 'Ona bakınca gurur duyarız.', 'Bayrağımızın altında kardeşçe yaşarız.'],
      q: [['Bayrağımızın rengi nedir?', 'kırmızı ve beyaz', ['mavi ve sarı', 'yeşil']], ['Bayrağımızın üzerinde ne vardır?', 'ay ve yıldız', ['güneş', 'çiçek']]],
      voc: [['gurur', 'Övünme, iftihar.'], ['dalgalanmak', 'Rüzgârda sallanmak.'], ['özgür', 'Hür, bağımsız.']] },
    { title: 'Babamın Oyuncak Sandığı', lines: ['Mustafa bayramda dedesinin köyüne gitti.', 'Dedesi tavan arasında eski bir sandık bulmuştu.', 'Sandık Mustafa’nın babasınındı.', 'İçinden tahta araba, bilyeler ve kâğıt uçak çıktı.', 'Babası her oyuncağın hikâyesini anlattı ve sandığı Mustafa’ya verdi.'],
      q: [['Sandık kime aitti?', 'Mustafa’nın babasına', ['Mustafa’nın ablasına', 'komşuya']], ['Sandıktan neler çıktı?', 'oyuncaklar', ['kitaplar', 'giysiler']]],
      voc: [['emanet', 'Korunması için birine bırakılan şey.'], ['sandık', 'Eşya konulan kapaklı kutu.'], ['sürpriz', 'Beklenmeyen hoş olay.']] },
    { title: 'Bayramlaşma', lines: ['Bayram sabahı Mine yeni elbisesini giydi.', 'Ailece kahvaltı ettiler.', 'Önce büyüklerin ellerini öptüler.', 'Dedesi Mine’ye bayram harçlığı verdi.', 'Uzaktaki halasına da bayram kartı gönderdi.'],
      q: [['Bayramda önce kimler ziyaret edilir?', 'büyükler', ['yabancılar', 'kimse']], ['Mine halasına ne gönderdi?', 'bayram kartı', ['pasta', 'çiçek']]],
      voc: [['harçlık', 'Çocuklara verilen küçük para.'], ['ziyaret', 'Birini görmeye gitme.'], ['akraba', 'Aileden olan kişi.']] },
    { title: '23 Nisan', lines: ['23 Nisan’da baharla bayram gelir.', 'Her yer çiçek açar, şenlik başlar.', 'Bu bayram Atatürk’ün çocuklara armağanıdır.', 'Bu günde Büyük Millet Meclisi açılmıştır.', 'Bütün dünya çocukları bu bayramı birlikte kutlar.'],
      q: [['23 Nisan kimin bayramıdır?', 'çocukların', ['sadece büyüklerin', 'hayvanların']], ['23 Nisan’ı çocuklara kim armağan etti?', 'Atatürk', ['öğretmen', 'komşu']]],
      voc: [['armağan', 'Hediye.'], ['şenlik', 'Eğlence, kutlama.'], ['ulus', 'Millet.']] }
  ] },
  { id: 't8', n: '8. Tema: Sorumluluklarımızın Farkındayız', i: '🧹', texts: [
    { title: 'Sorumluluklarım', lines: ['Her sabah yatağımı toplarım.', 'Dişlerimi fırçalarım.', 'Okul çantamı kendim hazırlarım.', 'Çiçeklerimi sularım.', 'Sorumluluklarımı yapınca kendimi iyi hissederim.'],
      q: [['Hangisi bir sorumluluktur?', 'Yatağını toplamak', ['Oyuncakları dağıtmak', 'Dişleri fırçalamamak']], ['Okul çantasını kim hazırlar?', 'kendisi', ['komşusu', 'kedisi']]],
      voc: [['sorumluluk', 'Üstlenilen görevi yapma.'], ['görev', 'Yapılması gereken iş.'], ['düzen', 'Her şeyin yerli yerinde olması.']] },
    { title: 'Haklarımız', lines: ['Her çocuğun oyun oynama hakkı vardır.', 'Her çocuğun eğitim alma hakkı vardır.', 'Sağlıklı yaşamak da bir haktır.', 'Bir adımız ve bir ailemiz vardır.', 'Başkalarının haklarına da saygı gösteririz.'],
      q: [['Hangisi çocuk hakkıdır?', 'Oyun oynamak', ['Okula gitmemek', 'Başkasını üzmek']], ['Başkalarının haklarına ne yaparız?', 'saygı gösteririz', ['karışırız', 'alırız']]],
      voc: [['hak', 'Bir kimsenin sahip olduğu şey.'], ['eğitim', 'Okulda öğrenme.'], ['saygı', 'Değer verme.']] },
    { title: 'Çalışkan Karınca', lines: ['Yaz boyunca karınca çalıştı.', 'Yiyeceklerini yuvasına taşıdı.', 'Ağustos böceği ise hep şarkı söyledi.', 'Kış gelince karıncanın yiyeceği vardı.', 'Çalışkanların güneşi hep parlar.'],
      q: [['Karınca yaz boyunca ne yaptı?', 'çalıştı', ['uyudu', 'şarkı söyledi']], ['Kış gelince kimin yiyeceği vardı?', 'karıncanın', ['ağustos böceğinin', 'kimsenin']]],
      voc: [['çalışkan', 'Çok çalışan.'], ['yuva', 'Hayvanların yaşadığı yer.'], ['tembel', 'Çalışmayı sevmeyen.']] },
    { title: 'Piknik Yeri', lines: ['Ailemle pikniğe gittik.', 'Ağaçların gölgesinde yemek yedik.', 'Gitmeden önce çöplerimizi topladık.', 'Ateşi iyice söndürdük.', 'Piknik yerini bulduğumuz gibi temiz bıraktık.'],
      q: [['Gitmeden önce ne yaptılar?', 'çöpleri topladılar', ['ağaç kestiler', 'çöpleri bıraktılar']], ['Piknik yerini nasıl bıraktılar?', 'temiz', ['kirli', 'yanık']]],
      voc: [['piknik', 'Açık havada yemek yeme gezisi.'], ['gölge', 'Güneş ışığının ulaşmadığı yer.'], ['çevre', 'Yaşadığımız yer ve doğa.']] }
  ] }
];
/* dil bilgisi ve okuma becerileri alıştırmaları */
const TR_SKILLS = {
  zit: [['büyük', 'küçük'], ['uzun', 'kısa'], ['sıcak', 'soğuk'], ['açık', 'kapalı'], ['hızlı', 'yavaş'], ['gece', 'gündüz'], ['ağır', 'hafif'], ['iyi', 'kötü'], ['ıslak', 'kuru'], ['yeni', 'eski'], ['dolu', 'boş'], ['güzel', 'çirkin'], ['şişman', 'zayıf'], ['aşağı', 'yukarı'], ['ileri', 'geri'], ['mutlu', 'üzgün']],
  es: [['okul', 'mektep'], ['öğrenci', 'talebe'], ['kırmızı', 'al'], ['siyah', 'kara'], ['cevap', 'yanıt'], ['soru', 'sual'], ['hediye', 'armağan'], ['millet', 'ulus'], ['yıl', 'sene'], ['beyaz', 'ak'], ['doktor', 'hekim'], ['kelime', 'sözcük']],
  nokta: [['Ali okula gitti', '.'], ['Adın ne', '?'], ['Ne güzel bir gün', '!'], ['Kaç yaşındasın', '?'], ['Annem çay demledi', '.'], ['Eyvah, süt taştı', '!'], ['Okulun nerede', '?'], ['Kedi süt içti', '.']],
  buyuk: [['ayşe', 'Ayşe'], ['ankara', 'Ankara'], ['türkiye', 'Türkiye'], ['atatürk', 'Atatürk'], ['istanbul', 'İstanbul'], ['mert', 'Mert']],
  sira: [['Uyandım.', 'Dişlerimi fırçaladım.', 'Kahvaltı yaptım.', 'Okula gittim.'], ['Tohumu ektim.', 'Suladım.', 'Filiz çıktı.', 'Çiçek açtı.'], ['Elimi ıslattım.', 'Sabunladım.', 'Duruladım.', 'Kuruladım.'], ['Kar yağdı.', 'Kar topladık.', 'Kardan adam yaptık.', 'Burnuna havuç taktık.']],
  nezaket: [['Biri sana yardım edince ne dersin?', 'Teşekkür ederim.', ['Çekil!', 'Bana ne!']], ['Sabah öğretmenini görünce ne dersin?', 'Günaydın.', ['İyi geceler.', 'Hoşça kal.']], ['Birinden bir şey isterken ne dersin?', 'Lütfen', ['Ver şunu!', 'Hemen!']], ['Yemekten sonra annene ne dersin?', 'Ellerine sağlık.', ['Doymadım!', 'Kötüydü.']], ['Yanlışlıkla birine çarparsan ne dersin?', 'Özür dilerim.', ['Sana ne!', 'Çekilseydin!']]]
};

const Turkce = {
  home() {
    const b = screen('Türkçe Adası');
    coach(b, 'Türkçe Adası’na hoş geldin! Metin okuyup dinleyebilir, dil oyunları oynayabilirsin.', 'Türkçe adasına hoş geldin! Metin okuyup dinleyebilir, dil oyunları oynayabilirsin.');
    TR_THEMES.forEach(th => {
      b.appendChild(h(`<div class="sec-h">${th.i} ${esc(th.n)}</div>`));
      const g = h('<div class="grid"></div>'); b.appendChild(g);
      th.texts.forEach((T, k) => {
        const id = 'tr:' + th.id + ':' + k;
        const t = h(`<button class="tile"><span class="badge">${Store.isDone(id) ? '⭐' : ''}</span><div class="ti">📘</div><div class="tn">${esc(T.title)}</div></button>`);
        t.onclick = () => Nav.go(() => this.textLesson(T, id)); g.appendChild(t);
      });
    });
    b.appendChild(h('<div class="sec-h">🧩 Dil oyunları</div>'));
    const g = h('<div class="grid"></div>'); b.appendChild(g);
    [['↔️', 'Zıt anlamlılar', 'zit'], ['🟰', 'Eş anlamlılar', 'es'], ['❓', 'Noktalama işaretleri', 'nokta'], ['🔠', 'Büyük harf', 'buyuk'], ['🔢', 'Olayları sırala', 'sira'], ['🙏', 'Nezaket sözcükleri', 'nezaket'], ['🇹🇷', 'İstiklâl Marşı', 'marş']].forEach(([i, n, k]) => {
      const t = h(`<button class="tile"><span class="badge">${Store.isDone('tr:s:' + k) ? '⭐' : ''}</span><div class="ti">${i}</div><div class="tn">${n}</div></button>`);
      t.onclick = () => Nav.go(() => k === 'marş' ? this.anthem() : this.skill(k)); g.appendChild(t);
    });
    b.appendChild(h('<p class="note" style="text-align:center;margin-top:16px">Konular MEB Türkçe 1. Sınıf Ders Kitabı (TYMM) temalarından alınmıştır; kısa metinler bu uygulama için yazılmıştır.</p>'));
  },
  textLesson(T, id) {
    runLesson({ id, title: T.title, reward: 3, doneText: 'Metni okudun ve anladın!', onDone: () => Store.markDone(id), steps: [
      { name: 'Tahmin et', run: async st => { const c = coach(st, `Metnin başlığı: <b>“${esc(T.title)}”</b>. Sence bu metin neyi anlatıyor? Önce tahmin et, sesli söyle.`, `Metnin başlığı ${T.title}. Sence bu metin neyi anlatıyor? Önce tahmin et ve sesli söyle.`); await c.spoken; await waitGo(st, '🗣️ Tahminimi söyledim'); } },
      { name: 'Oku', run: async st => { const c = coach(st, 'Önce dinle, sonra kelimelere dokunarak kendin oku.', 'Önce dinle, sonra kelimelere dokunarak kendin oku.'); await c.spoken; const r = reader(st, T.lines, { title: T.title, mode: 'kelime' }); const row = h('<div class="row"></div>'); st.appendChild(row); togetherBtn(row, id); await waitGo(st, 'Okudum ➡️'); } },
      { name: 'Anla', run: st => Okuma.textQuestions(st, T) },
      { name: 'Sözcükler', run: async st => { const vs = T.voc; await runQuiz(st, vs.map(([w, m]) => () => ({ text: `<b>${esc(m)}</b><br>Bu anlam hangi sözcüğe ait?`, speak: `${m} Bu anlam hangi sözcüğe ait?`, options: vs.map(([x]) => ({ html: esc(x), v: x, speak: x })), answer: w, skill: 'sozcuk', cls: 'long', fixed: true }))); } }
    ] });
  },
  async skill(k) {
    const b = screen({ zit: 'Zıt anlamlılar', es: 'Eş anlamlılar', nokta: 'Noktalama', buyuk: 'Büyük harf', sira: 'Olayları sırala', nezaket: 'Nezaket' }[k], { cls: 'stage' });
    const S = TR_SKILLS[k]; let items = [];
    if (k === 'zit' || k === 'es') {
      const intro = k === 'zit' ? 'Zıt anlamlı sözcükler birbirinin tersidir: sıcak – soğuk gibi.' : 'Eş anlamlı sözcüklerin anlamı aynıdır: kırmızı – al gibi.';
      const c = coach(b, intro); await c.spoken; c.remove();
      const set = shuffle(S).slice(0, 6);
      await learnCards(b, set.map(([a, z]) => ({ pic: '', q: `${aPic(a)} ${k === 'zit' ? '↔️' : '='} ${aPic(z)}`, a: '', say: `${a}. ${k === 'zit' ? 'Zıt anlamlısı' : 'Eş anlamlısı'} ${z}.` })), k === 'zit' ? 'Önce zıt anlamlıları öğrenelim' : 'Önce eş anlamlıları öğrenelim');
      items = set.map(([a, z]) => () => ({ pics: true, text: `<b style="font-size:34px">${esc(a)}</b><br>${k === 'zit' ? 'Zıt anlamlısı' : 'Eş anlamlısı'} hangisi?`, speak: `${a}. ${k === 'zit' ? 'Zıt anlamlısı' : 'Eş anlamlısı'} hangisi?`, options: [z, ...shuffle(S.filter(p => p[1] !== z)).slice(0, 2).map(p => p[1])].map(x => ({ html: esc(x), v: x, speak: x })), answer: z, skill: 'tr' + k, cls: 'long' }));
    } else if (k === 'nokta') {
      const c = coach(b, 'Cümle bitince nokta (.), soru sorunca soru işareti (?), sevinç ya da korku olunca ünlem (!) koyarız.'); await c.spoken; c.remove();
      await learnCards(b, [['🧒', 'Ali okula gitti', '.', 'nokta', 'Cümle bitti.'], ['❓', 'Adın ne', '?', 'soru işareti', 'Bir şey soruyoruz.'], ['😮', 'Eyvah, süt taştı', '!', 'ünlem', 'Şaşırdık, heyecanlandık.']].map(([e, t, p, n, why]) => ({ pic: e, q: `${esc(t)}<b style="color:var(--pri);font-size:40px">${p}</b>`, a: `${p} ${n}`, say: `${t}. ${why} Sonuna ${n} koyarız.` })), 'Önce noktalama işaretlerini öğrenelim');
      items = shuffle(S).slice(0, 6).map(([s, p]) => () => ({ text: `<div class="read center" style="font-size:34px">${esc(s)} ▢</div>Cümlenin sonuna hangisi gelir?`, speak: `${s}. Cümlenin sonuna hangisi gelir?`, options: ['.', '?', '!'].map(x => ({ html: x, v: x, speak: { '.': 'nokta', '?': 'soru işareti', '!': 'ünlem' }[x] })), answer: p, skill: 'noktalama', cls: 'txt', fixed: true, hint: p === '?' ? 'Bu cümle bir şey soruyor mu?' : p === '!' ? 'Bu cümlede heyecan var mı?' : 'Bu cümle bir şey anlatıyor.' }));
    } else if (k === 'buyuk') {
      const c = coach(b, 'İnsan adları, şehir ve ülke adları büyük harfle başlar.'); await c.spoken; c.remove();
      await learnCards(b, [['👧', 'ayşe', 'Ayşe', 'İnsan adı'], ['🏛️', 'ankara', 'Ankara', 'Şehir adı'], ['🇹🇷', 'türkiye', 'Türkiye', 'Ülke adı']].map(([e, a, z, t]) => ({ pic: e, q: `${t}: <s>${a}</s> ❌`, a: `<b style="font-size:34px">${z}</b> ✅`, say: `${t}. ${z}. İlk harfi büyük yazılır.` })), 'Önce büyük harfi öğrenelim');
      items = shuffle(S).map(([a, z]) => () => ({ text: 'Hangisi doğru yazılmış?', speak: 'Hangisi doğru yazılmış?', options: [{ html: esc(z), v: z, speak: z }, { html: esc(a), v: a, speak: a }, { html: esc(a.slice(0, -1) + trUpper(a.slice(-1))), v: 'x', speak: a }], answer: z, skill: 'buyuk', cls: 'txt', hint: 'Özel adlar büyük harfle başlar.' }));
    } else if (k === 'sira') {
      for (const seq of shuffle(S).slice(0, 3)) { if (!document.body.contains(b)) return; await build(b, seq, seq, { text: 'Olayları oluş sırasına göre dokun. Önce ne oldu?', speak: 'Olayları oluş sırasına göre dokun. Önce ne oldu?', joiner: ' ', final: seq.join(' '), skill: 'sira' }); }
      Store.markDone('tr:s:' + k); return celebrate(2, 'Olayları sıraladın!');
    } else {
      await learnCards(b, S.map(([q, a]) => ({ pic: '🙂', q: esc(q), a: aPic(a), say: `${q} ${a}` })), 'Önce kibar sözleri öğrenelim');
      items = S.map(([q, a, d]) => () => ({ pics: true, text: esc(q), speak: q, options: [a, ...d].map(x => ({ html: esc(x), v: x, speak: x })), answer: a, skill: 'nezaket', cls: 'long' }));
    }
    const r = await runQuiz(b, items); Store.markDone('tr:s:' + k); await celebrate(r.rate > .7 ? 3 : 2, 'Dil oyununu bitirdin!');
  },
  /* İstiklâl Marşı (M. Âkif Ersoy) ilk iki kıta — ders kitabında yer alır */
  anthem() {
    const b = screen('İstiklâl Marşı', { cls: 'stage' });
    coach(b, 'İstiklâl Marşı’mızı saygı duruşunda, yüzümüz bayrağa dönük okuruz.', 'İstiklal Marşımızı saygı duruşunda, yüzümüz bayrağa dönük okuruz.');
    b.appendChild(h('<div style="font-size:70px">🇹🇷</div>'));
    b.appendChild(ytLink('İstiklal Marşı', 'İstiklâl Marşı’nı YouTube’da dinle', 'Y75Km7dlt94'));
    reader(b, ['Korkma, sönmez bu şafaklarda yüzen al sancak;', 'Sönmeden yurdumun üstünde tüten en son ocak.', 'O benim milletimin yıldızıdır, parlayacak;', 'O benimdir, o benim milletimindir ancak.', '', 'Çatma, kurban olayım, çehreni ey nazlı hilâl!', 'Kahraman ırkıma bir gül! Ne bu şiddet, bu celâl?', 'Sana olmaz dökülen kanlarımız sonra helâl.', 'Hakkıdır Hakk’a tapan milletimin istiklâl.'], { title: 'İSTİKLÂL MARŞI', mode: 'akici', rec: true });
    b.appendChild(h('<p class="note">Mehmet Âkif Ersoy</p>'));
    endRow(b, [['Bitirdim ⭐', () => { Store.markDone('tr:s:marş'); celebrate(2, 'İstiklâl Marşı’nı okudun!'); }]]);
  }
};
