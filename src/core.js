/* ==========================================================
   ÇEKİRDEK — veri deposu, yardımcılar, yönlendirici, yerleşim
   ========================================================== */
const LS_KEY = "bysmell_demo_store";
const esc = s => String(s==null?"":s).replace(/[&<>"']/g, c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const fmtTL = n => (Math.round(n*100)/100).toLocaleString("tr-TR",{minimumFractionDigits:(n%1?2:0),maximumFractionDigits:2})+" TL";
const norm = s => String(s||"").toLocaleLowerCase("tr").replace(/ı/g,"i").normalize("NFD").replace(/[\u0300-\u036f]/g,"");
const slugify = s => norm(s).replace(/&/g,"ve").replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");
const today = () => new Date().toISOString().slice(0,10);
const clone = o => JSON.parse(JSON.stringify(o));
const $ = (s,r) => (r||document).querySelector(s);
const $$ = (s,r) => [...(r||document).querySelectorAll(s)];
function fmtDate(iso, withTime){ const d=new Date(iso); return d.toLocaleDateString("tr-TR",{day:"2-digit",month:"short",year:"numeric"})+(withTime?" · "+d.toLocaleTimeString("tr-TR",{hour:"2-digit",minute:"2-digit"}):""); }

/* ---------- Store (LocalStorage tabanlı demo veri tabanı) ---------- */
let DB;
function seedOrders(products){
  // Dashboard'u doldurmak için açıkça "örnek" işaretli demo siparişler
  let s = 7; const rnd = ()=> (s = (s*9301+49297)%233280)/233280;
  const out = []; const now = Date.now();
  const sts = ["done","done","done","ship","prep","new","done","cancel"];
  for(let i=0;i<22;i++){
    const nItems = 1 + Math.floor(rnd()*2.2);
    const items = [];
    for(let k=0;k<nItems;k++){
      const p = products[Math.floor(rnd()*17)]; const v = p.variants[Math.floor(rnd()*p.variants.length)];
      items.push({pid:p.id, name:p.name, ml:v.ml, qty:1+(rnd()>.8?1:0), price:v.price});
    }
    const sub = items.reduce((a,b)=>a+b.price*b.qty,0);
    const pickup = rnd()>.62;
    const ship = pickup||sub>=1500?0:79.9;
    const d = new Date(now - Math.floor(rnd()*14)*864e5 - Math.floor(rnd()*10)*36e5);
    out.push({no:"ORN-"+(1040+i), date:d.toISOString(), sample:true,
      customer:{name:"Örnek Müşteri "+(i+1), email:`ornek${i+1}@demo.test`, phone:"05xx xxx xx xx"},
      items, subtotal:sub, discount:0, coupon:"", giftWrap:false, giftNote:"", shipping:ship, total:sub+ship,
      delivery: pickup?{method:"pickup", storeId:"esenyurt"}:{method:"address", city:["İstanbul","Ankara","İzmir","Bursa"][Math.floor(rnd()*4)], district:"—", address:"Örnek adres", zip:"34000"},
      payment:"demo", status: sts[Math.floor(rnd()*sts.length)], history:[]});
  }
  return out.sort((a,b)=>b.date.localeCompare(a.date));
}
function freshDB(){
  const products = clone(SEED_PRODUCTS).map(p=>({...p, slug:slugify(p.name)}));
  return { v:SEED_VERSION, products, stores:clone(SEED_STORES), coupons:clone(SEED_COUPONS), content:clone(SEED_CONTENT),
    orders: seedOrders(products), seq:1001, newsletter:[],
    cart:{items:[], coupon:"", giftWrap:false, giftNote:"", shipCity:"İstanbul"}, favs:[], user:null, accounts:{}, lastStock:{} };
}
function loadDB(){
  try{ const raw = localStorage.getItem(LS_KEY); if(raw){ const d = JSON.parse(raw); if(d && d.v===SEED_VERSION){ DB=d; return; } } }catch(e){}
  DB = freshDB(); save();
}
let _saveT; function save(){ try{ localStorage.setItem(LS_KEY, JSON.stringify(DB)); }catch(e){} }
function resetDemo(){ try{ localStorage.removeItem(LS_KEY);}catch(e){} DB = freshDB(); save(); updateBadges(); toast("Demo verileri sıfırlandı"); route(); }

/* ---------- Ürün yardımcıları ---------- */
const P = id => DB.products.find(p=>p.id===id);
const PS = slug => DB.products.find(p=>p.slug===slug);
const pub = () => DB.products.filter(p=>p.published);
const visibleStores = () => DB.stores.filter(s=>s.active && !s.isTest);
function variant(p, ml){ return p.variants.find(v=>v.ml==ml) || p.variants[0]; }
function minPrice(p){ return Math.min(...p.variants.map(v=>v.price)); }
function volLabel(p, v){ return p.volLabel && p.variants.length===1 ? p.volLabel : (v? v.ml+" ml" : p.variants.map(x=>x.ml).join(" / ")+" ml"); }
function onlineStock(p, ml){ const v = variant(p,ml); return (v.stock && v.stock.depo)||0; }
function storeStock(p, ml, sid){ const v = variant(p,ml); return (v.stock && v.stock[sid])||0; }
function totalOnline(p){ return p.variants.reduce((a,v)=>a+((v.stock&&v.stock.depo)||0),0); }
function anyStoreStock(p, ml){ return visibleStores().some(s=>storeStock(p,ml,s.id)>0); }
function stockState(p, ml){
  const n = ml!=null ? onlineStock(p,ml) : totalOnline(p);
  if(n>=5) return {cls:"", txt:"Online stokta", n, ok:true};
  if(n>0) return {cls:"warn", txt:`Son ${n} ürün`, n, ok:true};
  const st = ml!=null ? anyStoreStock(p,ml) : p.variants.some(v=>anyStoreStock(p,v.ml));
  return {cls:"err", txt: st?"Online tükendi · Mağazada mevcut":"Tükendi", n:0, ok:false, store:st};
}
function famLabel(f){ return (FAMILIES[f]||{}).label||f; }
function allNotes(p){ return [...p.notes.top, ...p.notes.heart, ...p.notes.base]; }

/* ---------- Favoriler ---------- */
const isFav = id => DB.favs.includes(id);
function toggleFav(id){
  const i = DB.favs.indexOf(id);
  if(i>=0){ DB.favs.splice(i,1); toast("Favorilerden çıkarıldı"); }
  else { DB.favs.push(id); toast(`Favorilere eklendi <a href="#/favoriler">Görüntüle</a>`,"heart"); }
  save(); updateBadges();
  $$(`[data-act="fav"][data-id="${id}"]`).forEach(b=>{ b.classList.toggle("on", isFav(id)); b.setAttribute("aria-pressed", isFav(id)); });
}

/* ---------- Sepet ---------- */
function cartCount(){ return DB.cart.items.reduce((a,i)=>a+i.qty,0); }
function addToCart(pid, ml, qty){
  const p = P(pid); if(!p) return;
  const v = variant(p, ml); qty = qty||1;
  const k = pid+"|"+v.ml;
  const ex = DB.cart.items.find(i=>i.k===k);
  const have = ex?ex.qty:0;
  const avail = onlineStock(p, v.ml);
  if(have+qty > avail && avail>=0){
    const pickupOk = visibleStores().some(s=>storeStock(p,v.ml,s.id)>=have+qty);
    if(!pickupOk){ toast(avail>0?`Bu hacimde en fazla ${avail} adet eklenebilir`:"Bu hacim şu an tükendi","info"); return false; }
  }
  if(ex) ex.qty += qty; else DB.cart.items.push({k, pid, ml:v.ml, qty});
  save(); updateBadges(); renderCartDrawer(); openDrawer("cart");
  return true;
}
function addGiftCard(amount, to, msg, design){
  DB.cart.items.push({k:"gc|"+Date.now(), type:"giftcard", amount:+amount, to, msg, design, qty:1});
  save(); updateBadges(); renderCartDrawer(); openDrawer("cart");
}
function setQty(k, q){
  const it = DB.cart.items.find(i=>i.k===k); if(!it) return;
  if(q<=0){ DB.cart.items = DB.cart.items.filter(i=>i.k!==k); }
  else {
    if(it.type!=="giftcard" && it.type!=="kesif"){ const p=P(it.pid); const max=Math.max(onlineStock(p,it.ml), ...visibleStores().map(s=>storeStock(p,it.ml,s.id))); if(q>max){ toast(`Stokta en fazla ${max} adet var`,"info"); q=max; } }
    it.qty = q;
  }
  save(); updateBadges(); renderCartDrawer(); if(curRoute().path==="/sepet") route();
}
function linePrice(it){ if(it.type==="giftcard") return it.amount; if(it.type==="kesif") return it.price; const v=variant(P(it.pid), it.ml).price; return it.type==="atelier" ? v+ATELIER_FEE : v; }
function couponCheck(code, sub){
  if(!code) return {ok:false};
  const c = DB.coupons.find(x=>x.code.toUpperCase()===code.toUpperCase());
  if(!c) return {ok:false, msg:"Kupon bulunamadı"};
  if(!c.active) return {ok:false, msg:"Bu kupon aktif değil"};
  const t = today(); if(c.start && t<c.start) return {ok:false, msg:"Kampanya henüz başlamadı"}; if(c.end && t>c.end) return {ok:false, msg:"Kuponun süresi dolmuş"};
  if(sub < (c.min||0)) return {ok:false, msg:`Bu kupon ${fmtTL(c.min)} ve üzeri siparişlerde geçerli`};
  const amt = c.type==="percent" ? Math.round(sub*c.value)/100 : Math.min(c.value, sub);
  return {ok:true, c, amt};
}
const GIFT_WRAP = 59, FREE_SHIP = 1500, SHIP_FEE = 79.9;
function totals(method){
  const items = DB.cart.items;
  const sub = items.reduce((a,i)=>a+linePrice(i)*i.qty,0);
  const prodSub = items.filter(i=>i.type!=="giftcard").reduce((a,i)=>a+linePrice(i)*i.qty,0);
  const cc = couponCheck(DB.cart.coupon, prodSub);
  const disc = cc.ok?cc.amt:0;
  const wrap = DB.cart.giftWrap && prodSub>0 ? GIFT_WRAP : 0;
  const physical = items.some(i=>i.type!=="giftcard");
  let ship = 0;
  if(physical && method!=="pickup") ship = (prodSub-disc)>=FREE_SHIP?0:SHIP_FEE;
  return {sub, prodSub, disc, coupon:cc, wrap, ship, total: Math.max(0, sub-disc+wrap+ship), physical, toFree: Math.max(0, FREE_SHIP-(prodSub-disc))};
}

/* ---------- UI: toast, modal, drawer ---------- */
function toast(msg, icon){
  const t = document.createElement("div"); t.className="toast"; t.setAttribute("role","status");
  t.innerHTML = ic(icon||"check")+`<span>${msg}</span>`;
  $("#toasts").appendChild(t); setTimeout(()=>{t.style.transition="opacity .4s";t.style.opacity=0;setTimeout(()=>t.remove(),400);},3200);
}
function openModal(title, body, wide){
  const m = $("#modal"); m.classList.toggle("wide", !!wide);
  $("#modal .mh h3").innerHTML = title; $("#modal .mb").innerHTML = body;
  m.classList.add("open"); m.setAttribute("aria-hidden","false"); document.body.style.overflow="hidden";
  setTimeout(()=>{ const f=$("#modal .mb input, #modal .mb select, #modal .mb button"); f&&f.focus(); },60);
}
function closeModal(){ const m=$("#modal"); m.classList.remove("open"); m.setAttribute("aria-hidden","true"); unlock(); }
function openDrawer(name){ const d=$("#drawer-"+name); if(!d) return; d.classList.add("open"); d.setAttribute("aria-hidden","false"); document.body.style.overflow="hidden"; }
function closeDrawers(){ $$(".drawer.open,.mnav.open,.search.open").forEach(d=>{d.classList.remove("open"); d.setAttribute("aria-hidden","true");}); unlock(); }
function unlock(){ if(!$(".drawer.open,.mnav.open,.search.open,.modal.open")) document.body.style.overflow=""; }

/* ---------- Router ---------- */
function curRoute(){
  const h = location.hash.replace(/^#/,"") || "/";
  const [path, qs] = h.split("?");
  const q = {}; (qs||"").split("&").filter(Boolean).forEach(kv=>{const [k,v]=kv.split("="); q[decodeURIComponent(k)]=decodeURIComponent((v||"").replace(/\+/g," "));});
  return {path: path.replace(/\/$/,"")||"/", q, parts: path.split("/").filter(Boolean)};
}
const ROUTES = [];
function on(re, fn){ ROUTES.push([re, fn]); }
function go(h){ if(location.hash===h) route(); else location.hash = h; }
function setMeta(title, desc){
  document.title = title ? `${title} · Bysmell (Konsept Demo)` : "Bysmell — Premium Parfüm Deneyimi (Konsept Demo)";
  const m = $('meta[name="description"]'); if(m) m.setAttribute("content", desc || "Bysmell için hazırlanmış bağımsız konsept e-ticaret demosu. Ürünler ve fiyatlar temsilidir.");
}
function setLD(obj){ let s=$("#ld"); if(!s){ s=document.createElement("script"); s.type="application/ld+json"; s.id="ld"; document.head.appendChild(s);} s.textContent = obj?JSON.stringify(obj):""; }
let lastPath = "", lastHash = "";
const SCROLL = {}, HSTACK = [];
function route(){
  const r = curRoute();
  const h = location.hash || "#/";
  if(lastHash) SCROLL[lastHash] = scrollY;
  const isBack = HSTACK.length>1 && HSTACK[HSTACK.length-2]===h;
  if(isBack) HSTACK.pop(); else if(HSTACK[HSTACK.length-1]!==h) HSTACK.push(h);
  const prevHash = lastHash; lastHash = h;
  closeDrawers(); if($("#modal.open")) closeModal();
  const isAdmin = r.parts[0]==="admin";
  document.body.classList.toggle("is-admin", isAdmin);
  document.body.classList.toggle("no-bnav", isAdmin || r.path==="/koku-bulucu" || r.path==="/odeme");
  document.body.classList.toggle("checkout", r.path==="/odeme");
  document.body.classList.toggle("finder-open", r.path==="/koku-bulucu");
  setLD(null);
  for(const [re, fn] of ROUTES){
    const m = r.path.match(re);
    if(m){ const app=$("#app"); app.innerHTML = fn(r, m) || ""; afterRender(r);
      document.body.classList.toggle("has-atc", !!$(".sticky-atc"));
      if(prevHash!==h){ if(isBack && SCROLL[h]!=null){ const y=SCROLL[h]; requestAnimationFrame(()=>scrollTo(0,y)); } else if(lastPath!==r.path || r.parts[0]==="urun") scrollTo(0,0); }
      lastPath=r.path; return; }
  }
  $("#app").innerHTML = notFound(); afterRender(r);
}
function afterRender(r){
  try{ XP.init(); }catch(e){ console.warn("Deneyim katmanı başlatılamadı", e); }
  if($("#kbox")) kboxSync(true);
  if($("#at-stage")) atLayout();
  cmpSync();
  $$(".hdr-nav a").forEach(a=>a.classList.toggle("on", r.path.startsWith(a.getAttribute("href").slice(1)) && a.getAttribute("href")!=="#/"));
  $$(".bnav [data-nav]").forEach(a=>a.classList.toggle("on", a.dataset.nav===(r.path==="/"?"home":r.parts[0])));
  observeReveal();
  (window.AFTER||[]).splice(0).forEach(fn=>fn());
}
function later(fn){ (window.AFTER=window.AFTER||[]).push(fn); }
function notFound(){ setMeta("Sayfa bulunamadı"); return `<section class="wrap success"><div class="eyebrow">404</div><h1 style="font-size:56px">Bu sayfa bulunamadı.</h1><p class="muted">Aradığınız sayfa taşınmış ya da hiç var olmamış olabilir.</p><a class="btn" href="#/">Ana sayfaya dön</a></section>`; }

let io;
function observeReveal(){
  if(!("IntersectionObserver" in window)){ $$(".reveal").forEach(e=>e.classList.add("in")); return; }
  io = io || new IntersectionObserver(es=>es.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add("in"); io.unobserve(e.target);} }),{rootMargin:"0px 0px -8% 0px"});
  $$(".reveal:not(.in)").forEach(e=>io.observe(e));
}

