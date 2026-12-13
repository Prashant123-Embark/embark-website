const EP_STARTED=Date.now();

{
/* ================= CONFIG: the only things left to fill in ================= */
const CONFIG={
  VIDEO_SRC:'video/hero-loop.mp4',   // full video: MP4 path (e.g. video/embark-charities.mp4), or a YouTube / Vimeo link
  HERO_LOOP_SRC:'video/hero-loop.mp4',            // silent background loop in the hero; swap for a short clip of the final video
  CONTACT_EMAIL:'Prashant@embark.media',
  PRIVACY_URL:'/privacy-policy/',
  LEAD_ENDPOINT:'/.netlify/functions/contact',                                 // form backend or CRM webhook; receives a JSON POST
  GTM_ID:'[INSERT GTM ID]'                          // events go to window.dataLayer either way
};
const isSet=v=>!!v&&!/^\[INSERT/.test(v);
const root=document.documentElement;
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
if(!reduced)root.classList.add('js-anim');
const $=id=>document.getElementById(id);
const C=n=>'img/'+n+'.webp', T=n=>'img/'+n+'-t.webp';

/* ---------- tracking ---------- */
window.dataLayer=window.dataLayer||[];
function track(event,props){window.dataLayer.push(Object.assign({event},props||{}))}
if(isSet(CONFIG.GTM_ID)){const s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtm.js?id='+encodeURIComponent(CONFIG.GTM_ID);document.head.appendChild(s);window.dataLayer.push({'gtm.start':Date.now(),event:'gtm.js'})}
document.addEventListener('click',e=>{const t=e.target.closest('[data-track]');if(t)track(t.dataset.track,{label:t.dataset.label||t.textContent.trim().slice(0,60)})});

/* ---------- mobile menu ---------- */
const mb=$('menuBtn'),mm=$('mobileMenu');
function setMenu(open){mb.setAttribute('aria-expanded',String(open));mm.classList.toggle('is-open',open);mb.setAttribute('aria-label',open?'Close menu':'Open menu');if(open){const f=mm.querySelector('a');if(f)f.focus()}}
mb.addEventListener('click',()=>setMenu(mb.getAttribute('aria-expanded')!=='true'));
mm.addEventListener('click',e=>{if(e.target.closest('a'))setMenu(false)});

/* ---------- reveal + count-up ---------- */
const countUp=el=>{const n=+el.dataset.count,s=el.dataset.suf||'';if(reduced){el.textContent=n+s;return}const t0=performance.now(),dur=1100;
  const step=t=>{const k=Math.min(1,(t-t0)/dur);el.textContent=Math.round(n*(1-Math.pow(1-k,3)))+s;if(k<1)requestAnimationFrame(step)};requestAnimationFrame(step)};
const revealIO=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');e.target.querySelectorAll('[data-count]').forEach(countUp);revealIO.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px',threshold:.15});
document.querySelectorAll('.rv').forEach(el=>revealIO.observe(el));

/* ---------- video: hero background loop + full video in a modal ---------- */
function mountVideo(box){
  track('video_play',{video:'embark_60s_charities',configured:isSet(CONFIG.VIDEO_SRC)});
  const src=CONFIG.VIDEO_SRC;
  if(!isSet(src)){const n=document.createElement('span');n.className='soon';n.setAttribute('role','status');n.textContent='Video coming soon';box.appendChild(n);return}
  let el;const yt=src.match(/(?:youtu\.be\/|v=|embed\/)([\w-]{11})/),vm=src.match(/vimeo\.com\/(?:video\/)?(\d+)/);
  if(yt||vm){el=document.createElement('iframe');el.src=yt?'https://www.youtube-nocookie.com/embed/'+yt[1]+'?autoplay=1&rel=0':'https://player.vimeo.com/video/'+vm[1]+'?autoplay=1';el.allow='autoplay; fullscreen; picture-in-picture';el.allowFullscreen=true;el.title='Embark+ for charities'}
  else{el=document.createElement('video');el.src=src;el.poster='img/video-poster.webp';el.controls=true;el.playsInline=true;el.setAttribute('aria-label','Embark+ in 60 seconds, for charity teams')}
  box.appendChild(el);el.focus();if(el.play)el.play().catch(()=>{})}
function videoModal(){lbSet=[];lbImg.hidden=true;lbFig.querySelectorAll('.player').forEach(p=>p.remove());
  const p=document.createElement('div');p.className='player';p.innerHTML='<img src="img/video-poster.webp" alt="" style="width:100%;height:100%;object-fit:cover">';lbFig.appendChild(p);
  $('lbT').textContent='Embark+ for charities';$('lbS').textContent='For charity teams';$('lbCount').textContent='';$('lbNav').hidden=true;lbOpen();mountVideo(p)}
$('watchBtn').addEventListener('click',()=>videoModal());
const heroLoop=$('heroLoop'),saveData=navigator.connection&&navigator.connection.saveData;
if(!reduced&&!saveData&&isSet(CONFIG.HERO_LOOP_SRC)){heroLoop.src=CONFIG.HERO_LOOP_SRC;heroLoop.preload='auto';
  heroLoop.addEventListener('playing',()=>heroLoop.classList.add('on'),{once:true});
  new IntersectionObserver(([e])=>{if(e.isIntersecting)heroLoop.play().catch(()=>{});else heroLoop.pause()}).observe(heroLoop)}

/* ---------- problem: the month fills with versions as you scroll ---------- */
const EV={1:['cr-sudan','Africa food appeal',12],2:['cr-orphan2','Orphan sponsorship',18],3:['cr-orphan6','Orphan sponsorship',12],4:['cr-sudan','Africa food appeal',12],5:['cr-orphan3',"Children's appeal",6],6:['cr-zakat','Zakat',18],8:['cr-cad65','Food appeal',12],9:['cr-zakat','Zakat',12],10:['cr-orphan6','Orphan sponsorship',12],11:['cr-sudan','Africa food appeal',12],12:['cr-orphan3',"Children's appeal",6],13:['cr-cad65','Food appeal',18],14:['cr-orphan3','Orphan sponsorship',12],15:['cr-sudan','Africa food appeal',12],16:['cr-zakat','Zakat',18],17:['cr-orphan2','Orphan sponsorship',18],18:['cr-orphan6','Orphan sponsorship',12],19:['cr-orphan3',"Children's appeal",6],20:['cr-zakat','Zakat',12],22:['cr-sudan','Africa food appeal',12],23:['cr-cad65','Food appeal',12],24:['cr-orphan6','Orphan sponsorship',12],25:['cr-sudan','Africa food appeal',12],26:['cr-orphan3',"Children's appeal",6],27:['cr-zakat','Zakat',18],28:['cr-cad65','Food appeal',18]};
const OFF=0,DAYS=28;
let ch=['Mon','Tue','Wed','Thu','Fri','Sat','Sun'].map(d=>'<div class="cal-wd" aria-hidden="true">'+d+'</div>').join('');
for(let i=0;i<DAYS;i++){const d=i-OFF+1;
  if(d<1||d>DAYS){ch+='<div class="cal-d pad" aria-hidden="true"></div>';continue}
  const e=EV[d];
  ch+=e?'<div class="cal-d ev" data-day="'+d+'" data-n="'+e[2]+'" role="img" aria-label="Day '+d+': '+e[1]+', '+e[2]+' versions"><span class="ev-stack s2"></span><span class="ev-stack"></span><span class="ev-card"><img src="'+T(e[0])+'" alt="" loading="lazy" width="200" height="250"></span><span class="ev-day">'+d+'</span><span class="ev-t">'+e[1]+'</span><span class="ev-n">×'+e[2]+'</span></div>'
     :'<div class="cal-d" aria-hidden="true">'+d+'</div>'}
$('calGrid').innerHTML=ch;
const evs=[...document.querySelectorAll('.cal-d.ev')],calN=$('calN'),cal=$('cal');
let calShown=-1;
function calUpdate(){const r=cal.getBoundingClientRect(),vh=innerHeight;
  const p=reduced?1:Math.min(1,Math.max(0,(vh*0.9-r.top)/(r.height*0.75+vh*0.25)));
  let n=0,c=0;evs.forEach(el=>{const on=+el.dataset.day/DAYS<=p*1.04;el.classList.toggle('on',on);if(on){n+=+el.dataset.n;c++}});
  if(c!==calShown){calShown=c;calN.textContent=n}}

/* ---------- how it works: the workflow runs as you scroll ---------- */
const apTop=()=>'<div class="ap-top"><img src="img/logo-purple.png" alt="Embark+" width="900" height="128"><div class="ap-tabs"><span>Home</span><span class="on">Campaigns</span><span>Localiser</span></div><span class="ap-sp"></span><span class="ap-usr">OA</span></div>';
const stepper=k=>'<div class="stepper">'+['Brief','Supers','Design','Video'].map((s,i)=>'<span class="'+(i<k?'ok':i===k?'on':'')+'"><i>'+(i<k?'✓':i+1)+'</i>'+s+'</span>').join('')+'</div>';
const crumb=(name,pill,extra)=>'<div class="crumb"><span class="c">Campaigns /</span><h4>'+name+'</h4>'+pill+'<span class="c opt">'+extra+'</span></div>';
const SUP=[['CE-20261019-0022','Static · AU','No child should go to bed hungry. Not tonight.','46/75','cr-sudan'],['CE-20261020-0023','Static · AU',"A child can't build a future alone. You can be beside them.",'59/75','cr-orphan2'],['CE-20261021-0024','Static · AU','No parent to turn to. Who looks after them now?','47/75','cr-orphan3'],['CE-20261023-0026','Story · Still · AU','This Jummah, remember the orphans.','34/75','cr-orphan3'],['CE-20261019-0027','Static · UK','Orphans go to bed hungry. No parent is left to fill their plate.','66/75','cr-cad65'],['CE-20261020-0028','Static · UK','Lost his father. Not his future.','32/75','cr-orphan6']];
const supRows=mode=>SUP.map((r,i)=>'<tr data-d style="--d:'+i+'"><td><img class="th" src="'+T(r[4])+'" alt=""></td><td class="id">'+r[0]+'<small>'+r[1]+'</small></td><td>'+(mode==='gen'?'<span class="hl" style="--d:'+i+'">'+r[2]+'</span>':r[2])+'</td><td class="num hide-s">'+r[3]+'</td><td>'+(mode==='gen'?'<span class="pill rw"><span class="dot"></span>To review</span>':'<span class="st-flip" style="--d:'+i+'"><span class="pill rw a"><span class="dot"></span>To review</span><span class="pill ok b"><span class="dot"></span>Approved</span></span>')+'</td></tr>').join('');
const WF=[
 {t:'Brief',p:'Create a campaign brief.',html:()=>crumb('Orphan','<span class="pill p">✦ Designs to make</span>','2 markets · Week 12 Oct to 19 Oct')+stepper(0)+
  '<div class="ap-row"><span class="seg"><span class="on">All 6</span><span>Needs a price 0</span><span>Ready 6</span></span><span class="ap-btn">Open supers →</span></div>'+
  '<table class="tbl"><thead><tr><th>#</th><th>Format</th><th class="hide-s">Appeal</th><th>Hook</th><th class="num">Price</th><th>Market</th><th class="hide-s">Check</th></tr></thead><tbody>'+
  [['01','Static','Orphan sponsorship','No child should go to bed hungry.','$150','AU'],['02','Static','Orphan food','Orphans go to bed hungry.','£75','UK'],['03','Carousel','Orphan food','What CA$65 means.','CA$65','CA'],['04','Story','Jummah','Remember the orphans.','Not priced','AU'],['05','Static','Orphan sponsorship',"A child can't build a future alone.",'$215','AU'],['06','Static','Orphan sponsorship','Lost his father.','£110','UK']]
  .map((r,i)=>'<tr data-d style="--d:'+i+'"><td class="num">'+r[0]+'</td><td>'+r[1]+'</td><td class="hide-s">'+r[2]+'</td><td>'+r[3]+'</td><td class="num">'+r[4]+'</td><td>'+r[5]+'</td><td class="hide-s tick">✓</td></tr>').join('')+'</tbody></table>'},
 {t:'Concepts and headlines',p:'Generate creative concepts and headlines.',html:()=>crumb('Orphan','<span class="pill p">✦ Supers to approve</span>','2 markets · Week 12 Oct to 19 Oct')+stepper(1)+
  '<div class="ap-row"><span class="seg"><span class="on">All 10</span><span>To review 10</span><span>Approved 0</span></span></div>'+
  '<table class="tbl sup"><thead><tr><th></th><th>Creative</th><th>Headline · EN</th><th class="num hide-s">Length</th><th>Status</th></tr></thead><tbody>'+supRows('gen')+'</tbody></table>'},
 {t:'Select directions',p:'Review and select creative directions.',html:()=>crumb('Orphan','<span class="pill p">✦ Designs to make</span>','2 markets · Week 12 Oct to 19 Oct')+stepper(1)+
  '<div class="banner"><span><span class="dot"></span><b>All 10 supers approved.</b> <span class="hide-s">Every creative is ready for art direction and design.</span></span><span class="ap-btn">Go to Design →</span></div>'+
  '<table class="tbl sup"><thead><tr><th></th><th>Creative</th><th>Headline · EN</th><th class="num hide-s">Length</th><th>Status</th></tr></thead><tbody>'+supRows('sel')+'</tbody></table>'},
 {t:'Designs',p:'Produce designs.',html:()=>crumb('Orphan','<span class="pill p">✦ Designs to make</span>','2 markets · Week 12 Oct to 19 Oct')+stepper(2)+
  '<div class="ap-row"><span class="seg"><span class="on">All 10</span><span>To review 8</span><span>Approved 0</span></span><span class="seg"><span class="on">4:5</span><span>9:16</span></span></div>'+
  '<div class="grid-d">'+['cr-orphan6','cr-orphan2','cr-orphan3','cr-sudan','cr-zakat','cr-cad65','cr-orphan2','cr-sudan'].map((n,i)=>'<div class="card-d" data-d style="--d:'+i+'">In the queue<img src="'+C(n)+'" alt="" style="--d:'+i+'"></div>').join('')+'</div>'},
 {t:'Adapt',p:'Adapt the designs for different markets and formats.',html:()=>'<div class="crumb"><span class="c">Localiser /</span><h4>Orphan appeal</h4><span class="pill">Static · CA UK AU</span></div>'+
  '<p style="margin:6px 0 0;color:#77738A">One master becomes every market\'s version.</p>'+
  '<div class="loc"><div class="mst"><div class="card-d"><img src="'+C('cr-orphan6')+'" alt="" style="--d:0"></div><span class="lbl">Master</span></div><span class="arr" aria-hidden="true"><svg viewBox="0 0 30 30" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M3 15c6 0 6-8 12-8s4 8 12 8M22 10l5 5-5 5"/></svg></span>'+
  '<div class="vs">'+[['cr-cad65','Canada · CA$65'],['cr-orphan6','UK · £110'],['cr-orphan2','Australia · $215'],['cr-orphan3','Story 9:16',1]].map((v,i)=>'<div class="v" data-d style="--d:'+(i+1)+'"><div class="card-d'+(v[2]?' st':'')+'"><img src="'+C(v[0])+'" alt="" style="--d:'+(i+1)+'"></div><span class="lbl">'+v[1]+'</span></div>').join('')+'</div></div>'},
 {t:'Approve',p:'Review, check and approve the final output.',html:()=>crumb('Orphan food · Week 45','<span class="pill rw"><span class="dot"></span>In review</span>','4 markets')+stepper(2)+
  '<div class="rev" id="rev"><div><div class="card-d"><img src="'+C('cr-cad65')+'" alt="" style="--d:0"></div><div class="thumbs">'+['cr-cad65','cr-sudan','cr-zakat','cr-orphan6','cr-orphan2'].map(n=>'<i style="background-image:url('+T(n)+')"></i>').join('')+'</div></div>'+
  '<div><h5 data-d style="--d:0">CE-20261104-0101 <span class="pill rw"><span class="dot"></span>In review</span></h5><p class="meta" data-d style="--d:1">C1 Carousel, 6 slides · Canada, English</p><p class="chk2" data-d style="--d:2"><i></i>All checks passed</p>'+
  '<div class="op" data-d style="--d:3"><span>Why this design</span><span>›</span></div><div class="op" data-d style="--d:4"><span>History</span><span>›</span></div>'+
  '<div class="ab" data-d style="--d:5"><span class="apv"><span class="n">✓ Approve</span><span class="y">✓ Approved</span></span><span class="sq">⚑</span></div></div></div>'}
];
const stepsEl=$('steps'),app=$('app'),stage=$('wfStage'),track_=$('wfTrack'),pin=$('wfPin');
track_.style.setProperty('--n',WF.length);
stepsEl.innerHTML=WF.map((s,i)=>'<li><button type="button" data-i="'+i+'" aria-label="Stage '+(i+1)+': '+s.t+'"><span class="n">'+(i+1)+'</span><span class="t">'+s.t+'</span></button></li>').join('');
let cur=-1,revT=null,swapT=null;
function show(i){if(i===cur)return;cur=i;const s=WF[i];
  [...stepsEl.children].forEach((li,k)=>{li.classList.toggle('cur',k===i);li.classList.toggle('done',k<i);li.querySelector('button').setAttribute('aria-current',k===i?'step':'false')});
  $('wfK').textContent='Stage '+(i+1)+' of '+WF.length;$('wfT').textContent=s.t;$('wfP').textContent=s.p;
  const paint=()=>{app.classList.remove('go');app.innerHTML=apTop()+'<div class="ap-main">'+s.html()+'</div>';void app.offsetWidth;requestAnimationFrame(()=>app.classList.add('go'));
    clearTimeout(revT);const rv=$('rev');if(rv){if(reduced)rv.classList.add('done');else revT=setTimeout(()=>rv.classList.add('done'),1500)}};
  clearTimeout(swapT);if(reduced)paint();else{stage.classList.add('swap');swapT=setTimeout(()=>{paint();stage.classList.remove('swap')},180)}
  track('workflow_interaction',{action:'stage_view',stage:i+1,stage_name:s.t})}
function wfRange(){const top=track_.getBoundingClientRect().top+scrollY;return{top,len:track_.offsetHeight-pin.offsetHeight}}
function wfUpdate(){const r=track_.getBoundingClientRect(),len=track_.offsetHeight-pin.offsetHeight;
  const p=Math.min(1,Math.max(0,-r.top/len));stepsEl.style.setProperty('--p',p);
  show(Math.min(WF.length-1,Math.floor(p*WF.length*0.999)))}
function goStage(i,src){i=Math.max(0,Math.min(WF.length-1,i));const {top,len}=wfRange();
  scrollTo({top:top+len*((i+0.5)/WF.length),behavior:reduced?'auto':'smooth'});track('workflow_interaction',{action:src,stage:i+1})}
stepsEl.addEventListener('click',e=>{const b=e.target.closest('button');if(b)goStage(+b.dataset.i,'step_click')});
$('wfPrev').addEventListener('click',()=>goStage(cur-1,'prev'));$('wfNext').addEventListener('click',()=>goStage(cur+1,'next'));
show(0);

/* ---------- markets: one appeal, six markets ---------- */
const EN=(v,n)=>({stat:'TONIGHT,',h:'ORPHANS GO TO BED HUNGRY.<br><em>NO PARENT IS LEFT</em><br>TO FILL THEIR PLATE.',lead:v+' feeds '+n+' orphans today.',cta:'CLICK THE LINK IN BIO TO DONATE',msg:'Tonight, orphans go to bed hungry. No parent is left to fill their plate.'});
const MK=[
 {id:'ca',code:'CA',name:'Canada',lang:'English',cur:'CA$',val:'CA$65',fmt:'carousel',tag:'ORPHANS',real:true,...EN('CA$65',6)},
 {id:'uk',code:'UK',name:'United Kingdom',lang:'English',cur:'£',val:'£75',fmt:'post',tag:'ORPHANS',real:true,...EN('£75',10)},
 {id:'au',code:'AU',name:'Australia',lang:'English',cur:'$',val:'$150',fmt:'story',tag:'ORPHANS',real:true,...EN('$150',10)},
 {id:'ae',code:'AE',name:'UAE',lang:'Arabic',cur:'AED',val:'AED 350',fmt:'post',tag:'الأيتام',dir:'rtl',stat:'الليلة،',h:'ينام الأيتام جائعين.<br><em>لم يبقَ أبٌ أو أمّ</em><br>ليملأ أطباقهم.',lead:'350 درهماً تُطعم 10 أيتام اليوم.',cta:'تبرّع عبر الرابط في البايو',msg:'الليلة، ينام الأيتام جائعين. لم يبقَ أبٌ أو أمّ ليملأ أطباقهم.'},
 {id:'id',code:'ID',name:'Indonesia',lang:'Bahasa Indonesia',cur:'Rp',val:'Rp1,5 jt',fmt:'story',tag:'YATIM',stat:'MALAM INI,',h:'ANAK YATIM TIDUR KELAPARAN.<br><em>TAK ADA ORANG TUA</em><br>YANG MENGISI PIRING MEREKA.',lead:'Rp1.500.000 memberi makan 10 anak yatim hari ini.',cta:'KLIK LINK DI BIO UNTUK DONASI',msg:'Malam ini, anak yatim tidur kelaparan. Tak ada orang tua yang mengisi piring mereka.'},
 {id:'de',code:'DE',name:'Germany',lang:'German',cur:'€',val:'90 €',fmt:'post',tag:'WAISEN',stat:'HEUTE NACHT',h:'GEHEN WAISEN HUNGRIG SCHLAFEN.<br><em>KEINE ELTERN MEHR,</em><br>DIE IHREN TELLER FÜLLEN.',lead:'90 € versorgen heute 10 Waisenkinder.',cta:'JETZT ÜBER DEN LINK IN DER BIO SPENDEN',msg:'Heute Nacht gehen Waisen hungrig schlafen. Keine Eltern mehr, die ihren Teller füllen.'}
];
const FMTN={post:'Post 4:5',story:'Story 9:16',carousel:'Carousel, 6 slides'};
const mkList=$('mkList'),cv=$('cv'),cvWrap=$('cvWrap'),cvTxt=$('cvTxt'),mkSpec=$('mkSpec'),fmtSeg=$('fmtSeg');
mkList.innerHTML=MK.map((m,i)=>'<button role="tab" id="t-'+m.id+'" aria-selected="false" aria-controls="mkPanel" tabindex="-1" data-i="'+i+'"><span class="mk-code">'+m.code+'</span><span class="mk-nm"><b>'+m.name+(m.real?'':'<span class="mk-new">New</span>')+'</b><small>'+m.lang+'</small></span><span class="mk-val">'+m.val+'</span></button>').join('');
let mkI=-1,fmt='post',prevSpec=null,swapM=null;
function render(src){const m=MK[mkI];
  cvWrap.classList.remove('post','story','carousel');cvWrap.classList.add(fmt);
  cv.dir=m.dir||'ltr';cv.setAttribute('aria-label',m.name+' version, '+FMTN[fmt]+': '+m.msg+' '+m.lead);
  const spec=[['Country',m.name],['Language',m.lang],['Donation value',m.val],['Format',FMTN[fmt]],['Message',m.msg]];
  const paint=()=>{$('cvTag').textContent=m.tag;
    cvTxt.innerHTML='<span class="cv-stat">'+m.stat+'</span><p class="cv-h">'+m.h+'</p><p class="cv-lead">'+m.lead+'</p><span class="cv-cta">'+m.cta+'<b>'+m.val+'</b></span>';
    mkSpec.innerHTML=spec.map((r,i)=>'<div><dt>'+r[0]+'</dt><dd class="'+(prevSpec&&prevSpec[i][1]!==r[1]?'chg':'')+'">'+(r[0]==='Message'&&m.dir?'<bdi dir="rtl" lang="ar">'+r[1]+'</bdi>':r[1])+'</dd></div>').join('');
    prevSpec=spec;cv.classList.remove('swap')};
  clearTimeout(swapM);if(reduced||!src)paint();else{cv.classList.add('swap');swapM=setTimeout(paint,220)}
  $('mkChip').textContent=m.lang+' · '+m.val+' · '+FMTN[fmt];
  $('mkNote').textContent=m.real?'Adapted from a real appeal produced with Embark+ for a global Islamic charity.':'Illustrative adaptation of the same appeal. Translation and donation value shown for demonstration.';
  fmtSeg.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.f===fmt)))}
