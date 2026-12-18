/* ==========================================================
   İKONLAR (yalnızca arayüz) + YÖNETİM GRAFİKLERİ
   ========================================================== */
let _uid = 0;
const uid = p => (p||"g") + (++_uid).toString(36);
/* ---------- Icon set (lucide tarzı, çizgi ikonlar) ---------- */
const ICONS = {
  search:'<circle cx="11" cy="11" r="7"/><path d="M20.5 20.5 16 16"/>',
  user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/>',
  heart:'<path d="M12 20.5s-7.5-4.6-9.2-9.4C1.6 7.6 3.9 4.5 7.2 4.5c2 0 3.6 1.1 4.8 2.8 1.2-1.7 2.8-2.8 4.8-2.8 3.3 0 5.6 3.1 4.4 6.6C19.5 15.9 12 20.5 12 20.5z"/>',
  bag:'<path d="M5 8h14l-1.2 12.2a1 1 0 0 1-1 .8H7.2a1 1 0 0 1-1-.8z"/><path d="M9 8V6.5a3 3 0 0 1 6 0V8"/>',
  menu:'<path d="M3 7h18M3 12h18M3 17h12"/>',
  x:'<path d="M6 6l12 12M18 6 6 18"/>',
  chevR:'<path d="m9 5 7 7-7 7"/>', chevL:'<path d="m15 5-7 7 7 7"/>', chevD:'<path d="m5 9 7 7 7-7"/>',
  arrow:'<path d="M4 12h16m-6-6 6 6-6 6"/>', arrowL:'<path d="M20 12H4m6-6-6 6 6 6"/>',
  plus:'<path d="M12 5v14M5 12h14"/>', minus:'<path d="M5 12h14"/>',
  trash:'<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>',
  pin:'<path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
  clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  phone:'<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/>',
  gift:'<rect x="3" y="8" width="18" height="5"/><path d="M5 13v8h14v-8M12 8v13M12 8S10.5 3 8 4s0 4 4 4zm0 0s1.5-5 4-4 0 4-4 4z"/>',
  filter:'<path d="M4 6h16M7 12h10M10 18h4"/>',
  check:'<path d="M5 12.5 10 17 19 7"/>',
  store:'<path d="M4 9 5.5 4h13L20 9M4 9h16v11H4zM4 9a2.7 2.7 0 0 0 5.3 0 2.7 2.7 0 0 0 5.4 0 2.7 2.7 0 0 0 5.3 0M10 20v-5h4v5"/>',
  truck:'<path d="M2 6h12v10H2zM14 10h4l3 3v3h-7"/><circle cx="6" cy="18" r="2"/><circle cx="17" cy="18" r="2"/>',
  box:'<path d="M3 7.5 12 3l9 4.5v9L12 21l-9-4.5zM3 7.5 12 12l9-4.5M12 12v9"/>',
  home:'<path d="M3 11 12 4l9 7M5 10v10h14V10"/>',
  compass:'<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5z"/>',
  drop:'<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/>',
  grid:'<rect x="4" y="4" width="7" height="7"/><rect x="13" y="4" width="7" height="7"/><rect x="4" y="13" width="7" height="7"/><rect x="13" y="13" width="7" height="7"/>',
  edit:'<path d="M4 20h4L19 9l-4-4L4 16zM14 6l4 4"/>',
  eye:'<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  eyeOff:'<path d="M3 3l18 18M10.6 5.1A10 10 0 0 1 12 5c6.5 0 10 7 10 7a17 17 0 0 1-3 3.9M6.6 6.6C3.8 8.4 2 12 2 12s3.5 7 10 7a9.6 9.6 0 0 0 5.4-1.6"/>',
  logout:'<path d="M15 4h4v16h-4M10 8l-4 4 4 4M6 12h11"/>',
  chart:'<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
  tag:'<path d="M3 12V4h8l10 10-8 8z"/><circle cx="7.5" cy="8" r="1.4"/>',
  file:'<path d="M6 3h8l5 5v13H6zM14 3v5h5M9 13h7M9 17h7"/>',
  layers:'<path d="m12 3 9 5-9 5-9-5zM3 13l9 5 9-5"/>',
  settings:'<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M2 12h3M19 12h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1"/>',
  ig:'<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".8"/>',
  mail:'<rect x="3" y="5" width="18" height="14"/><path d="m3 6 9 7 9-7"/>',
  refresh:'<path d="M20 12a8 8 0 1 1-2.3-5.7M20 4v5h-5"/>',
  zoom:'<circle cx="11" cy="11" r="7"/><path d="M20.5 20.5 16 16M11 8v6M8 11h6"/>',
  info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/>',
  sparkle:'<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6"/>',
  wa:'<path d="M4 20l1.3-4A8 8 0 1 1 8 18.7z"/><path d="M9 9.5c.3 2 2.5 4.2 4.5 4.5l1-1 2 1-.5 1.5c-3 .5-7.5-4-7-7L10.5 8l1 2z"/>',
  ext:'<path d="M14 4h6v6M20 4 11 13M18 14v6H4V6h6"/>',
  copy:'<rect x="8" y="8" width="12" height="12"/><path d="M16 8V4H4v12h4"/>',
  card:'<rect x="2.5" y="5" width="19" height="14" rx="1.5"/><path d="M2.5 10h19M6 15h4"/>',
  upload:'<path d="M12 16V4m-5 5 5-5 5 5M4 20h16"/>'
};
function ic(name, cls){ return `<svg class="${cls||''}" width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name]||''}</svg>`; }

