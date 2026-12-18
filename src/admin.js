/* ==========================================================
   YÖNETİM PANELİ (demo) — ürün, sipariş, mağaza, kampanya, içerik
   Demo erişim: herkese açık, gerçek yetkilendirme yoktur.
   ========================================================== */
UI.adm = {sample:true, osf:"", odf:"", oq:"", pq:"", pcat:"", ptab:"urunler"};
const ADM_NAV = [["", "Dashboard","chart"],["urunler","Ürünler","box"],["siparisler","Siparişler","bag"],["magazalar","Mağazalar","store"],["kampanyalar","Kampanyalar","tag"],["icerik","İçerik","file"]];
function admShell(sec, title, inner, actions){
  return `<div class="adm">
   <div class="adm-m-head"><button class="icon-btn" data-act="adm-menu" aria-label="Menü">${ic("menu")}</button><span class="logo" style="font-size:20px">bySmell<sup>®</sup></span><a class="icon-btn" href="#/" aria-label="Mağazaya dön">${ic("home")}</a></div>
   <aside id="adm-aside">${logo()}<div class="admsub">Yönetim paneli · demo</div>
     ${ADM_NAV.map(([k,l,i])=>`<a href="#/admin${k?"/"+k:""}" class="${sec===k?'on':''}">${ic(i)}${l}</a>`).join("")}
     <div class="sep"></div><a href="#/">${ic("home")}Mağazaya dön</a><a href="#" data-act="reset">${ic("refresh")}Demo verilerini sıfırla</a>
     <div class="foot">Demo erişim: herkese açık, gerçek yetkilendirme yoktur. Canlı sürümde rol bazlı giriş (yönetici, mağaza sorumlusu) kullanılır.</div></aside>
   <main><div class="top"><div><h1>${title}</h1><span class="note" style="margin-top:8px">${ic("info")} Demo verisi — değişiklikler bu tarayıcıda saklanır ve mağaza arayüzüne anında yansır</span></div><div style="display:flex;gap:10px;flex-wrap:wrap">${actions||""}</div></div>${inner}</main></div>`;
}
const storeName = id => (DB.stores.find(s=>s.id===id)||{}).name || id;
function admOrders(){ return DB.orders.filter(o=>UI.adm.sample || !o.sample); }

/* ---------- Dashboard ---------- */
on(/^\/admin$/, ()=>{
  setMeta("Yönetim Paneli");
  const all = admOrders(), valid = all.filter(o=>o.status!=="cancel");
  const sales = valid.reduce((a,o)=>a+o.total,0), cnt = valid.length, aov = cnt?sales/cnt:0;
  const testCnt = DB.orders.filter(o=>!o.sample).length;
  const byStore = {}; valid.forEach(o=>{ const k = o.delivery.method==="pickup"?storeName(o.delivery.storeId):"Online (merkez depo)"; byStore[k]=(byStore[k]||0)+o.total; });
  const maxS = Math.max(1,...Object.values(byStore));
  const perf = {}; valid.forEach(o=>o.items.forEach(i=>{ if(!i.pid) return; perf[i.pid]=perf[i.pid]||{q:0,r:0}; perf[i.pid].q+=i.qty; perf[i.pid].r+=i.qty*i.price; }));
  const perfL = Object.entries(perf).sort((a,b)=>b[1].r-a[1].r).slice(0,7); const maxP = Math.max(1,...perfL.map(x=>x[1].r));
  const low = []; DB.products.forEach(p=>p.variants.forEach(v=>{ const n=v.stock.depo||0; if(n<=3) low.push({p,v,n}); }));
  const days = [...Array(14)].map((_,i)=>{ const d=new Date(Date.now()-(13-i)*864e5); const key=d.toISOString().slice(0,10); return {l:d.toLocaleDateString("tr-TR",{day:"2-digit",month:"2-digit"}), v:valid.filter(o=>o.date.slice(0,10)===key).reduce((a,o)=>a+o.total,0), hl:i===13}; });
  return admShell("", "Dashboard", `
   <div class="kpis">
    <div class="kpi"><span>Toplam satış (demo)</span><b>${fmtTL(Math.round(sales))}</b><small>${UI.adm.sample?"Örnek + test siparişleri":"Yalnızca test siparişleri"}</small></div>
    <div class="kpi"><span>Sipariş sayısı</span><b>${cnt}</b><small>${all.length-cnt} iptal · ${testCnt} test siparişi</small></div>
    <div class="kpi"><span>Ortalama sepet</span><b>${fmtTL(Math.round(aov))}</b><small>İptaller hariç</small></div>
    <div class="kpi"><span>Mağazadan teslim</span><b>${valid.filter(o=>o.delivery.method==="pickup").length}</b><small>Click & collect siparişleri</small></div>
   </div>
   <div class="agrid"><div class="acard"><h3>Satışlar · son 14 gün</h3><div class="chart">${chartSVG(days)}</div></div>
    <div class="acard"><h3>Mağaza bazlı satışlar</h3>${Object.entries(byStore).sort((a,b)=>b[1]-a[1]).map(([k,v])=>`<div class="hbar"><span>${esc(k)}</span><div class="b"><i style="width:${v/maxS*100}%"></i></div><span style="text-align:right">${fmtTL(Math.round(v))}</span></div>`).join("")||`<p class="muted small">Veri yok</p>`}</div></div>
   <div class="agrid"><div class="acard"><h3>Son siparişler <a class="link" href="#/admin/siparisler">Tümü</a></h3><div class="tscroll"><table class="t"><thead><tr><th>No</th><th>Müşteri</th><th>Tarih</th><th>Durum</th><th>Tutar</th></tr></thead><tbody>${all.slice(0,7).map(o=>`<tr data-act="adm-order" data-no="${o.no}" style="cursor:pointer"><td>${o.no}${o.sample?' <span class="tiny muted">örnek</span>':' <span class="tag ok" style="padding:2px 6px">test</span>'}</td><td>${esc(o.customer.name)}</td><td>${fmtDate(o.date)}</td><td><span class="st ${STATUS_CLS[o.status]}">${STATUS[o.status]}</span></td><td>${fmtTL(o.total)}</td></tr>`).join("")}</tbody></table></div></div>
    <div class="acard"><h3>Düşük stok uyarıları <span class="tag ${low.length?'warn':'ok'}">${low.length}</span></h3>${low.slice(0,8).map(x=>`<div class="hbar" style="grid-template-columns:1fr auto auto"><a href="#" data-act="adm-pedit" data-id="${x.p.id}">${esc(x.p.name)} · ${x.v.ml} ml</a><span class="st ${x.n?'s-prep':'s-cancel'}">${x.n?x.n+" adet":"Tükendi"}</span></div>`).join("")||`<p class="muted small">Tüm ürünler yeterli stokta.</p>`}<p class="tiny muted" style="margin-top:10px">Merkez depo stoğu ≤ 3</p></div></div>
   <div class="acard"><h3>Ürün performansı (ciro)</h3>${perfL.map(([id,x])=>`<div class="hbar" style="grid-template-columns:180px 1fr 140px"><span>${esc((P(id)||{}).name||id)}</span><div class="b"><i style="width:${x.r/maxP*100}%;background:var(--gold)"></i></div><span style="text-align:right">${x.q} adet · ${fmtTL(Math.round(x.r))}</span></div>`).join("")}</div>`,
   `<label class="chk small"><input type="checkbox" data-ch="adm-sample" ${UI.adm.sample?"checked":""}> Örnek siparişleri dahil et</label>`);
});
CH["adm-sample"] = t=>{ UI.adm.sample=t.checked; route(); };
ACT["adm-menu"] = ()=>$("#adm-aside").classList.toggle("open");
ACT["adm-order"] = t=>{ const o=DB.orders.find(x=>x.no===t.dataset.no); openModal("Sipariş "+o.no, orderDetailHTML(o,true)); };
ACT["ord-status"] = t=>{ const o=DB.orders.find(x=>x.no===t.dataset.no); o.status=t.dataset.s; o.history=(o.history||[]).concat({s:o.status,d:new Date().toISOString()}); save(); toast(`${o.no} → ${STATUS[o.status]}`); openModal("Sipariş "+o.no, orderDetailHTML(o,true)); const y=scrollY; const keep=$("#modal").innerHTML; route(); scrollTo(0,y); openModal("Sipariş "+o.no, orderDetailHTML(o,true)); };

