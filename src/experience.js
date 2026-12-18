/* ==========================================================
   İNTERAKTİF DENEYİM — sıkma simülasyonu, kaydırmaya bağlı
   anatomi bölümü, koku dünyaları, interaktif piramit.
   WebGL gerektirmez: katmanlı fotoğraf + Canvas 2D zerrecikler.
   Hareket azaltma / düşük güç / canvas yoksa statik alternatif.
   ========================================================== */
const XP = (()=>{
  const mq = s => window.matchMedia && matchMedia(s).matches;
  const reduce = () => mq("(prefers-reduced-motion: reduce)");
  const finePointer = () => mq("(hover:hover) and (pointer:fine)");
  const conn = navigator.connection || {};
  const lowPower = (navigator.hardwareConcurrency||8) <= 4 || (navigator.deviceMemory||8) <= 4 || !!conn.saveData;
  const canCanvas = (()=>{ try{ const c=document.createElement("canvas"); return !!(c.getContext && c.getContext("2d")); }catch(e){ return false; } })();
  const clamp = (v,a,b)=>Math.max(a,Math.min(b,v));
  const ease = { out:t=>1-Math.pow(1-t,3), inOut:t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2, back:t=>1+2.2*Math.pow(t-1,3)+1.2*Math.pow(t-1,2) };
  let cleanups = [];
  function on(el, ev, fn, opt){ el.addEventListener(ev, fn, opt); cleanups.push(()=>el.removeEventListener(ev, fn, opt)); }
  function destroy(){ cleanups.splice(0).forEach(f=>{ try{f();}catch(e){} }); }

  /* ---------- ortak: şişe katmanları ---------- */
  // Katman koordinatları (596×1123): kapak alt sınırı y=285, boyun üstü merkez x≈306
  const BOTTLE = {w:596, h:1123, nozzle:[0.355, 0.262]};
  function bottleHTML(cls){
    return `<div class="xbottle ${cls||''}">
      <img class="xb-body" src="${IMG_DIR}hero-bottle-body.webp" width="596" height="1123" alt="Ambre Lumière — temsili konsept ürün fotoğrafı" decoding="async" ${cls==='lazy'?'loading="lazy"':'fetchpriority="high"'}>
      <img class="xb-cap" src="${IMG_DIR}hero-bottle-cap.webp" width="596" height="1123" alt="" aria-hidden="true" decoding="async">
    </div>`;
  }

  /* ---------- Aerosol sis motoru (Canvas 2D) ----------
     Simli nokta yerine: geniş, düşük opaklıklı yumuşak damlacık bulutları.
     Arkadan ışık: ışık kaynağına yakın bölgeler daha aydınlık. Sis genişledikçe
     yoğunluk alanla ters orantılı azalır. Metin sütununa girmez (minX kırpması). */
  function soft(r, a){
    const c=document.createElement("canvas"); c.width=c.height=r*2; const g=c.getContext("2d");
    const gr=g.createRadialGradient(r,r,0,r,r,r);
    gr.addColorStop(0,`rgba(240,232,222,${a})`); gr.addColorStop(.4,`rgba(236,226,212,${a*.5})`); gr.addColorStop(.75,`rgba(230,218,202,${a*.14})`); gr.addColorStop(1,"rgba(230,218,202,0)");
    g.fillStyle=gr; g.fillRect(0,0,r*2,r*2); return c;
  }
  // Aerosol modeli: parçacıklar tam olarak atomizer deliğinden doğar; yarıçap kat edilen mesafeyle büyür,
  // opaklık mesafe ve yaşla üstel olarak düşer (koni şeklinde genişleyen, giderek şeffaflaşan ince sis).
  function Mist(canvas){
    const ctx = canvas.getContext("2d");
    const dpr = Math.min(window.devicePixelRatio||1, lowPower?1:1.5);
    const puff = soft(64, .85), drop = soft(6, .7);
    let W=0,H=0, P=[], raf=0, last=0, cfg={minX:0, light:{x:0,y:0}, L:260};
    function resize(){ const r=canvas.getBoundingClientRect(); W=r.width; H=r.height; canvas.width=Math.round(W*dpr); canvas.height=Math.round(H*dpr); ctx.setTransform(dpr,0,0,dpr,0,0); }
    let emitting=0;
    function burst(o){
      const mob = W<768, k = o.scale||1;
      cfg = {...o, L:(mob?150:240)*k};
      const t0=performance.now();
      const nPuff = lowPower? 220 : (mob? 360 : 700), nDrop = lowPower? 60 : (mob? 110 : 200);
      let ePuff=0, eDrop=0;
      const emit = now=>{
        const q = clamp((now-t0)/o.duration,0,1);
        const press = Math.sin(Math.PI*Math.min(1,q*1.1));            // basınç: hızla yükselir, söner
        const wp = Math.floor(nPuff*q)-ePuff, wd = Math.floor(nDrop*q)-eDrop; ePuff+=wp; eDrop+=wd;
        for(let i=0;i<wp+wd;i++){
          const isDrop = i>=wp;
          const half = isDrop? .07 : .13;                                // koni yarı açısı (~7° / ~13°)
          const a = o.dir + (Math.random()+Math.random()-1)*half;        // merkeze yoğun dağılım
          const sp = (isDrop? 950:820)*(0.6+Math.random()*.55)*(0.35+press*.8)*(mob?.72:1)*k;
          const f0=Math.random()*.018;                                       // kare içinde doğum anı: delikle sis arasında boşluk kalmaz
          P.push({ox:o.x, oy:o.y, x:o.x+Math.cos(a)*sp*f0, y:o.y+Math.sin(a)*sp*f0, vx:Math.cos(a)*sp, vy:Math.sin(a)*sp,
            r0: isDrop? (.35+Math.random()*.45) : (.8+Math.random()*1.2), kg: isDrop? .004 : (.14+Math.random()*.12),
            a: isDrop? (.05+Math.random()*.05) : (.042+Math.random()*.05), life:0, max: isDrop? (.5+Math.random()*.5) : (1.5+Math.random()*1.4),
            s: Math.random()*6.28, d:isDrop});
        }
        if(q<1) requestAnimationFrame(emit); else emitting--;
        if(!raf){ last=performance.now(); raf=requestAnimationFrame(tick); }
      };
      emitting++; requestAnimationFrame(emit);
    }
    function tick(now){
      const dt=Math.min(.04,(now-last)/1000); last=now;
      ctx.clearRect(0,0,W,H);
      ctx.save(); ctx.beginPath(); ctx.rect(cfg.minX,0,W-cfg.minX,H); ctx.clip();
      ctx.globalCompositeOperation="screen";
      const Lt=cfg.light, R2=Math.pow(Math.max(W,H)*.35,2), fadeW=80, Ld=cfg.L;
      for(let i=P.length-1;i>=0;i--){
        const p=P[i]; p.life+=dt; const t=p.life/p.max;
        if(t>=1){ P.splice(i,1); continue; }
        const drag=Math.exp(-(p.d?3.0:3.6)*dt); p.vx*=drag; p.vy*=drag;
        p.vy += (p.d? 40 : -6)*dt;                                        // damlacık hafifçe düşer, sis çok hafif yükselir
        const sl = Math.hypot(p.vx,p.vy);                                  // yavaşladıkça hava türbülansı baskınlaşır
        const turb = sl<160 ? 14 : 4;
        p.vx += Math.cos(p.s+p.life*1.2)*turb*dt; p.vy += Math.sin(p.s*1.7+p.life)*turb*dt;
        p.x+=p.vx*dt; p.y+=p.vy*dt;
        const dist = Math.hypot(p.x-p.ox, p.y-p.oy);
        const rad = p.r0 + dist*p.kg + (p.d?0:p.life*6);                  // mesafeyle genişleme + difüzyon
        const dx=p.x-Lt.x, dy=p.y-Lt.y, back=.45+.55*Math.exp(-(dx*dx+dy*dy)/R2);
        const lifeF = Math.pow(1-t,1.3);                                    // delikte anında görünür, yaşla söner
        const distF = Math.exp(-dist/Ld);                                  // uzaklaştıkça şeffaflaşır
        const edge = clamp((p.x-cfg.minX)/fadeW,0,1);
        ctx.globalAlpha = clamp(p.a*lifeF*distF*back*edge*(p.d?1:Math.min(3, 4/Math.sqrt(rad))),0,.5);
        const sz = rad*2.4; ctx.drawImage(p.d?drop:puff, p.x-sz/2, p.y-sz/2, sz, sz);
      }
      ctx.restore(); ctx.globalAlpha=1;
      if(P.length||emitting) raf=requestAnimationFrame(tick); else { raf=0; ctx.clearRect(0,0,W,H); }
    }
    resize();
    return {burst, resize, stop(){ cancelAnimationFrame(raf); raf=0; P=[]; emitting=0; ctx.clearRect(0,0,W,H); }};
  }

  /* ---------- 1) Hero: sahne, kamera, püskürtme ---------- */
  // Sahne fotoğraflarındaki Ambre Lumière atomizer çıkış noktası (görsel piksel koordinatı) ve sis yönü
  const SCENE = {
    d:{img:[1672,941], pos:[1,.5], nozzle:[1072,414], dir:-0.22, light:[1250,250]},
    m:{img:[1122,1402], pos:[.18,1], nozzle:[384,872], dir:-0.42, light:[760,520]}
  };
  // Katmanlı sahne: temiz zemin (kapaksız) + atomizer üst parçası (açık/basılı) + sahnenin kendi taş kapağı. Koordinatlar görsel pikselidir.
  const GEO = {
    d:{img:[1672,941], top:[861.43,338.38,290.16,114.58], cap:[887,294,208,130]},
    m:{img:[1122,1402], top:[143.17,782.92,294.06,116.12], cap:[162,729,227,151]}
  };
  const NOZ = {open:[.5282,.2370], press:[.5282,.3247]};   // atomizer deliği, üst parça içinde oransal
  function sceneMap(root){
    const mob = innerWidth<768, S = mob? SCENE.m : SCENE.d;
    const img = $(".xcam img", root), rb = root.getBoundingClientRect(), ib = img.getBoundingClientRect();
    const W=ib.width, H=ib.height;
    const op = getComputedStyle(img).objectPosition.split(" ").map(v=>parseFloat(v)/100);
    const sc = Math.max(W/S.img[0], H/S.img[1]), w=S.img[0]*sc, h=S.img[1]*sc;
    const ox=(ib.left-rb.left)+(W-w)*(isNaN(op[0])?S.pos[0]:op[0]), oy=(ib.top-rb.top)+(H-h)*(isNaN(op[1])?S.pos[1]:op[1]);
    const map = ([x,y])=>({x:ox+x*sc, y:oy+y*sc});
    return {S, map, sc};
  }
  function hero(){
    const root = $("#xhero"); if(!root) return;
    const cam = $(".xcam", root), canvas = $(".xmist", root), btns = $$("[data-spray]", root), notes = $$(".xnote", root), ctas = $$(".xcta", root), copy = $(".xcopy", root);
    const cta = {classList:{add:c=>ctas.forEach(x=>{x.classList.add(c); x.tabIndex=0;}), remove:c=>ctas.forEach(x=>x.classList.remove(c))}};
    const vid = $(".xvid", root), layers = $(".xlayers", root);
    const lOpen = $(".xl-open", root), lPress = $(".xl-press", root), lCap = $(".xl-cap", root);
    const mist = (canvas && canCanvas && !reduce() && !conn.saveData) ? Mist(canvas) : null;
    let busy=false, layered=false, timers=[];
    const T=(ms,fn)=>timers.push(setTimeout(fn,ms));
    cleanups.push(()=>{ timers.forEach(clearTimeout); timers=[]; });
    // katmanları fotoğrafın object-fit:cover yerleşimine oturt (kamera dönüşümünden bağımsız, .xcam koordinatı)
    function layout(){
      if(!layers) return;
      const G = innerWidth<768? GEO.m : GEO.d, pimg=$(".xplate img", root);
      const W=cam.offsetWidth, H=cam.offsetHeight, sc=Math.max(W/G.img[0], H/G.img[1]);
      const op=getComputedStyle(pimg).objectPosition.split(" ").map(v=>parseFloat(v)/100);
      const ox=(W-G.img[0]*sc)*op[0], oy=(H-G.img[1]*sc)*op[1];
      const put=(el,[x,y,w,h])=>{ Object.assign(el.style,{left:(ox+x*sc)+"px", top:(oy+y*sc)+"px", width:(w*sc)+"px", height:(h*sc)+"px"}); };
      put(lOpen,G.top); put(lPress,G.top); put(lCap,G.cap);
      const c=G.cap; cam.style.transformOrigin=(ox+(c[0]+c[2]/2)*sc)+"px "+(oy+(c[1]+c[3]*.9)*sc)+"px";
    }
    function nozzle(which){                                                 // ekrandaki gerçek atomizer deliği (kök koordinatı)
      const el = which==="press"? lPress : lOpen, r=el.getBoundingClientRect(), rb=root.getBoundingClientRect(), f=NOZ[which];
      return {x:r.left-rb.left+f[0]*r.width, y:r.top-rb.top+f[1]*r.height};
    }
    const place = ()=>{
      let n;
      if(layered){ layout(); n=nozzle("open"); }
      else { const m=sceneMap(root); n=m.map(m.S.nozzle); }
      root.style.setProperty("--nx", n.x+"px"); root.style.setProperty("--ny", n.y+"px"); if(mist) mist.resize();
    };
    if(layers){
      layout();
      Promise.all($$("img", layers).map(i=>i.decode? i.decode().catch(()=>{ throw 0; }) : Promise.resolve()))
        .then(()=>{ if(!root.isConnected) return; layered=true; root.classList.add("layered"); place(); })
        .catch(()=>{ layers.remove(); });
    }
    place(); on(window, "resize", place);
    if(finePointer() && !reduce()){
      let raf=0, tx=0, ty=0;
      on(root, "pointermove", e=>{ if(busy) return; const r=root.getBoundingClientRect(); tx=((e.clientX-r.left)/r.width-.5); ty=((e.clientY-r.top)/r.height-.5);
        if(!raf) raf=requestAnimationFrame(()=>{ raf=0; root.style.setProperty("--mx",(tx*-10).toFixed(1)+"px"); root.style.setProperty("--my",(ty*-6).toFixed(1)+"px"); }); });
    }
    cleanups.push(()=>{ mist&&mist.stop(); });
    const anim=(dur,fn,done)=>{ const s=performance.now(); const f=now=>{ const k=clamp((now-s)/dur,0,1); fn(k); if(k<1) requestAnimationFrame(f); else done&&done(); }; requestAnimationFrame(f); };
    const setZoom = z=>root.style.setProperty("--zoom", z.toFixed(4));
    const status = t=>{ const s=$("#x-status"); if(s) s.textContent=t; };
    function minXFor(nx){ return innerWidth<768 ? 0 : Math.min(copy.getBoundingClientRect().right - root.getBoundingClientRect().left + 24, nx - 60); }
    function play(){
      if(busy) return; busy=true;
      root.classList.remove("done"); root.classList.add("playing");
      btns.forEach(b=>{ b.disabled=true; b.setAttribute("aria-pressed","true"); });
      notes.forEach(n=>n.classList.remove("in")); cta.classList.remove("in");
      status("Görsel koku simülasyonu oynatılıyor.");
      const finish = ()=>{ busy=false; root.classList.remove("playing","capoff","press"); root.classList.add("done"); btns.forEach(b=>{ b.disabled=false; b.setAttribute("aria-pressed","false"); }); const l=$("[data-spray] span", root); if(l) l.textContent="Tekrar deneyimle"; status("Simülasyon tamamlandı. Öne çıkan notalar: amber, vanilya, sandal ağacı."); };
      if(reduce() || !mist){                                               // hareketsiz / düşük güç alternatifi
        root.classList.add("lit"); notes.forEach(n=>n.classList.add("in")); cta.classList.add("in"); finish(); return;
      }
      root.style.setProperty("--mx","0px"); root.style.setProperty("--my","0px");
      if(innerWidth<768){ const r=cam.getBoundingClientRect(); if(r.bottom>innerHeight-20) scrollBy({top:r.bottom-innerHeight+60, behavior:"smooth"}); }
      if(layered){
        const Z = innerWidth<768? 1.1 : 1.2;
        place();
        // 1) kamera şişeye yaklaşır
        anim(1000, k=>setZoom(1+(Z-1)*ease.inOut(k)));
        T(300, ()=>root.classList.add("lit"));
        // 2) taş kapak kalkar, metal atomizer görünür
        T(1050, ()=>root.classList.add("capoff"));
        // 3) atomizere basılır → gerçek delikten ince sis
        T(1950, ()=>{
          root.classList.add("press");
          const n = nozzle("press"), dir = innerWidth<768? -0.2 : -0.13;
          const sc = clamp(lPress.getBoundingClientRect().width/140, .7, 1.4);
          mist.burst({x:n.x, y:n.y, dir, duration:600, scale:sc, minX:minXFor(n.x), light:{x:n.x+140, y:n.y-70}});
          if(vid && vid.readyState>=2){ vid.currentTime=0; vid.play().catch(()=>{}); }
          root.classList.add("puff"); T(700, ()=>root.classList.remove("puff"));
        });
        T(2480, ()=>root.classList.remove("press"));                       // atomizer bırakılır
        // 4) notalar ve CTA
        notes.forEach((n,i)=>T(2700+(i%3)*240, ()=>n.classList.add("in")));
        T(3500, ()=>cta.classList.add("in"));
        // 5) kapak yerine oturur, kamera geri çekilir
        T(3800, ()=>root.classList.remove("capoff"));
        T(4550, ()=>anim(950, k=>setZoom(Z-(Z-1)*ease.inOut(k)), finish));
        return;
      }
      // katmanlar yoksa: sahne üzerinde sade sekans
      const m = sceneMap(root); const noz = m.map(m.S.nozzle);
      anim(900, k=>setZoom(1+ .07*ease.inOut(k)));
      T(350, ()=>root.classList.add("lit"));
      T(950, ()=>{ mist.burst({x:noz.x, y:noz.y, dir:m.S.dir, duration:520, minX:minXFor(noz.x), light:m.map(m.S.light)}); });
      notes.forEach((n,i)=>T(1900+(i%3)*240, ()=>n.classList.add("in")));
      T(2700, ()=>cta.classList.add("in"));
      T(3200, ()=>anim(900, k=>setZoom(1.07-.07*ease.inOut(k)), finish));
    }
    btns.forEach(b=>on(b, "click", play));
    const stage = $("[data-spray-hit]", root);
    if(stage){ on(stage, "click", play); on(stage, "keydown", e=>{ if(e.key==="Enter"||e.key===" "){ e.preventDefault(); play(); } }); }
  }

  /* ---------- 2) Kaydırmaya bağlı anatomi bölümü ---------- */
  function anatomy(){
    const sec = $("#xanat"); if(!sec) return;
    if(reduce()){ sec.classList.add("static"); return; }
    const capEl = $(".xb-cap", sec), stages = $$(".xa-stage", sec), layers = $$(".xa-layer", sec), bar = $(".xa-bar i", sec), btl = $(".xbottle", sec);
    let raf=0;
    const update = ()=>{ raf=0;
      const r = sec.getBoundingClientRect(), vh = innerHeight;
      const p = clamp((-r.top)/(r.height-vh), 0, 1);
      sec.style.setProperty("--p", p.toFixed(4));
      // kapak 0–0.18 arasında açılır
      const c = ease.out(clamp(p/0.18,0,1));
      const m=innerWidth<1024; capEl.style.transform = `translate(${(m?60:-70)*c}px,${(m?-40:-70)*c}px) rotate(${(m?14:-16)*c}deg)`;
      btl.style.transform = `translateY(${(p-.5)*-40}px) scale(${1-p*.06})`;
      const idx = p<.2? -1 : p<.47? 0 : p<.74? 1 : 2;
      if(sec.dataset.stage!==String(idx)) sec.dataset.stage = idx;
      stages.forEach((s,i)=>s.classList.toggle("on", i===idx));
      layers.forEach((l,i)=>{ const d=+l.dataset.depth; l.style.transform=`translate3d(0,${(p-.5)*d*-90}px,0) scale(1.08)`; l.classList.toggle("on", i===Math.max(0,idx)); });
      if(bar) bar.style.width = (p*100).toFixed(1)+"%";
    };
    const req = ()=>{ if(!raf) raf=requestAnimationFrame(update); };
    on(window, "scroll", req, {passive:true}); on(window, "resize", req);
    update();
  }

  /* ---------- 3) Koku dünyaları ---------- */
  const WORLDS = {
    odunsu:   {bg:"#1C1611", acc:"#B48A5E", mood:"Kuru sedir, sandal ağacı ve sıcak reçine."},
    ciceksi:  {bg:"#2A1D21", acc:"#E0B4B2", mood:"Beyaz çiçekler, gül yaprakları ve pudralı süsen."},
    oryantal: {bg:"#22150C", acc:"#D29A4E", mood:"Amber, vanilya ve altın rengi bir sıcaklık."},
    ferah:    {bg:"#14201D", acc:"#A9CFBE", mood:"Bergamot, limon kabuğu ve serin yeşil notalar."},
    meyvemsi: {bg:"#2A1714", acc:"#EB9A78", mood:"Olgun şeftali, armut ve kırmızı meyveler."},
    baharatli:{bg:"#251009", acc:"#D6743F", mood:"Safran, kakule ve tarçının canlı sıcaklığı."}
  };
  function worldProducts(f){
    const fam = pub().filter(p=>p.family===f && p.type!=="set");
    const rel = pub().filter(p=>p.family!==f && p.type!=="set" && allNotes(p).some(n=>noteFamily(n)===f));
    return [...fam, ...rel].slice(0,3);
  }
  function worldInner(f){
    const w = WORLDS[f], F = FAMILIES[f];
    return `<div class="xw-items">${worldProducts(f).map(p=>`<a class="xw-item" href="#/urun/${p.slug}"><span class="im">${productPhoto(p,{sizes:"(max-width:767px) 40vw, 14vw"})}</span><span class="nm">${esc(p.name)}</span><span class="pr">${fmtTL(minPrice(p))}’den</span></a>`).join("")}</div>
      <div class="xw-foot"><p>${esc(w.mood)}</p><a class="link" href="#/koku-ailesi/${f}">Tüm ${esc(F.label.toLowerCase())} kokular ${ic("arrow")}</a></div>`;
  }
  function worlds(){
    const sec = $("#xworlds"); if(!sec) return;
    const set = f=>{
      const w = WORLDS[f]; UI.world = f;
      sec.style.setProperty("--wbg", w.bg); sec.style.setProperty("--wacc", w.acc);
      $$(".xw-tab", sec).forEach(t=>{ const on=t.dataset.f===f; t.classList.toggle("on", on); t.setAttribute("aria-selected", on); t.tabIndex = on?0:-1; });
      $$(".xw-photo", sec).forEach(ph=>ph.classList.toggle("on", ph.dataset.f===f));
      const box = $(".xw-content", sec); box.classList.add("swap");
      setTimeout(()=>{ box.innerHTML = worldInner(f); box.classList.remove("swap"); }, reduce()?0:180);
    };
    $$(".xw-tab", sec).forEach(t=>{
      on(t, "click", ()=>set(t.dataset.f));
      on(t, "keydown", e=>{ const tabs=$$(".xw-tab", sec), i=tabs.indexOf(t); let j=-1;
        if(e.key==="ArrowDown"||e.key==="ArrowRight") j=(i+1)%tabs.length; if(e.key==="ArrowUp"||e.key==="ArrowLeft") j=(i-1+tabs.length)%tabs.length;
        if(j>=0){ e.preventDefault(); tabs[j].focus(); set(tabs[j].dataset.f); } });
    });
  }

  /* ---------- 4) Ürün sayfası: interaktif piramit ---------- */
  function pyramid(){
    const box = $("#xpyr"); if(!box) return;
    const show = k=>{
      $$(".xp-tier", box).forEach(b=>{ const on=b.dataset.k===k; b.classList.toggle("on", on); b.setAttribute("aria-selected", on); b.tabIndex = on?0:-1; });
      $$(".xp-panel", box).forEach(p=>{ const on=p.dataset.k===k; p.hidden=!on; if(on){ p.classList.remove("in"); void p.offsetWidth; p.classList.add("in"); } });
    };
    $$(".xp-tier", box).forEach(b=>{
      on(b, "click", ()=>show(b.dataset.k));
      on(b, "keydown", e=>{ const t=$$(".xp-tier", box), i=t.indexOf(b); let j=-1;
        if(e.key==="ArrowDown"||e.key==="ArrowRight") j=(i+1)%t.length; if(e.key==="ArrowUp"||e.key==="ArrowLeft") j=(i-1+t.length)%t.length;
        if(j>=0){ e.preventDefault(); t[j].focus(); show(t[j].dataset.k); } });
    });
    show("top");
  }

  /* ---------- hafif bölüm geçişleri (içerik JS'siz de görünür) ---------- */
  function reveals(){
    if(reduce() || !("IntersectionObserver" in window)) return;
    const els = $$("[data-rv]"); if(!els.length) return;
    const io = new IntersectionObserver(es=>es.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add("rv-in"); io.unobserve(e.target); } }), {rootMargin:"0px 0px -6% 0px", threshold:.01});
    els.forEach(el=>{ const r=el.getBoundingClientRect(); if(r.top>innerHeight){ el.classList.add("rv"); io.observe(el); } });
    cleanups.push(()=>io.disconnect());
  }

  function init(){ destroy(); hero(); anatomy(); worlds(); pyramid(); reveals(); }
  return {init, destroy, bottleHTML, worldInner, WORLDS, canCanvas};
})();
