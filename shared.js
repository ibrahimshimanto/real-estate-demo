/* used by the homepage and the results page */
const $=(s,p=document)=>p.querySelector(s), $$=(s,p=document)=>[...p.querySelectorAll(s)];
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
const root=document.documentElement;
/* the same two sizes as responsive.css */
const small=()=>matchMedia('(max-width:1099px)').matches,phone=()=>matchMedia('(max-width:700px)').matches;
const HOMEPAGE=!!$('.hero');
gsap.globalTimeline.timeScale(.8); /* one place for the pace of every animation: 1 is the old speed, lower is slower */
let lenis;
const later=(s,f)=>setTimeout(f,calm?0:s*1000);

/* ---------- which homes fit ---------- */
const plain=s=>s.toLowerCase().normalize('NFD').replace(/[^a-z0-9 ]/g,'').replace(/\s+/g,' ').trim();
/* project pages are not built yet: until then a home opens on our own results page. This is the one line to change later */
const pageOf=p=>'results.html?q='+encodeURIComponent(p.name);
const STAGE={Ongoing:'ongoing',Completed:'already completed'};
const homes=n=>n+(n===1?' home':' homes');
/* typed words match from the start of any word in the name, area, city, type or stage */
const fits=(p,S)=>{if(S.q){const hay=' '+plain([p.name,p.place||'',p.city,p.type,p.stage].join(' '));return plain(S.q).split(' ').every(w=>hay.includes(' '+w))}
 return(!S.type||p.type===S.type)&&(!S.city||p.city===S.city)&&(!S.stage||p.stage===S.stage)};
const found=S=>PROJECTS.filter(p=>fits(p,S));
const address=S=>{const u=new URLSearchParams();if(S.q)u.set('q',S.q);else['type','city','stage'].forEach(k=>S[k]&&u.set(k,S[k]));const s=u.toString();return'results.html'+(s?'?'+s:'')};

