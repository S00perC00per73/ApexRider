let SSB=2;
let LEAN_YAW=0.55;
// ---------- motorbikes: a race-replica sport bike with its rider, built from the same flat-shaded parts ----------
// Bike space: x right, y up, z forward (metres). Rear contact patch at z=-0.7, front at z=+0.72.
const BIKE_RZ=-0.7, BIKE_FZ=0.72;
function noWheelTag(m,n0){ m.faces.slice(n0).forEach(f=>{ delete f.wheel; }); }
function bikeModel(o={}){
  if(o.type==='scrambler') return scramblerModel(o); if(o.type==='chopper') return chopperModel(o);
  const m=new C3.Model(); m.roundTyres=1;
  const P=o.paint||'#e8e8f0', P2=o.paint2||'#d82828', P3=o.paint3||'#1a3a9a', SUIT=o.suit||'#f4f4f4', SUIT2=o.suit2||'#d82828', HEL=o.helmet||'#f4f4f4', HEL2=o.helmet2||'#d82828';
  const BK='#141416', DG='#2a2a2e', MET='#b8bcc4';
  // wheels (rotating with the phase set by C3.Model.setWheelPhase)
  let n0=m.faces.length; m.wheel(0.0001,BIKE_RZ,0.31,0.19,'#151515','#c8ccd4'); noWheelTag(m,n0);
  n0=m.faces.length; m.wheel(0.0001,BIKE_FZ,0.3,0.12,'#151515','#c8ccd4'); noWheelTag(m,n0);
  // rear hugger / mudguard over the back tyre
  m.rbox(-0.11,0.11,0.6,0.64,-0.95,-0.45,BK,0.015);
  // swingarm and chain
  for(const s of [-1,1]) m.strut([s*0.13,0.31,BIKE_RZ],[s*0.13,0.42,-0.12],0.06,'#3a3a40');
  m.box(-0.2,-0.16,0.3,0.34,-0.75,-0.15,'#55555c');
  // forks and front mudguard
  for(const s of [-1,1]) m.strut([s*0.09,0.3,BIKE_FZ],[s*0.11,0.95,0.42],0.055,'#d8b040');
  m.rbox(-0.08,0.08,0.6,0.64,0.5,0.95,P,0.015);
  // engine, exhaust (the big can sits on the right) and its heat shield
  m.rbox(-0.22,0.22,0.26,0.62,-0.22,0.36,'#2c2c32',0.05,{top:'#3a3a42'});
  m.box(-0.24,-0.22,0.34,0.5,-0.05,0.2,'#8a8a92'); m.box(0.22,0.24,0.34,0.5,-0.05,0.2,'#8a8a92');
  m.strut([0.16,0.28,0.25],[0.2,0.42,-0.35],0.07,'#6a6a72');
  m.strut([0.23,0.49,-0.38],[0.23,0.51,-0.96],0.19,'#8a8e98',{w2:0.17,gloss:1}); m.strut([0.23,0.51,-0.96],[0.23,0.515,-1.0],0.15,'#1a1a1e'); m.strut([0.23,0.515,-0.995],[0.23,0.515,-1.005],0.07,'#0a0a0c');
  // lower fairing (belly pan) and the main fairing sides, in the team colours
  m.loft([{z:-0.18,yb:0.36,yt:0.7,wb:0.2,wt:0.24},{z:0.25,yb:0.34,yt:0.86,wb:0.26,wt:0.28},{z:0.62,yb:0.48,yt:0.98,wb:0.24,wt:0.2},{z:0.86,yb:0.62,yt:0.96,wb:0.12,wt:0.1}],
    {side:(a,b)=>(a.z>0.2&&a.z<0.6)?P2:P, top:P3, rear:DG, front:P, gloss:1, rad:0.06, crown:0.02});
  // race number roundel on each side panel
  for(const s of [-1,1]) m.face(Array.from({length:14},(_,k)=>[s*0.292,0.655+0.1*Math.sin(k/14*Math.PI*2),0.3+0.11*Math.cos(k/14*Math.PI*2)]),'#f8f8f8',[0,0.6,0.3],{bias:-0.01});
  // screen (smoked bubble) on top of the fairing
  m.face([[-0.19,0.97,0.6],[0.19,0.97,0.6],[0.12,1.2,0.36],[-0.12,1.2,0.36]],'#7a8aa0',[0,0.6,1.5],{alpha:0.55,bias:0.03});
  // clip-ons, levers and mirrors
  m.box(-0.34,0.34,0.9,0.94,0.38,0.43,BK); for(const s of [-1,1]){ m.box(s*0.3-0.035,s*0.3+0.035,0.88,0.96,0.36,0.46,'#202024'); m.strut([s*0.21,0.98,0.58],[s*0.33,1.04,0.52],0.025,BK); m.rbox(s*0.33-0.06,s*0.33+0.06,1.01,1.09,0.49,0.54,P,0.01,{back:'#c8d4e4'}); }
  // tank and seat
  m.rbox(-0.2,0.2,0.72,0.99,-0.12,0.44,P,0.11,{top:P,gloss:1});
  m.box(-0.06,0.06,0.981,0.985,-0.1,0.42,P2);
  m.rbox(-0.15,0.15,0.78,0.86,-0.55,-0.1,'#1a1a1c',0.03);
  // tail unit: a tapered hump with the rear light set into its back face, number plate hanger below
  m.loft([{z:-1.02,yb:0.72,yt:0.92,wb:0.1,wt:0.09},{z:-0.8,yb:0.7,yt:0.96,wb:0.15,wt:0.13},{z:-0.48,yb:0.7,yt:0.94,wb:0.18,wt:0.16}],
    {side:(a,b)=>P, top:P, rear:DG, gloss:1, rad:0.05, crown:0.02});
  m.box(-0.07,0.07,0.78,0.86,-1.035,-1.0,'#c81818',{back:'#e83030'});
  m.ball(0,0.82,-1.04,0.05,'#ff0000',{hidden:1,tag:'bl'});
  m.box(-0.01,0.01,0.62,0.72,-1.0,-0.97,BK);
  m.face([[-0.12,0.64,-1.04],[0.12,0.64,-1.04],[0.12,0.54,-1.04],[-0.12,0.54,-1.04]],'#f2cc14',[0,0.6,0],{text:{s:o.plate||'APX 1',col:'#111'}});
  // indicators
  for(const s of [-1,1]) m.box(s*0.13-0.02,s*0.13+0.02,0.66,0.7,-0.98,-0.94,'#e08010');
  if(o.noRider) return m;
  // ---- the rider, tucked in behind the screen ----
  const SK='#2a2a30', rf0=m.faces.length, rb0=m.balls.length;
  // legs: thighs along the tank, knees out, boots on the pegs
  for(const s of [-1,1]){ const hip=[s*0.15,0.92,-0.36], knee=[s*0.27,0.82,0.12], foot=[s*0.21,0.5,-0.3];
    m.strut(hip,knee,0.17,SUIT,{w2:0.13}); m.strut(knee,foot,0.13,SUIT2,{w2:0.1}); m.rbox(s*0.21-0.06,s*0.21+0.06,0.4,0.56,-0.44,-0.22,BK,0.03);
    m.ball(knee[0]+s*0.04,knee[1]-0.02,knee[2],0.065,'#3a3a40'); } // knee sliders
  // seat of the leathers, back and shoulders
  m.loft([{z:-0.52,yb:0.84,yt:1.06,wb:0.17,wt:0.16},{z:-0.22,yb:0.9,yt:1.2,wb:0.2,wt:0.19},{z:0.12,yb:1.02,yt:1.3,wb:0.21,wt:0.2},{z:0.26,yb:1.1,yt:1.27,wb:0.18,wt:0.16}],
    {side:(a,b)=>a.z<-0.3?SUIT2:SUIT, top:SUIT, rear:SUIT2, front:SUIT, gloss:1, rad:0.07, crown:0.05});
  m.rbox(-0.1,0.1,1.24,1.32,-0.15,0.15,SUIT2,0.03); // aero hump
  // arms to the clip-ons
  const ARM={a0:m.faces.length,zs:0.18,zh:0.42};
  for(const s of [-1,1]){ const sh=[s*0.2,1.24,0.18], el=[s*0.28,1.06,0.32], hand=[s*0.3,0.97,0.42]; m.strut(sh,el,0.12,SUIT,{w2:0.1}); m.strut(el,hand,0.1,SUIT2,{w2:0.085}); m.rbox(hand[0]-0.05,hand[0]+0.05,0.93,1.02,0.38,0.47,BK,0.02);
    m.ball(sh[0],sh[1],sh[2],0.064,SUIT,{arm:1,matte:1}); m.ball(el[0],el[1],el[2],0.052,SUIT2,{arm:1,matte:1}); m.ball(hand[0],hand[1]+0.01,hand[2],0.05,BK,{arm:1,matte:1}); }
  ARM.a1=m.faces.length;
  // helmet (a shaded sphere) with a stripe and dark visor showing at the sides
  m.ball(0,1.36,0.3,0.155,HEL,{tag:'helmet'});
  m.ball(0,1.37,0.295,0.157,HEL2,{sy:0.28,bias:-0.002});
  m.ball(0,1.33,0.36,0.135,'#1a1a28',{bias:0.05});
  return riderFinish(m,o,rf0,rb0,0.9,-0.4,ARM);
}
// move a model in place: f(p) maps a point to its new position
function xformModel(m,f){ m.faces.forEach(fc=>{ fc.pts=fc.pts.map(f); fc.ref=f(fc.ref); if(fc.wheel){ const q=f(fc.wheel); fc.wheel=[q[0],q[1],q[2],fc.wheel[3]]; } }); m.balls.forEach(b=>{ b.c=f(b.c); }); return m; }
// lean (roll about the contact line) and wheelie (pitch about the rear contact patch)
function poseBike(m,lean,pitch){
  if(pitch){ const c=Math.cos(pitch), s=Math.sin(pitch); xformModel(m,p=>{ const dz=p[2]-BIKE_RZ; return [p[0], p[1]*c+dz*s, BIKE_RZ+dz*c-p[1]*s]; }); }
  if(lean){ const c=Math.cos(lean), s=Math.sin(lean); xformModel(m,p=>[p[0]*c+p[1]*s, -p[0]*s+p[1]*c, p[2]]); }
  return m; }