/* ---------- Chrome (header/footer/overlays) ---------- */
const NAV = [["#/parfumler","Parfümler"],["#/scent-lab","Scent Lab"],["#/kesif-seti","Keşif Seti"],["#/hediye-atolyesi","Hediye Atölyesi"],["#/koku-rehberi","Koku Rehberi"],["#/magazalar","Mağaza"]];
function logo(light){ return `<a href="#/" class="logo ${light?'light':''}" aria-label="Bysmell ana sayfa">bySmell<sup>®</sup></a>`; }
function renderChrome(){
  $("#chrome-top").innerHTML = `
  <div class="demo-bar" id="demobar"><b>Bağımsız konsept demo</b> — Bysmell tarafından onaylanmış resmi bir site değildir. Ürünler, fiyatlar ve görseller temsilidir. <a href="#/sayfa/demo-hakkinda">Ayrıntılar</a>
    <button class="x" data-act="hide-demobar" aria-label="Bilgilendirmeyi gizle">${ic("x")}</button></div>
  <header class="hdr" id="hdr">
    <div class="wrap hdr-row">
      <div class="hdr-left">
        <button class="icon-btn only-m" data-act="mnav" aria-label="Menüyü aç">${ic("menu")}</button>
        ${logo()}
      </div>
      <nav class="hdr-nav hide-m" aria-label="Ana menü">${NAV.map(([h,t])=>`<a href="${h}">${t}</a>`).join("")}</nav>
      <div class="hdr-right">
        <button class="icon-btn" data-act="search" aria-label="Arama">${ic("search")}</button>
        <a class="icon-btn hide-m" href="#/hesap" aria-label="Hesabım">${ic("user")}</a>
        <a class="icon-btn hide-m" href="#/favoriler" aria-label="Favoriler">${ic("heart")}<span class="badge" data-badge="fav"></span></a>
        <button class="icon-btn" data-act="cart" aria-label="Sepet">${ic("bag")}<span class="badge" data-badge="cart"></span></button>
      </div>
    </div>
  </header>`;
  $("#chrome-bottom").innerHTML = `
  <footer class="ft">
   <div class="wrap">
    <div class="ft-top">
      <div>${logo(true)}<p style="margin-top:18px;max-width:340px">Karakterinizi tamamlayan kokular için tasarlanmış dijital deneyim konsepti.</p>
        <form class="nl" data-form="newsletter"><label class="sr" for="nl-e">E-posta</label><input id="nl-e" type="email" name="email" placeholder="E-posta adresiniz" required><button type="submit">Abone ol</button></form>
        <p class="tiny" style="margin-top:8px;color:#8a8076">Demo: e-posta gönderilmez, yalnızca bu tarayıcıda saklanır.</p>
        <div class="socials">${["ig","wa","mail"].map(s=>`<button data-act="social" data-k="${s}" aria-label="${{ig:"Instagram",wa:"WhatsApp",mail:"E-posta"}[s]}">${ic(s)}</button>`).join("")}</div>
      </div>
      <div><h5>Alışveriş</h5><ul><li><a href="#/kategori/kadin">Kadın</a></li><li><a href="#/kategori/erkek">Erkek</a></li><li><a href="#/kategori/unisex">Unisex</a></li><li><a href="#/koleksiyonlar">Koleksiyonlar</a></li><li><a href="#/hediye">Hediye</a></li><li><a href="#/scent-lab">Scent Lab</a></li><li><a href="#/kesif-seti">Keşif Seti</a></li><li><a href="#/hediye-atolyesi">Hediye Atölyesi</a></li><li><a href="#/koku-bulucu">Kokunu Bul</a></li></ul></div>
      <div><h5>Yardım</h5><ul><li><a href="#/siparis-takip">Sipariş takibi</a></li><li><a href="#/sayfa/teslimat-iade">Teslimat ve iade</a></li><li><a href="#/sayfa/sss">Sıkça sorulanlar</a></li><li><a href="#/sayfa/iletisim">İletişim</a></li></ul></div>
      <div><h5>Kurumsal</h5><ul><li><a href="#/hakkimizda">Hakkımızda</a></li><li><a href="#/magazalar">Mağaza</a></li><li><a href="https://bysmell.com.tr/" target="_blank" rel="noopener">Kurumsal site ${ic("ext")}</a></li><li><a href="#/admin">Yönetim paneli (demo)</a></li></ul></div>
      <div><h5>Yasal</h5><ul><li><a href="#/sayfa/kvkk">KVKK</a></li><li><a href="#/sayfa/mesafeli-satis">Mesafeli satış</a></li><li><a href="#/sayfa/cerez">Çerez politikası</a></li><li><a href="#/sayfa/demo-hakkinda">Demo hakkında</a></li></ul></div>
    </div>
    <div class="ft-bot"><span>Bağımsız konsept demo · Ürün, fiyat, stok ve görseller temsilidir; görseller yapay zekâ ile üretilmiştir.</span>
      <span><a href="https://medya333.com/" target="_blank" rel="noopener">Medya333</a> tarafından hazırlanan bağımsız konsept demo. · <button data-act="reset">Demo verilerini sıfırla</button></span></div>
   </div>
  </footer>
  <div class="mnav" id="mnav" aria-hidden="true"><div class="bg" data-act="close"></div><div class="panel" role="dialog" aria-label="Menü">
    <div class="head">${logo()}<button class="icon-btn" data-act="close" aria-label="Kapat">${ic("x")}</button></div>
    <nav>${NAV.map(([h,t])=>`<a href="${h}">${t}${ic("chevR")}</a>`).join("")}<a href="#/koku-bulucu">Kokunu Bul${ic("chevR")}</a></nav>
    <div class="sub"><a href="#/hesap">Hesabım</a><a href="#/favoriler">Favoriler</a><a href="#/siparis-takip">Sipariş takibi</a><a href="#/admin">Yönetim paneli (demo)</a></div>
  </div></div>
  <div class="drawer" id="drawer-cart" aria-hidden="true"><div class="bg" data-act="close"></div><div class="panel" role="dialog" aria-label="Sepet"></div></div>
  <div class="drawer" id="drawer-filters" aria-hidden="true"><div class="bg" data-act="close"></div><div class="panel" role="dialog" aria-label="Filtreler"></div></div>
  <div class="search" id="search" aria-hidden="true"><div class="bg" data-act="close"></div><div class="panel" role="dialog" aria-label="Arama"></div></div>
  <div class="modal" id="modal" aria-hidden="true"><div class="bg" data-act="close-modal"></div><div class="box" role="dialog" aria-modal="true"><div class="mh"><h3></h3><button class="icon-btn" data-act="close-modal" aria-label="Kapat">${ic("x")}</button></div><div class="mb"></div></div></div>`;
  updateBadges();
}
function updateBadges(){
  const c = cartCount(), f = DB.favs.length;
  $$('[data-badge="cart"]').forEach(b=>{b.textContent=c; b.style.display=c?"grid":"none";});
  $$('[data-badge="fav"]').forEach(b=>{b.textContent=f; b.style.display=f?"grid":"none";});
}

