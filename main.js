gsap.registerPlugin(ScrollTrigger, SplitText);
const clamp=gsap.utils.clamp(0,1), lerp=(a,b,t)=>a+(b-a)*t, vw=()=>innerWidth/100, vh=()=>innerHeight/100;
/* HOLD: how much extra scrolling a finished section stands still for, before the next one comes */
const HOLD=()=>innerHeight*(small()?.3:.55);
const io=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;

/* ---------- content: leave a fact out and it is simply not shown ---------- */
const HERO=[ /* g: colour of the ground haze */
 {id:'ayesha',name:'Ayesha Icon',place:'Jamal Khan, Chattogram',g:'#12385c'},
 {id:'kolpotoru',name:'Kolpotoru',place:'O.R. Nizam Road, Chattogram',g:'#123a6e'},
 {id:'rubicon',name:'Rubicon City',place:'East Vatara, Dhaka',g:'#321540'},
 {id:'zenith',name:'Farhan Zenith 240',place:'Love Lane, Chattogram',g:'#0d0a28',stars:1}];
const HOMES=[
 {id:'charukabya',slug:'charukabya',name:'Charukabya',type:'Residential',city:'Chattogram',place:'O.R. Nizam Road, Chattogram',facts:['20 homes','12 Katha of land'],h:84,sky:'day'},
 {id:'sq',slug:'sq-joljhiri',name:'SQ Joljhiri',type:'Residential',city:'Chattogram',place:'Firingeebazaar, Chattogram',h:69,sky:'dusk'},
 {id:'ayesha',slug:'ayesha-icon',name:'Ayesha Icon',type:'Residential',city:'Chattogram',place:'Jamal Khan, Chattogram',h:76,sky:'day',flip:1},
 {id:'dokhinayan',slug:'dokhinayan',name:'Dokhinayan',type:'Brand Residence',city:'Chattogram',h:73,sky:'dusk',flip:1},
 {id:'celestia',slug:'celestia',name:'Celestia',type:'Brand Residence',city:'Dhaka',h:50,sky:'day'},
 {id:'abode',slug:'abode',name:'Abode',type:'Brand Residence',city:'Dhaka',h:63,sky:'night'}];
const LIFE=[['Rooftop Park','garden','50% 60%'],['Swimming pool','pool-day-hd','50% 70%'],['Game zone','life-game-hd','50% 60%'],['Fitness Zone','gym','50% 60%'],['Parking','life-parking-hd','50% 60%']];
const ECO=[['eng','CPDL Engineering','Real Estate Development & Property Management'],['galleria','Galleria','Premium Hospitality Services'],['vertical','CPDL Vertical','Elevator, Generator & Substation Supply Installation and Commissioning'],['neer','CPDL Neer','Affordable Property Development & Management'],['farm','CPDL Farmhouse','Horticulture, Livestock & Fisheries'],['neosoul','Neo Soul','Facilities and Property Management'],['booboo','BOO BOO World','Social Club for Kids'],['inn','iNN Studio','Where Vision Meets Structure'],['smarthub','Smart Hub','Fully Furnished Studio Office']];
/* news: k category, d date, u address on the live site, i photo, pos which part of the photo to keep */
const STORIES=[
 {t:'Happy Community Meet, Organized By CPDL',k:'Insights',d:'July 26, 2026',u:'blogs/happy-community-meet-organized-by-cpdl',i:'news-meet',pos:'50% 50%'},
 {t:'Real Estate 101: From Land to Wealth ft. CPDL',k:'Insights',d:'September 3, 2026',u:'blogs',i:'story-1-hd',pos:'50% 34%'},
 {t:'Discover refined experiences created around everyday comfort.',k:'Market',d:'September 3, 2026',u:'blogs/discover-refined-experiences-created-around-everyday-comfort',i:'living',pos:'50% 78%'}];
const VOICES=[
 {v:'NKfewxBRVVw',i:'iris',pos:'50% 30%',n:'CPDL IRIS Handover Ceremony',r:'Film, 1 min 18 sec'},
 {i:'entry-hd',pos:'60% 50%',n:'Madhuri Banerjee',r:'Resident, Charukabya',q:'What has impressed us most is that CPDL’s care did not end at handover. At Charukabya, whenever we have needed something looked at, a CPDL team member has followed it through to the end. That kind of attention gives us real peace of mind in our home.'},
 {v:'2IodOEZjZGo',i:'arunima-family',pos:'50% 30%',n:'Connecting Happiness at CPDL Arunima',r:'Film, 1 min 42 sec'},
 {i:'park',pos:'50% 50%',n:'Syeda Nazia Bakht',r:'Landowner, Halishahar Project',q:'CPDL fully delivered on their promise of timeline and build quality. Handing over our family’s ancestral land was an emotional decision, but their team treated the space and our family with utmost respect.'},
 {i:'dokh',pos:'70% 50%',n:'Anisur Rahman',r:'Homeowner, CPDL Dakhinayan',q:'Living in CPDL Dakhinayan has redefined community for our family. The open courtyard and green walk spaces are where my children made their first friends. It is not just a flat; it’s a living neighborhood.'},
 {v:'w-TEGFrKDqk',i:'women',pos:'50% 45%',n:'Happy Community',r:'Film, 2 min 17 sec'},
 {i:'oik2',pos:'45% 50%',n:'Engr. Tanveer Kabir',r:'Managing Director, TK Engineering',q:'As a structural partner, we deeply appreciate CPDL’s uncompromising stance on raw materials. Their meticulous construction milestones make technical collaboration seamless and results world-class.'}];