function chartSVG(series, opts){
  opts = opts||{}; const W=720,H=240,pl=48,pb=28,pt=10;
  const max = Math.max(1,...series.map(s=>s.v));
  const step = (W-pl)/series.length, bw = Math.min(28, step*.56);
  const nice = Math.ceil(max/1000)*1000||max;
  const grid = [0,.25,.5,.75,1].map(t=>{const y=pt+(H-pb-pt)*(1-t);return `<line x1="${pl}" x2="${W}" y1="${y}" y2="${y}" stroke="#EEECE8"/><text x="${pl-8}" y="${y+4}" text-anchor="end" font-size="10" fill="#A8A29E" font-family="Jost,Arial">${fmtK(nice*t)}</text>`;}).join('');
  const bars = series.map((s,i)=>{const h=(H-pb-pt)*s.v/nice, x=pl+i*step+(step-bw)/2, y=H-pb-h;return `<g><title>${s.l}: ${fmtTL(s.v)}</title><rect x="${x}" y="${y}" width="${bw}" height="${Math.max(0,h)}" fill="${s.hl?'#B79972':'#17110E'}" rx="1"/>${i%Math.ceil(series.length/10)===0||series.length<=10?`<text x="${x+bw/2}" y="${H-8}" text-anchor="middle" font-size="10" fill="#A8A29E" font-family="Jost,Arial">${s.l}</text>`:''}</g>`;}).join('');
  return `<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Satış grafiği">${grid}${bars}</svg>`;
}
function fmtK(n){return n>=1000?(Math.round(n/100)/10).toLocaleString('tr-TR')+'B':Math.round(n).toString();}
/* ==========================================================
   GÖRSEL KATMANI — Bysmell görsel paketi (yapay zekâ ile üretilmiş,
   temsili konsept fotoğraflar). Yol: images/bysmell/
   Küçük kopyalar (560 px) images/bysmell/sm/ altında, derlemede üretilir.
   ========================================================== */
