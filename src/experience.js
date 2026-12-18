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

  /* ---------- zerrecik motoru (Canvas 2D, additive) ---------- */
  function sprite(r, rgb, a){
    const c=document.createElement("canvas"); c.width=c.height=r*2; const g=c.getContext("2d");
    const gr=g.createRadialGradient(r,r,0,r,r,r); gr.addColorStop(0,`rgba(${rgb},${a})`); gr.addColorStop(.45,`rgba(${rgb},${a*.35})`); gr.addColorStop(1,`rgba(${rgb},0)`);
    g.fillStyle=gr; g.fillRect(0,0,r*2,r*2); return c;
  }
  function Mist(canvas){
    const ctx = canvas.getContext("2d");
    const dpr = Math.min(window.devicePixelRatio||1, lowPower?1:1.75);
    const fine = sprite(8, "255,240,214", .95), haze = sprite(64, "255,220,176", .26), glint = sprite(14, "255,250,236", 1);
    let W=0,H=0, parts=[], hazes=[], raf=0, last=0, light={x:0,y:0};
    function resize(){ const r=canvas.getBoundingClientRect(); W=r.width; H=r.height; canvas.width=Math.round(W*dpr); canvas.height=Math.round(H*dpr); ctx.setTransform(dpr,0,0,dpr,0,0); }
    function burst(o){
      // o: {x,y,dir(rad),n,duration}
      light = o.light||light;
      const start = performance.now(); const n=o.n;
      const emit = now => {
        const k = clamp((now-start)/o.duration,0,1);
        const want = Math.floor(n*ease.out(k)) - (o._done||0); o._done=(o._done||0)+want;
        for(let i=0;i<want;i++){
          const spread = (Math.random()-.5)*(0.34 + Math.random()*0.34)*(1+k*.6);
          const a = o.dir + spread, sp = (520 + Math.random()*1100)*(1-k*.45);
          parts.push({x:o.x+(Math.random()-.5)*3, y:o.y+(Math.random()-.5)*3, vx:Math.cos(a)*sp, vy:Math.sin(a)*sp, r:.45+Math.pow(Math.random(),2.6)*2.3,
            life:0, max:1.1+Math.random()*1.9, seed:Math.random()*1000, g:Math.random()<.035});
        }
        if(k<1) requestAnimationFrame(emit);
      };
      requestAnimationFrame(emit);
      for(let i=0;i<(lowPower?14:34);i++){ const a=o.dir+(Math.random()-.5)*.6, d=80+Math.random()*420;
        hazes.push({x:o.x+Math.cos(a)*d*.25, y:o.y+Math.sin(a)*d*.25, tx:Math.cos(a)*d, ty:Math.sin(a)*d-30*Math.random(), s:.3+Math.random()*.5, life:0, max:2.2+Math.random()*1.6, delay:Math.random()*.5}); }
      if(!raf){ last=performance.now(); raf=requestAnimationFrame(tick); }
    }
    function tick(now){
      const dt = Math.min(.05,(now-last)/1000); last=now;
      ctx.clearRect(0,0,W,H);
      ctx.globalCompositeOperation="lighter";
      // haze (volumetrik sis)
      for(let i=hazes.length-1;i>=0;i--){ const h=hazes[i]; h.life+=dt; const t=(h.life-h.delay)/h.max; if(t>=1){hazes.splice(i,1);continue;} if(t<0) continue;
        const e=ease.out(clamp(t*1.3,0,1)); const s=(h.s+t*1.8)*150; const a=Math.sin(Math.PI*clamp(t,0,1))*.9;
        ctx.globalAlpha=a; ctx.drawImage(haze, h.x+h.tx*e-s/2, h.y+h.ty*e-s/2, s, s); }
      // ince zerrecikler
      for(let i=parts.length-1;i>=0;i--){
        const p=parts[i]; p.life+=dt; const t=p.life/p.max; if(t>=1||p.x<-40||p.y<-40||p.x>W+40||p.y>H+40){parts.splice(i,1);continue;}
        const drag=Math.exp(-2.7*dt); p.vx*=drag; p.vy*=drag;
        p.vy += (-14 + Math.sin(p.seed+p.life*2.1)*10)*dt;            // hafif yükselme + türbülans
        p.vx += Math.cos(p.seed*1.7+p.life*1.6)*12*dt;
        p.x+=p.vx*dt; p.y+=p.vy*dt;
        // ışıkla etkileşim: ışık kaynağına yakın zerrecikler parlar
        const dx=p.x-light.x, dy=p.y-light.y; const lit = .28 + .72*Math.exp(-(dx*dx+dy*dy)/(2*Math.pow(Math.max(W,H)*.32,2)));
        const fade = t<.08? t/.08 : 1-Math.pow((t-.08)/.92,1.6);
        const s = (p.r*2.2)*(1+t*.6);
        ctx.globalAlpha = clamp(fade*lit*(p.g?1:.85),0,1);
        ctx.drawImage(p.g?glint:fine, p.x-s*(p.g?2:1.2), p.y-s*(p.g?2:1.2), s*(p.g?4:2.4), s*(p.g?4:2.4));
      }
      ctx.globalAlpha=1; ctx.globalCompositeOperation="source-over";
      if(parts.length||hazes.length) raf=requestAnimationFrame(tick); else { raf=0; ctx.clearRect(0,0,W,H); }
    }
    resize();
    return {burst, resize, stop(){ cancelAnimationFrame(raf); raf=0; parts=[]; hazes=[]; ctx.clearRect(0,0,W,H); }};
  }

  /* ---------- 1) Hero: parallax + sıkma ---------- */
  function hero(){
    const root = $("#xhero"); if(!root) return;
    const stage = $(".xstage", root), bottle = $(".xbottle", stage), cap = $(".xb-cap", stage), canvas = $(".xmist", root);
    const btn = $("#x-spray"), notes = $$(".xnote", root), cta = $(".xcta", root);
    const mist = (canvas && canvas.getContext && !reduce() && !conn.saveData) ? Mist(canvas) : null;
    let busy = false, played = false;
    // parallax (yalnızca hassas işaretçi + hareket izni)
    let tx=0, ty=0, cx=0, cy=0, praf=0;
    const loop = ()=>{ cx+=(tx-cx)*.08; cy+=(ty-cy)*.08;
      root.style.setProperty("--rx", (cy*-5).toFixed(2)+"deg"); root.style.setProperty("--ry", (cx*7).toFixed(2)+"deg");
      root.style.setProperty("--px", (cx*14).toFixed(1)+"px"); root.style.setProperty("--py", (cy*10).toFixed(1)+"px");
      root.style.setProperty("--bgx", (cx*-18).toFixed(1)+"px"); root.style.setProperty("--bgy", (cy*-10).toFixed(1)+"px");
      praf = (Math.abs(tx-cx)+Math.abs(ty-cy))>.001 ? requestAnimationFrame(loop) : 0; };
    if(finePointer() && !reduce()){
      on(root, "pointermove", e=>{ const r=root.getBoundingClientRect(); tx=((e.clientX-r.left)/r.width-.5)*2; ty=((e.clientY-r.top)/r.height-.5)*2; if(!praf) praf=requestAnimationFrame(loop); });
      on(root, "pointerleave", ()=>{ tx=0; ty=0; if(!praf) praf=requestAnimationFrame(loop); });
    }
    if(mist){ on(window, "resize", ()=>mist.resize()); }
    cleanups.push(()=>{ cancelAnimationFrame(praf); mist&&mist.stop(); });

    function anim(dur, fn, done){ const s=performance.now(); const f=now=>{ const k=clamp((now-s)/dur,0,1); fn(k); if(k<1) requestAnimationFrame(f); else done&&done(); }; requestAnimationFrame(f); }
    function nozzle(){
      const br = bottle.getBoundingClientRect(), rr = root.getBoundingClientRect();
      return {x: br.left - rr.left + br.width*BOTTLE.nozzle[0], y: br.top - rr.top + br.height*BOTTLE.nozzle[1]};
    }
    function spray(){
      if(busy) return; busy = true; root.classList.add("spraying"); root.classList.remove("done");
      btn.setAttribute("aria-pressed","true"); btn.disabled = true;
      $("#x-status").textContent = "Görsel koku simülasyonu oynatılıyor.";
      notes.forEach(n=>n.classList.remove("in")); cta.classList.remove("in");
      if(reduce()){ // hareketsiz alternatif
        root.classList.add("lit"); notes.forEach(n=>n.classList.add("in")); cta.classList.add("in");
        busy=false; btn.disabled=false; root.classList.remove("spraying"); root.classList.add("done"); btn.querySelector("span").textContent="Tekrar deneyimle"; return;
      }
      // 1) kapak kalkar (mobilde metnin üstüne binmemesi için sağa)
      const CX = innerWidth<1024? 54 : -46, CY = innerWidth<1024? -64 : -118, CR = innerWidth<1024? 16 : -14;
      anim(520, k=>{ const e=ease.out(k); cap.style.transform=`translate(${CX*e}px,${CY*e}px) rotate(${CR*e}deg)`; });
      // 2) atomizer basma
      setTimeout(()=>anim(260, k=>{ const e=Math.sin(Math.PI*k); bottle.style.setProperty("--press", (e*7).toFixed(2)+"px"); }), 560);
      // 3) zerrecikler + ışık
      setTimeout(()=>{
        root.classList.add("lit");
        if(mist){ const o=nozzle(); const rr=root.getBoundingClientRect();
          mist.burst({x:o.x, y:o.y, dir:Math.PI*1.06, n: lowPower?500:(innerWidth<768?900:2200), duration:760, light:{x:rr.width*.78, y:rr.height*.08}}); }
      }, 640);
      // 4) notalar
      notes.forEach((n,i)=>setTimeout(()=>n.classList.add("in"), 1250+i*260));
      // 5) CTA + kapak geri
      setTimeout(()=>{ cta.classList.add("in"); }, 2350);
      setTimeout(()=>anim(620, k=>{ const e=1-ease.inOut(k); cap.style.transform=`translate(${CX*e}px,${CY*e}px) rotate(${CR*e}deg)`; }, ()=>{
        busy=false; btn.disabled=false; played=true; root.classList.remove("spraying"); root.classList.add("done");
        btn.querySelector("span").textContent="Tekrar deneyimle"; $("#x-status").textContent = "Simülasyon tamamlandı. Notalar: amber, vanilya, sandal ağacı.";
      }), 2700);
    }
    on(btn, "click", spray);
    on(stage, "click", spray);
    on(stage, "keydown", e=>{ if(e.key==="Enter"||e.key===" "){ e.preventDefault(); spray(); } });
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