/* ---------- smooth scroll ---------- */
if(!calm){lenis=new Lenis({lerp:.085});lenis.on('scroll',ScrollTrigger.update);gsap.ticker.add(t=>lenis.raf(t*1000));gsap.ticker.lagSmoothing(0)}
const go=y=>lenis?lenis.scrollTo(y,{duration:1.9}):scrollTo(0,y);

/* ---------- hero: the building stands between the two words ---------- */
(()=>{const H=$('.hero'),box=$('.towers'),sk=$$('.skies i'),ring=$('.ring circle'),N=HERO.length;
 HERO.forEach(h=>{const d=document.createElement('div');d.className='tower';d.innerHTML=`<img src="img/hero-${h.id}-wide.webp" alt="${h.name}, a CPDL building">`;box.append(d);gsap.set(d,{xPercent:-50})});
 const T=$$('.tower');let at=0,busy=false,timer,held=false,next=null;
 const cap=i=>{$('.cap b').textContent=HERO[i].name;$('.cap span').textContent=HERO[i].place;H.style.setProperty('--g',HERO[i].g)};
 const wait=()=>{timer&&timer.kill();if(calm)return;timer=gsap.fromTo(ring,{strokeDashoffset:188.5},{strokeDashoffset:0,duration:8.4,ease:'none',onComplete:()=>show(at+1)});if(held||scrollY>innerHeight)timer.pause()};
 window.__heroHold=h=>{held=h;if(!timer)return;h?timer.pause():scrollY<innerHeight&&timer.resume()};
 /* a click that lands while something is still moving is remembered, not lost */
 const free=()=>{busy=false;const n=next;next=null;if(n!==null&&n!==at)show(n)};
 function show(n){n=(n+N)%N;if(busy){next=n;return}if(n===at)return;busy=true;const o=at,d=calm?.01:1;at=n;wait();
  gsap.timeline({onComplete(){gsap.set(T[o],{visibility:'hidden'});free()}})
   .to(T[o],{yPercent:104,duration:.9*d,ease:'power3.in'},0)
   .to(sk[o],{opacity:0,duration:1.5*d,ease:'none'},.35*d).to(sk[n],{opacity:1,duration:1.5*d,ease:'none'},.2*d)
   .to('.stars',{opacity:HERO[n].stars?1:0,duration:1.2*d},.4*d)
   .to('.cap',{opacity:0,y:-14,duration:.3*d},0).add(()=>cap(n),.7*d).fromTo('.cap',{y:18},{opacity:1,y:0,duration:.6*d,ease:'power3.out',immediateRender:false},1*d)
   .set(T[n],{visibility:'visible',yPercent:104},.7*d).to(T[n],{yPercent:0,duration:1.35*d,ease:'power4.out'},.75*d)}
 cap(0);gsap.set(sk[0],{opacity:1});gsap.set(T[0],{visibility:'visible'});
 if(!calm){const a=new SplitText('.h-back',{type:'chars',charsClass:'ch',aria:'none'}),b=new SplitText('.h-front',{type:'chars',charsClass:'ch',aria:'none'});busy=true;
  const words=built=>{const t=gsap.timeline({onComplete:free});t.call(wait,null,.05);if(!built)t.from(T[0],{yPercent:104,duration:1.7,ease:'power4.out'},.2);
   t.from(a.chars,{yPercent:60,opacity:0,duration:1.2,stagger:.03,ease:'power4.out'},.35).from(b.chars,{yPercent:60,opacity:0,duration:1.2,stagger:.03,ease:'power4.out'},.6).from('.ask',{y:40,opacity:0,duration:1,ease:'power3.out',clearProps:'transform,opacity'},1.2).from('.cap,.turn',{opacity:0,duration:.8},1.4).from('.bar .l,.bar .r',{opacity:0,duration:.8,clearProps:'opacity'},1.4);return t};
  /* preloader: four doors open one behind the other while the first screen loads; the last door is a real opening onto the page */
  const pre=$('.load');if(!root.classList.contains('intro')||scrollY>10){root.classList.remove('intro');pre.remove();words(false)}
  else{const later=words(true).pause(0),D=$$('.door',pre),im=$$('.door img',pre),jobs=[document.fonts.ready,$('img',T[0]).decode(),...im.map(i=>i.decode())],o={p:0},t0=performance.now();let got=0;
   jobs.forEach(j=>j.catch(()=>{}).then(()=>got++));lenis&&lenis.stop();const soft=t=>t*t*(3-2*t);
   /* first a line of light, as tall as a door; then each door slides open from its middle */
   const put=()=>{const s=(o.p-.1)/.9;D.forEach((d,k)=>{const q=clamp((s-k*.22)/.34),w=.5*soft(q),y=k?0:50*(1-soft(clamp(o.p/.1)));d.style.clipPath=`inset(${y}% ${(.5-Math.max(w,k?0:.0022))*100}%)`;im[k].style.transform=`scale(${1.22-.22*soft(q)})`})};put();
   /* never ahead of the real loading, never faster than the eye, never stuck longer than 8 seconds */
   const tick=(t,dt)=>{const real=performance.now()-t0>8000?1:got/jobs.length;o.p=Math.min(Math.max(real,.1),o.p+Math.min(dt,50)/2400);put();if(o.p>=1){gsap.ticker.remove(tick);enter()}};gsap.ticker.add(tick);
   const enter=()=>{const e={w:0,h:0};gsap.timeline({onComplete(){pre.remove();root.classList.remove('intro');lenis&&!root.classList.contains('find-on')&&lenis.start();try{sessionStorage.setItem('cpdl-doors','1')}catch(e){}}})
     .to(e,{w:1,duration:1.7,ease:'power3.inOut',onUpdate(){const W=innerWidth,H=innerHeight,x=W/2*(1-e.w),y=H*.22*(1-e.h);pre.style.clipPath=`path(evenodd,"M0 0H${W}V${H}H0ZM${x} ${y}H${W-x}V${H-y}H${x}Z")`}},.1)
     .to(e,{h:1,duration:1.15,ease:'power3.inOut'},.65).fromTo('.towers',{scale:1.14,transformOrigin:'50% 100%'},{scale:1,duration:2,ease:'power3.out',clearProps:'scale'},.5).add(()=>later.play(),1.2)}}}
 $('.turn .next').onclick=()=>show(at+1);$('.turn .prev').onclick=()=>show(at-1);
 let sx=null;H.addEventListener('dragstart',e=>e.preventDefault());H.addEventListener('pointerdown',e=>{if(!e.target.closest('button,a,.ask'))sx=e.clientX});addEventListener('pointerup',e=>{if(sx!==null&&Math.abs(e.clientX-sx)>70)show(at+(e.clientX<sx?1:-1));sx=null});
 if(!calm){const q=[['.towers',-22],['.h-front',-34]].map(([s,k])=>[gsap.quickTo(s,'x',{duration:1.1,ease:'power3'}),k]);H.addEventListener('pointermove',e=>{const m=e.clientX/innerWidth-.5;q.forEach(([f,k])=>f(m*k))});
  gsap.timeline({scrollTrigger:{trigger:H,start:'top top',end:'bottom top',scrub:true,invalidateOnRefresh:true,onLeave:()=>timer&&timer.pause(),onEnterBack:()=>timer&&!held&&timer.resume()}}).to('.h-back',{y:()=>-20*vh(),ease:'none'},0).to('.towers',{y:()=>18*vh(),ease:'none'},0).to('.h-front',{y:()=>-26*vh(),ease:'none'},0).to('.skies',{y:()=>12*vh(),ease:'none'},0)}
 window.__hero=show})();