const BIKEF=520; // focal length for the player's bike sprites
const BIKE_LEANS=[-0.78,-0.52,-0.26,0,0.26,0.52,0.78];
const BIKE_WHEELIE=[0.2,0.4,0.6,0.8];
const PLAYER_BIKE={paint:'#f4f4f8',paint2:'#e02424',paint3:'#1c3ca8',suit:'#f4f4f8',suit2:'#e02424',helmet:'#f4f4f8',helmet2:'#e02424',plate:'APX 1'};
function renderBike(o,lean,pitch,yaw,f,extra){ return C3.render(poseBike(bikeModel(o),lean,pitch),yaw,Object.assign({f,sw:0.34,sl:0.62,shadow:0.45,ss:SSB,ao:1,outline:'rgba(14,10,24,0.8)'},extra||{})); }
// player frames: BIKEW[phase][lean], wheelies BIKEWH[pitch][lean -1,0,1]
const BIKESET=(B=PLAYER_BIKE)=>[0,1/3,2/3].map(p=>{ C3.Model.setWheelPhase(p,1.7,40); const r=BIKE_LEANS.map(l=>renderBike(B,l,0,l*LEAN_YAW,BIKEF,{hi:1})); C3.Model.setWheelPhase(0); return r; });
// wheelie frames: 5 steering positions, straight ahead in the middle; the bike leans and turns only as you steer
const BIKESKIDSET=(B=PLAYER_BIKE)=>[-1,1].map(s=>[0.2,0.38].map(k=>renderBike(B,-s*k*0.3,0,s*k,BIKEF,{hi:1})));
const BIKEWHSET=(B=PLAYER_BIKE)=>BIKE_WHEELIE.map(p=>[-0.3,-0.15,0,0.15,0.3].map(l=>renderBike(Object.assign({upright:p},B),l,p,l*0.9,BIKEF,{hi:1})));
// rival riders: same bike in other team colours
const RIVALS=[
  {paint:'#1a1a1e',paint2:'#f0c010',paint3:'#f0c010',suit:'#1a1a1e',suit2:'#f0c010',helmet:'#f0c010',helmet2:'#1a1a1e',plate:'RVL 7'},
  {paint:'#2a8a3a',paint2:'#f4f4f4',paint3:'#1a5a24',suit:'#2a8a3a',suit2:'#f4f4f4',helmet:'#f4f4f4',helmet2:'#2a8a3a',plate:'GRN 3'},
  {paint:'#1a4ad8',paint2:'#f4f4f4',paint3:'#0a2a80',suit:'#1a4ad8',suit2:'#f4f4f4',helmet:'#1a4ad8',helmet2:'#f4f4f4',plate:'BLU 9'},
  {paint:'#ff7a10',paint2:'#1a1a1e',paint3:'#ff7a10',suit:'#ff7a10',suit2:'#1a1a1e',helmet:'#1a1a1e',helmet2:'#ff7a10',plate:'ORG 4'},
  {paint:'#8a2ad0',paint2:'#30d0e0',paint3:'#4a1080',suit:'#8a2ad0',suit2:'#30d0e0',helmet:'#30d0e0',helmet2:'#8a2ad0',plate:'PRP 2'},
  {paint:'#f4f4f4',paint2:'#2a6ae8',paint3:'#e02424',suit:'#2a6ae8',suit2:'#f4f4f4',helmet:'#e02424',helmet2:'#f4f4f4',plate:'TRI 5'},
  {paint:'#d01848',paint2:'#f4f4f4',paint3:'#80102c',suit:'#1a1a1e',suit2:'#d01848',helmet:'#d01848',helmet2:'#f4f4f4',plate:'RED 8'},
  {paint:'#10a8a0',paint2:'#ffd040',paint3:'#0a5a56',suit:'#10a8a0',suit2:'#ffd040',helmet:'#ffd040',helmet2:'#10a8a0',plate:'TEA 6'}];