/* ---------- Ürünler ---------- */
on(/^\/admin\/urunler$/, ()=>{
  setMeta("Ürün yönetimi");
  const A = UI.adm;
  if(A.ptab==="kategoriler") return admShell("urunler","Ürünler", admPTabs()+`<div class="acard"><h3>Kategori açıklamaları</h3><form data-form="adm-cats" class="aform">${Object.entries(CATEGORIES).map(([k,c])=>`<div class="field full"><label>${c.label}</label><textarea name="${k}">${esc(DB.content.catDesc[k]||"")}</textarea></div>`).join("")}<div class="field full"><button class="btn sm" style="justify-self:start">Kaydet</button></div></form>
    <p class="small muted" style="margin-top:14px">Koku aileleri: ${Object.values(FAMILIES).map(f=>f.label).join(", ")} · Koleksiyonlar İçerik bölümünden yönetilir.</p></div>`);
  let list = DB.products.filter(p=>(!A.pq || norm(p.name+" "+p.code).includes(norm(A.pq))) && (!A.pcat || (A.pcat==="set"?p.type==="set":p.gender===A.pcat&&p.type!=="set")));
  return admShell("urunler","Ürünler", admPTabs()+`
   <div class="acard"><div style="display:flex;gap:10px;margin-bottom:14px;flex-wrap:wrap"><input class="mini-in" style="width:240px;height:40px" placeholder="Ürün ara…" value="${esc(A.pq)}" data-in="adm-pq"><select class="select" data-ch="adm-pcat"><option value="">Tüm kategoriler</option>${Object.entries(GENDERS).map(([k,l])=>`<option value="${k}" ${A.pcat===k?"selected":""}>${l}</option>`).join("")}<option value="set" ${A.pcat==="set"?"selected":""}>Hediye setleri</option></select><span class="small muted" style="align-self:center">${list.length} ürün</span></div>
   <div class="tscroll"><table class="t"><thead><tr><th></th><th>Ürün</th><th>Aile</th><th>Varyant · fiyat · depo stok</th><th>Yayında</th><th></th></tr></thead><tbody>
   ${list.map(p=>`<tr><td style="width:56px"><div class="athumb">${productPhoto(p)}</div></td>
     <td><b style="font-weight:500">${esc(p.name)}</b><div class="tiny muted">Nº ${p.code} · ${GENDERS[p.gender]}${p.type==="set"?" · Set":""}${!hasProductPhoto(p)?' · <span style="color:#B45309">Görsel yok</span>':""}</div></td><td>${famLabel(p.family)}</td>
     <td>${p.variants.map((v,i)=>`<div style="display:flex;gap:6px;align-items:center;margin:3px 0;white-space:nowrap"><span class="small" style="width:46px">${v.ml} ml</span><input class="mini-in" type="number" min="0" value="${v.price}" data-ch="adm-qp" data-id="${p.id}" data-i="${i}" aria-label="${esc(p.name)} ${v.ml} ml fiyat"><span class="tiny muted">TL</span><input class="mini-in" style="width:58px" type="number" min="0" value="${v.stock.depo||0}" data-ch="adm-qs" data-id="${p.id}" data-i="${i}" aria-label="${esc(p.name)} ${v.ml} ml depo stok"><span class="tiny muted">adet</span></div>`).join("")}</td>
     <td><label class="switch"><input type="checkbox" ${p.published?"checked":""} data-ch="adm-pub" data-id="${p.id}" aria-label="Yayında"><i></i></label></td>
     <td style="white-space:nowrap"><button class="btn ghost sm" data-act="adm-pedit" data-id="${p.id}">${ic("edit")} Düzenle</button> <a class="icon-btn" href="#/urun/${p.slug}" title="Mağazada gör" aria-label="Mağazada gör">${ic("eye")}</a> <button class="icon-btn" data-act="adm-pdel" data-id="${p.id}" title="Sil" aria-label="Sil">${ic("trash")}</button></td></tr>`).join("")}
   </tbody></table></div><p class="tiny muted" style="margin-top:12px">Fiyat ve stok alanlarındaki değişiklik alandan çıkınca kaydedilir. Mağaza bazlı stoklar “Düzenle” ekranında ve Mağazalar bölümünde.</p></div>`,
   `<button class="btn sm" data-act="adm-pedit" data-id="">${ic("plus")} Yeni ürün</button>`);
});
function admPTabs(){ return `<div class="atabs">${[["urunler","Ürün listesi"],["kategoriler","Kategori yönetimi"]].map(([k,l])=>`<button class="${UI.adm.ptab===k?'on':''}" data-act="adm-ptab" data-k="${k}">${l}</button>`).join("")}</div>`; }
ACT["adm-ptab"] = t=>{ UI.adm.ptab=t.dataset.k; route(); };
IN["adm-pq"] = t=>{ UI.adm.pq=t.value; clearTimeout(UI.adm._t); UI.adm._t=setTimeout(()=>{ route(); const i=$('[data-in="adm-pq"]'); if(i){ i.focus(); i.setSelectionRange(i.value.length,i.value.length);} },250); };
Object.assign(CH, {
  "adm-pcat": t=>{ UI.adm.pcat=t.value; route(); },
  "adm-qp": t=>{ const p=P(t.dataset.id); p.variants[+t.dataset.i].price=Math.max(0,+t.value||0); save(); toast(`${p.name} fiyatı güncellendi: ${fmtTL(p.variants[+t.dataset.i].price)}`); },
  "adm-qs": t=>{ const p=P(t.dataset.id); p.variants[+t.dataset.i].stock.depo=Math.max(0,Math.round(+t.value||0)); save(); toast(`${p.name} depo stoğu: ${p.variants[+t.dataset.i].stock.depo}`); },
  "adm-pub": t=>{ const p=P(t.dataset.id); p.published=t.checked; save(); toast(`${p.name} ${p.published?"yayına alındı":"yayından kaldırıldı"}`); }
});
FORMS["adm-cats"] = f=>{ Object.keys(CATEGORIES).forEach(k=>DB.content.catDesc[k]=f[k].value); save(); toast("Kategori açıklamaları kaydedildi"); };
ACT["adm-pdel"] = t=>{ const p=P(t.dataset.id); if(!confirm(`“${p.name}” silinsin mi? Bu işlem geri alınamaz (demo verisini sıfırlayarak geri getirebilirsiniz).`)) return; DB.products=DB.products.filter(x=>x.id!==p.id); DB.favs=DB.favs.filter(x=>x!==p.id); DB.cart.items=DB.cart.items.filter(i=>i.pid!==p.id); save(); updateBadges(); toast("Ürün silindi"); route(); };

