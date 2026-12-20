'use strict';
/* Seçenekler için resim sözlüğü: resim + yazı birlikte gösterilir (okuma alıştırmalarında kullanılmaz). */
const PIC = {
  // Genel bilgi
  'tüy': '🪶', 'pul': '🐟', 'kabuk': '🐢', 'suda': '🌊', 'ağaçta': '🌳', 'çölde': '🏜️', 'bal': '🍯', 'süt': '🥛', 'yumurta': '🥚',
  'fırıncı': '🧑‍🍳', 'doktor': '🧑‍⚕️', 'pilot': '🧑‍✈️', 'doktora': '🧑‍⚕️', 'berbere': '💈', 'manava': '🥕', 'kışın': '❄️', 'yazın': '☀️', 'ilkbaharda': '🌷',
  'yağmurdan sonra güneş açınca': '🌦️', 'gece yarısı': '🌙', 'kar yağarken hep': '🌨️', 'inek': '🐄', 'kartal': '🦅', 'balık': '🐟',
  'doğudan': '🌅', 'batıdan': '🌇', 'denizden hiç': '🌊', 'ankara': '🏛️', 'istanbul': '🌉', 'antalya': '🏖️',
  // Ne yapmalı?
  'büyüğüme söyler, yarayı temizletirim': '🩹', 'hiçbir şey yapmam': '🤷', 'saklarım, kimseye söylemem': '🙈',
  'özür dilerim, düzeltmeye çalışırım': '🙏', 'kaçarım': '🏃', 'gülerim': '😆', 'şemsiye ya da yağmurluk alırım': '☂️',
  'güneş gözlüğü takarım': '🕶️', 'ayakkabımı çıkarırım': '👟', 'kasadaki görevliye söylerim, olduğum yerde beklerim': '🧑‍💼',
  'tek başıma eve giderim': '🚶', 'tanımadığım biriyle giderim': '🚫', 'dişlerimiz sağlıklı kalsın diye': '🦷', 'diş fırçası bitsin diye': '🪥',
  'uykumuz gelsin diye': '😴', 'kaza olmasın, güvende olalım diye': '🚦', 'ışıklar güzel olduğu için': '💡', 'yorulmak için': '😓',
  'kibarca çöp kutusuna atmasını söylerim': '🗑️', 'ben de atarım': '🚯', 'çöpleri tekmelerim': '🦵', 'yeni şeyler öğrenmek ve eğlenmek için': '📚',
  'kitaplar ağır olsun diye': '🏋️', 'uyumamak için': '🥱',
  // Sözcük bilgisi
  'yağmurdan korunmak için kullanılır': '☂️', 'çorba içmek için kullanılır': '🥄', 'ayağa giyilir': '👟',
  'pedal çevirerek sürülen iki tekerlekli taşıt': '🚲', 'uçan bir kuş': '🐦', 'bir meyve': '🍎', 'zamanı gösteren araç': '⌚',
  'saçı tarayan araç': '🪮', 'bir hayvan': '🐾', 'içine para konulan küçük çanta': '👛', 'kafaya takılan şapka': '🧢', 'bir çiçek': '🌸',
  'yukarı çıkmak için kullanılan basamaklar': '🪜', 'yemek pişirilen kap': '🍲', 'bir oyuncak bebek': '🪆', 'sıcaklığı ölçen araç': '🌡️',
  'uzunluğu ölçen araç': '📏', 'çalgı': '🎸', 'yangınları söndüren kişi': '🧑‍🚒', 'ekmek yapan kişi': '🧑‍🍳', 'saç kesen kişi': '💇',
  'kitapların bulunduğu ve okunduğu yer': '📚', 'yemek yenen yer': '🍽️', 'araba tamir edilen yer': '🔧', 'uyurken başımızı koyduğumuz şey': '🛏️',
  'yazı yazdığımız şey': '✏️', 'ayağa giydiğimiz şey': '👟', 'korkmadan doğru olanı yapan': '🦁', 'çok uyuyan': '😴', 'hiç konuşmayan': '🤐',
  'bir şeyi başkalarıyla birlikte kullanmak': '🤝', 'bir şeyi saklamak': '🙈', 'bir şeyi kırmak': '💥', 'dört yanı suyla çevrili kara parçası': '🏝️',
  'çok yüksek bir dağ': '🏔️', 'bir tür yemek': '🍲',
  // Benzerlikler: nesneler
  'elma': '🍎', 'muz': '🍌', 'kedi': '🐱', 'köpek': '🐶', 'araba': '🚗', 'otobüs': '🚌', 'gömlek': '👔', 'pantolon': '👖', 'masa': '🪑', 'dolap': '🗄️',
  'domates': '🍅', 'havuç': '🥕', 'gül': '🌹', 'lale': '🌷', 'kırmızı': '🟥', 'mavi': '🟦', 'serçe': '🐦', 'davul': '🥁', 'sessizce': '🤫', 'konuşarak': '🗣️', 'telefonla oynayarak': '📱', 'gitar': '🎸', 'top': '⚽',
  'bebek': '🪆', 'kaşık': '🥄', 'çatal': '🍴', 'kalem': '✏️', 'tebeşir': '🖍️', 'uçak': '✈️', 'helikopter': '🚁', 'gemi': '🚢', 'kayık': '🛶', 'su': '💧',
  'ayakkabı': '👟', 'çorap': '🧦', 'makas': '✂️', 'bıçak': '🔪', 'göz': '👁️', 'kulak': '👂', 'öğretmen': '🧑‍🏫', 'buzdolabı': '🧊', 'fırın': '🔥',
  'yağmur': '🌧️', 'kar': '❄️', 'ay': '🌙', 'güneş': '☀️', 'ekmek': '🍞', 'peynir': '🧀', 'saat': '⏰', 'takvim': '📅', 'sevinç': '😄', 'üzüntü': '😢',
  'kitap': '📕', 'gazete': '📰', 'bir': '1️⃣', 'beş': '5️⃣', 'yaz': '☀️', 'kış': '❄️', 'pazartesi': '📅', 'cuma': '📅', 'dağ': '⛰️', 'göl': '🏞️',
  'telefon': '📱', 'mektup': '✉️', 'tuz': '🧂', 'şeker': '🍬', 'arı': '🐝', 'kelebek': '🦋', 'ağaç': '🌳', 'çimen': '🌱',
  // Benzerlikler: gruplar
  'ikisi de meyve': '🍎', 'ikisi de sarı': '🟨', 'ikisi de oyuncak': '🧸', 'ikisi de hayvan': '🐾', 'ikisi de evde uyur': '🏠', 'ikisi de bitki': '🌿',
  'ikisi de taşıt': '🚘', 'ikisi de kırmızı': '🟥', 'ikisi de giysi': '👕', 'ikisi de mavi': '🟦', 'ikisi de yiyecek': '🍽️', 'ikisi de eşya (mobilya)': '🛋️',
  'ikisi de odada durur': '🚪', 'ikisi de sebze': '🥦', 'ikisi de turuncu': '🟧', 'ikisi de çiçek': '🌼', 'ikisi de renk': '🎨', 'ikisi de kare': '🟪',
  'ikisi de kuş': '🐦', 'ikisi de ağaçta durur': '🌳', 'ikisi de balık': '🐟', 'ikisi de çalgı': '🎼', 'ikisi de ses çıkarır': '🔊', 'ikisi de yuvarlak': '⚪',
  'ikisiyle de yemek yeriz': '🍽️', 'ikisi de parlak': '✨', 'ikisiyle de yazı yazarız': '📝', 'ikisi de uzun': '📏', 'ikisini de yeriz': '😋',
  'ikisi de havada uçan taşıt': '🛩️', 'ikisi de büyük': '🐘', 'ikisi de denizde yüzer': '🌊', 'ikisi de denizde giden taşıt': '⛴️', 'ikisi de ahşaptır': '🪵',
  'ikisi de uçar': '🪽', 'ikisi de içecek': '🥤', 'ikisi de bardakta durur': '🥛', 'ikisi de giyilir': '👕', 'ikisi de ayağa giyilir': '🦶',
  'ikisinin de bağı var': '🎀', 'ikisi de başa takılır': '🧢', 'ikisi de keser': '✂️', 'ikisi de mutfakta': '🍳', 'ikisi de yazı yazar': '📝',
  'ikisi de duyu organı': '👃', 'ikisi de başta': '🙂', 'ikisi de ayakta': '🦶', 'ikisi de meslek': '👷', 'ikisi de önlük giyer': '🥼',
  'ikisi de mutfakta kullanılan elektrikli eşya': '🔌', 'ikisi de beyaz': '⬜', 'ikisi de gökten yağar (hava olayı)': '🌦️', 'ikisi de soğuk': '🥶',
  'ikisi de yenir': '😋', 'ikisi de gökyüzünde': '🌌', 'ikisi de denizde': '🌊', 'ikisi de kahvaltıda': '🍳', 'ikisi de zamanı gösterir': '⏳',
  'ikisi de duvarda asılır': '🖼️', 'ikisi de duygu': '💗', 'ikisi de yüzde görünür': '🙂', 'ikisi de okunur': '📖', 'ikisi de kâğıttan': '📄',
  'ikisi de çalınır': '🎶', 'ikisi de sayı': '🔢', 'ikisi de yazılır': '✍️', 'ikisi de harf': '🔤', 'ikisi de mevsim': '🍂', 'ikisinde de tatil olur': '🏖️',
  'ikisi de gün': '📆', 'ikisi de haftanın günü': '🗓️', 'ikisinde de okul var': '🏫', 'ikisi de ay': '🌙', 'ikisi de doğadaki yeryüzü şekli': '🏞️',
  'ikisi de ev eşyası': '🏠', 'ikisiyle de haberleşiriz': '💬', 'ikisi de cepte durur': '👖', 'ikisi de yemeğe tat verir': '🧂', 'ikisi de içilir': '🥤',
  'ikisi de böcek': '🐞', 'ikisi de çiçeğe konar': '🌸', 'ikisi de bitki (canlı)': '🌱', 'ikisi de yeşil': '🟩', 'ikisi de taş': '🪨',
  // Hayat bilgisi (doğru cevaplar)
  'parmak kaldırırız': '✋', 'dikkatle dinleriz': '👂', 'kütüphane': '📚', 'sakin ve sağdan': '🚶', 'çöp kutusuna': '🗑️',
  'sıramızı bekleriz': '🧍', 'derin nefes alırız': '🌬️', 'yemekten önce': '🧼', 'gitmem, büyüğüme söylerim': '🙅', 'hayır': '✋', 'dururuz': '🛑',
  'yaya geçidinden': '🚸', 'emniyet kemeri': '🚗', 'çök, kapan, tutun': '🧎', 'oyuncaklarımı toplamak': '🧸', 'ışığı kapatırız': '💡', 'lütfen': '🙏',
  'kapıyı çalarız': '🚪', 'birbirimize yardım ederiz': '🤝', 'kazananı tebrik ederiz': '🏆', 'türkiye': '🇹🇷', 'almanya': '🇩🇪', 'japonya': '🇯🇵',
  'izmir': '⛵', 'bursa': '🏔️', 'kırmızı ve beyaz': '🇹🇷', 'mavi ve sarı': '🟦', 'yeşil ve siyah': '🟩', 'mehmet âkif ersoy': '✍️',
  'nasreddin hoca': '👳', 'keloğlan': '👦', 'atatürk': '🇹🇷', 'kral': '👑', 'muhtar': '🧑‍💼', 'zübeyde hanım': '👩', 'ayşe hanım': '👩', 'fatma hanım': '👩',
  '23 nisan': '🎈', 'yılbaşı': '🎄', 'ramazan bayramı': '🌙', '29 ekim': '🇹🇷', '1 ocak': '🎆', '14 şubat': '💝', '19 mayıs': '🏃', '30 ağustos': '🎖️',
  'ellerini öperiz': '🤲', 'telefonla ararız': '📞', 'ilkbahar': '🌷', 'bulut': '☁️', 'ay ve yıldızlar': '🌙', 'gökkuşağı': '🌈', 'sel': '🌊',
  'deprem': '🏚️', 'ateş yakmak': '🔥', 'kapatırız': '🚰', 'açık bırakırız': '💦', 'kırarız': '💥', 'pil kutusuna': '🔋', 'demir çivi': '🔩',
  'buz': '🧊', 'buhar': '♨️', 'kum': '🏖️', 'elimizi sokmayız': '🙅', 'çatal sokarız': '🍴', 'ıslak elle dokunuruz': '💧', 'kısa süre': '⏱️',
  'bütün gün': '☀️', 'bütün gece': '🌙', 'resim yapmak': '🎨', 'ebru': '🎨', 'robot': '🤖',
  // Türkçe: zıt ve eş anlamlılar
  'büyük': '🐘', 'küçük': '🐭', 'uzun': '🦒', 'kısa': '🐁', 'sıcak': '🔥', 'soğuk': '🧊', 'açık': '🔓', 'kapalı': '🔒', 'hızlı': '🐇', 'yavaş': '🐢',
  'gece': '🌙', 'gündüz': '☀️', 'ağır': '🏋️', 'hafif': '🪶', 'iyi': '👍', 'kötü': '👎', 'ıslak': '💦', 'kuru': '🏜️', 'yeni': '✨', 'eski': '🏚️',
  'dolu': '🥛', 'boş': '🫙', 'güzel': '🌸', 'çirkin': '🥀', 'şişman': '🐘', 'zayıf': '🦩', 'aşağı': '⬇️', 'yukarı': '⬆️', 'ileri': '➡️', 'geri': '⬅️',
  'mutlu': '😊', 'üzgün': '😢', 'okul': '🏫', 'mektep': '🏫', 'öğrenci': '🧒', 'talebe': '🧒', 'al': '🟥', 'siyah': '⬛', 'kara': '⬛',
  'cevap': '💬', 'yanıt': '💬', 'soru': '❓', 'sual': '❓', 'hediye': '🎁', 'armağan': '🎁', 'millet': '👨‍👩‍👧‍👦', 'ulus': '👨‍👩‍👧‍👦', 'yıl': '📆', 'sene': '📆',
  'beyaz': '⬜', 'ak': '⬜', 'hekim': '🧑‍⚕️', 'kelime': '🔤', 'sözcük': '🔤',
  // Türkçe: nezaket
  'teşekkür ederim': '🙏', 'çekil': '😠', 'bana ne': '😒', 'günaydın': '🌅', 'iyi geceler': '🌙', 'hoşça kal': '👋', 'ver şunu': '😠', 'hemen': '⏰',
  'ellerine sağlık': '🤲', 'doymadım': '😤', 'kötüydü': '👎', 'özür dilerim': '🙏', 'sana ne': '😒', 'çekilseydin': '😠',
  // Türkçe: metin sözcükleri
  'enstrüman': '🎻', 'başarı': '🏆', 'nağme': '🎶', 'gezgin': '🧳', 'seyahat': '🧳', 'çare': '💡', 'yumak': '🧶', 'tepe': '⛰️', 'özen': '🖌️', 'sergi': '🖼️',
  'leke': '🟤', 'fikir': '💡', 'astronot': '🧑‍🚀', 'roket': '🚀', 'uzay': '🌌', 'büyüteç': '🔍', 'ayrıntı': '🔍', 'mercek': '🔍', 'festival': '🎪',
  'mesafe': '📏', 'teleskop': '🔭', 'etkinlik': '🎉', 'gökyüzü': '🌤️', 'gurur': '🏅', 'dalgalanmak': '🌊', 'özgür': '🕊️', 'emanet': '🤲', 'sandık': '🧰',
  'sürpriz': '🎉', 'harçlık': '🪙', 'ziyaret': '🏡', 'akraba': '👨‍👩‍👧', 'şenlik': '🎊', 'sorumluluk': '✅', 'görev': '📋', 'düzen': '🗂️', 'hak': '⚖️',
  'eğitim': '🎓', 'saygı': '🤝', 'çalışkan': '🐜', 'yuva': '🪺', 'tembel': '🦥', 'piknik': '🧺', 'gölge': '🌳', 'çevre': '🌍',
  // Müzik
  'şehitlerimizin kanını': '🇹🇷', 'gül çiçeğini': '🌹', 'domatesi': '🍅', 'türk bayrağı ve istiklâl marşı': '🇹🇷', 'top ve kale': '⚽', 'kalem ve defter': '📓',
  'çok yüksek olmayan sesle': '🔉', 'kulağımızı acıtacak kadar yüksek': '🔊', 'komşuları rahatsız ederek': '😣', 'kulaklık': '🎧', 'hoparlör': '📢',
  'dik dururuz': '🧍', 'kamburlaşırız': '🧎', 'yere uzanırız': '🛌', 'bağırmadan, nefesimizi doğru kullanarak': '🎤', 'bağırarak': '📢', 'hiç nefes almadan': '😵',
  'darbuka': '🪘', 'zil': '🔔', 'keman': '🎻', 'trompet': '🎺', 'kaval': '🪈', 'piyano': '🎹', 'doğal': '🌳', 'yapay': '🏭',
  // Genel Kültür ek
  'ikisi de kahverengi': '🟫', 'ikisi de gri': '🩶', 'ikisi de çizgili': '🦓', 'ikisi de yün': '🧶', 'ikisi de siyah': '⬛', 'ikisi de okul eşyası': '🎒', 'ikisini de temizlik için kullanırız': '🧽', 'ikisinde de yemek pişiririz': '🍲', 'ikisi de bizi yağmurdan korur': '☔', 'ikisi de meslek, bize yardım ederler': '🧑‍🚒', 'ikisi de şapka takar': '🧢', 'ikisi de ışık verir': '💡', 'ikisi de denizde yaşar': '🌊', 'ikisi de sıcak': '🔥', 'ikisini de temizlikte kullanırız': '🧹', 'ikisi de alet': '🧰', 'ikisi de ağır': '🏋️', 'ikisinin de dikeni var': '🌵', 'ikisi de vücudumuzun parçası': '🧍', 'ikisiyle de kayarak ilerleriz': '🛹', 'ikisi de vahşi hayvan': '🦁', 'ikisi de bize besin verir': '🍽️', 'ikisi de bina': '🏢', 'ikisi de hayvanlardan gelir': '🐮', 'ikisi de tatlı': '🍭', 'ikisi de ağaçta yetişir': '🌳', 'ikisi de günün bir zamanı': '🕒', 'ikisinden de bir şeyler öğreniriz': '🧠', 'ikisinden de yeni bir canlı çıkar': '🐣', 'ikisi de küçük': '🤏', 'ikisi de ısı ve ışık verir': '🔆', 'ikisi de su verir': '💧', 'ikisi de sanat': '🎨', 'ikisi de güzel': '😍', 'ikisi de kibar söz (nezaket)': '🙏', 'ikisi de kısa': '📏', 'ikisiyle de ölçeriz': '📐', 'ikisiyle de alışveriş yaparız': '🛒', 'ikisi de cüzdanda durur': '👛', 'ikisi de yolu bulmamıza yardım eder': '🧭', 'ikisi de daha iyi görmemizi sağlar': '👀', 'tavuk': '🐔', 'bulutsuz güneş': '☀️', 'yaprak': '🍂', 'itfaiyeci': '🧑‍🚒', 'aşçı': '🧑‍🍳', 'postacı': '📮', 'çiftçi': '👩‍🌾', 'berber': '💈', 'diş hekimine': '🦷', 'gözümüzle': '👁️', 'kulağımızla': '👂', 'burnumuzla': '👃', 'elimizle': '✋', 'dizimizle': '🦵', 'su ve güneş': '🌦️', 'oyuncak': '🧸', 'gölde': '🏞️', 'kumda': '🏖️', 'uçarak': '🕊️', 'sürünerek': '🐍', 'zıplayarak': '🐸', 'yün': '🧶', 'kanat': '🪽', 'karlı': '❄️', 'buz gibi': '🧊', 'pazar': '🛌', 'karşıya geçeriz': '🚶', 'geri döneriz': '🔙', 'yeşil': '🟩', 'mor': '🟪', 'yardım eder, bir büyüğe haber veririm': '🤝', 'oyuna devam ederim': '⚽', 'hemen bir büyüğe haber veririm, 112 aranır': '🚒', 'ateşle oynarım': '🔥', 'saklanırım': '🙈', 'gitmem, hemen ailemin yanına koşarım': '👨‍👩‍👧', 'şekeri alıp onunla giderim': '🍬', 'onunla oyun oynarım': '🎲', 'bir büyüğüme veririm, sahibine ulaşsın': '🤲', 'kendime saklarım': '🙈', 'çöpe atarım': '🗑️', 'mikroplardan korunmak için': '🦠', 'ellerimiz ıslansın diye': '💦', 'sabun bitsin diye': '🧼', 'sağlıklı büyümek için': '💪', 'tabak dolsun diye': '🍽️', 'onu da oyuna alırım': '🤗', 'onu kovarım': '😠', 'oyunu bozarım': '💥', 'parmak kaldırıp sıramı beklerim': '✋', 'bağırırım': '📢', 'sıranın üstüne çıkarım': '🧗', 'yaya geçidinden, sağa sola bakarak geçeriz': '🚸', 'koşarak geçeriz': '🏃', 'arabaların arasından geçeriz': '🚗', 'doğruyu söyler, özür dilerim': '🙇', 'saklarım': '🙈', 'başkası kırdı derim': '👉', 'dinlenip sabah zinde kalkmak için': '🌞', 'yatak boş kalmasın diye': '🛏️', 'gece televizyon izlemek için': '📺', 'su çok değerlidir, israf etmeyiz': '💧', 'musluk bozulsun diye': '🚰', 'su kirli olduğu için': '🤢', 'hiçbir şey demem': '😶', 'git buradan': '😠', 'bir büyüğüme haber veririm': '🗣️', 'ona taş atarım': '🪨', 'kovalarım': '🏃', 'güvende olmak için': '🛡️', 'kemer güzel olduğu için': '🎀', 'uyumak için': '😴', 'özür dilerim, geç kaldım': '🙇', 'siz geç kaldınız derim': '👉', 'dişlerimizi tedavi eden doktor': '🦷', 'mektup getiren kişi': '📮', 'mektupları getiren kişi': '📮', 'yangın söndüren kişi': '🧑‍🚒', 'uçak kullanan kişi': '👨‍✈️', 'hasta bakan kişi': '🧑‍⚕️', 'araba tamir eden kişi': '🔧', 'tarlada ürün yetiştiren kişi': '👩‍🌾', 'ders anlatan kişi': '🧑‍🏫', 'uçağı kullanan kişi': '👨‍✈️', 'yemek pişiren kişi': '🧑‍🍳', 'küçük şeyleri büyük gösteren araç': '🔍', 'saati gösteren araç': '⌚', 'su içtiğimiz kap': '🥤', 'yönleri gösteren araç': '🧭', 'yerleri gösteren çizim': '🗺️', 'bir yemek tarifi': '📜', 'bir şarkı': '🎵', 'içinde para biriktirdiğimiz kutu': '🐷', 'çiçek diktiğimiz saksı': '🪴', 'su içtiğimiz bardak': '🥛', 'kendimizi görebildiğimiz parlak cam': '🪞', 'yemek yaptığımız kap': '🍲', 'bir oyuncak top': '⚽', 'kampta içinde uyuduğumuz bez ev': '⛺', 'denizde giden taşıt': '🚢', 'bir çalgı': '🎸', 'karanlıkta ışık veren araç': '🔦', 'saç kurutan araç': '💨', 'ses çıkaran oyuncak': '🪀', 'kapıyı açıp kilitlemeye yarar': '🔑', 'yemek yemeye yarar': '🍴', 'resim çizmeye yarar': '🖍️', 'demiri kendine çeken şey': '🧲', 'suyu ısıtan şey': '♨️', 'kâğıdı kesen şey': '✂️', 'başkalarına yardım etmeyi seven': '🤗', 'hep kızan': '😡', 'hiç oyun oynamayan': '😐', 'her zaman doğruyu söyleyen': '🙋', 'yalan söyleyen': '🤥', 'çok hızlı koşan': '🏃', 'acele etmeden bekleyebilen': '⏳', 'hemen kızan': '😡', 'hiç uyumayan': '🥱', 'çok sayıda ağacın olduğu yer': '🌲', 'çok sayıda evin olduğu yer': '🏘️', 'kumdan bir tepe': '🏜️', 'çok sıcak, kumlu ve az yağmur alan yer': '🏜️', 'karla kaplı soğuk yer': '🏔️', 'bir tür içecek': '🧃', 'gemilerin yanaştığı yer': '⚓', 'uçakların indiği yer': '🛬', 'ekmek satılan yer': '🥖', 'uçakların kalkıp indiği yer': '🛫', 'kitap okunan yer': '📚', 'gökyüzündeki yıldızları yakından gösteren araç': '🔭', 'yemek pişiren araç': '🍳', 'bir tür ayakkabı': '👟'
};