/* ---------- Cart drawer ---------- */
function cartLineHTML(it, compact){
  if(it.type==="giftcard"){
    return `<div class="line"><div class="th gc">${ic("card")}</div>
      <div><h4>Dijital Hediye Kartı</h4><div class="meta">Alıcı: ${esc(it.to||"—")}<br>Demo — gerçek kart oluşturulmaz</div>
      ${compact?``:`<div style="margin-top:10px"><button class="rm" data-act="qty" data-k="${it.k}" data-q="0">Kaldır</button></div>`}</div>
      <div style="text-align:right">${fmtTL(it.amount)}</div></div>`;
  }
  if(it.type==="kesif"){
    const ps = it.pids.map(P).filter(Boolean);
    return `<div class="line"><a class="th ks-th" href="#/kesif-seti">${imgTag("kutu-espresso","Keşif kutusu — temsili",{sizes:"90px"})}</a>
      <div><div class="tiny muted">Keşif Seti · ${ps.length} × 2 ml</div><h4><a href="#/kesif-seti">Kişisel Keşif Seti</a></h4><div class="meta">${ps.map(p=>esc(p.name)).join(", ")}<br>Temsili set — gerçek numune üretimi yok</div>
      ${compact?`<div class="meta">Adet: ${it.qty}</div>`:`<div style="margin-top:10px"><button class="rm" data-act="qty" data-k="${it.k}" data-q="0">Kaldır</button></div>`}</div>
      <div style="text-align:right;white-space:nowrap">${fmtTL(it.price*it.qty)}</div></div>`;
  }
  const p = P(it.pid); if(!p) return "";
  const v = variant(p, it.ml);
  if(it.type==="atelier"){
    return `<div class="line"><a class="th" href="#/hediye-atolyesi">${productPhoto(p)}</a>
      <div><div class="tiny muted">Hediye Atölyesi · ${esc((BOXES[it.box]||{}).label||"")} kutu</div><h4><a href="#/urun/${p.slug}">${esc(p.name)}</a></h4><div class="meta">${esc(volLabel(p,v))}${it.name?` · İsim: “${esc(it.name)}”`:""}${it.note?`<br>Not: “${esc(it.note.slice(0,60))}${it.note.length>60?"…":""}”`:""}<br>İsim baskısı ve kutu temsili</div>
      ${compact?`<div class="meta">Adet: ${it.qty}</div>`:`<div style="margin-top:10px"><button class="rm" data-act="qty" data-k="${it.k}" data-q="0">Kaldır</button></div>`}</div>
      <div style="text-align:right;white-space:nowrap">${fmtTL((v.price+ATELIER_FEE)*it.qty)}</div></div>`;
  }
  return `<div class="line"><a class="th" href="#/urun/${p.slug}">${productPhoto(p)}</a>
    <div><div class="tiny muted">${famLabel(p.family)} · ${p.conc}</div><h4><a href="#/urun/${p.slug}">${esc(p.name)}</a></h4><div class="meta">${esc(volLabel(p,v))} · Birim ${fmtTL(v.price)}</div>
    ${compact?`<div class="meta">Adet: ${it.qty}</div>`:`<div style="display:flex;gap:14px;align-items:center;margin-top:10px;flex-wrap:wrap"><div class="qty"><button data-act="qty" data-k="${it.k}" data-q="${it.qty-1}" aria-label="Azalt">${ic("minus")}</button><span aria-live="polite">${it.qty}</span><button data-act="qty" data-k="${it.k}" data-q="${it.qty+1}" aria-label="Artır">${ic("plus")}</button></div><button class="rm" data-act="qty" data-k="${it.k}" data-q="0">Kaldır</button></div>`}</div>
    <div style="text-align:right;white-space:nowrap">${fmtTL(v.price*it.qty)}</div></div>`;
}
function renderCartDrawer(){
  const panel = $("#drawer-cart .panel"); if(!panel) return;
  const t = totals();
  const items = DB.cart.items;
  panel.innerHTML = `<div class="dh"><h3>Sepetiniz <span class="muted" style="font-size:18px">(${cartCount()})</span></h3><button class="icon-btn" data-act="close" aria-label="Kapat">${ic("x")}</button></div>
   <div class="db">${items.length? `
     ${t.physical?`<div style="padding:16px 0 4px" class="freeship">${t.toFree>0?`Ücretsiz kargoya <b>${fmtTL(t.toFree)}</b> kaldı`:`Ücretsiz kargo kazandınız`}<div class="bar"><i style="width:${Math.min(100,100*(1-t.toFree/FREE_SHIP))}%"></i></div></div>`:""}
     ${items.map(i=>cartLineHTML(i)).join("")}
     <label class="chk" style="margin:18px 0 8px"><input type="checkbox" data-ch="giftwrap" ${DB.cart.giftWrap?"checked":""}> Hediye paketi ekle (+${fmtTL(GIFT_WRAP)})</label>`
   : `<div class="empty" style="margin-top:30px;border:0">${ic("bag")}<h4>Sepetiniz henüz boş</h4><p class="muted small">Koleksiyonu keşfedin ya da size uygun kokuyu bulalım.</p><a href="#/parfumler" class="btn sm">Parfümleri keşfet</a><a href="#/koku-bulucu" class="link">Kokunu Bul</a></div>`}</div>
   ${items.length?`<div class="df"><div class="sumrow"><span>Ara toplam</span><span>${fmtTL(t.sub)}</span></div>
     ${t.disc?`<div class="sumrow"><span>İndirim (${esc(DB.cart.coupon)})</span><span class="disc">−${fmtTL(t.disc)}</span></div>`:""}
     ${t.wrap?`<div class="sumrow"><span>Hediye paketi</span><span>${fmtTL(t.wrap)}</span></div>`:""}
     <p class="tiny muted">Kargo ve kupon ödeme adımında hesaplanır.</p>
     <a class="btn block" href="#/odeme">Ödeme adımına geç</a><a class="btn ghost block" href="#/sepet">Sepeti görüntüle</a></div>`:""}`;
}

