// ---------- APEX RIDER logo: chunky slanted chrome lettering drawn with the bitmap font, red speed stripes ----------
function makeLogo(){ const word='APEX RIDER', sc=11, w0=tw(word,sc), cw=w0+120, ch=sc*7+70;
  const c=document.createElement('canvas'); c.width=cw; c.height=ch; const g=c.getContext('2d');
  g.setTransform(1,0,-0.22,1,0,0); const x0=60+0.22*ch*0.5, y0=18;
  // deep shadow, thick outline, then a chrome-to-gold gradient face
  const draw=(ox,oy,col,ol)=>text(g,word,x0+ox,y0+oy,col,sc,ol);
  for(let k=9;k>0;k--) draw(k,k,'#2a0614',null);
  draw(0,0,'#000',null); for(const [ox,oy] of [[-4,0],[4,0],[0,-4],[0,4],[-3,-3],[3,3],[-3,3],[3,-3]]) draw(ox,oy,'#000',null);
  draw(0,0,r=>['#ffffff','#fff4d0','#ffe080','#ffb820','#ff8410','#ff4a10','#d01818'][r],null);
  // chrome highlight line across the top of the letters
  g.globalCompositeOperation='source-atop'; g.fillStyle='rgba(255,255,255,0.55)'; g.fillRect(0,y0+sc*1,cw*2,sc*0.6); g.globalCompositeOperation='source-over';
  g.setTransform(1,0,0,1,0,0);
  // speed stripes underneath
  const sy=y0+sc*7+16; for(let i=0;i<3;i++){ g.fillStyle=['#e02424','#f4f4f8','#1c3ca8'][i]; g.beginPath(); g.moveTo(30+i*10,sy+i*9); g.lineTo(cw-20-i*30,sy+i*9); g.lineTo(cw-28-i*30,sy+i*9+6); g.lineTo(22+i*10,sy+i*9+6); g.fill(); }
  c.complete=true; return c; }