/* ---------- since 2004: the lights come on, floor by floor ---------- */
(()=>{const cv=$('.house canvas'),g=cv.getContext('2d'),im=new Image(),off=$('.house img'),C=26,R=34,cw=845/C,ch=928/R;im.src='img/night-on.webp';
 let s=7;const rnd=()=>(s=(s*16807)%2147483647)/2147483647;const cells=[];for(let r=0;r<R;r++)for(let c=0;c<C;c++)cells.push([c,r,.75*(1-r/R)+.25*rnd()]);
 const sw=calm?null:new SplitText('.big',{type:'words'});const nums=$$('.facts dd');
 let lastP=-1;let lit=[];const measure=()=>{const c=document.createElement('canvas');c.width=C;c.height=R;const x=c.getContext('2d',{willReadFrequently:true}),px=i=>{x.drawImage(i,0,0,C,R);return x.getImageData(0,0,C,R).data};const a=px(im).slice(),b=px(off);lit=cells.filter(([c,r])=>{if(c<8||c>17)return false;const k=(r*C+c)*4;return a[k]+a[k+1]-b[k]-b[k+1]>34})};
 /* the evening settles over the whole photo; only cells holding a lit window switch on one by one */
 const draw=p=>{if(p===lastP)return;lastP=p;g.clearRect(0,0,845,928);g.globalAlpha=clamp((p-.55)/.45);g.drawImage(im,0,0);lit.forEach(([c,r,t])=>{const a=clamp((p*1.12-t)*9);if(a<=0)return;g.globalAlpha=a;const x=Math.floor(c*cw),y=Math.floor(r*ch),w=Math.ceil((c+1)*cw)-x,h=Math.ceil((r+1)*ch)-y;g.drawImage(im,x,y,w,h,x,y,w,h)});g.globalAlpha=1};
 const f=p=>{const q=clamp(p/.82);draw(q);if(sw)sw.words.forEach((w,i)=>w.style.opacity=.24+.76*clamp((q*1.15*sw.words.length-i)/5));const n=io(clamp((p-.38)/.42));nums.forEach(e=>e.textContent=Math.round(e.dataset.n*n)+'+');gsap.set('.house',{y:-12*vh()*p})};
 Promise.all([im.decode(),off.decode()]).catch(()=>{}).then(()=>{measure();lastP=-1;if(calm){draw(1);return}ScrollTrigger.create({trigger:'.since',start:'top top',end:()=>'+='+(innerHeight*1.64+HOLD()),pin:true,onUpdate:s=>f(s.progress*(s.end-s.start)/innerHeight/2),onRefresh:s=>f(s.progress*(s.end-s.start)/innerHeight/2),refreshPriority:9});ScrollTrigger.sort();ScrollTrigger.refresh();f(0)})})();