const NOTE_LIST = Object.keys(NOTE_ART);
function productForm(p){
  const isNew = !p;
  p = p || {id:"", code:String(DB.products.length+1).padStart(2,"0"), name:"", gender:"unisex", family:"odunsu", conc:"EDP", intensity:"dengeli", type:"", notes:{top:[],heart:[],base:[]}, profile:{fresh:5,sweet:5,woody:5,spicy:5,intensity:5}, occasions:["gunluk"], seasons:["ilkbahar"], short:"", desc:"", variants:[{ml:50,price:1490,stock:{depo:10}}], isNew:true, published:false, img:{shape:"square",liquid:"#C9852F",cap:"gold",bg:["#EADBC3","#D2B996"]}};
  const stores = DB.stores;
  const sel = (n,o,v)=>`<select name="${n}" ${n.startsWith("img")?'data-ch="adm-img"':""}>${Object.entries(o).map(([k,l])=>`<option value="${k}" ${v===k?"selected":""}>${l}</option>`).join("")}</select>`;
  return `<form data-form="adm-product" class="aform" data-id="${p.id}">
   <div class="field full"><label>Görsel yönetimi</label><div class="pimg"><div class="th" id="pe-prev">${p.id?productPhoto(p):'<div class="ph"><span>Görsel yok</span></div>'}</div>
     <div style="display:grid;gap:10px;font-size:13px;color:#57534E"><span>${p.id&&hasImg(photoFile(p))&&!p.photoData?`Paket görseli: <code>images/bysmell/${photoFile(p)}.webp</code>`:p.photoData?"Panelden yüklenen görsel":"Bu ürün için görsel paketi dosyası yok; ürün yayına alınırsa boş görsel alanı gösterilir."}</span>
       <label class="btn ghost sm" style="justify-self:start;cursor:pointer">${ic("upload")} Görsel yükle (4:5)<input type="file" accept="image/*" data-ch="adm-upload" style="display:none"></label>
       ${p.photoData?`<button type="button" class="link" style="justify-self:start" data-act="adm-imgreset">Paket görseline dön</button>`:""}
       <span class="tiny">Demo: görsel tarayıcıda küçültülüp yalnızca bu cihazda saklanır. Canlı sürümde görsel depolama (CDN) ve WebP/AVIF dönüştürme kullanılır.</span><input type="hidden" name="photoData" value=""></div></div></div>
   <div class="field"><label>Ürün adı</label><input name="name" value="${esc(p.name)}" required></div>
   <div class="field"><label>Kod</label><input name="code" value="${esc(p.code)}" required></div>
   <div class="field"><label>Kategori</label>${sel("gender",GENDERS,p.gender)}</div>
   <div class="field"><label>Ürün tipi</label>${sel("type",{"":"Parfüm",set:"Hediye seti"},p.type||"")}</div>
   <div class="field"><label>Koku ailesi</label>${sel("family",Object.fromEntries(Object.entries(FAMILIES).map(([k,f])=>[k,f.label])),p.family)}</div>
   <div class="field"><label>Konsantrasyon</label>${sel("conc",CONC,p.conc)}</div>
   <div class="field"><label>Koku şiddeti</label>${sel("intensity",INTENSITY,p.intensity)}</div>
   <div class="field" style="display:flex;gap:24px;align-items:center;padding-top:22px"><label class="chk"><input type="checkbox" name="published" ${p.published?"checked":""}> Yayında</label><label class="chk"><input type="checkbox" name="isNew" ${p.isNew?"checked":""}> “Yeni” etiketi</label></div>
   <div class="field full"><label>Kısa açıklama</label><input name="short" value="${esc(p.short)}"></div>
   <div class="field full"><label>Ürün açıklaması</label><textarea name="desc">${esc(p.desc)}</textarea></div>
   <datalist id="notelist">${NOTE_LIST.map(n=>`<option value="${esc(n)}">`).join("")}</datalist>
   ${[["top","Üst notalar"],["heart","Orta notalar"],["base","Alt notalar"]].map(([k,l])=>`<div class="field ${k==="base"?"full":""}"><label>${l} (virgülle)</label><input name="n_${k}" value="${esc(p.notes[k].join(", "))}" list="notelist"></div>`).join("")}
   <div class="field full"><label>Koku profili (0–10, temsili)</label><div style="display:grid;grid-template-columns:repeat(5,1fr);gap:12px">${[["fresh","Ferahlık"],["sweet","Tatlılık"],["woody","Odunsuluk"],["spicy","Baharat"],["intensity","Yoğunluk"]].map(([k,l])=>`<label class="small" style="display:grid;gap:4px">${l} <output id="o_${k}">${p.profile[k]}</output><input type="range" min="0" max="10" name="pr_${k}" value="${p.profile[k]}" oninput="document.getElementById('o_${k}').textContent=this.value"></label>`).join("")}</div></div>
   <div class="field"><label>Kullanım zamanı</label><div style="display:flex;gap:14px;flex-wrap:wrap">${Object.entries(OCCASIONS).map(([k,l])=>`<label class="chk"><input type="checkbox" name="occ_${k}" ${p.occasions.includes(k)?"checked":""}> ${l}</label>`).join("")}</div></div>
   <div class="field"><label>Mevsim</label><div style="display:flex;gap:14px;flex-wrap:wrap">${Object.entries(SEASONS).map(([k,l])=>`<label class="chk"><input type="checkbox" name="sea_${k}" ${p.seasons.includes(k)?"checked":""}> ${l}</label>`).join("")}</div></div>
   <div class="field full"><label>Hacim varyantları · fiyat · stok (merkez depo + mağaza bazlı)</label>
     <div class="tscroll"><table class="t" id="var-tbl"><thead><tr><th>ml</th><th>Fiyat (TL)</th><th>Depo</th>${stores.map(s=>`<th>${esc(s.name)}${s.isTest?' <span class="tiny muted">(test)</span>':""}</th>`).join("")}<th></th></tr></thead><tbody>
     ${p.variants.map(v=>varRow(v,stores)).join("")}</tbody></table></div><button type="button" class="link" style="margin-top:10px;justify-self:start" data-act="adm-addvar">${ic("plus","")} Varyant ekle</button></div>
   <div class="field full" style="display:flex;gap:10px;justify-content:flex-end;flex-direction:row"><button type="button" class="btn ghost sm" data-act="close-modal">Vazgeç</button><button class="btn sm" type="submit">${isNew?"Ürünü oluştur":"Değişiklikleri kaydet"}</button></div>
  </form>`;
}
function varRow(v, stores){ return `<tr class="vrow"><td><input class="mini-in" style="width:64px" type="number" min="1" name="v_ml" value="${v.ml}"></td><td><input class="mini-in" type="number" min="0" name="v_price" value="${v.price}"></td><td><input class="mini-in" style="width:60px" type="number" min="0" name="v_depo" value="${v.stock.depo||0}"></td>${stores.map(s=>`<td><input class="mini-in" style="width:60px" type="number" min="0" name="v_s_${s.id}" value="${v.stock[s.id]||0}"></td>`).join("")}<td><button type="button" class="icon-btn" data-act="adm-delvar" aria-label="Varyantı sil">${ic("trash")}</button></td></tr>`; }
Object.assign(ACT, {
  "adm-pedit": t=>{ const p=t.dataset.id?P(t.dataset.id):null; openModal(p?`Ürünü düzenle · ${esc(p.name)}`:"Yeni ürün", productForm(p?clone(p):null), true); },
  "adm-addvar": ()=>{ const tb=$("#var-tbl tbody"); const tmp=document.createElement("tbody"); tmp.innerHTML=varRow({ml:100,price:1990,stock:{depo:0}}, DB.stores); tb.appendChild(tmp.firstElementChild); },
  "adm-delvar": t=>{ if($$("#var-tbl .vrow").length<=1){ toast("En az bir varyant gerekli","info"); return; } t.closest("tr").remove(); }
});
CH["adm-upload"] = t=>{ const file=t.files&&t.files[0]; if(!file) return; const rd=new FileReader(); rd.onload=()=>{ const im=new Image(); im.onload=()=>{ const W=560,H=700, c=document.createElement("canvas"); c.width=W; c.height=H; const g=c.getContext("2d"); const r=Math.max(W/im.width,H/im.height), w=im.width*r, h=im.height*r; g.drawImage(im,(W-w)/2,(H-h)/2,w,h); const url=c.toDataURL("image/webp",.82); const f=$('[data-form="adm-product"]'); f.photoData.value=url; $("#pe-prev").innerHTML=`<img src="${url}" alt="Önizleme">`; toast("Görsel hazır — kaydetmeyi unutmayın"); }; im.src=rd.result; }; rd.readAsDataURL(file); };
ACT["adm-imgreset"] = ()=>{ const f=$('[data-form="adm-product"]'); f.photoData.value="__reset"; $("#pe-prev").innerHTML='<div class="ph"><span>Paket görseli kullanılacak</span></div>'; };
FORMS["adm-product"] = f=>{
  const id = f.dataset.id; const name = f.name.value.trim();
  if(name.length<2){ toast("Ürün adı gerekli","info"); return; }
  const split = s => s.split(",").map(x=>x.trim()).filter(Boolean);
  const variants = $$("#var-tbl .vrow").map(r=>{ const g=n=>+(r.querySelector(`[name="${n}"]`).value)||0; const stock={depo:g("v_depo")}; DB.stores.forEach(s=>stock[s.id]=g("v_s_"+s.id)); return {ml:g("v_ml"), price:g("v_price"), stock}; }).filter(v=>v.ml>0);
  if(!variants.length){ toast("En az bir geçerli varyant girin","info"); return; }
  const data = { name, code:f.code.value.trim(), gender:f.gender.value, type:f.type.value||undefined, family:f.family.value, conc:f.conc.value, intensity:f.intensity.value,
    published:f.published.checked, isNew:f.isNew.checked, short:f.short.value.trim(), desc:f.desc.value.trim(),
    notes:{top:split(f.n_top.value), heart:split(f.n_heart.value), base:split(f.n_base.value)},
    profile:Object.fromEntries(["fresh","sweet","woody","spicy","intensity"].map(k=>[k,+f["pr_"+k].value])),
    occasions:Object.keys(OCCASIONS).filter(k=>f["occ_"+k].checked), seasons:Object.keys(SEASONS).filter(k=>f["sea_"+k].checked),
    variants:variants.sort((a,b)=>a.ml-b.ml) };
  if(f.photoData.value==="__reset") data.photoData = undefined; else if(f.photoData.value) data.photoData = f.photoData.value;
  if(data.type==="set" && variants.length===1) data.volLabel = (P(id)||{}).volLabel || variants[0].ml+" ml set";
  let slug = slugify(name); if(DB.products.some(x=>x.slug===slug && x.id!==id)) slug += "-"+data.code.toLowerCase();
  if(id){ const p=P(id); if(!p.photo && p.slug!==slug && hasImg(p.slug)) data.photo = p.slug; Object.assign(p, data, {slug}); if(!data.type) delete p.type; if(p.photoData===undefined) delete p.photoData; toast("Ürün kaydedildi — mağaza arayüzüne yansıdı"); }
  else { DB.products.push({...data, id:"u"+Date.now().toString(36), slug, created:today()}); toast(data.published?"Ürün oluşturuldu ve yayına alındı":"Ürün taslak olarak oluşturuldu"); }
  save(); closeModal(); route();
};

