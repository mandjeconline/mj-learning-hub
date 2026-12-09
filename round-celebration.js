window.createRoundCelebration = function (cv, getAudioContext) {
  let mus = null;
  let confId = 0;
  const pick = values => values[Math.floor(Math.random() * values.length)];

  function scheduleNote(frequency, offset, duration, type, volume, bus) {
    const context = bus.context;
    const tone = context.createOscillator();
    const gain = context.createGain();
    const start = context.currentTime + offset;
    tone.type = type;
    tone.frequency.value = frequency;
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(volume, start + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
    tone.connect(gain);
    gain.connect(bus);
    tone.start(start);
    tone.stop(start + duration + 0.05);
  }

  const N={G2:98,C3:130.81,C5:523.25,D5:587.33,E5:659.25,G5:783.99,A5:880,B5:987.77,C6:1046.5,D6:1174.66,E6:1318.51,G6:1567.98};
  const TUNE=["C5 E5 G5 E5 G5 C6 C6 -","B5 G5 D5 G5 B5 A5 G5 -","C5 E5 G5 E5 G5 C6 E6 -","D6 B5 G5 B5 C6 C6 C6 -"],BASS=[["C3","C3"],["G2","G2"],["C3","C3"],["G2","C3"]];
  function music(){
    stopMusic();const c=getAudioContext();if(!c)return;
    const bus=c.createGain();bus.gain.value=.55;bus.connect(c.destination);mus=bus;
    const E=.2;let t=.1;
    for(let l=0;l<2;l++)TUNE.forEach((p,pi)=>{
      const a=p.split(" ");
      a.forEach((n,i)=>{if(n==="-")return;let len=1;while(a[i+len]==="-")len++;scheduleNote(N[n],t+i*E,E*len*.95,"square",.06,bus);scheduleNote(N[n]*2,t+i*E,E*len*.5,"sine",.05,bus)});
      BASS[pi].forEach((b,j)=>scheduleNote(N[b],t+j*4*E,4*E*.9,"triangle",.2,bus));
      t+=8*E;
    });
    [N.C6,N.E6,N.G6].forEach(f=>scheduleNote(f,t,1.3,"triangle",.12,bus));
  }
  function stopMusic(){if(mus){const m=mus;try{m.gain.setTargetAtTime(0,m.context.currentTime,.05)}catch(e){}setTimeout(()=>{try{m.disconnect()}catch(e){}},400);mus=null}}

  /* ---------- confetti ---------- */
  function stopConfetti(){cancelAnimationFrame(confId);cv.style.display="none"}
  function confetti(){
    if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;
    const x=cv.getContext("2d");if(!x)return;cv.width=innerWidth;cv.height=innerHeight;cv.style.display="block";
    const cols=["#007e91","#00a9c4","#ffd400","#906437"],end=performance.now()+1800;
    const ps=Array.from({length:65},()=>({x:Math.random()*cv.width,y:-20-Math.random()*cv.height*.7,w:6+Math.random()*8,h:10+Math.random()*10,vy:2+Math.random()*3.5,vx:-1.5+Math.random()*3,r:Math.random()*6.28,vr:-.2+Math.random()*.4,c:pick(cols)}));
    cancelAnimationFrame(confId);
    (function f(now){
      x.clearRect(0,0,cv.width,cv.height);let any=false;
      ps.forEach(p=>{p.x+=p.vx+Math.sin(p.y/30);p.y+=p.vy;p.r+=p.vr;
        if(p.y>cv.height+20){if(now<end){p.y=-20;p.x=Math.random()*cv.width}else return}
        any=true;x.save();x.translate(p.x,p.y);x.rotate(p.r);x.fillStyle=p.c;x.fillRect(-p.w/2,-p.h/2,p.w,p.h);x.restore()});
      if(any)confId=requestAnimationFrame(f);else cv.style.display="none";
    })(performance.now());
  }

  return { music, stopMusic, confetti, stopConfetti };
};
