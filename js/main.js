(() => {
 const reduced=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
 const canvas=document.getElementById("particles"),ctx=canvas?.getContext("2d");
 const aura=document.querySelector(".cursor-aura");
 let w=0,h=0,dpr=1,particles=[],raf=0,last=0;
 const palette=["#dce99a","#e5a052","#73c5d4","#e8e3c9"];
 const pointer={x:innerWidth/2,y:innerHeight/2,sx:innerWidth/2,sy:innerHeight/2};
 function resize(){
  if(!canvas||!ctx)return;
  dpr=Math.min(devicePixelRatio||1,1.6);w=innerWidth;h=innerHeight;
  canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);
  ctx.setTransform(dpr,0,0,dpr,0,0);
  const count=Math.min(42,Math.max(14,Math.round(w/34)));
  particles=Array.from({length:count},()=>({x:Math.random()*w,y:Math.random()*h,r:1.3+Math.random()*2.8,vx:(Math.random()-.5)*.23,vy:(Math.random()-.5)*.2,color:palette[Math.floor(Math.random()*palette.length)],phase:Math.random()*Math.PI*2}));
 }
 function paint(time){
  if(!ctx)return;
  ctx.clearRect(0,0,w,h);
  for(const p of particles){
   const dx=p.x-pointer.sx,dy=p.y-pointer.sy,dist=Math.hypot(dx,dy)||1;
   if(dist<125){const push=(125-dist)/125*.012;p.vx+=dx/dist*push;p.vy+=dy/dist*push}
   p.vx+=(Math.random()-.5)*.0015;p.vy+=(Math.random()-.5)*.0015;p.vx*=.994;p.vy*=.994;
   p.x+=p.vx;p.y+=p.vy;
   if(p.x<-8)p.x=w+8;if(p.x>w+8)p.x=-8;if(p.y<-8)p.y=h+8;if(p.y>h+8)p.y=-8;
   const pulse=1+Math.sin(time*.001+p.phase)*.16;
   ctx.beginPath();ctx.arc(p.x,p.y,p.r*pulse,0,Math.PI*2);ctx.fillStyle=p.color;ctx.globalAlpha=.38;ctx.fill();
   ctx.globalAlpha=.5;ctx.lineWidth=1;ctx.strokeStyle="#20351f";ctx.stroke();
  }
  ctx.globalAlpha=1;
 }
 function loop(t){if(t-last>24){paint(t);last=t}raf=requestAnimationFrame(loop)}
 resize();if(!reduced&&ctx)raf=requestAnimationFrame(loop);
 window.addEventListener("resize",resize,{passive:true});
 window.addEventListener("pointermove",e=>{pointer.x=e.clientX;pointer.y=e.clientY;},{passive:true});
 function cursorLoop(){pointer.sx+=(pointer.x-pointer.sx)*.105;pointer.sy+=(pointer.y-pointer.sy)*.105;if(aura){aura.style.left=pointer.sx+"px";aura.style.top=pointer.sy+"px"}if(!reduced)requestAnimationFrame(cursorLoop)}
 cursorLoop();
 // Progresso de leitura e indicação da seção atual.
 const progress=document.createElement("div");progress.className="scroll-progress";document.body.append(progress);
 let scrollTick=false;
 function updateScroll(){const max=document.documentElement.scrollHeight-innerHeight;progress.style.width=(max>0?scrollY/max*100:0)+"%";scrollTick=false}
 window.addEventListener("scroll",()=>{if(!scrollTick){requestAnimationFrame(updateScroll);scrollTick=true}},{passive:true});updateScroll();
 const navLinks=[...document.querySelectorAll(".nav-links a")];
 const sectionObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){navLinks.forEach(link=>link.classList.toggle("is-active",link.getAttribute("href")==="#"+entry.target.id))}}),{rootMargin:"-38% 0px -52% 0px"});
 document.querySelectorAll("main section[id]").forEach(section=>sectionObserver.observe(section));
 // A arena acompanha o movimento do mouse com um balanço discreto.
 const arenaWrap=document.querySelector(".arena-wrap");
 if(arenaWrap&&!reduced&&matchMedia("(pointer:fine)").matches){
  arenaWrap.addEventListener("pointermove",e=>{const r=arenaWrap.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;arenaWrap.style.transform="perspective(900px) rotateX("+(-y*5)+"deg) rotateY("+(x*6+1.2)+"deg) translateY(-5px)"});
  arenaWrap.addEventListener("pointerleave",()=>{arenaWrap.style.transform=""});
 }
 // Botões ganham um pequeno impulso em vez de apenas trocar de cor.
 document.querySelectorAll(".button,.nav-join").forEach(button=>{
  if(reduced||!matchMedia("(pointer:fine)").matches)return;
  button.addEventListener("pointermove",e=>{const r=button.getBoundingClientRect(),x=(e.clientX-r.left-r.width/2)/r.width,y=(e.clientY-r.top-r.height/2)/r.height;button.style.transform="translate("+x*5+"px,"+(y*4-2)+"px)"});
  button.addEventListener("pointerleave",()=>{button.style.transform=""});
 });
 const revealObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add("visible");revealObserver.unobserve(entry.target)}}),{threshold:.13});
 document.querySelectorAll(".reveal").forEach((el,i)=>{el.style.transitionDelay=(i%3)*90+"ms";revealObserver.observe(el)});
 const menu=document.getElementById("menuToggle"),nav=document.getElementById("navLinks");
 function closeMenu(){nav?.classList.remove("open");menu?.setAttribute("aria-expanded","false");if(menu)menu.textContent="☰"}
 menu?.addEventListener("click",()=>{const open=nav.classList.toggle("open");menu.setAttribute("aria-expanded",String(open));menu.textContent=open?"✕":"☰"});
 nav?.querySelectorAll("a").forEach(a=>a.addEventListener("click",closeMenu));
 document.addEventListener("keydown",e=>{if(e.key==="Escape")closeMenu()});
 document.querySelectorAll(".feature-card").forEach(card=>{
  card.addEventListener("pointermove",e=>{if(e.pointerType==="touch"||reduced)return;const r=card.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;card.style.setProperty("--mx",x+"px");card.style.setProperty("--my",y+"px");const rx=((y/r.height)-.5)*-3,ry=((x/r.width)-.5)*3;card.style.transform="translateY(-5px) perspective(750px) rotateX("+rx+"deg) rotateY("+ry+"deg)"});
  card.addEventListener("pointerleave",()=>{card.style.transform=""});
 });
 function clickEffect(x,y){
  const ring=document.createElement("span");ring.className="ripple";ring.style.left=x+"px";ring.style.top=y+"px";document.body.append(ring);ring.addEventListener("animationend",()=>ring.remove(),{once:true});
  for(let i=0;i<8;i++){const dot=document.createElement("i");dot.className="spark";dot.style.left=x+"px";dot.style.top=y+"px";const angle=i*Math.PI/4,dist=20+Math.random()*25;dot.style.setProperty("--dx",Math.cos(angle)*dist+"px");dot.style.setProperty("--dy",Math.sin(angle)*dist+"px");document.body.append(dot);dot.addEventListener("animationend",()=>dot.remove(),{once:true})}
 }
 document.addEventListener("pointerdown",e=>{if(!reduced&&e.button===0)clickEffect(e.clientX,e.clientY)});
 document.addEventListener("visibilitychange",()=>{if(document.hidden){cancelAnimationFrame(raf)}else if(!reduced&&ctx){last=0;raf=requestAnimationFrame(loop)}});
})();