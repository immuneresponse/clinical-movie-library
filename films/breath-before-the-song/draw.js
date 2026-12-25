/* The Breath Before the Song — drawing kit. Everything is a pure function of time, so the film can be scrubbed. */
const NS='http://www.w3.org/2000/svg';
const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),lerp=(a,b,t)=>a+(b-a)*t,ease=x=>{x=clamp(x);return x*x*(3-2*x)};
const pr=(t,t0,d=.7)=>ease((t-t0)/d);                          // progress of a move that starts at t0
const wave=(t,period,ph=0)=>Math.sin((t/period+ph)*Math.PI*2);
const rng=s=>()=>(s=s*16807%2147483647)/2147483647;
function E(tag,a={},par){const e=document.createElementNS(NS,tag);for(const k in a)e.setAttribute(k,a[k]);if(par)par.appendChild(e);return e}
function set(e,k,v){const c=e._c||(e._c={});if(typeof v==='number')v=Math.round(v*100)/100;if(c[k]!==v){c[k]=v;e.setAttribute(k,v)}}
const G=(par,a={})=>E('g',a,par);
const op=(e,v)=>{v=clamp(v);set(e,'opacity',v);set(e,'visibility',v<.004?'hidden':'visible')};
const mv=(e,x=0,y=0,s=1,r=0)=>set(e,'transform',`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${r.toFixed(2)}) scale(${s.toFixed(4)})`);
function T(par,x,y,s,a={}){const t=E('text',{x,y,'font-size':36,fill:INK,'font-family':'"DM Sans",system-ui,sans-serif','font-weight':500,...a},par);
  String(s).split('\n').forEach((ln,i,all)=>{if(all.length===1)t.textContent=ln;else{const n=E('tspan',{x,dy:i?(a.lead||1.22)*(a['font-size']||36):0},t);n.textContent=ln}});return t}
const say=(t,s)=>{if(t._s!==s){t._s=s;t.textContent=s}};
const INK='#1d1a38',PAPER='#fffaf0',DISP='"Young Serif",Georgia,serif';
const HUE={walter:'#0a86bd',sam:'#c77700',lena:'#cf2277',denise:'#6a3fe0',rosa:'#d8323a',nora:'#0c8f7c',okafor:'#35508f',narrator:'#1d1a38'};
const R=(par,x,y,w,h,rx,fill,a={})=>E('rect',{x,y,width:w,height:h,rx,fill,...a},par);
const P=(par,d,fill,a={})=>E('path',{d,fill,...a},par);
const Ci=(par,cx,cy,r,fill,a={})=>E('circle',{cx,cy,r,fill,...a},par);
const Ln=(par,x1,y1,x2,y2,stroke,w=4,a={})=>E('line',{x1,y1,x2,y2,stroke,'stroke-width':w,'stroke-linecap':'round',...a},par);
let uid=0;
function grad(par,stops,a={x1:0,y1:0,x2:0,y2:1}){const id='g'+(++uid),d=E('defs',{},par),g=E('linearGradient',{id,...a},d);stops.forEach(([o,c,p=1])=>E('stop',{offset:o,'stop-color':c,'stop-opacity':p},g));return`url(#${id})`}
function rgrad(par,stops){const id='g'+(++uid),d=E('defs',{},par),g=E('radialGradient',{id},d);stops.forEach(([o,c,p=1])=>E('stop',{offset:o,'stop-color':c,'stop-opacity':p},g));return`url(#${id})`}
const trace=(e,f)=>{const L=e._L||(e._L=e.getTotalLength(),set(e,'stroke-dasharray',e._L+1),e._L);set(e,'stroke-dashoffset',(L+1)*(1-clamp(f)))};

/* ---------- people ----------
   Origin: base of the neck. set({x,y,s,tilt,lid,smile,open,look,brow}) poses them; t drives breath and blinks. */
