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
function labScore(L){
  const prof=labProfile(L), share={}; prof.fams.forEach(x=>share[x.f]=x.pct/100);
  const liked=L.notes.map(lc);
  return sellable().map(p=>{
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
  }).sort((a,b)=>b.s-a.s);
}
function labRecommend(L){
  if(L.notes.length<2) return [];
  const out = labScore(L).filter(x=>x.hits.length || x.s>2);
  const max = out.length? out[0].s : 1;
  return out.slice(0,3).map(x=>({...x, match: Math.max(55, Math.min(97, Math.round(60+37*x.s/max)))}));
}
// Koku DNA: altı aile ekseni (seçilen notaların dağılımı + yoğunluk tercihine göre temsili puan)
const DNA_AXES = [["ferah","Ferah"],["ciceksi","Çiçeksi"],["meyvemsi","Meyvemsi"],["oryantal","Sıcak"],["baharatli","Baharatlı"],["odunsu","Odunsu"]];
function labDNA(L){
  const prof=labProfile(L), sh={}; prof.fams.forEach(x=>sh[x.f]=x.pct);
  const mx=Math.max(1,...Object.values(sh)), boost={hafif:.9,denge:1,yogun:1.08}[L.intensity]||1;
  return DNA_AXES.map(([k,l])=>({k,l, v: Math.round(Math.min(100, sh[k]? (28+72*sh[k]/mx)*boost : 12))}));
}
function radarSVG(dna, size){
  const c=size/2, R=size*.36, n=dna.length, pt=(i,r)=>{ const a=-Math.PI/2+i*2*Math.PI/n; return [c+Math.cos(a)*r, c+Math.sin(a)*r]; };
  const ring=f=>dna.map((_,i)=>pt(i,R*f).map(v=>v.toFixed(1)).join(",")).join(" ");
  const poly=dna.map((d,i)=>pt(i,R*d.v/100).map(v=>v.toFixed(1)).join(",")).join(" ");
  return `<svg class="radar" viewBox="0 0 ${size} ${size}" role="img" aria-label="Koku DNA radar grafiği: ${dna.map(d=>d.l+" "+d.v).join(", ")} (temsili puanlar)">
    ${[.25,.5,.75,1].map(f=>`<polygon points="${ring(f)}" class="rg"/>`).join("")}
    ${dna.map((_,i)=>{ const [x,y]=pt(i,R); return `<line x1="${c}" y1="${c}" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}" class="rg"/>`; }).join("")}
    <polygon points="${poly}" class="rp"/>
    ${dna.map((d,i)=>{ const [x,y]=pt(i,R*d.v/100); return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="3" class="rd"/>`; }).join("")}
    ${dna.map((d,i)=>{ const [x,y]=pt(i,R+22); return `<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" text-anchor="middle" dominant-baseline="middle" class="rl">${d.l}<tspan x="${x.toFixed(1)}" dy="14" class="rv">${d.v}</tspan></text>`; }).join("")}
  </svg>`;
}
function labOutHTML(){
  const L=labState(), prof=labProfile(L), rec=labRecommend(L);
  if(L.notes.length<2) return `<div class="lab-empty"><span class="n">${L.notes.length}/2</span><p>Profilinizin oluşması için sevdiğiniz <b>en az iki nota</b> seçin.</p></div>`;
  const dna=labDNA(L), mom={gunduz:"Gündüz",aksam:"Akşam",her:"Her an"}[L.moment], inten={hafif:"Hafif",denge:"Dengeli",yogun:"Yoğun"}[L.intensity];
  return `<div class="dna" id="dna-card">
      <div class="dna-h"><span class="eyebrow gold">Koku DNA</span><span class="tiny">${new Date().toLocaleDateString("tr-TR")}</span></div>
      <h3>${esc(prof.title)}</h3>
      ${radarSVG(dna, 300)}
      <div class="dna-meta"><div><small>Öne çıkan notalar</small><b>${esc(L.notes.slice(0,4).join(" · "))}</b></div><div><small>An · yoğunluk</small><b>${mom} · ${inten}</b></div></div>
      <p class="dna-note">Tüm puanlar seçtiğiniz notalardan hesaplanan temsili değerlerdir; kişisel koku testi değildir.</p>
    </div>
    <div class="lab-acts"><button class="btn sm light" data-act="lab-save">${DB.lab?"Profili güncelle":"Profili kaydet"}</button><button class="btn sm line-light" data-act="lab-png">${ic("upload")} PNG olarak paylaş</button>${DB.lab?`<button class="link light" data-act="lab-clear">Kayıtlı profili sil</button>`:""}</div>
    <div class="lab-recs">${rec.length? rec.map((x,i)=>`<article class="lab-rec">
        <a class="im" href="#/urun/${x.p.slug}">${productPhoto(x.p,{sizes:"(max-width:767px) 34vw, 150px"})}</a>
        <div class="tx"><div class="top"><span class="rank">0${i+1}</span><span class="match">Uyum %${x.match}</span></div>
          <h4><a href="#/urun/${x.p.slug}">${esc(x.p.name)}</a></h4><div class="tiny muted">${famLabel(x.p.family)} · ${fmtTL(minPrice(x.p))}’den</div>
          <ul>${x.why.slice(0,3).map(w=>`<li>${esc(w)}</li>`).join("")}</ul>
          <div class="acts"><button class="btn sm" data-act="add" data-id="${x.p.id}" data-ml="${x.p.variants[0].ml}">Sepete ekle</button><a class="link" href="#/urun/${x.p.slug}">İncele ${ic("arrow")}</a></div></div>
      </article>`).join("") : `<p class="muted">Bu kombinasyona uyan bir ürün bulunamadı; birkaç nota daha ekleyin.</p>`}
      <p class="tiny muted">Öneriler, katalogdaki temsili nota ve profil verilerinden basit bir puanlama ile hesaplanır; kişisel koku testi değildir. Uyum yüzdesi temsilidir.</p>
      ${rec.length?`<a class="btn ghost sm" href="#/kesif-seti?lab=1">Önerilerle keşif seti oluştur ${ic("arrow")}</a><p class="tiny muted">Profil kaydetmeniz gerekmez; en uygun 5 koku sete aktarılır, dilediğinizi değiştirebilirsiniz.</p>`:""}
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
function kesifState(){ UI.ks = UI.ks || {sel:[], slots:[null,null,null,null,null], fam:""}; return UI.ks; }
function ksSet(slots){ const K=kesifState(); K.slots=slots.slice(0,KESIF_SIZE); while(K.slots.length<KESIF_SIZE) K.slots.push(null); K.sel=K.slots.filter(Boolean); }
const VIAL_FAM = f=>["oryantal","odunsu","ciceksi","ferah","meyvemsi","baharatli"].includes(f)?f:"oryantal";
// Temsili keşif kutusu: espresso kâğıt dokulu tepsi, 5 yuva, menteşeli kapak (3B CSS)
function kboxHTML(){
  return `<div class="kbox" id="kbox" aria-hidden="true"><div class="kb-scene">
      <div class="kb-tray" style="--paper:url('${IMG_DIR}paper-espresso.webp')">
        <div class="kb-wall w-back"></div><div class="kb-wall w-left"></div><div class="kb-wall w-right"></div>
        ${Array.from({length:KESIF_SIZE},(_,i)=>`<div class="kb-slot" data-i="${i}"><span class="kb-cut"></span><span class="kb-name"></span></div>`).join("")}
        <div class="kb-wall w-front"></div>
      </div>
      <div class="kb-lid" style="--paper:url('${IMG_DIR}paper-espresso.webp')"><div class="lid-out"><span class="lw">bySmell</span><span class="ls">Keşif Seti · 5 × 2 ml</span></div><div class="lid-in"></div></div>
    </div><span class="ks-tag">Temsili kutu ve numune şişesi illüstrasyonu</span></div>`;
}
function kboxSync(instant){
  const box=$("#kbox"); if(!box) return;
  const K=kesifState(), rm = instant || matchMedia("(prefers-reduced-motion: reduce)").matches;
  $$(".kb-slot", box).forEach(slot=>{
    const i=+slot.dataset.i, want=K.slots[i]||"", cur=slot.dataset.id||"";
    if(want===cur) return;
    const old=$(".kb-vial", slot);
    if(old){ if(rm) old.remove(); else { old.classList.add("out"); setTimeout(()=>old.remove(), 520); } }
    const nm=$(".kb-name", slot); nm.textContent="";
    slot.dataset.id=want;
    if(want){ const p=P(want); if(!p) return;
      const im=document.createElement("img"); im.className="kb-vial"+(rm?"":" in"); im.alt=""; im.decoding="async"; im.width=640; im.height=120;
      im.src=`${IMG_DIR}vial-${VIAL_FAM(p.family)}.webp`; slot.appendChild(im);
      nm.textContent=p.name; }
  });
  clearTimeout(box.__t);
  const full=K.sel.length===KESIF_SIZE;
  if(full) box.__t=setTimeout(()=>box.classList.add("closed"), rm?0:620); else box.classList.remove("closed");
}
function kesifPanelHTML(){
  const K=kesifState(), n=K.sel.length;
  return `<div class="eyebrow">Keşif setiniz</div><h3>${n}/${KESIF_SIZE} koku seçildi</h3>
      ${K.fromLab?`<p class="ks-note">Scent Lab önerilerinizden ${n} koku seçildi. Dilediğinizi çıkarıp başka bir koku ekleyebilirsiniz.</p>`:""}
      <div class="ks-prog"><i style="width:${100*n/KESIF_SIZE}%"></i></div>
      <ol class="ks-slots">${K.slots.map((id,i)=>{ const p=P(id); return p?`<li class="on"><span class="im">${productPhoto(p,{sizes:"44px"})}</span><span class="nm">${esc(p.name)}<small>${famLabel(p.family)}</small></span><button class="x" data-act="ks-t" data-id="${p.id}" aria-label="${esc(p.name)} setten çıkar">${ic("x")}</button></li>`:`<li><span class="im empty">${i+1}</span><span class="nm muted">Boş yuva</span></li>`; }).join("")}</ol>
      <div class="sumrow"><span>${KESIF_SIZE} × 2 ml numune (temsili)</span><b>${fmtTL(KESIF_PRICE)}</b></div>
      <button class="btn block" data-act="ks-add" ${n<KESIF_SIZE?"disabled":""}>${n<KESIF_SIZE?`${KESIF_SIZE-n} koku daha seçin`:"Seti sepete ekle"}</button>
      ${labSource()?`<button class="link" data-act="ks-lab">Scent Lab önerileriyle doldur</button>`:`<a class="link" href="#/scent-lab">Scent Lab ile öneri al ${ic("arrow")}</a>`}
      <p class="tiny muted">Fiyat, hacim ve içerik temsilidir; numune üretimi ve stoğu gerçek değildir. Şişe ve kutu görselleri temsili illüstrasyondur.</p>`;
}
function kesifGridHTML(){
  const K=kesifState(), list=sellable().filter(p=>!K.fam||p.family===K.fam);
  return list.map(p=>{ const on=K.sel.includes(p.id); return `<button class="ks-item ${on?"on":""}" data-act="ks-t" data-id="${p.id}" aria-pressed="${on}">
      <span class="im">${productPhoto(p,{sizes:"(max-width:767px) 44vw, 200px"})}</span>
      <span class="tx"><b>${esc(p.name)}</b><small>${famLabel(p.family)} · ${esc((p.notes.base||[]).slice(0,2).join(", "))}</small></span>
      <span class="ck" aria-hidden="true">${on?ic("check"):ic("plus")}</span></button>`; }).join("");
}
function kesifBarHTML(){ const n=kesifState().sel.length; return `<span><b>${n}/${KESIF_SIZE}</b> koku · ${fmtTL(KESIF_PRICE)}</span>${n<KESIF_SIZE?`<a class="btn sm light" href="#ks-panel" data-act="ks-go">Seti gör</a>`:`<button class="btn sm gold" data-act="ks-add">Sepete ekle</button>`}`; }
function kesifRefresh(){ const m=$("#ks-mbar"); if(m) m.innerHTML=kesifBarHTML(); const a=$("#ks-sum"); if(a) a.innerHTML=kesifPanelHTML(); const g=$("#ks-grid"); if(g) g.innerHTML=kesifGridHTML(); kboxSync(); }
function labSource(){ const L=UI.lab; if(L && L.notes.length>=2) return L; return DB.lab && DB.lab.notes.length>=2 ? DB.lab : null; }
function kesifFromLab(){
  const L=labSource(); if(!L) return false;
  const K=kesifState(); ksSet(labScore(L).filter(x=>x.s>0).slice(0,KESIF_SIZE).map(x=>x.p.id)); K.fromLab=true; K.labKey=L.notes.join("|")+L.moment+L.intensity;
  return true;
}
on(/^\/kesif-seti$/, r=>{
  setMeta("Keşif Seti — kendi numune setinizi oluşturun","Beş farklı kokuyu seçin, 2 ml’lik temsili numune setinizi sepete ekleyin (demo).");
  const K=kesifState(); if(r.q.lab){ const L=labSource(); if(L && K.labKey!==L.notes.join("|")+L.moment+L.intensity) kesifFromLab(); }
  return `<section class="pband"><div class="fill">${scene("kutu-fildisi","Açık hediye kutusu — temsili ambalaj görseli")}</div><div class="wrap copy"><div class="crumbs"><a href="#/">Ana sayfa</a><span>/</span><span>Keşif Seti</span></div><h1>Önce deneyin, sonra seçin.</h1><p>Beş farklı kokuyu seçin; 2 ml’lik numunelerle günlük hayatınızda deneyin.</p></div></section>
  <section class="sec tight"><div class="wrap ks-grid-wrap">
    <div><div class="ks-filter" role="group" aria-label="Koku ailesi">${[["","Tümü"],...Object.entries(FAMILIES).map(([k,f])=>[k,f.label])].map(([k,l])=>`<button class="chip ${K.fam===k?"on":""}" data-act="ks-f" data-k="${k}">${l}</button>`).join("")}</div>
      <div class="ks-grid" id="ks-grid">${kesifGridHTML()}</div></div>
    <aside class="ks-panel" id="ks-panel"><div class="ks-boxwrap">${kboxHTML()}</div><div class="ks-sum" id="ks-sum" aria-live="polite">${kesifPanelHTML()}</div></aside>
  </div></section>
  <div class="ks-mbar" id="ks-mbar">${kesifBarHTML()}</div>`;
});
ACT["ks-t"] = t=>{ const K=kesifState(), id=t.dataset.id, sl=K.slots.slice();
  const at=sl.indexOf(id);
  if(at>=0) sl[at]=null;
  else { const free=sl.indexOf(null); if(free<0){ toast(`Sette en fazla ${KESIF_SIZE} koku olabilir`,"info"); return; } sl[free]=id; }
  K.fromLab=false; ksSet(sl); kesifRefresh(); };
ACT["ks-f"] = t=>{ kesifState().fam=t.dataset.k; $$('[data-act="ks-f"]').forEach(b=>b.classList.toggle("on",b===t)); kesifRefresh(); };
ACT["ks-go"] = (t,e)=>{ e&&e.preventDefault&&e.preventDefault(); const p=$("#ks-panel"); p&&p.scrollIntoView({behavior:"smooth"}); };
ACT["ks-lab"] = ()=>{ if(kesifFromLab()){ kesifRefresh(); toast("Set, Scent Lab önerilerinize göre dolduruldu"); } };
ACT["ks-add"] = ()=>{ const K=kesifState(); if(K.sel.length<KESIF_SIZE) return; addKesif(K.sel); K.fromLab=false; ksSet([]); kesifRefresh(); };

/* =================== HEDİYE ATÖLYESİ =================== */
// Kutu fotoğraflarında (1122×1402 px) ölçülen düzlemler: kenar (rim) dörtgeni BL,BR,FR,FL; duvar yüksekliğinin
// görüntüdeki izdüşümü (arka, ön); kapak iç paneli TL,TR,BR,BL. Şişe kutunun tabanına yatırılır ve gerçek perspektif
// (homografi → CSS matrix3d) ile yerleştirilir.
const BOX_GEO = {
  espresso:{rim:[[150,696],[800,580],[1000,940],[300,1110]], wall:[110,124], lid:[[104,244],[820,110],[800,570],[152,690]]},
  fildisi:{rim:[[176,686],[800,594],[964,996],[290,1110]], wall:[110,124], lid:[[136,240],[818,136],[800,590],[176,686]]},
  tas:{rim:[[144,696],[776,576],[1020,920],[300,1080]], wall:[110,124], lid:[[100,236],[816,124],[780,576],[144,696]]}
};
function homog(src, dst){
  const A=[], B=[];
  for(let i=0;i<4;i++){ const [x,y]=src[i], [u,v]=dst[i];
    A.push([x,y,1,0,0,0,-u*x,-u*y]); B.push(u); A.push([0,0,0,x,y,1,-v*x,-v*y]); B.push(v); }
  for(let c=0;c<8;c++){ let p=c; for(let r=c+1;r<8;r++) if(Math.abs(A[r][c])>Math.abs(A[p][c])) p=r;
    [A[c],A[p]]=[A[p],A[c]]; [B[c],B[p]]=[B[p],B[c]];
    for(let r=0;r<8;r++){ if(r===c) continue; const f=A[r][c]/A[c][c]; for(let k=c;k<8;k++) A[r][k]-=f*A[c][k]; B[r]-=f*B[c]; } }
  const h=B.map((v,i)=>v/A[i][i]); return [[h[0],h[1],h[2]],[h[3],h[4],h[5]],[h[6],h[7],1]];
}
const hp=(H,[x,y])=>{ const w=H[2][0]*x+H[2][1]*y+H[2][2]; return [(H[0][0]*x+H[0][1]*y+H[0][2])/w,(H[1][0]*x+H[1][1]*y+H[1][2])/w]; };
const m3d=H=>`matrix3d(${[H[0][0],H[1][0],0,H[2][0], H[0][1],H[1][1],0,H[2][1], 0,0,1,0, H[0][2],H[1][2],0,H[2][2]].map(v=>+v.toFixed(8)).join(",")})`;
const rectQ=(w,h)=>[[0,0],[w,0],[w,h],[0,h]];
function atScene(box){
  const G=BOX_GEO[box], Wr=1.25, D=1;
  const level=t=>G.rim.map((p,i)=>[p[0], p[1]+(1-t)*G.wall[i<2?0:1]]);      // t=1 kenar, t=0 taban
  const Hface=homog(rectQ(Wr,D), level(.42)), Hfloor=homog(rectQ(Wr,D), level(0));
  // şişe: dünya koordinatında genişlik .46, boy .71 (kapak arkada, taban önde; görsel oranı 520:800)
  const bw=.5, bl=.77, cx=Wr*.5, v0=.04, u0=cx-bw/2;
  const W2=(u,v)=>[u0+u*bw, v0+v*bl];                                          // şişe görselindeki oransal nokta → dünya
  const bottle = m3d(homog(rectQ(520,800), [[0,0],[1,0],[1,1],[0,1]].map(([u,v])=>hp(Hface,W2(u,v)))));
  const body=[.065,.33,.934,.985];                                             // gövde sınırları (görsel oranı)
  const F=(u,v)=>hp(Hface,W2(u,v)), L=(u,v)=>hp(Hfloor,W2(u,v));
  const pts=a=>a.map(p=>p.map(n=>n.toFixed(1)).join(",")).join(" ");
  const front=pts([F(body[0],body[3]),F(body[2],body[3]),L(body[2],body[3]),L(body[0],body[3])]);
  const side =pts([F(body[2],body[1]),F(body[2],body[3]),L(body[2],body[3]),L(body[2],body[1])]);
  const shadow=pts([L(body[0]+.1,body[1]+.02),L(body[2]+.12,body[1]+.02),L(body[2]+.12,body[3]+.01),L(body[0]+.1,body[3]+.01)]);
  const contact=pts([L(body[0]+.02,body[1]+.03),L(body[2]-.01,body[1]+.03),L(body[2]-.01,body[3]-.005),L(body[0]+.02,body[3]-.005)]);
  const capSh=pts([L(.3,.02),L(.72,.02),L(.74,.34),L(.28,.34)]);
  const glow=L(.85,1.05);
  // kapak iç paneline not kartı (hafif eğik)
  const Hl=homog(rectQ(Wr,D), G.lid), a=-.03, cw=.66, ch=.43, ccx=Wr*.5, ccy=.46;
  const rot=([x,y])=>[ccx+(x-ccx)*Math.cos(a)-(y-ccy)*Math.sin(a), ccy+(x-ccx)*Math.sin(a)+(y-ccy)*Math.cos(a)];
  const card = m3d(homog(rectQ(310,200), [[ccx-cw/2,ccy-ch/2],[ccx+cw/2,ccy-ch/2],[ccx+cw/2,ccy+ch/2],[ccx-cw/2,ccy+ch/2]].map(p=>hp(Hl,rot(p)))));
  const fl=G.rim[3], fr=G.rim[2];                                              // ön duvarın üst kenarı: altı gizlenir
  const ext=(p,q,x)=>p[1]+(q[1]-p[1])*(x-p[0])/(q[0]-p[0]);
  const clip=`polygon(0 0,1122px 0,1122px ${ext(fl,fr,1122).toFixed(1)}px,0 ${ext(fl,fr,0).toFixed(1)}px)`;
  return {bottle, front, side, shadow, contact, capSh, glow, card, clip};
}
function atPreviewHTML(){
  const A=atState(), p=P(A.pid), S=atScene(A.box);
  return `<div class="at-stage box-${A.box}" id="at-stage">
      ${imgTag(BOXES[A.box].img, BOXES[A.box].label+" hediye kutusu — temsili ambalaj görseli",{sizes:"(max-width:1023px) 92vw, 560px"})}
      <div class="at-ref">
        <div class="at-card" style="transform:${S.card}"><span class="to">${A.name?esc(A.name)+" için":"Hediye notu"}</span><span class="msg">${A.note?esc(A.note):"Notunuz burada görünecek."}</span><span class="sig">bySmell</span></div>
        <div class="at-in" style="clip-path:${S.clip}">
          <svg class="at-svg" viewBox="0 0 1122 1402" aria-hidden="true"><defs>
              <filter id="atb1" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="16"/></filter>
              <filter id="atb2" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="3"/></filter>
              <linearGradient id="atg1" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#3B1A05"/><stop offset=".45" stop-color="#8A4A12"/><stop offset="1" stop-color="#2C1304"/></linearGradient>
              <linearGradient id="atg2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7A3E0E"/><stop offset="1" stop-color="#2A1204"/></linearGradient>
              <radialGradient id="atg3"><stop offset="0" stop-color="#E9A04A" stop-opacity=".55"/><stop offset="1" stop-color="#E9A04A" stop-opacity="0"/></radialGradient></defs>
            <polygon points="${S.shadow}" fill="#2A1608" opacity="${A.box==="espresso"?.5:.32}" filter="url(#atb1)"/>
            <polygon points="${S.contact}" fill="#1A0C04" opacity="${A.box==="espresso"?.7:.5}" filter="url(#atb2)"/>
            <polygon points="${S.capSh}" fill="#2A1608" opacity=".22" filter="url(#atb1)"/>
            <ellipse cx="${S.glow[0].toFixed(1)}" cy="${S.glow[1].toFixed(1)}" rx="120" ry="44" fill="url(#atg3)" class="caustic"/>
          </svg>
          <div class="at-bottle" style="transform:${S.bottle}">
            <img src="${IMG_DIR}atelier-bottle.webp" alt="Temsili şişe üzerinde kişisel isim önizlemesi" decoding="async">
            <span class="sheen" aria-hidden="true"></span>
            <span class="engr" aria-hidden="true">${esc(A.name||"")}</span>
          </div>
        </div>
      </div>
      <span class="at-tag">Önizleme temsilidir · ${esc(p?p.name:"")}</span>
    </div>`;
}
function atState(){
  if(!UI.at){ const p=sellable().find(x=>x.slug==="ambre-lumiere")||sellable()[0]; UI.at={pid:p.id, ml:p.variants[0].ml, name:"", box:"espresso", note:""}; }
  return UI.at;
}
function atLayout(){ const s=$("#at-stage"); if(s) s.style.setProperty("--k", s.clientWidth/1122); }
function atRefresh(){ const s=$(".at-stage"); if(s){ const t=document.createElement("div"); t.innerHTML=atPreviewHTML(); s.replaceWith(t.firstElementChild); atLayout(); } const pr=$("#at-price"); if(pr) pr.textContent=fmtTL(atPrice()); }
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

/* ---------- Koku DNA kartını PNG olarak üret / paylaş ---------- */
async function dnaPNG(){
  const L=labState(); if(L.notes.length<2) return null;
  const prof=labProfile(L), dna=labDNA(L);
  try{ await Promise.all(['400 64px "Playfair Display"','italic 400 40px "Playfair Display"','500 26px Manrope','700 26px Manrope'].map(f=>document.fonts.load(f))); }catch(e){}
  const W=1080, H=1350, c=document.createElement("canvas"); c.width=W; c.height=H; const g=c.getContext("2d");
  const bg=g.createLinearGradient(0,0,0,H); bg.addColorStop(0,"#1E1611"); bg.addColorStop(1,"#120D0A"); g.fillStyle=bg; g.fillRect(0,0,W,H);
  const glow=g.createRadialGradient(W*.72,H*.3,0,W*.72,H*.3,640); glow.addColorStop(0,"rgba(183,153,114,.22)"); glow.addColorStop(1,"rgba(183,153,114,0)"); g.fillStyle=glow; g.fillRect(0,0,W,H);
  g.strokeStyle="rgba(183,153,114,.45)"; g.lineWidth=2; g.strokeRect(40,40,W-80,H-80);
  g.fillStyle="#B79972"; g.font='700 24px Manrope'; g.textBaseline="alphabetic";
  g.fillText("K O K U   D N A", 96, 140);
  g.textAlign="right"; g.font='500 24px Manrope'; g.fillStyle="rgba(243,234,219,.6)"; g.fillText(new Date().toLocaleDateString("tr-TR"), W-96, 140); g.textAlign="left";
  g.fillStyle="#FFFFFF"; g.font='400 62px "Playfair Display", Georgia, serif';
  const words=prof.title.split(" "); let line="", y=230; words.forEach(w=>{ const t=line?line+" "+w:w; if(g.measureText(t).width>W-192){ g.fillText(line,96,y); y+=74; line=w; } else line=t; }); g.fillText(line,96,y);
  // radar
  const cx=W/2, cy=y+440, R=250, n=dna.length, pt=(i,r)=>{ const a=-Math.PI/2+i*2*Math.PI/n; return [cx+Math.cos(a)*r, cy+Math.sin(a)*r]; };
  g.strokeStyle="rgba(243,234,219,.16)"; g.lineWidth=1.5;
  [.25,.5,.75,1].forEach(f=>{ g.beginPath(); dna.forEach((_,i)=>{ const [x,yy]=pt(i,R*f); i?g.lineTo(x,yy):g.moveTo(x,yy); }); g.closePath(); g.stroke(); });
  dna.forEach((_,i)=>{ const [x,yy]=pt(i,R); g.beginPath(); g.moveTo(cx,cy); g.lineTo(x,yy); g.stroke(); });
  g.beginPath(); dna.forEach((d,i)=>{ const [x,yy]=pt(i,R*d.v/100); i?g.lineTo(x,yy):g.moveTo(x,yy); }); g.closePath();
  g.fillStyle="rgba(183,153,114,.32)"; g.fill(); g.strokeStyle="#D9BE93"; g.lineWidth=3; g.stroke();
  dna.forEach((d,i)=>{ const [x,yy]=pt(i,R*d.v/100); g.beginPath(); g.arc(x,yy,6,0,7); g.fillStyle="#F3EADB"; g.fill(); });
  g.textAlign="center"; dna.forEach((d,i)=>{ const [x,yy]=pt(i,R+52); g.fillStyle="#F3EADB"; g.font='600 26px Manrope'; g.fillText(d.l,x,yy); g.fillStyle="#B79972"; g.font='500 22px Manrope'; g.fillText(String(d.v),x,yy+30); });
  g.textAlign="left";
  let yy=cy+R+125;
  g.fillStyle="rgba(243,234,219,.55)"; g.font='600 20px Manrope'; g.fillText("ÖNE ÇIKAN NOTALAR",96,yy);
  g.fillStyle="#F3EADB"; g.font='italic 400 38px "Playfair Display", Georgia, serif'; g.fillText(L.notes.slice(0,4).join(" · "),96,yy+52);
  g.fillStyle="rgba(243,234,219,.5)"; g.font='500 20px Manrope';
  g.fillText("Temsili puanlar — kişisel koku testi değildir. Bağımsız konsept demo; Bysmell resmi içeriği değildir.",96,H-110);
  g.fillStyle="#F3EADB"; g.font='500 40px "Bodoni Moda", "Playfair Display", serif'; g.fillText("bySmell",96,H-60);
  return new Promise(res=>c.toBlob(res,"image/png"));
}
ACT["lab-png"] = async ()=>{
  const blob = await dnaPNG(); if(!blob) return;
  const file = new File([blob], "koku-dna-bysmell-demo.png", {type:"image/png"});
  try{ if(navigator.canShare && navigator.canShare({files:[file]})){ await navigator.share({files:[file], title:"Koku DNA kartım (demo)"}); return; } }catch(e){ if(e && e.name==="AbortError") return; }
  const a=document.createElement("a"); a.href=URL.createObjectURL(blob); a.download=file.name; document.body.appendChild(a); a.click(); setTimeout(()=>{ URL.revokeObjectURL(a.href); a.remove(); },1500);
  toast("Koku DNA kartı PNG olarak indirildi");
};

/* =================== ÜRÜN GALERİSİ =================== */
// Yalnızca var olan görseller kullanılır; aynı fotoğraftan büyütmeler ve konsept görseller açıkça etiketlenir.
function galViews(p){
  const f=photoFile(p), V=[];
  const crop=(file,pos,z,alt)=>`<span class="gcrop" style="--pos:${pos};--z:${z}">${imgTag(file,alt,{big:true,sizes:"(max-width:767px) 100vw, 55vw"})}</span>`;
  V.push({k:"on", t:"Ön görünüm", note:"Temsili konsept ürün fotoğrafı — gerçek Bysmell ürünü değildir.", html:productPhoto(p,{big:true,eager:true,sizes:"(max-width:767px) 100vw, 55vw"}), th:productPhoto(p,{sizes:"80px"})});
  if(p.slug==="ambre-lumiere"){
    if(hasImg("atelier-bottle")) V.push({k:"aci", t:"¾ açı", note:"Aynı şişe tasarımının farklı açıdan temsili konsept görseli.", html:`<span class="gflat">${imgTag("atelier-bottle",p.name+" — ¾ açı, temsili konsept görsel",{big:true,sizes:"(max-width:767px) 100vw, 55vw"})}</span>`, th:`<span class="gflat">${imgTag("atelier-bottle","",{sizes:"80px"})}</span>`});
    if(hasImg("hero-desktop")) V.push({k:"sahne", t:"Sahnede", note:"Kampanya sahnesi — temsili konsept görsel, gerçek mağaza veya ürün çekimi değildir.", html:crop("hero-desktop","59% 62%",1.9,p.name+" sahnede — temsili"), th:crop("hero-desktop","59% 62%",1.9,"")});
    if(hasImg("spray-top-open")) V.push({k:"atom", t:"Atomizer detayı", note:"Metal atomizer — temsili konsept detay görseli.", html:`<span class="gflat dark">${imgTag("spray-top-open","Atomizer detayı — temsili",{big:true,sizes:"(max-width:767px) 100vw, 55vw"})}</span>`, th:`<span class="gflat dark">${imgTag("spray-top-open","",{sizes:"80px"})}</span>`});
  }
  V.push({k:"kapak", t:"Yakın plan · kapak", note:"Aynı fotoğrafın yakınlaştırılmış bölümüdür; ayrı bir makro çekim değildir.", html:crop(f,"50% 24%",2.4,p.name+" kapak yakın plan"), th:crop(f,"50% 24%",2.4,"")});
  V.push({k:"cam", t:"Yakın plan · cam", note:"Aynı fotoğrafın yakınlaştırılmış bölümüdür; ayrı bir makro çekim değildir.", html:crop(f,"50% 58%",2.1,p.name+" cam ve logo yakın plan"), th:crop(f,"50% 58%",2.1,"")});
  return V;
}
function pdpGallery(p){
  const V=galViews(p), notes=[...p.notes.top,...p.notes.heart,...p.notes.base].map(n=>[n,noteImgKey(n)]).filter(x=>x[1]).filter((x,i,a)=>a.findIndex(y=>y[1]===x[1])===i);
  UI.gal={p:p.id, i:0};
  return `<div class="gal">
      <div class="main" id="gmain" data-act="zoom" role="button" tabindex="0" aria-label="Görseli yakınlaştır"><div class="zi" id="gzi">${V[0].html}</div><span class="hint">${ic("zoom")} Yakınlaştır</span></div>
      <p class="gnote" id="gnote">${V[0].note}</p>
      <div class="gthumbs" role="tablist" aria-label="Ürün görselleri">${V.map((v,i)=>`<button class="gth ${i?"":"on"}" role="tab" aria-controls="gmain" aria-selected="${!i}" data-act="gv" data-i="${i}" aria-label="${esc(v.t)}"><span class="im">${v.th}</span><span class="lb">${esc(v.t)}</span></button>`).join("")}</div>
      <div class="gmacro"><div class="eyebrow">Makro alanları</div>
        <div class="gm-row">
          <figure>${`<span class="gcrop" style="--pos:50% 22%;--z:3">${imgTag(photoFile(p),p.name+" kapak dokusu, yakın plan",{sizes:"(max-width:767px) 33vw, 18vw"})}</span>`}<figcaption>Kapak dokusu<small>Aynı fotoğraftan</small></figcaption></figure>
          <figure>${`<span class="gcrop" style="--pos:48% 62%;--z:2.6">${imgTag(photoFile(p),p.name+" cam yüzey, yakın plan",{sizes:"(max-width:767px) 33vw, 18vw"})}</span>`}<figcaption>Cam ve etiket<small>Aynı fotoğraftan</small></figcaption></figure>
          ${notes.length?notes.slice(0,1).map(([n,k])=>`<figure>${imgTag(k,n+" — temsili nota makrosu",{sizes:"(max-width:767px) 33vw, 18vw"})}<figcaption>${esc(n)} notası<small>Temsili nota görseli</small></figcaption></figure>`).join(""):`<figure>${familyPhoto(p.family,{sizes:"(max-width:767px) 33vw, 18vw"})}<figcaption>${famLabel(p.family)} ailesi<small>Atmosfer görseli, ürün değil</small></figcaption></figure>`}
        </div></div>
    </div>`;
}
ACT["gv"] = t=>{ const p=P(UI.gal&&UI.gal.p); if(!p) return; const V=galViews(p), i=+t.dataset.i, v=V[i]; if(!v) return;
  const z=$("#gzi"), m=$("#gmain"); m.classList.remove("zoom"); z.innerHTML=v.html; $("#gnote").textContent=v.note;
  $$(".gth").forEach((b,j)=>{ b.classList.toggle("on",j===i); b.setAttribute("aria-selected",j===i); }); };

/* =================== KARŞILAŞTIRMA =================== */
const CMP_MAX=3;
function cmpList(){ DB.compare = (DB.compare||[]).filter(id=>{ const p=P(id); return p&&p.published; }); return DB.compare; }
function cmpBtn(p, cls){ const on=cmpList().includes(p.id); return `<button class="cmpbtn ${cls||""} ${on?"on":""}" data-act="cmp" data-id="${p.id}" aria-pressed="${on}" aria-label="${esc(p.name)} karşılaştırmaya ${on?"eklendi":"ekle"}">${ic(on?"check":"layers")}<span>${on?"Karşılaştırmada":"Karşılaştır"}</span></button>`; }
function cmpBarHTML(){
  const L=cmpList(); if(!L.length) return "";
  return `<div class="cmpbar" role="region" aria-label="Karşılaştırma listesi"><div class="wrap cb-in">
    <div class="cb-items">${L.map(id=>{ const p=P(id); return `<span class="cb-it"><span class="im">${productPhoto(p,{sizes:"40px"})}</span><span class="nm">${esc(p.name)}</span><button data-act="cmp" data-id="${p.id}" aria-label="${esc(p.name)} karşılaştırmadan çıkar">${ic("x")}</button></span>`; }).join("")}${Array.from({length:CMP_MAX-L.length},()=>`<span class="cb-it empty">Boş</span>`).join("")}</div>
    <div class="cb-act"><button class="link light" data-act="cmp-clear">Temizle</button><a class="btn sm gold" href="#/karsilastir" ${L.length<2?'aria-disabled="true"':''}>Karşılaştır (${L.length})</a></div></div></div>`;
}
function cmpSync(){
  let el=$("#cmpbar-host"); if(!el){ el=document.createElement("div"); el.id="cmpbar-host"; document.body.appendChild(el); }
  el.innerHTML = curRoute().path==="/karsilastir" ? "" : cmpBarHTML();
  document.body.classList.toggle("has-cmp", !!el.innerHTML);
  $$('[data-act="cmp"].cmpbtn').forEach(b=>{ const on=cmpList().includes(b.dataset.id); b.classList.toggle("on",on); b.setAttribute("aria-pressed",on); b.innerHTML=`${ic(on?"check":"layers")}<span>${on?"Karşılaştırmada":"Karşılaştır"}</span>`; });
}
ACT["cmp"] = t=>{ const L=cmpList(), id=t.dataset.id;
  if(L.includes(id)) DB.compare=L.filter(x=>x!==id);
  else { if(L.length>=CMP_MAX){ toast(`En fazla ${CMP_MAX} ürün karşılaştırılabilir`,"info"); return; } DB.compare=[...L,id]; toast(`${P(id).name} karşılaştırmaya eklendi`); }
  save(); if(curRoute().path==="/karsilastir") route(); else cmpSync(); };
ACT["cmp-clear"] = ()=>{ DB.compare=[]; save(); if(curRoute().path==="/karsilastir") route(); else cmpSync(); };
on(/^\/karsilastir$/, ()=>{
  setMeta("Ürün karşılaştırma","En fazla üç parfümü notalar, karakter, hacim, kullanım anı ve fiyatla karşılaştırın (demo).");
  const L=cmpList().map(P);
  const head=`<div class="crumbs"><a href="#/">Ana sayfa</a><span>/</span><a href="#/parfumler">Parfümler</a><span>/</span><span>Karşılaştır</span></div><div class="sec-head"><div><div class="eyebrow">Karşılaştır</div><h1 style="font-size:clamp(34px,4vw,52px)">Yan yana, nota nota.</h1></div>${L.length?`<button class="link" data-act="cmp-clear">Listeyi temizle</button>`:""}</div>`;
  if(L.length<2) return `<section class="sec tight"><div class="wrap">${head}<div class="empty">${ic("layers")}<h4>${L.length?"Bir ürün daha ekleyin":"Karşılaştırma listeniz boş"}</h4><p class="muted small">Ürün kartlarındaki “Karşılaştır” düğmesiyle en fazla ${CMP_MAX} parfüm seçebilirsiniz.</p><a class="btn sm" href="#/parfumler">Parfümlere göz at</a></div></div></section>`;
  const prof=[["fresh","Ferahlık"],["sweet","Tatlılık"],["woody","Odunsuluk"],["spicy","Baharat"],["intensity","Yoğunluk"]];
  const OCC={gunluk:"Günlük",is:"İş",gece:"Gece",ozel:"Özel an"};
  const row=(label,fn,cls)=>`<tr class="${cls||""}"><th scope="row">${label}</th>${L.map(p=>`<td>${fn(p)}</td>`).join("")}${L.length<CMP_MAX?`<td class="add"></td>`:""}</tr>`;
  return `<section class="sec tight cmp"><div class="wrap">${head}
    <div class="tscroll cmp-scroll"><table class="cmp-t"><caption class="sr">Seçili parfümlerin karşılaştırması (temsili veriler)</caption>
      <thead><tr><td></td>${L.map(p=>`<th scope="col"><a class="im" href="#/urun/${p.slug}">${productPhoto(p,{sizes:"(max-width:767px) 40vw, 220px"})}</a><a class="nm" href="#/urun/${p.slug}">${esc(p.name)}</a><button class="x" data-act="cmp" data-id="${p.id}" aria-label="${esc(p.name)} listeden çıkar">${ic("x")}</button></th>`).join("")}${L.length<CMP_MAX?`<th class="add"><a href="#/parfumler" class="addbox">${ic("plus")}<span>Ürün ekle</span></a></th>`:""}</tr></thead>
      <tbody>
        ${row("Fiyat",p=>`<b>${fmtTL(minPrice(p))}</b>${p.variants.length>1?`<small> – ${fmtTL(Math.max(...p.variants.map(v=>v.price)))}</small>`:""}<small class="d">Demo fiyat</small>`)}
        ${row("Hacim",p=>p.variants.map(v=>`<span class="pill">${esc(volLabel(p,v))}</span>`).join(" "))}
        ${row("Aile · tür",p=>`${famLabel(p.family)} · ${CONC[p.conc]||p.conc}`)}
        ${row("Üst notalar",p=>esc(p.notes.top.join(", ")))}
        ${row("Orta notalar",p=>esc(p.notes.heart.join(", ")))}
        ${row("Alt notalar",p=>esc(p.notes.base.join(", ")))}
        ${row("Karakter",p=>`<div class="cprof">${prof.map(([k,l])=>`<div><span>${l}</span><i><b style="width:${p.profile[k]*10}%"></b></i><em>${p.profile[k]}</em></div>`).join("")}</div>`)}
        ${row("Kullanım anı",p=>(p.occasions||[]).map(o=>OCC[o]||o).join(" · "))}
        ${row("Mevsim",p=>(p.seasons||[]).map(s=>SEASONS[s]).join(" · "))}
        ${row("",p=>`<button class="btn sm block" data-act="add" data-id="${p.id}" data-ml="${p.variants[0].ml}">Sepete ekle</button>`,"cmp-buy")}
      </tbody></table></div>
    <p class="tiny muted" style="margin-top:14px">Notalar, karakter puanları, fiyat ve hacimler temsili demo verileridir.</p>
  </div></section>`;
});