function setMarket(i,src){if(i===mkI)return;mkI=i;fmt=MK[i].fmt;
  mkList.querySelectorAll('button').forEach((b,k)=>{const on=k===i;b.setAttribute('aria-selected',String(on));b.tabIndex=on?0:-1});
  $('mkPanel').setAttribute('aria-labelledby','t-'+MK[i].id);render(src);
  if(src)track('market_adaptation_interaction',{market:MK[i].id,method:src})}
const mkTrack=$('mkTrack'),mkPin=$('mkPin');
function mkGo(i,src){const top=mkTrack.getBoundingClientRect().top+scrollY,len=mkTrack.offsetHeight-mkPin.offsetHeight;setMarket(i,src);mkLock=i;
  scrollTo({top:top+len*((i+0.5)/MK.length),behavior:reduced?'auto':'smooth'});clearTimeout(mkLockT);mkLockT=setTimeout(()=>mkLock=-1,900)}
let mkLock=-1,mkLockT=null;
function mkUpdate(){const r=mkTrack.getBoundingClientRect(),len=mkTrack.offsetHeight-mkPin.offsetHeight;
  if(mkLock>-1)return;const p=Math.min(1,Math.max(0,-r.top/len));const i=Math.min(MK.length-1,Math.floor(p*MK.length*0.999));if(i!==mkI&&r.top<innerHeight&&r.bottom>0)setMarket(i,'scroll')}