/* ---------- the sentence: three words you can change, or a name you type ---------- */
function Sentence(box,S,onchange){
 const uniq=k=>[...new Set(PROJECTS.map(p=>p[k]))];
 const W={type:{any:'any home',list:'Any home',say:v=>(/^[aeiou]/i.test(v)?'an ':'a ')+v.toLowerCase()+(/residence$/i.test(v)?'':' home')},
  city:{any:'any city',list:'Any city',say:v=>v},stage:{any:'at any stage',list:'Any stage',say:v=>STAGE[v]||v.toLowerCase()}};
 const word=k=>`<span class="word" data-k="${k}"><button type="button" aria-haspopup="menu" aria-expanded="false"><em></em><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 8l8 8 8-8"/></svg></button><div class="opts" role="menu" hidden></div></span>`;
 box.innerHTML=`<div class="say-it"><div class="ln ln1"><span>I’m looking for</span> ${word('type')}</div><div class="ln ln2"><span>in</span> ${word('city')} ${word('stage')}</div></div>
  <div class="type-it" hidden><label class="sr">Name, area or type</label><input type="text" placeholder="Name, area or type" autocomplete="off" spellcheck="false" enterkeyhint="search"><i class="rule" aria-hidden="true"></i><p class="none" role="status"></p></div>
  <button type="button" class="swap"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5l5 5"/></svg><span>Type a name</span></button>`;
 const inp=$('input',box),lab=$('label',box),swap=$('.swap',box),none=$('.none',box);inp.id='q-'+(HOMEPAGE?'home':'page');lab.htmlFor=inp.id;let open=null;
 const el=k=>$(`.word[data-k=${k}]`,box);
 const shut=back=>{if(!open)return false;const w=el(open),b=$('button',w),o=$('.opts',w);open=null;b.setAttribute('aria-expanded',false);w.classList.remove('on');gsap.killTweensOf(o);gsap.to(o,{opacity:0,y:-8,duration:calm?.01:.25,onComplete:()=>o.hidden=true});if(back)b.focus();return true};
 const show=(k,focus)=>{shut();const w=el(k),o=$('.opts',w);const opt=['',...uniq(k)];if(opt.length)opt.push(opt.shift()); /* "any" goes last */
  o.innerHTML=opt.map(v=>{const n=found({...S,q:'',[k]:v}).length;return`<button type="button" role="menuitemradio" tabindex="-1" aria-checked="${(S[k]||'')===v}" data-v="${v}" ${n?'':'aria-disabled="true"'}><b>${v?(k==='stage'?STAGE[v].replace(/^./,c=>c.toUpperCase()):v):W[k].list}</b><span>${n?homes(n):'none yet'}</span></button>`}).join('');
  open=k;w.classList.add('on');$('button',w).setAttribute('aria-expanded',true);o.hidden=false;gsap.killTweensOf(o);gsap.fromTo(o,{opacity:0,y:-14},{opacity:1,y:0,duration:calm?.01:.45,ease:'power3.out'});
  if(focus)($('[aria-checked=true]',o)||$('button',o)).focus()};
 const paint=(k,first)=>{const e=$('em',el(k)),t=S[k]?W[k].say(S[k]):W[k].any;if(e.textContent===t)return;e.textContent=t;if(!first&&!calm)gsap.fromTo(e,{yPercent:45,opacity:0},{yPercent:0,opacity:1,duration:.6,ease:'power3.out',overwrite:true})};
 ['type','city','stage'].forEach(k=>{const w=el(k);paint(k,true);
  $('button',w).onclick=()=>open===k?shut():show(k,true);
  $('.opts',w).onclick=e=>{const b=e.target.closest('button');if(!b||b.getAttribute('aria-disabled'))return;S[k]=b.dataset.v;paint(k);shut(true);onchange()};
  w.onkeydown=e=>{if(open!==k)return;const L=$$('.opts button',w),i=L.indexOf(document.activeElement);const go=n=>{e.preventDefault();L[(n+L.length)%L.length].focus()};
   if(e.key==='ArrowDown')go(i+1);else if(e.key==='ArrowUp')go(i<0?L.length-1:i-1);else if(e.key==='Home')go(0);else if(e.key==='End')go(L.length-1);else if(e.key==='Tab')shut()}});
 document.addEventListener('pointerdown',e=>{if(open&&!el(open).contains(e.target))shut()});
 /* sentence and typing change places: the words lift away and the line under the first one stretches into the line you type on. Back again, it shrinks to its word */
 const A=$('.say-it',box),T=$('.type-it',box),rule=$('.rule',box),said=$('span',swap);let mt;
 const mode=(typing,focus,quick)=>{shut();const was=box.classList.contains('typing');if(mt){mt.kill();mt=null}
  const w0=swap.offsetWidth;box.classList.toggle('typing',typing);said.textContent=typing?'Back to the sentence':'Type a name';
  const done=()=>{A.hidden=typing;T.hidden=!typing;gsap.set([A,T,inp,rule,none,swap,said,...$$('.ln',A)],{clearProps:'all'});mt=null};
  A.hidden=T.hidden=false;A.inert=typing;T.inert=!typing;if(focus)(typing?inp:swap).focus({preventScroll:true});
  if(quick||calm||was===typing)return done();
  const w1=swap.offsetWidth,b=$('button',el('type')).getBoundingClientRect(),k=rule.getBoundingClientRect(),W=rule.offsetWidth,from={x:b.left-T.getBoundingClientRect().left,y:b.bottom-(T.getBoundingClientRect().top+rule.offsetTop+rule.offsetHeight),scaleX:b.width/W},full={x:0,y:0,scaleX:1},ln=$$('.ln',A);
  mt=gsap.timeline({onComplete:done}).fromTo(swap,{width:w0},{width:w1,duration:.7,ease:'power3.inOut'},0).fromTo(said,{opacity:0},{opacity:1,duration:.5,ease:'sine.out'},.2);
  if(typing)mt.to(ln,{y:'-.32em',opacity:0,duration:.42,stagger:.05,ease:'power2.in'},0).fromTo(rule,from,{...full,duration:.95,ease:'power3.inOut'},.1).fromTo(inp,{y:'.42em',opacity:0},{y:0,opacity:1,duration:.75,ease:'power3.out'},.48);
  else mt.to([inp,none],{y:'.3em',opacity:0,duration:.38,ease:'power2.in'},0).to(rule,{...from,duration:.85,ease:'power3.inOut'},.05).fromTo(ln,{y:'-.32em',opacity:0},{y:0,opacity:1,duration:.75,stagger:.07,ease:'power3.out'},.42).to(rule,{opacity:0,duration:.2},.8)};
 swap.onclick=()=>{const t=!box.classList.contains('typing');if(!t)S.q='';mode(t,true);if(!t)setTimeout(()=>{if(!box.classList.contains('typing')){inp.value='';none.textContent=''}},calm?0:480);else{inp.value='';none.textContent=''}onchange()};
 inp.oninput=()=>{S.q=inp.value.trim();none.textContent=S.q&&!found(S).length?`No CPDL home matches “${S.q}” yet. Try a city, an area or another name.`:'';onchange()};
 inp.onkeydown=e=>{if(e.key!=='Enter')return;e.preventDefault();const f=found(S);if(S.q&&f.length===1)location.href=pageOf(f[0]);else if(f.length&&HOMEPAGE)location.href=address(S)};
 return{shut,show,isOpen:()=>!!open,sync(){['type','city','stage'].forEach(k=>paint(k,true));inp.value=S.q||'';inp.oninput();mode(!!S.q,false,true)}}}

