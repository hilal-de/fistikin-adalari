/* Ana ekran, ebeveyn/öğretmen paneli, başlatma */
'use strict';
const ISLANDS = [
  { k: 'okuma', n: 'İlk Okuma Yazma', i: '📖', big: true, p: () => Okuma.progress(), go: () => Okuma.home() },
  { k: 'turkce', n: 'Türkçe', i: '🔤', p: () => App.frac('tr:'), go: () => Turkce.home() },
  { k: 'mat', n: 'Matematik', i: '🔢', p: () => App.frac('mat:', 15), go: () => Mat.home() },
  { k: 'hayat', n: 'Hayat Bilgisi', i: '🌍', p: () => App.frac('hb:', 22), go: () => Hayat.home() },
  { k: 'genel', n: 'Genel Kültür', i: '🧠', p: () => App.frac('gk:', 12), go: () => Genel.home() },
  { k: 'muzik', n: 'Müzik', i: '🎵', p: () => App.frac('mz:', 8), go: () => Muzik.home() }
];
const App = {
  frac(prefix, total) { const n = Object.keys(Store.d.done).filter(k => k.startsWith(prefix)).length; return Math.min(1, n / (total || 23)); },
  home() {
    TTS.stop();
    const app = $('#app'); app.innerHTML = '';
    const sea = h(`<div class="sea">
      <div class="hero">${OWL_SVG}<div><h1>Fıstık'ın Adaları</h1><p>Merhaba! Ben Fıstık. Hangi adaya gidelim?</p></div><span class="stars" style="margin-left:auto">⭐ ${Store.d.stars}</span></div>
      <div class="islands"></div>
      <div class="homefoot"><button class="pill" data-a="hello">🔊 Fıstık’ı dinle</button><button class="pill" data-a="parent">👩‍🏫 Öğretmen / Ebeveyn</button></div></div>`);
    app.appendChild(sea);
    const box = $('.islands', sea);
    ISLANDS.forEach(I => {
      const pr = Math.round(I.p() * 100);
      const el = h(`<button class="island ${I.big ? 'big' : ''}"><div class="ico">${I.i}</div><span class="nm">${I.n}</span><span class="pg"><i style="width:${pr}%"></i></span></button>`);
      el.onclick = () => { SFX.ac(); SFX.click(); Nav.stack = [I.go]; I.go(); window.scrollTo(0, 0); };
      box.appendChild(el);
    });
    $('[data-a=hello]', sea).onclick = () => { SFX.ac(); say('Merhaba! Ben Fıstık. Birlikte okumayı, saymayı ve pek çok şeyi öğreneceğiz. İlk Okuma Yazma adasından başlayalım mı?'); };
    $('[data-a=parent]', sea).onclick = async () => { if (await parentGate('Ayarlar ve ilerleme raporu yetişkinler içindir.')) { Nav.stack = [() => App.parent()]; App.parent(); } };
    VOICE.load().then(() => { if (!VOICE.on() && TTS.ready && TTS.ok && !TTS.voices.length && sea.isConnected) sea.querySelector('.hero').after(h('<div class="warn" style="position:relative;z-index:2">Bu cihazda Türkçe ses bulunamadı. Sesli okuma için cihaz ayarlarından Türkçe metin okuma sesini (ör. “Yelda”) yükleyin.</div>')); });
  },
  /* açılış: "Başla" dokunuşu iPhone'da sesi açar */
  start() {
    const app = $('#app'); app.innerHTML = '';
    const s = h(`<div class="boot">
      <div style="width:150px;margin:0 auto">${OWL_SVG}</div>
      <h1>Fıstık'ın Adaları</h1>
      <button class="go" data-a="go" style="font-size:30px;padding:18px 44px">▶️ Başla</button>
      <p class="note" style="margin-top:22px">🔊 Ses gelmezse: telefonun yanındaki sessiz mod düğmesini kapatın ve sesi açın.</p>
      <p class="note" id="diag" style="font-size:13px;opacity:.7"></p></div>`);
    app.appendChild(s);
    const diag = () => { const d = $('#diag', s); if (d) d.textContent = AudioUnlock.report(); };
    diag(); setTimeout(diag, 1500); setTimeout(diag, 3500);
    $('[data-a=go]', s).onclick = async () => {
      AudioUnlock.run();
      App.home();
      await sleep(300);
      say('Merhaba! Ben Fıstık. Hangi adaya gidelim?');
    };
  },
  parent() {
    const b = screen('Öğretmen / Ebeveyn Paneli');
    const s = Store.s;
    const voices = TTS.voices;
    const p1 = h(`<div class="panel"><h3>🔊 Ses</h3>
      <label>Konuşan ses <select id="engine"><option value="fistik" ${s.engine !== 'cihaz' ? 'selected' : ''}>👨 Fıstık'ın sesi (erkek, uygulamada kayıtlı)</option><option value="cihaz" ${s.engine === 'cihaz' ? 'selected' : ''}>📱 Cihazın kendi sesi</option></select></label>
      <p class="note">Fıstık'ın sesi açıkken, kayıtta bulunmayan nadir cümleler cihazın sesiyle okunur. Hız ve ses seçimi cihazın sesi içindir.</p>
      <label>Konuşma hızı <input type="range" id="rate" min="0.5" max="1.2" step="0.05" value="${s.rate}"><b id="rv">${s.rate}</b></label>
      <label>Ses <select id="voice">${voices.length ? voices.map(v => `<option ${v === TTS.voice ? 'selected' : ''} value="${esc(v.name)}">${TTS.isMale(v) ? '👨 ' : ''}${esc(v.name)}</option>`).join('') : '<option>Türkçe ses bulunamadı</option>'}</select></label>
      <button class="chip" id="test">Dene: “Bu a harfi. Ela nane al.”</button>
      <p class="note">${voices.length ? voices.length + ' Türkçe ses bulundu.' + (voices.some(v => TTS.isMale(v)) ? ' Erkek sesler 👨 ile işaretli; uygulama önce erkek sesi seçer.' : ' Bu cihazda Türkçe erkek ses yok. Windows/Edge tarayıcısında “Ahmet”, Windows’ta “Tolga” erkek sesleri vardır.') : 'Cihazınızda Türkçe metin okuma sesi yok. iPhone/iPad: Ayarlar › Erişilebilirlik › Seslendirilen İçerik › Sesler › Türkçe. Android: Ayarlar › Metin okuma › Google, Türkçe dil paketi. Windows: Ayarlar › Zaman ve dil › Konuşma › Türkçe ses ekle.'}</p></div>`);
    b.appendChild(p1);
    $('#engine', p1).onchange = e => { s.engine = e.target.value; Store.save(); };
    $('#rate', p1).oninput = e => { s.rate = +e.target.value; $('#rv', p1).textContent = s.rate; Store.save(); };
    $('#voice', p1).onchange = e => { s.voice = e.target.value; Store.save(); TTS.init(); };
    $('#test', p1).onclick = () => say('Bu a harfi. Ela nane al.');
    const p2 = h(`<div class="panel"><h3>⚙️ Öğretim</h3>
      <label><input type="checkbox" id="unlock" ${s.unlockAll ? 'checked' : ''} style="width:24px;height:24px"> Tüm harfleri ve metinleri aç (sınıfta kaldığı yerden devam etmek için)</label>
      <label><input type="checkbox" id="sylc" ${s.sylColor ? 'checked' : ''} style="width:24px;height:24px"> Heceleri renkli göster</label>
      <label>Ustalıkla tamamlanan son harf: <select id="setcur">${LETTERS.map((L, i) => `<option value="${i}" ${i === Okuma.cur() - 1 || (Okuma.cur() === 0 && i === 0 && false) ? 'selected' : ''}>${L.l} ${L.U}</option>`).join('')}<option value="-1" ${Okuma.cur() === 0 ? 'selected' : ''}>Henüz yok</option></select></label>
      <p class="note">Çocuğunuz okulda bazı harfleri zaten öğrendiyse son öğrendiği harfi seçin; önceki harfler tamamlandı sayılır.</p></div>`);
    b.appendChild(p2);
    $('#unlock', p2).onchange = e => { s.unlockAll = e.target.checked; Store.save(); };
    $('#sylc', p2).onchange = e => { s.sylColor = e.target.checked; Store.save(); };
    $('#setcur', p2).onchange = e => { const v = +e.target.value; LETTERS.forEach((L, i) => { const r = Store.d.letters[L.l] || (Store.d.letters[L.l] = {}); r.m = i <= v; }); Store.save(); say('Kaydedildi.'); };
    /* ilerleme raporu */
    const rows = LETTERS.map(L => { const r = Store.d.letters[L.l] || {}; return `<tr><td><b>${L.l} ${L.U}</b></td><td>${r.m ? '✅ Öğrendi' : r.tries ? '🔁 Çalışıyor' : '—'}</td><td>${r.tries || 0} deneme</td><td>${r.last != null ? Math.round(r.last * 100) + '%' : ''}</td></tr>`; }).join('');
    const sk = Object.entries(Store.d.skill).map(([k, v]) => `<tr><td>${esc(k)}</td><td>Düzey ${v.lvl}/3</td><td>${v.ok}/${v.n} bağımsız doğru</td><td></td></tr>`).join('');
    const adult = Object.keys(Store.d.adult).length;
    const p3 = h(`<div class="panel"><h3>📊 İlerleme</h3><p>⭐ ${Store.d.stars} yıldız · ${Object.keys(Store.d.done).length} tamamlanan bölüm · ${adult} “birlikte okuduk” onayı · ${SRS.due('ok:', 99).length} bekleyen tekrar</p>
      <div style="overflow-x:auto"><table class="prog">${rows}</table></div>
      <h3 style="margin-top:14px">Beceri düzeyleri (ipucu azaltma)</h3><p class="note">Düzey 0 ve 1: 2 seçenek · 2: 3 seçenek · 3: 4 seçenek. Arka arkaya 2 bağımsız doğruda düzey artar, model gerektiren hatada düşer.</p>
      <div style="overflow-x:auto"><table class="prog">${sk || '<tr><td>Henüz veri yok</td></tr>'}</table></div></div>`);
    b.appendChild(p3);
    const p4 = h(`<div class="panel"><h3>🧭 Uygulama nasıl öğretir?</h3><ul style="font-size:16px;text-align:left">
      <li><b>Önce öğret, sonra sor:</b> Her harf dersi sesi tanıtır, model olur (birleştirme animasyonu), sonra adım adım sorar.</li>
      <li><b>Çok duyulu öğretim:</b> görme (renkli heceler, resimler), işitme (sesli okuma), dokunma (parmakla yazma, heceye dokununca okuma).</li>
      <li><b>İpucu hiyerarşisi:</b> 1. hata → sözel ipucu ve soruyu tekrar dinletme; 2. hata → seçenekler azalır, doğru cevap parlar; 3. hata → Fıstık model olur, çocuk taklit eder.</li>
      <li><b>Önce öğret, sonra sor:</b> doğru cevap soru sorulurken asla gösterilmez; yeni bilgi sorudan önce Fıstık tarafından öğretilir. Başarı arttıkça seçenek sayısı artar (2 → 3 → 4).</li>
      <li><b>Bol tekrar ve aralıklı tekrar:</b> ipucuyla bilinen soru birkaç soru sonra tekrar gelir; öğrenilen harf, hece ve kelimeler 1-2-4-8-16 gün arayla “Günün Tekrarı”nda döner.</li>
      <li><b>Okuduğunu kanıtlama:</b> ilerleme “okudum” düğmesine bağlı değildir. Çocuk resim–kelime eşleme, boşluk doldurma, cümle kurma ve anlama sorularıyla gösterir. İsterseniz “Birlikte okuduk” onayı da verebilirsiniz.</li>
      <li><b>Ustalık kontrolü:</b> harf dersi sonunda ipucusuz 6 soru; %75 ve üstünde sonraki harf açılır, altında ders tekrar önerilir.</li></ul></div>`);
    b.appendChild(p4);
    const p5 = h(`<div class="panel"><h3>🗑️ Sıfırla</h3><button class="chip" id="reset">Tüm ilerlemeyi sil</button><p class="note">İlerleme yalnızca bu cihazdaki tarayıcıda saklanır.</p></div>`);
    b.appendChild(p5);
    $('#reset', p5).onclick = async () => { if (await parentGate('Tüm ilerleme silinecek. Emin misiniz?')) { const st = Store.d.settings; Store.d = null; try { localStorage.removeItem(Store.key); } catch (e) { } Store.load(); Store.d.settings = st; Store.save(); say('İlerleme silindi.'); App.parent(); } };
  }
};
/* başlat */
(function start() {
  Store.load(); TTS.init();
  /* iOS: ses yalnızca gerçek bir dokunuşla (click/touchend) açılır; her dokunuşta ses kapalıysa yeniden dene */
  ['touchend', 'click', 'pointerup', 'keydown'].forEach(ev => window.addEventListener(ev, () => AudioUnlock.run(), true));
  const boot = () => App.start();
  if (document.fonts && document.fonts.ready) Promise.race([document.fonts.ready, sleep(1500)]).then(boot); else boot();
  window.addEventListener('error', e => { try { console.error('Hata:', e.message); } catch (x) { } });
})();