/* yazının resmini bul: sözlük, sonra 0–10 arası sayılar için nokta resmi */
function picFor(text) {
  const t = String(text).trim();
  if (/\p{Extended_Pictographic}/u.test(t) || /<(svg|img|div)/i.test(t)) return '';
  if (/^\d+$/.test(t)) { const n = +t; return n > 0 && n <= 10 ? `<span class="dots">${'●'.repeat(n)}</span>` : ''; }
  const k = trLower(t.replace(/<[^>]*>/g, '')).replace(/[.!?…]+$/, '').replace(/\s+/g, ' ').trim();
  return PIC[k] || '';
}
/* seçeneğe resim ekle: resim üstte, yazı altta */
function withPic(html, text) {
  /* "📢 Bağırırız" gibi baştaki resmi aynı düzene getir */
  const m = String(html).match(/^((?:\p{Extended_Pictographic}|\p{Regional_Indicator})[\uFE0F\u200D\p{Extended_Pictographic}\p{Regional_Indicator}]*)\s+(.+)$/u);
  if (m) return `<span class="oe">${m[1]}</span><span class="ot">${m[2]}</span>`;
  const p = picFor(/^\s*\d+\s*$/.test(String(html)) || text == null ? html : text);
  return p ? `<span class="oe">${p}</span><span class="ot">${html}</span>` : html;
}

