/* Hayat Bilgisi adası — MEB 1. sınıf Hayat Bilgisi 1-2 (TYMM) öğrenme alanları ve konuları */
'use strict';
const HB = [
  { n: 'Ben ve Okulum', i: '🏫', topics: [
    { t: 'Haydi Tanışalım', learn: [['🙋', 'Tanışırken adımızı söyler, karşımızdakinin adını sorarız.'], ['🙂', 'Konuşan kişinin yüzüne bakar, onu dikkatle dinleriz.'], ['✋', 'Söz almak için parmak kaldırırız.'], ['🤝', 'Yeni arkadaşlarımıza nazik davranırız.']],
      q: [['Söz almak için ne yaparız?', '✋', ['Parmak kaldırırız', '📢 Bağırırız', '🏃 Koşarız']], ['Konuşan birini nasıl dinleriz?', '👂', ['Dikkatle dinleriz', '🙉 Kulağımızı kapatırız', '🗣️ Sözünü keseriz']]] },
    { t: 'Okulumu Keşfediyorum', learn: [['🏫', 'Okulumuzda sınıflar, kütüphane, kantin, spor salonu ve bahçe vardır.'], ['👩‍🏫', 'Öğretmenimiz bize ders anlatır ve yardım eder.'], ['🧑‍💼', 'Müdürümüz okulun düzeninden sorumludur.'], ['📚', 'Kütüphanede sessizce kitap okuruz.']],
      q: [['Kitap ödünç almak için okulda nereye gideriz?', '📚', ['Kütüphane', '🍞 Kantin', '🏀 Spor salonu']], ['Okulda bize ders anlatan kimdir?', '👩‍🏫', ['Öğretmen', '👨‍🍳 Aşçı', '👮 Polis']]] },
    { t: 'Kurallar Her Yerde', learn: [['📏', 'Kurallar hepimizin güvenli ve mutlu olması içindir.'], ['🚶', 'Koridorda koşmayız, sağdan yürürüz.'], ['🗑️', 'Çöpleri çöp kutusuna atarız.'], ['🧍', 'Sıraya girer, sıramızı bekleriz.']],
      q: [['Koridorda nasıl yürürüz?', '🚶', ['Sakin ve sağdan', '🏃 Koşarak', '🤸 Takla atarak']], ['Çöpü nereye atarız?', '🗑️', ['Çöp kutusuna', '🌳 Yere', '🪟 Pencereden']], ['Sıra beklerken ne yaparız?', '🧍', ['Sıramızı bekleriz', '🤼 İteriz', '⏩ Öne geçeriz']]] },
    { t: 'Nasıl Görünüyor, Neler Hissediyorum?', learn: [['🪞', 'Her insanın saçı, gözü, boyu farklıdır. Hepimiz özeliz.'], ['😊', 'Mutlu olduğumuzda güleriz.'], ['😢', 'Üzüldüğümüzde ağlayabiliriz. Duygularımızı anlatmak iyi gelir.'], ['😠', 'Kızınca derin nefes alıp sakinleşebiliriz.']],
      q: [['Hangisi mutlu bir yüz?', '😊', ['😊', '😢', '😠']], ['Kızgın olduğumuzda ne yapabiliriz?', '🌬️', ['Derin nefes alırız', '💥 Eşyaları atarız', '👊 Vururuz']], ['Hangisi üzgün bir yüz?', '😢', ['😢', '😊', '😮']]] }
  ] },
  { n: 'Sağlığım ve Güvenliğim', i: '🩺', topics: [
    { t: 'Sağlıklı Hayat Ne Güzel', learn: [['🧼', 'Yemekten önce ve tuvaletten sonra ellerimizi sabunla yıkarız.'], ['🪥', 'Dişlerimizi sabah ve akşam fırçalarız.'], ['🥦', 'Sebze, meyve yer, su içeriz.'], ['😴', 'Erken yatar, yeterince uyuruz.'], ['⚽', 'Her gün hareket eder, oyun oynarız.']],
      q: [['Hangisi sağlıklı bir besin?', '🍎', ['🍎', '🍭', '🥤']], ['Ellerimizi ne zaman yıkarız?', '🧼', ['Yemekten önce', '🌙 Hiçbir zaman', '🎮 Oyun oynarken']], ['Dişlerimizi günde en az kaç kez fırçalarız?', '🪥', ['2', '0', '10']]] },
    { t: 'Kişisel Alanıma Dikkat!', learn: [['🫧', 'Herkesin bir kişisel alanı vardır; görünmez bir baloncuk gibi.'], ['✋', 'Biri bizi rahatsız ederse “Hayır!” der, uzaklaşırız.'], ['👩‍👧', 'Bizi rahatsız eden bir durumu hemen güvendiğimiz bir büyüğe anlatırız.'], ['🚫', 'Tanımadığımız kişilerden hediye almayız, onlarla gitmeyiz.']],
      q: [['Tanımadığın biri seni arabasına çağırırsa ne yaparsın?', '🚫', ['Gitmem, büyüğüme söylerim', '🚗 Binerim', '🍬 Şeker isterim']], ['Biri seni rahatsız ederse ne dersin?', '✋', ['Hayır!', '🙂 Tamam', '🤐 Hiçbir şey']]] },
    { t: 'Trafik Kuralları İyi ki Var', learn: [['🚦', 'Kırmızı ışıkta dururuz, yeşil ışıkta geçeriz.'], ['🦓', 'Karşıya yaya geçidinden geçeriz.'], ['👀', 'Geçmeden önce sola, sağa, sonra tekrar sola bakarız.'], ['🚗', 'Arabada emniyet kemerimizi takarız ve arka koltukta otururuz.']],
      q: [['Kırmızı ışıkta ne yaparız?', '🔴', ['Dururuz', '🏃 Koşarız', '🚶 Geçeriz']], ['Karşıya nereden geçeriz?', '🦓', ['Yaya geçidinden', '🛣️ Yolun ortasından', '🚧 Arabaların arasından']], ['Arabada ne takarız?', '🚗', ['Emniyet kemeri', '🧢 Şapka', '🎒 Çanta']]] },
    { t: 'Eyvah, Acil Durum!', learn: [['☎️', 'Acil bir durumda 112’yi ararız.'], ['🔥', 'Yangında sakin olur, eğilerek çıkışa gideriz.'], ['🫨', 'Depremde “Çök, Kapan, Tutun!” yaparız.'], ['🎒', 'Ailemizle bir deprem çantası hazırlarız.']],
      q: [['Acil durumda hangi numarayı ararız?', '☎️', ['112', '123', '555']], ['Depremde ne yaparız?', '🫨', ['Çök, kapan, tutun', '🏃 Merdivenden koşarız', '🪟 Pencereye gideriz']]] }
  ] },
  { n: 'Ailem ve Toplum', i: '👨‍👩‍👧', topics: [
    { t: 'Bizim Ev', learn: [['🏠', 'Ailemizle birlikte evde yaşarız.'], ['🧺', 'Evde herkesin görevleri vardır. Biz de yardım ederiz.'], ['🧸', 'Oyuncaklarımızı oynadıktan sonra toplarız.'], ['💡', 'Kullanmadığımız ışıkları kapatırız.']],
      q: [['Evde hangisi senin görevin olabilir?', '🧸', ['Oyuncaklarımı toplamak', '🚗 Araba sürmek', '🍳 Ocağı yakmak']], ['Odadan çıkarken ne yaparız?', '💡', ['Işığı kapatırız', '🚿 Suyu açarız', '📺 Televizyonu açarız']]] },
    { t: 'Nezaketli ve Görgülüyüz', learn: [['🙏', '“Lütfen”, “teşekkür ederim”, “özür dilerim” sihirli sözcüklerdir.'], ['🍽️', 'Sofrada ağzımız kapalı çiğneriz.'], ['🚪', 'Bir odaya girerken kapıyı çalarız.'], ['👵', 'Büyüklerimize saygı, küçüklerimize sevgi gösteririz.']],
      q: [['Bir şey isterken ne deriz?', '🙏', ['Lütfen', '😤 Ver!', '🤐 Hiçbir şey']], ['Kapalı bir odaya girerken ne yaparız?', '🚪', ['Kapıyı çalarız', '💥 Kapıyı iteriz', '📢 Bağırırız']]] },
    { t: 'Biz İyi Bir Takımız', learn: [['🤝', 'Birlikte çalışınca işler kolaylaşır.'], ['🗣️', 'Takımda herkesin fikrini dinleriz.'], ['🏆', 'Kazanınca sevinir, kaybedince de arkadaşımızı kutlarız.']],
      q: [['Takım çalışmasında ne yaparız?', '🤝', ['Birbirimize yardım ederiz', '😠 Kavga ederiz', '🙉 Kimseyi dinlemeyiz']], ['Oyunu kaybedince ne yaparız?', '🏆', ['Kazananı tebrik ederiz', '😭 Oyunu bozarız', '😡 Küseriz']]] }
  ] },
  { n: 'Yaşadığım Yer ve Ülkem', i: '🇹🇷', topics: [
    { t: 'Yaşadığım Yer ve Güzel Ülkem', learn: [['🏘️', 'Evimiz bir mahallede ya da köydedir. Adresimizi bilmeliyiz.'], ['🗺️', 'Ülkemizin adı Türkiye’dir. Başkentimiz Ankara’dır.'], ['🌊', 'Ülkemizin üç tarafı denizlerle çevrilidir.'], ['🏔️', 'Ülkemizde dağlar, ovalar, göller ve ırmaklar vardır.']],
      q: [['Ülkemizin adı nedir?', '🗺️', ['Türkiye', 'Almanya', 'Japonya']], ['Başkentimiz neresidir?', '🏛️', ['Ankara', 'İzmir', 'Bursa']]] },
    { t: 'Bayrağım ve Marşımla Gururluyum', learn: [['🇹🇷', 'Bayrağımız kırmızı zemin üzerinde beyaz ay ve yıldızdan oluşur.'], ['🎵', 'Millî marşımız İstiklâl Marşı’dır; Mehmet Âkif Ersoy yazmıştır.'], ['🧍', 'İstiklâl Marşı’nı saygı duruşunda, bayrağa dönük okuruz.']],
      q: [['Bayrağımızın renkleri nelerdir?', '🇹🇷', ['Kırmızı ve beyaz', 'Mavi ve sarı', 'Yeşil ve siyah']], ['İstiklâl Marşı’nı kim yazdı?', '✍️', ['Mehmet Âkif Ersoy', 'Nasreddin Hoca', 'Keloğlan']]] },
    { t: 'Atatürk’ü Tanıyalım', learn: [['👤', 'Mustafa Kemal Atatürk 1881’de Selanik’te doğdu.'], ['👨‍👩‍👦', 'Annesinin adı Zübeyde Hanım, babasının adı Ali Rıza Efendi’dir.'], ['🏛️', 'Türkiye Cumhuriyeti’ni kurdu ve ilk cumhurbaşkanımız oldu.'], ['💙', 'Çocukları çok severdi; 23 Nisan’ı çocuklara armağan etti.']],
      q: [['Türkiye Cumhuriyeti’ni kim kurdu?', '👤', ['Atatürk', 'Kral', 'Muhtar']], ['Atatürk’ün annesinin adı nedir?', '👩', ['Zübeyde Hanım', 'Ayşe Hanım', 'Fatma Hanım']], ['Atatürk çocuklara hangi bayramı armağan etti?', '🎈', ['23 Nisan', 'Yılbaşı', 'Ramazan Bayramı']]] },
    { t: 'Al Bayrağı, Koş Bayrama', learn: [['🎉', '29 Ekim Cumhuriyet Bayramı’dır.'], ['🎈', '23 Nisan Ulusal Egemenlik ve Çocuk Bayramı’dır.'], ['🏃', '19 Mayıs Atatürk’ü Anma, Gençlik ve Spor Bayramı’dır.'], ['🌙', 'Ramazan Bayramı ve Kurban Bayramı’nda büyüklerimizi ziyaret ederiz.']],
      q: [['Cumhuriyet Bayramı hangi tarihtedir?', '🎉', ['29 Ekim', '1 Ocak', '14 Şubat']], ['Çocuk Bayramı hangi tarihtedir?', '🎈', ['23 Nisan', '19 Mayıs', '30 Ağustos']]] },
    { t: 'El Öpenleriniz Çok Olsun', learn: [['🤲', 'Bayramlarda büyüklerimizin elini öperiz.'], ['🍬', 'Bayramda tatlı ikram edilir, şeker dağıtılır.'], ['📞', 'Uzaktaki yakınlarımızı telefonla arayıp bayramlarını kutlarız.']],
      q: [['Bayramda büyüklerimize ne yaparız?', '🤲', ['Ellerini öperiz', '🙈 Saklanırız', '😴 Uyuruz']], ['Uzaktaki yakınlarımızın bayramını nasıl kutlarız?', '📞', ['Telefonla ararız', '🙊 Hiç konuşmayız', '🧹 Süpürürüz']]] }
  ] },
  { n: 'Doğa ve Çevre', i: '🌳', topics: [
    { t: 'Doğayla Baş Başa', learn: [['🌱', 'Bitkiler canlıdır: büyür, su ve güneş ister.'], ['🐦', 'Hayvanlar da canlıdır: beslenir, hareket eder, büyür.'], ['🪨', 'Taş, su, toprak canlı değildir.'], ['🍂', 'Dört mevsim vardır: ilkbahar, yaz, sonbahar, kış.']],
      q: [['Hangisi canlıdır?', '🌱', ['🌱', '🪨', '🧱']], ['Hangisi canlı değildir?', '🪨', ['🪨', '🐦', '🌻']], ['Hangi mevsimde kar yağar?', '❄️', ['Kış', 'Yaz', 'İlkbahar']]] },
    { t: 'Gökyüzünde Neler Var?', learn: [['☀️', 'Gündüz gökyüzünde Güneş’i görürüz. Bize ışık ve ısı verir.'], ['🌙', 'Gece Ay’ı ve yıldızları görürüz.'], ['☁️', 'Bulutlardan yağmur ve kar yağar.'], ['🌈', 'Yağmurdan sonra güneş açarsa gökkuşağı oluşabilir.']],
      q: [['Bize ışık ve ısı veren nedir?', '☀️', ['Güneş', 'Ay', 'Bulut']], ['Gece gökyüzünde ne görürüz?', '🌙', ['Ay ve yıldızlar', 'Güneş', 'Gökkuşağı']]] },
    { t: 'Afetleri Tanıyalım', learn: [['🫨', 'Deprem, yer sarsıntısıdır.'], ['🌊', 'Sel, çok yağmurla suların taşmasıdır.'], ['🔥', 'Orman yangınları doğaya zarar verir. Ormanda ateş yakmayız.'], ['🎒', 'Afetlere karşı hazırlıklı oluruz.']],
      q: [['Çok yağmur yağınca suların taşmasına ne denir?', '🌊', ['Sel', 'Deprem', 'Gökkuşağı']], ['Ormanda ne yapmamalıyız?', '🔥', ['Ateş yakmak', '🌳 Ağaç sevmek', '🚶 Yürümek']]] },
    { t: 'Atma, Yazık Olur!', learn: [['♻️', 'Kâğıt, plastik, cam ve pil gibi atıklar geri dönüştürülür.'], ['🚰', 'Dişimizi fırçalarken musluğu kapatırız.'], ['🍞', 'Ekmeği israf etmeyiz.'], ['🔋', 'Atık pilleri pil kutusuna atarız.']],
      q: [['Diş fırçalarken musluğu ne yaparız?', '🚰', ['Kapatırız', 'Açık bırakırız', 'Kırarız']], ['Atık pili nereye atarız?', '🔋', ['Pil kutusuna', '🌳 Toprağa', '🗑️ Ev çöpüne']]] }
  ] },
  { n: 'Bilim, Teknoloji ve Sanat', i: '🔬', topics: [
    { t: 'Bilimin Peşindeyiz', learn: [['🔍', 'Merak eder, soru sorar, gözlem yaparız.'], ['🧲', 'Mıknatıs demirden yapılmış eşyaları çeker.'], ['🧊', 'Su donunca buz olur, buz eriyince su olur.'], ['🌡️', 'Bilim insanları deney yaparak öğrenir.']],
      q: [['Mıknatıs hangisini çeker?', '🧲', ['Demir çivi', '🪵 Tahta', '🧻 Kâğıt']], ['Su donunca ne olur?', '🧊', ['Buz', 'Buhar', 'Kum']]] },
    { t: 'Teknolojiyi Keşfedelim', learn: [['💻', 'Teknoloji işlerimizi kolaylaştırır: buzdolabı, çamaşır makinesi, telefon…'], ['⏰', 'Ekran başında uzun süre kalmayız; dinlenir, oynarız.'], ['🔌', 'Prizlere elimizi ya da bir şey sokmayız.']],
      q: [['Prizle ilgili hangisi doğrudur?', '🔌', ['Elimizi sokmayız', 'Çatal sokarız', 'Islak elle dokunuruz']], ['Ekran başında ne kadar kalmalıyız?', '⏰', ['Kısa süre', 'Bütün gün', 'Bütün gece']]] },
    { t: 'Sanat Bize İyi Gelir', learn: [['🎨', 'Resim yapar, boyarız.'], ['🎵', 'Şarkı söyler, müzik dinleriz.'], ['🎭', 'Tiyatro ve kukla izleriz.'], ['🏺', 'Ebru, çini, halı gibi geleneksel sanatlarımız vardır.']],
      q: [['Hangisi bir sanat etkinliğidir?', '🎨', ['Resim yapmak', '🧹 Süpürmek', '🛏️ Uyumak']], ['Hangisi geleneksel sanatımızdır?', '🏺', ['Ebru', 'Robot', 'Telefon']]] }
  ] }
];

