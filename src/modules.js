/* ==========================================================
   MODÜLLER — Scent Lab · Keşif Seti · Hediye Atölyesi
   Tamamı temsili demo: gerçek üretim, stok, gravür veya teslimat iddiası yoktur.
   ========================================================== */
const KESIF_PRICE = 449, KESIF_SIZE = 5, ATELIER_FEE = 149;
const lc = s=>String(s).toLocaleLowerCase("tr");
const sellable = ()=>pub().filter(p=>p.type!=="set");

/* ---------- Sepet yardımcıları (yeni satır türleri) ---------- */
function addKesif(pids){
  DB.cart.items.push({k:"ks|"+Date.now(), type:"kesif", pids:pids.slice(0,KESIF_SIZE), price:KESIF_PRICE, qty:1});
  save(); updateBadges(); renderCartDrawer(); openDrawer("cart");
}
function addAtelier(o){
  const p=P(o.pid); if(!p) return;
  const v=variant(p,o.ml);
  if(onlineStock(p,v.ml)<1 && !visibleStores().some(s=>storeStock(p,v.ml,s.id)>0)){ toast("Bu hacim şu an tükendi","info"); return; }
  DB.cart.items.push({k:"at|"+Date.now(), type:"atelier", pid:p.id, ml:v.ml, name:o.name||"", box:o.box, note:o.note||"", qty:1});
  save(); updateBadges(); renderCartDrawer(); openDrawer("cart");
}
const BOXES = {espresso:{label:"Espresso", img:"kutu-espresso"}, fildisi:{label:"Fildişi", img:"kutu-fildisi"}, tas:{label:"Taş", img:"kutu-tas"}};