/* resim → ad (Hangisi farklı, Grubu bul) */
const EMO_NAME = {
  '🍎': 'elma', '🍌': 'muz', '🍇': 'üzüm', '🚗': 'araba', '🐶': 'köpek', '🐱': 'kedi', '🐰': 'tavşan', '🌹': 'gül', '🚌': 'otobüs', '🚲': 'bisiklet',
  '🍕': 'pizza', '👕': 'tişört', '👖': 'pantolon', '🧦': 'çorap', '🥕': 'havuç', '🍅': 'domates', '🥦': 'brokoli', '⚽': 'top', '🥁': 'davul',
  '🎸': 'gitar', '🎹': 'piyano', '🍞': 'ekmek', '🔴': 'kırmızı', '🔵': 'mavi', '🟢': 'yeşil', '🐟': 'balık', '✏️': 'kalem', '🖍️': 'boya kalemi',
  '🖊️': 'tükenmez kalem', '🐬': 'yunus', '🐙': 'ahtapot', '🐫': 'deve', '☀️': 'güneş', '🌙': 'ay', '⭐': 'yıldız', '🪑': 'sandalye', '🍓': 'çilek',
  '🍐': 'armut', '🐄': 'inek', '🐴': 'at', '✈️': 'uçak', '🚢': 'gemi', '🧥': 'mont', '👗': 'elbise', '🌽': 'mısır', '🥒': 'salatalık', '🎺': 'trompet', '🎻': 'keman',
  '🐑': 'koyun', '🐐': 'keçi', '🚜': 'traktör', '🍒': 'kiraz', '🍉': 'karpuz', '🦁': 'aslan', '🐯': 'kaplan', '🐻': 'ayı', '🌻': 'ayçiçeği', '🚁': 'helikopter', '🚀': 'roket', '🍔': 'hamburger', '🌷': 'lale', '🐸': 'kurbağa', '🧢': 'şapka', '🎩': 'silindir şapka', '👒': 'hasır şapka', '👟': 'spor ayakkabı', '👢': 'çizme', '🩴': 'terlik', '🍰': 'pasta', '🍩': 'halka tatlı', '🍪': 'kurabiye', '🥛': 'süt', '🧃': 'meyve suyu', '🍵': 'çay', '🧸': 'oyuncak ayı', '🦅': 'kartal', '🦜': 'papağan', '🦉': 'baykuş', '🔨': 'çekiç', '🪚': 'testere', '🪛': 'tornavida', '🏀': 'basketbol topu', '🎾': 'tenis topu', '📕': 'kitap', '🌧️': 'yağmur', '❄️': 'kar', '🌩️': 'şimşek', '🧑‍⚕️': 'doktor', '🧑‍🏫': 'öğretmen', '🧑‍🚒': 'itfaiyeci', '🔺': 'üçgen', '🟦': 'kare', '⚪': 'daire', '🛏️': 'yatak', '🛋️': 'koltuk', '🐝': 'arı', '🐞': 'uğur böceği', '🦋': 'kelebek', '🐘': 'fil', '🥄': 'kaşık', '🍴': 'çatal', '🔪': 'bıçak', '1️⃣': 'bir', '2️⃣': 'iki', '3️⃣': 'üç', '🅰️': 'A harfi', '🌭': 'sosisli', '🧱': 'tuğla', '🐦': 'kuş', '🦆': 'ördek', '💧': 'su', '☕': 'kahve'
};