// ---------- the other two player bikes: a Scrambler and a Chopper ----------
function riderFinish(m,o,rf0,rb0,PY,PZ,ARM){
  if(o.upright){ const a=-o.upright*0.95, c=Math.cos(a), s=Math.sin(a);
    const f=p=>{ if(p[1]<PY-0.04) return p; const dy=p[1]-PY, dz=p[2]-PZ; return [p[0], PY+dy*c+dz*s, PZ+dz*c-dy*s]; };
    // arms: shoulders go back with the body, hands stay on the bars, the arm stretches in between
    const fa=p=>{ const w=Math.max(0,Math.min(1,(ARM.zh-p[2])/(ARM.zh-ARM.zs))), q=f(p); return [p[0]+(q[0]-p[0])*w, p[1]+(q[1]-p[1])*w, p[2]+(q[2]-p[2])*w]; };
    m.faces.slice(rf0).forEach((fc,k)=>{ const g=ARM&&rf0+k>=ARM.a0&&rf0+k<ARM.a1?fa:f; fc.pts=fc.pts.map(g); fc.ref=g(fc.ref); }); m.balls.slice(rb0).forEach(b=>{ b.c=(b.arm&&ARM?fa:f)(b.c); }); }
  if(o.riderOnly){ m.faces=m.faces.slice(rf0); m.balls=m.balls.slice(rb0); xformModel(m,p=>[p[0],p[1]-0.4,p[2]]); }
  return m; }