mkList.addEventListener('click',e=>{const b=e.target.closest('button');if(b)mkGo(+b.dataset.i,'click')});
mkList.addEventListener('keydown',e=>{const k={ArrowDown:1,ArrowRight:1,ArrowUp:-1,ArrowLeft:-1}[e.key];if(k===undefined&&e.key!=='Home'&&e.key!=='End')return;e.preventDefault();
  const j=e.key==='Home'?0:e.key==='End'?MK.length-1:(mkI+k+MK.length)%MK.length;mkList.children[j].focus();mkGo(j,'keyboard')});
fmtSeg.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.dataset.f===fmt)return;fmt=b.dataset.f;render('format');track('market_adaptation_interaction',{market:MK[mkI].id,format:fmt,method:'format'})});
setMarket(0);

/* ---------- results strip ---------- */
$('rStrip').innerHTML=['cr-orphan6','cr-cad65','cr-sudan','cr-zakat','cr-orphan2','cr-orphan3','cr-orphan6','cr-sudan'].map(n=>'<img src="'+T(n)+'" alt="" loading="lazy" width="200" height="250">').join('');

/* ---------- gallery + lightbox ---------- */
const GAL=[['cr-orphan6','Orphan sponsorship','£110','post'],['cr-orphan2','Orphan sponsorship','£215','post'],['cr-orphan3',"Children's appeals",'Children','post'],['cr-sudan','Africa food appeals','Sudan','post'],['cr-zakat','Zakat and Sadaqah','Zakat','post'],['cr-cad65','Market-specific appeals','Canada','carousel']];
const FMT={post:'Post 4:5',story:'Story 9:16',carousel:'Carousel'};
const gal=$('gal');
gal.innerHTML=GAL.map((g,i)=>'<li class="'+g[3]+'" data-f="'+g[3]+'"><button type="button" data-i="'+i+'" aria-label="Open '+g[1]+', '+FMT[g[3]]+'"><span class="art"><img src="'+C(g[0])+'" alt="'+g[1]+' creative" width="'+(g[3]==='story'?450:640)+'" height="800" loading="lazy" decoding="async"><span class="fmt">'+FMT[g[3]]+'</span></span><span class="ct"><b>'+g[1]+'</b><span class="tag">'+g[2]+'</span></span></button></li>').join('');
const gis=[...gal.children];
if(!reduced){const gio=new IntersectionObserver(es=>{let n=0;es.forEach(e=>{if(e.isIntersecting){e.target.style.transitionDelay=(n++*70)+'ms';e.target.classList.add('seen');gio.unobserve(e.target)}})},{threshold:.1});gis.forEach(li=>gio.observe(li))}
$('filters').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;$('filters').querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));
  gis.forEach(li=>{li.hidden=!(b.dataset.f==='all'||li.dataset.f===b.dataset.f);li.classList.add('seen')});track('gallery_interaction',{action:'filter',filter:b.dataset.f})});
