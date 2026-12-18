/* ==========================================================
   MAĞAZA ARAYÜZÜ — sayfalar
   ========================================================== */
const UI = { pdp:{}, finder:{step:0,a:{}}, co:{step:1,d:{}}, plp:{}, store:{} };

/* ---------------- ANA SAYFA ---------------- */
on(/^\/$/, ()=>{
  setMeta("", "Karakterinizi yansıtan kokuları keşfedin. Bysmell için hazırlanmış konsept e-ticaret demosu.");
  const c = DB.content;
  const featured = pub().filter(p=>p.type!=="set").sort((a,b)=>(b.isNew-a.isNew)||a.code.localeCompare(b.code)).slice(0,8);
  const store = visibleStores()[0];
  const banners = (c.banners||[]).filter(b=>b.active);
  return `
  <section class="hero" aria-label="Kampanya">
    <div class="art">${heroSVG(false)}${heroSVG(true)}</div>
    <div class="wrap" style="width:100%"><div class="copy reveal">
      <div class="eyebrow">${esc(c.heroEyebrow)}</div>
      <h1>${esc(c.heroTitle).replace(/,\s*/,",<br><em>")}</em></h1>
      <p>${esc(c.heroText)}</p>
      <div class="ctas"><a class="btn" href="#/koleksiyonlar">Koleksiyonu Keşfet</a><a class="btn ghost" href="#/koku-bulucu">Kokunu Bul</a></div>
    </div></div>
    <div class="meta"><span>Temsili kampanya görseli</span><span>Kaydırın ↓</span></div>
  </section>

  ${banners.map(b=>`<a href="${esc(b.link)}" style="display:block;background:var(--cream);border-bottom:1px solid var(--line)"><div class="wrap" style="display:flex;justify-content:space-between;align-items:center;gap:20px;padding-top:18px;padding-bottom:18px;flex-wrap:wrap"><span><b class="serif" style="font-size:22px;font-weight:500">${esc(b.title)}</b> <span class="muted small" style="margin-left:10px">${esc(b.text)}</span></span><span class="link">İncele ${ic("arrow")}</span></div></a>`).join("")}

  <section class="sec">
    <div class="wrap">
      <div class="sec-head reveal"><div><div class="eyebrow">Kategoriler</div><h2>Kendinize ait olanı seçin.</h2></div><p>Kadın, erkek ve unisex koleksiyonlar ile özenle hazırlanmış hediye setleri. Demo kategori önerisidir; gerçek ürün gamıyla uyarlanır.</p></div>
      <div class="cats">
        ${[["kadin","Kadın Parfümleri","kadin"],["erkek","Erkek Parfümleri","erkek"],["unisex","Unisex Parfümler","unisex"],["hediye-setleri","Hediye Setleri","hediye"]].map(([k,t,a])=>`
        <a class="cat reveal" href="#/kategori/${k}"><div class="img">${sceneSVG(a)}</div><div class="cap"><div><span>${pub().filter(p=>k==="hediye-setleri"?p.type==="set":p.gender===k).length} ürün</span><h3>${t}</h3></div><span class="arr">${ic("arrow")}</span></div></a>`).join("")}
      </div>
    </div>
  </section>

  <section class="sec cream">
    <div class="wrap">
      <div class="sec-head reveal"><div><div class="eyebrow">Öne çıkanlar</div><h2>Yeni sezonun imzaları.</h2></div><a class="link" href="#/parfumler">Tüm parfümler ${ic("arrow")}</a></div>
      <div class="grid">${featured.map(p=>pcard(p)).join("")}</div>
    </div>
  </section>

  <section class="dark finder-teaser">
    <div class="art">${sceneSVG("finder")}</div>
    <div class="copy reveal">
      <div class="eyebrow">Koku keşfi</div>
      <h2 style="color:#F6EEDF">Hangi koku sizi anlatıyor?</h2>
      <p style="color:#CDBB9D;max-width:440px">Birkaç kısa soruyla karakterinize ve zevkinize uygun kokuları keşfedin.</p>
      <div class="steps-mini"><div><span>01</span>Tarzınız ve tercih ettiğiniz koku ailesi</div><div><span>02</span>Kullanım ortamı ve yoğunluk</div><div><span>03</span>Size en uygun 3 parfüm ve nedenleri</div></div>
      <div><a class="btn light" href="#/koku-bulucu">Kokunu Bul ${ic("arrow")}</a></div>
      <p class="tiny" style="color:#8F7C62">Çevrimdışı çalışan puanlama algoritması · yapay zekâ API'si gerektirmez</p>
    </div>
  </section>

  <section class="sec">
    <div class="wrap">
      <div class="sec-head reveal"><div><div class="eyebrow">Koku aileleri</div><h2>Notaların dilini keşfedin.</h2></div><a class="link" href="#/koku-rehberi">Koku rehberi ${ic("arrow")}</a></div>
      <div class="fams">${Object.entries(FAMILIES).map(([k,f])=>`<a class="famc reveal" href="#/koku-ailesi/${k}"><div class="ic">${familyArt(k)}</div><h4>${f.label}</h4><p>${f.desc}</p><span class="tiny muted">${pub().filter(p=>p.family===k).length} ürün</span></a>`).join("")}</div>
    </div>
  </section>

  <section class="edit cream">
    <div class="img">${sceneSVG("story")}</div>
    <div class="txt reveal">
      <div class="eyebrow">Marka hikâyesi</div>
      <h2>${esc(c.storyTitle)}</h2>
      <p class="lead">${esc(c.storyText)}</p>
      <blockquote>“Bir parfüm, siz konuşmadan önce sizi anlatır.”</blockquote>
      <div class="trio">
        <div><h4>Duyular</h4><p>Koku, hafızaya en hızlı ulaşan duyudur; bir anı tek bir notayla geri gelir.</p></div>
        <div><h4>Karakter</h4><p>Aynı parfüm her tende farklı açılır; imza, sizin kimyanızla tamamlanır.</p></div>
        <div><h4>Deneyim</h4><p>Gün boyu değişen notalar, bir kokuyu saatlere yayılan bir hikâyeye dönüştürür.</p></div>
      </div>
      <div><a class="link" href="#/hakkimizda">Hakkımızda ${ic("arrow")}</a></div>
    </div>
  </section>

  <section class="sec dark">
    <div class="wrap store-strip">
      <div class="reveal">
        <div class="eyebrow">Fiziksel mağazalar</div>
        <h2 style="color:#F6EEDF;margin:14px 0 18px">Kokuları yerinde keşfedin.</h2>
        <p style="color:#CDBB9D;max-width:480px;margin-bottom:30px">Online seçin, mağazada deneyin ya da siparişinizi mağazadan teslim alın. Mağaza ağı büyüdükçe yeni lokasyonlar bu bölüme otomatik olarak eklenir.</p>
        ${store?`<div class="store-card">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:12px"><h3 style="color:#F6EEDF">${esc(store.name)}</h3><span class="tag dark">İlk mağaza</span></div>
          <div class="row">${ic("pin")}<span>${esc(store.address)}</span></div>
          <div class="row">${ic("clock")}<span>Hafta içi ${esc(store.hours.weekday)} ${store.hoursDemo?'<span class="tiny" style="color:#8F7C62">(demo saat bilgisi)</span>':""}</span></div>
          <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:8px"><a class="btn light sm" href="#/magaza/${store.id}">Mağaza detayı</a><a class="btn line-light sm" href="${esc(store.maps)}" target="_blank" rel="noopener">Yol tarifi ${ic("ext")}</a></div>
        </div>`:""}
        <div class="coming" style="margin-top:14px"><span>Yeni mağazalar açıldığında burada listelenecek.</span><span class="tiny" style="letter-spacing:.14em;text-transform:uppercase">Ölçeklenebilir altyapı</span></div>
      </div>
      <div class="storeart reveal">${sceneSVG("store")}</div>
    </div>
  </section>`;
});

/* ---------------- ÜRÜN LİSTELEME ---------------- */
const SORTS = {onerilen:"Önerilenler", yeni:"Yeni ürünler", artan:"Artan fiyat", azalan:"Azalan fiyat"};
const FKEYS = ["g","fam","top","heart","base","vol","conc","occ","stock","int"];
function plpState(r, preset){
  const s = {sort:r.q.sort||"onerilen", pmin:r.q.pmin||"", pmax:r.q.pmax||"", q:r.q.q||"", set:r.q.set||"", col:r.q.col||""};
  FKEYS.forEach(k=>s[k] = r.q[k]? r.q[k].split(",").filter(Boolean):[]);
  if(preset) Object.assign(s, preset(s));
  return s;
}
function plpFilter(s, skip){
  let items = pub();
  if(s.q){ const ids = searchProducts(s.q).map(x=>x.p.id); items = items.filter(p=>ids.includes(p.id)); }
  if(s.set) items = items.filter(p=>p.type==="set");
  if(s.col){ const c = DB.content.collections.find(c=>c.id===s.col); if(c) items = items.filter(p=>c.items.includes(p.id)); }
  const has = k => k!==skip && s[k].length;
  if(has("g")) items = items.filter(p=>s.g.includes(p.gender));
  if(has("fam")) items = items.filter(p=>s.fam.includes(p.family));
  ["top","heart","base"].forEach(t=>{ if(has(t)) items = items.filter(p=>p.notes[t].some(n=>s[t].includes(n))); });
  if(has("vol")) items = items.filter(p=>p.variants.some(v=>s.vol.includes(String(v.ml))));
  if(has("conc")) items = items.filter(p=>s.conc.includes(p.conc));
  if(has("occ")) items = items.filter(p=>p.occasions.some(o=>s.occ.includes(o)));
  if(has("int")) items = items.filter(p=>s.int.includes(p.intensity));
  if(has("stock")) items = items.filter(p=>(s.stock.includes("online")&&totalOnline(p)>0) || (s.stock.includes("magaza")&&p.variants.some(v=>anyStoreStock(p,v.ml))));
  if(skip!=="price"){ const mn=+s.pmin||0, mx=+s.pmax||Infinity; if(s.pmin||s.pmax) items = items.filter(p=>p.variants.some(v=>v.price>=mn&&v.price<=mx)); }
  const so = {
    onerilen:(a,b)=>(b.isNew-a.isNew)||(totalOnline(b)>0)-(totalOnline(a)>0)||a.code.localeCompare(b.code),
    yeni:(a,b)=>b.created.localeCompare(a.created),
    artan:(a,b)=>minPrice(a)-minPrice(b), azalan:(a,b)=>minPrice(b)-minPrice(a)}[s.sort]||(()=>0);
  return items.sort(so);
}
function fopt(s, k, v, label){
  const cnt = plpFilter({...s, [k]:[v]}, null).length;
  return `<label class="chk"><input type="checkbox" data-ch="f" data-k="${k}" data-v="${esc(v)}" ${s[k].includes(String(v))?"checked":""}> ${esc(label)} <span class="c">${cnt}</span></label>`;
}
function filtersHTML(s){
  const base = pub();
  const notesOf = t => [...new Set(base.flatMap(p=>p.notes[t]))].sort((a,b)=>a.localeCompare(b,"tr"));
  const vols = [...new Set(base.flatMap(p=>p.variants.map(v=>v.ml)))].sort((a,b)=>a-b);
  const grp = (title, body, closed) => `<div class="fgroup ${closed?'closed':''}"><button data-act="fgrp" aria-expanded="${!closed}">${title}${ic("chevD")}</button><div class="opts">${body}</div></div>`;
  const noteGrp = (t, title) => grp(title, `<div class="note-chips">${notesOf(t).map(n=>`<button class="chip ${s[t].includes(n)?'on':''}" data-act="fnote" data-k="${t}" data-v="${esc(n)}">${esc(n)}</button>`).join("")}</div>`, !s[t].length);
  return grp("Kategori", Object.entries(GENDERS).map(([k,l])=>fopt(s,"g",k,l)).join(""))
   + grp("Koku ailesi", Object.entries(FAMILIES).map(([k,f])=>fopt(s,"fam",k,f.label)).join(""))
   + noteGrp("top","Üst notalar") + noteGrp("heart","Orta notalar") + noteGrp("base","Alt notalar")
   + grp("Hacim", vols.map(v=>fopt(s,"vol",String(v),v+" ml")).join(""))
   + grp("Fiyat aralığı", `<div class="range"><input type="number" inputmode="numeric" placeholder="En az" value="${esc(s.pmin)}" data-ch="fprice" data-k="pmin" aria-label="En düşük fiyat"><span>–</span><input type="number" inputmode="numeric" placeholder="En çok" value="${esc(s.pmax)}" data-ch="fprice" data-k="pmax" aria-label="En yüksek fiyat"></div><div class="note-chips" style="margin-top:8px">${[["","1500"],["1500","2500"],["2500",""]].map(([a,b])=>`<button class="chip ${s.pmin===a&&s.pmax===b?'on':''}" data-act="fprice-pre" data-a="${a}" data-b="${b}">${a?fmtTL(+a):"0"} – ${b?fmtTL(+b):"üzeri"}</button>`).join("")}</div>`)
   + grp("Yoğunluk", Object.entries(CONC).map(([k,l])=>fopt(s,"conc",k,l)).join("") + `<div class="tiny muted" style="margin-top:6px">Koku şiddeti</div>` + Object.entries(INTENSITY).map(([k,l])=>fopt(s,"int",k,l)).join(""), true)
   + grp("Kullanım zamanı", Object.entries(OCCASIONS).map(([k,l])=>fopt(s,"occ",k,l)).join(""), true)
   + grp("Stok durumu", fopt(s,"stock","online","Online stokta")+fopt(s,"stock","magaza","Mağazada mevcut"), true);
}
function activeChips(s){
  const out = [];
  FKEYS.forEach(k=>s[k].forEach(v=>{
    const lab = k==="g"?GENDERS[v]:k==="fam"?famLabel(v):k==="vol"?v+" ml":k==="conc"?v:k==="occ"?OCCASIONS[v]:k==="int"?INTENSITY[v]:k==="stock"?(v==="online"?"Online stokta":"Mağazada"):v;
    out.push(`<button class="chip on" data-act="frm" data-k="${k}" data-v="${esc(v)}">${esc(lab)} ${ic("x")}</button>`);
  }));
  if(s.pmin||s.pmax) out.push(`<button class="chip on" data-act="frm" data-k="price">${s.pmin||0} – ${s.pmax||"∞"} TL ${ic("x")}</button>`);
  if(s.q) out.push(`<button class="chip on" data-act="frm" data-k="q">“${esc(s.q)}” ${ic("x")}</button>`);
  if(out.length) out.push(`<button class="link" data-act="fclear" style="margin-left:6px">Temizle</button>`);
  return out.join("");
}
function plpURL(s){
  const q = []; FKEYS.forEach(k=>{ if(s[k].length) q.push(k+"="+encodeURIComponent(s[k].join(","))); });
  ["pmin","pmax","q","sort"].forEach(k=>{ if(s[k] && !(k==="sort"&&s[k]==="onerilen")) q.push(k+"="+encodeURIComponent(s[k])); });
  return UI.plp.base + (q.length?"?"+q.join("&"):"");
}
function plpRefresh(){
  const s = UI.plp.s; const items = plpFilter(s);
  history.replaceState(null,"",plpURL(s));
  const fl = $("#plp-filters"); if(fl) fl.innerHTML = filtersHTML(s);
  const dp = $("#drawer-filters .panel .db"); if(dp) dp.innerHTML = filtersHTML(s);
  const df = $("#drawer-filters .df .btn"); if(df) df.textContent = `${items.length} ürünü göster`;
  $("#plp-count").textContent = `${items.length} ürün`;
  $("#plp-chips").innerHTML = activeChips(s);
  $("#plp-grid").innerHTML = items.length? `<div class="grid g3">${items.map(p=>pcard(p)).join("")}</div>`
    : `<div class="empty">${ic("filter")}<h4>Bu kriterlere uygun ürün bulunamadı</h4><p class="muted small">Filtrelerden birini kaldırmayı ya da koku bulucuyu denemeyi öneririz.</p><div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:center"><button class="btn sm" data-act="fclear">Filtreleri temizle</button><a class="btn ghost sm" href="#/koku-bulucu">Kokunu Bul</a></div></div>`;
  observeReveal();
  setLD({"@context":"https://schema.org","@type":"ItemList","name":UI.plp.title,"itemListElement":items.map((p,i)=>({"@type":"ListItem","position":i+1,"url":location.href.split("#")[0]+"#/urun/"+p.slug,"name":p.name}))});
}
function plpPage(r, opt){
  const s = plpState(r, opt.preset);
  UI.plp = {s, base:opt.base, title:opt.title, preset:opt.preset};
  setMeta(opt.title, opt.desc);
  $("#drawer-filters .panel").innerHTML = `<div class="dh"><h3>Filtrele</h3><button class="icon-btn" data-act="close" aria-label="Kapat">${ic("x")}</button></div><div class="db"></div><div class="df"><button class="btn block" data-act="close">Ürünleri göster</button><button class="link" data-act="fclear" style="justify-self:center">Tümünü temizle</button></div>`;
  later(plpRefresh);
  return `<section class="phead"><div class="wrap"><div class="crumbs"><a href="#/">Ana sayfa</a><span>/</span>${opt.crumb?`<a href="#/parfumler">Parfümler</a><span>/</span>`:""}<span>${esc(opt.title)}</span></div>
    <div class="eyebrow">${esc(opt.eyebrow||"Koleksiyon")}</div><h1>${esc(opt.title)}</h1>${opt.desc?`<p>${esc(opt.desc)}</p>`:""}</div></section>
   <div class="wrap plp">
     <aside class="filters" id="plp-filters" aria-label="Filtreler"></aside>
     <div>
       <div class="toolbar"><div style="display:flex;gap:12px;align-items:center;flex-wrap:wrap"><button class="btn ghost sm only-m" data-act="open-filters" style="display:inline-flex">${ic("filter")} Filtrele</button><span id="plp-count" class="small muted"></span><div class="chips" id="plp-chips"></div></div>
         <label class="sr" for="sort">Sırala</label><select class="select" id="sort" data-ch="sort">${Object.entries(SORTS).map(([k,l])=>`<option value="${k}" ${s.sort===k?"selected":""}>${l}</option>`).join("")}</select></div>
       <div id="plp-grid"></div>
     </div>
   </div>`;
}
Object.assign(ACT, {
  "fgrp": t=>{ const g=t.parentElement; g.classList.toggle("closed"); t.setAttribute("aria-expanded", !g.classList.contains("closed")); },
  "fnote": t=>{ const s=UI.plp.s, k=t.dataset.k, v=t.dataset.v; s[k] = s[k].includes(v)? s[k].filter(x=>x!==v) : [...s[k], v]; plpRefresh(); },
  "frm": t=>{ const s=UI.plp.s, k=t.dataset.k; if(k==="price"){s.pmin="";s.pmax="";} else if(k==="q"){s.q="";} else s[k]=s[k].filter(x=>x!==t.dataset.v); plpRefresh(); },
  "fclear": ()=>{ const s=UI.plp.s; FKEYS.forEach(k=>s[k]=[]); s.pmin=s.pmax=""; s.q=""; if(UI.plp.preset) Object.assign(s, UI.plp.preset(s)); plpRefresh(); },
  "fprice-pre": t=>{ const s=UI.plp.s; if(s.pmin===t.dataset.a&&s.pmax===t.dataset.b){s.pmin=s.pmax="";} else {s.pmin=t.dataset.a; s.pmax=t.dataset.b;} plpRefresh(); },
  "open-filters": ()=>{ plpRefresh(); openDrawer("filters"); }
});
Object.assign(CH, {
  "f": t=>{ const s=UI.plp.s, k=t.dataset.k, v=t.dataset.v; s[k] = t.checked? [...new Set([...s[k], v])] : s[k].filter(x=>x!==v); plpRefresh(); },
  "fprice": t=>{ UI.plp.s[t.dataset.k] = t.value; plpRefresh(); },
  "sort": t=>{ UI.plp.s.sort = t.value; plpRefresh(); }
});
on(/^\/parfumler$/, r=>plpPage(r,{base:"#/parfumler", title:r.q.q?`“${r.q.q}” araması`:"Tüm Parfümler", eyebrow:r.q.q?"Arama sonuçları":"Koleksiyon", desc:r.q.q?"Ürün adı, nota, koku ailesi, kategori ve açıklamalarda eşleşen ürünler.":"Tüm koku aileleri, hacimler ve yoğunluklar. Filtreler birlikte çalışır."}));
on(/^\/kategori\/([\w-]+)$/, (r,m)=>{
  const k = m[1], c = CATEGORIES[k]; if(!c) return notFound();
  return plpPage(r,{base:"#/kategori/"+k, crumb:true, title:c.label, eyebrow:"Kategori", desc:DB.content.catDesc[k]||"", preset:s=>c.type==="set"?{set:"1"}:{g:s.g.length?s.g:[c.gender]}});
});
on(/^\/koku-ailesi\/(\w+)$/, (r,m)=>{ const f=FAMILIES[m[1]]; if(!f) return notFound(); return plpPage(r,{base:"#/koku-ailesi/"+m[1], crumb:true, title:f.label+" Kokular", eyebrow:"Koku ailesi", desc:f.desc, preset:s=>({fam:s.fam.length?s.fam:[m[1]]})}); });
on(/^\/koleksiyon\/([\w-]+)$/, (r,m)=>{ const c=DB.content.collections.find(c=>c.id===m[1]); if(!c) return notFound(); return plpPage(r,{base:"#/koleksiyon/"+c.id, crumb:true, title:c.name, eyebrow:"Koleksiyon", desc:c.desc, preset:()=>({col:c.id})}); });