/* =================== SCENT LAB =================== */
const LAB_GROUPS = [
  ["ferah","Ferah",["Bergamot","Limon","Greyfurt","Mandalina","Deniz Notaları","Yeşil Çay"]],
  ["ciceksi","Çiçeksi",["Yasemin","Gül","Süsen","Şakayık","Portakal Çiçeği","Lavanta"]],
  ["oryantal","Sıcak & tatlı",["Amber","Vanilya","Tonka Fasulyesi","Bal","Karamel","Misk"]],
  ["odunsu","Odunsu",["Sandal Ağacı","Sedir","Vetiver","Oud","Paçuli"]],
  ["baharatli","Baharatlı",["Kakule","Safran","Tarçın","Pembe Biber","Zencefil"]],
  ["meyvemsi","Meyvemsi",["Şeftali","Armut","Ahududu","İncir","Siyah Frenk Üzümü"]]
];
const LAB_FAM = {}; LAB_GROUPS.forEach(([f,,ns])=>ns.forEach(n=>LAB_FAM[n]=f));
const LAB_NAMES = {ferah:"Aydınlık", ciceksi:"Zarif", oryantal:"Sıcak", odunsu:"Derin", baharatli:"Canlı", meyvemsi:"Neşeli"};
function labState(){
  if(!UI.lab){ const s=DB.lab; UI.lab = s ? {notes:[...s.notes], moment:s.moment, intensity:s.intensity} : {notes:[], moment:"her", intensity:"denge"}; }
  return UI.lab;
}
function labProfile(L){
  const cnt={}; L.notes.forEach(n=>{ const f=LAB_FAM[n]; if(f) cnt[f]=(cnt[f]||0)+1; });
  const tot=L.notes.length||1;
  const fams=Object.entries(cnt).sort((a,b)=>b[1]-a[1]).map(([f,c])=>({f, pct:Math.round(100*c/tot)}));
  const title = fams.length ? (LAB_NAMES[fams[0].f]+" "+famLabel(fams[0].f)+(fams[1]?" · "+famLabel(fams[1].f)+" iz":"")) : "";
  return {fams, title};
}
function labRecommend(L){
  if(L.notes.length<2) return [];
  const prof=labProfile(L), share={}; prof.fams.forEach(x=>share[x.f]=x.pct/100);
  const liked=L.notes.map(lc);
  const out = sellable().map(p=>{
    let s=0; const hits=[];
    [["top",2],["heart",2.5],["base",3]].forEach(([k,w])=>(p.notes[k]||[]).forEach(n=>{ if(liked.includes(lc(n))){ s+=w; hits.push(n); } }));
    const fs=(share[p.family]||0); s+=fs*4;
    const it=p.profile.intensity, want={hafif:[1,5],denge:[5,7],yogun:[7,10]}[L.intensity];
    const intOK = it>=want[0] && it<=want[1]; s+= intOK?1.5:-0.5;
    const occ=p.occasions||[]; const momOK = L.moment==="her" || (L.moment==="aksam"? occ.some(o=>o==="gece"||o==="ozel") : occ.some(o=>o==="gunluk"||o==="is"));
    if(momOK) s+=1;
    const why=[];
    if(hits.length) why.push(`Seçtiğiniz ${hits.slice(0,3).join(", ")} ${hits.length>1?"notalarını":"notasını"} içeriyor.`);
    if(fs>0) why.push(`${famLabel(p.family)} ailesinden — profilinizin %${Math.round(fs*100)}’i.`);
    if(intOK) why.push(`İstediğiniz ${{hafif:"hafif",denge:"dengeli",yogun:"yoğun"}[L.intensity]} kalıcılık aralığında.`);
    if(momOK && L.moment!=="her") why.push(L.moment==="aksam"?"Akşam ve özel anlar için kurgulanmış.":"Gündüz ve ofis kullanımına uygun.");
    return {p, s, why, hits};
  }).filter(x=>x.hits.length || x.s>2).sort((a,b)=>b.s-a.s);
  const max = out.length? out[0].s : 1;
  return out.slice(0,3).map(x=>({...x, match: Math.max(55, Math.min(97, Math.round(60+37*x.s/max)))}));
}
function labOutHTML(){
  const L=labState(), prof=labProfile(L), rec=labRecommend(L);
  if(L.notes.length<2) return `<div class="lab-empty"><span class="n">${L.notes.length}/2</span><p>Profilinizin oluşması için sevdiğiniz <b>en az iki nota</b> seçin.</p></div>`;
  return `<div class="lab-prof">
      <div class="eyebrow gold">Koku profiliniz</div>
      <h3>${esc(prof.title)}</h3>
      <div class="lab-bars">${prof.fams.map(x=>`<div class="lb"><span>${famLabel(x.f)}</span><i><b style="width:${x.pct}%;background:${(FAMILIES[x.f]||{}).color||"#B79972"}"></b></i><em>%${x.pct}</em></div>`).join("")}</div>
      <div class="lab-acts"><button class="btn sm light" data-act="lab-save">${DB.lab?"Profili güncelle":"Profili kaydet"}</button>${DB.lab?`<button class="link light" data-act="lab-clear">Kayıtlı profili sil</button>`:""}</div>
    </div>
    <div class="lab-recs">${rec.length? rec.map((x,i)=>`<article class="lab-rec">
        <a class="im" href="#/urun/${x.p.slug}">${productPhoto(x.p,{sizes:"(max-width:767px) 34vw, 150px"})}</a>
        <div class="tx"><div class="top"><span class="rank">0${i+1}</span><span class="match">Uyum %${x.match}</span></div>
          <h4><a href="#/urun/${x.p.slug}">${esc(x.p.name)}</a></h4><div class="tiny muted">${famLabel(x.p.family)} · ${fmtTL(minPrice(x.p))}’den</div>
          <ul>${x.why.slice(0,3).map(w=>`<li>${esc(w)}</li>`).join("")}</ul>
          <div class="acts"><button class="btn sm" data-act="add" data-id="${x.p.id}" data-ml="${x.p.variants[0].ml}">Sepete ekle</button><a class="link" href="#/urun/${x.p.slug}">İncele ${ic("arrow")}</a></div></div>
      </article>`).join("") : `<p class="muted">Bu kombinasyona uyan bir ürün bulunamadı; birkaç nota daha ekleyin.</p>`}
      <p class="tiny muted">Öneriler, katalogdaki temsili nota ve profil verilerinden basit bir puanlama ile hesaplanır; kişisel koku testi değildir. Uyum yüzdesi temsilidir.</p>
      ${rec.length?`<a class="btn ghost sm" href="#/kesif-seti?lab=1">Bu profille keşif seti oluştur ${ic("arrow")}</a>`:""}
    </div>`;
}
function labRefresh(){ const o=$("#lab-out"); if(o) o.innerHTML=labOutHTML(); const c=$("#lab-count"); if(c) c.textContent=labState().notes.length; }
on(/^\/scent-lab$/, ()=>{
  setMeta("Scent Lab — kişisel koku profili","Sevdiğiniz notaları seçin, koku profilinizi görün ve katalogdan gerekçeli öneriler alın (demo).");
  const L=labState();
  return `<section class="lab-hero"><div class="fill">${imgTag("not-amber","Amber reçinesi — temsili nota görseli",{sizes:"100vw",big:true})}</div>
    <div class="wrap copy"><div class="crumbs"><a href="#/">Ana sayfa</a><span>/</span><span>Scent Lab</span></div>
    <div class="eyebrow gold">Scent Lab · demo</div><h1>Kokunuzu notalardan kurun.</h1><p>Sevdiğiniz notaları seçin. Profiliniz anında oluşur, öneriler gerekçeleriyle birlikte katalogdan gelir.</p></div></section>
  <section class="sec tight lab"><div class="wrap lab-grid">
    <div class="lab-in">
      <div class="lab-step"><span class="n">01</span><div><h2>Sevdiğiniz notalar</h2><p class="muted small">Seçili: <b id="lab-count">${L.notes.length}</b> · Dokunarak ekleyin veya çıkarın.</p></div></div>
      ${LAB_GROUPS.map(([f,label,ns])=>`<div class="lab-group"><div class="lg-h"><i style="background:${(FAMILIES[f]||{}).color}"></i>${label}</div>
        <div class="lab-chips">${ns.map(n=>{ const k=noteImgKey(n); return `<button class="lchip ${L.notes.includes(n)?"on":""}" data-act="lab-n" data-n="${esc(n)}" aria-pressed="${L.notes.includes(n)}">${k?`<span class="nimg">${imgTag(k,"",{sizes:"28px"})}</span>`:""}${esc(n)}</button>`; }).join("")}</div></div>`).join("")}
      <div class="lab-step"><span class="n">02</span><div><h2>Ne zaman, ne yoğunlukta?</h2></div></div>
      <div class="lab-opts">
        <div role="radiogroup" aria-label="Kullanım anı">${[["gunduz","Gündüz"],["aksam","Akşam"],["her","Her an"]].map(([k,l])=>`<button class="chip ${L.moment===k?"on":""}" role="radio" aria-checked="${L.moment===k}" data-act="lab-m" data-k="${k}">${l}</button>`).join("")}</div>
        <div role="radiogroup" aria-label="Yoğunluk">${[["hafif","Hafif"],["denge","Dengeli"],["yogun","Yoğun"]].map(([k,l])=>`<button class="chip ${L.intensity===k?"on":""}" role="radio" aria-checked="${L.intensity===k}" data-act="lab-i" data-k="${k}">${l}</button>`).join("")}</div>
      </div>
    </div>
    <aside class="lab-out" id="lab-out" aria-live="polite">${labOutHTML()}</aside>
  </div></section>`;
});
ACT["lab-n"] = t=>{ const L=labState(), n=t.dataset.n; L.notes = L.notes.includes(n)? L.notes.filter(x=>x!==n) : [...L.notes, n];
  t.classList.toggle("on", L.notes.includes(n)); t.setAttribute("aria-pressed", L.notes.includes(n)); labRefresh(); };
ACT["lab-m"] = t=>{ labState().moment=t.dataset.k; $$('[data-act="lab-m"]').forEach(b=>{ const on=b===t; b.classList.toggle("on",on); b.setAttribute("aria-checked",on); }); labRefresh(); };
ACT["lab-i"] = t=>{ labState().intensity=t.dataset.k; $$('[data-act="lab-i"]').forEach(b=>{ const on=b===t; b.classList.toggle("on",on); b.setAttribute("aria-checked",on); }); labRefresh(); };
ACT["lab-save"] = ()=>{ const L=labState(); DB.lab={notes:[...L.notes], moment:L.moment, intensity:L.intensity, at:new Date().toISOString()}; save(); toast("Koku profiliniz bu tarayıcıya kaydedildi (demo)"); labRefresh(); };
ACT["lab-clear"] = ()=>{ DB.lab=null; save(); toast("Kayıtlı profil silindi","info"); labRefresh(); };

/* =================== KEŞİF SETİ =================== */
function kesifState(){ UI.ks = UI.ks || {sel:[], fam:""}; return UI.ks; }
function kesifPanelHTML(){
  const K=kesifState(), n=K.sel.length;
  return `<div class="ks-box">${imgTag("kutu-espresso","Espresso keşif kutusu — temsili ambalaj görseli",{sizes:"(max-width:1023px) 90vw, 380px"})}<span class="ks-tag">Temsili kutu</span></div>
    <div class="ks-sum"><div class="eyebrow">Keşif setiniz</div><h3>${n}/${KESIF_SIZE} koku seçildi</h3>
      <div class="ks-prog"><i style="width:${100*n/KESIF_SIZE}%"></i></div>
      <ol class="ks-slots">${Array.from({length:KESIF_SIZE},(_,i)=>{ const p=P(K.sel[i]); return p?`<li class="on"><span class="im">${productPhoto(p,{sizes:"44px"})}</span><span class="nm">${esc(p.name)}<small>${famLabel(p.family)}</small></span><button class="x" data-act="ks-t" data-id="${p.id}" aria-label="${esc(p.name)} setten çıkar">${ic("x")}</button></li>`:`<li><span class="im empty">${i+1}</span><span class="nm muted">Boş şişe</span></li>`; }).join("")}</ol>
      <div class="sumrow"><span>${KESIF_SIZE} × 2 ml numune</span><b>${fmtTL(KESIF_PRICE)}</b></div>
      <button class="btn block" data-act="ks-add" ${n<KESIF_SIZE?"disabled":""}>${n<KESIF_SIZE?`${KESIF_SIZE-n} koku daha seçin`:"Seti sepete ekle"}</button>
      ${DB.lab?`<button class="link" data-act="ks-lab">Scent Lab profilimden doldur</button>`:`<a class="link" href="#/scent-lab">Önce profilimi oluştur ${ic("arrow")}</a>`}
      <p class="tiny muted">Fiyat, hacim ve içerik temsilidir; numune üretimi ve stoğu gerçek değildir.</p></div>`;
}
function kesifGridHTML(){
  const K=kesifState(), list=sellable().filter(p=>!K.fam||p.family===K.fam);
  return list.map(p=>{ const on=K.sel.includes(p.id); return `<button class="ks-item ${on?"on":""}" data-act="ks-t" data-id="${p.id}" aria-pressed="${on}">
      <span class="im">${productPhoto(p,{sizes:"(max-width:767px) 44vw, 200px"})}</span>
      <span class="tx"><b>${esc(p.name)}</b><small>${famLabel(p.family)} · ${esc((p.notes.base||[]).slice(0,2).join(", "))}</small></span>
      <span class="ck" aria-hidden="true">${on?ic("check"):ic("plus")}</span></button>`; }).join("");
}
function kesifBarHTML(){ const n=kesifState().sel.length; return `<span><b>${n}/${KESIF_SIZE}</b> koku · ${fmtTL(KESIF_PRICE)}</span>${n<KESIF_SIZE?`<a class="btn sm light" href="#ks-panel" data-act="ks-go">Seti gör</a>`:`<button class="btn sm gold" data-act="ks-add">Sepete ekle</button>`}`; }
function kesifRefresh(){ const m=$("#ks-mbar"); if(m) m.innerHTML=kesifBarHTML(); const a=$("#ks-panel"); if(a) a.innerHTML=kesifPanelHTML(); const g=$("#ks-grid"); if(g) g.innerHTML=kesifGridHTML(); }
function kesifFromLab(){
  if(!DB.lab) return;
  const rec = (()=>{ const L={notes:DB.lab.notes, moment:DB.lab.moment, intensity:DB.lab.intensity}, liked=L.notes.map(lc), prof=labProfile(L), share={}; prof.fams.forEach(x=>share[x.f]=x.pct/100);
    return sellable().map(p=>{ let s=(share[p.family]||0)*4; ["top","heart","base"].forEach(k=>(p.notes[k]||[]).forEach(n=>{ if(liked.includes(lc(n))) s+=2.5; })); return {p,s}; }).sort((a,b)=>b.s-a.s).map(x=>x.p.id); })();
  kesifState().sel = rec.slice(0,KESIF_SIZE);
}
on(/^\/kesif-seti$/, r=>{
  setMeta("Keşif Seti — kendi numune setinizi oluşturun","Beş farklı kokuyu seçin, 2 ml’lik temsili numune setinizi sepete ekleyin (demo).");
  const K=kesifState(); if(r.q.lab && DB.lab && !K.sel.length) kesifFromLab();
  return `<section class="pband"><div class="fill">${scene("kutu-fildisi","Açık hediye kutusu — temsili ambalaj görseli")}</div><div class="wrap copy"><div class="crumbs"><a href="#/">Ana sayfa</a><span>/</span><span>Keşif Seti</span></div><h1>Önce deneyin, sonra seçin.</h1><p>Beş farklı kokuyu seçin; 2 ml’lik numunelerle günlük hayatınızda deneyin.</p></div></section>
  <section class="sec tight"><div class="wrap ks-grid-wrap">
    <div><div class="ks-filter" role="group" aria-label="Koku ailesi">${[["","Tümü"],...Object.entries(FAMILIES).map(([k,f])=>[k,f.label])].map(([k,l])=>`<button class="chip ${K.fam===k?"on":""}" data-act="ks-f" data-k="${k}">${l}</button>`).join("")}</div>
      <div class="ks-grid" id="ks-grid">${kesifGridHTML()}</div></div>
    <aside class="ks-panel" id="ks-panel" aria-live="polite">${kesifPanelHTML()}</aside>
  </div></section>
  <div class="ks-mbar" id="ks-mbar">${kesifBarHTML()}</div>`;
});
ACT["ks-t"] = t=>{ const K=kesifState(), id=t.dataset.id;
  if(K.sel.includes(id)) K.sel=K.sel.filter(x=>x!==id);
  else { if(K.sel.length>=KESIF_SIZE){ toast(`Sette en fazla ${KESIF_SIZE} koku olabilir`,"info"); return; } K.sel=[...K.sel,id]; }
  kesifRefresh(); };
ACT["ks-f"] = t=>{ kesifState().fam=t.dataset.k; $$('[data-act="ks-f"]').forEach(b=>b.classList.toggle("on",b===t)); kesifRefresh(); };
ACT["ks-go"] = (t,e)=>{ e&&e.preventDefault&&e.preventDefault(); const p=$("#ks-panel"); p&&p.scrollIntoView({behavior:"smooth"}); };
ACT["ks-lab"] = ()=>{ kesifFromLab(); kesifRefresh(); toast("Set, kayıtlı Scent Lab profilinize göre dolduruldu"); };
ACT["ks-add"] = ()=>{ const K=kesifState(); if(K.sel.length<KESIF_SIZE) return; addKesif(K.sel); K.sel=[]; kesifRefresh(); };

/* =================== HEDİYE ATÖLYESİ =================== */
// Kutu görsellerinde (1122×1402) şişenin oturduğu taban noktası ve kapak içindeki not kartı alanı (%)
const BOX_GEO = {
  espresso:{base:[49.5,71], bw:30, card:[40.5,25,36,15,-1.5]},
  fildisi:{base:[51,72], bw:30, card:[40,26,36,15,-1]},
  tas:{base:[52.5,68.5], bw:30, card:[40,26,36,15,-1]}
};
function atState(){
  if(!UI.at){ const p=sellable().find(x=>x.slug==="ambre-lumiere")||sellable()[0]; UI.at={pid:p.id, ml:p.variants[0].ml, name:"", box:"espresso", note:""}; }
  return UI.at;
}
function atPreviewHTML(){
  const A=atState(), g=BOX_GEO[A.box], p=P(A.pid);
  return `<div class="at-stage box-${A.box}">
      ${imgTag(BOXES[A.box].img, BOXES[A.box].label+" hediye kutusu — temsili ambalaj görseli",{sizes:"(max-width:1023px) 92vw, 560px"})}
      <div class="at-card" style="left:${g.card[0]}%;top:${g.card[1]}%;width:${g.card[2]}%;transform:translate(-50%,-50%) rotate(${g.card[4]}deg)">
        <span class="to">${A.name?esc(A.name)+" için":"Hediye notu"}</span><span class="msg">${A.note?esc(A.note):"Notunuz burada görünecek."}</span><span class="sig">bySmell</span></div>
      <div class="at-bottle" style="left:${g.base[0]}%;top:${g.base[1]}%;width:${g.bw}%">
        <img src="${IMG_DIR}atelier-bottle.webp" alt="Temsili şişe üzerinde kişisel isim önizlemesi" decoding="async">
        <span class="engr" aria-hidden="true">${esc(A.name||"")}</span></div>
      <span class="at-tag">Önizleme temsilidir · ${esc(p?p.name:"")}</span>
    </div>`;
}
function atRefresh(){ const s=$(".at-stage"); if(s){ const t=document.createElement("div"); t.innerHTML=atPreviewHTML(); s.replaceWith(t.firstElementChild); } const pr=$("#at-price"); if(pr) pr.textContent=fmtTL(atPrice()); }
function atPrice(){ const A=atState(), p=P(A.pid); return p? variant(p,A.ml).price+ATELIER_FEE : 0; }
on(/^\/hediye-atolyesi$/, ()=>{
  setMeta("Hediye Atölyesi — kişisel hediye kutusu","Şişeye isim, kutu seçimi ve hediye notu ile canlı paket önizlemesi (demo).");
  const A=atState(), p=P(A.pid);
  return `<section class="sec tight at"><div class="wrap">
    <div class="crumbs"><a href="#/">Ana sayfa</a><span>/</span><a href="#/hediye">Hediye</a><span>/</span><span>Hediye Atölyesi</span></div>
    <div class="at-grid">
      <div class="at-prev">${atPreviewHTML()}</div>
      <div class="at-form">
        <div class="eyebrow gold">Hediye Atölyesi · demo</div><h1>Ona ait bir şişe.</h1>
        <p class="muted">Şişeye bir isim ekleyin, kutuyu seçin, notunuzu yazın. Paket önizlemesi siz yazdıkça güncellenir.</p>
        <div class="fields" style="grid-template-columns:1fr">
          <div class="field"><label for="at-p">Parfüm</label><select id="at-p" data-ch="at-p">${sellable().map(x=>`<option value="${x.id}" ${x.id===A.pid?"selected":""}>${esc(x.name)} — ${famLabel(x.family)}</option>`).join("")}</select></div>
          <div class="field"><label>Hacim</label><div class="budget">${p.variants.map(v=>`<button class="chip ${v.ml==A.ml?"on":""}" data-act="at-ml" data-ml="${v.ml}">${esc(volLabel(p,v))} · ${fmtTL(v.price)}</button>`).join("")}</div></div>
          <div class="field"><label for="at-name">Şişedeki isim <span class="muted">(en fazla 16 karakter)</span></label><input id="at-name" maxlength="16" value="${esc(A.name)}" data-in="at" data-k="name" placeholder="Örn. Defne" autocomplete="off"></div>
          <div class="field"><label>Kutu</label><div class="at-boxes" role="radiogroup" aria-label="Kutu seçimi">${Object.entries(BOXES).map(([k,b])=>`<button class="at-box ${A.box===k?"on":""}" role="radio" aria-checked="${A.box===k}" data-act="at-box" data-k="${k}"><span class="im">${imgTag(b.img,"",{sizes:"90px"})}</span>${b.label}</button>`).join("")}</div></div>
          <div class="field"><label for="at-note">Hediye notu <span class="muted">(en fazla 140 karakter)</span></label><textarea id="at-note" maxlength="140" data-in="at" data-k="note" placeholder="Örn. Yeni yaşın kokusu sana çok yakışacak.">${esc(A.note)}</textarea></div>
        </div>
        <div class="at-buy"><div><span class="tiny muted">Parfüm + isim baskısı + atölye kutusu</span><b id="at-price">${fmtTL(atPrice())}</b></div><button class="btn" data-act="at-add">Sepete ekle</button></div>
        <p class="tiny muted">Şişe, kutu ve isim önizlemesi temsili konsept görsellerdir; gerçek gravür, üretim veya teslimat taahhüdü içermez. Atölye ücreti (${fmtTL(ATELIER_FEE)}) temsilidir.</p>
      </div>
    </div></div></section>`;
});
IN["at"] = t=>{ atState()[t.dataset.k]=t.value; atRefresh(); };
CH["at-p"] = t=>{ const A=atState(), p=P(t.value); if(!p) return; A.pid=p.id; A.ml=p.variants[0].ml; route(); };
ACT["at-ml"] = t=>{ atState().ml=+t.dataset.ml; $$('[data-act="at-ml"]').forEach(b=>b.classList.toggle("on",b===t)); atRefresh(); };
ACT["at-box"] = t=>{ atState().box=t.dataset.k; $$('[data-act="at-box"]').forEach(b=>{ const on=b===t; b.classList.toggle("on",on); b.setAttribute("aria-checked",on); }); atRefresh(); };
ACT["at-add"] = ()=>{ const A=atState(); addAtelier(A); };

/* ---------- Ana sayfa: üç deneyim ---------- */
function studioHTML(){
  const items=[
    ["#/scent-lab","not-amber","Scent Lab","Notalardan profilinizi kurun, gerekçeli öneriler alın."],
    ["#/kesif-seti","kutu-fildisi","Keşif Seti","Beş kokuyu seçin, 2 ml numunelerle deneyin."],
    ["#/hediye-atolyesi","kutu-espresso","Hediye Atölyesi","Şişeye isim, kutu ve not: canlı paket önizlemesi."]];
  return `<section class="sec studio"><div class="wrap">
    <div class="sec-head"><div><div class="eyebrow gold">Deneyim</div><h2>Kokuyu kendinize göre kurun.</h2></div></div>
    <div class="st-grid">${items.map(([h,img,t,d])=>`<a class="st-card" href="${h}"><span class="im">${imgTag(img,t+" — temsili görsel",{sizes:"(max-width:767px) 92vw, 31vw"})}</span><span class="tx"><b>${t}</b><small>${d}</small><i>${ic("arrow")}</i></span></a>`).join("")}</div>
  </div></section>`;
}