/* ---------- Search ---------- */
const POPULAR = ["Vanilya","Oud","Yasemin","Sandal Ağacı","Ferah","Hediye seti","Amber","Bergamot"];
function searchProducts(q){
  const n = norm(q).trim(); if(!n) return [];
  const terms = n.split(/\s+/).filter(Boolean);
  const res = [];
  pub().forEach(p=>{
    let score = 0; const why = [];
    const fields = [[p.name,10,"Ürün adı"],[famLabel(p.family),6,"Koku ailesi"],[GENDERS[p.gender],4,"Kategori"],[p.type==="set"?"hediye seti set":"",5,"Kategori"],[p.desc+" "+p.short,2,"Açıklama"],[CONC[p.conc]+" "+p.conc,3,"Yoğunluk"]];
    let all = true;
    terms.forEach(t=>{
      let hit = false;
      allNotes(p).forEach(nt=>{ if(norm(nt).includes(t)){ score+=8; hit=true; const tier = p.notes.top.includes(nt)?"üst":p.notes.heart.includes(nt)?"orta":"alt"; if(!why.some(w=>w.startsWith(nt))) why.push(`${nt} (${tier} nota)`);} });
      fields.forEach(([f,w,lab])=>{ if(norm(f).includes(t)){ score+=w; hit=true; if(lab!=="Açıklama"&&!why.includes(lab)) why.push(lab);} });
      if(!hit) all=false;
    });
    if(score>0 && all) res.push({p, score, why});
  });
  return res.sort((a,b)=>b.score-a.score);
}
function hl(text, q){ const t = norm(q).trim(); if(!t) return esc(text); const n = norm(text); const i = n.indexOf(t); if(i<0) return esc(text); return esc(text.slice(0,i))+"<mark>"+esc(text.slice(i,i+t.length))+"</mark>"+esc(text.slice(i+t.length)); }
function renderSearch(q){
  const panel = $("#search .panel");
  if(!panel.querySelector("input.q")){
    panel.innerHTML = `<div class="wrap"><div class="bar-in">${ic("search")}<label class="sr" for="sq">Ürün, nota veya koku ailesi ara</label><input id="sq" class="q" placeholder="Nota, koku ailesi ya da ürün adı…" autocomplete="off" data-in="search"><button class="icon-btn" data-act="close" aria-label="Aramayı kapat">${ic("x")}</button></div><div class="cols" id="scols"></div></div>`;
  }
  const res = searchProducts(q||"");
  const cols = $("#scols");
  cols.innerHTML = `<div><div class="eyebrow" style="margin-bottom:14px">Popüler aramalar</div><div class="sug">${POPULAR.map(s=>`<button data-act="search-term" data-q="${s}">${ic("search")}${s}</button>`).join("")}</div>
     <div class="eyebrow" style="margin:28px 0 14px">Koku aileleri</div><div class="sug">${Object.entries(FAMILIES).map(([k,f])=>`<a href="#/koku-ailesi/${k}" style="display:flex;gap:10px;align-items:center">${f.label}</a>`).join("")}</div></div>
    <div>${!q?`<div class="eyebrow" style="margin-bottom:16px">Öne çıkanlar</div><div class="sres">${pub().filter(p=>p.isNew||p.id==="p03").slice(0,4).map(p=>sresItem(p,[],"")).join("")}</div>`
      : res.length? `<div class="eyebrow" style="margin-bottom:16px">"${esc(q)}" için ${res.length} sonuç <a class="link" style="margin-left:16px" href="#/parfumler?q=${encodeURIComponent(q)}">Tümünü listele</a></div><div class="sres">${res.slice(0,8).map(r=>sresItem(r.p,r.why,q)).join("")}</div>`
      : `<div class="empty"><h4>"${esc(q)}" için sonuç bulunamadı</h4><p class="muted small">Bir nota (ör. vanilya, bergamot), koku ailesi (odunsu, ferah) ya da ürün adı deneyin.</p><div class="note-chips" style="justify-content:center">${POPULAR.slice(0,5).map(s=>`<button class="chip" data-act="search-term" data-q="${s}">${s}</button>`).join("")}</div><a class="btn sm" href="#/koku-bulucu">Kokunu Bul testini dene</a></div>`}</div>`;
}
function sresItem(p, why, q){ return `<a href="#/urun/${p.slug}"><div class="th">${productPhoto(p)}</div><div class="tiny muted">${famLabel(p.family)}</div><h4>${hl(p.name,q)}</h4>${why.length?`<div class="why">Eşleşme: ${why.slice(0,2).map(w=>hl(w,q)).join(", ")}</div>`:`<div class="small muted">${fmtTL(minPrice(p))}'den itibaren</div>`}</a>`; }
function openSearch(q){ const s=$("#search"); renderSearch(q||""); s.classList.add("open"); s.setAttribute("aria-hidden","false"); document.body.style.overflow="hidden"; const i=$("#sq"); if(q!=null) i.value=q; setTimeout(()=>i.focus(),80); }

/* ---------- Product card ---------- */
function pcard(p, opt){
  opt = opt||{};
  const st = stockState(p);
  const v0 = p.variants.find(v=>onlineStock(p,v.ml)>0) || p.variants[0];
  return `<article class="pcard ${!st.ok&&!st.store?'oos':''}"><div class="mw">
   <a class="media" href="#/urun/${p.slug}" aria-label="${esc(p.name)} ürün detayı">${productPhoto(p)}</a>
   ${!st.ok?`<div class="flags"><span class="tag">${st.store?"Mağazada mevcut":"Tükendi"}</span></div>`:""}
   <button class="icon-btn fav" data-act="fav" data-id="${p.id}" aria-pressed="${isFav(p.id)}" aria-label="${esc(p.name)} favorilere ekle">${ic("heart")}</button>
   ${st.ok?`<div class="quick"><button class="btn sm" data-act="add" data-id="${p.id}" data-ml="${v0.ml}">Sepete ekle · ${v0.ml} ml</button></div><button class="qplus" data-act="add" data-id="${p.id}" data-ml="${v0.ml}" aria-label="${esc(p.name)} ${v0.ml} ml sepete ekle">${ic("plus")}</button>`:""}
   ${cmpBtn(p,"oncard")}
   </div>
   <div class="info"><div class="row1"><h3><a href="#/urun/${p.slug}">${esc(p.name)}</a></h3><span class="price">${p.variants.length>1?`${fmtTL(minPrice(p))}’den`:fmtTL(minPrice(p))}</span></div>
     <span class="fam">${famLabel(p.family)} · ${esc(volLabel(p))}</span></div>
  </article>`;
}

/* ---------- Global actions (event delegation) ---------- */
const ACT = {
  "close": ()=>closeDrawers(),
  "close-go": ()=>closeDrawers(),
  "close-modal": ()=>closeModal(),
  "mnav": ()=>{ const m=$("#mnav"); m.classList.add("open"); m.setAttribute("aria-hidden","false"); document.body.style.overflow="hidden"; },
  "cart": ()=>{ renderCartDrawer(); openDrawer("cart"); },
  "search": ()=>openSearch(""),
  "search-term": t=>{ if(!$("#search.open")) openSearch(t.dataset.q); else { $("#sq").value=t.dataset.q; renderSearch(t.dataset.q);} },
  "fav": t=>toggleFav(t.dataset.id),
  "add": t=>addToCart(t.dataset.id, +t.dataset.ml, 1),
  "qty": t=>setQty(t.dataset.k, +t.dataset.q),
  "hide-demobar": ()=>{ $("#demobar").style.display="none"; },
  "reset": ()=>{ if(confirm("Tüm demo verileri (sepet, siparişler, panel değişiklikleri) sıfırlansın mı?")) resetDemo(); },
  "social": t=>toast(`Demo: ${ {ig:"Instagram",wa:"WhatsApp",mail:"E-posta"}[t.dataset.k] } bağlantısı Bysmell'in resmi hesaplarıyla eşleştirilecek`,"info"),
  "goto": t=>go(t.dataset.h)
};
const CH = { "giftwrap": t=>{ DB.cart.giftWrap = t.checked; save(); renderCartDrawer(); if(curRoute().path==="/sepet") route(); } };
const IN = { "search": t=>renderSearch(t.value) };
const FORMS = {
  newsletter: f=>{ const e=f.email.value.trim(); if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(e)){toast("Geçerli bir e-posta girin","info");return;} DB.newsletter.push({e, d:new Date().toISOString()}); save(); f.reset(); toast("Teşekkürler! (Demo — e-posta gönderilmedi)"); }
};
function bindGlobal(){
  document.addEventListener("click", e=>{
    const t = e.target.closest("[data-act]");
    if(t){ const fn = ACT[t.dataset.act]; if(fn){ if(t.tagName!=="INPUT") e.preventDefault(); fn(t,e); return; } }
    const a = e.target.closest('a[href^="#"]');
    if(a && (a.closest(".drawer")||a.closest(".search")||a.closest(".mnav"))){ closeDrawers(); }
  });
  document.addEventListener("change", e=>{ const t=e.target.closest("[data-ch]"); if(t&&CH[t.dataset.ch]) CH[t.dataset.ch](t,e); });
  document.addEventListener("input", e=>{ const t=e.target.closest("[data-in]"); if(t&&IN[t.dataset.in]) IN[t.dataset.in](t,e); });
  document.addEventListener("submit", e=>{ const f=e.target.closest("[data-form]"); if(f&&FORMS[f.dataset.form]){ e.preventDefault(); FORMS[f.dataset.form](f,e);} });
  document.addEventListener("keydown", e=>{
    if(e.key==="Escape"){ if($("#modal.open")) closeModal(); else closeDrawers(); }
    if(e.key==="/" && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName) && !document.body.classList.contains("is-admin")){ e.preventDefault(); openSearch(""); }
    if(e.key==="Enter" && e.target.id==="sq" && e.target.value.trim()){ go("#/parfumler?q="+encodeURIComponent(e.target.value.trim())); }
  });
  window.addEventListener("hashchange", route);
  window.addEventListener("scroll", ()=>{ const h=$("#hdr"); h&&h.classList.toggle("scrolled", scrollY>10); }, {passive:true});
  // Diğer sekmelerle senkron: yalnızca aynı sürümdeki ve gerçekten farklı veriye tepki ver.
  // (Eski sürümde açık kalmış bir sekme farklı sürümle yazarsa yok sayılır; böylece sekmeler
  //  arası sonsuz "sıfırla-kaydet" döngüsü ve sürekli yeniden çizim oluşmaz.)
  window.addEventListener("resize", ()=>{ if(typeof atLayout==="function") atLayout(); });
window.addEventListener("storage", e=>{
    if(e.key!==LS_KEY || !e.newValue) return;
    let d; try{ d = JSON.parse(e.newValue); }catch(err){ return; }
    if(!d || d.v!==SEED_VERSION) return;
    if(e.newValue === JSON.stringify(DB)) return;
    DB = d; updateBadges();
    clearTimeout(window.__syncT); window.__syncT = setTimeout(()=>{ if(!document.querySelector(".xhero.spraying")) route(); }, 120);
  });
}