/* ---------------- KOLEKSİYONLAR ---------------- */
on(/^\/koleksiyonlar$/, ()=>{
  setMeta("Koleksiyonlar","Bysmell konsept koleksiyonları: İmza, Akdeniz Işığı ve Gece Ritüeli.");
  return `<section class="phead"><div class="wrap"><div class="crumbs"><a href="#/">Ana sayfa</a><span>/</span><span>Koleksiyonlar</span></div><div class="eyebrow">Küratörlü seçkiler</div><h1>Koleksiyonlar</h1><p>Her koleksiyon bir ruh hâlini, bir saati, bir mevsimi anlatır. İçerikler yönetim panelinden düzenlenebilir.</p></div></section>
  <div class="wrap" style="padding:60px 0 120px;display:grid;gap:90px">${DB.content.collections.map((c,i)=>{ const items=c.items.map(P).filter(p=>p&&p.published); return `
    <section class="reveal"><div class="sec-head"><div><div class="eyebrow">Koleksiyon ${String(i+1).padStart(2,"0")}</div><h2>${esc(c.name)}</h2><p class="muted" style="margin-top:10px;max-width:520px">${esc(c.desc)}</p></div><a class="link" href="#/koleksiyon/${c.id}">Koleksiyonu incele ${ic("arrow")}</a></div>
    <div class="grid">${items.slice(0,4).map(p=>pcard(p,{notes:false})).join("")}</div></section>`;}).join("")}</div>`;
});

