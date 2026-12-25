/* The score: original music and sounds made in the browser, written as timed events from the film's own timeline. */
function writeScore(TL){
  const ev=[],add=(t,k,n,d,g=1,x)=>ev.push({t,k,n,d,g,x});
  const S=id=>TL.scenes.find(s=>s.id===id),at=(l,m)=>TL.at(l,m),end=l=>TL.end(l);
  const pads=(a,b,bar,ch,g,k='pad')=>{for(let t=a,i=0;t<b-.5;t+=bar,i++){const c=ch[i%ch.length],d=Math.min(bar+.9,b-t+.8);c.forEach(n=>add(t,k,n,d,g));add(t,'bass',c[0]-12,d,g*1.1)}};
  const arp=(a,b,step,ch,bar,g,up=12)=>{const o=[0,1,2,1,3,2,1,2];for(let t=a,i=0;t<b-.4;t+=step,i++){const c=ch[Math.floor((t-a)/bar)%ch.length];const n=c[o[i%8]%c.length]+up+(o[i%8]===3?12:0);add(t,'keys',n,1.6,g*(i%4?.7:1))}};
  const mel=(t,seq,g,k='keys')=>{for(const[n,d]of seq){if(n)add(t,k,n,d*1.5,g);t+=d}};
  const M=[[78,.8],[81,.8],[86,1.2],[85,.4],[81,.8],[83,.8],[81,1.6],[78,.8],[76,.8],[74,2.4]];
  const D=[50,57,62,66],A=[49,57,61,64],Bm=[47,54,62,66],Gj=[43,55,59,62],Em=[52,55,59,64],Fsm=[42,54,57,61],As=[45,52,57,62];
  let s=S('open');add(at('o1','breath'),'breathIn',0,2.2,.9);add(at('o1','breath')+2.6,'breathOut',0,2.4,.7);pads(s.t0+.3,s.t1,6,[D,Gj,Bm,A],.6);mel(at('o2')+.6,M,.45);
  s=S('choir');pads(s.t0,at('c3'),4.8,[D,A,Bm,Gj],.55,'choir');arp(s.t0,at('c3'),.3,[D,A,Bm,Gj],4.8,.22);pads(at('c3'),s.t1,5.5,[Bm,Gj,Em,Fsm],.6);add(end('c2')+.15,'breathIn',0,1.4,.8);
  s=S('walter');pads(s.t0,at('w4'),6,[D,Gj,As,D],.45);pads(at('w4'),at('w7'),5,[Bm,Em,Fsm],.5);pads(at('w7'),s.t1,6,[Gj,A,D,Bm],.5);arp(at('w9'),end('w10'),.375,[Gj,A,D,Bm],6,.16);mel(at('w13')-.5,M.slice(0,5),.4);
  s=S('sam');pads(s.t0,at('s4'),5.5,[Em,Bm,Em,Fsm],.5);for(let t=at('s2','nod');t<at('s4');t+=2)add(t,'bell',71,1.8,.22);pads(at('s4'),s.t1,6,[Gj,D,Em,A],.5);arp(at('s6'),end('s8'),.375,[Gj,D,Em,A],6,.17);mel(at('s10'),M.slice(5),.4);
  s=S('lena');const st=at('l2','stop'),tb=at('l7','tube');pads(s.t0,st,4,[Bm,Fsm],.5);for(let t=at('l1','wh');t<st-.2;t+=2.1)add(t,'wheeze',0,1.5,.55);for(let t=at('l4');t<tb+2.6;t+=.52)add(t,'pulse',38,.3,.8);pads(at('l4'),tb+2.6,4,[Bm,[46,53,58,62]],.42);
  add(tb+2.8,'breathIn',0,1.6,.9);add(tb+4.8,'breathOut',0,2.6,.7);pads(tb+3,s.t1,6,[Gj,D,Em,A],.5);mel(at('l10')+1.5,[[69,1.2],[71,.6],[69,1.2],[66,1.8],[64,.9],[62,2.4]],.5,'hum');for(let t=s.t0;t<s.t1;t+=60/(t<tb+3?126:104))if(t<at('l8'))add(t,'beep',t<st+4?81:79,.09,.16);
  s=S('denise');const tr=at('d6','turn');pads(s.t0,at('d6'),6,[Bm,Em,Gj,Fsm],.5);for(let t=at('d6');t<tr;t+=1.7){add(t,'vent',0,.7,.8);add(t,'pulse',35,.4,.6)}pads(at('d6'),tr,3.4,[[46,53,58,61]],.5);for(let t=tr+2.5;t<end('d8');t+=3.6)add(t,'vent',0,1.4,.3);pads(tr,s.t1,6,[Gj,D,A,Bm],.55);arp(at('d7'),end('d8'),.45,[Gj,D,A,Bm],6,.16);
  s=S('rosa');pads(s.t0,at('r7'),6,[D,Bm,Gj,A],.45);arp(at('r7'),end('r8'),.375,[D,Bm,Gj,A],6,.17);pads(at('r7'),at('r9'),6,[D,Bm,Gj,A],.45);pads(at('r9'),s.t1,6,[Gj,D],.5);mel(at('r10')+.6,M,.42);
  s=S('heal');pads(s.t0,s.t1,4.8,[D,Gj,Bm,A],.5);arp(s.t0+4.8,s.t1,.3,[D,Gj,Bm,A],4.8,.24);mel(at('h3')+1,[[69,.9],[71,.5],[69,.9],[66,1.4]],.4,'hum');mel(at('h7'),[[74,.3],[78,.3],[81,.3],[86,.9]],.6);
  for(let i=0;i<8;i++)add(at('h8','note')+i*.36,'hum',69,.5,.25);add(at('h8','note'),'solo',81,3.6,.6);
  s=S('concert');pads(s.t0,at('e2'),5,[D,A],.4);add(at('e1')+.6,'breathIn',0,2.4,1);['e2','e3','e4','e5','e6'].forEach((l,i)=>add(at(l)+.1,'bell',[74,76,78,81,83][i],3,.4));
  const sing=end('e6')+1.8;add(sing-1.6,'breathIn',0,1.4,.9);pads(sing,s.t1,2.9,[D,A,Bm,Gj,[54,57,62,69],Gj,As,A],.95,'choir');arp(sing,s.t1-3,.3625,[D,A,Bm,Gj,D,Gj,As,A],2.9,.22);mel(sing,[[78,1.45],[81,1.45],[81,1.45],[76,1.45],[78,2.9],[83,1.45],[81,1.45]],.8,'solo');add(at('e7','hold')-.4,'solo',86,Math.min(9,end('e7')-at('e7')+5),1);
  return ev.sort((a,b)=>a.t-b.t)}
