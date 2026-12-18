# bySmell — görsel entegrasyon talimatı

Mevcut bySmell e-ticaret konsept demosunu güncelle. Paketteki 26 fotoğrafı kullan; mevcut SVG/CSS şişe çizimlerini ve sentetik dekoratif görselleri kaldır. Tüm dosyalar /public/images/bysmell/ içindedir; tarayıcıda /images/bysmell/ yoluyla çağır. Framework farklıysa eşdeğer statik dizine taşı. Görsel kaderini CSS illüstrasyonuna bırakma.

## Ana kampanya
- Masaüstü: hero-desktop.webp, 16:9; metin ve CTA solda, şişeler sağda. Koyu espresso zeminde açık renk metin. Görüntüyü gereksiz koyulaştırma.
- Mobil: hero-mobile.webp, 4:5; üstte açık renk metin, altta şişeler. picture/source veya framework eşdeğeriyle doğru dosyayı yükle. Metin çakışırsa hafif gradyan ya da ayrı metin alanı kullan.
- Hero metni canlı HTML olsun, fotoğrafın içine yazı ekleme. Hero eager ve yüksek öncelikli, diğer fotoğraflar lazy. Mobilde kırpılma ve kontrastı doğrula.

## Ürün kataloğu
Her ürünün kartı, arama sonucu, ürün detay sayfası, favori ve sepet görseli aynı dosyaya bağlansın. Ürün adlarını demo verisiyle eşleştir; bir ürünün dosyasını başka ürün diye kullanma. Görseller aynı 4:5 oranında olmalı, kesilmeden görünmeli. Mevcut demo verisinde eşleşmeyen ürünler varsa onları bu sunumda gizle veya ayrı temsili içerik olarak işaretle. Şu 12 dosya kullanılacak:

- Ambre Lumière: ambre-lumiere.webp
- Beyaz Keten: beyaz-keten.webp
- Siyah Oud: siyah-oud.webp
- Kırmızı Meyveler: kirmizi-meyveler.webp
- Kuzey Sediri: kuzey-sediri.webp
- Yasemin Gecesi: yasemin-gecesi.webp
- Safran Yolu: safran-yolu.webp
- Şeftali Bahçesi: seftali-bahcesi.webp
- Bal Amber: bal-amber.webp
- Kadife Vanilya: kadife-vanilya.webp
- Gül ve Tütsü: gul-ve-tutsu.webp
- Sandal Sütü: sandal-sutu.webp

Her ürüne yalnızca tek görsel sağlanmıştır; sahte alternatif ürün açısı veya tekrarlı galeri oluşturma.

## Kategoriler
Kadın: kategori-kadin.webp; erkek: kategori-erkek.webp; unisex: kategori-unisex.webp; hediye: kategori-hediye.webp. Eşit oranlı kartlarda hafif hover zoom ve okunur HTML başlık kullan. Fotoğrafları gereksiz kaplayan kart içi panellerden kaçın.

## Koku aileleri
Odunsu: koku-odunsu.webp; Çiçeksi: koku-ciceksi.webp; Oryantal: koku-oryantal.webp; Ferah: koku-ferah.webp; Meyvemsi: koku-meyvemsi.webp; Baharatlı: koku-baharatli.webp. Bunları seçilebilir koku kategorisi ve keşif akışında göster, ürün fotoğrafı yerine kullanma.

## Editoryal
- editorial-koku-kesfi.webp: koku keşfi / parfüm deneyimi bölümü.
- editorial-magaza.webp: marka atmosferi için hayali butik tasarım konsepti; gerçek mağaza fotoğrafı ya da şube kanıtı gibi sunma. Gerçek mağaza adresi veya fiziksel mağaza iddiası uydurma.

## Görsel tasarım
Premium, modern niş parfüm markası. Önerilen palet: espresso #17110E, sıcak fildişi #F7F6F2, taş #DED3C5, şampanya altın #B79972. Koyu kampanya ile açık katalog arasında kontrast yarat. Gereksiz rozetleri, dekoratif metinleri ve aşırı bej görünümü azalt. Ürün detayında okunur tipografi, net fiyat ve sepete ekle butonu. Mevcut arama, filtre, favori, sepet, demo ödeme ve diğer çalışan akışları bozma; gerçek satın alma veya tahsilat yapma.

Görseller yapay zekâ ile üretilmiş orijinal konsept görsellerdir; gerçek bySmell ürünlerini, ambalajlarını, içeriklerini veya mağazasını doğrulamaz. Site üzerinde açıkça bağımsız konsept demo olduğunu belirt. Marka onayı ve gerçek ürün verileri olmadan gerçek ticari katalog olarak yayına alma.

## Kontrol
Görsel URL’leri 404 vermesin. Görsellerde width/height veya aspect-ratio ve anlamlı alt metin kullan. Masaüstü ve mobil ekranlarda taşma, kırpılmış şişe, okunaksız yazı ve boş görsel kalmadığını kontrol et. Çalışan filtre/sepet işlevlerini test et.

## Paket manifesti
| Dosya | Boyut | Dosya ağırlığı |
| --- | --- | --- |
| ambre-lumiere.webp | 1122 × 1402 | 125 KB |
| bal-amber.webp | 1122 × 1402 | 150 KB |
| beyaz-keten.webp | 1122 × 1402 | 86 KB |
| editorial-koku-kesfi.webp | 1536 × 1024 | 157 KB |
| editorial-magaza.webp | 1536 × 1024 | 229 KB |
| gul-ve-tutsu.webp | 1122 × 1402 | 91 KB |
| hero-desktop.webp | 1672 × 941 | 162 KB |
| hero-mobile.webp | 1122 × 1402 | 114 KB |
| kadife-vanilya.webp | 1122 × 1402 | 65 KB |
| kategori-erkek.webp | 1122 × 1402 | 136 KB |
| kategori-hediye.webp | 1122 × 1402 | 234 KB |
| kategori-kadin.webp | 1122 × 1402 | 162 KB |
| kategori-unisex.webp | 1122 × 1402 | 145 KB |
| kirmizi-meyveler.webp | 1122 × 1402 | 118 KB |
| koku-baharatli.webp | 1254 × 1254 | 348 KB |
| koku-ciceksi.webp | 1254 × 1254 | 143 KB |
| koku-ferah.webp | 1254 × 1254 | 306 KB |
| koku-meyvemsi.webp | 1254 × 1254 | 231 KB |
| koku-odunsu.webp | 1254 × 1254 | 362 KB |
| koku-oryantal.webp | 1254 × 1254 | 276 KB |
| kuzey-sediri.webp | 1122 × 1402 | 90 KB |
| safran-yolu.webp | 1122 × 1402 | 123 KB |
| sandal-sutu.webp | 1122 × 1402 | 73 KB |
| seftali-bahcesi.webp | 1122 × 1402 | 94 KB |
| siyah-oud.webp | 1122 × 1402 | 84 KB |
| yasemin-gecesi.webp | 1122 × 1402 | 97 KB |
