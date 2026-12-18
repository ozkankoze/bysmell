# Bysmell — Konsept E-ticaret Demosu (Medya333)

Tek dosyalık çalışan demo: `dist/index.html` (sunucu gerektirmez; çevrimdışı çalışır, yalnızca Google Fonts çevrimiçi yüklenir).
Yeniden derlemek için: `python3 build.py`

## Sürüm 2 — editoryal tasarım + görsel paketi
- Görseller: `images/bysmell/` (yapay zekâ ile üretilmiş temsili konsept fotoğraflar; `sm/` 560 px kopyalar). Kaynak talimat: `images/CLAUDE_TALIMAT.md`.
- Görseli olmayan 8 demo ürün (3 set dahil) bu sunumda yayından kaldırıldı; yönetim panelinde "Görsel yok" olarak görünür.
- Önceki tasarım `v1-arsiv` dalında korunuyor.

## Modüller (src/)
- `data.js` veri katmanı · `images.js` ikonlar, grafik ve fotoğraf katmanı · `core.js` depo, yönlendirici, sepet, arama · `shop.js` müşteri sayfaları · `admin.js` yönetim paneli.
- Derleme: `python3 build.py` → `index.html`.

## Yayın (Vercel)
- Statik site; build komutu yok. `vercel.json` tüm yanıtlara `X-Robots-Tag: noindex, nofollow` ekler; sayfada `meta robots noindex` var.