/* ---------- six homes, five layers, one camera move ---------- */
(()=>{const row=$('.row'),sky=$('.sky'),near=$('.near'),ul=$('.list ul'),N=HOMES.length;
 HOMES.forEach((h,i)=>{sky.insertAdjacentHTML('beforeend',`<img src="img/sky-${h.sky}.webp" alt="" ${h.flip?'style="scale:-1 1"':''}>`);
  row.insertAdjacentHTML('beforeend',`<div class="nm" aria-hidden="true">${h.name}</div>`);
  const li=document.createElement('li');li.innerHTML=`<button>${h.name}</button>`;$('button',li).onclick=()=>to(i);ul.append(li)});
 HOMES.forEach(h=>row.insertAdjacentHTML('beforeend',`<div class="bd b-${h.id}" style="--h:${h.h};--r:${PROJECTS.find(p=>p.id===h.id).r}"><a href="${pageOf(h)}" tabindex="-1" draggable="false"><img class="ln" src="img/ln-${h.id}.webp" alt=""><img class="ph" src="img/st-${h.id}.webp" alt="${h.name}"></a></div>`));
 const nm=$$('.nm'),bd=$$('.bd'),ph=$$('.bd .ph'),ln=$$('.bd .ln'),sk=$$('img',sky),li=$$('li',ul),info=$('.info');let cur=-1,st,D=new Set();
 const hold=u=>{const s=Math.sign(u),a=Math.abs(u);return a>=1?s*a:s*io(clamp((a-.1)/.9))};
 /* LEAD: scroll spent on the first home while its drawing fills in, the same way as the others */
 const LEAD=.55,ALL=N-1+LEAD;
 function f(p){const raw=p*ALL-LEAD,v=Math.max(0,raw);let k=Math.round(v),e=k+hold(v-k);const base=Math.floor(v),fr=v-base;e=base+io(clamp((fr-.18)/.64));
  gsap.set(sky,{x:-e/(N-1)*20*vw()+10*vw()});gsap.set('.far',{x:-e*26*vw()});gsap.set(near,{x:-e*92*vw()});
  sk.forEach((s,i)=>s.style.opacity=i===0?1:clamp(e-i+1));
  nm.forEach((n,i)=>{const d=i-e;n.style.visibility=Math.abs(d)<1.1?'visible':'hidden';gsap.set(n,{x:d*112*vw()})});
  bd.forEach((b,i)=>{const d=i-e;const on=Math.abs(d)<1.2;b.style.visibility=on?'visible':'hidden';if(!on)return;gsap.set(b,{xPercent:-50,x:d*92*vw()});const r=calm?1:clamp((raw-i+(i?.36:.45))/.34);ph[i].style.clipPath=`inset(${(1-r)*100}% 0 0 0)`;ln[i].style.opacity=r<1?1:0});
  k=Math.round(e);if(k!==cur){cur=k;const h=HOMES[k];li.forEach((l,i)=>l.classList.toggle('on',i===k));const put=()=>info.innerHTML=`<b>${h.name}</b>${[h.type,h.place||h.city,...(h.facts||[])].map(x=>`<span>${x}</span>`).join('')}<a href="${pageOf(h)}">View ${h.name}</a>`;
   put();if(!calm)gsap.fromTo(info.children,{y:18,opacity:0},{y:0,opacity:1,duration:.6,stagger:.05,ease:'power3.out',overwrite:true})}
  const L=li[0].offsetHeight,U=ul.offsetHeight;gsap.set('.mark',{y:-U+L*(1+e)})}
 st=ScrollTrigger.create({trigger:'.homes',start:'top top',end:()=>'+='+(innerHeight*1.5*ALL+HOLD()),pin:true,onUpdate:s=>f(clamp(s.progress*(s.end-s.start)/(s.end-s.start-HOLD()))),onRefresh:s=>f(clamp(s.progress*(s.end-s.start)/(s.end-s.start-HOLD()))),refreshPriority:8});f(0);
 const to=i=>go(st.start+(st.end-st.start-HOLD())*(i+LEAD)/ALL);
 if(!calm){const q=[['.nm',6],['.near',-26],['.far',-5]].map(([s,k])=>[gsap.quickTo(s,'y',{duration:1.1,ease:'power3'}),k]);$('.homes').addEventListener('pointermove',e=>{const m=e.clientY/innerHeight-.5;q.forEach(([a,k])=>a(m*k))})}
 window.__home=to})();

/* ---------- happy family opens into happy community ---------- */
(()=>{const fr=$('.frame'),v=$$('.frame video'),h=$('.happy h2'),a=$('span',h),r=$('.roll'),b=$$('.roll b');v.forEach(x=>x.playbackRate=.5);
 let w1,w2,under=0;const size=()=>{under=innerHeight*.045+24+Math.max(...$$('.say').map(s=>s.offsetHeight+parseFloat(getComputedStyle(s).bottom)-innerHeight*.045));w1=b[0].firstChild?(()=>{const g=document.createRange();g.selectNodeContents(b[0]);return g.getBoundingClientRect().width})():0;const g=document.createRange();g.selectNodeContents(b[1]);w2=g.getBoundingClientRect().width};
 size();addEventListener('resize',size);document.fonts.ready.then(size);
 const f=p=>{const o=io(clamp(p/.36)),c=io(clamp((p-.56)/.2)),H=h.offsetHeight,A=a.offsetWidth,W=h.offsetWidth;
  fr.style.clipPath=`inset(${lerp(phone()?28:20,0,o)*vh()}px ${lerp(phone()?22:36,0,o)*vw()}px round ${lerp(1.6,0,o)*vw()}px)`;v.forEach((x,i)=>gsap.set(x,{scale:lerp(.72,i?1.2:1,o),transformOrigin:i?'0% 100%':'50% 50%'}));
  /* on small screens the words stand above the text, not beside it */
  const y=lerp(innerHeight/2-H/2,innerHeight-H-(small()?under:7*vh()),o);gsap.set(h,{y});
  /* "Happy" stays, the second word changes; it travels from the right edge to sit under it */
  const up=io(clamp(p/.17)),over=io(clamp((p-.13)/.22));gsap.set(a,{y:lerp(0,-H*.92,up)});gsap.set(r,{x:lerp(r.offsetWidth-w1,-(W-r.offsetWidth),over)});r.style.textAlign='left';
  b.forEach((x,i)=>{x.style.textAlign='left';gsap.set(x,{yPercent:-100*c})});
  v[1].style.clipPath=`inset(${(1-c)*100}% 0 0 0)`;gsap.set(v[0],{yPercent:-14*c});
  $('.say-1').style.opacity=clamp((p-.34)/.06)*(1-clamp((p-.55)/.06));$('.say-2').style.opacity=clamp((p-.76)/.08);$('.say-2').style.pointerEvents=p>.78?'auto':'none'};
 const go2=on=>v.forEach(x=>on?x.play().catch(()=>{}):x.pause());
 const st=ScrollTrigger.create({trigger:'.happy',start:'top top',end:'+=360%',pin:true,onUpdate:s=>f(s.progress),onRefresh:s=>f(s.progress),refreshPriority:7});f(0);ScrollTrigger.create({trigger:'.happy',start:'top bottom',end:()=>st.end+innerHeight,onToggle:s=>go2(s.isActive),refreshPriority:6})})();

