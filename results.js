/* ---------- All projects: one home leads, the others follow in scenes of different shapes, and more arrive as you scroll ---------- */
if(!calm){lenis=new Lenis({lerp:.085});gsap.ticker.add(t=>lenis.raf(t*1000));gsap.ticker.lagSmoothing(0)}
(()=>{const u=new URLSearchParams(location.search);
 const ok=(k,v)=>PROJECTS.some(p=>p[k]===v)?v:'';
 const S={type:ok('type',u.get('type')),city:ok('city',u.get('city')),stage:ok('stage',u.get('stage')),q:(u.get('q')||'').slice(0,60)};
 const G=$('.r-grid'),M=$('.r-more'),n=$('.r-count'),none=$('.r-none'),end=$('.r-end');
 const low=p=>p.r>1.5,seat=p=>{const i=ORDER.indexOf(p.id);return i<0?99:i};

 /* behind each home: its own kind of place, out of focus. Hills for Chattogram, the city for Dhaka */
 const pic=p=>`<div class="r-pic"><div class="scene"><img src="img/bg-${p.city==='Dhaka'?'city':'hills'}-${p.sky||'day'}.webp" alt=""></div><div class="stand"><img class="bld" src="img/sc-${p.id}.webp" alt=""></div></div>`;
 /* only an ongoing home carries a badge */
 const badge=p=>p.stage==='Ongoing'?'<span class="chip">Ongoing</span>':'<span class="sr">Completed</span>';
 const kind=(p,pop)=>(low(p)?' low':'')+(p.cut?' cut':'')+(pop&&!p.cut&&!low(p)?' pop':'');
 const where=p=>`${p.type}, ${p.place?p.place+', ':''}${p.city}`;
 const tile=(p,shape,pop)=>`<a class="tile ${shape}${kind(p,pop)}" href="${pageOf(p)}" style="--r:${p.r}">${pic(p)}<div class="r-cap"><div><h2>${p.name}</h2><p>${where(p)}</p></div>${badge(p)}</div></a>`;
 const lead=(p,alone)=>{const t=alone?'div':'a';return`<${t} class="tile lead${kind(p,1)}" ${alone?'':`href="${pageOf(p)}"`} style="--r:${p.r}">${pic(p)}<div class="r-cap">${badge(p)}<h2>${p.name}</h2><p>${where(p)}</p>${alone?'':`<span class="btn">View ${p.name}</span>`}</div></${t}>`};

 /* the order of shapes: six in three columns, a small one beside a wide one, two halves, and round again.
    A wide, low home waits for a wide scene. The last rows are chosen so that no home is left alone */
 function plan(list){const q=[...list],out=[];let s=0,turn=0;
  const tall=()=>{const i=q.findIndex(p=>!low(p));return q.splice(Math.max(0,i),1)[0]},wide=()=>{const i=q.findIndex(low);return q.splice(i<0?Math.min(1,q.length-1):i,1)[0]};
  while(q.length){const c=q.length;
   if(c===1)out.push(['one',[wide()]]);
   else if(c===3||(s===0&&(c===5||c===7))){out.push(['three',[tall(),tall(),tall()]]);s=1}
   else if(s===0&&(c===6||c>7)){out.push(['six',Array.from({length:6},tall),turn%2]);s=1}
   else if(s===2&&c!==2||c===2&&!q.some(low)){out.push(['two',[q.shift(),q.shift()]]);s=0;turn++}
   else{const w=wide();out.push(['pair',[tall(),w],turn%2]);s=2}}
  return out}
 const group=([k,h,flip],i,all)=>{const c=`<div class="r-set ${k}${flip?' flip':''}${k==='pair'&&i&&all[i-1][0]==='six'?' tuck':''}">`;
  if(k==='six')return c+[0,1,2].map(x=>`<div class="col">${tile(h[x],'t'+x,x===0)}${tile(h[x+3],'t'+(x+3),x!==1)}</div>`).join('')+'</div>';
  if(k==='three')return c+h.map((p,x)=>tile(p,'t'+x,x===0)).join('')+'</div>';
  if(k==='pair')return c+tile(h[0],'small')+tile(h[1],'wide',1)+'</div>';
  return c+h.map(p=>tile(p,k==='one'?'wide':'half',1)).join('')+'</div>'};

 /* ---------- a home is unveiled in two steps. Its sky opens from left to right, then its building arrives: on a card it follows from the left
    while it rises a little (a roof above the edge comes up last), and the leading home rises from the ground. Its name comes after ---------- */
 const open='inset(-24% 0% 0% 0%)',shut='inset(-24% 100% 0% 0%)';let speed=1;
 const hide=t=>{const L=t.classList.contains('lead');gsap.set($('.scene',t),{clipPath:'inset(0% 100% 0% 0%)'});gsap.set($('.stand',t),L?{yPercent:122}:{clipPath:shut,yPercent:t.classList.contains('pop')?19:7});gsap.set($('.r-cap',t),{clipPath:'inset(-10% 100% -10% 0%)'})};
 const clear=t=>{gsap.set([$('.scene',t),$('.r-cap',t),$('.scene img',t),$('.stand',t),...$$('.lead .r-cap>*',t.parentNode)],{clearProps:'clipPath,transform,opacity'})};
 const ready=t=>Promise.race([Promise.all($$('img',t).map(i=>i.decode().catch(()=>{}))),new Promise(r=>setTimeout(r,2500))]);
 function unveil(t,wait){if(t.shown)return;t.shown=true;const L=t.classList.contains('lead');
  ready(t).then(()=>{if(!t.isConnected)return;
   const T=gsap.timeline({delay:wait,onComplete:()=>{clear(t);t.done=true}}).timeScale(speed*(1+Math.min(1.2,Math.abs(lenis?lenis.velocity:0)/70))) /* it keeps up when you scroll fast */
    .to($('.scene',t),{clipPath:'inset(0% 0% 0% 0%)',duration:L?1.7:1.4,ease:'power2.inOut'},0)
    .fromTo($('.scene img',t),{xPercent:-7,scale:1.18},{xPercent:0,scale:1,duration:L?2.6:2.3,ease:'power3.out'},.15);
   if(L)T.to($('.stand',t),{yPercent:0,duration:2.5,ease:'power3.out'},.8);
   else T.to($('.stand',t),{clipPath:open,duration:1.35,ease:'power2.inOut'},.42).to($('.stand',t),{yPercent:0,duration:1.7,ease:'power3.out'},t.classList.contains('pop')?.85:.6);
   if(L)T.set($('.r-cap',t),{clipPath:'none'},1.15).fromTo($$('.r-cap>*',t),{x:-46,opacity:0},{x:0,opacity:1,duration:1.3,stagger:.11,ease:'power3.out'},1.15);
   else T.to($('.r-cap',t),{clipPath:'inset(-10% 0% -10% 0%)',duration:1.25,ease:'power2.inOut'},.95)})}
 /* homes that come into view together open one after the other, the left one first */
 const eye=calm?null:new IntersectionObserver(es=>{es.filter(e=>e.isIntersecting||e.boundingClientRect.bottom<0).sort((a,b)=>a.boundingClientRect.left-b.boundingClientRect.left).forEach((e,i)=>{eye.unobserve(e.target);
   if(e.isIntersecting)unveil(e.target,i*.15);else{e.target.shown=true;clear(e.target)}})},{rootMargin:'0px 0px -7% 0px'});
 const watch=(box,now)=>{if(!calm)$$('.tile',box).forEach(t=>{if(t.shown||t.seen)return;t.seen=true;if(now){t.shown=t.still=true;return}hide(t);eye.observe(t)});$$('.btn',box).forEach(b=>b.filled||(b.filled=true,fill(b)))};
 addEventListener('focusin',e=>{const t=e.target.closest&&e.target.closest('.tile');if(t&&!calm)unveil(t,0)});

 /* scrolling away from the leading home, its sky, its building and its name part at different speeds */
 if(!calm){let k=0;gsap.ticker.add(()=>{const t=$('.lead',G);if(!t||!t.done&&!t.still){k=0;return}const r=t.getBoundingClientRect(),h=r.bottom+scrollY,go=Math.min(1,scrollY/h);if(Math.abs(go-k)<.0004)return;k+=(go-k)*.14;
   $('.scene img',t).style.translate=`0 ${k*13}%`;$('.stand',t).style.translate=`0 ${k*7}%`;$('.r-cap',t).style.translate=`0 ${-k*8}vh`})}

 /* ---------- FIRST homes arrive by themselves as you scroll; after that a button brings MORE at a time, so the end of the page stays in reach ----------
    With the full list from CPDL, FIRST can go up to about 24 */
 const FIRST=11,MORE=12,rest=$('.r-rest');let limit=FIRST,shown=0,total=0;
 /* ---------- more homes arrive before you reach the end of the ones you see ---------- */
 let rows=[],next=0,tail='',drawn;
 const add=now=>{const d=document.createElement('div');d.innerHTML=group(rows[next],next,rows);const r=d.firstChild;G.append(r);shown+=rows[next][1].length;next++;watch(r,now);if(next===rows.length&&tail){$('.r-row',M).innerHTML=tail;M.hidden=false;watch(M,now)}};
 const feed=()=>{while(next<rows.length&&(shown<limit||total-shown<4)&&end.getBoundingClientRect().top<innerHeight*1.6)add();count()};
 const count=()=>{const stop=next<rows.length&&shown>=limit&&total-shown>3; /* two or three left over simply arrive */if(rest.hidden===!stop)return;rest.hidden=!stop;if(!stop)return;let n=0,i=next;while(i<rows.length&&n<MORE)n+=rows[i++][1].length;
  $('p',rest).textContent=`${shown} of ${homes(total)}`;$('button',rest).textContent=`Show ${n} more`;gsap.fromTo($('b',rest),{scaleX:0},{scaleX:shown/total,duration:calm?.01:1.4,ease:'power3.inOut'})};
 $('button',rest).onclick=()=>{const at=next;limit=shown+MORE;rest.hidden=true;add();feed();const t=$('.tile',G.children[at+1]);t&&t.focus({preventScroll:true})};
 addEventListener('scroll',feed,{passive:true});addEventListener('resize',feed);

 function build(f,back){const g=f.length?[...f].sort((a,b)=>seat(a)-seat(b)):[];
  G.innerHTML='';M.hidden=true;rest.hidden=true;tail='';next=0;total=f.length;shown=f.length?1:0;limit=back&&history.state.n||FIRST;
  none.hidden=!!f.length;none.textContent=S.q?'Other homes':'Nothing fits yet. These homes are the closest.';
  if(g.length){G.innerHTML=lead(g[0],f.length===1&&!!S.q);watch(G,back);rows=plan(g.slice(1))}else rows=plan(PROJECTS.slice().sort((a,b)=>seat(a)-seat(b)).filter(p=>!low(p)).slice(0,3));
  if(g.length&&g.length<6){const rest=PROJECTS.filter(p=>!f.includes(p)).sort((a,b)=>seat(a)-seat(b)),near=S.city?rest.filter(p=>p.city===S.city):[],o=(near.length>2?near:rest).filter(p=>!low(p)).slice(0,3);
   if(o.length===3){$('h2',M).textContent=near.length>2&&!S.q?`More in ${S.city}`:'Other homes';tail=o.map((p,x)=>tile(p,'t'+x,x===0)).join('');if(!rows.length){$('.r-row',M).innerHTML=tail;M.hidden=false;watch(M,back)}}}
  if(back)while(next<rows.length&&shown<limit&&end.getBoundingClientRect().top+scrollY<back+innerHeight*1.6)add(true);
  feed()}
 function draw(back){const f=found(S),key=f.map(p=>p.name).join('|')+(f.length===1&&!!S.q);
  history.replaceState(history.state,'',address(S));document.title=(f.length===PROJECTS.length?'All projects':f.length?homes(f.length):'No homes yet')+' | CPDL';
  n.textContent=f.length?homes(f.length):'No homes yet';
  if(key===drawn)return;const first=drawn===undefined;drawn=key;
  if(first||calm)return build(f,back);
  /* another choice in the sentence: the old homes fade, the new ones open a little quicker */
  speed=1.35;gsap.killTweensOf([G,M]);gsap.to([G,M],{opacity:0,duration:.28,ease:'sine.out',onComplete:()=>{build(found(S));gsap.set([G,M],{clearProps:'opacity'})}})}
 const say=Sentence($('.sentence'),S,()=>draw());$('.sentence').insertBefore(n,$('.swap'));

 /* coming back from a home, the page is where you left it */
 const nav=performance.getEntriesByType('navigation')[0],back=nav&&nav.type!=='navigate'&&history.state&&history.state.y||0;
 history.scrollRestoration='manual';addEventListener('pagehide',()=>history.replaceState({y:Math.round(scrollY),n:Math.max(FIRST,shown)},''));
 if(S.q)say.sync();if(drawn===undefined)draw(back);
 if(back){lenis&&lenis.resize();lenis?lenis.scrollTo(back,{immediate:true,force:true}):scrollTo(0,back)}})();
Header(()=>$('footer').getBoundingClientRect().top<=50?'light':'dark');
$('.to-find').onclick=()=>{const f=()=>$('.sentence button').focus({preventScroll:true});if(lenis)lenis.scrollTo(0,{duration:1.4,onComplete:f});else{scrollTo(0,0);f()}};
$('.mail form').onsubmit=e=>{e.preventDefault();$('.note').textContent='This preview does not send yet. The newsletter will be connected before launch.'};