const CASTLOOK={
 nora:{skin:'#e9b48c',shade:'#d69a70',hair:'#2f1d1a',top:'#17a08c',coat:'#ffffff',style:'bun',neck:'v'},
 okafor:{skin:'#7a4a30',shade:'#63391f',hair:'#2a2422',top:'#dfe9fb',coat:'#ffffff',style:'crop',beard:'#4a4340',glasses:1,tie:'#35508f'},
 walter:{skin:'#f1c7a8',shade:'#dfa884',hair:'#e9e6e4',top:'#bfe2f3',style:'bald',stache:'#e9e6e4'},
 sam:{skin:'#c98d63',shade:'#b0744b',hair:'#5a4a42',top:'#2f4f86',style:'cap',stubble:1},
 lena:{skin:'#dca37c',shade:'#c4875f',hair:'#7a2f1c',top:'#f6bfd6',style:'long'},
 denise:{skin:'#f0c39c',shade:'#dba578',hair:'#1f1a26',top:'#cbbdf5',style:'bob',wide:1},
 rosa:{skin:'#cf9670',shade:'#b77d57',hair:'#cfcbd6',top:'#d8323a',style:'curls',ear:'#ffc64a'}};
function person(par,who,o={}){
  const c={...CASTLOOK[who],...o},g=G(par),body=G(g),head=G(g),w=c.wide?178:150;
  const back=G(head);g.insertBefore(back,body);          // hair that falls behind the shoulders
  P(body,`M${-w} 330 C${-w-6} 120 ${-w+30} 74 -44 52 L44 52 C${w-30} 74 ${w+6} 120 ${w} 330 V640 H${-w} Z`,c.top);
  if(c.dots)for(let i=0;i<26;i++)Ci(body,-w+30+(i*61)%(2*w-60),110+(i*37)%210,5,c.dots);
  if(c.coat){P(body,`M${-w} 330 C${-w-6} 120 ${-w+30} 74 -46 50 L-20 200 L-34 330 V640 H${-w} Z`,c.coat,{stroke:'#d9dfec','stroke-width':3});P(body,`M${w} 330 C${w+6} 120 ${w-30} 74 46 50 L20 200 L34 330 V640 H${w} Z`,c.coat,{stroke:'#d9dfec','stroke-width':3})}
  P(body,'M-34 -6 L-36 58 Q0 92 36 58 L34 -6 Z',c.shade);
  if(c.neck==='v')P(body,'M-36 56 Q0 88 36 56 L0 128 Z',c.shade);
  if(c.tie)P(body,'M-13 66 L13 66 L8 88 L18 190 L0 214 L-18 190 L-8 88 Z',c.tie);
  if(c.steth!==0&&c.coat){P(body,'M-52 60 C-70 150 -30 190 0 200 C30 190 70 150 52 60','none',{stroke:'#3a3658','stroke-width':8,'stroke-linecap':'round'});Ci(body,0,212,15,'#8d93ad',{stroke:'#3a3658','stroke-width':5})}
  // head
  if(c.style==='long')P(back,'M-84 -70 C-104 40 -126 120 -104 200 C-60 226 60 226 104 200 C126 120 104 40 84 -70 Z',c.hair);
  if(c.style==='bob')P(back,'M-90 -124 C-104 -10 -98 26 -84 40 L84 40 C98 26 104 -10 90 -124 Z',c.hair);
  if(c.style==='bun')Ci(back,0,-168,38,c.hair);
  if(c.style!=='long'&&c.style!=='bob'){Ci(head,-74,-52,14,c.skin);Ci(head,74,-52,14,c.skin)}
  if(c.ear){Ci(head,-76,-30,7,c.ear);Ci(head,76,-30,7,c.ear)}
  P(head,'M-74 -72 C-76 -160 76 -160 74 -72 C74 -10 40 24 0 26 C-40 24 -74 -10 -74 -72 Z',c.skin);
  if(c.stubble)P(head,'M-72 -52 C-66 0 -36 25 0 26 C36 25 66 0 72 -52 C50 -26 40 -24 0 -24 C-40 -24 -50 -26 -72 -52 Z',c.hair,{opacity:.28});
  if(c.beard)P(head,'M-74 -66 C-72 4 -40 34 0 35 C40 34 72 4 74 -66 C62 -34 44 -30 26 -32 L-26 -32 C-44 -30 -62 -34 -74 -66 Z',c.beard);
  const cheeks=G(head,{opacity:.35});Ci(cheeks,-44,-34,13,'#f2766b');Ci(cheeks,44,-34,13,'#f2766b');
  const face=G(head);
  const eyes=[-28,28].map(x=>{const e=E('ellipse',{cx:x,cy:-62,rx:7.5,ry:10,fill:'#231c2c'},face),l=P(face,`M${x-13} -60 Q${x} -51 ${x+13} -60`,'none',{stroke:'#231c2c','stroke-width':5,'stroke-linecap':'round'}),h=Ci(face,x+2.5,-66,2.6,'#fff');return{e,l,h}});
  const br=[-1,1].map(s=>P(face,`M${s*44} -84 Q${s*30} -93 ${s*15} -86`,'none',{stroke:c.style==='bald'||c.style==='curls'?'#a9a3ad':c.hair,'stroke-width':6,'stroke-linecap':'round'}));
  P(face,'M-3 -52 Q-12 -34 2 -33','none',{stroke:c.shade,'stroke-width':5,'stroke-linecap':'round'});
  const mouth=P(face,'','#7b2436',{stroke:'#8c2f3b','stroke-width':5,'stroke-linecap':'round','stroke-linejoin':'round'});
  if(c.stache)P(face,'M-34 -20 C-24 -34 -6 -32 0 -26 C6 -32 24 -34 34 -20 C20 -16 8 -16 0 -19 C-8 -16 -20 -16 -34 -20 Z',c.stache);
  if(c.glasses){[-29,29].forEach(x=>E('rect',{x:x-22,y:-82,width:44,height:36,rx:13,fill:'#ffffff','fill-opacity':.16,stroke:'#1f1b2a','stroke-width':5},face));Ln(face,-7,-66,7,-66,'#1f1b2a',5)}
  // hair in front
  if(c.style==='bun'||c.style==='long')P(head,'M-80 -60 C-92 -168 -30 -170 0 -166 C34 -172 92 -166 80 -60 C70 -108 34 -126 12 -128 C-24 -122 -62 -112 -80 -60 Z',c.hair);
  if(c.style==='bob')P(head,'M-90 -46 C-102 -172 -30 -172 0 -170 C30 -172 102 -172 90 -46 C86 -70 82 -90 78 -104 C40 -100 -40 -100 -78 -104 C-82 -90 -86 -70 -90 -46 Z',c.hair);
  if(c.style==='crop')P(head,'M-78 -78 C-84 -164 84 -164 78 -78 C70 -112 50 -122 0 -122 C-50 -122 -70 -112 -78 -78 Z',c.hair);
  if(c.style==='bald'){P(head,'M-78 -44 C-96 -84 -88 -112 -66 -118 C-74 -92 -74 -70 -72 -50 Z',c.hair);P(head,'M78 -44 C96 -84 88 -112 66 -118 C74 -92 74 -70 72 -50 Z',c.hair)}
  if(c.style==='cap'){P(head,'M-80 -92 C-84 -176 84 -176 80 -92 Z','#24406f');P(head,'M-88 -96 C-50 -110 50 -110 88 -96 C70 -76 -70 -76 -88 -96 Z','#16294b');R(head,-20,-140,40,24,6,'#ffc64a')}
  if(c.style==='curls')[[-70,-82],[-78,-112],[-58,-140],[-28,-156],[4,-160],[36,-154],[62,-138],[78,-110],[70,-82],[-40,-128],[-8,-134],[26,-132],[50,-118]].forEach(([x,y],i)=>Ci(head,x,y,i>8?23:27,i%2?c.hair:'#bdb8c6'));
  const gear={};
  gear.cannula=G(head,{opacity:0});P(gear.cannula,'M-74 -60 C-60 -28 -20 -24 -9 -30 M74 -60 C60 -28 20 -24 9 -30 M-9 -30 Q0 -20 9 -30','none',{stroke:'#4fb8e8','stroke-width':6,'stroke-linecap':'round'});P(gear.cannula,'M-74 -60 C-96 0 -40 60 0 78 C40 60 96 0 74 -60 M0 78 L0 200','none',{stroke:'#4fb8e8','stroke-width':5});
  gear.tube=G(head,{opacity:0});P(gear.tube,'M4 -12 C10 60 90 90 170 60','none',{stroke:'#ffffff','stroke-width':20,'stroke-linecap':'round'});P(gear.tube,'M4 -12 C10 60 90 90 170 60','none',{stroke:'#53b9e6','stroke-width':12,'stroke-linecap':'round'});R(gear.tube,-40,-26,80,18,9,'#fff',{stroke:'#cfd6e6','stroke-width':3});
  gear.neb=G(head,{opacity:0});P(gear.neb,'M-40 -44 C-44 0 -24 26 0 30 C24 26 44 0 40 -44 C20 -56 -20 -56 -40 -44 Z','#bdf0ff',{'fill-opacity':.75,stroke:'#3aa7cf','stroke-width':5});Ln(gear.neb,-40,-40,-76,-62,'#3aa7cf',5);Ln(gear.neb,40,-40,76,-62,'#3aa7cf',5);
  const st={x:0,y:0,s:1,tilt:0,lid:0,smile:.3,open:0,look:0,brow:0,breath:4,amp:1,flip:1};
  return{g,head,body,gear,who,pose(t,p={}){
    const q={...st,...p},b=(1-Math.cos(t/q.breath*Math.PI*2))/2*q.amp;
    set(g,'transform',`translate(${q.x.toFixed(1)} ${q.y.toFixed(1)}) scale(${(q.s*q.flip).toFixed(4)} ${q.s.toFixed(4)})`);
    set(body,'transform',`translate(0 ${(-5*b).toFixed(2)}) scale(${(1+.022*b).toFixed(4)} ${(1+.014*b).toFixed(4)})`);
    const hd=`translate(${(q.look*5).toFixed(1)} ${(-6*b).toFixed(1)}) rotate(${(q.tilt+1.2*wave(t,7,who.length*.13)).toFixed(2)})`;set(head,'transform',hd);set(back,'transform',hd);
    set(face,'transform',`translate(${(q.look*13).toFixed(1)} 0)`);
    const bl=(t+who.length*1.7)%4.3,lid=Math.max(q.lid,bl<.16?1-Math.abs(bl-.08)/.08:0),ry=10*(1-lid);
    eyes.forEach(({e,l,h})=>{set(e,'ry',Math.max(.1,ry));set(e,'opacity',ry<2.4?0:1);set(l,'opacity',ry<2.4?1:0);set(h,'opacity',ry>6?1:0)});
    br.forEach((b_,i)=>set(b_,'transform',`translate(0 ${(-q.brow*5).toFixed(1)}) rotate(${((i?1:-1)*-q.brow*5).toFixed(1)} ${i?30:-30} -88)`));
    const o_=q.open*13,sm=q.smile*13,wd=20+q.smile*6-q.open*3;
    set(mouth,'d',`M${-wd} ${-9-sm*.45} Q0 ${-9+sm*.75-o_*.25} ${wd} ${-9-sm*.45} Q0 ${-9+sm*.75+o_*2.1} ${-wd} ${-9-sm*.45} Z`);set(mouth,'fill-opacity',q.open>.08?1:0);
  }};
}
const talk=(t,on)=>on?.18+.62*Math.abs(Math.sin(t*9.3)*Math.sin(t*5.1+1)):0;

