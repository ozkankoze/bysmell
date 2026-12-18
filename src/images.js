/* ==========================================================
   GÖRSEL MOTORU — özgün, temsili SVG ürün ve sahne görselleri
   (Marka görsellerinin kullanım izni doğrulanmadığı için
    tüm görseller burada vektörel olarak üretilir.)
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

/* ---------- color helpers ---------- */
function hex2rgb(h){h=h.replace('#','');if(h.length===3)h=h.split('').map(c=>c+c).join('');const n=parseInt(h,16);return [(n>>16)&255,(n>>8)&255,n&255];}
function rgb2hex(r,g,b){return '#'+[r,g,b].map(v=>Math.max(0,Math.min(255,Math.round(v))).toString(16).padStart(2,'0')).join('');}
function shade(h,amt){const [r,g,b]=hex2rgb(h);if(amt>=0)return rgb2hex(r+(255-r)*amt,g+(255-g)*amt,b+(255-b)*amt);return rgb2hex(r*(1+amt),g*(1+amt),b*(1+amt));}

const MATS = {
  gold:["#7A5A28","#C9A45E","#F3DFA8","#B48A45","#6E5023"],
  silver:["#6F7377","#B9BEC2","#F2F4F5","#A2A7AB","#5F6366"],
  black:["#0B0908","#2E2925","#5A524B","#1E1A17","#070605"],
  wood:["#4A2E1A","#7C5432","#A9784C","#6A4528","#3E2615"],
  ivory:["#BFB29C","#E6DCCB","#FBF6EC","#DCCFBA","#AFA28C"],
  rose:["#9A6A62","#D2A49A","#F3D9D1","#C08E84","#8C5E57"],
  stone:["#B8AE9E","#D9D1C3","#EFEAE0","#CFC5B5","#A79C8B"]
};
function matGrad(id, mat){ const m=MATS[mat]||MATS.gold;
  return `<linearGradient id="${id}" x1="0" x2="1"><stop offset="0" stop-color="${m[0]}"/><stop offset=".28" stop-color="${m[1]}"/><stop offset=".48" stop-color="${m[2]}"/><stop offset=".7" stop-color="${m[3]}"/><stop offset="1" stop-color="${m[4]}"/></linearGradient>`; }

function rr(x,y,w,h,r){ return `M${x+r} ${y}H${x+w-r}Q${x+w} ${y} ${x+w} ${y+r}V${y+h-r}Q${x+w} ${y+h} ${x+w-r} ${y+h}H${x+r}Q${x} ${y+h} ${x} ${y+h-r}V${y+r}Q${x} ${y} ${x+r} ${y}Z`; }

const SHAPES = {
  square:   {d:rr(118,205,164,215,16), top:205, l:118, r:282},
  tall:     {d:rr(148,150,104,270,10), top:150, l:148, r:252},
  round:    {d:"M200 205C290 205 312 280 312 322C312 392 278 420 200 420C122 420 88 392 88 322C88 280 110 205 200 205Z", top:205, l:88, r:312},
  flask:    {d:rr(108,236,184,184,62), top:236, l:108, r:292},
  cylinder: {d:rr(140,180,120,240,8), top:180, l:140, r:260},
  dome:     {d:"M128 412Q128 420 136 420H264Q272 420 272 412V300C272 232 240 206 200 206C160 206 128 232 128 300Z", top:206, l:128, r:272},
  faceted:  {d:"M150 205H250L292 247V378L250 420H150L108 378V247Z", top:205, l:108, r:292},
  trapezoid:{d:"M152 210H248L284 412Q285 420 277 420H123Q115 420 116 412Z", top:210, l:116, r:284}
};

