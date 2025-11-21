/* Sequence:
   1) Click gift -> audio plays
   2) Ribbons fall
   3) Balloons rise
   4) Fireworks
   5) Meme pop -> final
   6) NEW: Wait 3 sec → explode → flash → redirect
*/

const gift = document.getElementById("gift");
const message = document.getElementById("message");
const ribbonsArea = document.getElementById("ribbons");
const balloonsArea = document.getElementById("balloons");
const bowsArea = document.getElementById("bows");
const heartsArea = document.getElementById("hearts");
const flash = document.getElementById("flash");
const fwCanvas = document.getElementById("fwCanvas");
const meme = document.getElementById("meme");
const audio = document.getElementById("bd-audio");

let clicked = false;

/* Durations */
const RIBBON_DURATION = 17000;
const BALLOON_DURATION = 17000;
const FIREWORKS_DURATION = 4200;

gift.addEventListener("click", async () => {
  if (clicked) return;
  clicked = true;

  message.classList.remove("hidden");

  try {
    audio.currentTime = 0;
    await audio.play();
  } catch (e) {}

  spawnRibbons(100, RIBBON_DURATION);
  await wait(RIBBON_DURATION);
  clearContainer(ribbonsArea);

  spawnBalloons(40, BALLOON_DURATION);
  spawnFallingEmojis(40, BALLOON_DURATION);
  await wait(BALLOON_DURATION);

  clearContainer(balloonsArea);
  clearContainer(bowsArea);
  clearContainer(heartsArea);

  await runFireworks(FIREWORKS_DURATION);

  try { audio.pause(); } catch(e){}

  await showMemeSequence();
});

function wait(ms){ return new Promise(res => setTimeout(res, ms)); }
function clearContainer(el){ while(el.firstChild) el.removeChild(el.firstChild); }

/* ribbons */
function spawnRibbons(count,total){
  const colors=["#ff66b2","#ff99cc","#ff007f","#ffccf2","#ffd1e6","#ffe6f7"];
  for(let i=0;i<count;i++){
    const r=document.createElement("div");
    r.className="ribbon";
    r.style.left=Math.random()*98+"vw";
    r.style.background=colors[Math.floor(Math.random()*colors.length)];
    r.style.animationDuration=(total+Math.random()*800)+"ms";
    ribbonsArea.appendChild(r);
    setTimeout(()=>r.remove(), total+1200);
  }
}

/* balloons */
function spawnBalloons(count,total){
  const emojis=["🎈","🎉","🎊","💗"];
  for(let i=0;i<count;i++){
    const b=document.createElement("div");
    b.className="balloon";
    b.innerHTML=emojis[Math.floor(Math.random()*emojis.length)];
    b.style.left=(4+Math.random()*92)+"vw";
    const dur=total+Math.random()*2000-1000;
    b.style.animationDuration=dur+"ms";
    balloonsArea.appendChild(b);
    setTimeout(()=>b.remove(), dur+800);
  }
}

/* falling bows/hearts */
function spawnFallingEmojis(count,total){
  const items=["🎀","💘"];
  for(let i=0;i<count;i++){
    const el=document.createElement("div");
    el.className="falling";
    el.innerHTML=items[Math.floor(Math.random()*items.length)];
    el.style.left=(3+Math.random()*94)+"vw";
    el.style.animationDuration=(10000+Math.random()*7000)+"ms";
    (Math.random()>0.5 ? bowsArea : heartsArea).appendChild(el);
    setTimeout(()=>el.remove(), 20000);
  }
}

/* fireworks */
function runFireworks(duration){
  return new Promise(resolve=>{
    flash.classList.remove("hidden");
    let steps=8,c=0;
    const int=setInterval(()=>{
      flash.style.opacity=(0.18+Math.random()*0.6);
      c++;
      if(c>=steps){
        clearInterval(int);
        flash.style.opacity=0;
        flash.classList.add("hidden");
      }
    }, duration/steps);

    startCanvasFireworks(duration, resolve);
  });
}

function startCanvasFireworks(duration,cb){
  const canvas=fwCanvas;
  const ctx=canvas.getContext("2d");
  let w=canvas.width=window.innerWidth;
  let h=canvas.height=window.innerHeight;

  function resize(){ w=canvas.width=window.innerWidth; h=canvas.height=window.innerHeight; }
  window.addEventListener("resize",resize);

  let rockets=[], particles=[], running=true;
  const spawnTimer=setInterval(()=>spawnRocket(),220);

  function spawnRocket(){
    const rx=Math.random()*w*0.6+w*0.2;
    rockets.push({
      x:rx,y:h+20,
      vx:(Math.random()-0.5)*1.4,
      vy:-(6+Math.random()*5),
      targetY:Math.random()*h*0.45+h*0.15,
      color:`hsl(${Math.random()*360},100%,60%)`
    });
  }

  function explode(x,y,color){
    for(let i=0;i<50;i++){
      const angle=Math.random()*2*Math.PI;
      const speed=1+Math.random()*4;
      particles.push({
        x,y,
        vx:Math.cos(angle)*speed,
        vy:Math.sin(angle)*speed,
        life:60+Math.random()*60,
        color,
        alpha:1
      });
    }
  }

  function step(){
    if(!running)return;
    ctx.globalCompositeOperation="source-over";
    ctx.fillStyle="rgba(0,0,0,0.2)";
    ctx.fillRect(0,0,w,h);

    rockets.forEach((r,i)=>{
      r.x+=r.vx; r.y+=r.vy; r.vy+=0.08;
      ctx.beginPath();
      ctx.globalCompositeOperation="lighter";
      ctx.fillStyle=r.color;
      ctx.arc(r.x,r.y,3,0,Math.PI*2);
      ctx.fill();
      if(r.y<=r.targetY){
        explode(r.x,r.y,r.color);
        rockets.splice(i,1);
      }
    });

    particles.forEach((p,i)=>{
      p.x+=p.vx; p.y+=p.vy; p.vy+=0.04;
      p.life--;
      p.alpha=p.life/100;
      ctx.globalAlpha=p.alpha;
      ctx.fillStyle=p.color;
      ctx.beginPath();
      ctx.arc(p.x,p.y,2+Math.random()*2,0,Math.PI*2);
      ctx.fill();
      if(p.life<=0) particles.splice(i,1);
    });

    requestAnimationFrame(step);
  }
  requestAnimationFrame(step);

  setTimeout(()=>{
    running=false;
    clearInterval(spawnTimer);
    ctx.clearRect(0,0,w,h);
    window.removeEventListener("resize",resize);
    cb();
  },duration);
}

/* ⭐ UPDATED MEME SEQUENCE */
async function showMemeSequence(){
  meme.classList.remove("hidden");
  meme.classList.add("pop");
  meme.style.opacity="1";

  await wait(2300);

  meme.classList.remove("pop");
  meme.classList.add("fadeOut");
  await wait(480);

  meme.classList.remove("hidden","fadeOut");
  meme.classList.add("final");

  /* wait 3 sec */
  await wait(3000);

  /* explode meme */
  meme.classList.add("explode");

  /* big flash */
  const flashDiv=document.createElement("div");
  flashDiv.className="big-flash";
  document.body.appendChild(flashDiv);

  await wait(1400);

  window.location.href="prank.html";
}

/* init */
(function init(){
  fwCanvas.width=window.innerWidth;
  fwCanvas.height=window.innerHeight;
})();