const IMG_DIR = "images/bysmell/";
const IMG_DIM = window.__IMG_DIM || {};     // {dosya: [w,h,hasSmall]}
function hasImg(f){ return !!IMG_DIM[f]; }
function imgTag(f, alt, o){
  o = o||{}; const d = IMG_DIM[f];
  if(!d) return `<div class="ph ${o.cls||''}" role="img" aria-label="${esc(alt)}"><span>${esc(o.phLabel||alt)}</span></div>`;
  const src = IMG_DIR+f+".webp";
  const set = d[2] ? `srcset="${IMG_DIR}sm/${f}.webp 560w, ${src} ${d[0]}w" sizes="${o.sizes||'(max-width:767px) 50vw, 25vw'}"` : "";
  return `<img class="${o.cls||''}" src="${d[2]&&!o.big?IMG_DIR+'sm/'+f+'.webp':src}" ${set} width="${d[0]}" height="${d[1]}" alt="${esc(alt)}" ${o.eager?'fetchpriority="high" loading="eager"':'loading="lazy"'} decoding="async">`;
}
function photoFile(p){ return p.photo || p.slug; }
function hasProductPhoto(p){ return !!(p.photoData) || hasImg(photoFile(p)); }
function productPhoto(p, o){
  o = o||{};
  if(p.photoData) return `<img class="${o.cls||''}" src="${p.photoData}" width="1122" height="1402" alt="${esc(p.name)} — temsili ürün fotoğrafı" loading="lazy" decoding="async">`;
  return imgTag(photoFile(p), `${p.name} — temsili konsept ürün fotoğrafı`, {...o, phLabel:p.name});
}
function productSVG(p){ return productPhoto(p); }  // geriye dönük uyumluluk: tüm çağrılar fotoğrafa bağlanır
const FAM_IMG = {odunsu:"koku-odunsu", ciceksi:"koku-ciceksi", oryantal:"koku-oryantal", ferah:"koku-ferah", meyvemsi:"koku-meyvemsi", baharatli:"koku-baharatli"};
function familyPhoto(fam, o){ const f=FAMILIES[fam]; return imgTag(FAM_IMG[fam], (f?f.label:fam)+" koku ailesi — temsili görsel", {sizes:"(max-width:767px) 50vw, 16vw", ...(o||{})}); }
const NOTE_FAM = {citrus:"ferah", wave:"ferah", wood:"odunsu", grass:"odunsu", leaf:"odunsu", flower:"ciceksi", iris:"ciceksi", lavender:"ciceksi", rose:"ciceksi",
  spice:"baharatli", pod:"baharatli", saffron:"baharatli", stick:"baharatli", root:"baharatli", vanilla:"oryantal", bean:"oryantal", honey:"oryantal",
  amber:"oryantal", smoke:"oryantal", leather:"oryantal", musk:"oryantal", berry:"meyvemsi", peach:"meyvemsi", pear:"meyvemsi", fig:"meyvemsi"};
function noteFamily(name){ if(name==="Pembe Biber") return "baharatli"; const a = NOTE_ART[name]; return (a && NOTE_FAM[a[0]]) || "oryantal"; }
function scene(f, alt, o){ return imgTag(f, alt, {sizes:"100vw", big:true, ...(o||{})}); }
function heroLayersOK(){ return ["hero-plate-desktop","hero-plate-mobile","spray-top-open","spray-top-pressed","hero-cap-desktop","hero-cap-mobile"].every(hasImg); }
const NOTE_IMG = {"Amber":"not-amber","Vanilya":"not-vanilya","Sandal ağacı":"not-sandal","Sandal":"not-sandal"};
function heroNotes(){
  return [["Amber","Sıcak reçine"],["Vanilya","Yumuşak tatlılık"],["Sandal ağacı","Kremsi odun"]].map(([n,d])=>`<div class="xnote"><span class="im">${imgTag(NOTE_IMG[n], n+" — temsili nota görseli", {sizes:"108px"})}</span><span><b>${n}</b><small>${d}</small></span></div>`).join("");
}
function noteImgKey(n){ const t=String(n).toLocaleLowerCase("tr"); return /amber|kehribar/.test(t)?"not-amber":/vanilya|vanilla/.test(t)?"not-vanilya":/sandal/.test(t)?"not-sandal":null; }