/* Tek şişe grubunu 400×500 koordinatında döndürür */
function bottleGroup(img, opt){
  opt = opt||{};
  const id = uid('b');
  const sh = SHAPES[img.shape] || SHAPES.square;
  const L = img.liquid, top = sh.top, w = sh.r - sh.l, cx = 200;
  const lvl = top + Math.max(22, (420-top)*0.13);
  const capMat = img.cap;
  const tallish = ["tall","cylinder"].includes(img.shape);
  const roundish = ["round","dome"].includes(img.shape) && capMat!=="stone";
  let cap = "";
  const cb = top - 16;
  if(capMat==="stone"){
    cap = `<path d="M158 ${cb}C150 ${cb-46} 172 ${cb-84} 202 ${cb-84}C234 ${cb-84} 254 ${cb-50} 244 ${cb}C240 ${cb+5} 162 ${cb+5} 158 ${cb}Z" fill="url(#${id}m)"/>
           <path d="M178 ${cb-70}C190 ${cb-80} 214 ${cb-80} 226 ${cb-66}" stroke="#fff" stroke-opacity=".45" stroke-width="3" fill="none" stroke-linecap="round"/>
           ${[...Array(14)].map((_,i)=>`<circle cx="${168+((i*37)%70)}" cy="${cb-12-((i*23)%60)}" r="${(i%3)*0.6+.7}" fill="#8f8574" opacity=".5"/>`).join('')}`;
  } else if(tallish){
    cap = `<path d="${rr(168,cb-92,64,92,7)}" fill="url(#${id}m)"/><rect x="176" y="${cb-86}" width="5" height="80" fill="#fff" opacity=".28" rx="2"/>`;
  } else if(roundish){
    cap = `<circle cx="200" cy="${cb-30}" r="32" fill="url(#${id}m)"/><ellipse cx="189" cy="${cb-42}" rx="10" ry="6" fill="#fff" opacity=".45"/>`;
  } else {
    cap = `<path d="${rr(160,cb-64,80,64,5)}" fill="url(#${id}m)"/><rect x="168" y="${cb-58}" width="6" height="52" fill="#fff" opacity=".3" rx="2"/><path d="M160 ${cb-64}h80" stroke="#fff" stroke-opacity=".35"/>`;
  }
  const lblY = top + (420-top)*0.42, lblW = Math.min(110, w*0.62);
  const label = opt.nolabel?``:`<g>
     <rect x="${cx-lblW/2}" y="${lblY}" width="${lblW}" height="58" fill="${img.dark?'#15100c':'#FBF7EF'}" fill-opacity="${img.dark?.85:.9}" stroke="url(#${id}g)" stroke-width="1"/>
     <text x="${cx}" y="${lblY+27}" text-anchor="middle" font-family="Cormorant Garamond,Georgia,serif" font-weight="600" font-size="19" fill="${img.dark?'#D4B67C':'#2B1D12'}">bySmell</text>
     <text x="${cx}" y="${lblY+45}" text-anchor="middle" font-family="Jost,Arial,sans-serif" font-size="8" letter-spacing="2.4" fill="${img.dark?'#B5A388':'#7A6A5A'}">Nº ${opt.code||''}</text></g>`;
  return `<defs>
    <clipPath id="${id}c"><path d="${sh.d}"/></clipPath>
    <linearGradient id="${id}gl" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity=".62"/><stop offset=".1" stop-color="#fff" stop-opacity=".16"/><stop offset=".5" stop-color="#fff" stop-opacity=".04"/><stop offset=".86" stop-color="#fff" stop-opacity=".2"/><stop offset="1" stop-color="#fff" stop-opacity=".55"/></linearGradient>
    <linearGradient id="${id}lq" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${shade(L,.28)}"/><stop offset=".55" stop-color="${L}"/><stop offset="1" stop-color="${shade(L,-.38)}"/></linearGradient>
    <linearGradient id="${id}sh" x1="0" x2="1"><stop offset="0" stop-color="#000" stop-opacity=".32"/><stop offset=".3" stop-color="#000" stop-opacity="0"/><stop offset=".62" stop-color="#fff" stop-opacity=".12"/><stop offset="1" stop-color="#000" stop-opacity=".38"/></linearGradient>
    <linearGradient id="${id}hl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".0"/><stop offset=".25" stop-color="#fff" stop-opacity=".75"/><stop offset=".8" stop-color="#fff" stop-opacity=".35"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
    ${matGrad(id+'m', capMat)} ${matGrad(id+'g','gold')}
    <filter id="${id}b" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="7"/></filter>
  </defs>
  <ellipse cx="200" cy="424" rx="${w*0.62}" ry="11" fill="#1a0f06" opacity=".38" filter="url(#${id}b)"/>
  <ellipse cx="${200+w*0.35}" cy="430" rx="${w*0.55}" ry="8" fill="${L}" opacity=".18" filter="url(#${id}b)"/>
  <g clip-path="url(#${id}c)">
    <rect x="0" y="0" width="400" height="500" fill="${shade(L,.6)}" opacity=".18"/>
    <rect x="0" y="${lvl}" width="400" height="${430-lvl}" fill="url(#${id}lq)" opacity=".93"/>
    <rect x="0" y="0" width="400" height="500" fill="url(#${id}sh)" transform="translate(${sh.l} 0) scale(${w/400} 1)"/>
    <ellipse cx="200" cy="${lvl}" rx="${w/2}" ry="5" fill="#fff" opacity=".3"/>
    <rect x="${sh.l}" y="398" width="${w}" height="24" fill="#fff" opacity=".22"/>
    <rect x="${sh.l+w*0.1}" y="${top+10}" width="${Math.max(7,w*0.06)}" height="${(420-top)*0.82}" fill="url(#${id}hl)" rx="4"/>
    <rect x="${sh.r-w*0.12}" y="${top+20}" width="3" height="${(420-top)*0.7}" fill="url(#${id}hl)" opacity=".7"/>
  </g>
  <path d="${sh.d}" fill="url(#${id}gl)" stroke="#fff" stroke-opacity=".7" stroke-width="1.4"/>
  <path d="${sh.d}" fill="none" stroke="#3a2614" stroke-opacity=".16" stroke-width="1"/>
  ${label}
  <rect x="184" y="${top-18}" width="32" height="20" fill="url(#${id}g)"/>
  <rect x="184" y="${top-18}" width="32" height="3" fill="#fff" opacity=".35"/>
  ${cap}`;
}

/* Hediye seti sahnesi */
function setGroup(img, opt){
  const id = uid('s');
  const minis = img.shape==="set2"
    ? [ {x:150,s:.42,i:{shape:"square",liquid:img.liquid,cap:img.cap}}, {x:250,s:.42,i:{shape:"square",liquid:shade(img.liquid,.35),cap:"gold"}} ]
    : [ {x:120,s:.3,i:{shape:"tall",liquid:"#C9852F",cap:"gold"}}, {x:170,s:.3,i:{shape:"tall",liquid:"#9FC3C6",cap:"silver"}}, {x:220,s:.3,i:{shape:"tall",liquid:"#9E2B45",cap:"black"}}, {x:270,s:.3,i:{shape:"tall",liquid:"#E3C9A2",cap:"ivory"}} ];
  const bottles = minis.map(m=>`<g transform="translate(${m.x-200*m.s} ${300-420*m.s}) scale(${m.s})">${bottleGroup(m.i,{nolabel:true})}</g>`).join('');
  return `<defs>${matGrad(id+'r','gold')}
    <linearGradient id="${id}bx" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2B1D12"/><stop offset="1" stop-color="#140D07"/></linearGradient>
    <linearGradient id="${id}lid" x1="0" x2="1"><stop offset="0" stop-color="#3B2716"/><stop offset=".5" stop-color="#4E3520"/><stop offset="1" stop-color="#2B1D12"/></linearGradient>
    <filter id="${id}b" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="8"/></filter></defs>
    <ellipse cx="200" cy="438" rx="150" ry="12" fill="#000" opacity=".35" filter="url(#${id}b)"/>
    <g transform="rotate(-9 330 300)"><rect x="232" y="150" width="140" height="150" fill="url(#${id}lid)"/><rect x="296" y="150" width="12" height="150" fill="url(#${id}r)"/></g>
    ${bottles}
    <rect x="70" y="296" width="260" height="140" fill="url(#${id}bx)"/>
    <rect x="70" y="296" width="260" height="6" fill="#5A4028"/>
    <rect x="70" y="350" width="260" height="10" fill="url(#${id}r)"/>
    <text x="200" y="402" text-anchor="middle" font-family="Cormorant Garamond,Georgia,serif" font-weight="600" font-size="26" fill="#D4B67C">bySmell</text>
    <text x="200" y="420" text-anchor="middle" font-family="Jost,Arial,sans-serif" font-size="8" letter-spacing="3" fill="#B5A388">COFFRET · Nº ${opt&&opt.code||''}</text>`;
}