/* ---------- lifestyle ---------- */
(()=>{const p=$('.panels');LIFE.forEach(([t,i,pos],n)=>{const b=document.createElement('button');b.innerHTML=`<img src="img/${i}.webp" alt="" style="object-position:${pos}"><span>${t}</span>`;b.setAttribute('aria-pressed',n===0);const open=()=>$$('button',p).forEach(x=>x.setAttribute('aria-pressed',x===b));b.onfocus=b.onclick=open;b.onpointerenter=e=>e.pointerType==='mouse'&&open();p.append(b)});
 if(!calm){gsap.from('.panels button',{clipPath:'inset(100% 0 0 0 round 1.1vw)',y:i=>90+i*34,duration:1.4,stagger:.09,ease:'power4.out',clearProps:'clipPath,transform',scrollTrigger:{trigger:'.panels',start:'top 78%'}})}})();

/* ---------- ecosystem: one company in the light, eight around it ---------- */
(()=>{const w=$('.orbit'),n=$('.now'),R=23.5,G=.29;
 /* unit: the same --u the stylesheet draws the circle with */
 const u=()=>w.getBoundingClientRect().width/57.2,spot=s=>{if(s<0)return{x:0,y:0};const a=-Math.PI/2+s*Math.PI/4;return{x:Math.cos(a)*R*u(),y:Math.sin(a)*R*u()}};
 const k=1000/66*R,at=(a,r)=>`${Math.cos(a)*r} ${Math.sin(a)*r}`,arc=(a,b,r)=>`M${at(a,r)}A${r} ${r} 0 0 1 ${at(b,r)}`;
 $('.arcs').innerHTML=Array.from({length:8},(_,i)=>{const a=-Math.PI/2+i*Math.PI/4;return `<path class="a" pathLength="1" stroke-width="2" vector-effect="non-scaling-stroke" opacity=".75" d="${arc(a+G,a+Math.PI/4-G,k)}"/>`}).join('');
 /* the dial: 180 fine gold marks around the light, two lights running along the orbit, a ring that spreads when a company is chosen. */
 const cv=$('.dial'),g=cv.getContext('2d'),T=Math.PI*2,M={a:calm?1:0,from:0,at:-9,_:0},gap=(a,b)=>{const d=Math.abs(a-b)%T;return d>Math.PI?T-d:d};let U=0,now=0;
 const fit=()=>{const r=Math.min(devicePixelRatio||1,2);U=u()*r;cv.width=cv.height=Math.round(66*U)};fit();
 const paint=t=>{now=t;g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,cv.width,cv.height);g.translate(cv.width/2,cv.height/2);g.lineCap='round';g.strokeStyle=g.fillStyle='#ffd7a3';
  const w=(t-M.at)/1.5,head=t*.3;
  for(let i=0;i<180;i++){const f=i/180;if(f>M.a)break;const a=f*T-Math.PI/2,back=((head-a)%T+T)%T;let b=calm?.25:Math.exp(-back*1.5)*.7;
   if(w<1.3)b+=Math.exp(-(((gap(a,M.from)-w*Math.PI)/.24)**2))*1.1*(1-w*.55);b=Math.min(b,1.15);
   const r0=13.5*U,r1=(i%15?14.25:14.75)*U+b*1.15*U;g.globalAlpha=Math.min(1,(i%15?.26:.5)+b*.8);g.lineWidth=U*(.075+b*.06);g.beginPath();g.moveTo(Math.cos(a)*r0,Math.sin(a)*r0);g.lineTo(Math.cos(a)*r1,Math.sin(a)*r1);g.stroke()}
  /* lights on the orbit; they pass behind the logos */
  if(!calm)for(const z of [0,Math.PI]){const h=-t*.2+z;for(let i=0;i<46;i++){const a=h+i*.022,s=gap(((a+Math.PI/2)%(Math.PI/4)+Math.PI/4)%(Math.PI/4),0),e=Math.min(s,Math.PI/4-s),v=clamp((e-G)/.05+1)*(e>G-.05?1:0);if(!v)continue;g.globalAlpha=v*M.a*(1-i/46)**2;g.lineWidth=U*(.34-.24*i/46);g.beginPath();g.arc(0,0,R*U,a,a+.024);g.stroke()}}
  /* outer ring, fading into the night at both ends, with one small bead */
  g.lineWidth=U*.07;for(let i=0;i<70;i++){const a=Math.PI*(.6+.8*i/70);g.globalAlpha=.5*Math.sin(Math.PI*i/70)*M.a;g.beginPath();g.arc(0,0,30.5*U,a,a+Math.PI*.8/70);g.stroke()}
  if(!calm){const k=(t*.035)%1,a=Math.PI*(1.4-.8*k);g.globalAlpha=Math.sin(Math.PI*k)*M.a;g.beginPath();g.arc(Math.cos(a)*30.5*U,Math.sin(a)*30.5*U,.32*U,0,T);g.fill()}
  if(w>0&&w<1)for(const d of [0,.16]){const q=clamp((w-d)/(1-d));if(!q)continue;g.globalAlpha=(1-q)**1.6*.7;g.lineWidth=U*.14*(1-q*.6);g.beginPath();g.arc(0,0,U*lerp(11.5,31,1-(1-q)**2.4),0,T);g.stroke()}};
 if(calm)paint(0);else{const run=t=>paint(t);ScrollTrigger.create({trigger:'.eco',start:'top bottom',endTrigger:'.trust',end:'top top',onToggle:s=>s.isActive?gsap.ticker.add(run):gsap.ticker.remove(run)});}
 let c=1,s=0;const B=ECO.map(([id,t],i)=>{const b=document.createElement('button');b.innerHTML=`<span><img class="w" src="img/lw-${id}.webp" alt=""><img class="c" src="img/lg-${id}.webp" alt=""></span>`;b.setAttribute('aria-label',t);b.slot_=i===c?-1:s++;w.append(b);return b});
 const put=(b,d)=>{const p=spot(b.slot_),z=b.slot_<0?1.5:1;gsap.to(b,{...p,scale:z,duration:d,ease:'power3.inOut',overwrite:true,onComplete(){if(!b.matches(':hover'))b.still=false}})};
 const say=()=>{B.forEach((b,j)=>b.setAttribute('aria-pressed',j===c));$('h3',n).textContent=ECO[c][1];$('p',n).textContent=ECO[c][2]};
 /* the chosen company and the one in the light trade places */
 const pick=i=>{if(i===c)return;const a=B[i],o=B[c];M.from=-Math.PI/2+a.slot_*Math.PI/4;M.at=now;o.slot_=a.slot_;a.slot_=-1;c=i;o.still=true;say();a.style.zIndex=2;o.style.zIndex=1;put(a,calm?0:.95);put(o,calm?0:.95);
  if(!calm){gsap.fromTo(n.children,{y:14,opacity:0},{y:0,opacity:1,duration:.5,stagger:.06,ease:'power3.out',overwrite:true});gsap.fromTo('.disc',{scale:.94},{scale:1,duration:1.1,ease:'power3.out',overwrite:true})}};
 B.forEach((b,i)=>{put(b,0);b.onclick=()=>pick(i);
  /* pointing chooses too, once the pointer rests; a logo that lands under a resting pointer does not jump back */
  let t;b.onpointerenter=e=>{if(e.pointerType==='mouse'&&!b.still)t=setTimeout(()=>pick(i),160)};b.onpointerleave=()=>{clearTimeout(t);b.still=false}});say();
 addEventListener('resize',()=>{B.forEach(b=>put(b,0));fit();if(calm)paint(0)});
 if(!calm){const t=gsap.timeline({defaults:{ease:'power2.out'},scrollTrigger:{trigger:w,start:'top 82%',end:'top 14%',scrub:.6}});
  t.from('.disc',{scale:.5,opacity:0,duration:.5},0).from('.orbit .glow',{opacity:0,duration:.8},.1);
  B.forEach(b=>{const p=spot(b.slot_);t.from($('span',b),{x:-p.x*.8,y:-p.y*.8,scale:.45,opacity:0,duration:.7},b.slot_<0?0:.18+b.slot_*.03)});
  t.fromTo('.arcs .a',{strokeDasharray:'1 1',strokeDashoffset:1},{strokeDashoffset:0,duration:.4,stagger:.03},.6).to(M,{a:1,duration:.75},.3)}
 window.__eco=pick})();