/* ---------------- ÜRÜN DETAY ---------------- */
function similar(p){
  return pub().filter(x=>x.id!==p.id && x.type!==("set")).map(x=>({x, s:(x.family===p.family?5:0)+allNotes(x).filter(n=>allNotes(p).includes(n)).length*2+(x.gender===p.gender?1:0)})).sort((a,b)=>b.s-a.s).slice(0,4).map(o=>o.x);
}
function useLevel(p, k){
  if(k==="gunluk") return p.occasions.includes("gunluk")?(p.profile.intensity<=5?5:4):(p.profile.intensity>=8?1:2);
  if(k==="gece") return p.occasions.includes("gece")?(p.profile.intensity>=7?5:4):(p.profile.intensity>=6?3:2);
  if(k==="ozel") return p.occasions.includes("ozel")?5:(p.profile.intensity>=6?3:2);
  return 0;
}
on(/^\/urun\/([\w-]+)$/, (r,m)=>{
  const p = PS(m[1]); if(!p || !p.published) return notFound();
  if(UI.pdp.id!==p.id){ const first = p.variants.find(v=>onlineStock(p,v.ml)>0)||p.variants.find(v=>anyStoreStock(p,v.ml))||p.variants[0]; UI.pdp = {id:p.id, ml:first.ml, qty:1, gi:0, gift:false}; }
  const v = variant(p, UI.pdp.ml), st = stockState(p, v.ml);
  setMeta(p.name, `${p.name} — ${famLabel(p.family)} ${GENDERS[p.gender].toLowerCase()} parfüm. ${p.short} (Temsili ürün)`);
  setLD({"@context":"https://schema.org","@type":"Product","name":p.name,"description":p.desc,"sku":"DEMO-"+p.code,"brand":{"@type":"Brand","name":"Bysmell (konsept demo)"},"category":famLabel(p.family),
    "offers":p.variants.map(x=>({"@type":"Offer","priceCurrency":"TRY","price":x.price,"name":x.ml+" ml","availability":onlineStock(p,x.ml)>0?"https://schema.org/InStock":"https://schema.org/OutOfStock"}))});
  const views = p.type==="set"?["studio","detail"]:["studio","mood","detail"];
  const stores = visibleStores();
  const sims = similar(p);
  later(bindGallery);
  const tiers = [["top","Üst notalar","İlk hissedilen kokular"],["heart","Orta notalar","Parfümün karakterini oluşturan kokular"],["base","Alt notalar","Kokunun kalıcı temel karakteri"]];
  const prof = [["fresh","Ferahlık"],["sweet","Tatlılık"],["woody","Odunsuluk"],["spicy","Baharatlılık"],["intensity","Yoğunluk"]];
  return `
  <div class="wrap"><div class="crumbs" style="margin:26px 0 0"><a href="#/">Ana sayfa</a><span>/</span><a href="#/parfumler">Parfümler</a><span>/</span><a href="#/koku-ailesi/${p.family}">${famLabel(p.family)}</a><span>/</span><span>${esc(p.name)}</span></div></div>
  <div class="wrap pdp">
    <div class="gal">
      <div class="thumbs" role="tablist" aria-label="Ürün görselleri">${views.map((vw,i)=>`<button role="tab" class="${i===UI.pdp.gi?'on':''}" data-act="gal" data-i="${i}" aria-label="Görsel ${i+1}">${productSVG(p,vw)}</button>`).join("")}</div>
      <div class="main" id="gmain" data-act="zoom" aria-label="Görseli yakınlaştır"><div class="zi" id="gzi">${productSVG(p, views[UI.pdp.gi]||"studio")}</div><span class="hint">${ic("zoom")} Yakınlaştır</span></div>
    </div>
    <div class="pinfo">
      <div style="display:flex;gap:8px;flex-wrap:wrap">${p.isNew?`<span class="tag dark">Yeni</span>`:""}<span class="tag">Temsili ürün</span></div>
      <div class="sub">${famLabel(p.family)} · ${GENDERS[p.gender]} · ${CONC[p.conc]}</div>
      <h1>${esc(p.name)}</h1>
      <p class="lead" style="font-size:17px">${esc(p.short)}</p>
      <div class="pr" id="pdp-price">${fmtTL(v.price)}<small>${esc(volLabel(p,v))} · KDV dahil (demo fiyat)</small></div>
      ${p.variants.length>1||!p.volLabel?`<div><div class="eyebrow" style="margin-bottom:10px">Hacim</div><div class="vols" role="radiogroup" aria-label="Hacim seçimi">${p.variants.map(x=>{const n=onlineStock(p,x.ml);return `<button role="radio" aria-checked="${x.ml===v.ml}" class="vol ${x.ml===v.ml?'on':''} ${n?'':'off'}" data-act="vol" data-ml="${x.ml}"><b>${x.ml} ml</b><span>${fmtTL(x.price)}</span></button>`;}).join("")}</div></div>`:`<div class="small muted">İçerik: ${esc(p.volLabel)}</div>`}
      <div class="stockline"><span class="dot ${st.cls}"></span><span>${st.txt}</span>${st.ok?`<span class="muted small">· 1–3 iş günü içinde kargoda (demo)</span>`:""}</div>
      <div class="buy"><div class="qty"><button data-act="pqty" data-d="-1" aria-label="Azalt">${ic("minus")}</button><span id="pqty" aria-live="polite">${UI.pdp.qty}</span><button data-act="pqty" data-d="1" aria-label="Artır">${ic("plus")}</button></div>
        <button class="btn" data-act="padd" ${st.ok||st.store?"":"disabled"}>${st.ok?"Sepete ekle":st.store?"Mağazadan teslim için ekle":"Tükendi"}</button>
        <button class="icon-btn" style="border:1px solid var(--line);width:52px;height:52px;border-radius:0" data-act="fav" data-id="${p.id}" aria-pressed="${isFav(p.id)}" aria-label="Favorilere ekle"><span class="${isFav(p.id)?'on':''}">${ic("heart")}</span></button></div>
      <label class="opt-box chk" style="cursor:pointer"><span style="display:flex;gap:12px;align-items:center"><input type="checkbox" data-ch="pgift" ${DB.cart.giftWrap?"checked":""}> <span><b style="font-weight:500">Hediye paketi</b> <span class="muted small">— ipek kurdeleli kutu ve not kartı (+${fmtTL(GIFT_WRAP)})</span></span></span></label>
      <div class="opt-box">
        <div style="display:flex;justify-content:space-between;gap:12px;align-items:center;flex-wrap:wrap"><span style="display:flex;gap:10px;align-items:center">${ic("store")}<b style="font-weight:500">Mağazadan teslim al</b></span><button class="link" data-act="store-stock" data-id="${p.id}">Mağaza stoklarını gör</button></div>
        ${stores.map(s=>{const n=storeStock(p,v.ml,s.id);return `<div class="stockline small"><span class="dot ${n>2?'':n>0?'warn':'err'}"></span>${esc(s.name)} — ${n>0?`${v.ml} ml için ${n} adet · ücretsiz teslim alma`:`${v.ml} ml şu an yok`}</div>`;}).join("")}
      </div>
      <div class="acc">
        <details open><summary>Ürün açıklaması</summary><div class="ac">${esc(p.desc)}</div></details>
        <details><summary>Notalar</summary><div class="ac"><b>Üst:</b> ${p.notes.top.join(", ")}<br><b>Orta:</b> ${p.notes.heart.join(", ")}<br><b>Alt:</b> ${p.notes.base.join(", ")}</div></details>
        <details><summary>Teslimat ve iade</summary><div class="ac">${fmtTL(FREE_SHIP)} ve üzeri siparişlerde ücretsiz kargo; altında ${fmtTL(SHIP_FEE)} (demo). Mağazadan teslim alma ücretsizdir. Açılmamış ürünlerde 14 gün içinde iade (taslak koşul).</div></details>
        <details><summary>Demo bilgisi</summary><div class="ac">Bu ürün, ad, görsel, fiyat ve stok bilgileriyle birlikte temsili olarak oluşturulmuştur ve gerçek bir Bysmell ürünü değildir.</div></details>
      </div>
    </div>
  </div>

  <section class="sec dark"><div class="wrap">
    <div class="sec-head"><div><div class="eyebrow">Koku piramidi</div><h2 style="color:#F6EEDF">Zaman içinde açılan bir hikâye.</h2></div><p style="color:#B5A388">Parfüm tene sıkıldığı andan itibaren katman katman açılır: önce uçucu üst notalar, sonra karakteri belirleyen kalp, en son kalıcı taban.</p></div>
    <div class="pyr">${pyramidSVG(p)}
      <div class="tiers">${tiers.map(([k,t,d])=>`<div class="tier"><div><h4>${t}</h4><p>${d}</p></div><div class="nlist">${p.notes[k].map(n=>`<a class="nitem" href="#/parfumler?${k}=${encodeURIComponent(n)}"><span class="ni">${noteArt(n,true)}</span>${esc(n)}</a>`).join("")}</div></div>`).join("")}</div>
    </div>
  </div></section>

  <section class="sec"><div class="wrap two" style="gap:80px;align-items:start">
    <div><div class="eyebrow">Koku profili</div><h2 style="margin:14px 0 10px">Karakter haritası</h2><p class="small muted" style="margin-bottom:30px">Değerler temsili ürün özellikleridir; laboratuvar ölçümü değildir. Koku bulucunun öneri algoritması bu verileri kullanır.</p>
      <div class="profile">${prof.map(([k,l])=>`<div class="prow"><span>${l}</span><div class="pbar" role="meter" aria-valuemin="0" aria-valuemax="10" aria-valuenow="${p.profile[k]}" aria-label="${l}"><i style="width:${p.profile[k]*10}%"></i></div><span class="small muted">${p.profile[k]}/10</span></div>`).join("")}</div></div>
    <div><div class="eyebrow">Kullanım önerileri</div><h2 style="margin:14px 0 30px">Ne zaman, nerede?</h2>
      <div class="uses">${[["gunluk","Günlük kullanım"],["gece","Gece kullanımı"],["ozel","Özel günler"]].map(([k,l])=>{const lv=useLevel(p,k);return `<div class="use"><span class="tiny muted" style="letter-spacing:.14em;text-transform:uppercase">${["","Uygun değil","Ara sıra","Uygun","Çok uygun","İdeal"][lv]}</span><h4>${l}</h4><div class="lv">${[1,2,3,4,5].map(i=>`<i class="${i<=lv?'on':''}"></i>`).join("")}</div></div>`;}).join("")}
        <div class="use"><span class="tiny muted" style="letter-spacing:.14em;text-transform:uppercase">Mevsim</span><h4>Mevsimler</h4><div class="small">${p.seasons.map(s=>SEASONS[s]).join(" · ")}</div></div></div></div>
  </div></section>

  <section class="sec cream tight"><div class="wrap"><div class="sec-head"><div><div class="eyebrow">Benzer parfümler</div><h2>Bunları da sevebilirsiniz.</h2></div></div><div class="grid">${sims.map(x=>pcard(x,{notes:false})).join("")}</div></div></section>

  <div class="sticky-atc"><div class="pi"><b>${esc(p.name)}</b>${v.ml} ml · ${fmtTL(v.price)}</div><button class="btn" data-act="padd" ${st.ok||st.store?"":"disabled"}>Sepete ekle</button></div>`;
});
function bindGallery(){
  const m = $("#gmain"), z = $("#gzi"); if(!m) return;
  m.addEventListener("mousemove", e=>{ const r=m.getBoundingClientRect(); z.style.transformOrigin = `${(e.clientX-r.left)/r.width*100}% ${(e.clientY-r.top)/r.height*100}%`; });
  m.addEventListener("mouseleave", ()=>m.classList.remove("zoom"));
}
Object.assign(ACT, {
  "gal": t=>{ UI.pdp.gi = +t.dataset.i; const p=P(UI.pdp.id); const views=p.type==="set"?["studio","detail"]:["studio","mood","detail"]; $("#gzi").innerHTML = productSVG(p, views[UI.pdp.gi]); $$(".gal .thumbs button").forEach((b,i)=>b.classList.toggle("on", i===UI.pdp.gi)); },
  "zoom": (t,e)=>{ const r=t.getBoundingClientRect(); $("#gzi").style.transformOrigin = `${(e.clientX-r.left)/r.width*100}% ${(e.clientY-r.top)/r.height*100}%`; t.classList.toggle("zoom"); },
  "vol": t=>{ UI.pdp.ml = +t.dataset.ml; UI.pdp.qty = 1; const y=scrollY; route(); scrollTo(0,y); },
  "pqty": t=>{ UI.pdp.qty = Math.max(1, Math.min(10, UI.pdp.qty + +t.dataset.d)); $("#pqty").textContent = UI.pdp.qty; },
  "padd": ()=>{ const ok = addToCart(UI.pdp.id, UI.pdp.ml, UI.pdp.qty); if(ok!==false){ UI.pdp.qty=1; const q=$("#pqty"); if(q) q.textContent=1; } },
  "store-stock": t=>{ const p=P(t.dataset.id); const ss=visibleStores();
    openModal("Mağaza stok durumu", `<p class="small muted" style="margin-bottom:16px">${esc(p.name)} — demo stok verisi; merkez depo ve mağaza stokları ayrı tutulur.</p>
     <div class="tscroll"><table class="t"><thead><tr><th>Konum</th>${p.variants.map(v=>`<th>${v.ml} ml</th>`).join("")}</tr></thead><tbody>
     <tr><td>Online / Merkez depo</td>${p.variants.map(v=>`<td>${onlineStock(p,v.ml)||"—"}</td>`).join("")}</tr>
     ${ss.map(s=>`<tr><td><a href="#/magaza/${s.id}" class="link" style="font-size:11px">${esc(s.name)}</a></td>${p.variants.map(v=>`<td>${storeStock(p,v.ml,s.id)||"—"}</td>`).join("")}</tr>`).join("")}</tbody></table></div>
     <p class="small" style="margin-top:16px">Mağazadan teslim almak için ürünü sepete ekleyin ve ödeme adımında <b>Mağazadan teslim alma</b>yı seçin.</p>`); }
});
CH["pgift"] = t=>{ DB.cart.giftWrap = t.checked; save(); toast(t.checked?"Hediye paketi siparişe eklenecek":"Hediye paketi kaldırıldı","gift"); };

/* ---------------- KOKU BULUCU ---------------- */
const FQ = [
  {k:"g", q:"Nasıl bir parfüm arıyorsunuz?", hint:"Size en yakın tarzı seçin.", opts:[
    ["kadin","Kadınsı","Zarif, çiçeksi ya da tatlı yorumlar","flower","#E3A1AE"],["erkek","Erkeksi","Odunsu, aromatik ve net karakterler","wood","#8C6240"],
    ["unisex","Unisex","Kalıplara sığmayan, herkese ait kokular","musk","#D9CDBB"],["hediye","Hediye için","Geniş beğeniye hitap eden seçimler","berry","#B08D57"]]},
  {k:"fam", q:"Hangi kokuları tercih edersiniz?", hint:"Ferah, tatlı, odunsu, çiçeksi veya baharatlı — en çok hangisi sizi çeker?", opts:[
    ["ferah","Ferah","Narenciye, deniz, yeşil notalar","citrus","#E2C842"],["tatli","Tatlı","Vanilya, bal, meyveler","vanilla","#3B2618"],
    ["odunsu","Odunsu","Sedir, sandal ağacı, vetiver","wood","#B9875B"],["ciceksi","Çiçeksi","Yasemin, gül, süsen","rose","#C2566A"],["baharatli","Baharatlı","Kakule, safran, tarçın","spice","#9B4E2C"]]},
  {k:"occ", multi:true, q:"Parfümü hangi ortamlarda kullanacaksınız?", hint:"Birden fazla seçebilirsiniz.", opts:[
    ["gunluk","Günlük","Gün boyu, rahat ve doğal","leaf","#7E9A5A"],["is","İş / Ofis","Ölçülü ve profesyonel","grass","#7B7A4A"],
    ["gece","Gece","Akşam yemekleri, buluşmalar","smoke","#8E8A85"],["ozel","Özel günler","Kutlamalar, davetler, anlar","amber","#C98B2F"]]},
  {k:"int", q:"Hafif, dengeli ya da yoğun?", hint:"Kokunun ne kadar belirgin olmasını istersiniz?", opts:[
    ["hafif","Hafif","Tene yakın, sakin bir iz","musk","#E8E1D6"],["dengeli","Dengeli","Fark edilir ama ölçülü","drop","#C9A45E"],["yogun","Yoğun","Uzun süre kalan, iddialı","amber","#9A6A2A"]]},
  {k:"price", q:"Hangi fiyat aralığını tercih edersiniz?", hint:"Demo fiyatlar üzerinden filtrelenir.", opts:[
    ["0-1500","1.500 TL altı","Keşif ve günlük kullanım","pear","#C7C46A"],["1500-2500","1.500 – 2.500 TL","En geniş seçenek","peach","#F0A57A"],
    ["2500-99999","2.500 TL üzeri","Yoğun ve özel kokular","amber","#C98B2F"],["0-99999","Fark etmez","En uygun kokuyu göster","sparkle","#B08D57"]]}
];
function recommend(a){
  const dim = {ferah:"fresh", tatli:"sweet", odunsu:"woody", baharatli:"spicy", ciceksi:null};
  const famMap = {ferah:["ferah"], tatli:["oryantal","meyvemsi"], odunsu:["odunsu"], ciceksi:["ciceksi"], baharatli:["baharatli"]};
  const target = {hafif:3, dengeli:6, yogun:9}[a.int]||6;
  const [pmin,pmax] = (a.price||"0-99999").split("-").map(Number);
  const occ = a.occ||[];
  return pub().filter(p=>p.type!=="set" && (totalOnline(p)>0 || p.variants.some(v=>anyStoreStock(p,v.ml)))).map(p=>{
    let s = 0; const why = [], feat = [];
    // 1) Tarz / cinsiyet (25)
    if(a.g==="hediye"){ const g = p.gender==="unisex"?22:16; s+=g; if(p.gender==="unisex") why.push("Hediye için geniş beğeniye hitap eden unisex bir koku"); }
    else if(p.gender===a.g){ s+=25; feat.push(GENDERS[p.gender]); }
    else if(p.gender==="unisex"){ s+=17; feat.push("Unisex"); }
    else if(a.g==="unisex"){ s+=8; }
    // 2) Koku ailesi tercihi (30)
    const fm = (famMap[a.fam]||[]).includes(p.family);
    let fs = fm?14:0;
    if(dim[a.fam]) fs += p.profile[dim[a.fam]]*1.6;
    else if(a.fam==="ciceksi") fs += allNotes(p).filter(n=>["Yasemin","Gül","Süsen","Şakayık","Neroli","Portakal Çiçeği"].includes(n)).length*5;
    fs = Math.min(30, fs); s += fs;
    if(fm) { why.push(`${famLabel(p.family)} ailesinde — tercih ettiğiniz karaktere doğrudan uyuyor`); feat.push(famLabel(p.family)); }
    else if(fs>=12) why.push(`${{ferah:"Ferah",tatli:"Tatlı",odunsu:"Odunsu",ciceksi:"Çiçeksi",baharatli:"Baharatlı"}[a.fam]} notaları belirgin (${allNotes(p).slice(0,3).join(", ")})`);
    // 3) Ortam (15)
    if(occ.length){ const hit = occ.filter(o=>p.occasions.includes(o)); s += 15*hit.length/occ.length; if(hit.length){ why.push(`${hit.map(o=>OCCASIONS[o]).join(" ve ")} kullanım için uygun`); hit.forEach(o=>feat.push(OCCASIONS[o])); } }
    else s += 8;
    // 4) Yoğunluk (20)
    const d = Math.abs(p.profile.intensity - target); const is = Math.max(0, 20 - d*4); s += is;
    if(d<=1){ why.push(`İstediğiniz ${INTENSITY[a.int]?.toLowerCase()||"dengeli"} yoğunlukta (${p.profile.intensity}/10)`); feat.push(INTENSITY[p.intensity]); }
    // 5) Fiyat (10)
    const inR = p.variants.filter(v=>v.price>=pmin && v.price<=pmax);
    if(inR.length){ s += 10; if(pmax<99999||pmin>0){ why.push(`Bütçenize uygun: ${inR[0].ml} ml ${fmtTL(inR[0].price)}`); feat.push("Bütçeye uygun"); } }
    else if(p.variants.some(v=>v.price<=pmax*1.2 && v.price>=pmin*.8)) s += 4;
    return {p, score:Math.round(Math.min(99, s)), why:why.slice(0,3), feat:[...new Set(feat)].slice(0,4), ml:(inR[0]||p.variants.find(v=>onlineStock(p,v.ml)>0)||p.variants[0]).ml};
  }).sort((x,y)=>y.score-x.score || totalOnline(y.p)-totalOnline(x.p)).slice(0,3);
}
on(/^\/koku-bulucu$/, r=>{
  setMeta("Kokunu Bul","Birkaç kısa soruyla karakterinize ve zevkinize uygun kokuları keşfedin.");
  if(r.q.yeni) UI.finder = {step:0, a:{}};
  return `<div class="finder" id="finder" role="dialog" aria-label="Kişiselleştirilmiş parfüm bulucu"></div>`;
});
function finderRender(){
  const el = $("#finder"); if(!el) return;
  const F = UI.finder, n = FQ.length;
  const head = `<div class="fh"><a href="#/" class="logo light" aria-label="Ana sayfa"><span class="w">bySmell</span><span class="s">Koku bulucu</span></a>
    <div class="prog" aria-label="İlerleme">${F.step<n?`<span>${F.step+1} / ${n}</span>${FQ.map((_,i)=>`<i class="${i<=F.step?'on':''}"></i>`).join("")}`:`<span>Sonuçlar</span>`}</div>
    <button class="icon-btn" style="color:#EADFCB" data-act="goto" data-h="#/" aria-label="Kapat">${ic("x")}</button></div>`;
  if(F.step<n){
    const q = FQ[F.step], val = F.a[q.k];
    const sel = o => q.multi? (val||[]).includes(o) : val===o;
    const ready = q.multi? (val||[]).length>0 : !!val;
    el.innerHTML = head + `<div class="fb"><div class="fstep" key="${F.step}">
      <div class="eyebrow">Soru ${F.step+1}</div><h2>${q.q}</h2><p class="hint">${q.hint}</p>
      <div class="answers" role="${q.multi?'group':'radiogroup'}">${q.opts.map(([k,t,d,art,col])=>`<button class="ans ${sel(k)?'on':''}" data-act="fans" data-k="${k}" role="${q.multi?'checkbox':'radio'}" aria-checked="${sel(k)}"><span class="ai">${art==="sparkle"?`<svg viewBox="0 0 24 24" fill="none" stroke="#D4B67C" stroke-width="1.2">${ICONS.sparkle}</svg>`:artByType(art,col,true)}</span><b>${t}</b><span>${d}</span></button>`).join("")}</div>
      <div class="ff"><div style="display:flex;gap:10px">${F.step>0?`<button class="btn line-light" data-act="fprev">${ic("arrowL")} Önceki</button>`:""}${F.step>0?`<button class="link" style="color:#B5A388" data-act="freset">Baştan başla</button>`:""}</div>
        <button class="btn light" data-act="fnext" ${ready?"":"disabled"}>${F.step===n-1?"Sonuçları göster":"Sonraki"} ${ic("arrow")}</button></div></div></div>`;
  } else {
    const res = recommend(F.a);
    F.res = res;
    el.innerHTML = head + `<div class="fb"><div class="fstep">
      <div class="eyebrow">Size özel öneriler</div><h2>Bu kokular sizi anlatıyor.</h2>
      <p class="hint">Seçimleriniz: ${[FQ[0].opts.find(o=>o[0]===F.a.g)?.[1], FQ[1].opts.find(o=>o[0]===F.a.fam)?.[1], (F.a.occ||[]).map(o=>OCCASIONS[o]).join(", "), INTENSITY[F.a.int], FQ[4].opts.find(o=>o[0]===F.a.price)?.[1]].filter(Boolean).join(" · ")}</p>
      <div class="res">${res.map((x,i)=>`<article class="rcard"><div class="th">${productSVG(x.p,"studio")}<span class="rank tag dark">${i===0?"En uygun":"#"+(i+1)}</span></div>
        <div class="bd"><div class="match"><span>${famLabel(x.p.family)} · ${GENDERS[x.p.gender]}</span><b>%${x.score} eşleşme</b></div>
          <h3>${esc(x.p.name)}</h3><p class="small muted">${esc(x.p.short)}</p>
          <div class="tiny" style="letter-spacing:.14em;text-transform:uppercase;color:var(--cocoa)">Neden önerildi?</div>
          <ul>${x.why.map(w=>`<li>${ic("check")}<span>${esc(w)}</span></li>`).join("")}</ul>
          <div class="note-chips">${x.feat.map(f=>`<span class="tag">${esc(f)}</span>`).join("")}</div>
          <div class="acts"><a class="btn ghost sm" href="#/urun/${x.p.slug}">Ürünü incele</a><button class="btn sm" data-act="add" data-id="${x.p.id}" data-ml="${x.ml}">Sepete ekle</button></div></div></article>`).join("")}</div>
      <div class="ff"><div style="display:flex;gap:10px;flex-wrap:wrap"><button class="btn line-light" data-act="fprev">${ic("arrowL")} Cevapları düzenle</button><button class="link" style="color:#B5A388" data-act="freset">Baştan başla</button></div>
        <button class="btn light" data-act="fsave">${ic("user")} Koku profilime kaydet</button></div>
      <p class="tiny" style="color:#8F7C62;margin-top:14px">Öneriler; ürün veri setindeki koku ailesi, nota, temsili profil değerleri, kullanım ortamı, yoğunluk ve fiyat verileri üzerinden çalışan çevrimdışı bir puanlama algoritmasıyla hesaplanır.</p>
    </div></div>`;
  }
}
Object.assign(ACT, {
  "fans": t=>{ const F=UI.finder, q=FQ[F.step], k=t.dataset.k;
    if(q.multi){ const a=F.a[q.k]||[]; F.a[q.k] = a.includes(k)?a.filter(x=>x!==k):[...a,k]; finderRender(); }
    else { F.a[q.k]=k; finderRender(); setTimeout(()=>{ if(UI.finder.step===FQ.indexOf(q)&&UI.finder.a[q.k]===k){ UI.finder.step++; finderRender(); } }, 380); } },
  "fnext": ()=>{ UI.finder.step = Math.min(FQ.length, UI.finder.step+1); finderRender(); },
  "fprev": ()=>{ UI.finder.step = Math.max(0, UI.finder.step-1); finderRender(); },
  "freset": ()=>{ UI.finder = {step:0, a:{}}; finderRender(); },
  "fsave": ()=>{ const F=UI.finder; DB.scentProfile = {a:F.a, res:F.res.map(x=>({id:x.p.id, score:x.score})), date:new Date().toISOString()}; save();
    toast(DB.user?`Koku profilinize kaydedildi <a href="#/hesap/koku-profilim">Görüntüle</a>`:`Kaydedildi. Görmek için <a href="#/hesap/koku-profilim">demo girişi</a> yapın`, "user"); }
});