const lb=$('lb'),lbImg=$('lbImg'),lbFig=$('lbFig');let lbSet=[],lbI=0,lbLast=null;
function lbShow(){const it=lbSet[lbI];lbFig.querySelectorAll('.player').forEach(p=>p.remove());lbImg.hidden=false;lbImg.src=it.src;lbImg.alt=it.alt;$('lbT').textContent=it.t;$('lbS').textContent=it.s;$('lbCount').textContent=(lbI+1)+' / '+lbSet.length;$('lbNav').hidden=lbSet.length<2}
function lbOpen(){lbLast=document.activeElement;lb.hidden=false;document.body.style.overflow='hidden';$('lbClose').focus()}
function lbClose(){lb.hidden=true;document.body.style.overflow='';lbFig.querySelectorAll('.player').forEach(p=>p.remove());if(lbLast)lbLast.focus()}
function lbGo(d){if(lbSet.length<2)return;lbI=(lbI+d+lbSet.length)%lbSet.length;lbShow()}
gal.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const vis=GAL.map((g,i)=>({g,i})).filter(o=>!gis[o.i].hidden);
  lbSet=vis.map(o=>({src:C(o.g[0]),alt:o.g[1]+' creative',t:o.g[1],s:o.g[2]+' · '+FMT[o.g[3]]+' · Real creative produced with Embark+ for a global Islamic charity.'}));lbI=vis.findIndex(o=>o.i===+b.dataset.i);lbShow();lbOpen();track('gallery_interaction',{action:'open_lightbox',item:lbSet[lbI].t})});