function scramblerModel(o){
  const m=new C3.Model(); m.roundTyres=1; const P=o.paint, P2=o.paint2, BK='#161618', CH='#c8ccd4';
  let n0=m.faces.length; m.wheel(0.0001,-0.7,0.33,0.17,'#1a1a1a','#a8acb4'); noWheelTag(m,n0);
  n0=m.faces.length; m.wheel(0.0001,0.8,0.36,0.1,'#1a1a1a','#a8acb4'); noWheelTag(m,n0);
  for(const s of [-1,1]){ m.strut([s*0.12,0.33,-0.7],[s*0.12,0.42,-0.1],0.05,'#3a3a40'); m.strut([s*0.13,0.36,-0.62],[s*0.13,0.86,-0.48],0.06,o.shockCol||'#f0c020'); } // swingarm, yellow shocks
  for(const s of [-1,1]){ m.strut([s*0.085,0.36,0.8],[s*0.1,1.08,0.5],0.06,o.forkCol||CH); m.strut([s*0.09,0.45,0.75],[s*0.095,0.7,0.66],0.08,BK); } // forks with gaiters
  m.rbox(-0.08,0.08,0.82,0.86,0.55,1.08,P,0.015); // high front mudguard
  if(o.roundLamp){ m.rbox(-0.1,0.1,0.92,1.1,0.56,0.66,'#1a1a1a',0.06,{front:'#fff8d0'}); } else m.rbox(-0.15,0.15,0.88,1.12,0.56,0.63,'#f4f4f4',0.04,{front:'#fff8d0'}); // number board / headlamp
  m.rbox(-0.18,0.18,0.28,0.6,-0.2,0.3,'#3a3a40',0.04,{top:'#4a4a52'}); for(let y=0.36;y<0.58;y+=0.06) m.box(-0.21,0.21,y,y+0.02,0.0,0.24,'#6a6a72');
  m.strut([0.15,0.42,0.25],[0.2,0.8,-0.25],0.06,'#8a8a92'); m.strut([0.2,0.84,-0.25],[0.2,0.85,-0.9],0.15,o.pipeCol||CH,{gloss:1,w2:0.14}); m.strut([0.2,0.85,-0.895],[0.2,0.85,-0.91],0.07,'#2a2a2e'); m.box(0.12,0.135,0.78,0.9,-0.8,-0.4,'#2a2a2e'); // high pipe, heat shield
  m.rbox(-0.16,0.16,0.76,0.98,-0.05,0.42,P,0.1,{gloss:1}); if(o.emblem){ for(const sd of [-1,1]) m.face([[sd*0.166,0.82,0.1],[sd*0.166,0.82,0.3],[sd*0.166,0.92,0.2]],o.emblem,[0,0.87,0.2],{bias:-0.01}); } else m.box(-0.165,0.165,0.84,0.9,0.0,0.4,P2); // slim tank with a stripe or emblem
  m.rbox(-0.13,0.13,0.88,0.96,-0.78,0.02,'#4a2e1a',0.03,{top:'#5a3a22'}); // long flat seat
  m.rbox(-0.09,0.09,0.84,0.88,-1.1,-0.72,P,0.015); m.box(-0.05,0.05,0.86,0.92,-1.12,-1.08,'#c81818',{back:'#e83030'}); m.ball(0,0.89,-1.13,0.045,'#ff0000',{hidden:1,tag:'bl'});
  m.face([[-0.11,0.8,-1.1],[0.11,0.8,-1.1],[0.11,0.71,-1.1],[-0.11,0.71,-1.1]],'#f2cc14',[0,0.75,0],{text:{s:o.plate,col:'#111'}});
  m.box(-0.44,0.44,1.12,1.16,0.42,0.47,BK); for(const s of [-1,1]) m.box(s*0.4-0.04,s*0.4+0.04,1.1,1.18,0.4,0.49,'#3a2a1a'); // wide bars
  if(o.noRider) return m;
  const rf0=m.faces.length, rb0=m.balls.length, J=o.suit, JE=o.suit2;
  for(const s of [-1,1]){ const hip=[s*0.15,0.98,-0.42], knee=[s*0.25,0.92,0.05], foot=[s*0.2,0.46,-0.12];
    m.strut(hip,knee,0.17,JE,{w2:0.135}); m.strut(knee,foot,0.135,JE,{w2:0.11}); m.ball(knee[0],knee[1],knee[2],0.068,JE,{matte:1}); m.rbox(s*0.2-0.06,s*0.2+0.06,0.38,0.56,-0.24,0.0,'#3a2414',0.03); }
  m.strut([0,0.96,-0.4],[0,1.38,-0.37],0.3,J,{sq:1.45,w2:0.37}); m.strut([0,0.95,-0.405],[0,1.0,-0.4],0.31,'#3a2414',{sq:1.32}); // rounded jacket and belt
  const ARM={a0:m.faces.length,zs:-0.34,zh:0.42};
  for(const s of [-1,1]){ const sh=[s*0.22,1.36,-0.34], el=[s*0.34,1.2,0.04], hd=[s*0.4,1.14,0.42]; m.strut(sh,el,0.125,J,{w2:0.105}); m.strut(el,hd,0.105,J,{w2:0.085}); m.rbox(hd[0]-0.05,hd[0]+0.05,1.1,1.19,0.38,0.47,'#3a2414',0.02);
    m.ball(sh[0],sh[1],sh[2],0.066,J,{arm:1,matte:1}); m.ball(el[0],el[1],el[2],0.054,J,{arm:1,matte:1}); m.ball(hd[0],hd[1]+0.01,hd[2],0.052,'#3a2414',{arm:1,matte:1}); }
  ARM.a1=m.faces.length;
  if(o.bare){ // no helmet: short brown hair, ears, a blue shirt collar under the jacket
    m.box(-0.07,0.07,1.4,1.48,-0.36,-0.26,o.skin); m.box(-0.12,0.12,1.4,1.45,-0.42,-0.24,o.shirt);
    m.ball(0,1.56,-0.32,0.12,o.skin,{tag:'helmet'}); m.ball(0,1.58,-0.345,0.122,o.hair,{sy:0.92,bias:-0.004});
    for(const sd of [-1,1]) m.ball(sd*0.118,1.55,-0.31,0.03,o.skin,{bias:-0.006}); }
  else { m.ball(0,1.58,-0.34,0.155,o.helmet,{tag:'helmet'}); m.ball(0,1.59,-0.345,0.157,o.helmet2,{sy:0.22,bias:-0.002}); m.box(-0.12,0.12,1.66,1.69,-0.2,-0.02,o.helmet2); // stripe, peak
  m.box(-0.16,0.16,1.55,1.59,-0.5,-0.44,'#1a1a1a',{bias:-0.05}); } // goggle strap
  return riderFinish(m,o,rf0,rb0,0.95,-0.42,ARM); }