/* ---------------- KOKU REHBERİ ---------------- */
on(/^\/koku-rehberi$/, ()=>{
  setMeta("Koku Rehberi","Koku aileleri, notalar ve parfüm yoğunlukları hakkında rehber.");
  const notes = Object.keys(NOTE_ART).sort((a,b)=>a.localeCompare(b,"tr"));
  return `<section class="phead"><div class="wrap"><div class="crumbs"><a href="#/">Ana sayfa</a><span>/</span><span>Koku Rehberi</span></div><div class="eyebrow">Rehber</div><h1>Koku Rehberi</h1><p>Koku ailelerini, notaların rolünü ve yoğunluk farklarını öğrenin; imzanızı daha bilinçli seçin.</p></div></section>
  <section class="sec tight"><div class="wrap"><div class="sec-head"><div><div class="eyebrow">01 — Aileler</div><h2>Altı koku ailesi</h2></div></div>
    <div class="three">${Object.entries(FAMILIES).map(([k,f])=>`<a href="#/koku-ailesi/${k}" class="panel-card reveal" style="display:grid;grid-template-columns:80px 1fr;gap:20px;align-items:center"><span style="width:80px">${familyArt(k)}</span><span><h4 style="font-size:24px">${f.label}</h4><span class="small muted">${f.desc}</span><br><span class="link" style="margin-top:10px">${pub().filter(p=>p.family===k).length} ürünü gör</span></span></a>`).join("")}</div></div></section>
  <section class="sec dark tight"><div class="wrap pyr"><div style="max-width:380px;margin:0 auto;width:100%">${pyramidSVG({})}</div>
    <div><div class="eyebrow">02 — Piramit</div><h2 style="color:#F6EEDF;margin:14px 0 20px">Notalar nasıl çalışır?</h2>
    <div class="tiers"><div class="tier"><div><h4>Üst</h4></div><p style="color:#CDBB9D;font-size:14px">İlk hissedilen kokular. Uçucudur; genellikle narenciye ve hafif baharatlardır.</p></div>
    <div class="tier"><div><h4>Orta</h4></div><p style="color:#CDBB9D;font-size:14px">Parfümün karakterini oluşturan kalp notaları; çiçekler ve baharatlar burada yaşar.</p></div>
    <div class="tier"><div><h4>Alt</h4></div><p style="color:#CDBB9D;font-size:14px">Kokunun kalıcı temel karakteri. Odunsu, reçineli ve miskli notalar saatlerce kalır.</p></div></div></div></div></section>
  <section class="sec tight"><div class="wrap"><div class="sec-head"><div><div class="eyebrow">03 — Nota sözlüğü</div><h2>Notaya göre keşfedin</h2></div><p>Bir notaya tıklayın; o notayı içeren parfümler listelensin.</p></div>
    <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(120px,1fr));gap:14px">${notes.map(n=>{const c=pub().filter(p=>allNotes(p).includes(n)).length;return `<a href="#/parfumler?q=${encodeURIComponent(n)}" class="famc" style="padding:18px 10px;gap:8px"><span style="width:52px">${noteArt(n)}</span><b style="font-weight:500;font-size:13.5px">${esc(n)}</b><span class="tiny muted">${c} ürün</span></a>`;}).join("")}</div></div></section>
  <section class="sec cream tight"><div class="wrap"><div class="eyebrow">04 — Yoğunluk</div><h2 style="margin:14px 0 30px">EDT, EDP, Extrait</h2>
    <div class="three">${[["EDT","Eau de Toilette","Daha hafif ve ferah; günlük kullanım ve sıcak havalar için."],["EDP","Eau de Parfum","Dengeli kalıcılık; gündüzden akşama geçişte güvenli tercih."],["EXT","Extrait de Parfum","En yoğun konsantrasyon; az miktarla uzun süren derin bir iz."]].map(([k,t,d])=>`<div class="panel-card"><div class="eyebrow gold">${k}</div><h3 style="margin:10px 0">${t}</h3><p class="small muted">${d}</p><a class="link" style="margin-top:14px" href="#/parfumler?conc=${k}">Ürünler</a></div>`).join("")}</div>
    <div class="center" style="margin-top:50px"><a class="btn" href="#/koku-bulucu">Kokunu Bul testine başla</a></div></div></section>`;
});

/* ---------------- HEDİYE ---------------- */
on(/^\/hediye$/, r=>{
  setMeta("Hediye Seçenekleri","Hediye setleri, bütçeye göre öneriler, hediye paketi, not ve dijital hediye kartı.");
  const b = r.q.butce||"";
  UI.gc = UI.gc || {amount:1000, design:0, to:"", msg:""};
  const sets = pub().filter(p=>p.type==="set");
  const bud = {"0-1500":[0,1500],"1500-2500":[1500,2500],"2500-99999":[2500,99999]}[b];
  const bItems = bud? pub().filter(p=>p.variants.some(v=>v.price>=bud[0]&&v.price<=bud[1])).sort((x,y)=>(y.type==="set")-(x.type==="set")||minPrice(x)-minPrice(y)).slice(0,8) : [];
  return `<section class="phead"><div class="wrap"><div class="crumbs"><a href="#/">Ana sayfa</a><span>/</span><span>Hediye Seçenekleri</span></div><div class="eyebrow">Hediye</div><h1>Hatırlanacak bir hediye.</h1><p>Hediye setleri, bütçeye göre öneriler, hediye paketi ve kişisel notla — tamamı sipariş akışına entegre.</p></div></section>
  <section class="sec tight"><div class="wrap"><div class="sec-head"><div><div class="eyebrow">Hediye setleri</div><h2>Hazır kutular</h2></div><a class="link" href="#/kategori/hediye-setleri">Tümü ${ic("arrow")}</a></div><div class="grid g3">${sets.map(p=>pcard(p)).join("")}</div></div></section>
  <section class="sec cream tight" id="butce"><div class="wrap"><div class="sec-head"><div><div class="eyebrow">Bütçeye göre</div><h2>Bütçenizi seçin</h2></div></div>
    <div class="budget">${[["0-1500","1.500 TL altı"],["1500-2500","1.500 – 2.500 TL"],["2500-99999","2.500 TL üzeri"]].map(([k,l])=>`<a class="chip ${b===k?'on':''}" style="padding:12px 20px;font-size:13px" href="#/hediye?butce=${k}">${l}</a>`).join("")}</div>
    <div style="margin-top:34px">${bud? `<div class="grid">${bItems.map(p=>pcard(p,{notes:false})).join("")}</div>`:`<p class="muted">Bir bütçe aralığı seçtiğinizde uygun parfüm ve setler burada listelenir.</p>`}</div></div></section>
  <section class="sec tight"><div class="wrap two" style="gap:70px;align-items:start">
    <div><div class="eyebrow">Hediye paketi & not</div><h2 style="margin:14px 0 18px">Kişisel bir dokunuş</h2><p class="muted" style="margin-bottom:24px">Ürünler ipek kurdeleli kutuda, fiyat bilgisi olmadan gönderilir. Notunuz el yazısı görünümlü bir kartla pakete eklenir (demo).</p>
      <form class="fields" data-form="giftnote" style="grid-template-columns:1fr">
        <label class="chk"><input type="checkbox" name="wrap" ${DB.cart.giftWrap?"checked":""}> Siparişime hediye paketi ekle (+${fmtTL(GIFT_WRAP)})</label>
        <div class="field"><label for="gn">Hediye notu</label><textarea id="gn" name="note" maxlength="240" placeholder="Örn. Yeni yaşın kokusu sana çok yakışacak.">${esc(DB.cart.giftNote)}</textarea></div>
        <button class="btn" type="submit">Notu siparişe ekle</button></form></div>
    <div><div class="eyebrow">Dijital hediye kartı</div><h2 style="margin:14px 0 18px">Seçimi ona bırakın</h2>
      <div id="gcard">${giftCardHTML()}</div></div>
  </div></section>`;
});
const GC_DESIGNS = [["#2B1D12","#6E4F33"],["#B08D57","#6E4F33"],["#C98E8E","#7A4652"],["#4E6B4A","#24331F"]];
function giftCardHTML(){
  const g = UI.gc, d = GC_DESIGNS[g.design];
  return `<div class="gcard-prev" style="background:linear-gradient(135deg,${d[0]},${d[1]})"><div style="display:flex;justify-content:space-between"><span class="serif" style="font-size:28px;font-weight:600;color:#F3DFA8">bySmell</span><span class="tiny" style="letter-spacing:.2em">HEDİYE KARTI · DEMO</span></div>
    <div><div class="amt">${fmtTL(g.amount)}</div><div class="small" style="opacity:.85">${g.to?esc(g.to)+" için":"Alıcı adı"}${g.msg?` — “${esc(g.msg)}”`:""}</div></div></div>
   <div style="display:grid;gap:16px;margin-top:24px">
    <div class="budget">${[500,1000,1500,2500].map(a=>`<button class="chip ${g.amount===a?'on':''}" data-act="gc-amt" data-a="${a}">${fmtTL(a)}</button>`).join("")}</div>
    <div class="swatches" aria-label="Tasarım">${GC_DESIGNS.map((c,i)=>`<button class="${g.design===i?'on':''}" style="background:linear-gradient(135deg,${c[0]},${c[1]})" data-act="gc-des" data-i="${i}" aria-label="Tasarım ${i+1}"></button>`).join("")}</div>
    <div class="fields"><div class="field"><label for="gc-to">Alıcı adı</label><input id="gc-to" value="${esc(g.to)}" data-in="gc" data-k="to" maxlength="40"></div><div class="field"><label for="gc-msg">Kısa mesaj</label><input id="gc-msg" value="${esc(g.msg)}" data-in="gc" data-k="msg" maxlength="60"></div></div>
    <div class="notice">${ic("info")}<span>Demo ekranı: gerçek hediye kartı ya da kod oluşturulmaz, ödeme alınmaz.</span></div>
    <button class="btn" data-act="gc-add">Hediye kartını sepete ekle</button></div>`;
}
Object.assign(ACT, {
  "gc-amt": t=>{ UI.gc.amount=+t.dataset.a; $("#gcard").innerHTML=giftCardHTML(); },
  "gc-des": t=>{ UI.gc.design=+t.dataset.i; $("#gcard").innerHTML=giftCardHTML(); },
  "gc-add": ()=>{ if(!UI.gc.to.trim()){ toast("Lütfen alıcı adını yazın","info"); $("#gc-to").focus(); return; } addGiftCard(UI.gc.amount, UI.gc.to, UI.gc.msg, UI.gc.design); }
});
IN["gc"] = t=>{ UI.gc[t.dataset.k]=t.value; const prev=$(".gcard-prev"); if(prev){ const tmp=document.createElement("div"); tmp.innerHTML=giftCardHTML(); prev.replaceWith(tmp.firstElementChild); } };
FORMS["giftnote"] = f=>{ DB.cart.giftWrap = f.wrap.checked; DB.cart.giftNote = f.note.value.trim(); save(); toast("Hediye tercihleriniz siparişe eklendi","gift"); };