class Score{
  constructor(ev){this.ev=ev;this.on=true}
  init(){if(this.ac)return;const C=window.AudioContext||window.webkitAudioContext;if(!C)return;const c=this.ac=new C();this.out=c.createGain();this.out.gain.value=.8;const lim=c.createDynamicsCompressor();lim.threshold.value=-14;this.out.connect(lim);lim.connect(c.destination);
    this.rev=c.createConvolver();const n=c.sampleRate*2.6,b=c.createBuffer(2,n,c.sampleRate);for(let k=0;k<2;k++){const d=b.getChannelData(k);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*(1-i/n)**2.6}this.rev.buffer=b;const w=c.createGain();w.gain.value=.34;this.rev.connect(w);w.connect(this.out);
    const nn=c.sampleRate*3,nb=this.noise=c.createBuffer(1,nn,c.sampleRate),nd=nb.getChannelData(0);for(let i=0;i<nn;i++)nd[i]=Math.random()*2-1}
  level(v){if(this.ac)this.out.gain.setTargetAtTime(this.on?v:0,this.ac.currentTime,.25)}
  play(T,rate){this.init();if(!this.ac)return;this.ac.resume();this.stop();this.bus=this.ac.createGain();this.bus.connect(this.out);this.bus.connect(this.rev);this.i=0;while(this.i<this.ev.length&&this.ev[this.i].t<T){const e=this.ev[this.i++];if(/pad|choir|bass|solo/.test(e.k)&&e.t+e.d>T+.6)this.note({...e,d:e.t+e.d-T},this.ac.currentTime+.05,rate)}}
  stop(){if(!this.bus)return;const b=this.bus,c=this.ac;b.gain.setTargetAtTime(0,c.currentTime,.06);setTimeout(()=>b.disconnect(),400);this.bus=null}
  tick(T,rate){if(!this.bus)return;while(this.i<this.ev.length&&this.ev[this.i].t<T+.35){const e=this.ev[this.i++];this.note(e,this.ac.currentTime+Math.max(0,(e.t-T)/rate),rate)}}
  note(e,t,rate){const c=this.ac,d=Math.max(.05,e.d/rate),f=440*2**((e.n-69)/12),g=c.createGain();g.connect(this.bus);
    const env=(a,p,r)=>{g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(p,t+a);g.gain.setValueAtTime(p,Math.max(t+a,t+d-r));g.gain.linearRampToValueAtTime(0,t+d+.02)};
    const osc=(type,fr,det,to,v=1)=>{const o=c.createOscillator(),q=c.createGain();o.type=type;o.frequency.value=fr;o.detune.value=det;q.gain.value=v;o.connect(q);q.connect(to);o.start(t);o.stop(t+d+.1);return o};
    const nz=(type,fr,q,to)=>{const s=c.createBufferSource(),b=c.createBiquadFilter();s.buffer=this.noise;s.loop=true;b.type=type;b.frequency.value=fr;b.Q.value=q;s.connect(b);b.connect(to);s.start(t,Math.random());s.stop(t+d+.1);return b.frequency};
    switch(e.k){
      case'pad':{const l=c.createBiquadFilter();l.type='lowpass';l.frequency.value=900;l.connect(g);osc('sawtooth',f,-7,l,.5);osc('sawtooth',f,7,l,.5);env(Math.min(1.3,d/3),.05*e.g,Math.min(1.4,d/3));break}
      case'bass':osc('sine',f,0,g);env(Math.min(.6,d/3),.15*e.g,Math.min(1,d/3));break;
      case'keys':{osc('triangle',f,0,g,.8);osc('sine',f*2,3,g,.25);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.22*e.g,t+.008);g.gain.exponentialRampToValueAtTime(.0008,t+d);break}
      case'bell':{osc('sine',f,0,g);osc('sine',f*2.76,0,g,.3);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.2*e.g,t+.006);g.gain.exponentialRampToValueAtTime(.0008,t+d);break}
      case'choir':case'solo':case'hum':{const so=e.k==='solo',hu=e.k==='hum',mix=c.createGain();mix.gain.value=1;(hu?[[320,3,1],[700,5,.25]]:[[720,4,1],[1150,6,.65],[2700,8,.2]]).forEach(([F,Q,v])=>{const b=c.createBiquadFilter(),z=c.createGain();b.type='bandpass';b.frequency.value=F;b.Q.value=Q;z.gain.value=v;mix.connect(b);b.connect(z);z.connect(g)});const lf=c.createOscillator(),lg=c.createGain();lf.frequency.value=5.1+Math.random()*.6;lg.gain.setValueAtTime(0,t);lg.gain.linearRampToValueAtTime(so?22:11,t+Math.min(1.2,d));lf.connect(lg);lf.start(t);lf.stop(t+d+.1);(so||hu?[-3,3]:[-11,0,11]).forEach(x=>lg.connect(osc('sawtooth',f,x,mix,.4).detune));env(Math.min(so?.25:.5,d/3),(so?.42:hu?.5:.17)*e.g,Math.min(.8,d/3));break}
      case'beep':osc('sine',f*2,0,g);env(.004,.12*e.g,.02);break;
      case'pulse':{const o=osc('sine',f*1.6,0,g);o.frequency.setValueAtTime(f*1.6,t);o.frequency.exponentialRampToValueAtTime(f*.8,t+.16);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.42*e.g,t+.01);g.gain.exponentialRampToValueAtTime(.001,t+d);break}
      case'breathIn':{const q=nz('bandpass',700,.8,g);q.linearRampToValueAtTime(1900,t+d);env(d*.75,.16*e.g,d*.2);break}
      case'breathOut':{const q=nz('bandpass',1300,.8,g);q.linearRampToValueAtTime(450,t+d);env(d*.2,.12*e.g,d*.75);break}
      case'vent':{const q=nz('bandpass',500,.7,g);q.linearRampToValueAtTime(900,t+d);env(d*.35,.16*e.g,d*.4);break}
      case'wheeze':{[830,1010].forEach((h,i)=>{const o=osc('sine',h,0,g,.5);o.frequency.linearRampToValueAtTime(h*.82,t+d)});nz('bandpass',1200,3,g);env(d*.3,.07*e.g,d*.5);break}}}
}