// ---------- opening splash: the rider on the harbour road at dawn, logo and credits ----------
let SPLASH_HERO=null;
const SPLASH_IMG=new Image(); SPLASH_IMG.src='@@SPLASH_DATA@@';
// ---------- splash animation: the picture is split at load into sky, clouds and sea so they can move ----------
let SFX=null;
function buildSplashFX(){
  const w=W, h=H, mk=()=>{ const c=document.createElement('canvas'); c.width=w; c.height=h; return c; };
  const base=mk(), bg=base.getContext('2d'); bg.imageSmoothingEnabled=true; bg.imageSmoothingQuality='high'; bg.drawImage(SPLASH_IMG,0,0,w,h);
  const D=bg.getImageData(0,0,w,h).data, N=w*h;
  const HZ=Math.round(h*0.4), HL=Math.round(w*0.383), HLY=Math.round(h*0.348); // horizon row; distant headland starts at HL,HLY
  const SEA0=Math.round(h*0.402), SEA0R=Math.round(h*0.426), SEA1=Math.round(h*0.69);
  const px=i=>[D[i*4],D[i*4+1],D[i*4+2]];
  const skyC=(i,x,y)=>{ if(y>=HZ-2||(x>=HL&&y>=HLY)) return 0; const [r,g,b]=px(i), mx=Math.max(r,g,b), mn=Math.min(r,g,b); return (b>r+30&&b>110)||(mn>160&&b>=r-6&&mx-mn<80); };
  const seaC=(i,x,y)=>{ if(y<(x>=HL?SEA0R:SEA0)||y>=SEA1) return 0; const [r,g,b]=px(i), mx=Math.max(r,g,b), mn=Math.min(r,g,b); return (b>r+25&&b>=g-12&&b>70)||(mn>140&&b>=r-6&&mx-mn<90); };
  const flood=(test,seeds)=>{ const m=new Uint8Array(N), st=[]; for(const [x,y] of seeds){ const i=y*w+x; if(test(i,x,y)){ m[i]=1; st.push(i); } }
    while(st.length){ const i=st.pop(), x=i%w, y=(i/w)|0; for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){ const X=x+dx, Y=y+dy; if(X<0||Y<0||X>=w||Y>=h) continue; const j=Y*w+X; if(!m[j]&&test(j,X,Y)){ m[j]=1; st.push(j); } } } return m; };
  const sky=flood(skyC,Array.from({length:w},(_,x)=>[x,0])), sea=flood(seaC,[[20,Math.round(h*0.45)],[w*0.2|0,Math.round(h*0.55)],[w*0.33|0,Math.round(h*0.47)],[10,Math.round(h*0.6)],[w*0.6|0,Math.round(h*0.46)]]);
  // clean sky: each row's own median blue, so the clouds can be lifted off it
  const rowS=[]; let last=[90,150,220];
  for(let y=0;y<HZ;y++){ const P=[]; for(let x=0;x<w;x++){ const i=y*w+x; if(sky[i]) P.push(px(i)); }
    if(P.length>8){ P.sort((p,q)=>(p[0]+p[1]+p[2])-(q[0]+q[1]+q[2])); const lo=P.slice(Math.floor(P.length*0.15),Math.max(Math.floor(P.length*0.35),Math.floor(P.length*0.15)+1)); last=[0,1,2].map(k=>lo.reduce((a,p)=>a+p[k],0)/lo.length|0); } rowS[y]=last; }
  const clean=mk(), cloud=mk(), cc=clean.getContext('2d'), kc=cloud.getContext('2d'), CI=cc.createImageData(w,h), KI=kc.createImageData(w,h);
  for(let y=0;y<HZ;y++) for(let x=0;x<w;x++){ const i=y*w+x; if(!sky[i]) continue; const S=rowS[y], o=px(i), q=i*4;
    CI.data[q]=S[0]; CI.data[q+1]=S[1]; CI.data[q+2]=S[2]; CI.data[q+3]=255;
    let a=0; for(let k=0;k<3;k++) if(o[k]>S[k]) a=Math.max(a,(o[k]-S[k])/(255-S[k]+1)); a=Math.min(1,a*1.15); if(a<0.06) continue;
    const fe=Math.min(1,x/40,(w-1-x)/40); for(let k=0;k<3;k++) KI.data[q+k]=Math.max(0,Math.min(255,S[k]+(o[k]-S[k])/a)); KI.data[q+3]=255*a*fe; }
  // clouds that touch the cliffs or the rider are cut off there, so fade them near anything that isn't sky
  for(let y=0;y<HZ;y++) for(let x=0;x<w;x++){ const q=(y*w+x)*4; if(!KI.data[q+3]) continue; let d=9; for(let r=1;r<9&&d===9;r++) for(const [dx,dy] of [[r,0],[-r,0],[0,r],[0,-r]]){ const X=x+dx, Y=y+dy; if(X>=0&&X<w&&Y>=0&&Y<HZ-2&&!sky[Y*w+X]){ d=r; break; } } KI.data[q+3]*=Math.min(1,(d-1)/8); }
  cc.putImageData(CI,0,0); kc.putImageData(KI,0,0);
  // sea: the original water, each row padded sideways with its nearest water so ripples never pull in the wall or the rider
  const seaSrc=mk(), sc=seaSrc.getContext('2d'), SI=sc.createImageData(w,h), seaM=mk(), mc=seaM.getContext('2d'), MI=mc.createImageData(w,h); let y0=h, y1=0;
  for(let y=0;y<h;y++){ let any=0; for(let x=0;x<w;x++) if(sea[y*w+x]){ any=1; break; } if(!any) continue; y0=Math.min(y0,y); y1=Math.max(y1,y);
    let lastX=-1; const near=new Int32Array(w).fill(-1); for(let x=0;x<w;x++){ if(sea[y*w+x]) lastX=x; near[x]=lastX; } lastX=-1; for(let x=w-1;x>=0;x--){ if(sea[y*w+x]) lastX=x; if(near[x]<0||(lastX>=0&&lastX-x<x-near[x])) near[x]=lastX; }
    for(let x=0;x<w;x++){ const q=(y*w+x)*4, p=(y*w+near[x])*4; for(let k=0;k<3;k++) SI.data[q+k]=D[p+k]; SI.data[q+3]=255; if(sea[y*w+x]){ for(let k=0;k<3;k++) MI.data[q+k]=D[q+k]; MI.data[q+3]=255; } } }
  sc.putImageData(SI,0,0); mc.putImageData(MI,0,0);
  const glints=[]; let seed=7; const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
  for(let n=0;n<4000&&glints.length<90;n++){ const x=rnd()*w|0, y=(y0+rnd()*(y1-y0))|0; if(sea[y*w+x]) glints.push([x,y,rnd()*6.28,0.7+rnd()*1.6]); }
  SFX={base,clean,cloud,seaSrc,seaM,y0,y1,glints,tmp:mk()}; }