/* Ürün görseli — view: studio | mood | detail */
function productSVG(p, view){
  view = view||"studio";
  const img = p.img||{shape:"square",liquid:"#C9852F",cap:"gold",bg:["#EADBC3","#D2B996"]};
  const id = uid('p');
  const isSet = img.shape && img.shape.startsWith("set");
  const inner = isSet ? setGroup(img,{code:p.code}) : bottleGroup(img,{code:p.code});
  const bg = img.bg||["#EADBC3","#D2B996"];
  const vb = view==="detail" ? (isSet?"60 140 280 350":"95 95 210 262") : "0 0 400 500";
  let back;
  if(view==="mood"){
    const notes = [...(p.notes?.top||[]).slice(0,1), ...(p.notes?.heart||[]).slice(0,1), ...(p.notes?.base||[]).slice(0,1)];
    back = `<defs><radialGradient id="${id}r" cx=".3" cy=".25" r=".9"><stop offset="0" stop-color="#5A3E26"/><stop offset=".55" stop-color="#2A1C12"/><stop offset="1" stop-color="#120C08"/></radialGradient>
      <linearGradient id="${id}ped" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a2a1d"/><stop offset="1" stop-color="#1a120b"/></linearGradient>
      <linearGradient id="${id}beam" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#F3DFA8" stop-opacity=".22"/><stop offset="1" stop-color="#F3DFA8" stop-opacity="0"/></linearGradient></defs>
      <rect width="400" height="500" fill="url(#${id}r)"/>
      <path d="M-20 0H120L380 500H180Z" fill="url(#${id}beam)"/>
      <rect x="0" y="420" width="400" height="80" fill="url(#${id}ped)"/><rect x="0" y="420" width="400" height="1.5" fill="#B08D57" opacity=".5"/>
      ${notes.map((n,i)=>{const pos=[[64,360,.95],[338,382,.8],[300,120,.55]][i]; return `<g transform="translate(${pos[0]-32*pos[2]} ${pos[1]-32*pos[2]}) scale(${pos[2]})" opacity="${i==2?.45:.9}">${noteArt(n,true)}</g>`;}).join('')}`;
  } else {
    back = `<defs><linearGradient id="${id}bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${shade(bg[0],.25)}"/><stop offset="1" stop-color="${bg[1]}"/></linearGradient>
      <radialGradient id="${id}sp" cx=".38" cy=".3" r=".6"><stop offset="0" stop-color="#fff" stop-opacity=".65"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
      <linearGradient id="${id}fab" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${shade(bg[1],.35)}"/><stop offset=".5" stop-color="${shade(bg[0],.45)}"/><stop offset="1" stop-color="${shade(bg[1],-.05)}"/></linearGradient>
      <linearGradient id="${id}ped" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${shade(bg[0],.5)}"/><stop offset=".08" stop-color="${shade(bg[0],.15)}"/><stop offset="1" stop-color="${shade(bg[1],-.12)}"/></linearGradient></defs>
      <rect width="400" height="500" fill="url(#${id}bg)"/>
      <path d="M-10 120C80 70 150 210 230 150S360 40 420 90V430H-10Z" fill="url(#${id}fab)" opacity=".55"/>
      <path d="M-10 250C90 190 170 300 260 240S380 200 420 230V430H-10Z" fill="url(#${id}fab)" opacity=".4"/>
      <rect width="400" height="500" fill="url(#${id}sp)"/>
      <path d="M30 420H370L390 500H10Z" fill="url(#${id}ped)"/>
      <path d="M30 420H370" stroke="#fff" stroke-opacity=".6"/>`;
  }
  return `<svg viewBox="${vb}" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${esc(p.name)} — temsili ürün görseli">${back}${inner}</svg>`;
}

