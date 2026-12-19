/* Genel Kültür — ek soru bankası (özgün, 1. sınıf düzeyi). genel.js'ten sonra yüklenir. */
'use strict';
/* BENZERLİKLER: [a, emojiA, b, emojiB, doğru, yüzeysel cevap, yanlış cevap, düzey] */
SIM.push(
  /* düzey 1: somut gruplar */
  ['armut', '🍐', 'çilek', '🍓', 'İkisi de meyve', 'İkisi de yeşil', 'İkisi de taşıt', 1],
  ['portakal', '🍊', 'üzüm', '🍇', 'İkisi de meyve', 'İkisi de yuvarlak', 'İkisi de giysi', 1],
  ['karpuz', '🍉', 'kiraz', '🍒', 'İkisi de meyve', 'İkisi de büyük', 'İkisi de oyuncak', 1],
  ['inek', '🐄', 'at', '🐴', 'İkisi de hayvan', 'İkisi de kahverengi', 'İkisi de çiçek', 1],
  ['tavşan', '🐰', 'fil', '🐘', 'İkisi de hayvan', 'İkisi de gri', 'İkisi de sebze', 1],
  ['aslan', '🦁', 'kaplan', '🐯', 'İkisi de hayvan', 'İkisi de çizgili', 'İkisi de meyve', 1],
  ['tren', '🚆', 'bisiklet', '🚲', 'İkisi de taşıt', 'İkisi de uzun', 'İkisi de hayvan', 1],
  ['kamyon', '🚚', 'taksi', '🚕', 'İkisi de taşıt', 'İkisi de sarı', 'İkisi de giysi', 1],
  ['elbise', '👗', 'ceket', '🧥', 'İkisi de giysi', 'İkisi de uzun', 'İkisi de yiyecek', 1],
  ['şapka', '🧢', 'eldiven', '🧤', 'İkisi de giysi', 'İkisi de yün', 'İkisi de meyve', 1],
  ['biber', '🫑', 'patlıcan', '🍆', 'İkisi de sebze', 'İkisi de parlak', 'İkisi de taşıt', 1],
  ['salatalık', '🥒', 'brokoli', '🥦', 'İkisi de sebze', 'İkisi de yeşil', 'İkisi de oyuncak', 1],
  ['papatya', '🌼', 'ayçiçeği', '🌻', 'İkisi de çiçek', 'İkisi de sarı', 'İkisi de hayvan', 1],
  ['yeşil', '🟩', 'sarı', '🟨', 'İkisi de renk', 'İkisi de kare', 'İkisi de meyve', 1],
  ['penguen', '🐧', 'baykuş', '🦉', 'İkisi de kuş', 'İkisi de uçar', 'İkisi de balık', 1],
  ['tavuk', '🐔', 'ördek', '🦆', 'İkisi de kuş', 'İkisi de beyaz', 'İkisi de balık', 1],
  ['piyano', '🎹', 'keman', '🎻', 'İkisi de çalgı', 'İkisi de siyah', 'İkisi de meyve', 1],
  ['uçurtma', '🪁', 'balon', '🎈', 'İkisi de oyuncak', 'İkisi de kırmızı', 'İkisi de sebze', 1],
  ['çanta', '🎒', 'defter', '📓', 'İkisi de okul eşyası', 'İkisi de mavi', 'İkisi de hayvan', 1],
  ['koltuk', '🛋️', 'yatak', '🛏️', 'İkisi de eşya (mobilya)', 'İkisi de mavi', 'İkisi de taşıt', 1],
  /* düzey 2: ne işe yarar, nerede bulunur */
  ['diş fırçası', '🪥', 'sabun', '🧼', 'İkisini de temizlik için kullanırız', 'İkisi de beyaz', 'İkisiyle de yazı yazarız', 2],
  ['tencere', '🍲', 'tava', '🍳', 'İkisinde de yemek pişiririz', 'İkisi de yuvarlak', 'İkisi de giyilir', 2],
  ['şemsiye', '☂️', 'çizme', '👢', 'İkisi de bizi yağmurdan korur', 'İkisi de siyah', 'İkisi de yenir', 2],
  ['burun', '👃', 'dil', '👅', 'İkisi de duyu organı', 'İkisi de kırmızı', 'İkisi de ayakta', 2],
  ['itfaiyeci', '🧑‍🚒', 'polis', '👮', 'İkisi de meslek, bize yardım ederler', 'İkisi de şapka takar', 'İkisi de hayvan', 2],
  ['lamba', '💡', 'mum', '🕯️', 'İkisi de ışık verir', 'İkisi de uzun', 'İkisi de ses çıkarır', 2],
  ['balık', '🐟', 'ahtapot', '🐙', 'İkisi de denizde yaşar', 'İkisi de turuncu', 'İkisi de uçar', 2],
  ['çay', '🍵', 'meyve suyu', '🧃', 'İkisi de içecek', 'İkisi de sıcak', 'İkisi de giyilir', 2],
  ['süpürge', '🧹', 'kova', '🪣', 'İkisini de temizlikte kullanırız', 'İkisi de kırmızı', 'İkisi de yenir', 2],
  ['çekiç', '🔨', 'testere', '🪚', 'İkisi de alet', 'İkisi de ağır', 'İkisi de meyve', 2],
  ['kaktüs', '🌵', 'çiçek', '🌸', 'İkisi de bitki', 'İkisinin de dikeni var', 'İkisi de hayvan', 2],
  ['el', '✋', 'ayak', '🦶', 'İkisi de vücudumuzun parçası', 'İkisi de büyük', 'İkisi de taşıt', 2],
  ['kaykay', '🛹', 'paten', '⛸️', 'İkisiyle de kayarak ilerleriz', 'İkisi de mavi', 'İkisini de yeriz', 2],
  ['zürafa', '🦒', 'zebra', '🦓', 'İkisi de vahşi hayvan', 'İkisi de çizgili', 'İkisi de bitki', 2],
  ['inek', '🐄', 'tavuk', '🐔', 'İkisi de bize besin verir', 'İkisi de beyaz', 'İkisi de uçar', 2],
  ['hastane', '🏥', 'okul', '🏫', 'İkisi de bina', 'İkisi de beyaz', 'İkisi de taşıt', 2],
  /* düzey 3: daha soyut */
  ['bal', '🍯', 'süt', '🥛', 'İkisi de hayvanlardan gelir', 'İkisi de tatlı', 'İkisi de ağaçta yetişir', 3],
  ['sabah', '🌅', 'akşam', '🌆', 'İkisi de günün bir zamanı', 'İkisi de turuncu', 'İkisi de hayvan', 3],
  ['kitap', '📚', 'televizyon', '📺', 'İkisinden de bir şeyler öğreniriz', 'İkisi de kare', 'İkisi de yenir', 3],
  ['tohum', '🌱', 'yumurta', '🥚', 'İkisinden de yeni bir canlı çıkar', 'İkisi de küçük', 'İkisi de oyuncak', 3],
  ['ateş', '🔥', 'Güneş', '☀️', 'İkisi de ısı ve ışık verir', 'İkisi de sarı', 'İkisi de su verir', 3],
  ['şarkı', '🎵', 'resim', '🖼️', 'İkisi de sanat', 'İkisi de güzel', 'İkisi de yiyecek', 3],
  ['teşekkür', '🙏', 'özür', '🙇', 'İkisi de kibar söz (nezaket)', 'İkisi de kısa', 'İkisi de hayvan', 3],
  ['cetvel', '📏', 'terazi', '⚖️', 'İkisiyle de ölçeriz', 'İkisi de uzun', 'İkisi de yenir', 3],
  ['para', '💰', 'kart', '💳', 'İkisiyle de alışveriş yaparız', 'İkisi de cüzdanda durur', 'İkisi de çalınır', 3],
  ['harita', '🗺️', 'pusula', '🧭', 'İkisi de yolu bulmamıza yardım eder', 'İkisi de kâğıttan', 'İkisi de yenir', 3],
  ['gözlük', '👓', 'büyüteç', '🔍', 'İkisi de daha iyi görmemizi sağlar', 'İkisi de yuvarlak', 'İkisi de ses çıkarır', 3]
);
/* hangisi farklı? [üç aynı türden, bir farklı, kavram] */
ODD.push(
  [['🐄', '🐑', '🐐'], '🚜', 'çiftlik hayvanı'], [['🍓', '🍒', '🍉'], '🧦', 'meyve'], [['🦁', '🐯', '🐻'], '🌻', 'hayvan'],
  [['✈️', '🚁', '🚀'], '🍔', 'havada giden taşıt'], [['🌹', '🌻', '🌷'], '🐸', 'çiçek'], [['🧢', '🎩', '👒'], '🍌', 'başa takılan'],
  [['👟', '👢', '🩴'], '🍎', 'ayağa giyilen'], [['🍰', '🍩', '🍪'], '🚲', 'tatlı'], [['🥛', '🧃', '🍵'], '🧸', 'içecek'],
  [['🦅', '🦜', '🦉'], '🐟', 'kuş'], [['🔨', '🪚', '🪛'], '🍇', 'alet'], [['⚽', '🏀', '🎾'], '📕', 'top'],
  [['🌧️', '❄️', '🌩️'], '🍞', 'hava olayı'], [['🧑‍⚕️', '🧑‍🏫', '🧑‍🚒'], '🐶', 'meslek'], [['🔺', '🟦', '⚪'], '🐱', 'şekil'],
  [['🛏️', '🛋️', '🪑'], '🍌', 'ev eşyası'], [['🐝', '🐞', '🦋'], '🐘', 'böcek'], [['🥄', '🍴', '🔪'], '🧸', 'mutfak eşyası'],
  [['1️⃣', '2️⃣', '3️⃣'], '🅰️', 'sayı'], [['🍕', '🍔', '🌭'], '🧱', 'yiyecek']
);
/* sözcük bilgisi */
VOCAB.push(
  ['diş hekimi', '🦷', 'Dişlerimizi tedavi eden doktor.', ['Ekmek yapan kişi.', 'Mektup getiren kişi.']],
  ['postacı', '📮', 'Mektupları getiren kişi.', ['Yangın söndüren kişi.', 'Uçak kullanan kişi.']],
  ['fırıncı', '🥖', 'Ekmek yapan kişi.', ['Hasta bakan kişi.', 'Araba tamir eden kişi.']],
  ['çiftçi', '👩‍🌾', 'Tarlada ürün yetiştiren kişi.', ['Saç kesen kişi.', 'Ders anlatan kişi.']],
  ['pilot', '👨‍✈️', 'Uçağı kullanan kişi.', ['Ekmek yapan kişi.', 'Yemek pişiren kişi.']],
  ['büyüteç', '🔍', 'Küçük şeyleri büyük gösteren araç.', ['Saati gösteren araç.', 'Su içtiğimiz kap.']],
  ['pusula', '🧭', 'Yönleri gösteren araç.', ['Sıcaklığı ölçen araç.', 'Bir meyve.']],
  ['harita', '🗺️', 'Yerleri gösteren çizim.', ['Bir yemek tarifi.', 'Bir şarkı.']],
  ['kumbara', '🐷', 'İçinde para biriktirdiğimiz kutu.', ['Çiçek diktiğimiz saksı.', 'Su içtiğimiz bardak.']],
  ['ayna', '🪞', 'Kendimizi görebildiğimiz parlak cam.', ['Yemek yaptığımız kap.', 'Bir oyuncak top.']],
  ['çadır', '⛺', 'Kampta içinde uyuduğumuz bez ev.', ['Denizde giden taşıt.', 'Bir çalgı.']],
  ['fener', '🔦', 'Karanlıkta ışık veren araç.', ['Saç kurutan araç.', 'Ses çıkaran oyuncak.']],
  ['anahtar', '🔑', 'Kapıyı açıp kilitlemeye yarar.', ['Yemek yemeye yarar.', 'Resim çizmeye yarar.']],
  ['mıknatıs', '🧲', 'Demiri kendine çeken şey.', ['Suyu ısıtan şey.', 'Kâğıdı kesen şey.']],
  ['yardımsever', '🤗', 'Başkalarına yardım etmeyi seven.', ['Hep kızan.', 'Hiç oyun oynamayan.']],
  ['dürüst', '🙋', 'Her zaman doğruyu söyleyen.', ['Yalan söyleyen.', 'Çok hızlı koşan.']],
  ['sabırlı', '⏳', 'Acele etmeden bekleyebilen.', ['Hemen kızan.', 'Hiç uyumayan.']],
  ['orman', '🌲', 'Çok sayıda ağacın olduğu yer.', ['Çok sayıda evin olduğu yer.', 'Kumdan bir tepe.']],
  ['çöl', '🏜️', 'Çok sıcak, kumlu ve az yağmur alan yer.', ['Karla kaplı soğuk yer.', 'Bir tür içecek.']],
  ['liman', '⚓', 'Gemilerin yanaştığı yer.', ['Uçakların indiği yer.', 'Ekmek satılan yer.']],
  ['havalimanı', '🛫', 'Uçakların kalkıp indiği yer.', ['Gemilerin yanaştığı yer.', 'Kitap okunan yer.']],
  ['teleskop', '🔭', 'Gökyüzündeki yıldızları yakından gösteren araç.', ['Yemek pişiren araç.', 'Bir tür ayakkabı.']]
);
/* kavrama (ne yapmalı?) */
COMP.push(
  ['Arkadaşın düşüp ağlıyorsa ne yaparsın?', '🤕', 'Yardım eder, bir büyüğe haber veririm.', ['Gülerim.', 'Oyuna devam ederim.']],
  ['Bir yangın görürsen ne yaparsın?', '🔥', 'Hemen bir büyüğe haber veririm, 112 aranır.', ['Ateşle oynarım.', 'Saklanırım.']],
  ['Tanımadığın biri sana şeker verip “gel” derse ne yaparsın?', '🍬', 'Gitmem, hemen ailemin yanına koşarım.', ['Şekeri alıp onunla giderim.', 'Onunla oyun oynarım.']],
  ['Yerde bir cüzdan bulursan ne yaparsın?', '👛', 'Bir büyüğüme veririm, sahibine ulaşsın.', ['Kendime saklarım.', 'Çöpe atarım.']],
  ['Neden ellerimizi yıkarız?', '🧼', 'Mikroplardan korunmak için.', ['Ellerimiz ıslansın diye.', 'Sabun bitsin diye.']],
  ['Neden sebze yeriz?', '🥦', 'Sağlıklı büyümek için.', ['Tabak dolsun diye.', 'Uykumuz gelsin diye.']],
  ['Bir arkadaşın oyuna katılmak isterse ne yaparsın?', '🧩', 'Onu da oyuna alırım.', ['Onu kovarım.', 'Oyunu bozarım.']],
  ['Sınıfta konuşmak istediğinde ne yaparsın?', '✋', 'Parmak kaldırıp sıramı beklerim.', ['Bağırırım.', 'Sıranın üstüne çıkarım.']],
  ['Karşıdan karşıya nasıl geçeriz?', '🚸', 'Yaya geçidinden, sağa sola bakarak geçeriz.', ['Koşarak geçeriz.', 'Arabaların arasından geçeriz.']],
  ['Bir şeyi kırdığında ne yaparsın?', '🏺', 'Doğruyu söyler, özür dilerim.', ['Saklarım.', 'Başkası kırdı derim.']],
  ['Neden erken yatarız?', '🛌', 'Dinlenip sabah zinde kalkmak için.', ['Yatak boş kalmasın diye.', 'Gece televizyon izlemek için.']],
  ['Neden suyu boşa akıtmayız?', '🚰', 'Su çok değerlidir, israf etmeyiz.', ['Musluk bozulsun diye.', 'Su kirli olduğu için.']],
  ['Biri sana yardım edince ne dersin?', '🙏', 'Teşekkür ederim.', ['Hiçbir şey demem.', 'Git buradan.']],
  ['Yaralı bir hayvan görürsen ne yaparsın?', '🐕', 'Bir büyüğüme haber veririm.', ['Ona taş atarım.', 'Kovalarım.']],
  ['Arabada neden emniyet kemeri takarız?', '🚗', 'Güvende olmak için.', ['Kemer güzel olduğu için.', 'Uyumak için.']],
  ['Okula geç kalınca öğretmenine ne dersin?', '🏫', 'Özür dilerim, geç kaldım.', ['Hiçbir şey demem.', 'Siz geç kaldınız derim.']]
);
/* genel bilgi */
INFO.push(
  ['Hangi hayvan yumurtlar?', '🥚', 'tavuk', ['kedi', 'inek']], ['Bayrağımızın renkleri nelerdir?', '🇹🇷', 'kırmızı ve beyaz', ['mavi ve sarı', 'yeşil ve siyah']],
  ['Gece gökyüzünde ne görürüz?', '🌃', 'Ay ve yıldızlar', ['gökkuşağı', 'bulutsuz Güneş']], ['Kışın gökten ne yağar?', '🌨️', 'kar', ['kum', 'yaprak']],
  ['Yangını kim söndürür?', '🚒', 'itfaiyeci', ['aşçı', 'postacı']], ['Mektupları kim getirir?', '✉️', 'postacı', ['pilot', 'çiftçi']],
  ['Uçağı kim kullanır?', '✈️', 'pilot', ['fırıncı', 'berber']], ['Saçımızı kim keser?', '💇', 'berber', ['doktor', 'öğretmen']],
  ['Dişimiz ağrıyınca kime gideriz?', '🦷', 'diş hekimine', ['manava', 'berbere']], ['Hangi organımızla görürüz?', '👀', 'gözümüzle', ['kulağımızla', 'burnumuzla']],
  ['Hangi organımızla duyarız?', '🎶', 'kulağımızla', ['gözümüzle', 'elimizle']], ['Hangi organımızla koku alırız?', '🌸', 'burnumuzla', ['kulağımızla', 'dizimizle']],
  ['Bitkiler büyümek için neye ihtiyaç duyar?', '🪴', 'su ve güneş', ['şeker', 'oyuncak']], ['Ördekler nerede yüzer?', '🦆', 'gölde', ['ağaçta', 'kumda']],
  ['Kuşlar nasıl yer değiştirir?', '🕊️', 'uçarak', ['sürünerek', 'zıplayarak']], ['İnekten ne elde ederiz?', '🐄', 'süt', ['bal', 'yün']],
  ['Koyundan ne elde ederiz?', '🐑', 'yün', ['bal', 'yumurta']], ['Kaplumbağanın sırtında ne vardır?', '🐢', 'kabuk', ['tüy', 'kanat']],
  ['Yazın hava nasıldır?', '🏖️', 'sıcak', ['karlı', 'buz gibi']], ['Bir elimizde kaç parmak vardır?', '✋', '5', ['4', '10']],
  ['Haftanın ilk günü hangisidir?', '📅', 'pazartesi', ['cuma', 'pazar']], ['Cumhuriyetimizi kim kurdu?', '🇹🇷', 'Atatürk', ['Nasreddin Hoca', 'Keloğlan']],
  ['Yayalar için yeşil ışık yanınca ne yaparız?', '🚦', 'karşıya geçeriz', ['dururuz', 'geri döneriz']], ['Gündüz gökyüzü hangi renktir?', '🌤️', 'mavi', ['yeşil', 'mor']],
  ['Hangi hayvan bal yapar?', '🍯', 'arı', ['kedi', 'balık']]
);
/* aritmetik muhakeme */
ARITH.push(
  ['Bahçede 4 çiçek vardı. 3 çiçek daha açtı. Kaç çiçek oldu?', '🌷', 7], ['Masada 9 elma vardı. 4’ünü yedik. Kaç elma kaldı?', '🍎', 5],
  ['Zeynep’in 2 balonu vardı. Babası 2 balon daha aldı. Kaç balonu oldu?', '🎈', 4], ['Bir kuşun 2 kanadı var. 3 kuşun kaç kanadı vardır?', '🐦', 6],
  ['Havuzda 8 ördek vardı. 3’ü gitti. Kaç ördek kaldı?', '🦆', 5], ['Mert’in 5 bilyesi vardı. Arkadaşına 1 tane verdi. Kaç bilyesi kaldı?', '🔵', 4],
  ['Sınıfta 6 kız, 3 erkek öğrenci var. Toplam kaç öğrenci var?', '🧒', 9], ['Bir elde 5 parmak var. İki elde kaç parmak var?', '✋', 10],
  ['Ağaçta 7 elma vardı. 7’si de düştü. Ağaçta kaç elma kaldı?', '🍏', 0], ['Kutuda 3 kırmızı, 3 mavi kalem var. Kaç kalem var?', '🖍️', 6],
  ['Ayşe önce 1 kitap, sonra 2 kitap daha okudu. Kaç kitap okudu?', '📚', 3], ['Otobüste 10 kişi vardı. 4 kişi indi. Kaç kişi kaldı?', '🧍', 6],
  ['Bir köpeğin 4 bacağı var. 2 köpeğin kaç bacağı vardır?', '🐶', 8], ['Tabakta 6 çilek vardı. 2 çilek yedim. Kaç çilek kaldı?', '🍓', 4],
  ['Emre’nin 1 arabası vardı. Doğum gününde 6 araba daha aldı. Kaç arabası oldu?', '🚗', 7], ['Sepette 2 portakal, 7 elma var. Kaç meyve var?', '🧺', 9]
);
/* resim düzenleme */
ORDERS.push(
  [['🥚', '🍳', '🍽️'], 'Yumurta pişirelim'], [['🌰', '🌱', '🌿', '🌳'], 'Tohumdan ağaca'], [['😴', '⏰', '🪥', '🎒'], 'Sabah hazırlığı'],
  [['👶', '🧒', '🧑', '🧓'], 'Büyüyoruz'], [['🌾', '🏭', '🍞'], 'Buğdaydan ekmeğe'], [['🐄', '🥛', '🧀'], 'Sütten peynire'],
  [['✏️', '✉️', '📮', '📬'], 'Mektup gönderelim'], [['🧺', '🫧', '👕'], 'Çamaşır yıkama'], [['🌨️', '⛄', '☀️', '💧'], 'Kardan adam eriyor']
);