/* ---------- Siparişler ---------- */
on(/^\/admin\/siparisler$/, r=>{
  setMeta("Sipariş yönetimi");
  const A = UI.adm;
  let list = admOrders().filter(o=>(!A.osf||o.status===A.osf) && (!A.odf||o.delivery.method===A.odf) && (!A.oq || norm(o.no+" "+o.customer.name+" "+o.customer.email).includes(norm(A.oq))));
  if(r.q.no) later(()=>{ const o=DB.orders.find(x=>x.no===r.q.no); if(o) openModal("Sipariş "+o.no, orderDetailHTML(o,true)); });
  return admShell("siparisler","Siparişler", `<div class="acard">
   <div style="display:flex;gap:10px;margin-bottom:14px;flex-wrap:wrap;align-items:center"><input class="mini-in" style="width:220px;height:40px" placeholder="No, müşteri, e-posta…" value="${esc(A.oq)}" data-in="adm-oq">
    <select class="select" data-ch="adm-osf"><option value="">Tüm durumlar</option>${Object.entries(STATUS).map(([k,l])=>`<option value="${k}" ${A.osf===k?"selected":""}>${l}</option>`).join("")}</select>
    <select class="select" data-ch="adm-odf"><option value="">Tüm teslimatlar</option><option value="address" ${A.odf==="address"?"selected":""}>Adrese teslimat</option><option value="pickup" ${A.odf==="pickup"?"selected":""}>Mağazadan teslim</option></select>
    <label class="chk small"><input type="checkbox" data-ch="adm-sample" ${A.sample?"checked":""}> Örnek siparişler</label><span class="small muted">${list.length} sipariş</span></div>
   <div class="tscroll"><table class="t"><thead><tr><th>No</th><th>Tarih</th><th>Müşteri</th><th>Teslimat</th><th>Tutar</th><th>Durum</th><th></th></tr></thead><tbody>
   ${list.map(o=>`<tr><td><b style="font-weight:500">${o.no}</b>${o.sample?'<div class="tiny muted">örnek veri</div>':'<div><span class="tag ok" style="padding:2px 6px">test siparişi</span></div>'}</td><td>${fmtDate(o.date,true)}</td><td>${esc(o.customer.name)}<div class="tiny muted">${esc(o.customer.email)}</div></td>
     <td>${o.delivery.method==="pickup"?`${ic("store","")}`.replace("<svg",'<svg style="width:14px;display:inline;vertical-align:-2px"')+" "+esc(storeName(o.delivery.storeId)):o.delivery.method==="digital"?"Dijital":"Adrese · "+esc(o.delivery.city||"")}</td><td>${fmtTL(o.total)}</td>
     <td><select class="select" style="min-height:34px;padding:6px 30px 6px 10px;font-size:12px" data-ch="adm-ost" data-no="${o.no}" aria-label="Durum">${Object.entries(STATUS).map(([k,l])=>`<option value="${k}" ${o.status===k?"selected":""}>${l}</option>`).join("")}</select></td>
     <td><button class="btn ghost sm" data-act="adm-order" data-no="${o.no}">Detay</button></td></tr>`).join("")||`<tr><td colspan="7" class="muted">Sipariş bulunamadı.</td></tr>`}
   </tbody></table></div></div>`);
});
IN["adm-oq"] = t=>{ UI.adm.oq=t.value; clearTimeout(UI.adm._t); UI.adm._t=setTimeout(()=>{ route(); const i=$('[data-in="adm-oq"]'); if(i){i.focus(); i.setSelectionRange(i.value.length,i.value.length);} },250); };
Object.assign(CH, {
  "adm-osf": t=>{ UI.adm.osf=t.value; route(); }, "adm-odf": t=>{ UI.adm.odf=t.value; route(); },
  "adm-ost": t=>{ const o=DB.orders.find(x=>x.no===t.dataset.no); o.status=t.value; o.history=(o.history||[]).concat({s:o.status,d:new Date().toISOString()}); save(); toast(`${o.no} → ${STATUS[o.status]}`); }
});
ACT["ord-status"] = t=>{ const o=DB.orders.find(x=>x.no===t.dataset.no); o.status=t.dataset.s; o.history=(o.history||[]).concat({s:o.status,d:new Date().toISOString()}); save(); toast(`${o.no} → ${STATUS[o.status]}`); $("#modal .mb").innerHTML = orderDetailHTML(o,true); const sel=$(`[data-ch="adm-ost"][data-no="${o.no}"]`); if(sel) sel.value=o.status; };