/* ---------- Nota illüstrasyonları (64×64) ---------- */
function noteArt(name, onDark){
  const [type, c] = NOTE_ART[name] || ["drop","#B08D57"];
  return artByType(type, c, onDark);
}
function artByType(type, c, onDark){
  const l = shade(c,.35), d = shade(c,-.3), s = onDark?"#F3E8D5":"#3B2716";
  const id = uid('n');
  const g = `<defs><radialGradient id="${id}" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="${l}"/><stop offset="1" stop-color="${d}"/></radialGradient></defs>`;
  const A = {
    citrus:`<circle cx="32" cy="32" r="24" fill="${d}"/><circle cx="32" cy="32" r="21" fill="${shade(c,.55)}"/><circle cx="32" cy="32" r="19" fill="url(#${id})"/>${[...Array(8)].map((_,i)=>`<path d="M32 32L${32+19*Math.cos(i*Math.PI/4)} ${32+19*Math.sin(i*Math.PI/4)}" stroke="${shade(c,.7)}" stroke-width="1.6"/>`).join('')}<circle cx="32" cy="32" r="3" fill="${shade(c,.7)}"/>`,
    flower:`${[...Array(5)].map((_,i)=>`<ellipse cx="32" cy="18" rx="8" ry="14" fill="url(#${id})" stroke="${d}" stroke-opacity=".3" transform="rotate(${i*72} 32 32)"/>`).join('')}<circle cx="32" cy="32" r="5" fill="#D4A64A"/>`,
    rose:`<circle cx="32" cy="32" r="22" fill="url(#${id})"/><path d="M32 22c6 0 9 4 8 9-1 6-9 8-13 4-3-3-1-8 3-8 3 0 4 3 2 4M20 38c3 8 16 10 22 2M18 28c2-8 10-12 18-10" stroke="${d}" stroke-width="2" fill="none" stroke-linecap="round"/>`,
    iris:`${[0,120,240].map(r=>`<path d="M32 32C24 20 26 8 32 6C38 8 40 20 32 32Z" fill="url(#${id})" transform="rotate(${r} 32 32)"/>`).join('')}${[60,180,300].map(r=>`<path d="M32 32C27 24 28 15 32 13C36 15 37 24 32 32Z" fill="${shade(c,.45)}" transform="rotate(${r} 32 32)"/>`).join('')}<circle cx="32" cy="32" r="3" fill="#E3B84A"/>`,
    lavender:`<path d="M32 60V14" stroke="#7B8A5A" stroke-width="2"/>${[...Array(7)].map((_,i)=>`<ellipse cx="${32+(i%2?5:-5)}" cy="${12+i*5}" rx="4" ry="6" fill="url(#${id})" transform="rotate(${i%2?25:-25} ${32+(i%2?5:-5)} ${12+i*5})"/>`).join('')}`,
    wood:`${[0,1,2].map(i=>`<g transform="translate(0 ${i*13})"><rect x="10" y="14" width="40" height="11" rx="5" fill="url(#${id})"/><ellipse cx="50" cy="19.5" rx="5" ry="5.5" fill="${shade(c,.4)}"/><ellipse cx="50" cy="19.5" rx="2.4" ry="2.8" fill="none" stroke="${d}"/></g>`).join('')}`,
    grass:`${[...Array(7)].map((_,i)=>`<path d="M${20+i*4} 58C${18+i*4} 40 ${14+i*6} 24 ${10+i*7} ${10+(i%3)*4}" stroke="${i%2?c:d}" stroke-width="2.2" fill="none" stroke-linecap="round"/>`).join('')}`,
    leaf:`<path d="M14 50C10 26 30 10 54 10C54 34 38 54 14 50Z" fill="url(#${id})"/><path d="M14 50C26 38 38 26 50 14M26 39l-2-9M34 31l-1-8M30 35l8 1M38 27l8 1" stroke="${shade(c,.5)}" stroke-width="1.4" fill="none"/>`,
    amber:`<path d="M32 6L52 18V44L32 58L12 44V18Z" fill="url(#${id})"/><path d="M32 6L32 30L52 18M32 30L12 18M32 30V58" stroke="${shade(c,.55)}" stroke-width="1" fill="none" opacity=".7"/><path d="M20 20L28 16" stroke="#fff" stroke-width="2" opacity=".6"/>`,
    vanilla:`<path d="M14 52C24 36 36 22 52 10" stroke="${c}" stroke-width="6" stroke-linecap="round" fill="none"/><path d="M20 56C30 40 42 26 56 16" stroke="${shade(c,.2)}" stroke-width="5" stroke-linecap="round" fill="none"/>${[...Array(5)].map((_,i)=>`<ellipse cx="18" cy="16" rx="4" ry="8" fill="#F4EAD5" stroke="#C9B48C" stroke-width=".6" transform="rotate(${i*72} 18 22)"/>`).join('')}<circle cx="18" cy="22" r="2.5" fill="#E0C25E"/>`,
    bean:`<ellipse cx="24" cy="34" rx="12" ry="17" fill="url(#${id})" transform="rotate(-20 24 34)"/><path d="M20 20C26 28 22 40 28 48" stroke="${shade(c,.5)}" stroke-width="1.6" fill="none"/><ellipse cx="44" cy="28" rx="10" ry="14" fill="url(#${id})" transform="rotate(25 44 28)"/><path d="M41 17C46 24 42 32 47 39" stroke="${shade(c,.5)}" stroke-width="1.4" fill="none"/>`,
    musk:`<circle cx="24" cy="36" r="14" fill="${c}" opacity=".85"/><circle cx="40" cy="30" r="15" fill="${shade(c,.4)}" opacity=".9"/><circle cx="34" cy="42" r="12" fill="${shade(c,-.08)}" opacity=".7"/>`,
    leather:`<path d="${rr(10,16,44,32,6)}" fill="url(#${id})"/><path d="${rr(14,20,36,24,4)}" fill="none" stroke="${shade(c,.5)}" stroke-dasharray="3 2"/>`,
    smoke:`${[0,1,2].map(i=>`<path d="M${22+i*8} 58C${14+i*8} 46 ${30+i*8} 40 ${22+i*8} 28S${28+i*8} 12 ${22+i*8} 6" stroke="${i==1?c:shade(c,.3)}" stroke-width="2.4" fill="none" stroke-linecap="round" opacity="${.9-i*.2}"/>`).join('')}`,
    berry:`${[[24,30],[38,28],[31,40],[20,42],[42,42],[31,22]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="8" fill="url(#${id})"/><circle cx="${x-2.5}" cy="${y-2.5}" r="2" fill="#fff" opacity=".45"/>`).join('')}<path d="M31 14C33 8 38 6 42 6" stroke="#6E7F45" stroke-width="2" fill="none"/>`,
    pod:`${[0,1].map(i=>`<ellipse cx="${26+i*14}" cy="${32+i*2}" rx="9" ry="16" fill="url(#${id})" transform="rotate(${i?20:-15} ${26+i*14} ${32+i*2})"/><path d="M${26+i*14} 18V46" stroke="${shade(c,.4)}" transform="rotate(${i?20:-15} ${26+i*14} ${32+i*2})"/>`).join('')}`,
    saffron:`${[0,1,2,3].map(i=>`<path d="M32 56C${28+i*3} 40 ${16+i*10} 26 ${12+i*13} 10" stroke="${i%2?c:shade(c,.2)}" stroke-width="3" fill="none" stroke-linecap="round"/>`).join('')}`,
    stick:`${[0,1,2].map(i=>`<g transform="rotate(${-30+i*8} 32 32)"><rect x="${12+i*3}" y="${26+i*5}" width="40" height="8" rx="4" fill="url(#${id})"/><path d="M${14+i*3} ${30+i*5}h36" stroke="${shade(c,.45)}" stroke-width=".8"/></g>`).join('')}`,
    root:`<path d="M12 40C10 30 20 24 28 28C30 18 42 16 46 24C56 24 58 36 50 40C52 50 40 54 34 48C28 54 14 50 12 40Z" fill="url(#${id})"/><path d="M24 36c4 2 8 2 12 0M38 30c3 1 5 3 6 6" stroke="${shade(c,-.2)}" fill="none"/>`,
    peach:`<circle cx="32" cy="35" r="21" fill="url(#${id})"/><path d="M32 16C26 26 26 44 32 56" stroke="${shade(c,-.2)}" stroke-width="1.5" fill="none" opacity=".6"/><path d="M33 15C38 6 48 6 52 9C46 16 38 16 33 15Z" fill="#7C9A52"/>`,
    pear:`<path d="M32 12C26 12 24 20 25 26C18 32 14 40 18 48C22 58 42 58 46 48C50 40 46 32 39 26C40 20 38 12 32 12Z" fill="url(#${id})"/><path d="M32 12V5M33 8C37 4 42 5 44 7" stroke="#6E5B3A" stroke-width="2" fill="none"/>`,
    fig:`<path d="M32 8C28 8 28 16 24 22C14 30 14 48 24 54C30 58 38 58 44 54C54 46 52 30 40 22C36 16 36 8 32 8Z" fill="url(#${id})"/><path d="M26 40C30 34 38 36 40 44" stroke="${shade(c,.6)}" stroke-width="1.5" fill="none"/>`,
    wave:`${[0,1,2].map(i=>`<path d="M6 ${24+i*10}C14 ${18+i*10} 22 ${18+i*10} 30 ${24+i*10}S46 ${30+i*10} 58 ${22+i*10}" stroke="${i==1?c:shade(c,.35)}" stroke-width="3" fill="none" stroke-linecap="round"/>`).join('')}`,
    honey:`<path d="M32 10C32 10 46 28 46 38A14 14 0 0 1 18 38C18 28 32 10 32 10Z" fill="url(#${id})"/><path d="M24 36c0-4 3-8 5-10" stroke="#fff" stroke-width="2.4" opacity=".5" stroke-linecap="round" fill="none"/>`,
    drop:`<path d="M32 8C32 8 48 28 48 40A16 16 0 0 1 16 40C16 28 32 8 32 8Z" fill="url(#${id})"/>`,
    spice:`${[...Array(8)].map((_,i)=>`<path d="M32 32L${32+22*Math.cos(i*Math.PI/4-0.2)} ${32+22*Math.sin(i*Math.PI/4-0.2)} L${32+22*Math.cos(i*Math.PI/4+0.2)} ${32+22*Math.sin(i*Math.PI/4+0.2)}Z" fill="url(#${id})" stroke="${d}" stroke-width=".8"/><circle cx="${32+15*Math.cos(i*Math.PI/4)}" cy="${32+15*Math.sin(i*Math.PI/4)}" r="2" fill="#E8C68A"/>`).join('')}<circle cx="32" cy="32" r="4" fill="${d}"/>`
  };
  return `<svg width="64" height="64" viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${g}${A[type]||A.drop}</svg>`;
}
function familyArt(fam){ const f = FAMILIES[fam]; return artByType(f.icon, f.color); }

/* ---------- Sahne illüstrasyonları ---------- */
function botanical(x,y,s,c,rot){
  return `<g transform="translate(${x} ${y}) rotate(${rot||0}) scale(${s})" opacity=".85"><path d="M0 0C10 -60 6 -120 30 -190" stroke="${c}" stroke-width="2.2" fill="none"/>${[...Array(9)].map((_,i)=>`<ellipse cx="${(i%2?14:-10)+i*2.6}" cy="${-20-i*19}" rx="5" ry="15" fill="${c}" opacity=".75" transform="rotate(${i%2?40:-40} ${(i%2?14:-10)+i*2.6} ${-20-i*19})"/>`).join('')}</g>`;
}
function heroSVG(mobile){
  const id = uid('h');
  const P = (typeof DB!=="undefined"&&DB) ? DB.products : SEED_PRODUCTS;
  const pick = (pid)=> (P.find(p=>p.id===pid)||SEED_PRODUCTS[0]);
  const b1 = pick("p01"), b2 = pick("p03"), b3 = pick("p09");
  const W = mobile?800:1600, H = mobile?1100:900;
  const base = mobile? 600 : 720;
  const bx = mobile? [400,190,610] : [1120,920,1330];
  const sc = mobile? [1.05,.72,.78] : [1.12,.78,.84];
  const order = [1,2,0];
  const bot = (i)=>{ const p=[b1,b2,b3][i]; return `<g transform="translate(${bx[i]-200*sc[i]} ${base-420*sc[i]}) scale(${sc[i]})">${bottleGroup(p.img,{code:p.code})}</g>`; };
  return `<svg class="${mobile?'m':'d'}" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Temsili kampanya görseli: taş kaide üzerinde parfüm şişeleri">
  <defs>
   <linearGradient id="${id}bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#F4EADB"/><stop offset=".55" stop-color="#E6D3B8"/><stop offset="1" stop-color="#C9AA82"/></linearGradient>
   <radialGradient id="${id}sun" cx="${mobile?.5:.7}" cy=".25" r=".7"><stop offset="0" stop-color="#FFF6E6" stop-opacity=".95"/><stop offset="1" stop-color="#FFF6E6" stop-opacity="0"/></radialGradient>
   <linearGradient id="${id}silk" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#D9BC92"/><stop offset=".3" stop-color="#F4E4C8"/><stop offset=".55" stop-color="#CFAE80"/><stop offset=".8" stop-color="#F1DFC0"/><stop offset="1" stop-color="#C29E6E"/></linearGradient>
   <linearGradient id="${id}stone" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F1E8DA"/><stop offset=".06" stop-color="#DCD0BD"/><stop offset="1" stop-color="#B7A68D"/></linearGradient>
   <linearGradient id="${id}beam" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".5"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
   <linearGradient id="${id}fade" x1="0" x2="1"><stop offset="0" stop-color="#F4EADB" stop-opacity=".96"/><stop offset=".42" stop-color="#F4EADB" stop-opacity=".55"/><stop offset=".62" stop-color="#F4EADB" stop-opacity="0"/></linearGradient>
   <linearGradient id="${id}fadeM" x1="0" y1="0" x2="0" y2="1"><stop offset=".56" stop-color="#F4EADB" stop-opacity="0"/><stop offset=".74" stop-color="#F4EADB" stop-opacity=".9"/><stop offset="1" stop-color="#F4EADB" stop-opacity="1"/></linearGradient>
   <filter id="${id}soft"><feGaussianBlur stdDeviation="14"/></filter>
  </defs>
  <rect width="${W}" height="${H}" fill="url(#${id}bg)"/>
  <rect width="${W}" height="${H}" fill="url(#${id}sun)"/>
  ${mobile? `<path d="M120 -40L320 -40L760 ${H}L460 ${H}Z" fill="url(#${id}beam)" opacity=".5"/>`:`<path d="M980 -40L1180 -40L1560 ${H}L1260 ${H}Z" fill="url(#${id}beam)" opacity=".55"/><path d="M1260 -40L1340 -40L1600 600L1520 600Z" fill="url(#${id}beam)" opacity=".35"/>`}
  ${mobile
   ? `<path d="M-40 200C120 120 260 300 420 240S700 120 860 220V760H-40Z" fill="url(#${id}silk)" opacity=".75"/><path d="M-40 360C140 300 280 460 460 400S760 330 860 380V780H-40Z" fill="url(#${id}silk)" opacity=".6"/>`
   : `<path d="M640 120C820 40 960 260 1140 180S1460 60 1640 140V720H640Z" fill="url(#${id}silk)" opacity=".75"/><path d="M700 320C880 250 1020 420 1220 350S1520 260 1640 320V740H700Z" fill="url(#${id}silk)" opacity=".62"/><path d="M820 460C980 420 1080 520 1260 470S1520 430 1640 460" stroke="#FFF4E2" stroke-width="6" fill="none" opacity=".6"/>`}
  ${botanical(mobile?90:780, base-10, mobile?1.1:1.25, "#8A6A45", -8)}
  ${botanical(mobile?720:1520, base-5, mobile?.9:1.05, "#9C7A50", 12)}
  <ellipse cx="${mobile?400:1120}" cy="${base+8}" rx="${mobile?360:420}" ry="26" fill="#3B2716" opacity=".28" filter="url(#${id}soft)"/>
  <path d="M${mobile?30:700} ${base}H${mobile?770:1560}L${mobile?800:1600} ${H}H${mobile?0:660}Z" fill="url(#${id}stone)"/>
  <path d="M${mobile?30:700} ${base}H${mobile?770:1560}" stroke="#fff" stroke-opacity=".7" stroke-width="2"/>
  ${[...Array(40)].map((_,i)=>`<circle cx="${(mobile?40:710)+((i*97)%(mobile?720:840))}" cy="${base+12+((i*53)%(H-base-20))}" r="${(i%3)+1}" fill="#9C8B72" opacity=".35"/>`).join('')}
  ${order.map(bot).join('')}
  ${mobile? `<rect width="${W}" height="${H}" fill="url(#${id}fadeM)"/>`:`<rect width="${W}" height="${H}" fill="url(#${id}fade)"/>`}
  </svg>`;
}

function sceneSVG(kind){
  const id = uid('sc');
  const P = (typeof DB!=="undefined"&&DB) ? DB.products : SEED_PRODUCTS;
  const g = (pid, x, y, s)=>{ const p=P.find(q=>q.id===pid)||SEED_PRODUCTS[0]; const inner = (p.img.shape||'').startsWith('set')?setGroup(p.img,{code:p.code}):bottleGroup(p.img,{code:p.code}); return `<g transform="translate(${x-200*s} ${y-420*s}) scale(${s})">${inner}</g>`; };
  const defs = (c1,c2)=>`<defs><linearGradient id="${id}bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient><radialGradient id="${id}sp" cx=".5" cy=".25" r=".7"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient></defs>`;
  const S = {
    kadin: ()=>`${defs("#F4E5DC","#D9B9A6")}<rect width="600" height="820" fill="url(#${id}bg)"/><rect width="600" height="820" fill="url(#${id}sp)"/>
      ${[...Array(7)].map((_,i)=>`<g transform="translate(${60+i*80} ${120+(i%3)*60}) scale(${.8+(i%2)*.3})" opacity=".5">${artByType('flower','#F1DCD2')}</g>`).join('')}
      <path d="M0 600H600V820H0Z" fill="#E9D3C5"/><path d="M0 600H600" stroke="#fff" stroke-opacity=".7"/>${g("p03",230,610,.95)}${g("p13",420,610,.7)}`,
    erkek: ()=>`${defs("#D9D0C2","#8F7F6A")}<rect width="600" height="820" fill="url(#${id}bg)"/>
      <path d="M0 0H600V820H0Z" fill="url(#${id}sp)" opacity=".6"/>
      ${[0,1,2,3,4].map(i=>`<rect x="${-20+i*130}" y="0" width="70" height="600" fill="#5a4636" opacity="${.06+i*.02}"/>`).join('')}
      <path d="M0 600H600V820H0Z" fill="#6E5D4B"/><path d="M0 600H600" stroke="#fff" stroke-opacity=".35"/>${g("p02",210,610,.9)}${g("p09",410,610,.82)}`,
    unisex: ()=>`${defs("#EFE6D8","#CDBA9B")}<rect width="600" height="820" fill="url(#${id}bg)"/><rect width="600" height="820" fill="url(#${id}sp)"/>
      <circle cx="300" cy="330" r="210" fill="#fff" opacity=".22"/>
      <path d="M0 600H600V820H0Z" fill="#DCCBB0"/><path d="M0 600H600" stroke="#fff" stroke-opacity=".7"/>${g("p16",190,610,.72)}${g("p01",330,610,.92)}${g("p04",480,610,.66)}`,
    hediye: ()=>`${defs("#3B2716","#1A110A")}<rect width="600" height="820" fill="url(#${id}bg)"/><radialGradient id="${id}g" cx=".5" cy=".35" r=".6"><stop offset="0" stop-color="#B08D57" stop-opacity=".45"/><stop offset="1" stop-color="#B08D57" stop-opacity="0"/></radialGradient><rect width="600" height="820" fill="url(#${id}g)"/>
      ${[...Array(18)].map((_,i)=>`<circle cx="${(i*131)%600}" cy="${(i*89)%560}" r="${1+(i%3)}" fill="#F3DFA8" opacity="${.3+(i%4)*.15}"/>`).join('')}
      <path d="M0 620H600V820H0Z" fill="#24180F"/><path d="M0 620H600" stroke="#B08D57" stroke-opacity=".5"/>${g("s01",300,650,1.2)}`,
    finder: ()=>`<defs><radialGradient id="${id}r" cx=".5" cy=".55" r=".7"><stop offset="0" stop-color="#4A321E"/><stop offset="1" stop-color="#150E08"/></radialGradient></defs><rect width="800" height="700" fill="url(#${id}r)"/>
      <circle cx="400" cy="380" r="250" fill="none" stroke="#B08D57" stroke-opacity=".25"/><circle cx="400" cy="380" r="180" fill="none" stroke="#B08D57" stroke-opacity=".18" stroke-dasharray="2 6"/>
      ${["Bergamot","Yasemin","Sandal Ağacı","Vanilya","Safran","Deniz Notaları","Şeftali","Gül"].map((n,i)=>{const a=i/8*Math.PI*2-Math.PI/2;return `<g transform="translate(${400+250*Math.cos(a)-24} ${380+250*Math.sin(a)-24}) scale(.75)">${noteArt(n,true)}</g>`;}).join('')}
      <path d="M200 500H600" stroke="#B08D57" stroke-opacity=".4"/>${g("p05",320,500,.55)}${g("p01",400,500,.7)}${g("p07",480,500,.55)}`,
    story: ()=>`<defs><linearGradient id="${id}bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2E1F13"/><stop offset="1" stop-color="#0F0A06"/></linearGradient><linearGradient id="${id}beam" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#F3DFA8" stop-opacity=".35"/><stop offset="1" stop-color="#F3DFA8" stop-opacity="0"/></linearGradient></defs>
      <rect width="700" height="800" fill="url(#${id}bg)"/><path d="M60 -20H260L700 640V800H520Z" fill="url(#${id}beam)"/>
      ${[...Array(9)].map((_,i)=>`<ellipse cx="${80+(i*71)%560}" cy="${560+(i*37)%160}" rx="16" ry="8" fill="#9E2B45" opacity="${.35+(i%3)*.2}" transform="rotate(${i*40} ${80+(i*71)%560} ${560+(i*37)%160})"/>`).join('')}
      <path d="M0 600H700V800H0Z" fill="#1E140C" opacity=".85"/><path d="M0 600H700" stroke="#B08D57" stroke-opacity=".5"/>${g("p11",350,600,1.1)}`,
    store: ()=>`<defs><linearGradient id="${id}w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#EDE3D4"/><stop offset="1" stop-color="#D8CAB5"/></linearGradient><linearGradient id="${id}n" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF3DD"/><stop offset="1" stop-color="#E4D3B9"/></linearGradient></defs>
      <rect width="800" height="640" fill="url(#${id}w)"/>
      ${[0,1,2].map(i=>{const x=90+i*230;return `<path d="M${x} 560V220A90 90 0 0 1 ${x+180} 220V560Z" fill="url(#${id}n)" stroke="#C9B79B"/>${[0,1,2,3].map(r=>`<rect x="${x+12}" y="${250+r*72}" width="156" height="4" fill="#B9A588"/>${[...Array(7)].map((_,b)=>`<rect x="${x+20+b*21}" y="${226+r*72}" width="12" height="24" rx="2" fill="${["#C9852F","#2B1A12","#E9C9B4","#9FC3C6","#9E2B45","#E3C9A2","#8E6A3F"][(b+r+i)%7]}" opacity=".85"/><rect x="${x+23+b*21}" y="${220+r*72}" width="6" height="7" fill="#B08D57"/>`).join('')}`).join('')}`;}).join('')}
      <path d="M0 560H800V640H0Z" fill="#CDBDA6"/><rect x="250" y="500" width="300" height="80" fill="#8A6A45"/><rect x="250" y="500" width="300" height="8" fill="#F1E8DA"/>
      ${[...Array(10)].map((_,i)=>`<rect x="${262+i*29}" y="510" width="3" height="70" fill="#6E5033" opacity=".6"/>`).join('')}
      <text x="400" y="120" text-anchor="middle" font-family="Cormorant Garamond,Georgia,serif" font-weight="600" font-size="42" fill="#9A7536">bySmell</text>
      <text x="400" y="146" text-anchor="middle" font-family="Jost,Arial" font-size="10" letter-spacing="5" fill="#7A6A5A">TEMSİLİ MAĞAZA İLLÜSTRASYONU</text>`
  };
  const vb = {kadin:"0 0 600 820",erkek:"0 0 600 820",unisex:"0 0 600 820",hediye:"0 0 600 820",finder:"0 0 800 700",story:"0 0 700 800",store:"0 0 800 640"}[kind];
  return `<svg viewBox="${vb}" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Temsili görsel">${S[kind]()}</svg>`;
}

function pyramidSVG(p){
  const id = uid('py');
  return `<svg class="pyr-svg" viewBox="0 0 400 360" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Koku piramidi">
   <defs><linearGradient id="${id}a" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F3DFA8"/><stop offset="1" stop-color="#D4B67C"/></linearGradient>
   <linearGradient id="${id}b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#C9A45E"/><stop offset="1" stop-color="#9A7536"/></linearGradient>
   <linearGradient id="${id}c" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8A6A36"/><stop offset="1" stop-color="#4E3520"/></linearGradient></defs>
   <path d="M200 10L262 120H138Z" fill="url(#${id}a)"/>
   <path d="M136 124H264L326 234H74Z" fill="url(#${id}b)"/>
   <path d="M72 238H328L390 350H10Z" fill="url(#${id}c)"/>
   <text x="200" y="98" text-anchor="middle" font-family="Jost,Arial" font-size="10" letter-spacing="3" fill="#3B2716">ÜST</text>
   <text x="200" y="190" text-anchor="middle" font-family="Jost,Arial" font-size="10" letter-spacing="3" fill="#2B1D12">ORTA</text>
   <text x="200" y="302" text-anchor="middle" font-family="Jost,Arial" font-size="10" letter-spacing="3" fill="#F3E8D5">ALT</text>
   <text x="200" y="74" text-anchor="middle" font-family="Jost,Arial" font-size="8.5" fill="#6E4F33">0–15 dk</text>
   <text x="200" y="208" text-anchor="middle" font-family="Jost,Arial" font-size="8.5" fill="#3B2716">15 dk – 3 sa</text>
   <text x="200" y="320" text-anchor="middle" font-family="Jost,Arial" font-size="8.5" fill="#D8C9B0">3 sa ve sonrası</text></svg>`;
}

function mapSVG(stores, activeId){
  const id = uid('mp');
  return `<svg viewBox="0 0 1000 700" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Şematik mağaza haritası">
   <defs><pattern id="${id}p" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M40 0H0V40" fill="none" stroke="#DCCFBA" stroke-width=".6"/></pattern></defs>
   <rect width="1000" height="700" fill="#EFE6D6"/><rect width="1000" height="700" fill="url(#${id}p)"/>
   <path d="M0 520C140 480 260 560 420 520S700 440 1000 500V700H0Z" fill="#C9D6D3"/>
   <path d="M560 0C580 120 540 240 600 360S700 520 690 700" stroke="#C9D6D3" stroke-width="34" fill="none"/>
   ${["M0 300C200 280 400 330 1000 260","M120 0C160 200 180 400 260 700","M0 160H1000","M780 0C760 200 820 400 800 700","M0 420C300 400 600 420 1000 380"].map(d=>`<path d="${d}" stroke="#fff" stroke-width="9" fill="none"/><path d="${d}" stroke="#E2D3BC" stroke-width="1" fill="none"/>`).join('')}
   ${stores.map(s=>{const x=s.x*10,y=s.y*7,on=s.id===activeId;return `<g data-act="store-select" data-id="${s.id}" style="cursor:pointer"><circle cx="${x}" cy="${y}" r="${on?26:18}" fill="#B08D57" opacity=".22"/><path d="M${x} ${y+2}c0 0-16-16-16-28a16 16 0 0 1 32 0c0 12-16 28-16 28z" fill="${on?'#1F150D':'#6E4F33'}"/><circle cx="${x}" cy="${y-26}" r="6" fill="#D4B67C"/><text x="${x}" y="${y+26}" text-anchor="middle" font-family="Jost,Arial" font-size="15" fill="#3B2716">${esc(s.district)}</text></g>`;}).join('')}
   <text x="24" y="680" font-family="Jost,Arial" font-size="13" letter-spacing="2" fill="#9C8670">ŞEMATİK HARİTA · ÖLÇEKSİZ · DEMO</text></svg>`;
}

function chartSVG(series, opts){
  opts = opts||{}; const W=720,H=240,pl=48,pb=28,pt=10;
  const max = Math.max(1,...series.map(s=>s.v));
  const step = (W-pl)/series.length, bw = Math.min(28, step*.56);
  const nice = Math.ceil(max/1000)*1000||max;
  const grid = [0,.25,.5,.75,1].map(t=>{const y=pt+(H-pb-pt)*(1-t);return `<line x1="${pl}" x2="${W}" y1="${y}" y2="${y}" stroke="#EFE6D6"/><text x="${pl-8}" y="${y+4}" text-anchor="end" font-size="10" fill="#9C8670" font-family="Jost,Arial">${fmtK(nice*t)}</text>`;}).join('');
  const bars = series.map((s,i)=>{const h=(H-pb-pt)*s.v/nice, x=pl+i*step+(step-bw)/2, y=H-pb-h;return `<g><title>${s.l}: ${fmtTL(s.v)}</title><rect x="${x}" y="${y}" width="${bw}" height="${Math.max(0,h)}" fill="${s.hl?'#B08D57':'#6E4F33'}" rx="1"/>${i%Math.ceil(series.length/10)===0||series.length<=10?`<text x="${x+bw/2}" y="${H-8}" text-anchor="middle" font-size="10" fill="#9C8670" font-family="Jost,Arial">${s.l}</text>`:''}</g>`;}).join('');
  return `<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Satış grafiği">${grid}${bars}</svg>`;
}
function fmtK(n){return n>=1000?(Math.round(n/100)/10).toLocaleString('tr-TR')+'B':Math.round(n).toString();}