/* ---------- testimonials: films and words on one rail ---------- */
(()=>{const r=$('.rail');const dl=$('.player');
 const play=v=>{$('div',dl).innerHTML=`<iframe src="https://www.youtube-nocookie.com/embed/${v}?autoplay=1&rel=0" title="CPDL film" allow="autoplay; fullscreen"></iframe>`;dl.showModal();lenis&&lenis.stop()};$('button',dl).onclick=()=>dl.close();dl.onclose=()=>{$('div',dl).innerHTML='';lenis&&lenis.start()};
 VOICES.forEach(v=>{const d=document.createElement('article');d.className='vc '+(v.v?'film':'quote');d.innerHTML=`<div class="im"><img src="img/${v.i}.webp" alt="" draggable="false" style="object-position:${v.pos}"></div><div class="tx">${v.q?`<blockquote>${v.q}</blockquote><cite><b>${v.n}</b>${v.r}</cite>`:`<h3>${v.n}</h3><p>${v.r}</p>`}</div>${v.v?`<button class="play" aria-label="Play film: ${v.n}">Play</button>`:''}`;if(v.v)$('.play',d).onclick=()=>moved<6&&play(v.v);r.append(d)});
 const C=$$('.vc',r),im=C.map(c=>$('.im img',c));let at=0,x=0,moved=0;
 const max=()=>Math.max(0,r.scrollWidth-innerWidth),pos=i=>Math.min(C[i].offsetLeft-C[0].offsetLeft,max());
 const put=v=>{x=v;gsap.set(r,{x:-v});if(!calm)C.forEach((c,i)=>gsap.set(im[i],{xPercent:clamp((c.offsetLeft-v+c.offsetWidth)/(innerWidth+c.offsetWidth))*-10+5}))};put(0);
 const o={v:0};const slide=i=>{at=Math.max(0,Math.min(C.length-1,i));o.v=x;gsap.to(o,{v:pos(at),duration:calm?.01:1.1,ease:'power4.out',overwrite:true,onUpdate:()=>put(o.v)})};
 const near=v=>C.reduce((b,c,i)=>Math.abs(pos(i)-v)<Math.abs(pos(b)-v)?i:b,0);
 $('.trust .next').onclick=()=>slide(at+1);$('.trust .prev').onclick=()=>slide(at-1);
 let d=null,last,vel;r.onpointerdown=e=>{moved=0;if(e.target.closest('.play'))return;d=[e.clientX,x];last=e.clientX;vel=0;gsap.killTweensOf(o);r.setPointerCapture(e.pointerId);r.classList.add('drag')};
 r.onpointermove=e=>{if(!d)return;const k=d[0]-e.clientX;moved=Math.abs(k);vel=last-e.clientX;last=e.clientX;let v=d[1]+k;if(v<0)v*=.35;if(v>max())v=max()+(v-max())*.35;put(v)};
 r.onpointerup=r.onpointercancel=()=>{if(!d)return;const s=x-d[1];d=null;r.classList.remove('drag');let n=near(x+vel*9);if(n===at&&Math.abs(s)>60)n=at+Math.sign(s);slide(n)};
 r.onkeydown=e=>{if(e.key==='ArrowRight')slide(at+1);if(e.key==='ArrowLeft')slide(at-1)};r.addEventListener('focusin',e=>{const i=C.findIndex(c=>c.contains(e.target));if(i>=0&&i!==at&&e.target.matches(':focus-visible'))slide(i)});r.addEventListener('scroll',()=>r.scrollLeft=0);addEventListener('resize',()=>put(pos(at)));
 if(!calm)gsap.from(C.slice(0,3),{x:()=>30*vw(),duration:1.5,stagger:.08,ease:'power4.out',clearProps:'transform',scrollTrigger:{trigger:'.rail',start:'top 80%'}});window.__voice=slide})();