/* ---------- Mağazalar ---------- */
on(/^\/admin\/magazalar$/, ()=>{
  setMeta("Mağaza yönetimi");
  return admShell("magazalar","Mağazalar", `<div class="acard"><div class="tscroll"><table class="t"><thead><tr><th>Mağaza</th><th>Konum</th><th>Durum</th><th>Saatler</th><th>Toplam stok</th><th>Mağaza siparişleri</th><th></th></tr></thead><tbody>
   ${DB.stores.map(s=>{ const stock=DB.products.reduce((a,p)=>a+p.variants.reduce((b,v)=>b+(v.stock[s.id]||0),0),0); const ord=DB.orders.filter(o=>o.delivery.method==="pickup"&&o.delivery.storeId===s.id).length;
     return `<tr><td><b style="font-weight:500">${esc(s.name)}</b><div>${s.isTest?'<span class="tag warn" style="padding:2px 8px">Test verisi</span>':s.verified?'<span class="tag ok" style="padding:2px 8px">Doğrulanmış</span>':'<span class="tag" style="padding:2px 8px">Yeni</span>'}</div></td><td>${esc(s.district)}, ${esc(s.city)}</td>
     <td><label class="switch"><input type="checkbox" ${s.active?"checked":""} data-ch="adm-sact" data-id="${s.id}" aria-label="Aktif"><i></i></label><div class="tiny muted">${s.active&&!s.isTest?"Sitede görünür":"Sitede gizli"}</div></td>
     <td class="small">${esc(s.hours.weekday)}</td><td>${stock}</td><td><button class="link" data-act="adm-sorders" data-id="${s.id}">${ord} sipariş</button></td>
     <td style="white-space:nowrap"><button class="btn ghost sm" data-act="adm-sedit" data-id="${s.id}">${ic("edit")} Düzenle</button> <button class="btn ghost sm" data-act="adm-sstock" data-id="${s.id}">${ic("box")} Stok</button></td></tr>`;}).join("")}
   </tbody></table></div>
   <p class="small muted" style="margin-top:14px">Yalnızca “Test verisi” işareti kaldırılmış ve aktif mağazalar müşteri arayüzünde (mağaza bulucu, ürün detayı, ödeme) listelenir. Test mağazaları gerçek lokasyon değildir.</p></div>`,
  `<button class="btn sm" data-act="adm-sedit" data-id="">${ic("plus")} Yeni mağaza</button>`);
});
function storeForm(s){
  const isNew=!s; s = s || {id:"", name:"", city:"İstanbul", district:"", address:"", phone:"", hours:{weekday:"10:00 – 22:00", sat:"10:00 – 22:00", sun:"12:00 – 20:00"}, isTest:true, active:false, x:50, y:50, maps:""};
  return `<form class="aform" data-form="adm-store" data-id="${s.id}">
   <div class="field full"><label>Mağaza adı</label><input name="name" value="${esc(s.name)}" required></div>
   <div class="field"><label>Şehir</label><input name="city" value="${esc(s.city)}" required></div><div class="field"><label>İlçe</label><input name="district" value="${esc(s.district)}" required></div>
   <div class="field full"><label>Adres</label><input name="address" value="${esc(s.address)}"></div>
   <div class="field"><label>Telefon</label><input name="phone" value="${esc(s.phone)}"></div><div class="field"><label>Yol tarifi bağlantısı</label><input name="maps" value="${esc(s.maps)}" placeholder="https://maps…"></div>
   <div class="field"><label>Hafta içi saatler</label><input name="h_weekday" value="${esc(s.hours.weekday)}"></div><div class="field"><label>Cumartesi</label><input name="h_sat" value="${esc(s.hours.sat)}"></div><div class="field"><label>Pazar</label><input name="h_sun" value="${esc(s.hours.sun)}"></div>
   <div class="field"><label>Harita konumu (x / y %)</label><div style="display:flex;gap:8px"><input name="x" type="number" min="5" max="95" value="${s.x}"><input name="y" type="number" min="5" max="95" value="${s.y}"></div></div>
   <div class="field full" style="display:flex;gap:24px;flex-direction:row;flex-wrap:wrap"><label class="chk"><input type="checkbox" name="active" ${s.active?"checked":""}> Aktif</label><label class="chk"><input type="checkbox" name="isTest" ${s.isTest?"checked":""}> Test verisi (müşteriye gösterilmez)</label></div>
   ${isNew?`<div class="field full notice">${ic("info")}<span>Yeni mağaza, ürün stokları 0 olarak oluşturulur. Gerçek bir lokasyon doğrulanana kadar “Test verisi” işaretli bırakın.</span></div>`:""}
   <div class="field full" style="display:flex;gap:10px;justify-content:flex-end;flex-direction:row"><button type="button" class="btn ghost sm" data-act="close-modal">Vazgeç</button>${!isNew&&s.id!=="esenyurt"?`<button type="button" class="btn ghost sm" data-act="adm-sdel" data-id="${s.id}">Sil</button>`:""}<button class="btn sm">Kaydet</button></div></form>`;
}
Object.assign(ACT, {
  "adm-sedit": t=>{ const s=DB.stores.find(x=>x.id===t.dataset.id); openModal(s?"Mağazayı düzenle":"Yeni mağaza", storeForm(s)); },
  "adm-sdel": t=>{ if(!confirm("Mağaza silinsin mi?")) return; DB.stores=DB.stores.filter(s=>s.id!==t.dataset.id); save(); closeModal(); toast("Mağaza silindi"); route(); },
  "adm-sstock": t=>{ const s=DB.stores.find(x=>x.id===t.dataset.id);
    openModal(`Stok · ${esc(s.name)}`, `<form data-form="adm-sstock" data-id="${s.id}"><p class="small muted" style="margin-bottom:14px">Mağaza bazlı stok tanımı. Merkez depo stoğu ayrı tutulur.</p><div class="tscroll"><table class="t"><thead><tr><th>Ürün</th><th>Varyantlar</th></tr></thead><tbody>${DB.products.map(p=>`<tr><td>${esc(p.name)}</td><td style="display:flex;gap:10px;flex-wrap:wrap">${p.variants.map((v,i)=>`<label class="small" style="display:flex;gap:6px;align-items:center">${v.ml} ml <input class="mini-in" style="width:60px" type="number" min="0" name="${p.id}__${i}" value="${v.stock[s.id]||0}"></label>`).join("")}</td></tr>`).join("")}</tbody></table></div><div style="display:flex;justify-content:flex-end;margin-top:16px"><button class="btn sm">Stokları kaydet</button></div></form>`, true); },
  "adm-sorders": t=>{ const s=DB.stores.find(x=>x.id===t.dataset.id); const os=DB.orders.filter(o=>o.delivery.method==="pickup"&&o.delivery.storeId===s.id);
    openModal(`Mağaza siparişleri · ${esc(s.name)}`, os.length?`<div class="tscroll"><table class="t"><thead><tr><th>No</th><th>Tarih</th><th>Müşteri</th><th>Tutar</th><th>Durum</th></tr></thead><tbody>${os.map(o=>`<tr data-act="adm-order" data-no="${o.no}" style="cursor:pointer"><td>${o.no}</td><td>${fmtDate(o.date)}</td><td>${esc(o.customer.name)}</td><td>${fmtTL(o.total)}</td><td><span class="st ${STATUS_CLS[o.status]}">${STATUS[o.status]}</span></td></tr>`).join("")}</tbody></table></div>`:`<p class="muted">Bu mağazaya ait mağazadan teslim siparişi yok.</p>`, true); }
});
CH["adm-sact"] = t=>{ const s=DB.stores.find(x=>x.id===t.dataset.id); s.active=t.checked; save(); toast(`${s.name} ${s.active?"aktif":"pasif"}${s.isTest?" (test verisi — müşteriye gösterilmez)":""}`); route(); };
FORMS["adm-store"] = f=>{
  const id=f.dataset.id;
  const d = {name:f.name.value.trim(), city:f.city.value.trim(), district:f.district.value.trim(), address:f.address.value.trim(), phone:f.phone.value.trim(), maps:f.maps.value.trim(), hours:{weekday:f.h_weekday.value, sat:f.h_sat.value, sun:f.h_sun.value}, x:+f.x.value||50, y:+f.y.value||50, active:f.active.checked, isTest:f.isTest.checked};
  if(!d.name||!d.city||!d.district){ toast("Ad, şehir ve ilçe zorunlu","info"); return; }
  if(id){ Object.assign(DB.stores.find(s=>s.id===id), d); }
  else { let nid=slugify(d.district||d.name); while(DB.stores.some(s=>s.id===nid)) nid+="-2"; DB.stores.push({...d, id:nid, hoursDemo:true}); DB.products.forEach(p=>p.variants.forEach(v=>v.stock[nid]=0)); }
  save(); closeModal(); toast("Mağaza kaydedildi"); route();
};
FORMS["adm-sstock"] = f=>{ const sid=f.dataset.id; DB.products.forEach(p=>p.variants.forEach((v,i)=>{ const el=f[`${p.id}__${i}`]; if(el) v.stock[sid]=Math.max(0,Math.round(+el.value||0)); })); save(); closeModal(); toast("Mağaza stokları kaydedildi"); route(); };