/* ---------- places ---------- */
function snow(par,x,y,w,h,n,seed=4){const r=rng(seed),id='c'+(++uid);R(E('clipPath',{id},E('defs',{},par)),x,y,w,h,10,'#fff');const g=G(par,{'clip-path':`url(#${id})`});
  const f=Array.from({length:n},()=>({x:r()*w,y:r()*h,v:28+r()*46,s:2+r()*4.5,p:r(),c:Ci(g,0,0,1,'#fff')}));f.forEach(k=>k.c.setAttribute('r',k.s));
  return t=>f.forEach(k=>{set(k.c,'cx',x+(k.x+26*wave(t,6,k.p)+w)%w);set(k.c,'cy',y+(k.y+t*k.v)%h)})}
const SKY={night:['#27418f','#6f8fdc'],late:['#1f2f72','#4a66bd'],dawn:['#7f8fe0','#ffc9a3'],day:['#8fd0f7','#e4f6ff'],june:['#ffb36b','#ffe9b8']};
function room(par,o={}){
  const g=G(par);R(g,-800,-400,3200,1120,0,grad(g,[[0,o.wall||'#fdf0da'],[1,o.wall2||'#fbe3c4']]));P(g,'M-800 700 H2400 V1300 H-800 Z',o.floor||'#e9c9a4');R(g,-800,690,3200,16,0,'#ffffff',{opacity:.65});
  let sn=null;if(o.win){const[x,y,w,h]=o.win;R(g,x-16,y-16,w+32,h+32,14,'#ffffff');R(g,x,y,w,h,8,grad(g,SKY[o.sky||'night'].map((c,i)=>[i,c])));
    if(o.town!==0){const r=rng(9);for(let i=0;i<7;i++){const bw=w/7,bh=h*(.2+r()*.28);R(g,x+i*bw,y+h-bh,bw+1,bh,0,o.sky==='day'?'#b9d6ea':'#1c2b63',{opacity:.85});for(let k=0;k<3;k++)if(r()>.35)R(g,x+i*bw+8+k*15,y+h-bh+14,8,11,1,'#ffd98a')}}
    if(o.snow!==0)sn=snow(g,x,y,w,h,34);Ln(g,x+w/2,y,x+w/2,y+h,'#fff',10);Ln(g,x,y+h*.45,x+w,y+h*.45,'#fff',8);R(g,x-28,y+h+12,w+56,18,8,'#fff')}
  return{g,tick:t=>sn&&sn(t)}}