/* ---------------- MAĞAZALAR ---------------- */
on(/^\/magazalar$/, r=>{
  setMeta("Mağazalarımız","Bysmell mağaza bulucu: mağaza listesi, çalışma saatleri, yol tarifi ve ürün stok durumu.");
  const all = visibleStores();
  const city = r.q.sehir||"", dist = r.q.ilce||"";
  const list = all.filter(s=>(!city||s.city===city)&&(!dist||s.district===dist));
  const sel = list.find(s=>s.id===UI.store.sel) || list[0];
  UI.store.sel = sel && sel.id;
  const cities = [...new Set(all.map(s=>s.city))], dists = [...new Set(all.filter(s=>!city||s.city===city).map(s=>s.district))];
  const sp = UI.store.pid ? P(UI.store.pid) : null;
  return `<section class="phead"><div class="wrap"><div class="crumbs"><a href="#/">Ana sayfa</a><span>/</span><span>Mağazalarımız</span></div><div class="eyebrow">Mağaza bulucu</div><h1>Kokuları yerinde keşfedin.</h1><p>Şu an yalnızca doğrulanmış mağaza listelenir. Yeni mağazalar yönetim panelinden eklendiğinde bu sayfaya otomatik yansır.</p></div></section>
  <div class="wrap stores">
    <div class="slist">
      <div class="two" style="gap:10px"><select class="select" data-ch="st-city" aria-label="Şehir"><option value="">Tüm şehirler</option>${cities.map(c=>`<option ${c===city?"selected":""}>${esc(c)}</option>`).join("")}</select>
        <select class="select" data-ch="st-dist" aria-label="İlçe"><option value="">Tüm ilçeler</option>${dists.map(c=>`<option ${c===dist?"selected":""}>${esc(c)}</option>`).join("")}</select></div>
      <div class="small muted">${list.length} mağaza</div>
      ${list.map(s=>`<div class="sitem ${sel&&s.id===sel.id?'on':''}" data-act="store-select" data-id="${s.id}" tabindex="0">
        <div style="display:flex;justify-content:space-between;gap:10px"><h4>${esc(s.name)}</h4>${s.verified?`<span class="tag ok">Doğrulanmış</span>`:""}</div>
        <div class="ico-row">${ic("pin")}<span>${esc(s.address)}</span></div>
        <div class="ico-row">${ic("clock")}<span>Bugün ${esc(todayHours(s))}${s.hoursDemo?' <span class="tiny muted">(demo)</span>':""}</span></div>
        <div style="display:flex;gap:8px;margin-top:6px;flex-wrap:wrap"><a class="btn sm" href="#/magaza/${s.id}">Detay</a>${s.maps?`<a class="btn ghost sm" href="${esc(s.maps)}" target="_blank" rel="noopener">Yol tarifi ${ic("ext")}</a>`:""}</div></div>`).join("") || `<div class="empty"><p>Bu filtrede mağaza yok.</p></div>`}
      <div class="coming" style="border-color:var(--line);color:var(--muted)">Yeni mağazalar açıldıkça burada listelenecek.</div>
      <div class="panel-card" style="display:grid;gap:12px"><div class="eyebrow">Ürün stok sorgula</div>
        <select class="select" data-ch="st-prod" aria-label="Ürün seçin"><option value="">Ürün seçin…</option>${pub().map(p=>`<option value="${p.id}" ${UI.store.pid===p.id?"selected":""}>${esc(p.name)}</option>`).join("")}</select>
        ${sp? `<div class="tscroll"><table class="t"><thead><tr><th>Mağaza</th>${sp.variants.map(v=>`<th>${v.ml} ml</th>`).join("")}</tr></thead><tbody>${all.map(s=>`<tr><td>${esc(s.name)}</td>${sp.variants.map(v=>{const n=storeStock(sp,v.ml,s.id);return `<td><span class="dot ${n>2?'':n?'warn':'err'}" style="display:inline-block;margin-right:6px"></span>${n||"Yok"}</td>`;}).join("")}</tr>`).join("")}<tr><td class="muted">Online (depo)</td>${sp.variants.map(v=>`<td>${onlineStock(sp,v.ml)||"Yok"}</td>`).join("")}</tr></tbody></table></div>`:""}
      </div>
    </div>
    <div><div class="mapbox">${mapSVG(list, sel&&sel.id)}</div>
      ${sel?`<div class="panel-card" style="margin-top:16px;display:grid;gap:12px"><h3>${esc(sel.name)}</h3><div class="hours"><span class="muted">Hafta içi</span><span>${esc(sel.hours.weekday)}</span><span class="muted">Cumartesi</span><span>${esc(sel.hours.sat)}</span><span class="muted">Pazar</span><span>${esc(sel.hours.sun)}</span></div>
        ${sel.hoursDemo?`<p class="tiny muted">Çalışma saatleri ve tam adres Bysmell tarafından teyit edilecektir.</p>`:""}
        <div class="ico-row">${ic("phone")}<span>${esc(sel.phone)} ${sel.phoneNote?`<span class="tiny muted">— ${esc(sel.phoneNote)}</span>`:""}</span></div></div>`:""}
    </div>
  </div>`;
});
function todayHours(s){ const d=new Date().getDay(); return d===0?s.hours.sun:d===6?s.hours.sat:s.hours.weekday; }
Object.assign(ACT, { "store-select": t=>{ UI.store.sel=t.dataset.id; if(curRoute().path==="/magazalar"){ const y=scrollY; route(); scrollTo(0,y);} } });
Object.assign(CH, {
  "st-city": t=>go("#/magazalar"+(t.value?"?sehir="+encodeURIComponent(t.value):"")),
  "st-dist": t=>{ const r=curRoute(); go("#/magazalar?"+[r.q.sehir?"sehir="+encodeURIComponent(r.q.sehir):"", t.value?"ilce="+encodeURIComponent(t.value):""].filter(Boolean).join("&")); },
  "st-prod": t=>{ UI.store.pid=t.value; const y=scrollY; route(); scrollTo(0,y); }
});
on(/^\/magaza\/([\w-]+)$/, (r,m)=>{
  const s = DB.stores.find(x=>x.id===m[1]);
  if(!s || (!s.active || s.isTest)) return notFound();
  setMeta(s.name, `${s.name} — adres, çalışma saatleri, yol tarifi ve stok durumu.`);
  setLD({"@context":"https://schema.org","@type":"Store","name":s.name,"address":s.address,"telephone":s.phone});
  return `<section class="phead"><div class="wrap"><div class="crumbs"><a href="#/">Ana sayfa</a><span>/</span><a href="#/magazalar">Mağazalar</a><span>/</span><span>${esc(s.name)}</span></div><div class="eyebrow">${esc(s.district)}, ${esc(s.city)}</div><h1>${esc(s.name)}</h1></div></section>
  <div class="wrap" style="padding:50px 0 110px">
    <div class="two" style="gap:50px"><div class="storeart" style="aspect-ratio:4/3">${sceneSVG("store")}</div>
     <div style="display:grid;gap:16px;align-content:start">
       <div class="ico-row">${ic("pin")}<span>${esc(s.address)}</span></div>
       <div class="hours"><span class="muted">Hafta içi</span><span>${esc(s.hours.weekday)}</span><span class="muted">Cumartesi</span><span>${esc(s.hours.sat)}</span><span class="muted">Pazar</span><span>${esc(s.hours.sun)}</span></div>
       ${s.hoursDemo?`<p class="tiny muted">Saat ve adres bilgileri demo amaçlıdır; Bysmell tarafından teyit edilecektir.</p>`:""}
       <div class="ico-row">${ic("phone")}<span>${esc(s.phone)}${s.phoneNote?` <span class="tiny muted">— ${esc(s.phoneNote)}</span>`:""}</span></div>
       <div style="display:flex;gap:10px;flex-wrap:wrap">${s.maps?`<a class="btn" href="${esc(s.maps)}" target="_blank" rel="noopener">Yol tarifi al ${ic("ext")}</a>`:""}<a class="btn ghost" href="#/parfumler?stock=magaza">Mağazadaki ürünler</a></div>
       <div class="notice">${ic("store")}<span>Online sipariş verip bu mağazadan <b>ücretsiz teslim alabilirsiniz</b>. Ödeme adımında “Mağazadan teslim alma”yı seçin.</span></div>
     </div></div>
    <h2 style="margin:70px 0 24px">Mağaza stok durumu <span class="tiny muted" style="font-family:var(--sans)">(demo)</span></h2>
    <div class="tscroll"><table class="t"><thead><tr><th>Ürün</th><th>Aile</th>${["30","50","100"].map(v=>`<th>${v} ml</th>`).join("")}</tr></thead><tbody>
    ${pub().map(p=>`<tr><td><a href="#/urun/${p.slug}">${esc(p.name)}</a></td><td class="muted">${famLabel(p.family)}</td>${[30,50,100].map(ml=>{const v=p.variants.find(x=>x.ml===ml);if(!v)return `<td class="muted">—</td>`;const n=storeStock(p,ml,s.id);return `<td><span class="dot ${n>2?'':n?'warn':'err'}" style="display:inline-block;margin-right:6px"></span>${n}</td>`;}).join("")}</tr>`).join("")}</tbody></table></div>
  </div>`;
});

/* ---------------- HAKKIMIZDA ---------------- */
on(/^\/hakkimizda$/, ()=>{
  setMeta("Hakkımızda","Bysmell perakende deneyimi konsepti.");
  const c = DB.content;
  return `<section class="edit cream"><div class="img">${sceneSVG("story")}</div><div class="txt"><div class="crumbs"><a href="#/">Ana sayfa</a><span>/</span><span>Hakkımızda</span></div><div class="eyebrow">Hakkımızda</div><h1 style="font-size:clamp(44px,5vw,72px)">${esc(c.storyTitle)}</h1><p class="lead">${esc(c.storyText)}</p></div></section>
  <section class="sec"><div class="wrap three">
    <div class="panel-card"><div class="eyebrow gold">Perakende</div><h3 style="margin:10px 0">İlk mağaza: Esenyurt</h3><p class="small muted">Bysmell'in son kullanıcıya yönelik ilk perakende mağazası İstanbul Esenyurt'tadır. Bu dijital deneyim, mağazayla online alışverişi tek bir akışta birleştirmek için tasarlandı.</p></div>
    <div class="panel-card"><div class="eyebrow gold">Büyüme</div><h3 style="margin:10px 0">Ölçeklenebilir ağ</h3><p class="small muted">Firma, 2027 sonuna kadar 10 yeni mağaza açmayı hedeflediğini açıklamıştır. Platform; mağaza ekleme, mağaza bazlı stok ve mağazadan teslim akışlarıyla bu büyümeye hazırdır.</p></div>
    <div class="panel-card"><div class="eyebrow gold">Kurumsal</div><h3 style="margin:10px 0">Kurumsal bilgi</h3><p class="small muted">Üretim, kalite ve şirket geçmişine ilişkin bilgiler bu demoda yer almaz; Bysmell'in onayladığı içeriklerle doldurulacaktır.</p><a class="link" style="margin-top:12px" href="https://bysmell.com.tr/" target="_blank" rel="noopener">Kurumsal site ${ic("ext")}</a></div>
  </div></section>`;
});

/* ---------------- FAVORİLER ---------------- */
on(/^\/favoriler$/, ()=>{
  setMeta("Favorilerim");
  const items = DB.favs.map(P).filter(p=>p&&p.published);
  return `<section class="phead"><div class="wrap"><div class="crumbs"><a href="#/">Ana sayfa</a><span>/</span><span>Favoriler</span></div><h1>Favorilerim</h1><p>${items.length} ürün · Bu tarayıcıda saklanır, sayfa yenilendiğinde korunur.</p></div></section>
  <div class="wrap" style="padding:50px 0 120px">${items.length?`<div class="grid">${items.map(p=>pcard(p)).join("")}</div>`:`<div class="empty">${ic("heart")}<h4>Henüz favori eklemediniz</h4><p class="muted small">Ürün kartlarındaki kalp simgesiyle favorilerinizi oluşturun.</p><a class="btn sm" href="#/parfumler">Parfümleri keşfet</a></div>`}</div>`;
});