/* ---------- Kampanyalar ---------- */
on(/^\/admin\/kampanyalar$/, ()=>{
  setMeta("Kampanya yönetimi"); const t=today();
  return admShell("kampanyalar","Kampanyalar", `<div class="acard"><div class="tscroll"><table class="t"><thead><tr><th>Kod</th><th>İndirim</th><th>Min. sipariş</th><th>Tarih aralığı</th><th>Durum</th><th>Aktif</th><th></th></tr></thead><tbody>
   ${DB.coupons.map((c,i)=>{ const live=c.active&&(!c.start||t>=c.start)&&(!c.end||t<=c.end); return `<tr><td><b style="font-weight:700">${esc(c.code)}</b><div class="tiny muted">${esc(c.note||"")}</div></td><td>${c.type==="percent"?"%"+c.value:fmtTL(c.value)}</td><td>${fmtTL(c.min||0)}</td><td class="small">${c.start||"—"} → ${c.end||"—"}</td><td><span class="st ${live?'s-done':c.active?'s-prep':'s-cancel'}">${live?"Geçerli":c.active?"Tarih dışı":"Pasif"}</span></td>
   <td><label class="switch"><input type="checkbox" ${c.active?"checked":""} data-ch="adm-cact" data-i="${i}" aria-label="Aktif"><i></i></label></td><td style="white-space:nowrap"><button class="btn ghost sm" data-act="adm-cedit" data-i="${i}">${ic("edit")} Düzenle</button> <button class="icon-btn" data-act="adm-cdel" data-i="${i}" aria-label="Sil">${ic("trash")}</button></td></tr>`;}).join("")}
   </tbody></table></div><p class="small muted" style="margin-top:12px">Kuponlar sepet ve ödeme adımlarında anında doğrulanır (aktiflik, tarih aralığı, minimum tutar).</p></div>`,
   `<button class="btn sm" data-act="adm-cedit" data-i="">${ic("plus")} İndirim kodu oluştur</button>`);
});
function couponForm(c, i){
  c = c || {code:"", type:"percent", value:10, min:0, start:today(), end:"", active:true, note:""};
  return `<form class="aform" data-form="adm-coupon" data-i="${i}">
   <div class="field"><label>Kupon kodu</label><input name="code" value="${esc(c.code)}" required style="text-transform:uppercase"></div>
   <div class="field"><label>Açıklama</label><input name="note" value="${esc(c.note||"")}"></div>
   <div class="field"><label>İndirim tipi</label><select name="type"><option value="percent" ${c.type==="percent"?"selected":""}>Yüzde (%)</option><option value="fixed" ${c.type==="fixed"?"selected":""}>Sabit tutar (TL)</option></select></div>
   <div class="field"><label>İndirim oranı / tutarı</label><input name="value" type="number" min="1" value="${c.value}" required></div>
   <div class="field"><label>Başlangıç</label><input name="start" type="date" value="${c.start||""}"></div><div class="field"><label>Bitiş</label><input name="end" type="date" value="${c.end||""}"></div>
   <div class="field"><label>Minimum sipariş (TL)</label><input name="min" type="number" min="0" value="${c.min||0}"></div>
   <div class="field" style="padding-top:22px"><label class="chk"><input type="checkbox" name="active" ${c.active?"checked":""}> Aktif</label></div>
   <div class="field full" style="display:flex;gap:10px;justify-content:flex-end;flex-direction:row"><button type="button" class="btn ghost sm" data-act="close-modal">Vazgeç</button><button class="btn sm">Kaydet</button></div></form>`;
}
Object.assign(ACT, {
  "adm-cedit": t=>{ const i=t.dataset.i; openModal(i!==""?"Kuponu düzenle":"Yeni indirim kodu", couponForm(i!==""?DB.coupons[+i]:null, i)); },
  "adm-cdel": t=>{ if(!confirm("Kupon silinsin mi?")) return; DB.coupons.splice(+t.dataset.i,1); save(); toast("Kupon silindi"); route(); }
});
CH["adm-cact"] = t=>{ const c=DB.coupons[+t.dataset.i]; c.active=t.checked; save(); toast(`${c.code} ${c.active?"aktif":"pasif"}`); route(); };
FORMS["adm-coupon"] = f=>{
  const i=f.dataset.i; const c={code:f.code.value.trim().toUpperCase().replace(/\s/g,""), note:f.note.value.trim(), type:f.type.value, value:+f.value.value, start:f.start.value, end:f.end.value, min:+f.min.value||0, active:f.active.checked};
  if(!/^[A-Z0-9]{3,20}$/.test(c.code)){ toast("Kod 3–20 harf/rakam olmalı","info"); return; }
  if(c.type==="percent"&&(c.value<1||c.value>90)){ toast("Yüzde 1–90 arasında olmalı","info"); return; }
  if(c.end && c.start && c.end<c.start){ toast("Bitiş tarihi başlangıçtan önce olamaz","info"); return; }
  if(DB.coupons.some((x,j)=>x.code===c.code && String(j)!==String(i))){ toast("Bu kod zaten var","info"); return; }
  if(i!=="") DB.coupons[+i]=c; else DB.coupons.push(c);
  save(); closeModal(); toast("Kupon kaydedildi"); route();
};