function drawSplashFX(t){
  const F=SFX, g=F.tmp.getContext('2d'), w=W;
  ctx.imageSmoothingEnabled=true; ctx.drawImage(F.base,0,0);
  // sky: clean blue, clouds drifting slowly right, only where the sky shows
  g.clearRect(0,0,w,H); g.globalCompositeOperation='source-over'; g.drawImage(F.clean,0,0); g.globalCompositeOperation='source-atop';
  const o=(t*5)%w; g.drawImage(F.cloud,o,0); g.drawImage(F.cloud,o-w,0); g.globalCompositeOperation='source-over'; ctx.drawImage(F.tmp,0,0);
  // sea: rows sway like rolling swell, stronger nearer the shore, with light bands and twinkling glints
  g.clearRect(0,0,w,H); g.drawImage(F.seaM,0,0); g.globalCompositeOperation='source-atop';
  for(let y=F.y0;y<=F.y1;y++){ const d=(y-F.y0)/Math.max(1,F.y1-F.y0), amp=0.5+d*2.2, off=amp*Math.sin(y*0.9/(0.6+d)-t*2.4)+0.4*amp*Math.sin(y*0.37+t*1.3);
    g.drawImage(F.seaSrc,0,y,w,1,off,y,w,1); }
  for(let k=0;k<6;k++){ const yy=F.y0+((t*6*(0.5+(k/6))+k*(F.y1-F.y0)/6)%(F.y1-F.y0)); g.fillStyle='rgba(255,255,255,0.07)'; g.fillRect(0,yy,w,1+((yy-F.y0)/(F.y1-F.y0))*2); }
  for(const [x,y,ph,sp] of F.glints){ const a=Math.pow(Math.max(0,Math.sin(t*sp*2+ph)),10); if(a<0.05) continue; g.fillStyle=`rgba(255,255,255,${a.toFixed(2)})`; const s=y>F.y0+(F.y1-F.y0)*0.5?2:1; g.fillRect(x,y,s,1); if(a>0.6) g.fillRect(x-1,y,s+2,1); }
  g.globalCompositeOperation='source-over'; ctx.drawImage(F.tmp,0,0); ctx.imageSmoothingEnabled=false; }
function drawSplash(t){
  if(SPLASH_IMG.complete&&SPLASH_IMG.width){ if(!SFX) buildSplashFX(); drawSplashFX(t); }
  else R(ctx,0,0,W,H,'#2a6ad8');
  const gr=ctx.createLinearGradient(0,0,0,150); gr.addColorStop(0,'rgba(10,20,60,0.55)'); gr.addColorStop(1,'rgba(10,20,60,0)'); ctx.fillStyle=gr; ctx.fillRect(0,0,W,150);
  if(LOGO_IMG.width){ const w=(W-60)*(1+0.012*Math.sin(t*2.1)), h=LOGO_IMG.height*w/LOGO_IMG.width; shineLogo(LOGO_IMG,W/2-w/2,8+3*Math.sin(t*2.1),w,t); }
  const g2=ctx.createLinearGradient(0,H-60,0,H); g2.addColorStop(0,'rgba(0,0,0,0)'); g2.addColorStop(1,'rgba(0,0,0,0.55)'); ctx.fillStyle=g2; ctx.fillRect(0,H-60,W,60);
  const quiet=!AU.ctx||AU.ctx.state!=='running'; if((t*1.6|0)%2) ctext(quiet?'PRESS ANY KEY FOR MUSIC':'PRESS START',H-34,'#ffffff',2);
  text(ctx,'X WHEELIE  Z TURBO',10,H-14,'#e8e0ff',1); }
