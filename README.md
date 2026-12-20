# Fıstık'ın Adaları

Özel öğrenme güçlüğü olan 1. sınıf öğrencileri için sesli, resimli bir öğrenme uygulaması. Minik baykuş Fıstık ile adaları gezerek çocuk şunları öğrenir:

- **İlk Okuma Yazma:** MEB harf sırasıyla harf, hece, kelime, cümle ve metin
- **Türkçe, Matematik, Hayat Bilgisi, Müzik:** TYMM 2026 1. sınıf konularına göre
- **Genel Kültür:** benzerlikler, hangisi farklı, genel bilgi, sözcük bilgisi ve diğer düşünme oyunları

Özel eğitim ilkeleri: önce öğretilir sonra sorulur, her seçenekte resim ve yazı vardır, ipuçları kademeli verilir, her soruda en az 3 seçenek bulunur.

## iPhone'a kurma

1. Safari'de uygulamanın adresini aç.
2. Alttaki **Paylaş** düğmesine (yukarı ok) dokun.
3. **Ana Ekrana Ekle**'yi seç ve **Ekle**'ye dokun.
4. Ana ekranda Fıstık simgesi çıkar. Uygulama tam ekran açılır ve bir kez açılan bölümler internetsiz de çalışır.

Ses gelmezse telefonun yanındaki sessiz düğmesini kapat ve sesi aç.

## Teknik

Kurulum gerektirmeyen düz HTML, CSS ve JavaScript. Yerelde denemek için:

```
python3 -m http.server 8000
```

## Lisanslar

- Fıstık'ın sesi [Piper](https://github.com/rhasspy/piper) ile [99eren99/piper-turkish-tts](https://huggingface.co/99eren99/piper-turkish-tts) erkek ses modelinden üretildi. Model sayfasında lisans belirtilmediği için kayıtlı sesler yalnızca kişisel ve ticari olmayan eğitim amaçlı kullanılmalıdır.
- Ders içerikleri MEB/TYMM 2026 1. sınıf kitaplarına dayanır. Genel Kültür soruları bu uygulama için özgün hazırlanmıştır ve herhangi bir testin maddesi değildir.
- Simgedeki baykuş Noto Color Emoji'den alınmıştır (Apache 2.0).