/* ---------- news and insights: a reading list; the story you choose opens in place ---------- */
(()=>{const N=$('.news'),ul=$('.n-list');let at=0;
 STORIES.forEach((s,i)=>ul.insertAdjacentHTML('beforeend',`<li><div class="n-im"><img src="img/${s.i}.webp" alt="" style="object-position:${s.pos}"></div><h3><button type="button">${s.t}</button></h3><p class="n-meta"><span>${s.k}</span><time>${s.d}</time></p><a class="btn n-read" aria-label="Read story: ${s.t}">Read Story</a></li>`));
 const L=$$('li',ul);
 /* where each part sits when a story is closed and when it is open; the photo takes whatever height the title leaves */
 const place=()=>{const v=vh(),cs=getComputedStyle(N),probe=document.createElement('i');probe.style.cssText='position:absolute;visibility:hidden;width:0;height:var(--O)';N.append(probe);const O=probe.offsetHeight;probe.style.height='var(--C)';const C=probe.offsetHeight;probe.remove();
  L.forEach((l,i)=>{const t=$('h3',l).offsetHeight,m=$('.n-meta',l).offsetHeight,b=$('.n-read',l).offsetHeight,top=i?2.4*v:0,end=O-2.6*v,m1=end-m,t1=m1-t-.7*v,t0=(C-t*.64-m-.3*v)/2;
   const o={top,ph:t1-2.4*v-top,t0,t1,m0:t0+t*.64+.3*v,m1,b0:(C-b)/2,b1:end-b};for(const k in o)l.style.setProperty('--'+k,o[k]+'px')})};
 const show=i=>{const was=at;at=(i+L.length)%L.length;
  /* words step aside while the photos move, so nothing is read across a picture */
  if(!calm&&was!==at)[was,at].forEach(j=>gsap.timeline().to($$('h3,.n-meta,.n-read',L[j]),{opacity:0,duration:.12,overwrite:true}).to($$('h3,.n-meta,.n-read',L[j]),{opacity:1,duration:.45,ease:'power1.out'},.62));L.forEach((l,j)=>{l.classList.toggle('on',j===at);$('h3 button',l).setAttribute('aria-expanded',j===at)})};
 show(0);place();addEventListener('resize',place);document.fonts.ready.then(place);
 L.forEach((l,i)=>l.onclick=e=>{if(i!==at&&!e.target.closest('a'))show(i)});
 if(!calm)gsap.from(L,{y:i=>70+i*30,opacity:0,duration:1.3,stagger:.12,ease:'power4.out',clearProps:'transform,opacity',scrollTrigger:{trigger:N,start:'top 62%'}});
 window.__story=show})();

/* ---------- get a solution ---------- */
(()=>{const f=$('.end form'),sent=$('.sent');$$('input[name=need]',f).forEach(r=>r.onchange=()=>{$('.land',f).hidden=f.need.value!=='land'});
 f.onsubmit=e=>{e.preventDefault();const bad=$$('input[required]',f).filter(i=>i.type==='checkbox'?!i.checked:!i.value.trim());$$('input',f).forEach(i=>i.setAttribute('aria-invalid',bad.includes(i)));if(bad.length){sent.textContent=bad[0].type==='checkbox'?'Please accept the terms so CPDL can call you.':'Please add your '+(bad[0].name==='name'?'name':'phone number')+'.';bad[0].focus();return}sent.textContent='This preview does not send yet. The form will be connected before launch.'};
 $('.mail form').onsubmit=e=>{e.preventDefault();$('.note').textContent='This preview does not send yet. The newsletter will be connected before launch.'};
 if(!calm){gsap.fromTo('.end .bg',{scale:1},{scale:1.06,ease:'none',scrollTrigger:{trigger:'.end',start:'top bottom',end:'bottom bottom',scrub:.6}});}})();

