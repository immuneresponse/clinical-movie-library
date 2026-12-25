/* The film's clock, captions, voices and controls. Recorded lines lead the clock; unrecorded ones are timed captions. */
(function(){
const $=s=>document.querySelector(s),TM=window.TIMINGS,SC=window.SCRIPT.scenes,FACTS=window.SCRIPT.facts,NAMES={narrator:'',nora:'Nora',okafor:'Dr. Okafor',walter:'Walter',sam:'Sam',lena:'Lena',denise:'Denise',rosa:'Rosa'};
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
// timeline
let T0=0;const LINES={},ALL=[];const TL={scenes:[],at(l,m){const L=LINES[l];return L.t+(m===undefined?0:(TM[l].marks[m]??0))},end:l=>LINES[l].t+TM[l].dur};
for(const s of SC){const z={...s,t0:T0};let t=T0+s.lead;s.lines.forEach((l,i)=>{if(i)t+=l.pre;const L={...l,t,e:t+TM[l.id].dur,s:z};LINES[l.id]=L;ALL.push(L);t=L.e});z.t1=t+s.tail+(s.id==='concert'?4:0);T0=z.t1;TL.scenes.push(z)}
const DUR=T0,quiet=ALL.every(l=>TM[l.id].device);
// stage
const svg=$('#s1'),svg2=$('#s2'),cv=$('#s3'),dip=$('#dip'),built={};let A3=null;try{A3=(window.THREE&&makeAlveoli(cv))||flatAlveoli(cv)}catch(e){console.warn(e)}
function scene(z){if(!built[z.id]){const g=G(svg),at=(l,m)=>TL.at(l,m)-z.t0;at.end=l=>TL.end(l)-z.t0;const b=SCENES[z.id](g,at,z.t1-z.t0);if(b.overlay)svg2.appendChild(b.overlay);built[z.id]={g,...b}}return built[z.id]}
let litLine=()=>{};let T=0,playing=false,rate=1,cur=null,last=0,line=null,started=false,cc=true,hold=0;
const A=new Audio(),pre=new Audio();A.preload=pre.preload='auto';let voice=null,failed=new Set();
const score=new Score(writeScore(TL));
const capEl=$('#cap'),whoEl=$('#who'),sayEl=$('#say');
function draw(){const z=TL.scenes.find(s=>T<s.t1)||TL.scenes[TL.scenes.length-1],b=scene(z),t=T-z.t0;
  if(cur!==z.id){for(const k in built){built[k].g.style.display=k===z.id?'':'none';if(built[k].overlay)built[k].overlay.style.display=k===z.id?'':'none'}cur=z.id;$('#chap').textContent=z.title;document.querySelectorAll('.seg').forEach(e=>e.classList.toggle('on',e.dataset.s===z.id));document.querySelectorAll('.note').forEach(e=>e.classList.toggle('on',e.dataset.s===z.id))}
  const L=ALL.find(l=>T>=l.t-.02&&T<l.e);b.tick(t,L?L.who:'');if(b.push){const[p0,cx,cy,k]=b.push,f=pr(t,p0,3.2),z=1+(k-1)*f;set(b.g,'transform',`translate(${(lerp(0,800-cx*k,f)).toFixed(1)} ${(lerp(0,480-cy*k,f)).toFixed(1)}) scale(${z.toFixed(4)})`)}
  litLine(L);const q=b.three?b.three(t):null,on=q&&A3?q.on:0;cv.style.opacity=q?q.on:0;cv.style.visibility=q&&q.on>.004?'visible':'hidden';if(on>.004)A3.pose(T,q);
  const d=T-z.t0,e=z.t1-T;dip.style.opacity=z===TL.scenes[TL.scenes.length-1]?Math.max(0,1-d/.8):Math.max(1-d/.8,1-e/.6,0);
  let c='',part=0,j=0;if(L){for(const[a,x]of TM[L.id].cues){if(L.t+a<=T+.08){c=x;part=j}j++}c=c||TM[L.id].cues[0][1]}
  const n=L?NAMES[L.who]:'';if(sayEl.textContent!==c)sayEl.textContent=c;if(whoEl.textContent!==n)whoEl.textContent=n;whoEl.style.background=L?HUE[L.who]:'';capEl.classList.toggle('off',!cc||!c||!$('#poster').hidden);window.ClinicalCC.show(L&&$('#poster').hidden?L.id+'.'+part:null);
  $('#fill').style.width=T/DUR*100+'%';$('#time').textContent=fmt(T)+' / '+fmt(DUR);return L}
const fmt=s=>Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0');
function stopVoice(){A.pause();voice=null}
function startVoice(L){voice=L;const off=Math.max(0,T-L.t);A.src=`audio/en/${L.id}.mp3`;A.playbackRate=rate;const go=()=>{if(off>.15)try{A.currentTime=off}catch(e){}};if(off>.15)A.addEventListener('loadedmetadata',go,{once:true});hold=performance.now();
  A.play().catch(e=>{if(e.name==='AbortError')return;if(e.name==='NotAllowedError'){pause();return}failed.add(L.id);voice=null});const i=ALL.indexOf(L),nx=ALL[i+1];if(nx&&!TM[nx.id].device)pre.src=`audio/en/${nx.id}.mp3`}
A.addEventListener('error',()=>{if(voice){failed.add(voice.id);voice=null}});
function frame(now){requestAnimationFrame(frame);const dt=clamp((now-last)/1000,0,.5);last=now;
  if(playing){let step=dt*rate;
    if(voice){if(A.ended||T>=voice.e)voice=null;else if(A.currentTime>0&&!A.paused){const want=voice.t+A.currentTime;step=Math.max(0,want-T);if(step>.4)step=want-T}else if(performance.now()-hold<5000)step=0;else{failed.add(voice.id);stopVoice()}}
    T+=step;if(!voice){const L=ALL.find(l=>T>=l.t&&T<l.e-.1);if(L&&!TM[L.id].device&&!failed.has(L.id)&&line!==L){line=L;startVoice(L)}else if(!L)line=null}
    if(T>=DUR){T=DUR-.01;pause();$('#poster').classList.add('end');$('#poster').hidden=false}
    const L=draw();score.level(L?(TM[L.id].device?.62:.36):.85);score.tick(T,rate)}}
function icon(){$('#play').innerHTML=playing?'<svg viewBox="0 0 18 18"><path d="M3 2h4v14H3zM11 2h4v14h-4z"/></svg>':'<svg viewBox="0 0 18 18"><path d="M4 2l12 7-12 7z"/></svg>';$('#play').setAttribute('aria-label',playing?'Pause':'Play')}
function play(){if(T>=DUR-.1)T=0;$('#poster').hidden=true;started=true;playing=true;line=null;last=performance.now();score.play(T,rate);icon()}
function pause(){playing=false;stopVoice();line=null;score.stop();icon()}
function seek(t){const p=playing;if(p)pause();T=clamp(t,0,DUR-.05);if(p||started||t>0)$('#poster').hidden=true;draw();if(p)play()}
// controls
$('#go').onclick=play;$('#play').onclick=()=>playing?pause():play();$('#stage').onclick=e=>{if(!e.target.closest('button')&&started)playing?pause():play()};
const chapStep=d=>{const i=TL.scenes.findIndex(s=>T<s.t1);seek(d<0&&T-TL.scenes[i].t0>2.5?TL.scenes[i].t0:TL.scenes[clamp(i+d,0,TL.scenes.length-1)].t0+.01)};
$('#prev').onclick=()=>chapStep(-1);$('#next').onclick=()=>chapStep(1);
$('#cc').onclick=()=>window.ClinicalCC.toggle();$('#mus').onclick=e=>{score.on=!score.on;e.currentTarget.setAttribute('aria-pressed',score.on);score.level(.6)};
$('#spd').onclick=e=>{const R_=[1,1.25,1.5,.8];rate=R_[(R_.indexOf(rate)+1)%4];e.currentTarget.textContent=rate+'×';A.playbackRate=rate;if(playing)score.play(T,rate)};
$('#full').onclick=()=>{const w=$('#film');if(document.fullscreenElement)document.exitFullscreen();else if(w.requestFullscreen)w.requestFullscreen().catch(()=>w.classList.toggle('big'));else w.classList.toggle('big')};
const bar=$('#bar');TL.scenes.forEach(s=>{const e=document.createElement('i');e.className='seg';e.dataset.s=s.id;e.style.left=s.t0/DUR*100+'%';e.style.width=`calc(${(s.t1-s.t0)/DUR*100}% - 3px)`;e.style.setProperty('--h',HUE[s.id]||'#1d1a38');bar.appendChild(e)});
let drag=false;const go=e=>{const r=bar.getBoundingClientRect();seek((e.clientX-r.left)/r.width*DUR)};bar.addEventListener('pointerdown',e=>{drag=true;bar.setPointerCapture(e.pointerId);go(e)});bar.addEventListener('pointermove',e=>drag&&go(e));bar.addEventListener('pointerup',()=>drag=false);
document.addEventListener('keydown',e=>{if(e.target.closest('input,textarea')||e.metaKey||e.ctrlKey||e.altKey)return;if(e.key===' '&&!e.target.closest('button,a')){e.preventDefault();playing?pause():play()}else if(e.key==='ArrowRight')seek(T+5);else if(e.key==='ArrowLeft')seek(T-5)});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&playing)pause()});
// the notes under the film
const box=$('#notes');for(const s of TL.scenes){if(!FACTS[s.id])continue;const c=document.createElement('article');c.className='note';c.dataset.s=s.id;c.style.setProperty('--h',HUE[s.id]);const h=document.createElement('h3');h.textContent=s.title;const u=document.createElement('ul');FACTS[s.id].forEach(f=>{const li=document.createElement('li');li.textContent=f;u.appendChild(li)});const b=document.createElement('button');b.textContent='Watch from '+fmt(s.t0);b.onclick=()=>{seek(s.t0+.01);if(!playing)play();$('#film').scrollIntoView({behavior:RM?'auto':'smooth'})};c.append(h,b,u);box.appendChild(c)}
// transcript: every line, grouped by scene, lit as it is spoken
const LB={},lb=$('#lines');for(const s of TL.scenes){const h=document.createElement('h3');h.textContent=s.title;h.style.setProperty('--h',HUE[s.id]||INK);lb.appendChild(h);for(const l of ALL.filter(x=>x.s===s)){const b=document.createElement('button'),n=document.createElement('b'),x=document.createElement('span');n.textContent=NAMES[l.who]||'Narrator';n.style.setProperty('--h',HUE[l.who]);x.textContent=TM[l.id].cues.map(c=>c[1]).join(' ');b.append(n,x);b.onclick=()=>{seek(l.t+.01);if(!playing)play()};lb.appendChild(b);LB[l.id]=b}}
let lit=null;litLine=L=>{if(!L||L.id===lit)return;if(lit)LB[lit].classList.remove('on');lit=L.id;const b=LB[lit];b.classList.add('on');lb.scrollTop=b.offsetTop-lb.clientHeight/3};
$('#novoice').hidden=!quiet;
$('#state').textContent=quiet?'':'Voices by Cartesia. Best with sound.';$('#len').textContent=Math.round(DUR/60)+' minutes';
T=TL.at('o2')+2;draw();T=0;icon();requestAnimationFrame(t=>{last=t;frame(t)});
window.FILM={seek,play,pause,TL,DUR,get T(){return T},get playing(){return playing},score};
})();