function chopperModel(o){
  const m=new C3.Model(); m.roundTyres=1; const P=o.paint, P2=o.paint2, BK='#141416', CH='#d8dce4';
  let n0=m.faces.length; m.wheel(0.0001,-0.85,0.33,0.26,'#151515',CH); noWheelTag(m,n0);
  n0=m.faces.length; m.wheel(0.0001,1.3,0.31,0.09,'#151515',CH); noWheelTag(m,n0);
  for(const s of [-1,1]){ m.strut([s*0.14,0.33,-0.85],[s*0.12,0.38,-0.15],0.05,CH); m.strut([s*0.085,0.31,1.3],[s*0.1,1.22,0.55],0.05,CH); } // rear frame, long raked forks
  m.rbox(-0.2,0.2,0.26,0.48,-0.12,0.42,'#b8bcc4',0.05); // crankcase
  m.strut([0,0.42,0.05],[0,0.86,-0.18],0.24,'#5a5a62'); m.strut([0,0.42,0.25],[0,0.86,0.5],0.24,'#5a5a62'); // V-twin cylinders
  for(const [z0,z1] of [[0.05,-0.18],[0.25,0.5]]) for(let k=0.15;k<0.9;k+=0.15) m.strut([0,0.42+0.44*k,z0+(z1-z0)*k],[0,0.43+0.44*k,z0+(z1-z0)*k],0.29,'#8a8a92');
  m.rbox(-0.16,0.16,0.86,1.06,0.32,0.82,P,0.08); m.box(-0.165,0.165,0.92,0.98,0.36,0.78,P2); // teardrop tank with a pinstripe
  m.rbox(-0.18,0.18,0.6,0.7,-0.6,0.05,BK,0.04,{top:'#2a2a2c'}); // low seat
  m.rbox(-0.17,0.17,0.62,0.69,-1.25,-0.6,P,0.03); // rear fender
  for(const s of [-1,1]){ m.rbox(s*0.18+(s<0?-0.16:0),s*0.18+(s>0?0.16:0),0.42,0.7,-1.0,-0.5,'#4a2a14',0.05,{top:'#5a3418'}); m.box(s*0.25-0.01,s*0.25+0.01,0.45,0.68,-1.01,-0.99,'#c8a860'); } // leather saddlebags
  for(const s of [-1,1]) m.strut([s*0.12,0.68,-0.78],[s*0.12,1.3,-0.82],0.035,CH); m.rbox(-0.13,0.13,1.12,1.32,-0.86,-0.8,BK,0.04); // sissy bar and pad
  for(const s of [-1,1]){ m.strut([s*0.22,0.42,0.15],[s*0.26,0.38,-1.2],0.075,CH); m.rbox(s*0.26-0.045,s*0.26+0.045,0.33,0.43,-1.28,-1.18,'#2a2a2e',0.02); } // twin straight pipes
  m.box(-0.06,0.06,0.62,0.7,-1.28,-1.24,'#c81818',{back:'#e83030'}); m.ball(0,0.66,-1.29,0.05,'#ff0000',{hidden:1,tag:'bl'});
  m.face([[-0.11,0.58,-1.27],[0.11,0.58,-1.27],[0.11,0.49,-1.27],[-0.11,0.49,-1.27]],'#f2cc14',[0,0.55,0],{text:{s:o.plate,col:'#111'}});
  for(const s of [-1,1]){ m.strut([s*0.1,1.22,0.55],[s*0.2,1.62,0.42],0.035,CH); m.strut([s*0.2,1.62,0.42],[s*0.38,1.6,0.32],0.035,CH); m.rbox(s*0.38-0.05,s*0.38+0.05,1.56,1.64,0.26,0.36,BK,0.02); } // ape-hanger bars
  if(o.noRider) return m;
  const rf0=m.faces.length, rb0=m.balls.length, V=o.suit, J=o.suit2;
  for(const s of [-1,1]){ const hip=[s*0.16,0.74,-0.3], knee=[s*0.27,0.98,0.32], foot=[s*0.3,0.5,0.72]; m.strut(hip,knee,0.17,J,{w2:0.14}); m.strut(knee,foot,0.135,J,{w2:0.11}); m.ball(knee[0],knee[1],knee[2],0.068,J,{matte:1}); m.rbox(s*0.3-0.06,s*0.3+0.06,0.42,0.6,0.62,0.86,BK,0.03); } // feet forward
  m.strut([0,0.74,-0.34],[0,1.34,-0.5],0.36,V,{sq:1.15,w2:0.4}); m.strut([0,0.8,-0.385],[0,1.3,-0.535],0.3,'#2a2a2e',{sq:1.25,w2:0.33}); // laid-back torso, leather vest
  const ARM={a0:m.faces.length,zs:-0.48,zh:0.3};
  for(const s of [-1,1]){ const sh=[s*0.21,1.3,-0.48], el=[s*0.34,1.48,-0.08], hd=[s*0.38,1.6,0.3]; m.strut(sh,el,0.125,J,{w2:0.105}); m.strut(el,hd,0.095,'#e0a880',{w2:0.08}); m.rbox(hd[0]-0.05,hd[0]+0.05,1.55,1.65,0.25,0.35,BK,0.02); m.ball(sh[0],sh[1],sh[2],0.066,J,{arm:1,matte:1}); m.ball(el[0],el[1],el[2],0.052,J,{arm:1,matte:1}); m.ball(hd[0],hd[1],hd[2]-0.01,0.05,BK,{arm:1,matte:1}); }
  ARM.a1=m.faces.length;
  m.ball(0,1.5,-0.55,0.15,o.helmet,{tag:'helmet'}); m.ball(0,1.43,-0.6,0.12,'#e0a880',{sy:0.55,bias:0.03}); // open-face lid
  return riderFinish(m,o,rf0,rb0,0.72,-0.32,ARM); }