/* ---------- Featured properties and Lifestyle arrive letter by letter, like the hero words, once their section has opened ---------- */
if(!calm)[['.homes','.head h2',30],['.life','.life h2',74]].forEach(([t,h,at])=>{const s=new SplitText(h,{type:'words,chars'});
  gsap.from(s.chars,{yPercent:60,opacity:0,duration:1.2,stagger:.03,ease:'power4.out',scrollTrigger:{trigger:t,start:`top ${at}%`}})});

/* ---------- from the ecosystem on, headings settle from narrow to normal width ---------- */
if(!calm)$$('.eco h2,.trust h2,.news h2').forEach(h=>{const s=new SplitText(h,{type:'words,chars'});gsap.from(s.chars,{fontStretch:'75%',opacity:0,duration:1.1,stagger:.025,ease:'power3.out',scrollTrigger:{trigger:h,start:'top 85%'}})});

/* "Get a Solution" rises letter by letter, exactly like the two hero words */
if(!calm){const s=new SplitText('.end h2',{type:'words,chars'});gsap.from(s.chars,{yPercent:60,opacity:0,duration:1.2,stagger:.03,ease:'power4.out',scrollTrigger:{trigger:'.end h2',start:'top 78%'}})}

/* ---------- a finished section waits for one more scroll before the next one comes; one that is shorter than the screen does not ---------- */
if(!calm)['.life','.eco','.trust','.news'].forEach((s,i)=>ScrollTrigger.create({trigger:s,start:'bottom bottom',end:()=>'+='+($(s).offsetHeight<innerHeight-2?0:HOLD()),pin:true,refreshPriority:5-i}));

/* ---------- from section to section, up to Lifestyle; from the ecosystem on the page simply scrolls ----------
   p runs 0 to 1 while the next section travels one screen. No scrolling is added, no colours are blended.
   window: the next section rises as a window that widens     cover: it rises over the last one, which stands still
   card:   the last section draws in to a card and leaves */
/* on phones and tablets the finger moves the page directly, so the sections simply follow each other there */
if(!calm&&!small())(()=>{const J=[['.since','.homes','window'],['.homes','.happy','cover'],['.happy','.life','card']].map(([a,b,k])=>{const A=$(a),B=$(b),sh=document.createElement('div');sh.className='shade';A.append(sh);return{A,B,k,sh,p:-1}});
 const soft=t=>t*t*(3-2*t),outer=e=>e.closest('.pin-spacer')||e;
 const rest=j=>{j.A.style.translate=j.A.style.clipPath=j.B.style.clipPath=j.A.style.scale=j.A.style.transformOrigin='';j.sh.style.opacity=0};
 const put=()=>{const H=innerHeight,W=innerWidth,top=J.map(j=>outer(j.B).getBoundingClientRect().top);
  /* first put away whatever has finished, then place what is moving: neighbours share a section */
  let n=0;J.forEach((j,i)=>{let p=clamp(1-top[i]/H);p=p<.0015?0:p>.9985?1:p;if(p!==j.p){j.p=p;n++;if(p===0||p===1)rest(j)}});if(!n)return;
  J.forEach(({A,B,k,sh,p})=>{if(p<=0||p>=1)return;const e=soft(p);
   if(k!=='card')A.style.translate=`0 ${p*H}px`;
   if(k==='window'){B.style.clipPath=`inset(0 ${(1-e)*W*.2}px 0 round ${(1-e)*W*.022}px)`;sh.style.opacity=p*.62}
   if(k==='cover')sh.style.opacity=p*.7;
   if(k==='card'){/* shrink towards its own bottom edge, wherever the pin has left it */A.style.transformOrigin=`50% ${A.offsetHeight+gsap.getProperty(A,'y')}px`;A.style.scale=1-e*.3;A.style.clipPath=`inset(0 round ${Math.min(1,p*3)*W*.026}px)`}})};
 ScrollTrigger.addEventListener('refreshInit',()=>J.forEach(j=>{rest(j);j.p=-1}));ScrollTrigger.addEventListener('refresh',put);
 lenis.on('scroll',put);addEventListener('scroll',put,{passive:true});put()})();

/* ---------- header follows the section behind it ---------- */
(()=>{const S=[...$$('section'),$('footer')],wa=$('.wa');Header(()=>{const s=S.findLast(s=>{const r=s.getBoundingClientRect();return r.top<=50&&r.bottom>50});return s?s.dataset.tone:'light'});
 const f=()=>wa.classList.toggle('hide',scrollY<innerHeight*.6);addEventListener('scroll',f,{passive:true});f();
 /* links to a part of this page glide there; a link from the results page lands on it */
 const spot=h=>{const t=$(h);return t.id==='top'?0:(t.closest('.pin-spacer')||t).getBoundingClientRect().top+scrollY};
 $$('a[href^="#"]').forEach(a=>a.onclick=e=>{e.preventDefault();__menu(false);__find(false);go(spot(a.getAttribute('href')))});
 document.fonts.ready.then(()=>{ScrollTrigger.refresh();const h=location.hash;if(!/^#(since|properties|community|news|contact)$/.test(h))return;
  /* the page still grows while its pictures arrive: stay on the spot until it has settled or the visitor moves */
  const land=()=>{const y=spot(h);if(Math.abs(y-scrollY)>2){if(lenis){lenis.resize();lenis.scrollTo(y,{immediate:true,force:true})}else scrollTo(0,y)}};land();
  const t=setInterval(land,120),stop=()=>clearInterval(t);setTimeout(stop,3000);['wheel','pointerdown','keydown','touchstart'].forEach(e=>addEventListener(e,stop,{once:true,passive:true}))})})();