/* ---------------- SEPET ---------------- */
on(/^\/sepet$/, ()=>{
  setMeta("Sepetim");
  const items = DB.cart.items;
  if(!items.length) return `<section class="wrap success"><div class="ok">${ic("bag")}</div><h1 style="font-size:48px">Sepetiniz boş</h1><p class="muted">Koleksiyonu keşfedin ya da size uygun kokuyu bulalım.</p><div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:center"><a class="btn" href="#/parfumler">Alışverişe devam et</a><a class="btn ghost" href="#/koku-bulucu">Kokunu Bul</a></div></section>`;
  const mode = UI.cartShip||"address";
  const t = totals(mode);
  const city = DB.cart.shipCity||"İstanbul";
  return `<section class="phead"><div class="wrap"><div class="crumbs"><a href="#/">Ana sayfa</a><span>/</span><span>Sepet</span></div><h1>Sepetim</h1></div></section>
  <div class="wrap co" style="padding-top:30px">
    <div>
      ${t.physical?`<div class="freeship" style="margin-bottom:10px">${t.toFree>0?`Ücretsiz kargoya <b>${fmtTL(t.toFree)}</b> kaldı`:`Ücretsiz kargo kazandınız`}<div class="bar"><i style="width:${Math.min(100,100*(1-t.toFree/FREE_SHIP))}%"></i></div></div>`:""}
      ${items.map(i=>cartLineHTML(i)).join("")}
      <div class="two" style="margin-top:34px;align-items:start">
        <div class="panel-card" style="display:grid;gap:12px"><div class="eyebrow">Hediye seçenekleri</div>
          <label class="chk"><input type="checkbox" data-ch="giftwrap" ${DB.cart.giftWrap?"checked":""}> Hediye paketi (+${fmtTL(GIFT_WRAP)})</label>
          <div class="field"><label for="cnote">Hediye notu</label><textarea id="cnote" data-in="cnote" maxlength="240" placeholder="Paketin içine eklenecek kısa not">${esc(DB.cart.giftNote)}</textarea></div></div>
        <div class="panel-card" style="display:grid;gap:12px"><div class="eyebrow">Kargo hesaplama (simülasyon)</div>
          <div class="choice">${[["address","Adrese teslimat",`${t.toFree>0?fmtTL(SHIP_FEE):"Ücretsiz"} · ${city==="İstanbul"?"1–2":"2–4"} iş günü`],["pickup","Mağazadan teslim alma","Ücretsiz · Esenyurt mağazası"]].map(([k,l,d])=>`<label class="copt ${mode===k?'on':''}"><input type="radio" name="cship" value="${k}" data-ch="cship" ${mode===k?"checked":""}><span class="t"><b>${l}</b><span>${d}</span></span></label>`).join("")}</div>
          ${mode==="address"?`<select class="select" data-ch="ccity" aria-label="Şehir">${["İstanbul","Ankara","İzmir","Bursa","Antalya","Diğer"].map(c=>`<option ${c===city?"selected":""}>${c}</option>`).join("")}</select>`:""}</div>
      </div>
    </div>
    <aside class="osum">
      <h3>Sipariş özeti</h3>
      <form data-form="coupon" style="display:flex;gap:8px"><label class="sr" for="cpn">Kupon kodu</label><input id="cpn" name="code" class="mini-in" style="flex:1;width:auto;height:46px;font-size:14px;padding:0 12px" placeholder="Kupon kodu (örn. BYSMELL10)" value="${esc(DB.cart.coupon)}"><button class="btn sm" style="height:46px" type="submit">Uygula</button></form>
      ${DB.cart.coupon?(t.coupon.ok?`<div class="small" style="color:var(--ok)">${ic("check","")} ${esc(DB.cart.coupon)} uygulandı — ${esc(t.coupon.c.note||"")} <button class="link" data-act="rm-coupon" style="font-size:10px">Kaldır</button></div>`:`<div class="small" style="color:var(--err)">${esc(t.coupon.msg||"Kupon geçersiz")} <button class="link" data-act="rm-coupon" style="font-size:10px">Kaldır</button></div>`):`<div class="tiny muted">Demo kuponlar: BYSMELL10 (%10, min. 1.000 TL), HEDIYE250 (min. 2.500 TL)</div>`}
      <div class="sumrow"><span>Ara toplam</span><span>${fmtTL(t.sub)}</span></div>
      ${t.disc?`<div class="sumrow"><span>İndirim</span><span class="disc">−${fmtTL(t.disc)}</span></div>`:""}
      ${t.wrap?`<div class="sumrow"><span>Hediye paketi</span><span>${fmtTL(t.wrap)}</span></div>`:""}
      <div class="sumrow"><span>Kargo</span><span>${t.ship?fmtTL(t.ship):"Ücretsiz"}</span></div>
      <div class="sumrow total"><span>Genel toplam</span><span>${fmtTL(t.total)}</span></div>
      <a class="btn block" href="#/odeme">Ödeme adımına geç ${ic("arrow")}</a>
      <a class="btn ghost block" href="#/parfumler">Alışverişe devam et</a>
    </aside>
  </div>`;
});
Object.assign(CH, {
  "cship": t=>{ UI.cartShip=t.value; route(); },
  "ccity": t=>{ DB.cart.shipCity=t.value; save(); route(); }
});
IN["cnote"] = t=>{ DB.cart.giftNote=t.value; save(); };
FORMS["coupon"] = f=>{ const code=f.code.value.trim().toUpperCase(); DB.cart.coupon=code; save(); const r=couponCheck(code, totals().prodSub); toast(r.ok?`${code} uygulandı: −${fmtTL(r.amt)}`:(r.msg||"Kupon geçersiz"), r.ok?"tag":"info"); route(); };
ACT["rm-coupon"] = ()=>{ DB.cart.coupon=""; save(); route(); };

/* ---------------- ÖDEME ---------------- */
const CO_STEPS = ["İletişim","Adres","Teslimat","Ödeme","Onay"];
const V_RULES = {
  name: v=>v.trim().split(/\s+/).length>=2 || "Ad ve soyadınızı girin",
  email: v=>/^[^@\s]+@[^@\s]+\.[^@\s]{2,}$/.test(v.trim()) || "Geçerli bir e-posta adresi girin",
  phone: v=>/^0?5\d{9}$/.test(v.replace(/\D/g,"").replace(/^90/,"")) || "05XX XXX XX XX formatında bir numara girin",
  city: v=>!!v || "Şehir seçin", district: v=>v.trim().length>=2 || "İlçe girin",
  address: v=>v.trim().length>=10 || "Açık adresinizi en az 10 karakter olarak girin",
  zip: v=>/^\d{5}$/.test(v.trim()) || "Posta kodu 5 haneli olmalıdır"
};
function coField(k, label, type, opts){
  const d = UI.co.d, e = UI.co.err&&UI.co.err[k];
  return `<div class="field ${opts&&opts.full?'full':''} ${e?'bad':''}"><label for="co-${k}">${label}</label>
    ${type==="select"?`<select id="co-${k}" name="${k}" data-in="co" data-k="${k}"><option value="">Seçin</option>${opts.list.map(o=>`<option ${d[k]===o?"selected":""}>${o}</option>`).join("")}</select>`
     :type==="textarea"?`<textarea id="co-${k}" name="${k}" data-in="co" data-k="${k}" ${opts&&opts.ph?`placeholder="${opts.ph}"`:""}>${esc(d[k]||"")}</textarea>`
     :`<input id="co-${k}" name="${k}" type="${type}" value="${esc(d[k]||"")}" data-in="co" data-k="${k}" ${opts&&opts.ph?`placeholder="${opts.ph}"`:""} ${opts&&opts.im?`inputmode="${opts.im}"`:""} autocomplete="off">`}
    <span class="err" role="alert">${e||""}</span></div>`;
}
function validate(keys){ const err={}; keys.forEach(k=>{ const r=V_RULES[k](UI.co.d[k]||""); if(r!==true) err[k]=r; }); UI.co.err=err; return !Object.keys(err).length; }
function pickupAvailability(sid){
  return DB.cart.items.filter(i=>i.type!=="giftcard").map(i=>{const p=P(i.pid);return {p, i, n:storeStock(p,i.ml,sid)};});
}
on(/^\/odeme$/, ()=>{
  setMeta("Güvenli Ödeme (Demo)");
  if(!DB.cart.items.length) return `<section class="wrap success"><h1 style="font-size:44px">Sepetiniz boş</h1><a class="btn" href="#/parfumler">Alışverişe başla</a></section>`;
  const C = UI.co;
  if(!C.init){ C.init=true; C.step=1; C.err={}; const u=DB.user; C.d = {name:u?u.name:"", email:u?u.email:"", phone:"", city:"İstanbul", district:"", address:"", zip:"", method:UI.cartShip||"address", storeId:(visibleStores()[0]||{}).id, pay:"demo", agree:false};
    if(u){ const ad=(DB.accounts[u.email]||{}).addresses||[]; if(ad[0]) Object.assign(C.d, {city:ad[0].city, district:ad[0].district, address:ad[0].address, zip:ad[0].zip}); } }
  const t = totals(C.d.method), d = C.d, s = C.step;
  const physical = t.physical;
  let body = "";
  if(s===1) body = `<h2 style="font-size:36px;margin-bottom:8px">İletişim bilgileri</h2><p class="small muted" style="margin-bottom:24px">Demo: lütfen gerçek kişisel veri girmeyin. Veriler yalnızca bu tarayıcıda saklanır.</p>
    <div class="fields">${coField("name","Ad soyad","text",{full:true,ph:"Örn. Deniz Demir"})}${coField("email","E-posta","email",{ph:"ornek@demo.test",im:"email"})}${coField("phone","Telefon","tel",{ph:"05XX XXX XX XX",im:"tel"})}</div>`;
  if(s===2) body = `<h2 style="font-size:36px;margin-bottom:8px">${physical?"Teslimat adresi":"Fatura adresi"}</h2><p class="small muted" style="margin-bottom:24px">Mağazadan teslim almayı seçerseniz bu adres fatura adresi olarak kullanılır.</p>
    <div class="fields">${coField("city","Şehir","select",{list:["İstanbul","Ankara","İzmir","Bursa","Antalya","Kocaeli","Diğer"]})}${coField("district","İlçe","text",{ph:"Örn. Esenyurt"})}${coField("address","Açık adres","textarea",{full:true,ph:"Mahalle, cadde, sokak, bina ve daire no"})}${coField("zip","Posta kodu","text",{ph:"34000",im:"numeric"})}</div>`;
  if(s===3){
    const ss = visibleStores();
    const av = d.storeId? pickupAvailability(d.storeId):[];
    const missing = av.filter(x=>x.n<x.i.qty);
    body = `<h2 style="font-size:36px;margin-bottom:24px">Teslimat yöntemi</h2>
    ${physical?`<div class="choice">
      <label class="copt ${d.method==="address"?'on':''}"><input type="radio" name="m" value="address" data-ch="co-m" ${d.method==="address"?"checked":""}><span class="t"><b>Adrese teslimat</b><span>${(t.prodSub-t.disc)>=FREE_SHIP?"Ücretsiz":fmtTL(SHIP_FEE)} · ${d.city==="İstanbul"?"1–2":"2–4"} iş günü · Kargo firması demo</span></span>${ic("truck","")}</label>
      <label class="copt ${d.method==="pickup"?'on':''}"><input type="radio" name="m" value="pickup" data-ch="co-m" ${d.method==="pickup"?"checked":""}><span class="t"><b>Mağazadan teslim alma</b><span>Ücretsiz · Hazır olduğunda SMS ile bilgilendirme (demo)</span></span>${ic("store","")}</label></div>
      ${d.method==="pickup"?`<div style="margin-top:18px;display:grid;gap:12px"><div class="field"><label for="co-store">Mağaza</label><select id="co-store" data-ch="co-store">${ss.map(x=>`<option value="${x.id}" ${x.id===d.storeId?"selected":""}>${esc(x.name)} — ${esc(x.district)}</option>`).join("")}</select></div>
        ${missing.length?`<div class="notice">${ic("info")}<span>${missing.map(x=>esc(x.p.name)+" "+x.i.ml+" ml").join(", ")} bu mağazada yeterli stokta değil; merkez depodan mağazaya transfer edilir (2–3 iş günü, demo).</span></div>`:`<div class="notice" style="background:#ECF2EA;border-color:#C9D4C4;color:var(--ok)">${ic("check")}<span>Tüm ürünler seçili mağazada stokta. Siparişiniz aynı gün hazırlanır (demo).</span></div>`}</div>`:""}`
    : `<div class="notice">${ic("info")}<span>Sepetinizde yalnızca dijital hediye kartı var; teslimat gerekmez.</span></div>`}`;
  }
  if(s===4) body = `<h2 style="font-size:36px;margin-bottom:24px">Ödeme</h2>
    <div class="choice">
      <label class="copt ${d.pay==="demo"?'on':''}"><input type="radio" name="pay" value="demo" data-ch="co-pay" ${d.pay==="demo"?"checked":""}><span class="t"><b>Demo ödeme (simülasyon)</b><span>Gerçek ödeme alınmaz, kart bilgisi istenmez.</span></span>${ic("card","")}</label>
      <label class="copt ${d.pay==="cod"?'on':''}"><input type="radio" name="pay" value="cod" data-ch="co-pay" ${d.pay==="cod"?"checked":""}><span class="t"><b>${d.method==="pickup"?"Mağazada öde":"Kapıda ödeme"} (demo)</b><span>Simüle edilir; gerçek tahsilat yapılmaz.</span></span></label></div>
    <div class="notice" style="margin-top:18px">${ic("info")}<span>Canlı sürümde bu adım bir ödeme kuruluşunun (ör. iyzico, PayTR) güvenli ödeme sayfasına bağlanır. Bu demo kart bilgisi toplamaz.</span></div>
    <label class="chk" style="margin-top:18px"><input type="checkbox" data-ch="co-agree" ${d.agree?"checked":""}> <span><a class="link" style="font-size:11px" href="#/sayfa/mesafeli-satis" target="_blank">Mesafeli satış sözleşmesi</a> ve <a class="link" style="font-size:11px" href="#/sayfa/kvkk" target="_blank">KVKK metni</a>ni okudum (demo).</span></label>
    ${UI.co.err&&UI.co.err.agree?`<p class="small" style="color:var(--err);margin-top:6px">${UI.co.err.agree}</p>`:""}`;
  if(s===5) body = `<h2 style="font-size:36px;margin-bottom:24px">Siparişi onaylayın</h2>
    <div class="two"><div class="panel-card"><div class="eyebrow" style="margin-bottom:10px">İletişim</div><p>${esc(d.name)}<br>${esc(d.email)}<br>${esc(d.phone)}</p><button class="link" style="margin-top:10px" data-act="co-go" data-s="1">Düzenle</button></div>
    <div class="panel-card"><div class="eyebrow" style="margin-bottom:10px">${d.method==="pickup"&&physical?"Mağazadan teslim":"Teslimat adresi"}</div><p>${d.method==="pickup"&&physical?esc((DB.stores.find(x=>x.id===d.storeId)||{}).name||""):`${esc(d.address)}<br>${esc(d.district)} / ${esc(d.city)} ${esc(d.zip)}`}</p><button class="link" style="margin-top:10px" data-act="co-go" data-s="${d.method==="pickup"?3:2}">Düzenle</button></div></div>
    <div class="panel-card" style="margin-top:16px"><div class="eyebrow" style="margin-bottom:10px">Ödeme</div><p>${d.pay==="demo"?"Demo ödeme (simülasyon)":(d.method==="pickup"?"Mağazada öde (demo)":"Kapıda ödeme (demo)")}</p></div>
    ${DB.cart.giftWrap||DB.cart.giftNote?`<div class="panel-card" style="margin-top:16px"><div class="eyebrow" style="margin-bottom:10px">Hediye</div><p>${DB.cart.giftWrap?"Hediye paketi eklendi. ":""}${DB.cart.giftNote?`Not: “${esc(DB.cart.giftNote)}”`:""}</p></div>`:""}`;
  return `<div style="border-bottom:1px solid var(--line)"><div class="wrap" style="display:flex;justify-content:space-between;align-items:center;height:72px">${logo()}<span class="small muted" style="display:flex;gap:8px;align-items:center">${ic("info","")} Demo ödeme — gerçek tahsilat yok</span></div></div>
  <div class="wrap co">
    <div>
      <div class="co-steps" aria-label="Ödeme adımları">${CO_STEPS.map((x,i)=>`<div class="${i+1===s?'on':i+1<s?'done':''}">${i+1}. ${x}</div>`).join("")}</div>
      <form data-form="co" novalidate><div class="fstep">${body}</div>
        <div style="display:flex;justify-content:space-between;gap:12px;margin-top:36px;flex-wrap:wrap">
          ${s>1?`<button type="button" class="btn ghost" data-act="co-back">${ic("arrowL")} Geri</button>`:`<a class="btn ghost" href="#/sepet">${ic("arrowL")} Sepete dön</a>`}
          <button type="submit" class="btn">${s===5?"Siparişi tamamla":"Devam et"} ${ic("arrow")}</button></div></form>
    </div>
    <aside class="osum"><h3>Sipariş özeti</h3>${DB.cart.items.map(i=>cartLineHTML(i,true)).join("")}
      <div class="sumrow"><span>Ara toplam</span><span>${fmtTL(t.sub)}</span></div>
      ${t.disc?`<div class="sumrow"><span>İndirim (${esc(DB.cart.coupon)})</span><span class="disc">−${fmtTL(t.disc)}</span></div>`:""}
      ${t.wrap?`<div class="sumrow"><span>Hediye paketi</span><span>${fmtTL(t.wrap)}</span></div>`:""}
      <div class="sumrow"><span>Kargo</span><span>${!physical?"—":t.ship?fmtTL(t.ship):"Ücretsiz"}</span></div>
      <div class="sumrow total"><span>Toplam</span><span>${fmtTL(t.total)}</span></div>
      <form data-form="coupon" style="display:flex;gap:8px"><label class="sr" for="cpn2">Kupon</label><input id="cpn2" name="code" class="mini-in" style="flex:1;width:auto;height:42px" placeholder="Kupon kodu" value="${esc(DB.cart.coupon)}"><button class="btn sm" type="submit">Uygula</button></form>
      ${DB.cart.coupon&&!t.coupon.ok?`<div class="small" style="color:var(--err)">${esc(t.coupon.msg||"")}</div>`:""}
    </aside>
  </div>`;
});
IN["co"] = t=>{ UI.co.d[t.dataset.k] = t.value; if(UI.co.err&&UI.co.err[t.dataset.k]){ const r=V_RULES[t.dataset.k](t.value); if(r===true){ delete UI.co.err[t.dataset.k]; t.closest(".field").classList.remove("bad"); } } };
Object.assign(CH, {
  "co-m": t=>{ UI.co.d.method=t.value; UI.cartShip=t.value; route(); },
  "co-store": t=>{ UI.co.d.storeId=t.value; route(); },
  "co-pay": t=>{ UI.co.d.pay=t.value; route(); },
  "co-agree": t=>{ UI.co.d.agree=t.checked; if(UI.co.err) delete UI.co.err.agree; }
});
Object.assign(ACT, {
  "co-back": ()=>{ UI.co.step=Math.max(1,UI.co.step-1); route(); },
  "co-go": t=>{ UI.co.step=+t.dataset.s; route(); }
});
FORMS["co"] = ()=>{
  const C = UI.co;
  $$("[data-in='co']").forEach(el=>C.d[el.dataset.k]=el.value);
  if(C.step===1 && !validate(["name","email","phone"])) return route(), focusErr();
  if(C.step===2 && !validate(["city","district","address","zip"])) return route(), focusErr();
  if(C.step===4 && !C.d.agree){ C.err={agree:"Devam etmek için sözleşme onayı gereklidir."}; return route(); }
  if(C.step<5){ C.step++; route(); return; }
  placeOrder();
};
function focusErr(){ setTimeout(()=>{ const e=$(".field.bad input,.field.bad select,.field.bad textarea"); e&&e.focus(); },30); }
function placeOrder(){
  const d = UI.co.d, t = totals(d.method);
  const no = "BYS-" + (DB.seq++);
  const physical = t.physical;
  const items = DB.cart.items.map(i=> i.type==="giftcard" ? {type:"giftcard", name:"Dijital Hediye Kartı", to:i.to, msg:i.msg, qty:1, price:i.amount, ml:"—"} : {pid:i.pid, name:P(i.pid).name, ml:i.ml, qty:i.qty, price:variant(P(i.pid),i.ml).price});
  // stok düşümü: mağazadan teslimde önce mağaza stoğu, değilse merkez depo
  DB.cart.items.filter(i=>i.type!=="giftcard").forEach(i=>{
    const v = variant(P(i.pid), i.ml);
    if(d.method==="pickup" && (v.stock[d.storeId]||0)>=i.qty) v.stock[d.storeId]-=i.qty;
    else v.stock.depo = Math.max(0,(v.stock.depo||0)-i.qty);
  });
  const order = {no, date:new Date().toISOString(), sample:false,
    customer:{name:d.name, email:d.email, phone:d.phone}, userEmail: DB.user?DB.user.email:d.email,
    items, subtotal:t.sub, discount:t.disc, coupon:t.coupon.ok?DB.cart.coupon:"", giftWrap:!!t.wrap, giftNote:DB.cart.giftNote, shipping:t.ship, total:t.total,
    delivery: physical&&d.method==="pickup"?{method:"pickup", storeId:d.storeId, city:d.city, district:d.district, address:d.address, zip:d.zip}:{method:physical?"address":"digital", city:d.city, district:d.district, address:d.address, zip:d.zip},
    payment: d.pay, status:"new", history:[{s:"new", d:new Date().toISOString()}]};
  DB.orders.unshift(order);
  if(DB.user){ const acc = DB.accounts[DB.user.email]; if(acc && !(acc.addresses||[]).some(a=>a.address===d.address) && d.address){ acc.addresses = acc.addresses||[]; acc.addresses.push({title:"Son sipariş adresi", city:d.city, district:d.district, address:d.address, zip:d.zip}); } }
  DB.cart = {items:[], coupon:"", giftWrap:false, giftNote:"", shipCity:DB.cart.shipCity};
  save(); updateBadges(); UI.co = {step:1, d:{}};
  go("#/siparis-tamam/"+no);
}
on(/^\/siparis-tamam\/([\w-]+)$/, (r,m)=>{
  const o = DB.orders.find(x=>x.no===m[1]); if(!o) return notFound();
  setMeta("Siparişiniz alındı");
  const st = o.delivery.method==="pickup" ? DB.stores.find(s=>s.id===o.delivery.storeId) : null;
  return `<section class="wrap success">
    <div class="ok">${ic("check")}</div><div class="eyebrow">Demo sipariş oluşturuldu</div>
    <h1 style="font-size:clamp(40px,5vw,64px)">Teşekkürler, ${esc(o.customer.name.split(" ")[0])}.</h1>
    <div class="num">Sipariş no: ${o.no}</div>
    <p class="muted">${st?`Siparişiniz <b>${esc(st.name)}</b> mağazasında hazırlanacak; hazır olduğunda bilgilendirileceksiniz (demo).`:`Siparişiniz hazırlanıyor. Kargo bilgisi ${esc(o.customer.email)} adresine gönderilecek (demo — e-posta gönderilmez).`}</p>
    <div class="panel-card" style="width:100%;text-align:left;display:grid;gap:10px">${o.items.map(i=>`<div class="sumrow"><span>${esc(i.name)} ${i.ml!=="—"?`· ${i.ml} ml`:""} × ${i.qty}</span><span>${fmtTL(i.price*i.qty)}</span></div>`).join("")}
      ${o.discount?`<div class="sumrow"><span>İndirim (${esc(o.coupon)})</span><span class="disc">−${fmtTL(o.discount)}</span></div>`:""}${o.giftWrap?`<div class="sumrow"><span>Hediye paketi</span><span>${fmtTL(GIFT_WRAP)}</span></div>`:""}<div class="sumrow"><span>Kargo</span><span>${o.shipping?fmtTL(o.shipping):"Ücretsiz"}</span></div><div class="sumrow total"><span>Toplam</span><span>${fmtTL(o.total)}</span></div></div>
    <div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:center"><a class="btn" href="#/siparis-takip?no=${o.no}">Siparişi takip et</a><a class="btn ghost" href="#/admin/siparisler?no=${o.no}">Yönetim panelinde görüntüle</a><a class="btn ghost" href="#/">Alışverişe devam et</a></div>
    <p class="tiny muted">Bu bir test siparişidir; gerçek ödeme alınmamış ve gerçek sipariş oluşturulmamıştır.</p>
  </section>`;
});