$('fullWf').addEventListener('click',()=>videoModal());
$('lbClose').addEventListener('click',lbClose);$('lbPrev').addEventListener('click',()=>lbGo(-1));$('lbNext').addEventListener('click',()=>lbGo(1));
lb.addEventListener('click',e=>{if(e.target===lb||e.target===lbFig)lbClose()});
addEventListener('keydown',e=>{if(e.key==='Escape'&&mm.classList.contains('is-open')){setMenu(false);mb.focus()}
  if(lb.hidden)return;if(e.key==='Escape')lbClose();if(e.key==='ArrowLeft')lbGo(-1);if(e.key==='ArrowRight')lbGo(1);
  if(e.key==='Tab'){const f=[...lb.querySelectorAll('button:not([hidden])')].filter(b=>b.offsetParent);const a=f[0],z=f[f.length-1];if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}}});

/* ---------- FAQ tracking ---------- */
$('acc').querySelectorAll('details').forEach(d=>d.addEventListener('toggle',()=>{if(d.open)track('faq_open',{question:d.querySelector('summary').textContent.trim()})}));





/* ---------- demo form: four fields; never reports a booking that did not happen ---------- */
const form=$('demoForm'),fst=$('f-status'),fbtn=$('f-submit'),ferr=$('f-err');
const val=id=>$(id).value.trim(),EMAIL=/^[^\s@<>()[\]\\,;:"]+@[^\s@<>()[\]\\,;:"]+\.[a-z]{2,}$/i;
function check(){let first=null;
  [['f-name',v=>!!v],['f-email',v=>EMAIL.test(v)],['f-org',v=>!!v],['f-country',v=>!!v]].forEach(([id,ok])=>{const bad=!ok(val(id));$(id).closest('.fld').classList.toggle('bad',bad);
    if(bad){$(id).setAttribute('aria-invalid','true');$(id).setAttribute('aria-describedby','f-err');first=first||$(id)}else{$(id).removeAttribute('aria-invalid');$(id).removeAttribute('aria-describedby')}});
  ferr.textContent=first?'Please fill in your name, work email, organisation and country.':'';if(first)first.focus();return !first}