const Hayat = {
  home() {
    const b = screen('Hayat Bilgisi Adası');
    coach(b, 'Kendimizi, okulumuzu, ailemizi, ülkemizi ve doğayı tanıyalım!', 'Kendimizi, okulumuzu, ailemizi, ülkemizi ve doğayı tanıyalım.');
    HB.forEach((A, ai) => {
      b.appendChild(h(`<div class="sec-h">${A.i} ${esc(A.n)}</div>`));
      const g = h('<div class="grid"></div>'); b.appendChild(g);
      A.topics.forEach((T, ti) => {
        const id = `hb:${ai}:${ti}`;
        const t = h(`<button class="tile"><span class="badge">${Store.isDone(id) ? '⭐' : ''}</span><div class="ti">${T.learn[0][0]}</div><div class="tn">${esc(T.t)}</div></button>`);
        t.onclick = () => Nav.go(() => this.topic(T, id)); g.appendChild(t);
      });
    });
    b.appendChild(h('<p class="note" style="text-align:center;margin-top:16px">Öğrenme alanları ve konu başlıkları MEB Hayat Bilgisi 1. Sınıf Ders Kitabı (TYMM) ile aynıdır.</p>'));
  },
  topic(T, id) {
    runLesson({ id, title: T.t, reward: 2, doneText: 'Konuyu öğrendin!', onDone: () => Store.markDone(id), steps: [
      { name: 'Öğren', run: async st => {
        const c = coach(st, 'Kartlara dokun ve dinle.', 'Önce öğrenelim. Ben okuyorum, sen dinle.'); await c.spoken;
        const card = h('<div class="card"></div>'); st.appendChild(card);
        for (const [e, s] of T.learn) {
          if (!document.body.contains(st)) return;
          card.innerHTML = `<div class="qimg">${e}</div>`; await reader(card, [s], { mode: 'kelime', center: true, noFluent: true }).play();
          await sleep(700);
        }
        card.innerHTML = T.learn.map(([e, s]) => `<div style="display:flex;gap:12px;align-items:center;text-align:left;margin:8px 0"><span style="font-size:44px">${e}</span><span style="font-size:21px">${esc(s)}</span></div>`).join('');
        $$('div > span:last-child', card).forEach(x => { x.onclick = () => say(x.textContent); });
        await waitGo(st, 'Anladım, sorulara geç ➡️');
      } },
      { name: 'Sor', run: async st => {
        let first = true;
        await runQuiz(st, T.q.map(([q, e, opts]) => () => {
          const ans = opts[0]; const o = { text: `<span class="qimg">${e}</span><br><b>${esc(q)}</b>`, speak: q, options: opts.map(x => ({ html: esc(x), v: x, speak: x.replace(/^\S+\s/, m => /\p{Extended_Pictographic}/u.test(m) ? '' : m) })), answer: ans, skill: 'hayat', cls: opts[0].length <= 2 ? '' : 'long', maxOpts: 3, pics: true };
          first = false; return o;
        }));
      } }
    ] });
  }
};