/* ---------------- SİPARİŞ TAKİP ---------------- */
const STATUS = {new:"Alındı", prep:"Hazırlanıyor", ship:"Kargoya verildi", done:"Teslim edildi", cancel:"İptal edildi"};
const STATUS_CLS = {new:"s-new", prep:"s-prep", ship:"s-ship", done:"s-done", cancel:"s-cancel"};
on(/^\/siparis-takip$/, r=>{
  setMeta("Sipariş Takibi");
  const no = (r.q.no||"").toUpperCase(); const o = no && DB.orders.find(x=>x.no===no);
  const flow = ["new","prep","ship","done"];
  return `<section class="phead"><div class="wrap"><div class="crumbs"><a href="#/">Ana sayfa</a><span>/</span><span>Sipariş Takibi</span></div><h1>Sipariş takibi</h1><p>Sipariş numaranızla durumunu görüntüleyin (örn. demo siparişiniz: BYS-1001).</p></div></section>
  <div class="wrap" style="padding:50px 0 120px;max-width:760px">
   <form data-form="track" style="display:flex;gap:10px"><label class="sr" for="tno">Sipariş no</label><input id="tno" name="no" class="mini-in" style="flex:1;height:52px;font-size:15px;padding:0 16px" placeholder="BYS-1001" value="${esc(no)}"><button class="btn" type="submit">Sorgula</button></form>
   ${no? o? `<div class="panel-card" style="margin-top:30px;display:grid;gap:18px"><div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:10px"><h3>${o.no}</h3><span class="st ${STATUS_CLS[o.status]}">${STATUS[o.status]}</span></div>
      ${o.status==="cancel"?`<p class="muted">Bu sipariş iptal edilmiştir.</p>`:`<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:6px">${flow.map((f,i)=>`<div style="border-top:3px solid ${i<=flow.indexOf(o.status)?'var(--gold)':'var(--line)'};padding-top:8px;font-size:12px;${i<=flow.indexOf(o.status)?'':'color:var(--muted)'}">${o.delivery.method==="pickup"&&f==="ship"?"Mağazada hazır":STATUS[f]}</div>`).join("")}</div>`}
      <p class="small muted">${fmtDate(o.date,true)} · ${o.items.length} kalem · ${fmtTL(o.total)} · ${o.delivery.method==="pickup"?"Mağazadan teslim":"Adrese teslimat"}</p></div>`
    : `<div class="empty" style="margin-top:30px"><h4>${esc(no)} numaralı sipariş bulunamadı</h4><p class="muted small">Numarayı kontrol edin. Demo siparişler yalnızca bu tarayıcıda saklanır.</p></div>` : ""}
  </div>`;
});
FORMS["track"] = f=>go("#/siparis-takip?no="+encodeURIComponent(f.no.value.trim().toUpperCase()));