// the three player bikes and how they ride
const PBIKES=[
 {key:'racer', name:'STREET RACER', note:'FAST AND SHARP ON TARMAC', o:PLAYER_BIKE, top:1, accel:1, steer:1, grip:1, offroad:1, offLimit:1, whRate:1, whBal:1, turbo:1.16, heat:1, tough:1,
   bars:{SPEED:5,ACCEL:4,HANDLING:4,'OFF-ROAD':1,WHEELIE:3,BRAKES:4}, brakes:1.1},
 {key:'scrambler', name:'SCRAMBLER', note:'QUICK OFF THE LINE, LAUGHS AT GRASS', o:{type:'scrambler',paint:'#e8a020',paint2:'#1a1a1a',suit:'#6a4228',suit2:'#2a3a5a',helmet:'#f4f4f4',helmet2:'#e8a020',plate:'SCR 2'},
   top:0.9, accel:1.18, steer:1.2, grip:0.92, offroad:0.25, offLimit:2.6, whRate:1.6, whBal:1.7, turbo:1.1, heat:0.9, tough:1.1,
   bars:{SPEED:3,ACCEL:5,HANDLING:5,'OFF-ROAD':5,WHEELIE:5,BRAKES:3}, brakes:0.9},
 {key:'chopper', name:'CHOPPER', note:'HEAVY, STABLE AND TOUGH', o:{type:'chopper',paint:'#6a0c1c',paint2:'#f0a020',suit:'#3a2a1e',suit2:'#2a3048',helmet:'#1a1a1a',helmet2:'#1a1a1a',plate:'CHP 3'},
   top:0.95, accel:0.82, steer:0.82, grip:1.25, offroad:1.3, offLimit:0.9, whRate:0.6, whBal:0.8, turbo:1.26, heat:0.7, tough:1.6,
   bars:{SPEED:4,ACCEL:2,HANDLING:2,'OFF-ROAD':1,WHEELIE:1,BRAKES:2}, brakes:0.75},
 {key:'supert', name:'SUPER T', note:'NO HELMET  NO FUSS  ALL ROUNDER', o:{type:'scrambler',bare:1,paint:'#141416',paint2:'#2a2a2e',emblem:'#c8ccd4',forkCol:'#1a1a1c',shockCol:'#1a1a1c',pipeCol:'#d8dce4',pipeTop:'#f4f6fa',roundLamp:1,
     suit:'#c8a060',suit2:'#b8904c',skin:'#e0a07a',hair:'#8a5a30',shirt:'#4a7ad0',plate:'SUPER T'},
   top:0.97, accel:1.08, steer:1.1, grip:1.05, offroad:0.45, offLimit:2, whRate:1.25, whBal:1.3, turbo:1.15, heat:0.85, tough:1.25,
   bars:{SPEED:4,ACCEL:4,HANDLING:4,'OFF-ROAD':4,WHEELIE:4,BRAKES:4}, brakes:1.15}];