function bed(par,x,y,col='#8fc7e8'){const back=G(par,{transform:`translate(${x} ${y})`});R(back,-215,-250,430,520,36,'#b9c4d6');R(back,-195,-232,390,500,28,'#d5dcea');R(back,-165,-205,330,200,60,'#ffffff');
  return{front(){const f=G(par,{transform:`translate(${x} ${y})`});P(f,'M-228 150 C-150 120 150 120 228 150 L248 420 H-248 Z',col);P(f,'M-228 150 C-150 120 150 120 228 150 L230 188 C150 160 -150 160 -230 188 Z','#ffffff');R(f,-262,210,26,200,12,'#9aa6bd');R(f,236,210,26,200,12,'#9aa6bd');return f}}}
function ecgY(ph){ph=((ph%1)+1)%1;const b=(c,w,h)=>h*Math.exp(-(((ph-c)/w)**2));return b(.18,.03,5)-b(.27,.011,7)+b(.3,.013,46)-b(.335,.012,13)+b(.55,.05,10)}
function monitor(par,x,y,s=1){const g=G(par,{transform:`translate(${x} ${y}) scale(${s})`});R(g,0,0,330,214,20,'#22304f');R(g,12,12,306,190,12,'#0f1a33');
  const e=P(g,'','none',{stroke:'#3ff0a0','stroke-width':4,'stroke-linejoin':'round'}),q=P(g,'','none',{stroke:'#5cc8ff','stroke-width':4}),hr=T(g,300,74,'',{'font-size':52,'font-weight':700,fill:'#3ff0a0','text-anchor':'end'}),sp=T(g,300,164,'',{'font-size':52,'font-weight':700,fill:'#5cc8ff','text-anchor':'end'});
  return{g,tick(t,v){let a='',b='';for(let i=0;i<=60;i++){const X=24+i*2.9,tt=t-(60-i)*.034;a+=(i?'L':'M')+X.toFixed(1)+' '+(92-ecgY(tt*v.hr/60)).toFixed(1);b+=(i?'L':'M')+X.toFixed(1)+' '+(160-24*Math.max(0,wave(tt,60/v.hr))**.7).toFixed(1)}set(e,'d',a);set(q,'d',b);say(hr,Math.round(v.hr));say(sp,Math.round(v.sp))}}}
