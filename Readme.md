# Race Condition

Birden fazla işlemin paylaşılan kaynağa aynı anda erişmesidir. Sonuç, erişim sırasına göre değişmektedir. Node.js'de ise event loop'un asenkron yapısından dolayı race condition oluşabilir.

Node.js single thread ile çalışır, yani iki satır kod aynı anda yürütülmez. Ancak await veya .then() ile bir işlem beklenirken, Node bu süreyi boşa harcamaz; event loop üzerinden başka bir isteği işlemeye başlar. Sorun aynı anda çalışma değil, iki isteğin birbirini beklemeden, bu bekleme aralığında birbirinin güncellemesinden habersiz eski veriyle işlem yapmasından kaynaklanr. 

## Oluşma Nedenleri

- **Eş zamanlı erişim** — Birden fazla isteğin aynı veriyi aynı anda okuyup yazmaya çalışması.
- **Atomik olmayan işlemler** — "oku → kontrol et → yaz" gibi tek adımda tamamlanmayan, arada kesintiye açık operasyonlar.
- **Senkronizasyon eksikliği** — Kilit (lock), semafor veya transaction gibi erişimi kontrol eden bir mekanizmanın bulunmaması.
- **Zamanlama** — İşlemlerin `await` sırasında birbirine göre farklı anlarda tamamlanması, hangi isteğin önce/sonra biteceğinin garanti edilememesi.

## Etkileri

- Veri bozulması 
- Öngörülemez davranış
- Güvenlik açıkları 
- Kritik veri tutarsızlığından kaynaklanan sistem hataları

## Önlemek İçin Kullanılan Yöntemler

- **Mutex / Kilit (lock)** — Kritik bölgeye aynı anda yalnızca bir işlemin girmesini garanti eder.
- **Atomik veritabanı operasyonları** — Oku-kontrol-yaz adımlarını tek sorguda birleştirir.
- **Transaction + row-level locking** — İlgili satırı işlem süresince kilitler .
- **Semafor / monitor** — Kaynağa erişimi sayaç veya üst seviye yapılarla kontrollü hale getirir.
- **Message queue** — İşlemleri sıraya alarak aynı anda değil, sırayla işlenmesini sağlar.