/* ---------- menu ---------- */
/* pages we have not built have no address, so nothing leads out of this site */
const HOME=HOMEPAGE?'':'index.html';
const MENU=[['Home',HOMEPAGE?'#top':'index.html','entry-hd','Enlightening Happiness','Homes in Chattogram and Dhaka'],['CPDL Family',HOME+'#since','lobby','CPDL Family','Our story since 2004'],['Happy Community',HOME+'#community','women','Happy Community','Gatherings, stories and films from CPDL residents','81% 50%'],['Project listing','results.html','cities'],['Blog',HOME+'#news','story-1-hd','Blog','Reading for people choosing a home'],['Media & news',HOME+'#news','menu-press','Media & news','Handovers, events and announcements'],['Career','','menu-office','Career','Work with CPDL'],['Property Calculator','','living','Property Calculator','Work out what a home would cost'],['Construction Camera','','menu-site','Construction Camera','See the building work as it happens<small>Photo: Wasiul Bahar, CC BY-SA 4.0, cropped</small>'],['Contact us',HOME+'#contact','pool-night-hd','Contact us','Offices in Chattogram and Dhaka']];
(()=>{const NOW=HOMEPAGE?0:3,m=$('.menu'),nav=$('nav',m),pics=$('.pics'),btn=$('.open'),bar=$('.bar');let tone,off;
 const [A,B]=$$('.m2 ul',m),spot=n=>n<4||n===9?$('.m1',m):n<7?A:B; /* five main pages large, the rest grouped below */
 MENU.forEach(([t,h,i,c,l,pos],n)=>{const li=document.createElement('li'),a=document.createElement('a');if(h)a.href=h;a.textContent=t;if(n===NOW)a.setAttribute('aria-current','page');li.append(a);spot(n).append(li);
  const d=document.createElement('div');d.className='pic';
  if(i==='cities'){d.classList.add('street-pic');d.innerHTML='<div class="cities">'+[...new Set(PROJECTS.map(p=>p.city))].map(c=>`<a href="${address({city:c})}"><b>${c}</b><span>${homes(found({city:c}).length)}</span></a>`).join('')+'</div>'+['sq','dokhinayan','ayesha'].map(k=>`<img class="c-${k}" data-s="img/sc-${k}.webp" alt="">`).join('')}
  else d.innerHTML=`<img data-s="img/${i}.webp" alt="" ${pos?`style="object-position:${pos}"`:''}><p><b>${c}</b>${l}</p>`;
  pics.append(d);a.dataset.n=n;a.onpointerenter=a.onfocus=()=>pick(n)});
 /* one name is bright at a time, and the picture belongs to it: the page you are on, until you point at another */
 const pick=n=>{$$('.pic',pics).forEach((x,j)=>x.classList.toggle('on',j===n));$$('a',nav).forEach(a=>a.classList.toggle('on',+a.dataset.n===n))};
 $('.m3',m).append($('footer .soc').cloneNode(true));$('.scrim',m).onclick=()=>set(false);
 pick(NOW);
 const set=on=>{if(on===root.classList.contains('menu-on'))return;if(on)tone=bar.dataset.tone;clearTimeout(off);root.classList.toggle('menu-off',!on);if(!on)off=setTimeout(()=>root.classList.remove('menu-off'),calm?0:1080);root.classList.toggle('menu-on',on);btn.setAttribute('aria-expanded',on);btn.lastChild.textContent=on?'Close':'Menu';m.inert=!on;
  const under=root.classList.contains('find-on');$('main').inert=$('footer').inert=on||under;if($('.find'))$('.find').inert=on||!under;
  if(on){pick(NOW);$$('img',pics).forEach(x=>x.src||(x.src=x.dataset.s));lenis&&lenis.stop();m.classList.add('was');if(!calm)gsap.fromTo([...$$('li',nav),$('.m3',m)],{x:-40,opacity:0},{x:0,opacity:1,duration:.8,stagger:.03,ease:'power3.out',delay:.35,clearProps:'all'}),gsap.fromTo(pics,{clipPath:'inset(0 0 100% 0)'},{clipPath:'inset(0 0 0% 0)',duration:1.1,ease:'power4.inOut',delay:.3,clearProps:'clipPath'})}
  else{if(!under)lenis&&lenis.start();setTimeout(()=>root.classList.contains('menu-on')||m.classList.remove('was'),1200)}};
 btn.onclick=()=>set(!root.classList.contains('menu-on'));addEventListener('keydown',e=>{if(e.key==='Escape'&&root.classList.contains('menu-on')){e.stopImmediatePropagation();set(false);btn.focus()}});
 if(HOMEPAGE)$('.m1 a',m).onclick=e=>{e.preventDefault();set(false);window.__find&&__find(false);lenis?lenis.scrollTo(0,{duration:1.9}):scrollTo(0,0)};
 window.__menu=set})();