function clockTag(par,x,y,s,col){const g=G(par,{transform:`translate(${x} ${y})`}),w=60+s.length*22;R(g,0,0,w,66,33,col);T(g,w/2,46,s,{'text-anchor':'middle',fill:'#fff','font-size':38,'font-weight':700});return g}
/* A white card that holds a diagram. */
function panel(par,o={}){const x=o.x??790,y=o.y??56,w=o.w??750,h=o.h??650,g=G(par);R(g,x+7,y+11,w,h,38,INK,{opacity:.13});R(g,x,y,w,h,38,'#ffffff');const c=G(g,{transform:`translate(${x} ${y})`});if(o.title)T(c,40,70,o.title,{'font-size':42,'font-family':DISP,fill:o.col||INK});return{g,c,w,h}}
/* The decision card: options, a ring that runs down while you think, then the answer. */
function decide(par,o){const p=panel(par,{title:o.q,col:o.col}),n=o.opts.length,rows=o.opts.map((s,i)=>{const g=G(p.c),y=112+i*(n>4?98:114),bx=R(g,36,y,678,n>4?82:94,24,'#f4f2fb',{stroke:'#e2deef','stroke-width':3}),k=Ci(g,86,y+(n>4?41:47),25,'#ffffff'),l=T(g,86,y+(n>4?53:59),'ABCDE'[i],{'text-anchor':'middle','font-size':32,'font-weight':700}),tx=T(g,132,y+(n>4?53:60),s,{'font-size':36,'font-weight':600});return{g,bx,k,l,tx}});
  const rg=G(p.c,{transform:'translate(680 60)'});Ci(rg,0,0,30,'none',{stroke:'#ece8f6','stroke-width':11});const ring=Ci(rg,0,0,30,'none',{stroke:o.col,'stroke-width':11,transform:'rotate(-90)'}),C=2*Math.PI*30;
  return(t,t0,think,end)=>{op(p.g,pr(t,t0,.5)*(1-pr(t,end,.5)));mv(p.g,0,24*(1-pr(t,t0,.6)));const ta=t0+think,f=clamp((t-t0)/think);set(ring,'stroke-dasharray',`${C*(1-f)} ${C}`);op(rg,t<ta?1:0);
    const a=pr(t,ta,.5);rows.forEach((r,i)=>{op(r.g,pr(t,t0+.12*i,.4)*(i===o.ok?1:1-.62*a));set(r.bx,'fill',i===o.ok&&a>.3?'#dff6e8':'#f4f2fb');set(r.bx,'stroke',i===o.ok&&a>.3?'#16a05d':'#e2deef');set(r.k,'fill',i===o.ok&&a>.3?'#16a05d':'#ffffff');set(r.l,'fill',i===o.ok&&a>.3?'#ffffff':INK);say(r.l,i===o.ok&&a>.3?'✓':'ABCDE'[i])})}}
/* Lines of facts that arrive one by one. */
function rows(par,items,o={}){const x=o.x??44,y=o.y??130,dy=o.dy??120;return items.map((it,i)=>{const g=G(par),yy=y+i*dy;R(g,x,yy,o.w??662,dy-18,24,o.bg||'#f6f4fd');R(g,x,yy,14,dy-18,7,it.col||o.col);T(g,x+40,yy+(it.sub?46:(dy-18)/2+13),it.t,{'font-size':o.fs||38,'font-weight':700});if(it.sub)T(g,x+40,yy+86,it.sub,{'font-size':30,fill:'#5f5a7a'});return{g,at(t,t0){const a=pr(t,t0,.55);op(g,a);mv(g,40*(1-a),0)}}})}
function cross(items,t){items.forEach(([n,a,b])=>op(n,pr(t,a,.6)*(b===undefined?1:1-pr(t,b,.6))))}