/* ---------- İçerik ---------- */
on(/^\/admin\/icerik$/, ()=>{
  setMeta("İçerik yönetimi"); const c=DB.content;
  return admShell("icerik","İçerik", `
   <div class="agrid"><div class="acard"><h3>Ana sayfa kampanyası & marka hikâyesi</h3>
    <form class="aform" data-form="adm-content"><div class="field full"><label>Duyuru çubuğu</label><input name="announcement" value="${esc(c.announcement)}"></div>
     <div class="field full"><label>Hero üst başlık</label><input name="heroEyebrow" value="${esc(c.heroEyebrow)}"></div>
     <div class="field full"><label>Hero başlık</label><input name="heroTitle" value="${esc(c.heroTitle)}"></div>
     <div class="field full"><label>Hero alt metin</label><textarea name="heroText">${esc(c.heroText)}</textarea></div>
     <div class="field full"><label>Marka hikâyesi başlık</label><input name="storyTitle" value="${esc(c.storyTitle)}"></div>
     <div class="field full"><label>Marka hikâyesi metin</label><textarea name="storyText" style="min-height:130px">${esc(c.storyText)}</textarea></div>
     <div class="field full" style="flex-direction:row;display:flex;gap:10px"><button class="btn sm">Kaydet</button><a class="btn ghost sm" href="#/">Ana sayfada gör</a></div></form></div>
    <div class="acard"><h3>Banner yönetimi <button class="btn sm" data-act="adm-bedit" data-i="">${ic("plus")} Ekle</button></h3>
     ${(c.banners||[]).map((b,i)=>`<div style="border:1px solid var(--line);padding:14px;margin-bottom:10px;display:grid;gap:6px"><div style="display:flex;justify-content:space-between;gap:10px"><b style="font-weight:500">${esc(b.title)}</b><label class="switch"><input type="checkbox" ${b.active?"checked":""} data-ch="adm-bact" data-i="${i}" aria-label="Aktif"><i></i></label></div><span class="small muted">${esc(b.text)} · ${esc(b.link)}</span><div style="display:flex;gap:10px"><button class="link" data-act="adm-bedit" data-i="${i}">Düzenle</button><button class="link" data-act="adm-bdel" data-i="${i}">Sil</button></div></div>`).join("")||`<p class="muted small">Banner yok.</p>`}
    </div></div>
   <div class="acard"><h3>Koleksiyonlar <button class="btn sm" data-act="adm-coledit" data-i="">${ic("plus")} Koleksiyon ekle</button></h3>
    <div class="three">${c.collections.map((col,i)=>`<div style="border:1px solid var(--line);padding:16px;display:grid;gap:8px"><b class="serif" style="font-size:22px;font-weight:500">${esc(col.name)}</b><span class="small muted">${esc(col.desc)}</span><span class="tiny">${col.items.length} ürün: ${col.items.map(id=>esc((P(id)||{}).name||"")).filter(Boolean).join(", ")}</span><div style="display:flex;gap:10px"><button class="link" data-act="adm-coledit" data-i="${i}">Düzenle</button><button class="link" data-act="adm-coldel" data-i="${i}">Sil</button><a class="link" href="#/koleksiyon/${col.id}">Gör</a></div></div>`).join("")}</div></div>`);
});
FORMS["adm-content"] = f=>{ ["announcement","heroEyebrow","heroTitle","heroText","storyTitle","storyText"].forEach(k=>DB.content[k]=f[k].value); save(); renderChrome(); toast("İçerik kaydedildi — ana sayfaya yansıdı"); };
Object.assign(ACT, {
  "adm-bedit": t=>{ const i=t.dataset.i, b=i!==""?DB.content.banners[+i]:{title:"",text:"",link:"#/",active:true};
    openModal(i!==""?"Banner düzenle":"Yeni banner", `<form class="aform" data-form="adm-banner" data-i="${i}"><div class="field full"><label>Başlık</label><input name="title" value="${esc(b.title)}" required></div><div class="field full"><label>Metin</label><input name="text" value="${esc(b.text)}"></div><div class="field"><label>Bağlantı</label><input name="link" value="${esc(b.link)}"></div><div class="field" style="padding-top:22px"><label class="chk"><input type="checkbox" name="active" ${b.active?"checked":""}> Aktif</label></div><div class="field full"><button class="btn sm" style="justify-self:end">Kaydet</button></div></form>`); },
  "adm-bdel": t=>{ DB.content.banners.splice(+t.dataset.i,1); save(); route(); },
  "adm-coledit": t=>{ const i=t.dataset.i, c=i!==""?DB.content.collections[+i]:{id:"",name:"",desc:"",items:[]};
    openModal(i!==""?"Koleksiyonu düzenle":"Yeni koleksiyon", `<form class="aform" data-form="adm-col" data-i="${i}"><div class="field full"><label>Ad</label><input name="name" value="${esc(c.name)}" required></div><div class="field full"><label>Açıklama</label><textarea name="desc">${esc(c.desc)}</textarea></div><div class="field full"><label>Ürünler</label><div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(180px,1fr));gap:8px">${DB.products.map(p=>`<label class="chk"><input type="checkbox" name="it_${p.id}" ${c.items.includes(p.id)?"checked":""}> ${esc(p.name)}</label>`).join("")}</div></div><div class="field full"><button class="btn sm" style="justify-self:end">Kaydet</button></div></form>`, true); },
  "adm-coldel": t=>{ if(!confirm("Koleksiyon silinsin mi?")) return; DB.content.collections.splice(+t.dataset.i,1); save(); route(); }
});
CH["adm-bact"] = t=>{ DB.content.banners[+t.dataset.i].active=t.checked; save(); toast("Banner güncellendi"); };
FORMS["adm-banner"] = f=>{ const b={id:"b"+Date.now(), title:f.title.value.trim(), text:f.text.value.trim(), link:f.link.value.trim()||"#/", active:f.active.checked}; const i=f.dataset.i; if(i!=="") DB.content.banners[+i]={...DB.content.banners[+i],...b}; else DB.content.banners.push(b); save(); closeModal(); route(); };
FORMS["adm-col"] = f=>{ const i=f.dataset.i; const items=DB.products.filter(p=>f["it_"+p.id].checked).map(p=>p.id); const name=f.name.value.trim(); if(!name){toast("Ad gerekli","info");return;}
  if(i!==""){ Object.assign(DB.content.collections[+i], {name, desc:f.desc.value.trim(), items}); } else { let id=slugify(name); while(DB.content.collections.some(c=>c.id===id)) id+="-2"; DB.content.collections.push({id, name, desc:f.desc.value.trim(), items}); }
  save(); closeModal(); toast("Koleksiyon kaydedildi"); route(); };
