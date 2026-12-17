(function(){
  const root=document.documentElement;
  const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(!reduced) root.classList.add('js-anim'); else root.classList.add('reduced');
  const onMQ=(mq,cb)=>mq.addEventListener?mq.addEventListener('change',cb):mq.addListener(cb);

  /* ---------- 03 product tour ----------
     Each step frames one part of a real screen: the camera zooms to it and a spotlight marks it.
     Regions are in % of the screenshot. Text describes only what is on the screen. */
  const TOUR=[
    {t:'Home',d:'What needs you today',ic:'<path d="M3 10l7-6 7 6v7H3z"/>',st:[
      {r:[14,13,72,21],c:'Designs waiting for your approval, by brand and campaign.'},
      {r:[14,35,72,24],c:'Campaigns and Localiser: a planner becomes statics, stories, carousels and reels, and one master becomes every market’s version.'},
      {r:[14,61,72,36],c:'Recent work and where it stands: flagged, in review or still to make.'}]},
    {t:'Design review',d:'Check every design',ic:'<rect x="3" y="3" width="6" height="6" rx="1"/><rect x="11" y="3" width="6" height="6" rx="1"/><rect x="3" y="11" width="6" height="6" rx="1"/><rect x="11" y="11" width="6" height="6" rx="1"/>',st:[
      {r:[1,18,73,82],c:'Every design in the campaign in one view, filtered by status and size.'},
      {r:[75,18,24,81],c:'Each design shows its checks. Approve stays off until a problem is fixed.'},
      {r:[82,7,15,6],c:'Approve the designs that passed, in one go.'}]},
    {t:'Editor',d:'Make it right',ic:'<path d="M4 16l1-4 8-8 3 3-8 8z"/>',st:[
      {r:[0,5,13,17],c:'Pick a layer: photo, headline and copy, logo or location tag.'},
      {r:[24,6,44,92],c:'The selected text block is marked on the design as you edit.'},
      {r:[79,6,21,90],c:'Change the headline and copy, their size and colour.'}]}];
  const flat=[];TOUR.forEach((g,gi)=>g.st.forEach((x,si)=>flat.push({gi,si,...x})));
  const tourEl=document.getElementById('tour'),list=document.getElementById('tourList'),scr=[...document.querySelectorAll('#screens .screen')];
  list.innerHTML=TOUR.map((g,gi)=>'<div class="tg" data-g="'+gi+'"><button type="button" class="tg-h" data-g="'+gi+'"><span class="ic" aria-hidden="true"><svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round">'+g.ic+'</svg></span><span><b>'+g.t+'</b><small>'+g.d+'</small></span></button><ol>'+
    g.st.map((x,si)=>'<li><button type="button" class="ts" data-k="'+flat.findIndex(f=>f.gi===gi&&f.si===si)+'" data-n="'+(si+1)+'">'+x.c+'<span class="pr" aria-hidden="true"><i></i></span></button></li>').join('')+'</ol></div>').join('');
  const groups=[...list.querySelectorAll('.tg')],steps=[...list.querySelectorAll('.ts')];
  const track=document.getElementById('tourTrack'),N=flat.length;
  let tcur=-1;
  const narrowT=window.matchMedia('(max-width: 920px)');
  function frame(r){const [x,y,w,h]=r;const kw=narrowT.matches?.5:1;let s=Math.min(narrowT.matches?2.6:2.2,Math.max(1,.9/Math.max(w*kw/100,h/100)));
    let tx=w*s>96?2-x*s:50-(x+w/2)*s,ty=50-(y+h/2)*s;tx=Math.min(0,Math.max(100-100*s,tx));ty=Math.min(0,Math.max(100-100*s,ty));return {s,tx,ty}}
  function go(k){k=Math.max(0,Math.min(N-1,k));if(k===tcur)return;const f=flat[k];tcur=k;
    scr.forEach((el,i)=>el.classList.toggle('on',i===f.gi));
    const cam=scr[f.gi].querySelector('.cam'),spot=cam.querySelector('.spot'),{s,tx,ty}=frame(f.r);
    cam.style.setProperty('--s',s);cam.style.setProperty('--tx',tx+'%');cam.style.setProperty('--ty',ty+'%');
    spot.style.setProperty('--rx',f.r[0]+'%');spot.style.setProperty('--ry',f.r[1]+'%');spot.style.setProperty('--rw',f.r[2]+'%');spot.style.setProperty('--rh',f.r[3]+'%');spot.classList.add('show');
    groups.forEach((g,i)=>g.classList.toggle('on',i===f.gi));
    steps.forEach((b,i)=>{if(i===k)b.setAttribute('aria-current','step');else b.removeAttribute('aria-current');b.style.setProperty('--sp',i<k?1:0)});
    document.getElementById('tourTitle').textContent=TOUR[f.gi].t;document.getElementById('tourIdx').textContent=(k+1)+' / '+N;
    document.getElementById('tourCap').textContent=f.c}
  // scroll drives the tour: the section pins, and each stretch of scroll is one step
  const pinned=()=>root.classList.contains('js-anim');
  function prog(){const r=track.getBoundingClientRect(),pin=track.firstElementChild,span=track.offsetHeight-pin.offsetHeight;return span>0?Math.max(0,Math.min(1,-r.top/span)):0}
  let tick=false,live=false;
  function onS(){tick=false;if(!pinned())return;const p=prog()*N,k=Math.min(N-1,Math.floor(p));go(k);const b=steps[k];if(b)b.style.setProperty('--sp',(p-k).toFixed(3))}
  const reqT=()=>{if(live&&!tick){tick=true;requestAnimationFrame(onS)}};
  new IntersectionObserver(([e])=>{live=e.isIntersecting;if(live)reqT()},{rootMargin:'100px 0px'}).observe(track);
  addEventListener('scroll',reqT,{passive:true});addEventListener('resize',()=>{const k=tcur;tcur=-1;go(Math.max(0,k));reqT()});
  function toStep(k){k=Math.max(0,Math.min(N-1,k));if(!pinned()){go(k);return}
    const pin=track.firstElementChild,span=track.offsetHeight-pin.offsetHeight,top=track.getBoundingClientRect().top+scrollY;
    scrollTo({top:top+span*((k+.5)/N),behavior:'smooth'})}
  steps.forEach(b=>b.addEventListener('click',()=>toStep(+b.dataset.k)));
  list.querySelectorAll('.tg-h').forEach(b=>b.addEventListener('click',()=>toStep(flat.findIndex(f=>f.gi===+b.dataset.g))));
  document.getElementById('tourPrev').addEventListener('click',()=>toStep(tcur-1));
  document.getElementById('tourNext').addEventListener('click',()=>toStep(tcur+1));
  go(0);
  // load all three screens as the section approaches, so nothing pops in mid-tour
  new IntersectionObserver((es,o)=>{if(es[0].isIntersecting){scr.forEach(x=>{const i=x.querySelector('img');if(i.loading)i.loading='eager'});o.disconnect()}},{rootMargin:'800px 0px'}).observe(track);

  /* outputs belt */
  const OUT=[[8,'Lumen Optics','Post'],[1,'Halden Coffee','Post'],[2,'Forma Studio','Reel'],[4,'Crumb & Co.','Story',1],[3,'Ledgerly','Post'],[5,'Oaktree Living','Post'],[6,'Bright Avenue Dental','Post'],[7,'Swift Parcel','Reel'],[9,'Halden Coffee','Post']];
  const belt=document.getElementById('belt');
  const fig=o=>'<figure class="'+(o[3]?'tall':'')+'"><div class="art"><img src="/embark-plus/img/creative-'+o[0]+'.webp" alt="Sample '+o[2].toLowerCase()+' for '+o[1]+'" loading="lazy" decoding="async" width="600" height="'+(o[3]?1067:750)+'"></div><figcaption><span>'+o[2]+'</span>'+o[1]+'</figcaption></figure>';
  belt.innerHTML=OUT.map(fig).join('')+(reduced?'':OUT.map(fig).join('').replace(/<figure/g,'<figure aria-hidden="true"'));
  const mq=belt.parentElement,bb=document.getElementById('beltBtn');
  if(reduced){bb.hidden=true;mq.classList.add('static')}
  bb.addEventListener('click',()=>{const p=!mq.classList.contains('paused');mq.classList.toggle('paused',p);bb.setAttribute('aria-pressed',String(p));bb.textContent=p?'Play':'Pause'});
  new IntersectionObserver(([e])=>{belt.style.animationPlayState=e.isIntersecting?'':'paused'}).observe(mq);
  /* ---------- 03b overview video ----------
     Put the final MP4 next to index.html (or a full URL) in VIDEO_SRC. Until then the player says the video is on its way. */
  const VIDEO_SRC='/video/embark-plus-overview.mp4';
  const player=document.getElementById('player'),playBtn=document.getElementById('playBtn');
  playBtn.addEventListener('click',()=>{
    if(!VIDEO_SRC){if(!player.querySelector('.soon')){const n=document.createElement('span');n.className='soon';n.setAttribute('role','status');n.textContent='Video coming soon';player.appendChild(n);setTimeout(()=>n.remove(),2600)}return}
    const v=document.createElement('video');v.src=VIDEO_SRC;v.poster='/embark-plus/img/video-poster.webp';v.controls=true;v.playsInline=true;v.autoplay=true;v.setAttribute('aria-label','Embark+ overview video');
    player.appendChild(v);playBtn.hidden=true;v.focus();v.play().catch(()=>{})});

  /* ---------- 04 brand assets: photo + brand = branded set ---------- */
  const BR=[
    {raw:'raw-coffee',title:'One product photo. A set of branded creatives.',
     kit:[['Logo','HALDEN',"font-family:'Archivo Variable';letter-spacing:.22em;font-weight:800"],['Colours',['#1E3A2F','#E7B75F','#F3EBDD','#111111']],['Type','Ethiopia Guji',"font-family:'Fraunces',serif"],['Offer','New roast, 250 G']],
     vars:[['h-post','Post 4:5','r45'],['h-story','Story 9:16','r916'],['h-square','Post 1:1','r11'],['h-post-ar','Arabic 4:5','r45']]},
    {raw:'raw-glasses',title:'One studio shot. Every placement.',
     kit:[['Logo','LUMEN OPTICS',"font-family:'Archivo Variable';letter-spacing:.18em;font-weight:600;font-size:12px"],['Colours',['#111111','#E2A24A','#EDE8E0','#2F5A47']],['Type','Frames for every face',"font-family:'Fraunces',serif;font-style:italic"],['Offer','Free eye test']],
     vars:[['l-post','Post 4:5','r45'],['l-story','Story 9:16','r916'],['l-post-ar','Arabic 4:5','r45']]},
    {raw:'raw-sofa',title:'One room shot. A full weekend campaign.',
     kit:[['Logo','OAKTREE LIVING',"font-family:'Archivo Variable';letter-spacing:.16em;font-weight:700;font-size:12px"],['Colours',['#C2603A','#EADFCF','#FFFFFF','#3B2618']],['Type','The Weekend Sale',"font-family:'Fraunces',serif"],['Offer','Up to 30% off']],
     vars:[['o-post','Post 4:5','r45'],['o-story','Story 9:16','r916'],['o-car1','Carousel 1/3','r11'],['o-car2','Carousel 2/3','r11']]}];
  const CMP=[['h-raw','h-post'],['l-raw','l-post'],['o-raw','o-post']];
  const cmp=document.getElementById('compare'),rng=document.getElementById('cmpRange');
  rng.addEventListener('input',()=>cmp.style.setProperty('--pos',rng.value+'%'));
  let cmpIv=null,cmpSeen=false;const stopSweep=()=>{clearInterval(cmpIv);cmpIv=null};
  ['pointerdown','keydown','touchstart'].forEach(ev=>rng.addEventListener(ev,stopSweep,{passive:true}));
  function sweep(){stopSweep();if(reduced){rng.value=50;cmp.style.setProperty('--pos','50%');return}let v=8;rng.value=v;cmp.style.setProperty('--pos','8%');cmpIv=setInterval(()=>{v=Math.min(50,v+2.2);rng.value=v;cmp.style.setProperty('--pos',v+'%');if(v>=50)stopSweep()},16)}
  new IntersectionObserver((es,o)=>{es.forEach(e=>{if(e.isIntersecting){cmpSeen=true;sweep();o.disconnect()}})},{threshold:.35}).observe(cmp);
  const bx=document.getElementById('bx'),kitEl=document.getElementById('bxKit'),setEl=document.getElementById('bxSet');
  let curBrand=0,bxSeen=false;
  function setBrand(i){const b=BR[i];curBrand=i;
    document.querySelectorAll('#brandTabs .pill-btn').forEach((t,j)=>t.setAttribute('aria-pressed',String(j===i)));
    document.getElementById('baTitle').textContent=b.title;
    document.getElementById('bxRaw').src='/embark-plus/img/gal/'+b.raw+'.webp';
    document.getElementById('cmpBefore').src='/embark-plus/img/gal/'+CMP[i][0]+'.webp';document.getElementById('cmpAfter').src='/embark-plus/img/gal/'+CMP[i][1]+'.webp';if(cmpSeen)sweep();
    const k=b.kit;kitEl.style.background=k[1][1][2];
    kitEl.innerHTML='<span class="wm" style="'+k[0][2]+';color:'+k[1][1][0]+'">'+k[0][1]+'</span><span class="swc">'+k[1][1].map(c=>'<i style="background:'+c+'"></i>').join('')+'</span><span class="aa" style="'+k[2][2]+';color:'+k[1][1][0]+'">Aa</span>';
    kitEl.setAttribute('aria-label','Brand kit: logo, colours and type');
    setEl.innerHTML=b.vars.map((v,j)=>'<figure class="'+v[2]+'" style="transition-delay:'+(.75+j*.13)+'s"><span class="v"><img src="/embark-plus/img/gal/'+v[0]+'.webp" alt="'+v[1]+' for this brand" decoding="async"></span><figcaption>'+v[1]+'</figcaption></figure>').join('');
    document.getElementById('bxN').textContent=b.vars.length;
    if(bxSeen&&!reduced){bx.classList.remove('dealt');void bx.offsetWidth;requestAnimationFrame(()=>bx.classList.add('dealt'))}}
  document.querySelectorAll('#brandTabs .pill-btn').forEach((t,i)=>t.addEventListener('click',()=>setBrand(i)));
  setBrand(0);
  if(reduced)bx.classList.add('dealt');
  else new IntersectionObserver((es,o)=>{es.forEach(e=>{if(e.isIntersecting){bxSeen=true;bx.classList.add('dealt');o.disconnect()}})},{threshold:.3}).observe(bx);

  /* ---------- 04b versus ---------- */
  const vsEl=document.getElementById('versus');
  if(reduced)vsEl.classList.add('in');else new IntersectionObserver((es,o)=>{es.forEach(e=>{if(e.isIntersecting){vsEl.classList.add('in');o.disconnect()}})},{threshold:.3}).observe(vsEl.querySelector('.vs-grid'));

  /* ---------- 05 workflow ---------- */
  const ST=[
    {t:'Bring your brand assets',d:'Upload your logos, brand guidelines, product images, videos and other media. You can also connect supported sources.',tag:'Illustration',ill:true,vis:'upload'},
    {t:'Get your brand set up',d:'Brand setup is handled during onboarding.',tag:'Illustration',ill:true,vis:'kit'},
    {t:'Create your content',d:'Produce marketing and social media creatives using your own brand assets.',tag:'Embark+ screens',vis:'create'},
    {t:'Review and edit',d:'Review your content and make edits directly inside the platform.',tag:'Embark+ editor',vis:'edit'},
    {t:'Approve and receive',d:'Review and approve the finished content before delivery.',tag:'Embark+ design review',vis:'approve'}];
  const VIS={
    upload:'<div class="ill"><div class="drop"><div class="hd"><b>Brand assets</b><span>Uploads and connected sources</span></div><div class="files">'+
      [['<img src="/embark-plus/img/gal/raw-coffee.webp" alt="">','Product photography','24 images'],['MP4','Roastery video','0:42'],['SVG','Halden logo','Primary and mono'],['PDF','Brand guidelines','12 pages'],['<img src="/embark-plus/img/gal/raw-coffee.webp" alt="" style="object-position:20% 70%">','Cup and table shots','9 images'],['JPG','Packaging scans','6 files']]
      .map((f,i)=>'<div class="file" style="transition-delay:'+(i*120)+'ms"><span class="ic">'+f[0]+'</span><span>'+f[1]+'<small>'+f[2]+'</small></span></div>').join('')+'</div></div></div>',
    kit:'<div class="ill"><div class="kit"><div class="row"><small>Logo</small><div class="logo-w">HALDEN<span>COFFEE ROASTERS</span></div></div>'+
      '<div class="row"><small>Colours</small><div class="swc"><i style="background:#1E3A2F"></i><i style="background:#E7B75F"></i><i style="background:#F3EBDD"></i><i style="background:#111"></i></div></div>'+
      '<div class="row"><small>Type</small><div class="ty">Ethiopia Guji<span>Archivo for headlines and offers</span></div></div>'+
      '<div class="row"><small>Product library</small><div class="lib"><img src="/embark-plus/img/gal/raw-coffee.webp" alt=""><img src="/embark-plus/img/gal/raw-coffee.webp" alt="" style="object-position:20% 70%"><img src="/embark-plus/img/gal/raw-coffee.webp" alt="" style="object-position:80% 70%"></div></div>'+
      '<div class="who"><span>OA</span>Set up with you during onboarding</div></div></div>',
    create:'<div class="shot on" data-k="0"><img src="/embark-plus/img/screen-newc.webp" alt="Embark+ new campaign: a planner file uploaded and read into creatives and markets" loading="lazy"></div>'+
      '<div class="shot" data-k="1"><img src="/embark-plus/img/screen-brief.webp" alt="Embark+ brief: each creative with its format, product, hook and market" loading="lazy"></div>'+
      '<div class="shot" data-k="2"><img src="/embark-plus/img/screen-supers.webp" alt="Embark+ supers: headlines drafted for each creative with length checks" loading="lazy"></div>'+
      '<div class="shot" data-k="3"><img src="/embark-plus/img/screen-design.webp" alt="Embark+ design: the creatives built for review" loading="lazy"></div>'+
      '<div class="sub" role="group" aria-label="Screens"><button type="button" class="on" aria-pressed="true">Planner</button><button type="button" aria-pressed="false">Brief</button><button type="button" aria-pressed="false">Headlines</button><button type="button" aria-pressed="false">Designs</button></div>',
    edit:'<div class="shot on"><img src="/embark-plus/img/screen-editor.webp" alt="Embark+ editor: changing the headline, copy and colours of a creative" loading="lazy"></div><span class="ring" style="left:80%;top:17%;width:19%;height:74%"></span>',
    approve:'<div class="shot on"><img src="/embark-plus/img/screen-approve.webp" alt="Embark+ design review: the checks on a design and the Approve button" loading="lazy"></div><span class="ring" style="left:59%;top:88%;width:28.5%;height:9%"></span>'};
  const stages=document.getElementById('stages');
  ST.forEach((s,i)=>{const p=document.createElement('li');p.className='stage-p';p.id='st-p'+i;p.style.setProperty('--i',i);
    p.innerHTML='<div><div class="st-head"><span class="st-num" aria-hidden="true">'+(i+1)+'</span><span class="k">Step '+(i+1)+' of 5</span><span class="st-prog" aria-hidden="true">'+[0,1,2,3,4].map(j=>'<i'+(j<=i?' class="on"':'')+'></i>').join('')+'</span></div><h3>'+s.t+'</h3><p>'+s.d+'</p><span class="tag'+(s.ill?' is-ill':'')+'"><i></i>'+s.tag+'</span></div><div class="vis'+(s.ill?' vis-ill':'')+'">'+VIS[s.vis]+'</div>';
    stages.appendChild(p)});
  const sp=[...stages.querySelectorAll('.stage-p')];
  const sh3=[...sp[2].querySelectorAll('.shot')],lab3=[...sp[2].querySelectorAll('.sub button')];
  let ctimer=null,k3=0,manual=false;
  function show3(n){k3=n;sh3.forEach((x,j)=>x.classList.toggle('on',j===n));lab3.forEach((x,j)=>{x.classList.toggle('on',j===n);x.setAttribute('aria-pressed',String(j===n))})}
  function cycle(on){clearInterval(ctimer);ctimer=null;if(!on||reduced||manual)return;ctimer=setInterval(()=>show3((k3+1)%4),2600)}
  lab3.forEach((b,j)=>b.addEventListener('click',()=>{manual=true;cycle(false);show3(j)}));
  // a card is "on" once it is in view: starts its file animation; step 3 cycles its screens only while visible
  const cio=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)e.target.classList.add('on');if(e.target===sp[2])cycle(e.isIntersecting)}),{threshold:.35});
  sp.forEach(p=>cio.observe(p));
  // stacking: as the next card slides over, the one beneath eases back
  if(!reduced){let ticking=false,live=false;
    const paint=()=>{ticking=false;sp.forEach((p,i)=>{let c=0;for(let j=i+1;j<sp.length;j++){const n=sp[j],t=parseFloat(getComputedStyle(n).top)||0,r=n.getBoundingClientRect();
        c+=Math.max(0,Math.min(1,1-(r.top-t)/Math.max(1,p.offsetHeight)))}
      p.style.setProperty('--sc',(1-Math.min(c,3)*.04).toFixed(4));p.style.setProperty('--dim',(Math.min(c,2)*.22).toFixed(3))})};
    const req=()=>{if(live&&!ticking){ticking=true;requestAnimationFrame(paint)}};
    new IntersectionObserver(([e])=>{live=e.isIntersecting;if(live)req()},{rootMargin:'100px 0px'}).observe(stages);
    addEventListener('scroll',req,{passive:true});addEventListener('resize',req)}

  /* ---------- 06 gallery + lightbox ---------- */
  const G=[
    {c:'static',b:'Halden Coffee',f:'Post 4:5',img:['h-post']},
    {c:'story',b:'Lumen Optics',f:'Story 9:16',img:['l-story']},
    {c:'carousel',b:'Oaktree Living',f:'Carousel · 3 slides',img:['o-car1','o-car2','o-car3']},
    {c:'reel',b:'Halden Coffee',f:'Reel 9:16',img:['h-reel1','h-reel2','h-reel3'],reel:1},
    {c:'static',b:'Lumen Optics',f:'Post 4:5',img:['l-post']},
    {c:'format',b:'Halden Coffee',f:'1:1 · 4:5 · 9:16',img:['h-square','h-post','h-story'],set:['1:1','4:5','9:16']},
    {c:'language',b:'Halden Coffee',f:'English · Arabic',img:['h-post','h-post-ar'],set:['English','Arabic']},
    {c:'story',b:'Halden Coffee',f:'Story 9:16',img:['h-story']},
    {c:'static',b:'Oaktree Living',f:'Post 4:5',img:['o-post']},
    {c:'reel',b:'Forma Studio',f:'Reel 9:16',img:['f-reel1','f-reel2','f-reel3'],reel:1},
    {c:'language',b:'Lumen Optics',f:'English · Arabic',img:['l-post','l-post-ar'],set:['English','Arabic']},
    {c:'story',b:'Oaktree Living',f:'Story 9:16',img:['o-story']},
    {c:'static',b:'Ledgerly',f:'Post 4:5',img:['../creative-3'],ext:1},
    {c:'story',b:'Crumb & Co.',f:'Story 9:16',img:['../creative-4'],ext:1},
    {c:'static',b:'Bright Avenue Dental',f:'Post 4:5',img:['../creative-6'],ext:1},
    {c:'static',b:'Swift Parcel',f:'Post 4:5',img:['../creative-7'],ext:1}];
  const CAT=[['all','All'],['static','Statics'],['story','Stories'],['carousel','Carousels'],['reel','Reels'],['format','Formats'],['language','Languages']];
  const src=n=>'/embark-plus/img/gal/'+n+'.webp';
  const grid=document.getElementById('grid'),filters=document.getElementById('filters');
  filters.innerHTML=CAT.map((c,i)=>'<button type="button" class="pill-btn" aria-pressed="'+(i===0)+'" data-c="'+c[0]+'">'+c[1]+'</button>').join('');
  const AR={static:'4/5',story:'9/16',reel:'9/16',carousel:'1/1',format:'4/5',language:'4/5'};
  grid.innerHTML=G.map((g,i)=>{let art;
    if(g.set){art='<span class="fan fan-'+g.img.length+'">'+g.img.map((n,k)=>'<span class="fc fc'+k+'"><img src="'+src(n)+'" alt="" loading="lazy" decoding="async"><em>'+g.set[k]+'</em></span>').join('')+'</span>'}
    else{art='<img src="'+src(g.img[0])+'" alt="" loading="lazy" decoding="async">'+(g.reel?'<span class="playb"></span>':'')+(g.img.length>1&&!g.reel?'<span class="count">1/'+g.img.length+'</span>':'')}
    return '<button type="button" class="item" data-i="'+i+'" data-c="'+g.c+'" aria-label="Open '+g.f+' for '+g.b+'"><span class="art" style="--ar:'+AR[g.c]+'">'+art+'</span><span class="item-cap"><b>'+g.b+'</b><span class="badge">'+g.f+'</span></span></button>'}).join('');
  const items=[...grid.querySelectorAll('.item')];
  // masonry: each card spans as many 4px rows as its known height needs, so columns stay even before images load
  function pack(){items.forEach(it=>{if(it.hidden)return;it.style.gridRowEnd='auto';const h=it.getBoundingClientRect().height;it.style.gridRowEnd='span '+Math.ceil(h/4)})}
  pack();addEventListener('resize',()=>requestAnimationFrame(pack));
  // reveal: each card rises in as it enters, with a small stagger across the row
  if(!reduced){const rio=new IntersectionObserver(es=>{let n=0;es.forEach(e=>{if(e.isIntersecting){const it=e.target;it.style.transitionDelay=(n++*70)+'ms';it.classList.add('seen');rio.unobserve(it);setTimeout(()=>{it.style.transitionDelay=''},900)}})},{rootMargin:'0px 0px -8% 0px',threshold:.12});
    items.forEach(it=>rio.observe(it))}if(document.fonts&&document.fonts.ready)document.fonts.ready.then(pack);
  filters.addEventListener('click',e=>{const b=e.target.closest('[data-c]');if(!b)return;filters.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));
    items.forEach(it=>it.hidden=!(b.dataset.c==='all'||it.dataset.c===b.dataset.c));pack()});
  const lb=document.getElementById('lb'),lbBody=document.getElementById('lbBody'),prev=document.getElementById('lbPrev'),next=document.getElementById('lbNext');
  let cur=null,slide=0,rt=null,lastFocus=null;
  const cnt=document.getElementById('lbCount');
  document.body.appendChild(lb);
  function frames(g){return g.reel?g.img.length:(g.set?1:g.img.length)}
  function render(){const g=G[cur];clearTimeout(rt);
    const multi=!g.set&&g.img.length>1, manual=multi&&(!g.reel||reduced);
    document.getElementById('lbTitle').textContent=g.b;document.getElementById('lbSub').textContent=g.f;
    if(g.set){lbBody.innerHTML=g.img.map((n,k)=>'<figure><img src="'+src(n)+'" alt="'+g.b+' '+g.set[k]+'"><figcaption>'+g.set[k]+'</figcaption></figure>').join('')}
    else if(g.reel){lbBody.innerHTML='<div class="reel"><div class="rbars">'+g.img.map(()=>'<i><b></b></i>').join('')+'</div>'+g.img.map((n,k)=>'<img src="'+src(n)+'" alt="'+g.b+' reel, frame '+(k+1)+' of '+g.img.length+'">').join('')+'</div>';
      const imgs=[...lbBody.querySelectorAll('.reel img')],bars=[...lbBody.querySelectorAll('.rbars i')];
      const paint=k=>{imgs.forEach((im,j)=>im.classList.toggle('on',j===k));bars.forEach((b,j)=>{b.className=j<k?'done':j===k?(manual?'done':'run'):''})};
      if(manual){paint(slide)}else{let k=0;const play=()=>{paint(k);k=(k+1)%imgs.length;rt=setTimeout(play,2600)};play()}}
    else{lbBody.innerHTML='<figure><img src="'+src(g.img[slide])+'" alt="'+g.b+' '+g.f+', slide '+(slide+1)+' of '+g.img.length+'"></figure>'}
    prev.hidden=next.hidden=cnt.hidden=!manual;
    if(manual){prev.disabled=slide===0;next.disabled=slide===g.img.length-1;cnt.textContent=(slide+1)+' / '+g.img.length}
    const a=document.activeElement;if(!lb.contains(a)||a.disabled)(manual&&!next.disabled?next:manual&&!prev.disabled?prev:document.getElementById('lbX')).focus()}
  const main=document.querySelector('main');
  function open(i){cur=i;slide=0;lastFocus=document.activeElement;lb.hidden=false;document.documentElement.style.overflow='hidden';if(main)main.inert=true;render();document.getElementById('lbX').focus()}
  function close(){lb.hidden=true;clearTimeout(rt);document.documentElement.style.overflow='';if(main)main.inert=false;if(lastFocus)lastFocus.focus()}
  const lbStep=d=>{const g=G[cur];const n=slide+d;if(n>=0&&n<g.img.length&&!prev.hidden){slide=n;render()}};
  let tx=null;lbBody.addEventListener('touchstart',e=>{tx=e.touches[0].clientX},{passive:true});
  lbBody.addEventListener('touchend',e=>{if(tx===null)return;const dx=e.changedTouches[0].clientX-tx;tx=null;if(Math.abs(dx)>40)lbStep(dx<0?1:-1)});
  items.forEach(it=>it.addEventListener('click',()=>open(+it.dataset.i)));
  document.getElementById('lbX').addEventListener('click',close);
  lb.addEventListener('click',e=>{if(e.target===lb||e.target===lbBody)close()});
  prev.addEventListener('click',()=>lbStep(-1));next.addEventListener('click',()=>lbStep(1));
  document.addEventListener('keydown',e=>{if(lb.hidden)return;if(e.key==='Escape')close();if(e.key==='ArrowRight')lbStep(1);if(e.key==='ArrowLeft')lbStep(-1);
    if(e.key==='Tab'){const f=[...lb.querySelectorAll('button:not([hidden]):not([disabled])')];const a=f[0],z=f[f.length-1];if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}}});

  /* ---------- 07 capabilities ---------- */
  const ICON={
    market:'<path d="M4 19V9M10 19V5M16 19v-7M22 19H2" />',
    comp:'<circle cx="9" cy="12" r="5"/><circle cx="16" cy="12" r="5"/>',
    plan:'<rect x="3" y="5" width="18" height="15" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
    camp:'<path d="M4 14V10l12-5v14L4 14zM16 9h2a3 3 0 010 6h-2M7 15l1 5h3l-1-4"/>',
    content:'<rect x="4" y="4" width="16" height="16" rx="3"/><path d="M4 15l4-4 4 4 3-3 5 5"/><circle cx="15" cy="9" r="1.6"/>',
    sched:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    paid:'<path d="M4 18l5-6 4 3 7-9"/><path d="M15 6h5v5"/>'};
  const CAPAB=[['market','Market Intelligence','Understand your market, identify trends and spot opportunities.'],
    ['comp','Competition Intelligence','Understand competitor activity and find ways to stand out.'],
    ['plan','Marketing Planner','Organise marketing priorities, objectives and activities.'],
    ['camp','Campaign Creation','Run end-to-end campaigns: you brief, the platform does the work, and you stay in full control.',1],
    ['content','Content Creation','Create marketing content more efficiently and affordably, without the traditional agency-sized bill.',1],
    ['sched','Scheduling','Plan and organise your content calendar.'],
    ['paid','Paid Media','Support the planning and management of paid media campaigns.']];
  const capRow=document.getElementById('capRow');
  capRow.innerHTML=CAPAB.map((c,i)=>'<li class="cap'+(c[3]?' live':'')+'" style="transition-delay:'+(i*80)+'ms"><span class="dot" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">'+ICON[c[0]]+'</svg></span>'+
    '<span class="st">'+(c[3]?'Available now':'Planned')+'</span><h3>'+c[1]+(c[3]?'':'<sup>*</sup>')+'</h3><p>'+c[2]+'</p></li>').join('');
  const capsEl=document.getElementById('capabilities');
  new IntersectionObserver((es,o)=>{es.forEach(e=>{if(e.isIntersecting){capsEl.classList.add('in');o.disconnect()}})},{threshold:.2}).observe(capsEl);
  if(reduced)capsEl.classList.add('in');

  /* ---------- 10 demo form ----------
     Where enquiries go, in order:
     1. Inside the claude.ai preview: the page's own data store (people the page is shared with as Contributor or above).
     2. On the hosted website: set LEAD_ENDPOINT to your form backend or CRM webhook (it receives a JSON POST).
     3. Otherwise the form says plainly that it is not connected. It never reports a booking that did not happen. */
  const LEAD_ENDPOINT='';
  const form=document.getElementById('demoForm'),status=document.getElementById('f-status'),submit=document.getElementById('f-submit');
  const F={name:['f-name','e-name','Enter your name.'],business:['f-biz','e-biz','Enter your business name.'],email:['f-email','e-email','Enter a work email, for example name@company.com.'],phone:['f-phone','e-phone','Enter a phone number we can reach you on.']};
  const val=id=>document.getElementById(id).value.trim();
  const RX={email:/^[^\s@<>()[\]\\,;:"]+@[^\s@<>()[\]\\,;:"]+\.[a-z]{2,}$/i,web:/^(https?:\/\/)?([a-z0-9-]+\.)+[a-z]{2,}(\/\S*)?$/i};
  function mark(i,e,msg,bad){const el=document.getElementById(i);document.getElementById(e).textContent=bad?msg:'';el.closest('.fld').classList.toggle('bad',bad);
    if(bad){el.setAttribute('aria-invalid','true');el.setAttribute('aria-describedby',e)}else{el.removeAttribute('aria-invalid');el.removeAttribute('aria-describedby')}}
  function check(focus){let ok=true,first=null;
    for(const k in F){const [i,e,msg]=F[k];const v=val(i);let bad=!v;
      if(k==='email'&&v&&!RX.email.test(v))bad=true;
      if(k==='phone'&&v){const d=v.replace(/\D/g,'');if(d.length<7||d.length>15||/[^\d\s()+.-]/.test(v))bad=true}
      mark(i,e,msg,bad);if(bad){ok=false;first=first||document.getElementById(i)}}
    const w=val('f-web'),wbad=!!w&&!RX.web.test(w);mark('f-web','e-web','Enter a website address, for example yourbusiness.ae, or leave it blank.',wbad);
    if(wbad){ok=false;first=first||document.getElementById('f-web')}
    if(focus&&first)first.focus();return ok}
  form.querySelectorAll('.fld input').forEach(inp=>{const live=()=>{if(inp.closest('.fld').classList.contains('bad'))check(false)};inp.addEventListener('input',live);inp.addEventListener('blur',live)});
  function say(kind,parts){status.textContent='';const d=document.createElement('div');d.className='status '+kind;
    parts.forEach(p=>{if(typeof p==='string')d.appendChild(document.createTextNode(p));else{const n=document.createElement(p.a?'a':'b');n.textContent=p.t;if(p.a){n.href=p.a;n.style.color='inherit';n.style.fontWeight='600'}d.appendChild(n)}});status.appendChild(d)}
  const MAIL={t:'{{EMAIL}}',a:'mailto:{{EMAIL}}'},TEL={t:'{{PHONE}}',a:'tel:{{PHONEHREF}}'};
  const XP_STARTED=Date.now();
  // Enquiries go to the site's contact function (netlify/functions/contact.mjs), like every other form on the site.
  async function save(data){
    if(!/^https?:$/.test(location.protocol))return 'unconnected';
    const msg=['Embark+ platform demo request.','Business: '+data.business,data.website?'Website: '+data.website:'',data.create?'Looking to create: '+data.create:''].filter(Boolean).join('\n');
    const payload={name:data.name,company:data.business,email:data.email,phone:data.phone,need:'Embark+ platform demo',service:'Embark+ platform demo',origin_site:'embark-growth.com/embark-plus',origin_page:location.pathname,message:msg,started:String(XP_STARTED)};
    const ac=new AbortController(),t=setTimeout(()=>ac.abort(),15000);
    try{const r=await fetch('/.netlify/functions/contact',{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(payload),signal:ac.signal});
      if(r.status===404||r.status===405||r.status===503)return 'unconnected';
      if(!r.ok)throw new Error('http '+r.status)}finally{clearTimeout(t)}
    window.embarkTrack&&window.embarkTrack('form_submit_success',{form:'embark_plus_demo'});
    return 'saved'}
  let busy=false;
  form.addEventListener('submit',async e=>{e.preventDefault();if(busy)return;status.textContent='';if(!check(true))return;
    if(val('f-hp')){say('ok',['Thank you.']);return}
    const data={name:val('f-name'),business:val('f-biz'),email:val('f-email'),phone:val('f-phone'),website:val('f-web'),create:val('f-what'),submittedAt:new Date().toISOString()};
    busy=true;submit.disabled=true;submit.setAttribute('aria-busy','true');submit.textContent='Sending…';
    try{const r=await save(data);
      if(r==='saved'){say('ok',[{t:'Thanks, '+data.name+'.'},' Your demo request has been sent. We will be in touch to arrange a time.']);form.reset()}
      else{say('no',['This form is not connected yet, so your request was not sent. Please email ',MAIL,' or call ',TEL,' to book your demo.'])}}
    catch(err){say('no',['Your request could not be sent. Please try again, or email ',MAIL,' to book your demo.'])}
    finally{busy=false;submit.disabled=false;submit.removeAttribute('aria-busy');submit.textContent='Book a platform demo'}});

})();