form.querySelectorAll('.fld input').forEach(i=>i.addEventListener('input',()=>{if(i.closest('.fld').classList.contains('bad'))check()}));
function say(kind,parts){fst.innerHTML='';const d=document.createElement('div');d.className='status '+kind;
  parts.forEach(p=>{if(typeof p==='string')d.appendChild(document.createTextNode(p));else{const a=document.createElement('a');a.href=p.a;a.textContent=p.t;d.appendChild(a)}});fst.appendChild(d)}
const MAIL={t:CONFIG.CONTACT_EMAIL,a:'mailto:'+CONFIG.CONTACT_EMAIL};
let busy=false;
form.addEventListener('submit',async e=>{e.preventDefault();if(busy)return;fst.innerHTML='';if(!check())return;
  if(val('f-hp')){say('ok',['Thank you.']);return}
  const data={name:val('f-name'),email:val('f-email'),organisation:val('f-org'),job_title:val('f-job'),country:val('f-country'),phone:val('f-phone'),source:'embark-plus-charities',submittedAt:new Date().toISOString()};
  const hosted=/^https?:$/.test(location.protocol)&&!/claude|claudeusercontent/.test(location.hostname);
  if(hosted&&!CONFIG.LEAD_ENDPOINT){busy=true;fbtn.disabled=true;fbtn.textContent='Sending…';
    try{const ac=new AbortController(),t=setTimeout(()=>ac.abort(),15000);
      // On the hosted site (Netlify), enquiries go to Netlify Forms: Netlify dashboard > Forms > charity-demo
      const r=await fetch('/',{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:new URLSearchParams({'form-name':'charity-demo',name:data.name,email:data.email,organisation:data.organisation,job_title:data.job_title,country:data.country,phone:data.phone,origin_site:'embark-growth.com/charity/embark-plus',service:'Embark+ brand demo'}).toString(),signal:ac.signal});clearTimeout(t);if(!r.ok)throw new Error('http '+r.status);
      say('ok',['Thanks, '+data.name+'. Thank you for getting in touch with Embark. Our team will review your requirements and contact you to arrange your demo.']);form.reset();track('demo_form_submit',{status:'success',backend:'netlify'})}
    catch(err){say('no',['Your request could not be sent. Please try again, or email ',MAIL,' to book your demo.']);track('demo_form_submit',{status:'error',backend:'netlify'})}
    finally{busy=false;fbtn.disabled=false;fbtn.textContent='Request your brand demo'}
    return}
  if(!CONFIG.LEAD_ENDPOINT){say('no',['This form is not connected yet (integration placeholder: LEAD_ENDPOINT), so your request was not sent. Please email ',MAIL,' to book your demo.']);track('demo_form_submit',{status:'not_connected'});return}
  busy=true;fbtn.disabled=true;fbtn.textContent='Sending…';
  try{const ac=new AbortController(),t=setTimeout(()=>ac.abort(),15000);
    const payload={name:data.name,email:data.email,company:data.organisation,role:data.job_title,website:'',started:String(EP_STARTED),need:'Embark+ brand demo',country:data.country,phone:data.phone,origin_site:'embark-growth.com/charity/embark-plus',origin_page:location.pathname,service:'Embark+ brand demo',message:'Embark+ for Charities demo request. Organisation: '+data.organisation+(data.job_title?'. Job title: '+data.job_title:'')+'.'};const r=await fetch(CONFIG.LEAD_ENDPOINT,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(payload),signal:ac.signal});clearTimeout(t);if(r.status===404||r.status===405){say('no',['This preview is not connected to the form service, so nothing was sent. On the live site this request is emailed to the Embark team.']);return}if(!r.ok)throw new Error('http '+r.status);
    say('ok',['Thanks, '+data.name+'. Thank you for getting in touch with Embark. Our team will review your requirements and contact you to arrange your demo.']);form.reset();track('demo_form_submit',{status:'success'})}
  catch(err){say('no',['Your request could not be sent. Please try again, or email ',MAIL,' to book your demo.']);track('demo_form_submit',{status:'error'})}
  finally{busy=false;fbtn.disabled=false;fbtn.textContent='Request your brand demo'}});

