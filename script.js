gsap.registerPlugin(ScrollTrigger);
const lenis=new Lenis({duration:1.15,smoothWheel:true});
function raf(t){lenis.raf(t);requestAnimationFrame(raf)}requestAnimationFrame(raf);
const loader=document.querySelector('#loader'), bar=document.querySelector('.loader-bar i');
gsap.to(bar,{width:'100%',duration:1.15,ease:'power2.inOut'});
gsap.to(loader,{yPercent:-100,duration:.9,delay:1.2,ease:'power4.inOut',onComplete:()=>loader.remove()});
gsap.from('.hero-main>*',{y:80,opacity:0,stagger:.12,duration:1.1,delay:1.25,ease:'power4.out'});
gsap.from('.hero-code,.hero-bottom',{opacity:0,duration:1,delay:1.5});
document.querySelectorAll('.section-head,.about-grid,.ops-wrap,.tool-grid,.cred-grid').forEach(el=>gsap.from(el,{y:80,opacity:0,duration:1,scrollTrigger:{trigger:el,start:'top 82%',once:true}}));
gsap.utils.toArray('.titem').forEach((el,i)=>gsap.from(el,{x:i%2?70:-70,opacity:0,duration:.9,scrollTrigger:{trigger:el,start:'top 82%'}}));
gsap.to('.timeline-line i',{height:'100%',ease:'none',scrollTrigger:{trigger:'.timeline',start:'top 65%',end:'bottom 75%',scrub:1}});
gsap.utils.toArray('.project-card').forEach((el,i)=>gsap.from(el,{y:100,opacity:0,rotateX:8,duration:1,delay:i*.08,scrollTrigger:{trigger:el,start:'top 85%'}}));
gsap.utils.toArray('.tool-grid div,.cred-grid>div').forEach((el,i)=>gsap.from(el,{y:45,opacity:0,duration:.7,delay:(i%2)*.08,scrollTrigger:{trigger:el,start:'top 88%'}}));
document.querySelectorAll('.tilt').forEach(card=>{card.addEventListener('mousemove',e=>{const r=card.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;gsap.to(card,{rotateY:x*8,rotateX:-y*8,duration:.25,overwrite:true})});card.addEventListener('mouseleave',()=>gsap.to(card,{rotateY:0,rotateX:0,duration:.5}))});
const dot=document.querySelector('.cursor-dot'),ring=document.querySelector('.cursor-ring');window.addEventListener('mousemove',e=>{gsap.to(dot,{x:e.clientX,y:e.clientY,duration:.05});gsap.to(ring,{x:e.clientX,y:e.clientY,duration:.22})});
document.querySelectorAll('a').forEach(a=>a.addEventListener('mouseenter',()=>gsap.to(ring,{scale:1.8,borderColor:'rgba(255,49,84,.8)',duration:.2})));document.querySelectorAll('a').forEach(a=>a.addEventListener('mouseleave',()=>gsap.to(ring,{scale:1,borderColor:'rgba(255,255,255,.4)',duration:.2})));
document.getElementById('year').textContent=new Date().getFullYear();

// Low-contrast red matrix rain: cinematic background layer, intentionally subtle.
const matrix=document.getElementById('matrix'), mctx=matrix.getContext('2d');
let drops=[], mcols=0, mfont=13;
const glyphs='01ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789<>[]{}:/\\_+-';
function matrixResize(){
  const dpr=Math.min(devicePixelRatio||1,2);
  matrix.width=innerWidth*dpr; matrix.height=innerHeight*dpr;
  matrix.style.width=innerWidth+'px'; matrix.style.height=innerHeight+'px';
  mctx.setTransform(dpr,0,0,dpr,0,0);
  mcols=Math.ceil(innerWidth/(mfont*1.8));
  drops=Array.from({length:mcols},()=>Math.random()*-innerHeight/mfont);
}
matrixResize(); addEventListener('resize',matrixResize);
function drawMatrix(){
  mctx.fillStyle='rgba(5,6,9,.12)'; mctx.fillRect(0,0,innerWidth,innerHeight);
  mctx.font=`${mfont}px "Space Mono", monospace`;
  for(let i=0;i<mcols;i++){
    const x=i*mfont*1.8, y=drops[i]*mfont;
    const ch=glyphs[(Math.random()*glyphs.length)|0];
    const fade=Math.random()*.28+.12;
    mctx.fillStyle=`rgba(255,49,84,${fade})`;
    mctx.fillText(ch,x,y);
    if(y>innerHeight && Math.random()>.975) drops[i]=Math.random()*-35;
    drops[i]+=Math.random()*.32+.08;
  }
  requestAnimationFrame(drawMatrix);
}
drawMatrix();

const canvas=document.getElementById('particles'),ctx=canvas.getContext('2d');let pts=[];function resize(){canvas.width=innerWidth;canvas.height=innerHeight;pts=Array.from({length:Math.min(100,innerWidth/12)},()=>({x:Math.random()*innerWidth,y:Math.random()*innerHeight,vx:(Math.random()-.5)*.25,vy:(Math.random()-.5)*.25,r:Math.random()*1.5+.3}))}resize();addEventListener('resize',resize);function draw(){ctx.clearRect(0,0,canvas.width,canvas.height);pts.forEach((p,i)=>{p.x+=p.vx;p.y+=p.vy;if(p.x<0||p.x>canvas.width)p.vx*=-1;if(p.y<0||p.y>canvas.height)p.vy*=-1;ctx.fillStyle='rgba(255,255,255,.32)';ctx.fillRect(p.x,p.y,p.r,p.r);for(let j=i+1;j<pts.length;j++){let q=pts[j],dx=p.x-q.x,dy=p.y-q.y,d=Math.hypot(dx,dy);if(d<100){ctx.strokeStyle=`rgba(90,110,160,${(1-d/100)*.08})`;ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(q.x,q.y);ctx.stroke()}}});requestAnimationFrame(draw)}draw();
const typing=document.querySelector('.typing');const text=typing.textContent;typing.textContent='';let k=0;setInterval(()=>{if(k<=text.length){typing.textContent=text.slice(0,k++)}},55);
