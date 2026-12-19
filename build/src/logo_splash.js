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
function drawSplash(t){
  if(SPLASH_IMG.complete&&SPLASH_IMG.width){ ctx.imageSmoothingEnabled=true; ctx.imageSmoothingQuality='high'; ctx.drawImage(SPLASH_IMG,0,0,W,H); ctx.imageSmoothingEnabled=false; }
  else R(ctx,0,0,W,H,'#2a6ad8');
  const gr=ctx.createLinearGradient(0,0,0,150); gr.addColorStop(0,'rgba(10,20,60,0.55)'); gr.addColorStop(1,'rgba(10,20,60,0)'); ctx.fillStyle=gr; ctx.fillRect(0,0,W,150);
  if(LOGO_IMG.width){ const w=(W-60)*(1+0.012*Math.sin(t*2.1)), h=LOGO_IMG.height*w/LOGO_IMG.width; shineLogo(LOGO_IMG,W/2-w/2,8+3*Math.sin(t*2.1),w,t); }
  const g2=ctx.createLinearGradient(0,H-60,0,H); g2.addColorStop(0,'rgba(0,0,0,0)'); g2.addColorStop(1,'rgba(0,0,0,0.55)'); ctx.fillStyle=g2; ctx.fillRect(0,H-60,W,60);
  const quiet=!AU.ctx||AU.ctx.state!=='running'; if((t*1.6|0)%2) ctext(quiet?'PRESS ANY KEY FOR MUSIC':'PRESS START',H-34,'#ffffff',2);
  text(ctx,'X WHEELIE  Z TURBO',10,H-14,'#e8e0ff',1); }
