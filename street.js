/* ---------- search: the hero turns to evening and the homes line up ---------- */
(()=>{const F=$('.find'),row=$('.st-row',F),stage=$('.street',F),btn=$('.show',F),pager=$('.pager',F),ask=$('.ask'),bar=$('.bar');
 const S={type:'',city:PROJECTS[0].city,stage:'',q:''};
 const SLOT=.72;let FIT,PER;const size=()=>[FIT,PER]=phone()?[4,3.2]:small()?[7,6]:[12,10];size(); /* up to 12 homes stand in one view; with more, about 10 at a time (7 and 6 on a tablet, 4 and 3 on a phone). SLOT: part of a picture's width kept clear of its neighbour */
 row.innerHTML=PROJECTS.map(p=>`<a class="hs" href="${pageOf(p)}" draggable="false" style="--r:${p.r}"><span class="b"><img class="l" alt="" draggable="false"><img class="c" alt="" draggable="false"></span><span class="t"><b>${p.name}</b><small>${p.place||p.city}, ${p.stage.toLowerCase()}</small></span></a>`).join('');
 const A=$$('.hs',row),B=A.map(a=>$('.b',a)),L=A.map(a=>$('.l',a)),C=A.map(a=>$('.c',a)),pos=A.map(()=>[0,0]);
 let ready=false,on=false,opener,x=0,span=0,list=[],many=false,from,moved=0;
 const img=(i,k)=>{if(!ready)return;const im=k==='c'?C[i]:L[i];if(!im.src){im.decoding='async';im.src=`img/s${k}-${PROJECTS[i].id}.webp`}};
 const view=()=>stage.clientWidth;
 const slide=(v,d=1.1)=>{x=Math.max(0,Math.min(span,v));gsap.to(row,{x:-x,duration:calm||!d?.01:d,ease:'power3.out',overwrite:true});near()};
 /* pictures load only when their home is on screen or one screen away; the pager says which homes you see */
 const near=()=>{if(!many)return;const w=view();const seen=list.filter(i=>pos[i][0]+pos[i][1]*.5>x&&pos[i][0]+pos[i][1]*.5<x+w);list.forEach(i=>pos[i][0]<x+2*w&&pos[i][0]+pos[i][1]>x-w&&img(i,'c'));
  if(seen.length)$('span',pager).textContent=`${list.indexOf(seen[0])+1} to ${list.indexOf(seen[seen.length-1])+1} of ${list.length}`;$('.prev',pager).disabled=x<=1;$('.next',pager).disabled=x>=span-1};
 function lay(quick){size();F.classList.toggle('long',found(S).length>FIT||!found(S).length&&PROJECTS.length>FIT);const W=view(),cap=Math.max(120,innerHeight-$('.f-ground',F).offsetHeight-Math.max(innerHeight*.43,$('.sentence',F).getBoundingClientRect().bottom+14));
  const ok=PROJECTS.map(p=>fits(p,S)),n=ok.filter(Boolean).length;const all=!n;list=PROJECTS.map((p,i)=>i).filter(i=>all||ok[i]);many=list.length>FIT;
  const hit=new Set(list),rest=many?[]:PROJECTS.map((p,i)=>i).filter(i=>!hit.has(i)).slice(0,FIT-list.length),shown=PROJECTS.map((p,i)=>i).filter(i=>hit.has(i)||rest.includes(i));
  const u=innerHeight*.18,wide=(i,s)=>PROJECTS[i].h*PROJECTS[i].r*s*SLOT,sum=(q,s)=>q.reduce((t,i)=>t+wide(i,s),0),tall=Math.max(...list.map(i=>PROJECTS[i].h));
  let s=Math.min(cap/tall,many?W/(sum(list,1)/list.length*PER):(W-sum(rest,u))/sum(list,1)),gap=many?(small()?Math.max(0,W/PER-sum(list,s)/list.length):0):Math.max(0,W-sum(rest,u)-sum(list,s))/shown.length,at=0;
  const T=quick||calm?.01:1.15;
  A.forEach((a,i)=>{const vis=shown.includes(i),m=hit.has(i),k=m?s:u;a.tabIndex=m?0:-1;a.classList.toggle('no',!m);a.setAttribute('aria-hidden',!m);if(!vis){gsap.to(a,{autoAlpha:0,duration:T*.5,overwrite:'auto'});pos[i]=[-1e6,0];return}
   const w=wide(i,k)+gap,h=PROJECTS[i].h*k;pos[i]=[at,w];if(m&&!many)img(i,'c');if(!m||!many)img(i,'l');
   gsap.set(a,{width:w,height:Math.max(h,60),zIndex:m?2:1});gsap.to(a,{x:at,autoAlpha:1,duration:T,ease:'power3.inOut',overwrite:'auto'});
   gsap.to(B[i],{height:h,duration:T,ease:'power3.inOut',overwrite:'auto'});
   gsap.to(C[i],{opacity:m?1:0,duration:T,ease:'sine.inOut',overwrite:'auto'});gsap.to(L[i],{opacity:m?0:.5,duration:T,ease:'sine.inOut',overwrite:'auto'});at+=w});
  span=many?Math.max(0,at-W):0;pager.hidden=!many;stage.classList.toggle('many',many);slide(0,quick?0:1.1);
  const label=n===PROJECTS.length||all?`See all ${homes(PROJECTS.length)}`:`Show ${homes(n)}`;btn.textContent=label;btn.href=all?'results.html':address(S);
  const c=found({city:S.city}).length;$('em',ask).textContent=S.city||'any city';$('.btn',ask).textContent=`Show ${homes(c)}`;$('.btn',ask).href=address({city:S.city})}
 const say=Sentence($('.sentence',F),S,()=>lay());
 /* drag the street, or use the arrows, when it is longer than the screen */
 const step=()=>view()*.86;$('.next',pager).onclick=()=>slide(x+step());$('.prev',pager).onclick=()=>slide(x-step());
 stage.addEventListener('dragstart',e=>e.preventDefault());stage.addEventListener('pointerdown',e=>{moved=0;if(many&&!e.target.closest('.pager'))from=[e.clientX,x]});
 addEventListener('pointermove',e=>{if(!from)return;moved=Math.abs(e.clientX-from[0]);if(moved>4)slide(from[1]+(from[0]-e.clientX)*1.3,.5)});addEventListener('pointerup',()=>from=null);addEventListener('pointercancel',()=>from=null);
 A.forEach((a,i)=>{a.onclick=e=>{if(moved>6||a.classList.contains('no')){e.preventDefault();return}keep()};
  a.addEventListener('focus',()=>{if(many&&a.matches(':focus-visible')){stage.scrollLeft=0;if(pos[i][0]<x||pos[i][0]+pos[i][1]>x+view())slide(pos[i][0]-view()*.2)}})});
 stage.addEventListener('scroll',()=>stage.scrollLeft=0);
 /* coming back from a home or from the results opens the street as you left it */
 const keep=()=>{try{sessionStorage.setItem('cpdl-street',JSON.stringify(S))}catch(e){}};btn.addEventListener('click',keep);F.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.matches('input'))keep()},true);
 let tl;
 function set(open,opt={}){if(open===on)return;on=open;if(tl)tl.kill();root.classList.toggle('find-on',open);$('main').inert=$('footer').inert=open;$('.wa').inert=open;F.inert=!open;
  if(open){opener=opt.from;ready=true;lenis&&lenis.stop();__heroHold(true);F.style.visibility='visible';lay(true);gsap.set(B,{xPercent:-50,x:0,scale:1,opacity:1,transformOrigin:'50% 100%'});gsap.set(A.map(a=>$('.t',a)),{clearProps:'opacity'});const q=opt.quick||calm;
   if(q){gsap.set([F,'.f-sky'],{opacity:1});if(calm)gsap.fromTo(F,{opacity:0},{opacity:1,duration:.3});if(!opt.quick)say.show('city',true);return}
   const v=A.filter((a,i)=>pos[i][1]&&pos[i][0]<view());
   tl=gsap.timeline().set(F,{opacity:1}).fromTo('.f-sky',{opacity:0},{opacity:1,duration:.8,ease:'sine.inOut'},0)
    .fromTo($$('.say-it .ln,.swap,.f-close',F),{y:14,opacity:0},{y:0,opacity:1,duration:1.1,stagger:.08,ease:'power2.out',clearProps:'transform,opacity'},.55)
    .fromTo('.f-ground,.f-foot',{opacity:0},{opacity:1,duration:.9,ease:'sine.inOut',clearProps:'opacity'},.1)
    /* the homes stand where they are and come into focus, one flowing into the next */
    .fromTo(v.map(a=>$('.b',a)),{scale:.95,opacity:0},{scale:1,opacity:1,duration:1.1,stagger:.05,ease:'sine.out'},.5).fromTo(v.filter(a=>!a.classList.contains('no')).map(a=>$('.t',a)),{opacity:0},{opacity:1,duration:.7,stagger:.05,clearProps:'opacity'},.9)
    .add(()=>on&&!small()&&!S.q&&!say.isOpen()&&!$('.sentence',F).classList.contains('typing')&&say.show('city',true),2)}
  else{try{sessionStorage.removeItem('cpdl-street')}catch(e){}say.shut();const end=()=>{F.style.visibility='hidden';__heroHold(false)};lenis&&!root.classList.contains('menu-on')&&lenis.start();if(opt.back!==false){const b=opener||$('.ask-s');setTimeout(()=>on||b.focus({preventScroll:true}),80)};if(calm)return end();
   tl=gsap.timeline({onComplete:end}).to(F,{opacity:0,duration:.6,ease:'power1.inOut'},0)}}
 /* the street's pictures wait until someone reaches for the search, or the page has been quiet for a while */
 const warm=()=>{if(!ready){ready=true;lay(true)}};ask.addEventListener('pointerenter',warm);ask.addEventListener('focusin',warm);if(document.readyState==='complete')setTimeout(warm,6000);else addEventListener('load',()=>setTimeout(warm,6000));
 $('.ask-s').onclick=()=>set(true);$('.to-find').onclick=e=>set(true,{from:e.currentTarget});$('.f-close',F).onclick=()=>set(false);
 addEventListener('keydown',e=>{if(e.key==='Escape'&&on&&!root.classList.contains('menu-on')){if(say.isOpen())say.shut(true);else set(false)}});
 let rs;addEventListener('resize',()=>{clearTimeout(rs);rs=setTimeout(()=>lay(true),120)});
 window.__find=(o,q)=>set(o,q||{back:false});window.__street=()=>({on,x,span,many,shown:list.length,S:{...S}});
 lay(true);
 const nav=performance.getEntriesByType('navigation')[0];try{const s=sessionStorage.getItem('cpdl-street');sessionStorage.removeItem('cpdl-street');if(s&&nav&&nav.type==='back_forward'){Object.assign(S,JSON.parse(s));say.sync();set(true,{quick:true})}}catch(e){}
 addEventListener('pageshow',e=>{if(e.persisted)try{sessionStorage.removeItem('cpdl-street')}catch(_){}})})();