/* ---------- header: clear at the top, away going down, a glass capsule coming back up ---------- */
function Header(tone){const bar=$('.bar');let last=scrollY,down=false;
 const f=()=>{const y=scrollY,top=y<innerHeight*.12;if(root.classList.contains('menu-on')||root.classList.contains('find-on')){last=y;down=false;bar.classList.remove('up','slim');bar.dataset.tone='light';return}
  /* while the menu slides away only the logo is on show; the rest returns once it is home */
  if(root.classList.contains('menu-off')){last=y;down=false;setTimeout(()=>{if(root.classList.contains('menu-off'))bar.dataset.tone=tone()},260);return}
  if(Math.abs(y-last)>6){down=y>last;last=y}bar.classList.toggle('up',down&&!top);if(top)bar.classList.remove('slim');else if(!down)bar.classList.add('slim');
  bar.dataset.tone=tone()};
 addEventListener('scroll',f,{passive:true});new MutationObserver(f).observe(root,{attributes:true,attributeFilter:['class']});f();Glass(bar)}

/* the capsule bends what is behind it at its rim, like thick glass. Chrome and Edge can do this; other browsers show plain frosted glass */
function Glass(bar){bar.addEventListener('pointermove',e=>bar.style.setProperty('--lx',e.clientX-bar.getBoundingClientRect().left+'px'));
 if(!navigator.userAgentData)return;let box=$('#lens'),done='';if(!box){document.body.insertAdjacentHTML('beforeend','<svg width="0" height="0" style="position:absolute" aria-hidden="true"><filter id="lens" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB"><feImage x="0" y="0" preserveAspectRatio="none" result="m"/><feDisplacementMap in="SourceGraphic" in2="m" scale="54" xChannelSelector="R" yChannelSelector="G"/></filter></svg>');box=$('#lens')}
 const im=$('feImage',box);
 const grind=()=>{const w=bar.offsetWidth,h=bar.offsetHeight,k=w+'x'+h;if(k===done||!w)return;done=k;const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d'),d=g.createImageData(w,h),r=h/2,rim=Math.min(24,r);
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){const cx=Math.max(r,Math.min(w-r,x+.5)),dx=x+.5-cx,dy=y+.5-r,l=Math.hypot(dx,dy)||1,t=Math.max(0,1-(r-l)/rim),q=Math.min(1,t)**2,i=(y*w+x)*4;d.data[i]=128-127*dx/l*q;d.data[i+1]=128-127*dy/l*q;d.data[i+2]=128;d.data[i+3]=255}
  g.putImageData(d,0,0);im.setAttribute('width',w);im.setAttribute('height',h);im.setAttribute('href',c.toDataURL())};
 const settle=()=>{if(!bar.classList.contains('slim')){bar.classList.remove('lens');return}grind();bar.classList.add('lens')};
 let t;new ResizeObserver(()=>{bar.classList.remove('lens');clearTimeout(t);t=setTimeout(settle,140)}).observe(bar)}

/* ---------- buttons fill from the pointer ---------- */
const fill=b=>['pointerenter','pointerleave'].forEach(t=>b.addEventListener(t,e=>{const r=b.getBoundingClientRect();b.style.setProperty('--x',e.clientX-r.left+'px');b.style.setProperty('--y',e.clientY-r.top+'px')}));
$$('.btn').forEach(fill);