/* ---------------- HESAP ---------------- */
const ACC_TABS = [["profil","Profil"],["siparisler","Siparişlerim"],["adresler","Adreslerim"],["favoriler","Favorilerim"],["koku-profilim","Koku profilim"],["oneriler","Önerilen parfümler"]];
on(/^\/hesap(?:\/([\w-]+))?$/, (r,m)=>{
  setMeta("Hesabım");
  const tab = m[1]||"profil";
  if(!DB.user) return `<section class="phead"><div class="wrap"><div class="crumbs"><a href="#/">Ana sayfa</a><span>/</span><span>Hesabım</span></div><h1>Hesabım</h1></div></section>
   <div class="wrap two" style="padding:50px 0 120px;gap:40px;align-items:start">
    <form class="panel-card" data-form="login" style="display:grid;gap:16px"><h3>Demo giriş</h3><p class="small muted">Gerçek hesap açılmaz, parola istenmez. Bilgiler yalnızca bu tarayıcıda saklanır.</p>
      <div class="field"><label for="lg-name">Ad soyad</label><input id="lg-name" name="name" required placeholder="Demo Müşteri"></div>
      <div class="field"><label for="lg-email">E-posta</label><input id="lg-email" name="email" type="email" required placeholder="demo@ornek.test"></div>
      <div style="display:flex;gap:10px;flex-wrap:wrap"><button class="btn" type="submit" name="mode" value="login">Demo giriş yap</button><button class="btn ghost" type="button" data-act="quick-login">Hazır demo hesabı kullan</button></div></form>
    <div class="panel-card" style="display:grid;gap:14px"><h3>Kayıt simülasyonu</h3><p class="small muted">Canlı sürümde e-posta doğrulamalı üyelik, parola sıfırlama ve KVKK onayları yer alır. Bu demoda aynı form “kayıt simülasyonu” olarak çalışır.</p>
      <ul class="small" style="padding-left:18px;display:grid;gap:6px;color:var(--brown)"><li>Sipariş geçmişi ve detayları</li><li>Kayıtlı adresler</li><li>Favoriler</li><li>Koku bulucu sonucunu profile kaydetme</li><li>Kişisel parfüm önerileri</li></ul></div>
   </div>`;
  const u = DB.user, acc = DB.accounts[u.email] || (DB.accounts[u.email]={name:u.name,email:u.email,addresses:[]});
  const orders = DB.orders.filter(o=>!o.sample && (o.userEmail===u.email || o.customer.email===u.email));
  let body = "";
  if(tab==="profil") body = `<h2>Merhaba, ${esc(u.name.split(" ")[0])}.</h2><div class="three" style="margin-top:30px">
     <a class="panel-card" href="#/hesap/siparisler"><div class="eyebrow">Siparişler</div><h3 style="margin-top:8px">${orders.length}</h3></a>
     <a class="panel-card" href="#/hesap/favoriler"><div class="eyebrow">Favoriler</div><h3 style="margin-top:8px">${DB.favs.length}</h3></a>
     <a class="panel-card" href="#/hesap/koku-profilim"><div class="eyebrow">Koku profili</div><h3 style="margin-top:8px">${DB.scentProfile?"Kayıtlı":"—"}</h3></a></div>
     <form class="panel-card fields" data-form="profile" style="margin-top:24px"><div class="field"><label for="pf-n">Ad soyad</label><input id="pf-n" name="name" value="${esc(u.name)}"></div><div class="field"><label>E-posta</label><input value="${esc(u.email)}" disabled></div><div class="field full"><button class="btn sm" type="submit" style="justify-self:start">Kaydet</button></div></form>`;
  if(tab==="siparisler") body = `<h2>Siparişlerim</h2>${orders.length?`<div class="tscroll" style="margin-top:24px"><table class="t"><thead><tr><th>No</th><th>Tarih</th><th>Teslimat</th><th>Durum</th><th>Tutar</th><th></th></tr></thead><tbody>${orders.map(o=>`<tr><td>${o.no}</td><td>${fmtDate(o.date)}</td><td>${o.delivery.method==="pickup"?"Mağazadan":"Adrese"}</td><td><span class="st ${STATUS_CLS[o.status]}">${STATUS[o.status]}</span></td><td>${fmtTL(o.total)}</td><td><button class="link" data-act="order-detail" data-no="${o.no}">Detay</button></td></tr>`).join("")}</tbody></table></div>`:`<div class="empty" style="margin-top:24px"><p>Henüz siparişiniz yok.</p><a class="btn sm" href="#/parfumler">Alışverişe başla</a></div>`}`;
  if(tab==="adresler") body = `<h2>Adreslerim</h2><div class="two" style="margin-top:24px">${(acc.addresses||[]).map((a,i)=>`<div class="panel-card"><div class="eyebrow">${esc(a.title||"Adres")}</div><p style="margin:8px 0">${esc(a.address)}<br>${esc(a.district)} / ${esc(a.city)} ${esc(a.zip)}</p><button class="link" data-act="addr-del" data-i="${i}">Sil</button></div>`).join("")}
    <form class="panel-card" data-form="addr" style="display:grid;gap:10px"><div class="eyebrow">Yeni adres</div><input class="mini-in" style="width:100%;height:42px" name="title" placeholder="Adres başlığı (Ev, İş)" required><input class="mini-in" style="width:100%;height:42px" name="city" placeholder="Şehir" required><input class="mini-in" style="width:100%;height:42px" name="district" placeholder="İlçe" required><input class="mini-in" style="width:100%;height:42px" name="address" placeholder="Açık adres" required minlength="10"><input class="mini-in" style="width:100%;height:42px" name="zip" placeholder="Posta kodu" pattern="\\d{5}" required><button class="btn sm" type="submit">Adres ekle</button></form></div>`;
  if(tab==="favoriler"){ const f=DB.favs.map(P).filter(Boolean); body = `<h2>Favorilerim</h2><div class="grid g3" style="margin-top:24px">${f.map(p=>pcard(p,{notes:false})).join("")||`<p class="muted">Favori ürününüz yok.</p>`}</div>`; }
  if(tab==="koku-profilim"){ const sp=DB.scentProfile; body = `<h2>Koku profilim</h2>${sp?`<div class="panel-card" style="margin-top:24px;display:grid;gap:12px"><div class="small muted">Kaydedildi: ${fmtDate(sp.date,true)}</div>
     <div class="note-chips">${[FQ[0].opts.find(o=>o[0]===sp.a.g)?.[1], FQ[1].opts.find(o=>o[0]===sp.a.fam)?.[1], ...(sp.a.occ||[]).map(o=>OCCASIONS[o]), INTENSITY[sp.a.int], FQ[4].opts.find(o=>o[0]===sp.a.price)?.[1]].filter(Boolean).map(x=>`<span class="tag">${esc(x)}</span>`).join("")}</div></div>
     <div class="grid g3" style="margin-top:24px">${sp.res.map(x=>P(x.id)).filter(Boolean).map(p=>pcard(p,{notes:false})).join("")}</div><a class="btn ghost" style="margin-top:24px" href="#/koku-bulucu?yeni=1">Testi yeniden yap</a>`
     :`<div class="empty" style="margin-top:24px"><p>Henüz kayıtlı bir koku profiliniz yok.</p><a class="btn sm" href="#/koku-bulucu?yeni=1">Kokunu Bul</a></div>`}`; }
  if(tab==="oneriler"){ const sp=DB.scentProfile; const recs = sp? recommend(sp.a).map(x=>x.p) : (()=>{ const fams=DB.favs.map(P).filter(Boolean).map(p=>p.family); return pub().filter(p=>p.type!=="set"&&(!fams.length||fams.includes(p.family))&&!DB.favs.includes(p.id)).slice(0,6); })();
    body = `<h2>Önerilen parfümler</h2><p class="muted small" style="margin-top:8px">${sp?"Kayıtlı koku profilinize göre":"Favorilerinizdeki koku ailelerine göre"} hesaplandı.</p><div class="grid g3" style="margin-top:24px">${recs.map(p=>pcard(p,{notes:false})).join("")}</div>`; }
  return `<section class="phead"><div class="wrap"><div class="crumbs"><a href="#/">Ana sayfa</a><span>/</span><span>Hesabım</span></div><h1>Hesabım</h1><p class="small">Demo hesap · ${esc(u.email)}</p></div></section>
   <div class="wrap acct"><nav aria-label="Hesap menüsü">${ACC_TABS.map(([k,l])=>`<a href="#/hesap/${k}" class="${k===tab?'on':''}">${l}</a>`).join("")}<a href="#" data-act="logout">Çıkış yap</a></nav><div>${body}</div></div>`;
});
FORMS["login"] = f=>{ const name=f.name.value.trim(), email=f.email.value.trim().toLowerCase(); if(name.length<2||!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)){toast("Ad ve geçerli e-posta girin","info");return;} DB.user={name,email}; DB.accounts[email]=DB.accounts[email]||{name,email,addresses:[]}; save(); toast("Demo hesabınıza giriş yapıldı","user"); route(); };
FORMS["profile"] = f=>{ DB.user.name=f.name.value.trim()||DB.user.name; save(); toast("Profil güncellendi"); route(); };
FORMS["addr"] = f=>{ const a={title:f.title.value,city:f.city.value,district:f.district.value,address:f.address.value,zip:f.zip.value}; if(!/^\d{5}$/.test(a.zip)){toast("Posta kodu 5 haneli olmalı","info");return;} DB.accounts[DB.user.email].addresses.push(a); save(); toast("Adres eklendi"); route(); };
Object.assign(ACT, {
  "quick-login": ()=>{ DB.user={name:"Demo Müşteri", email:"demo@ornek.test"}; DB.accounts["demo@ornek.test"]=DB.accounts["demo@ornek.test"]||{name:"Demo Müşteri",email:"demo@ornek.test",addresses:[{title:"Ev (demo)",city:"İstanbul",district:"Esenyurt",address:"Örnek Mah. Demo Cad. No: 1 D: 2",zip:"34510"}]}; save(); toast("Demo hesabına giriş yapıldı","user"); route(); },
  "logout": ()=>{ DB.user=null; save(); toast("Çıkış yapıldı"); go("#/hesap"); },
  "addr-del": t=>{ DB.accounts[DB.user.email].addresses.splice(+t.dataset.i,1); save(); route(); },
  "order-detail": t=>{ const o=DB.orders.find(x=>x.no===t.dataset.no); openModal("Sipariş "+o.no, orderDetailHTML(o,false)); }
});
function orderDetailHTML(o, admin){
  const st = o.delivery.method==="pickup"?DB.stores.find(s=>s.id===o.delivery.storeId):null;
  return `<div style="display:grid;gap:18px"><div style="display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap"><span class="small muted">${fmtDate(o.date,true)}${o.sample?" · Örnek veri":" · Test siparişi"}</span><span class="st ${STATUS_CLS[o.status]}">${STATUS[o.status]}</span></div>
   ${admin?`<div style="display:flex;gap:8px;flex-wrap:wrap">${Object.entries(STATUS).map(([k,l])=>`<button class="chip ${o.status===k?'on':''}" data-act="ord-status" data-no="${o.no}" data-s="${k}">${l}</button>`).join("")}</div>`:""}
   <div class="tscroll"><table class="t"><thead><tr><th>Ürün</th><th>Hacim</th><th>Adet</th><th>Tutar</th></tr></thead><tbody>${o.items.map(i=>`<tr><td>${esc(i.name)}${i.to?` <span class="muted small">(${esc(i.to)})</span>`:""}</td><td>${i.ml}${i.ml!=="—"?" ml":""}</td><td>${i.qty}</td><td>${fmtTL(i.price*i.qty)}</td></tr>`).join("")}</tbody></table></div>
   <div class="two"><div><div class="eyebrow" style="margin-bottom:6px">Müşteri</div><p class="small">${esc(o.customer.name)}<br>${esc(o.customer.email)}<br>${esc(o.customer.phone)}</p></div>
   <div><div class="eyebrow" style="margin-bottom:6px">${st?"Mağazadan teslim":"Teslimat"}</div><p class="small">${st?esc(st.name):o.delivery.method==="digital"?"Dijital":`${esc(o.delivery.address||"")}<br>${esc(o.delivery.district||"")} / ${esc(o.delivery.city||"")}`}</p></div></div>
   ${o.giftWrap||o.giftNote?`<div class="notice">${ic("gift")}<span>${o.giftWrap?"Hediye paketi. ":""}${o.giftNote?`Not: “${esc(o.giftNote)}”`:""}</span></div>`:""}
   <div style="display:grid;gap:6px;max-width:320px;margin-left:auto;width:100%"><div class="sumrow"><span>Ara toplam</span><span>${fmtTL(o.subtotal)}</span></div>${o.discount?`<div class="sumrow"><span>İndirim ${esc(o.coupon)}</span><span class="disc">−${fmtTL(o.discount)}</span></div>`:""}<div class="sumrow"><span>Kargo</span><span>${o.shipping?fmtTL(o.shipping):"Ücretsiz"}</span></div><div class="sumrow total"><span>Toplam</span><span>${fmtTL(o.total)}</span></div></div></div>`;
}

/* ---------------- YASAL / BİLGİ SAYFALARI ---------------- */
const PAGES = {
  "demo-hakkinda":["Demo hakkında",`<p>Bu site, <a class="link" style="font-size:12px" href="https://medya333.com/" target="_blank" rel="noopener">Medya333</a> tarafından Bysmell için hazırlanmış <b>bağımsız bir konsept demodur</b>. Bysmell tarafından onaylanmış resmi bir proje değildir.</p>
   <ul><li>Tüm ürün adları, görseller, notalar, fiyatlar ve stoklar <b>temsilidir</b>; gerçek Bysmell ürünleri değildir.</li><li>Görseller, marka görsellerinin kullanım izni doğrulanmadığı için özgün vektör illüstrasyonlarla üretilmiştir.</li><li>Ödeme simüle edilir; kart bilgisi istenmez, tahsilat yapılmaz, gerçek sipariş oluşmaz.</li><li>Hesaplar demo amaçlıdır; parola alınmaz. Veriler yalnızca tarayıcınızın yerel depolamasında saklanır.</li><li>Yalnızca Esenyurt mağazası gerçek lokasyon olarak gösterilir; tam adres ve saatler Bysmell tarafından teyit edilecektir. Diğer mağazalar yönetim panelinde test verisidir.</li><li>Sayfa arama motorlarına kapalıdır (noindex).</li><li>Koku profili değerleri temsili özelliklerdir, laboratuvar ölçümü değildir.</li></ul>
   <p><button class="btn sm" data-act="reset">Demo verilerini sıfırla</button></p>`],
  "kvkk":["KVKK Aydınlatma Metni (Taslak)",`<p><b>Taslak metin — hukuki onay gerektirir.</b> Canlı sürümde veri sorumlusunun kimliği, işleme amaçları, aktarım, toplama yöntemi ve hukuki sebepler ile ilgili kişinin hakları bu sayfada yer alacaktır.</p><p>Bu demo kişisel veri toplamaz; form alanlarına girilen bilgiler sunucuya gönderilmez, yalnızca tarayıcıda tutulur.</p>`],
  "mesafeli-satis":["Mesafeli Satış Sözleşmesi (Taslak)",`<p><b>Taslak metin — hukuki onay gerektirir.</b> Canlı sürümde 6502 sayılı Kanun ve Mesafeli Sözleşmeler Yönetmeliği kapsamında taraflar, ürün bilgileri, ödeme, teslimat ve cayma hakkı maddeleri yer alacaktır.</p>`],
  "cerez":["Çerez Politikası (Taslak)",`<p>Bu demo yalnızca sepet, favori ve demo panel verileri için tarayıcının yerel depolamasını kullanır; izleme veya reklam çerezi kullanmaz.</p>`],
  "teslimat-iade":["Teslimat ve İade",`<p><b>Demo koşullar.</b> ${fmtTL(FREE_SHIP)} ve üzeri siparişlerde ücretsiz kargo; altında ${fmtTL(SHIP_FEE)}. İstanbul içi 1–2, diğer iller 2–4 iş günü. Mağazadan teslim alma ücretsizdir.</p><p>Hijyen nedeniyle ambalajı açılmış parfümlerde iade koşulları canlı sürümde Bysmell'in politikasına göre belirlenecektir.</p>`],
  "sss":["Sıkça Sorulanlar",`<p><b>Kokunu Bul nasıl çalışır?</b> Cevaplarınız, ürünlerin koku ailesi, nota, temsili profil, kullanım ortamı, yoğunluk ve fiyat verileriyle puanlanır; en yüksek puanlı 3 ürün gerekçeleriyle gösterilir.</p><p><b>Mağazadan teslim alabilir miyim?</b> Evet; ödeme adımında mağaza seçerek ücretsiz teslim alabilirsiniz (demo).</p><p><b>Hediye paketi var mı?</b> Ürün sayfasında, sepette veya hediye sayfasında ekleyebilirsiniz.</p>`],
  "iletisim":["İletişim",`<p>Kurumsal iletişim bilgileri <a class="link" style="font-size:12px" href="https://bysmell.com.tr/" target="_blank" rel="noopener">bysmell.com.tr</a> üzerinde yayımlanmaktadır: info@bysmell.com.tr · +90 501 619 60 80.</p><p>Bu demo üzerinden mesaj gönderilmez.</p>`]
};
on(/^\/sayfa\/([\w-]+)$/, (r,m)=>{
  const pg = PAGES[m[1]]; if(!pg) return notFound(); setMeta(pg[0]);
  return `<section class="phead"><div class="wrap"><div class="crumbs"><a href="#/">Ana sayfa</a><span>/</span><span>${pg[0]}</span></div><h1>${pg[0]}</h1></div></section><div class="wrap prose" style="padding:50px 0 120px;max-width:780px;display:grid;gap:18px;font-size:16px;line-height:1.75">${pg[1]}</div>`;
});

/* finder render after route */
const _ar = afterRender;
afterRender = function(r){ _ar(r); if(r.path==="/koku-bulucu") finderRender(); };