/* ---------- sticky mobile CTA ---------- */
const mcta=$('mcta');let pastHero=false,atDemo=false,inWf=false;
const upd=()=>{const on=pastHero&&!atDemo&&!inWf;mcta.classList.toggle('show',on);mcta.setAttribute('aria-hidden',String(!on));mcta.tabIndex=on?0:-1};
new IntersectionObserver(([e])=>{pastHero=!e.isIntersecting&&e.boundingClientRect.top<0;upd()}).observe(document.querySelector('.hero'));
new IntersectionObserver(([e])=>{atDemo=e.isIntersecting;upd()},{threshold:0}).observe($('demo'));
const pinIn=new Set();const pinIO=new IntersectionObserver(es=>{es.forEach(e=>e.isIntersecting?pinIn.add(e.target):pinIn.delete(e.target));inWf=pinIn.size>0;upd()},{rootMargin:'-30% 0px -30% 0px'});pinIO.observe($('wfTrack'));pinIO.observe($('mkTrack'));

/* ---------- nav: current section ---------- */
const navA=[...document.querySelectorAll('.nav-links a')];
const navIO=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)navA.forEach(a=>a.toggleAttribute('aria-current',a.getAttribute('href')==='#'+e.target.id))}),{rootMargin:'-45% 0px -50% 0px'});
['problem','how','markets','results','create','faqs'].forEach(id=>navIO.observe($(id)));

/* ---------- scroll loop (calendar + workflow) ---------- */
let ticking=false;
const onScroll=()=>{if(ticking)return;ticking=true;requestAnimationFrame(()=>{ticking=false;calUpdate();wfUpdate();mkUpdate()})};
addEventListener('scroll',onScroll,{passive:true});addEventListener('resize',onScroll);onScroll();
}
