/* eslint-disable @typescript-eslint/no-unused-expressions */
/**
 * Draws the AIC stack on the home page and moves it one step per scroll, swipe
 * or key press. Ported as it was from the approved page, so the drawing code
 * keeps its compact style. Everything it starts, it stops: the function returned
 * removes every listener, timer and video, so no other page is affected.
 */
export function startStack(track){
const ending=new AbortController(),{signal}=ending;
const $=s=>track.querySelector(s), stage=$('#stage'), cv=$('#c'), g=cv.getContext('2d');
const secs=[...track.querySelectorAll('#words section')], names=secs.map(s=>s.dataset.name||s.querySelector('h2').textContent), cue=$('#cue'), nav=$('nav');
const FONT=getComputedStyle(track).getPropertyValue('--sans')+',system-ui,sans-serif';
const MONO=getComputedStyle(track).getPropertyValue('--mono')+',ui-monospace,monospace';
const calm=matchMedia('(prefers-reduced-motion:reduce)');
// Geometry and timing. Lengths are in plane heights, angles in radians.
const W=1.77, H=1, R=.078, N=5;                 // panel shape
const FOV=23*Math.PI/180, DIST=5;               // camera
const FACE_AT=[-.6,-.72,-.84], TURN=-.12;       // facing at the start of each pose (centre, right, left) and how far it keeps turning in a section
const TILT=.35;                                 // forward tilt once a layer is open
const SHIFT=[1.4,-1.5];                         // sideways position of the two resting poses, before perspective
const GAZE=[.6,.3], FOLLOW=.06;                 // how far the camera moves with the mouse, and its easing per frame
const SECTION=1.41, OPEN=.47, SHRINK=.94;       // screens of scroll: per section, flat-to-deep, full-screen-to-panel
const SWING=1000;                               // each move between poses, in ms
const LAST=7;                                   // hero, overview, five layers, trail
const RX=W/2+.2, RY=-.3;                        // where the audit trail runs, beside the planes
const BACK='0,0,0', NAVY='10,22,40', GOLD='#c9920a', GOLD_DIM='#8a6114';   // the site's own

// Line art for each plane, in plane coordinates
const rect=(x,y,w,h)=>[[x,y],[x+w,y],[x+w,y-h],[x,y-h],[x,y]];
const ring=(x,y,r,n=14)=>Array.from({length:n+1},(_,i)=>[x+r*Math.cos(i/n*6.2832),y+r*Math.sin(i/n*6.2832)]);
const ART=[
 (()=>{const o=[];for(let c=0;c<5;c++){const x=-.6+c*.246;o.push(rect(x,.28,.216,.7));for(let r=0;r<7;r++){const y=.25-r*.094;o.push(rect(x+.02,y,.176,.066),[[x+.04,y-.033],[x+.09,y-.033]],ring(x+.17,y-.033,.009,6))}}return o})(),
 (()=>{const o=[];[[-.3,-.02,.3,1],[.34,-.12,.26,2.4]].forEach(([cx,cy,r,s])=>{for(let k=1;k<=6;k++){const p=[];for(let i=0;i<=72;i++){const t=i/72*6.2832,q=r*k/6*(1+.13*Math.sin(3*t+s+k*.25)+.08*Math.sin(5*t-s*2));p.push([cx+q*1.12*Math.cos(t),cy+q*Math.sin(t)])}o.push(p)}});return o})(),
 (()=>{const o=[],L=[4,6,7,6,3],P=L.map((n,c)=>Array.from({length:n},(_,i)=>[-.56+c*.28,-.07+(i-(n-1)/2)*.108]));P.forEach((a,c)=>a.forEach(p=>{o.push(ring(p[0],p[1],.019));(P[c+1]||[]).forEach(q=>o.push([[p[0]+.019,p[1]],[q[0]-.019,q[1]]]))}));return o})(),
 (()=>{const o=[];[.2,-.04,-.28].forEach(y=>o.push(rect(-.6,y+.06,.25,.12),rect(.35,y+.06,.25,.12)));o.push(rect(-.14,.09,.28,.26),ring(0,-.04,.07,20));[.2,-.04,-.28].forEach((y,i)=>{const t=-.04+(1-i)*.07;o.push([[-.35,y],[-.245,y],[-.245,t],[-.14,t]],[[.14,t],[.245,t],[.245,y],[.35,y]])});return o})(),
 (()=>{const o=[rect(-.62,.29,.26,.72),rect(-.31,.29,.93,.27)];for(let i=0;i<5;i++)o.push([[-.58,.22-i*.09],[-.58+[.16,.12,.18,.1,.14][i],.22-i*.09]]);for(let i=0;i<4;i++){const y=-.06-i*.108;o.push(rect(-.31,y,.93,.08),[[-.27,y-.04],[-.27+[.32,.24,.38,.28][i],y-.04]],ring(.56,y-.04,.014,8))}o.push([[-.27,.09],[-.12,.15],[.02,.11],[.18,.2],[.33,.16],[.58,.24]]);return o})()
];
for(const a of ART)for(const l of a)for(const v of l)v[0]*=1.25;

// Footage for each layer, back to front, and what can be seen in it. Sources and licences are listed in SOURCES.md.
// see: [name, [seconds, left, top, width, height] ...], as fractions of the picture; the box glides between those moments
const CLIPS=[
 {file:'servers',soft:7,lift:.85,see:[['Disk drive',[0,0.32,0.08,0.385,0.49],[1,0.44,0.14,0.325,0.43],[2,0.56,0.15,0.295,0.42],[3,0.65,0.2,0.265,0.35],[4,0.69,0.22,0.245,0.34],[5,0.76,0.25,0.225,0.3],[6,0.81,0.28,0.185,0.28],[7,0.83,0.3,0.165,0.27],[7.5,0.83,0.3,0.165,0.27],[7.7,0.32,0.08,0.385,0.49]],['Light',[0,0.17,0.155,.07,.13],[1,0.305,0.185,.07,.13],[2,0.44,0.195,.07,.13],[3,0.532,0.24,.07,.13],[4,0.585,0.275,.07,.13],[5,0.66,0.285,.07,.13],[6,0.72,0.305,.07,.13],[7,0.737,0.335,.07,.13],[7.5,0.737,0.335,.07,.13],[7.7,0.17,0.155,.07,.13]]]},
 {file:'data',see:[['Scan sheet',[1.5,.16,.03,.31,.81],[4.5,.17,.03,.29,.82],[7.5,.17,.03,.3,.83]],['One scan',[1.5,.275,.31,.07,.16],[4.5,.285,.31,.07,.16],[7.5,.295,.32,.07,.16]],['Reviewer',[1.5,.56,.13,.22,.56],[4.5,.58,.13,.21,.56],[7.5,.55,.14,.24,.55]]]},
 {file:'model',from:2,see:[['Prompt',[0,.23,.34,.54,.32],[1.85,.23,.34,.54,.32]],['Model code',[2,.38,.22,.22,.72],[2.6,.38,.22,.22,.72],[4.5,.37,.25,.24,.68]]]},
 {file:'network',soft:2,lift:.9,see:[['Cluster',[0,.03,.17,.3,.27]],['Node',[0,.435,.35,.135,.17]],['Cluster',[0,.79,.12,.17,.27]]]},
 {file:'office',soft:3,lift:.85,see:[['Dashboard',[0,.27,.285,.112,.125]],['Person',[0,.072,.7,.12,.29],[7.2,.053,.7,.12,.29],[8,.072,.7,.12,.29]],['Screen',[0,.543,.78,.163,.215],[7.2,.509,.78,.163,.215],[8,.543,.78,.163,.215]]]}
];
for(const c of CLIPS){const e=c.el=document.createElement('video');e.muted=e.loop=e.playsInline=true;e.preload=c.file==='office'?'auto':'metadata';e.poster=`/stack/clips/${c.file}.jpg`;e.src=`/stack/clips/${c.file}.mp4`;e.addEventListener('loadeddata',()=>dirty=true);$('#film').append(e);}
// The brightness maps behind the outlines are large, so they arrive after the page has started.
const addTraces=()=>{for(const c of CLIPS){const n=window.TRACES?.[c.file];if(n&&!c.small){c.n=n.n;c.small=new Image;c.small.onload=()=>{c.ready=true;dirty=true};c.small.src=n.src}}};
let tracer=null;
if(window.TRACES)addTraces();else{tracer=document.createElement('script');tracer.src='/stack/traces.js';tracer.onload=addTraces;document.head.append(tracer)}
const box=(k,t)=>{const a=k.slice(1);if(k[0]==='Prompt'&&t>1.9||k[0]==='Model code'&&t<2)return null;let i=0;while(i<a.length-1&&t>a[i+1][0])i++;const p=a[i],q=a[Math.min(i+1,a.length-1)],f=q[0]>p[0]?clamp((t-p[0])/(q[0]-p[0]),0,1):0;return[1,2,3,4].map(j=>mix(p[j],q[j],f))};

// Trace the outlines in the footage: paint the frame small, soften it, then walk the edge between light and dark
const TW=176,TH=100,tc=document.createElement('canvas');tc.width=TW;tc.height=TH;const tg=tc.getContext('2d',{willReadFrequently:true});
let f0=new Float32Array(TW*TH),f1=new Float32Array(TW*TH);
function trace(c){
 const at=c.el.currentTime*12%c.n,n=Math.floor(at),cell=k=>tg.drawImage(c.small,k%8*TW,Math.floor(k/8)*TH,TW,TH,0,0,TW,TH);
 cell(n);if(n+1<c.n){tg.globalAlpha=at-n;cell(n+1);tg.globalAlpha=1}
 const d=tg.getImageData(0,0,TW,TH).data;let sum=0;for(let i=0;i<f0.length;i++)sum+=f0[i]=(d[i*4]*.3+d[i*4+1]*.59+d[i*4+2]*.11)/255;
 for(let n=0;n<(c.soft||2);n++){for(let y=1;y<TH-1;y++)for(let x=1;x<TW-1;x++){const i=y*TW+x;f1[i]=(f0[i]*4+(f0[i-1]+f0[i+1]+f0[i-TW]+f0[i+TW])*2+f0[i-TW-1]+f0[i-TW+1]+f0[i+TW-1]+f0[i+TW+1])/16}[f0,f1]=[f1,f0]}
 [f0,f1]=[f1,f0];const level=sum/f0.length;
 const out=[];{const L=level;const hit=(a,b)=>(L-a)/(b-a);
 for(let y=1;y<TH-2;y++)for(let x=1;x<TW-2;x++){const i=y*TW+x,a=f1[i],b=f1[i+1],c=f1[i+TW+1],e=f1[i+TW],q=[];
  if(a>L!==b>L)q.push(x+hit(a,b),y);if(b>L!==c>L)q.push(x+1,y+hit(b,c));if(e>L!==c>L)q.push(x+hit(e,c),y+1);if(a>L!==e>L)q.push(x,y+hit(a,e));
  for(let k=0;k+3<q.length;k+=4)out.push([(q[k]+.5)/TW*W-W/2,.5-(q[k+1]+.5)/TH,(q[k+2]+.5)/TW*W-W/2,.5-(q[k+3]+.5)/TH])}}
 return out;
}
let past=[],shown=-1,clock=0,frame=0;
function film(i){                                      // play the open layer's clip and trace it on every second frame
 if(i!==shown){past=[];shown=i;CLIPS.forEach((c,k)=>{if(Math.abs(k-i)<2)c.el.preload='auto';if(k!==i)c.el.pause()})}
 const e=CLIPS[i].el;if(stop===6&&v[2]>=1){e.pause();return}if(i===N-1&&reel<N-1){e.pause();return}if(!calm.matches&&e.paused)e.play().catch(()=>{});
 if(CLIPS[i].ready&&(frame++%2===0||!past.length)){past.unshift(trace(CLIPS[i]));past.length=Math.min(past.length,11)}
}
const bright=(x,y)=>String(Math.round(255*(f1[clamp(Math.round((.5-y)*TH),1,TH-2)*TW+clamp(Math.round((x/W+.5)*TW),1,TW-2)]||0))).padStart(3,'0');
// Opening screen: until someone scrolls, the panel plays every layer's clip in turn, Operation to Infrastructure, then round again.
// Operation lies underneath; each later clip fades in above the one before it.
// The clips cut hard from one to the next. The last cut, to Operation, falls just as the outlines appear.
const REEL=2400, CUT=.28, over4=[0,0,0,0];let reel=N-1,reelAt=0,cued=-1;
function opening(dt){
 const on=!calm.matches&&stop===0&&p/pace<CUT,next=(reel+N-1)%N,e=CLIPS[next].el;
 if(!on){reel=N-1;reelAt=0}
 else{CLIPS.forEach(c=>c.el.preload='auto');reelAt+=dt;
  if(cued!==next&&next<N-1&&e.readyState>0){cued=next;e.currentTime=CLIPS[next].from||0}          // line the next clip up while it is hidden
  if(reelAt>=REEL&&e.readyState>2&&!e.seeking){reel=next;reelAt=0;if(e.paused)e.play().catch(()=>{})}}
 for(let i=0;i<N-1;i++){const was=over4[i];over4[i]=+(i===reel);if(was&&!over4[i]&&i!==shown)CLIPS[i].el.pause()}
}
const edge=(rx,ry)=>{const p=[],x=W/2-rx,y=H/2-ry;[[x,y,0],[-x,y,1],[-x,-y,2],[x,-y,3]].forEach(([cx,cy,q])=>{for(let i=0;i<=8;i++){const t=(q+i/8)*Math.PI/2;p.push([cx+rx*Math.cos(t),cy+ry*Math.sin(t)])}});p.push(p[0]);return p};
let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
const TIES=Array.from({length:30},()=>[(rnd()-.5)*W*.96,(rnd()-.5)*.92]);
const LABEL=['Infrastructure','Data','Model','Orchestration','Operation'];

// Words arrive one after another once the stack has moved
secs.forEach(el=>{let n=0;[...el.children].forEach(e=>{if(!/^[HP]/.test(e.tagName)){e.style.setProperty('--i',n+=e.tagName==='BUTTON'?6:0);return}
 const t=e.textContent.split(' ');e.textContent='';t.forEach((w,i)=>{const x=document.createElement('span');x.textContent=w;x.style.setProperty('--i',n++);e.append(x,i<t.length-1?' ':'')})})});
const GRID=Array.from({length:16},(_,i)=>[(i%4/4-.375)*1.68,(Math.floor(i/4)/4-.375)]);
const FLOW=TIES.map((t,i)=>{let b=GRID[0],m=9;for(const n of GRID){const d=Math.hypot(n[0]-t[0]-.22,n[1]-t[1])+rnd()*.25;if(d<m){m=d;b=n}}return[t,b,i*.37]});
const mix=(a,b,t)=>a+(b-a)*t, clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
function lay(w,h,[a,b,c,d]){                           // a top left, b top right, c bottom right, d bottom left
 const dx1=b[0]-c[0],dx2=d[0]-c[0],dx3=a[0]-b[0]+c[0]-d[0],dy1=b[1]-c[1],dy2=d[1]-c[1],dy3=a[1]-b[1]+c[1]-d[1],det=dx1*dy2-dx2*dy1,g=(dx3*dy2-dx2*dy3)/det,k=(dx1*dy3-dx3*dy1)/det;
 return`matrix3d(${[(b[0]-a[0]+g*b[0])/w,(b[1]-a[1]+g*b[1])/w,0,g/w,(d[0]-a[0]+k*d[0])/h,(d[1]-a[1]+k*d[1])/h,0,k/h,0,0,1,0,a[0],a[1],0,1].map(n=>n.toFixed(9))})`;
}
const cubic=t=>t<.5?4*t*t*t:1-(2-2*t)**3/2, sine=t=>(1-Math.cos(Math.PI*t))/2;
let hair=1,vw=0,vh=0,wide=true,pace=1,p=0,last=0,polys=[],dirty=true;
const mouse=[0,0],eye=[0,0];

// Resting values for each stop: 0 whole stack, 1 to 5 one layer open from Operation down to Infrastructure, 6 the trail.
// v = [out of centre, left instead of right, trail lit, depth of each plane, how solid each plane is]
const even=[-.5,-.25,0,.25,.5];
const slots=(n,s)=>n===1?[.5*s]:Array.from({length:n},(_,i)=>s*(.5-.2*i/(n-1)));    // others sit .3 to .5 away from the open layer
function rest(k){
 if(k===0)return[0,0,0,...even,0,0,0,0,1,FACE_AT[0]];
 if(k===6)return[1,1,1,...even,0,0,0,0,0,FACE_AT[2]-TURN*6];
 const o=N-k,z=[...slots(o,-1),0,...slots(N-1-o,1).reverse()];
 return[1,k%2?0:1,0,...z,...z.map((_,i)=>+(i===o)),FACE_AT[k%2?1:2]-TURN*k];
}
let stop=0,v=rest(0),from=v,t0=-1e9;
function settle(now){
 const k=clamp(Math.floor(p/(SECTION*pace)+1e-6),0,6);
 if(k!==stop){from=v;stop=k;t0=now}
 const t=calm.matches?1:clamp((now-t0)/SWING,0,1),e=cubic(t),to=rest(stop);
 v=to.map((x,i)=>mix(from[i],x,e));return t<1;
}
const at=i=>i===0?0:i===1?1.17*pace:(SECTION*(i-1)+.7)*pace;
// One gesture, one step. The page only ever travels between the eight stops; nothing in between is a resting place.
const GLIDE=900, LOCK=1250;                     // ms: the travel itself, and how long before another gesture counts
const OPENING=2100, OPEN_LOCK=1500;             // the first move, full screen to stack, is one long glide that starts briskly and settles slowly
let step=0,glide=0,free=0,hold=false,below=false;                       // stop we are at or heading for; running animation; when the next gesture is accepted
const top_=i=>track.offsetTop+at(i)*vh;
// The rest of the home page follows the last stop and scrolls freely. below: the visitor is down there. hold: they have just scrolled back
// up into the stack, and it waits at its last stop until that scroll has run out, so a long flick cannot carry them past layers unseen.
const past_=()=>scrollY>top_(LAST)+2;
const goal=()=>hold?at(LAST):clamp(-track.getBoundingClientRect().top/vh,0,at(LAST));
function go(i){
 hold=below=false;
 const first=step+clamp(i,0,LAST)===1,time=first?OPENING:GLIDE;step=clamp(i,0,LAST);cancelAnimationFrame(glide);const a=scrollY,b=top_(step),s=performance.now();free=s+(calm.matches?400:first?OPEN_LOCK:LOCK);
 if(calm.matches){glide=0;scrollTo(0,b);return}
 const run=()=>{const t=clamp((performance.now()-s)/time,0,1);scrollTo(0,mix(a,b,first?1-(1-t)**2.6:sine(t)));glide=t<1?requestAnimationFrame(run):0};run();
}
const turn=d=>{const ok=performance.now()>=free;if(ok&&step+d>=0&&step+d<=LAST)go(step+d);return ok};

const here=()=>p<.4*pace?0:clamp(Math.floor(p/(SECTION*pace)+1e-6)+1,1,LAST);

function draw(){
 const q=p/pace, T1=cubic(clamp(q/SHRINK,0,1)), T2=v[0], T3=v[1], trail=v[2], z=v.slice(3,8), solid=v.slice(8,13);
 const phone=vw<768, deep=sine(clamp(q/OPEN,0,1)), yaw=(v[13]+TURN*q/SECTION)*(phone?mix(1,.62,T2*(1-trail)):1), ca=Math.cos(yaw), sa=Math.sin(yaw), ct=Math.cos(TILT*T2), st=Math.sin(TILT*T2);
 const over=1-T2, reveal=clamp((q-.26)/.26,0,1), late=clamp((T1-.75)/.25,0,1), hero=1-clamp((q-.16)/.4,0,1);
 // Camera: five plane heights away, always looking at the middle of the stack, shifted a little by the mouse
 const c=[eye[0],eye[1],DIST], cl=Math.hypot(...c), F=c.map(n=>-n/cl), rl=Math.hypot(F[2],F[0]), Rt=[-F[2]/rl,0,F[0]/rl], U=[Rt[1]*F[2]-Rt[2]*F[1],Rt[2]*F[0]-Rt[0]*F[2],Rt[0]*F[1]-Rt[1]*F[0]];
 // Three layouts, phone under 768, middle band to 1449, side by side from 1450
 const band=!wide, m=phone?1:band?.8:0, asp=vw/vh, tan=Math.tan(FOV/2);
 const zoom=band?Math.max(Math.min(vw,vh*.5-32)/vw,tan/Math.tan(29*Math.PI/180)):1;
 const w0=mix(1,.9,T2*(1-m)), size=mix(w0,w0/(vh/vw+.25),m)*(band?mix(1,1.2,T2):1);
 const side=mix(24,16,m), top=mix(88,72,m), fit=(vh-338)/vh;
 // On a phone the open layer is nearly as wide as the screen and turned less, so it and its labels can be read; its neighbours may run off
 // the sides. split is where the words begin (the same sum as --split in stack.css), unit the height of a plane in pixels.
 const split=phone?Math.max(vh*.45,Math.min(vh*.57,vh-300)):vh*.5, unit=Math.min(vw*mix(.42,mix(.52,.41,trail),T2),(split-64)/1.58);
 const pz=unit*DIST*2*tan/vh, px=mix(-.1,mix(-.13,-.1,trail),T2), py=1-2*(split-40+14)/2/vh;
 const rise=wide?.05*vh*T2:0;                                      // side by side, the open stack sits a little higher so the trail's label has room below it
 const cam=(x,y,zz)=>{                                             // plane point to screen
  zz*=deep;const s=phone?1:size;let X=(x*ca+zz*sa)*s,Z=(-x*sa+zz*ca)*s,Y=y*s;
  [Y,Z]=[Y*ct-Z*st,Y*st+Z*ct];
  const d=[X-c[0],Y-c[1],Z-c[2]],dot=n=>d[0]*n[0]+d[1]*n[1]+d[2]*n[2],w=dot(F);
  const zm=phone?pz:zoom;let cx=dot(Rt)/tan/asp*zm,cy=dot(U)/tan*zm;
  if(phone){cx+=px*w;cy+=py*w}else if(band)cy+=mix(1,1.95,T2)+.7;else cx+=T2*SHIFT[0]*(1-T3)+T3*SHIFT[1];
  // full-screen panel to stack
  const hx=x/W*2*(1-2*side/vw),hy=mix(-1+2*side/vh,1-2*top/vh,y+.5);let gx=mix(hx,cx,T1),gy=mix(hy,cy,T1),gw=mix(1,w,T1);
  let nx=gx/gw,ny=gy/gw;
  if(wide){const k=T1*(1-T2),bias=vw>vh+200?1.5:1,yy=(ny*bias-1)*fit+1-176/vh;nx=mix(nx,nx*bias*fit,k);ny=mix(ny,yy,k)}
  return[(nx+1)/2*vw,(1-ny)/2*vh-rise];
 };
 const P=cam, path=(pts,zz)=>{pts.forEach((n,i)=>{const o=P(n[0],n[1],zz);i?g.lineTo(o[0],o[1]):g.moveTo(o[0],o[1])})};
 // text lying on a plane; ax, ay is its reading direction
 const text=(t,x,y,zz,size,col,ax=1,ay=0,font=FONT)=>{const o=P(x,y,zz),u=P(x+ax*.1,y+ay*.1,zz),n=P(x+ay*.1,y-ax*.1,zz);g.save();g.letterSpacing="0px";g.transform((u[0]-o[0])/10,(u[1]-o[1])/10,(n[0]-o[0])/10,(n[1]-o[1])/10,o[0],o[1]);g.font=`400 ${size*100}px ${font}`;g.fillStyle=col;g.textBaseline='middle';g.fillText(t,0,0);g.restore()};
 const white=o=>`rgba(255,255,255,${clamp(o,0,1)})`;
 const mark=(x,y,zz,o)=>{const d=.012;g.beginPath();path([[x-d,y+d],[x+d,y+d],[x+d,y-d*1.3],[x-d,y+d]],zz);g.strokeStyle=white(o);g.lineWidth=hair;g.stroke()};
 const dpr=cv.width/vw;g.setTransform(dpr,0,0,dpr,0,0);g.clearRect(0,0,vw,vh);g.lineJoin='round';g.lineCap='round';
 const edgeR=[mix(16/(vw-2*side)*W,R,T1),mix(16/(vh-top-side),R,T1)],EDGE=edge(...edgeR);polys=[];
 const open=solid.indexOf(Math.max(...solid));
 // lines that run from the picture back to a grid on the rear plane, each with a bright stretch travelling along it
 const flows=()=>{const a=reveal*Math.max(T3*(1-trail),over*.45,trail*.25);if(a<.01)return;const zb=-.5;
  for(const[t,b,ph]of FLOW){const x0=t[0]+.03*Math.sin(clock*.7+ph*5),y0=t[1]+.03*Math.cos(clock*.6+ph*7),n=22,pts=[];
   for(let j=0;j<=n;j++){const u=j/n,e=sine(clamp((u-.15)/.7,0,1));pts.push(P(mix(x0,b[0],e)-.12*(1-u)*Math.sin(u*3.14),mix(y0,b[1],e)+.05*Math.sin(u*6.28+clock+ph),mix(trail?.5*trail:0,zb,u)))}
   g.lineWidth=hair;g.strokeStyle=white(.3*a);g.beginPath();pts.forEach((o,j)=>j?g.lineTo(...o):g.moveTo(...o));g.stroke();
   const h=((clock*.32+ph)%1.4)*n;g.lineWidth=hair;for(let j=0;j<n;j++){const k=1-Math.abs(j-h+3)/5;if(k>0){g.strokeStyle=white(k*a*.95);g.beginPath();g.moveTo(...pts[j]);g.lineTo(...pts[j+1]);g.stroke()}}}
  for(const b of GRID){const d=.022;g.beginPath();path([[b[0],b[1]+d],[b[0]+d,b[1]],[b[0],b[1]-d],[b[0]-d,b[1]],[b[0],b[1]+d]],zb);g.strokeStyle=white(.5*a);g.lineWidth=hair;g.stroke()}};
 const named=Math.max(over,trail), det=reveal*T2*(1-trail), fore=reveal*(1-trail), zf=.5+.3*over;          // the five named planes give way to the detection planes while a layer is open
 const dashes=(za,zb,a)=>{if(a<.01)return;g.setLineDash([2,5]);g.lineWidth=hair;g.strokeStyle=white(a);for(const t of TIES){const p=P(...t,za),q=P(...t,zb);g.beginPath();g.moveTo(...p);g.lineTo(...q);g.stroke()}g.setLineDash([])};
 const pane=(zz,a)=>{if(a<.01)return;g.beginPath();path(EDGE,zz);g.strokeStyle=white(a);g.lineWidth=hair;g.stroke()};
 flows();
 if(det>.01){ // behind the footage: outlines, connectors, and at each grid point how bright the footage is there right now, 000 to 255
  pane(-.5,det*mix(.25,1,T3));pane(-.4,det*.25*T3);pane(-.3,det*.25*T3);dashes(-.5,0,det*.75*T3);
  if(shown>=0&&CLIPS[shown].ready)for(const b of GRID)text(bright(...b),b[0]+.035,b[1],-.5,wide?.026:phone?10/unit:.04,white(det*mix(.25,1,T3)*(.72+.28*Math.sin(6.14*clock+b[0]*9+b[1]*5))),1,0,MONO);
 }
 for(let i=0;i<N;i++){
  const keep=Math.max(named,solid[i]);if(keep<.01&&reveal>=1){polys[i]=null;CLIPS[i].el.style.visibility='hidden';continue}
  const zi=z[i], face=solid[i], front=zi>.05, back=zi<-.05, tone=i===N-1?hero:0;
  // the open side of the stack is bright, the other side faint; it flips with the pose
  const far=i===0||i===N-1, lit=front?mix(far?.8:.34,.25,T3):back?mix(.25,far?.8:.34,T3):.34;
  const line=mix(mix(lit,.8,Math.max(over,trail)),.95,face)*(i<N-1?reveal:1)*keep;
  if(i&&reveal>.01){g.setLineDash([2,5]);g.lineWidth=hair;g.strokeStyle=white(.3*named*reveal*(front?mix(1,.35,T3):mix(.5,1,T3)));for(const t of TIES){const a=P(...t,z[i-1]),b=P(...t,zi);g.beginPath();g.moveTo(...a);g.lineTo(...b);g.stroke()}g.setLineDash([])}
  polys[i]=[[-W/2,H/2],[W/2,H/2],[W/2,-H/2],[-W/2,-H/2]].map(n=>P(n[0],n[1],zi));
  // the footage lies on this plane, under the drawing: clear most of what is drawn behind it, then shade it
  const film=CLIPS[i].el;
  if(face>.01){const w=1280,h=w/mix((vw-2*side)/(vh-top-side),W,T1),fs=film.style;fs.width=w+'px';fs.height=h+'px';fs.transform=lay(w,h,polys[i]);fs.borderRadius=`${edgeR[0]/W*w}px / ${edgeR[1]*h}px`;fs.opacity=face*mix(1,CLIPS[i].lift||.5,T2);fs.visibility='visible';
   g.globalCompositeOperation='destination-out';g.beginPath();path(EDGE,zi);g.fillStyle=`rgba(0,0,0,${face*mix(1,CLIPS[i].lift?.8:.6,T2)})`;g.fill();g.globalCompositeOperation='source-over';g.fillStyle=`rgba(${BACK},${face*mix(mix(.4,.6,tone),.2,T2)})`;g.fill();
  }else film.style.visibility='hidden';
  g.beginPath();path(EDGE,zi);g.strokeStyle=white(line*(i===N-1?1-tone:1));g.lineWidth=hair;g.stroke();
  g.beginPath();ART[i].forEach(l=>path(l,zi));g.lineWidth=hair;
  const art=mix(front?0:mix(.1,.2,T3),mix(.18,.14,over),Math.max(over,trail))*(1-face)*reveal*named*(i===2?.6:1);
  if(art>.01){g.strokeStyle=white(art);g.stroke()}
  if(i===N-1&&reveal>.01)for(const t of TIES)mark(...t,zi,.55*reveal*mix(1,.3,T3)*(1-face)*named);
  // names: on the face when open, down the right edge while the stack is square on, along the top at the end
  const fs=wide?.042:phone?12/unit:.058;                       // on a phone never under 12 pixels
  if(face>.4&&over>.01)text(LABEL[i],-W/2+.07,H/2-.075,zi,fs*1.1,white((face-.4)/.6*late*over));
  const spine=late*Math.max(clamp(1-T2*3,0,1),phone?trail:0)*(1-face);if(spine>.02)text(LABEL[i],W/2-.062,H/2-.07,zi,fs*(wide?.92:phone?1:.8),white(spine),0,-1);
  if(trail>.02&&!phone)text(LABEL[i],-W/2+.05,H/2-.045,zi,fs*.95,white(trail*(1-face)));
 }
  over4.forEach((o,i)=>{const f=CLIPS[i].el.style;f.zIndex=o?N-1-i:'';if(!o)return;const t=CLIPS[N-1].el.style;for(const k of['width','height','transform','borderRadius'])f[k]=t[k];f.opacity=o;f.visibility='visible'});
  for(let i=0;i<N;i++){ // three lines from each visible plane's edge into its block on the trail
   const zi=z[i],keep=Math.max(named,solid[i]);if(late<.01||keep<.01)continue;
   const hot=Math.max(solid[i]*T2,trail,over*.8), feed=mix(.22,.9,hot)*late*keep;
   const curve=k=>Array.from({length:19},(_,j)=>{const t=j/18;return[mix(W/2-.02,RX,t),mix(RY+k*.13,RY,sine(t))]});
   g.beginPath();[-1,0,1].forEach(k=>path(curve(k),zi));g.strokeStyle=white(feed);g.lineWidth=hair;g.stroke();[-1,0,1].forEach(k=>{mark(W/2-.02,RY+k*.13,zi,feed);const t=(clock*.3+i*.21+k*.17+1)%1,o=P(mix(W/2-.02,RX,t),mix(RY+k*.13,RY,sine(t)),zi);g.beginPath();g.arc(o[0],o[1],2,0,7);g.fillStyle=white(Math.sin(t*3.1416)*feed);g.fill()});
  }
  { // the live outline of the picture on the nearest plane, with two fainter echoes behind it
  const on=reveal*Math.max(...solid);if(on>.02&&shown>=0){
   [[0,0,mix(.9,.34,T3)],[5,.1,.26*(1-T3)],[10,.2,.2*(1-T3)]].forEach(([ago,dz,a],n)=>{const c=past[Math.min(ago,past.length-1)];if(!c||(n&&over>.5)||a<.02)return;g.beginPath();for(const l of c){const u=P(l[0],l[1],zf-dz),w=P(l[2],l[3],zf-dz);g.moveTo(u[0],u[1]);g.lineTo(w[0],w[1])}g.strokeStyle=white(a*on*mix(phone?.6:1,.8,over));g.lineWidth=hair;g.stroke()})}
 }
 if(fore>.01){ // in front of the footage: outlines, connectors and markers, then a frame around each thing that can be seen in it
  dashes(.5*over,zf,fore*mix(.75,.25,T3));pane(zf,fore*mix(.75,.19,T3));pane(.4,det*.25*(1-T3));pane(.3,det*.25*(1-T3));for(const t of TIES)mark(...t,zf,fore*mix(.75,.25,T3));
  const c=CLIPS[open],a=det*clamp(solid[open]*2-1,0,1),zo=z[open],fs=wide?.03:phone?Math.min(11.5/unit,.078):.044;
  if(a>.01)for(const k of c.see){const b=box(k,c.el.currentTime);if(!b)continue;const x=(b[0]-.5)*W,y=.5-b[1],w=b[2]*W,h=b[3],n=.045,tw=k[0].length*fs*.62+.03;
   g.beginPath();[[x,y,1,-1],[x+w,y,-1,-1],[x,y-h,1,1],[x+w,y-h,-1,1]].forEach(([X,Y,sx,sy])=>path([[X+sx*n,Y],[X,Y],[X,Y+sy*n]],zo));g.strokeStyle=white(a);g.lineWidth=hair*2;g.stroke();
   g.beginPath();path([[x+.012,y-.012],[x+.012+tw,y-.012],[x+.012+tw,y-.012-fs*1.7],[x+.012,y-.012-fs*1.7]],zo);g.fillStyle=`rgba(${BACK},${.78*a})`;g.fill();text(k[0],x+.027,y-.012-fs*.85,zo,fs,white(a),1,0,MONO)}
 }
 if(late>.01){ // the trail, drawn last because it runs nearest the viewer
  const zF=.62,zB=-.6,k=Math.max(trail,over*.8);g.strokeStyle=white(mix(.6,1,k)*late);g.lineWidth=hair*mix(1.25,2,k);g.beginPath();path([[RX,RY]],zB);const f=P(RX,RY,zF),e=P(RX,RY-mix(phone?.24:band?.4:.3,.13,T2),zF);if(phone)e[1]=Math.min(e[1],split-30);g.lineTo(...f);g.lineTo(...e);g.stroke();
  for(let j=0;j<3;j++){const u=(clock*.16+j/3)%1,c=P(RX,RY,mix(zB,zF,u));g.beginPath();g.arc(c[0],c[1],2.6,0,7);g.fillStyle=white(late*Math.sin(u*3.1416));g.fill()}
  const n=.027;for(let i=0;i<N;i++){const on=Math.max(solid[i]*T2,trail,over);g.beginPath();path([[RX-n,RY+n],[RX+n,RY+n],[RX+n,RY-n],[RX-n,RY-n],[RX-n,RY+n]],z[i]);g.globalAlpha=late;g.fillStyle=on>.5?GOLD:GOLD_DIM;g.fill();g.globalAlpha=1;g.strokeStyle=white(mix(.6,1,on)*late);g.lineWidth=hair;g.stroke()}
  const fs=14;g.font=`500 ${fs}px ${FONT}`;
  const w=g.measureText('AIC Audit Trail').width+fs*1.7,h=fs*2.3,x=clamp(e[0]-w/2,12,vw-w-12);
  // never off the bottom of the window, wherever the mouse has moved the picture; never over the words when they are underneath
  const floor=wide?vh-28:phone?split-20:vh*.5+48*over-8,y=Math.min(e[1],floor-h);
  g.globalAlpha=late;g.beginPath();g.roundRect(x,y,w,h,fs*.4);g.fillStyle=GOLD;g.fill();g.fillStyle=`rgb(${NAVY})`;g.textBaseline='middle';g.fillText('AIC Audit Trail',x+fs*.85,y+h/2+1);g.globalAlpha=1;
 }
 const day=1-cubic(clamp(q/OPEN,0,1));stage.style.background=`rgb(${BACK.split(',').map(n=>Math.round(mix(+n,255,day)))})`;
 nav.style.opacity=clamp((q-.4)*5,0,1);nav.style.visibility=q>.4?'visible':'hidden';cue.style.opacity=+(q<=.165);
 const show=q<=.165?0:q<.55?-1:here();secs.forEach((el,i)=>el.classList.toggle('on',i===show));
 const cur=here();[...nav.children].forEach((x,i)=>i===cur?x.setAttribute('aria-current','step'):x.removeAttribute('aria-current'));
}
let sized=false,loop=0,away=false;
function size(){vw=stage.clientWidth;vh=stage.clientHeight;wide=vw>=1450;pace=vw<768?2.15/4.7:1;track.style.setProperty('--run',at(LAST)+1);const d=Math.min(devicePixelRatio||1,2);hair=1/d;cv.width=vw*d;cv.height=vh*d;dirty=true;if(sized&&!glide&&!below)scrollTo(0,top_(step));sized=true}
function tick(t){
 const dt=Math.min(50,t-last);last=t;
 // covered by the page below: stop drawing and pause the footage
 if(scrollY>top_(LAST)+vh){if(!away){away=true;CLIPS.forEach(c=>c.el.pause())}loop=requestAnimationFrame(tick);return}
 away=false;
 const to=goal(),was=p;
 p=calm.matches?to:Math.abs(to-p)<.0004?to:p+(to-p)*(1-Math.pow(.86,dt/16.67));
 // the mouse only takes hold once the panel has shrunk into the stack
 const grip=calm.matches?0:clamp((cubic(clamp(p/pace/SHRINK,0,1))-.2)/.8,0,1),k=1-Math.pow(1-FOLLOW,dt/16.67);
 for(const i of[0,1]){const m=mouse[i]*GAZE[i]*grip;eye[i]=Math.abs(m-eye[i])<.0002?m:eye[i]+(m-eye[i])*k}
 const moving=settle(t);if(!calm.matches)clock+=dt/1000;
 // the picture keeps playing whether or not anyone scrolls; it stands still for people who ask for less motion
 if(!calm.matches||dirty||moving||p!==was){film(v.slice(8,13).reduce((m,n,i,a)=>n>a[m]?i:m,4));opening(dt);draw();dirty=false}
 loop=requestAnimationFrame(tick);
}
addEventListener('pointermove',e=>{mouse[0]=clamp(e.clientX/vw*2-1,-1,1);mouse[1]=clamp(e.clientY/vh*2-1,-1,1)},{signal});
names.forEach((n,i)=>{const x=document.createElement('button');x.type='button';x.setAttribute('aria-label',n);x.title=n;x.onclick=()=>go(i);nav.append(x)});
track.querySelectorAll('.go').forEach((x,i)=>x.onclick=()=>go((i+3)%(LAST+1)));
const hit=e=>{const r=cv.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;for(let i=N-1;i>=0;i--){const q=polys[i];if(q&&q.every((v,k)=>{const w=q[(k+1)%4];return(w[0]-v[0])*(y-v[1])-(w[1]-v[1])*(x-v[0])>=0}))return i}return-1};
cv.addEventListener('click',e=>{const i=hit(e);if(i>=0)go(here()===0?1:N+1-i)});
cv.addEventListener('pointermove',e=>cv.style.cursor=hit(e)>=0?'pointer':'');
// Wheel and trackpad: a flick keeps sending events long after the fingers lift. All of them belong to one gesture until there is a
// pause, a change of direction, or a clear and lasting rise in speed, which only a new push can cause.
// At the last stop a new push down is left to the browser, which scrolls on into the page below.
let wheel=[],spent=0,wheeled=0;
const inMenu=e=>e.target.closest?.('[data-site-nav],[role=dialog]');
const leaving=d=>d>0&&step===LAST&&!glide&&!hold&&performance.now()>=free;
addEventListener('wheel',e=>{
 if(e.ctrlKey||Math.abs(e.deltaX)>Math.abs(e.deltaY)||inMenu(e))return;
 wheeled=performance.now();
 if(below&&!hold)return;
 const stay=()=>{if(e.cancelable)e.preventDefault()};
 if(!e.deltaY)return stay();
 const now=e.timeStamp,d=Math.sign(e.deltaY),v=Math.abs(e.deltaY)*(e.deltaMode===1?16:e.deltaMode===2?400:1),prev=wheel.at(-1);
 if(!prev||now-prev.t>160||prev.d!==d){wheel=[];spent=0}
 wheel.push({t:now,d,v});if(wheel.length>12)wheel.shift();
 if(hold){spent=1;return stay()}
 if(spent&&wheel.length>=8){const n=wheel.map(w=>w.v),low=Math.max(...n.slice(-7,-3)),[x,y,z]=n.slice(-3);if(Math.min(x,y,z)>low*1.5+4&&z>=x)spent=0}
 if(!spent&&leaving(d))return;
 stay();
 if(!spent&&wheel.reduce((m,w)=>m+w.v,0)>=4&&turn(d))spent=1
},{passive:false,signal});
// Touch: one swipe, one step, however long or fast it is
let touch=null,native=false;
addEventListener('touchstart',e=>{if(hold)release();native=!!inMenu(e)||below;touch=e.touches.length===1?[e.touches[0].clientX,e.touches[0].clientY]:null},{passive:true,signal});
addEventListener('touchmove',e=>{if(native)return;if(e.touches.length>1){touch=null;return}
 const x=touch?touch[0]-e.touches[0].clientX:0,y=touch?touch[1]-e.touches[0].clientY:0;
 if(touch&&leaving(y)&&Math.abs(y)>Math.abs(x)){native=true;return}
 if(e.cancelable)e.preventDefault();
 if(touch&&Math.abs(y)>28&&Math.abs(y)>Math.abs(x)){touch=null;turn(Math.sign(y))}},{passive:false,signal});
addEventListener('keydown',e=>{
 if(e.metaKey||e.ctrlKey||e.altKey||inMenu(e)||e.key===' '&&e.target.closest?.('button'))return;
 const d={ArrowRight:1,ArrowDown:1,PageDown:1,' ':e.shiftKey?-1:1,ArrowLeft:-1,ArrowUp:-1,PageUp:-1}[e.key];
 if(e.key==='Home'){e.preventDefault();go(0)}
 else if(d&&!below&&!leaving(d)){e.preventDefault();if(!e.repeat)turn(d)}},{signal});
// Dragging the scroll bar, or the browser restoring a position: settle on the nearest stop
let idle=0;
function release(){hold=false;setTimeout(()=>delete track.dataset.hold,100);step=LAST;scrollTo(0,top_(LAST))}
function rest_(){
 if(glide)return;
 if(hold){
  if(performance.now()-wheeled<160){idle=setTimeout(rest_,120);return}
  if(top_(LAST)-scrollY<3*vh){release();return}
  hold=false;delete track.dataset.hold;           // much further than a flick goes: the scroll bar was dragged up
 }
 let n=0;for(let i=1;i<=LAST;i++)if(Math.abs(top_(i)-scrollY)<Math.abs(top_(n)-scrollY))n=i;if(Math.abs(top_(n)-scrollY)>2)go(n);else step=n
}
addEventListener('scroll',()=>{
 if(glide)return;clearTimeout(idle);
 if(past_()){below=true;hold=false;delete track.dataset.hold;step=LAST;return}
 if(below){below=false;hold=true;track.dataset.hold=''}                     // data-hold tells the menu to ignore the settling
 idle=setTimeout(rest_,180)},{passive:true,signal});
const ro=new ResizeObserver(size);ro.observe(stage);
document.fonts?.ready.then(()=>dirty=true);
size();if(past_()){below=true;step=LAST}p=goal();stop=clamp(Math.floor(p/(SECTION*pace)+1e-6),0,6);v=rest(stop);from=v;loop=requestAnimationFrame(tick);
return()=>{
 ending.abort();cancelAnimationFrame(loop);cancelAnimationFrame(glide);clearTimeout(idle);ro.disconnect();tracer?.remove();
 for(const c of CLIPS){c.el.pause();c.el.removeAttribute('src');c.el.load();c.el.remove()}
 nav.replaceChildren();track.style.removeProperty('--run');
};
}
