# Bysmell — Konsept E-ticaret Demosu (Medya333)

Tek dosyalık çalışan demo: `dist/index.html` (sunucu gerektirmez; çevrimdışı çalışır, yalnızca Google Fonts çevrimiçi yüklenir).
Yeniden derlemek için: `python3 build.py`

## Modüller (src/)
- `data.js` — veri katmanı (20 temsili ürün, mağazalar, kuponlar, içerik). Gerçek backend'de API ile değiştirilir.
- `images.js` — özgün SVG şişe, nota, sahne, harita ve grafik üreticisi.
- `core.js` — LocalStorage veri deposu, yönlendirici, sepet/kupon/kargo hesapları, arama, ortak bileşenler.
- `shop.js` — müşteri sayfaları (ana sayfa, listeleme+filtre, ürün, koku bulucu, hediye, mağazalar, sepet, ödeme, hesap).
- `admin.js` — yönetim paneli (#/admin).

## Notlar
- Ürünler, fiyatlar, stoklar ve görseller temsilidir. Ödeme simülasyondur, kart verisi toplanmaz.
- `noindex` meta etiketi ekli.
- Next.js'e taşımada: data.js → API/DB, core.js store → Zustand/React Query, sayfalar → app router route'ları.

## Yayın (Vercel)
- Statik site; build komutu gerekmez (Framework: Other, Output: kök dizin).
- `vercel.json` tüm yanıtlara `X-Robots-Tag: noindex, nofollow` ekler; `index.html` içinde `<meta name="robots" content="noindex">` var.
- Kaynak değişince: `python3 build.py` → `index.html` yeniden üretilir.
