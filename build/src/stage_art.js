// ---------- the five stages: look, layout and difficulty ----------
const STAGES=[
 { name:'HARBOUR DAWN', bg:'harbour', time:44, check:22, traffic:26, tspeed:[0.3,0.3],
   th:{ sky:['#1a2050','#283068','#3a3c80','#5a4a94','#7e5aa0','#a66aa6','#cc7ea4','#ec98a0','#f8b89c','#ffd8a8'], skyBand:9*PX, clouds:'dawn',
     grass:['#8aa860','#7e9c56'], road:['#62626e','#5c5c68'], rumble:['#f4f4f4','#2a6ae8'], lane:'#f4f4f4', edge:'#f4f4f4',
     far:['#6a5a98','#8a7ab0','smooth'], near:['#4a5a78','#6a7a98','islands'], sun:{x:96,y:26,r:20,cols:['#fffbe8','#fff0c0','#ffd890']}, sea:{top:'#8a8ac8',body:'#5a64b0',glint:['#fff0d0','#ffc8a8']} } },
 { name:'TULIP FIELDS', bg:'tulips', time:44, check:20, traffic:33, tspeed:[0.28,0.3], seed:211, d:1,
   th:{ sky:['#3a7ae8','#4486ec','#5092ee','#5e9ef0','#6eaaf2','#80b6f4','#94c4f6','#aad2f8','#c2e0fa','#daeefc'], skyBand:9*PX, clouds:'puffy',
     grass:['#6cc040','#5eb034'], road:['#70707a','#6a6a74'], rumble:['#f4f4f4','#ff8a10'], lane:'#f4f4f4', edge:'#f4f4f4',
     far:['#7aa0c0','#9ab8d0','smooth'], near:['#5aa040','#78c058','dykes'], sun:{x:250,y:150,r:12,cols:['#ffffff','#fffbe0','#fff4b0']}, horizon:'#6cc040' } },
 { name:'VOLCANO ISLE', bg:'volcano', time:43, check:19, traffic:40, tspeed:[0.27,0.28], seed:317, d:2,
   th:{ sky:['#1a0a0a','#2a0e0c','#3a1410','#521a12','#6a2414','#8a3016','#a83e18','#c8501c','#e06a22','#f08a30'], skyBand:9*PX, clouds:'ash',
     grass:['#2e2628','#262022'], road:['#4a4448','#444044'], rumble:['#f0c020','#1a1a1a'], lane:'#f0e0a0', edge:'#f0e0a0',
     far:['#3a2224','#ff6a20','volcano'], near:['#1e1618','#3a2a2a','smooth'], sun:{x:250,y:84,r:15,cols:['#ffd0a0','#ff9a60','#ff6a40']}, horizon:'#2e2628' } },
 { name:'RAINFOREST', bg:'jungle', time:43, check:19, traffic:45, tspeed:[0.26,0.27], seed:419, d:3,
   th:{ sky:['#2a4a4a','#325656','#3a6262','#466e6c','#527a76','#628880','#74968c','#88a698','#9eb6a6','#b6c8b6'], skyBand:9*PX, clouds:'mist',
     grass:['#2a7a30','#226a28'], road:['#5a5a60','#545458'], rumble:['#f4f4f4','#2a9a3a'], lane:'#f4f4f4', edge:'#f4f4f4',
     far:['#2a5a48','#3a7058','forest'], near:['#1a4a2a','#2a6a38','canopy'], horizon:'#2a7a30' } },
 { name:'AURORA NIGHT', bg:'aurora', time:40, check:17, traffic:52, tspeed:[0.24,0.26], seed:523, d:4,
   th:{ sky:['#02040c','#040814','#060c1c','#0a1226','#0e1830','#121e3a','#182644','#1e2e50','#26385c','#304468'], skyBand:9*PX, clouds:'aurora',
     grass:['#d8e0f0','#c8d2e6'], road:['#3a3e4a','#363a46'], rumble:['#f4f4f4','#d82828'], lane:'#f4f4f4', edge:'#e8ecf4',
     far:['#2a3450','#dde6f8','peaks'], near:['#0e1a20','#1a2a30','forest'], moon:{x:240,y:140,r:10}, horizon:'#c8d2e6' } } ];
//@@SPLIT@@
// ---------- stage scenery art for the bike game (1x, scaled up by the renderer) ----------
// Stage 1: harbour at dawn
function fishBoat(hull,cab){ return mk(78,60,(g)=>{ R(g,36,0,2,30,'#5a4a3a'); R(g,20,8,36,1,'#5a4a3a'); for(let i=0;i<6;i++) R(g,22+i*6,9,1,10,'#8a8a8a');
  R(g,40,16,20,14,cab); R(g,42,19,6,5,'#9ac8e8'); R(g,51,19,6,5,'#9ac8e8'); R(g,38,14,24,2,'#e8e8e8');
  for(let y=0;y<18;y++){ const w=38-Math.max(0,y-10)*2.2; R(g,39-w,30+y,w*2,1,y<3?'#f4f4f4':hull); } R(g,4,34,70,2,'#00000030');
  R(g,10,48,58,4,'#7a5a3a'); R(g,14,52,4,8,'#5a3a20'); R(g,60,52,4,8,'#5a3a20'); R(g,6,58,66,2,'#00000040'); });}
function sailBoat(sail){ return mk(56,120,(g)=>{ R(g,27,4,2,86,'#d8d0c0'); for(let y=8;y<84;y++){ const w=Math.round((y-8)*0.3); R(g,29,y,w,1,sail); R(g,29+w-1,y,1,1,'#00000020'); }
  for(let y=20;y<84;y++){ const w=Math.round((y-20)*0.25); R(g,27-w,y,w,1,'#f4f0e8'); } R(g,22,4,7,4,'#e02424');
  for(let y=0;y<14;y++){ const w=26-Math.max(0,y-6)*1.8; R(g,28-w,88+y,w*2,1,y<2?'#e8e8e8':'#2a4a8a'); } R(g,6,104,44,3,'#7a5a3a'); R(g,10,107,4,13,'#5a3a20'); R(g,42,107,4,13,'#5a3a20'); });}
function crates(seed){ const r=rng(seed); const C=['#c83a2a','#2a6ae8','#f0b020','#30a050','#e8e8e8']; return mk(60,50,(g)=>{ for(let k=0;k<5;k++){ const x=[2,22,40,10,30][k], y=[26,26,26,4,4][k], c=C[Math.floor(r()*5)];
    if(k>2&&r()<0.25) continue; R(g,x,y,18,22,c); R(g,x,y,18,2,'#ffffff40'); R(g,x+16,y,2,22,'#00000040'); for(let yy=y+5;yy<y+22;yy+=5) R(g,x+1,yy,15,1,'#00000030'); } R(g,0,48,60,2,'#00000040'); });}
function bollard(){ return mk(20,22,(g)=>{ R(g,5,6,10,16,'#1e1e22'); disc(g,10,6,7,3,'#2e2e34'); R(g,6,8,2,12,'#4a4a52'); R(g,0,13,5,2,'#c8a860'); R(g,15,15,5,2,'#c8a860'); R(g,3,20,14,2,'#00000040'); });}
function harbourCrane(){ return mk(110,180,(g)=>{ const Y='#f0b020', D='#b07a10'; for(const x of [20,56]){ R(g,x,90,6,90,Y); R(g,x+4,90,2,90,D); } R(g,16,88,46,10,Y); for(let y=100;y<176;y+=14){ g.fillStyle=D; for(let k=0;k<36;k++) g.fillRect(22+k,y+Math.round(k*12/36),1,1); }
  R(g,30,40,18,50,Y); R(g,44,40,4,50,D); R(g,26,30,28,14,'#e8e8e8'); R(g,30,33,8,6,'#5a8ab8'); R(g,0,24,108,6,Y); R(g,0,28,108,2,D);
  for(let x=4;x<104;x+=8){ g.fillStyle=D; for(let k=0;k<8;k++) g.fillRect(x+k,24-Math.round(k*0.5),1,1); } R(g,90,30,1,50,'#333'); R(g,86,80,9,6,'#c83a2a'); R(g,12,176,66,4,'#00000040'); });}
function netHut(c){ return mk(76,60,(g)=>{ for(let y=0;y<16;y++){ const w=6+y*2.2; R(g,38-w,y,w*2,1,'#5a3a2a'); } R(g,4,16,68,42,c); for(let x=4;x<72;x+=4) R(g,x,16,1,42,'#00000025');
  R(g,30,30,16,28,'#3a2418'); R(g,8,24,16,12,'#2a3a4a'); R(g,9,25,14,10,'#9ac0d8'); g.fillStyle='#3a5a5a'; for(let y=0;y<18;y++) for(let x=0;x<18;x++) if((x+y)%4===0) g.fillRect(50+x,22+y+Math.round(Math.sin(x/3)*2),1,1); R(g,0,58,76,2,'#00000040'); });}
function lantern(){ return mk(22,90,(g)=>{ R(g,9,14,4,76,'#20242a'); R(g,6,86,10,4,'#20242a'); R(g,5,4,12,12,'#20242a'); R(g,7,6,8,8,'#fff2b0'); R(g,4,2,14,3,'#20242a'); R(g,10,0,2,3,'#20242a'); });}
function pennantPole(c1,c2){ return mk(40,110,(g)=>{ R(g,4,4,3,106,'#d8d8e0'); disc(g,5,3,3,3,'#f0c020'); for(let y=0;y<20;y++){ const w=Math.round(30*(1-y/20)); R(g,7,8+y,w,1,y<10?c1:c2); } R(g,0,106,12,4,'#00000040'); });}
function buoys(){ return mk(46,30,(g)=>{ disc(g,10,18,9,9,'#e83a2a'); disc(g,8,15,4,3,'#ff8a7a'); disc(g,32,20,9,8,'#f0c020'); disc(g,30,17,4,3,'#fff0a0'); disc(g,22,10,7,7,'#f4f4f4'); R(g,0,27,46,3,'#00000040'); });}
// Stage 2: tulip fields and windmills
function windmill(seed){ const r=rng(seed); return mk(110,170,(g)=>{ const B=r()<0.5?'#6a4a3a':'#4a4a52';
  for(let y=60;y<170;y++){ const w=12+(y-60)*0.16; R(g,55-w,y,w*2,1,B); R(g,55-w,y,2,1,'#00000040'); } R(g,49,140,12,30,'#2a1a12'); R(g,44,100,8,10,'#d8e8f0'); R(g,58,118,8,10,'#d8e8f0');
  for(let y=0;y<22;y++){ const w=4+y*0.7; R(g,55-w,44+y,w*2,1,'#3a2a22'); } R(g,30,138,50,3,'#e8e0d0');
  const cx=55, cy=54; for(let k=0;k<4;k++){ const a=k*Math.PI/2+0.35; for(let t=0;t<52;t++){ const x=cx+Math.cos(a)*t, y=cy+Math.sin(a)*t; R(g,x,y,2,2,'#4a3a2a');
      if(t>10&&t%3===0){ const px=-Math.sin(a), py=Math.cos(a); for(let q=0;q<10;q++) R(g,x+px*q,y+py*q,1,1,'#f4f0e4'); } } }
  disc(g,cx,cy,4,4,'#2a1a12'); });}
function tulipBed(c1,c2){ return mk(120,26,(g)=>{ R(g,0,8,120,18,'#3a7a2a'); for(let row=0;row<4;row++) for(let x=1;x<120;x+=3){ const y=9+row*4, c=row%2?c1:c2; R(g,x,y,2,2,c); R(g,x,y+2,1,2,'#2a6a22'); }
  R(g,0,6,120,3,'#4a8a34'); for(let x=0;x<120;x+=4) R(g,x+1,5,2,2,c1); R(g,0,24,120,2,'#00000030'); });}
function gableFarm(wall){ return mk(84,80,(g)=>{ R(g,8,30,68,48,wall); for(let y=30;y<78;y+=3) R(g,8,y,68,1,'#00000018');
  for(let s=0;s<6;s++){ const w=34-s*5; R(g,42-w,30-s*5,w*2,5,wall); R(g,42-w,30-s*5,w*2,1,'#ffffff30'); } R(g,0,30,84,3,'#e8e8e8');
  for(const x of [16,56]){ R(g,x,40,12,14,'#2a3a4a'); R(g,x+1,41,10,12,'#a8d0e8'); R(g,x+5,40,2,14,'#f4f4f4'); R(g,x-1,40,2,14,'#2a6a3a'); R(g,x+11,40,2,14,'#2a6a3a'); }
  R(g,36,56,12,22,'#2a6a3a'); R(g,37,57,10,1,'#4a9a5a'); R(g,0,78,84,2,'#00000040'); });}
function lolliTree(seed){ const r=rng(seed); return mk(50,96,(g)=>{ R(g,23,40,5,56,'#6a4a2a'); disc(g,25,28,20,24,'#3a8a2a'); disc(g,21,22,12,14,'#5aaa3a'); speckle(g,25,30,18,20,'#2a6a20',50,r); speckle(g,22,22,12,12,'#8acc5a',20,r); R(g,14,94,22,2,'#00000030'); });}
function cow(){ return mk(34,22,(g)=>{ R(g,4,5,22,10,'#f4f4f0'); R(g,8,5,6,6,'#1a1a1a'); R(g,18,8,6,6,'#1a1a1a'); R(g,26,4,7,7,'#1a1a1a'); R(g,28,9,5,3,'#e8b0a0');
  R(g,5,15,2,6,'#222'); R(g,10,15,2,6,'#222'); R(g,19,15,2,6,'#222'); R(g,24,15,2,6,'#222'); R(g,1,6,3,1,'#1a1a1a'); R(g,0,20,34,2,'#00000030'); });}
function bikeRack(){ return mk(56,28,(g)=>{ for(let i=0;i<3;i++){ const x=4+i*17, c=['#e83a3a','#2a6ae8','#1a1a1a'][i]; g.strokeStyle='#222'; g.lineWidth=1.5; g.beginPath(); g.arc(x+3,20,5,0,7); g.stroke(); g.beginPath(); g.arc(x+13,20,5,0,7); g.stroke();
    g.strokeStyle=c; g.lineWidth=2; g.beginPath(); g.moveTo(x+3,20); g.lineTo(x+8,12); g.lineTo(x+13,20); g.moveTo(x+8,12); g.lineTo(x+12,12); g.moveTo(x+8,12); g.lineTo(x+6,9); g.stroke(); } R(g,0,26,56,2,'#00000030'); });}
// Stage 3: volcano island
function treeFern(seed){ const r=rng(seed); return mk(70,100,(g)=>{ R(g,32,34,6,66,'#3a2a20'); for(let y=36;y<100;y+=4) R(g,31,y,8,2,'#2a1e16');
  for(let k=0;k<9;k++){ const a=-Math.PI+k/8*Math.PI+(r()-0.5)*0.2, L=26+r()*8; for(let t=0;t<1;t+=0.03){ const x=35+Math.cos(a)*L*t, y=34+Math.sin(a)*L*t*0.6+t*t*18; R(g,x,y,2,2,'#2a6a2a'); if((t*33|0)%2) R(g,x-Math.sin(a)*3,y+2,1,3,'#3a8a34'); } } });}
function lavaRock(seed){ const r=rng(seed); return mk(76,44,(g)=>{ for(let i=0;i<6;i++){ const x=10+r()*56,y=24+r()*10,s=8+r()*12; disc(g,x,y,s,s*0.7,'#1a1416'); disc(g,x-2,y-3,s*0.55,s*0.35,'#3a3034'); }
  g.strokeStyle='#ff6a10'; g.lineWidth=1.5; for(let i=0;i<5;i++){ let x=14+r()*48, y=22+r()*14; g.beginPath(); g.moveTo(x,y); for(let k=0;k<4;k++){ x+=(r()-0.5)*10; y+=r()*4; g.lineTo(x,y); } g.stroke(); } g.strokeStyle='#ffd040'; g.lineWidth=0.6; g.stroke(); });}
function steamVent(seed){ const r=rng(seed); return mk(50,110,(g)=>{ for(let i=0;i<16;i++){ const t=i/16, y=96-t*92, x=25+Math.sin(t*5+seed)*6*t; g.globalAlpha=0.5*(1-t)+0.1; disc(g,x,y,5+t*14,4+t*10,'#e8e4e0'); } g.globalAlpha=1;
  disc(g,25,100,16,7,'#2a2226'); disc(g,25,98,9,3,'#ff8a30'); R(g,4,106,42,4,'#00000040'); });}
function charTree(seed){ const r=rng(seed); return mk(54,96,(g)=>{ R(g,24,20,6,76,'#1a1214'); const br=(x,y,a,L,w)=>{ for(let t=0;t<L;t++) R(g,x+Math.cos(a)*t,y+Math.sin(a)*t,w,w,'#1a1214'); };
  br(27,40,-2.4,22,3); br(27,34,-0.7,20,3); br(27,26,-1.9,16,2); br(27,56,-0.4,18,2); br(10,26,-2.0,8,2); br(42,22,-1.0,8,2); R(g,14,94,26,2,'#00000040'); });}
function warnSign(){ return mk(36,56,(g)=>{ R(g,16,24,4,32,'#555'); for(let y=0;y<26;y++){ const w=Math.round(y*0.68); R(g,18-w,y,w*2+1,1,'#111'); } for(let y=3;y<24;y++){ const w=Math.round((y-3)*0.6); R(g,18-w,y,w*2+1,1,'#f4c020'); }
  R(g,17,9,3,9,'#111'); R(g,17,20,3,2,'#111'); R(g,12,54,12,2,'#00000040'); });}
function obsidian(seed){ const r=rng(seed); return mk(60,56,(g)=>{ for(let k=0;k<6;k++){ const x=8+r()*44, h=20+r()*34, w=5+r()*6; for(let y=0;y<h;y++){ const ww=Math.max(1,Math.round(w*y/h)); R(g,x-ww,56-h+y,ww*2,1,'#141018'); R(g,x-ww,56-h+y,1,1,'#5a4a7a'); } } });}
// Stage 4: rainforest
function kapok(seed){ const r=rng(seed); return mk(130,170,(g)=>{ for(let y=60;y<170;y++){ const w=7+Math.max(0,y-140)*1.6; R(g,65-w,y,w*2,1,'#7a6a58'); R(g,65-w,y,3,1,'#9a8a76'); }
  for(const d of [-1,1]) for(let y=130;y<170;y++){ const w=Math.max(0,(y-130)*0.9); R(g,65+d*(7+w*0.4),y,3,1,'#6a5a48'); }
  const cs=['#14401c','#1c5a24','#28702c','#3a8a3a']; for(let k=0;k<4;k++) for(let i=0;i<12-k*2;i++){ const a=r()*Math.PI*2, d=r()*40*(1-k*0.15); disc(g,65+Math.cos(a)*d*1.4,44+Math.sin(a)*d*0.5-k*5,20-k*3,13-k*2,cs[k]); }
  speckle(g,65,40,58,22,'#5aaa4a',60,r); for(let i=0;i<8;i++){ const x=30+r()*70; R(g,x,60,1,30+r()*50,'#2a5a20'); } });}
function banana(seed){ const r=rng(seed); return mk(70,80,(g)=>{ R(g,33,36,5,44,'#5a7a2a'); R(g,34,36,2,44,'#7a9a3a');
  for(let k=0;k<7;k++){ const a=-Math.PI+0.2+k/6*(Math.PI-0.4)+(r()-0.5)*0.2; for(let t=0;t<1;t+=0.025){ const x=35+Math.cos(a)*30*t, y=36+Math.sin(a)*30*t*0.8+t*t*16, w=Math.round(5*Math.sin(t*Math.PI));
      R(g,x-w/2,y-w/2,w+1,w+1,k%2?'#3a9a2a':'#4aaa34'); R(g,x,y,1,1,'#2a6a1a'); } } });}
function fernClump(seed){ const r=rng(seed); return mk(56,30,(g)=>{ for(let k=0;k<10;k++){ const a=-Math.PI*(0.1+0.8*r()), L=12+r()*12, x0=28+(r()-0.5)*16; for(let t=0;t<1;t+=0.05) R(g,x0+Math.cos(a)*L*t,28+Math.sin(a)*L*t+t*t*8,2,2,k%2?'#2a8a2a':'#3aa03a'); } R(g,6,28,44,2,'#00000030'); });}
function ruin(seed){ const r=rng(seed); return mk(120,96,(g)=>{ const S=['#7a7a6a','#8a8a78','#6a6a5c'];
  for(let s=0;s<5;s++){ const w=56-s*10, y=96-(s+1)*16; R(g,60-w,y,w*2,16,S[s%3]); R(g,60-w,y,w*2,2,'#a8a894'); for(let x=60-w;x<60+w;x+=8) R(g,x,y+2,1,14,'#5a5a4a'); }
  R(g,52,16,16,16,'#3a3a30'); R(g,24,60,72,4,'#5a5a4a'); for(let k=0;k<26;k++){ const x=10+r()*100, y=20+r()*70; for(let t=0;t<10;t++) R(g,x+Math.sin(t)*2,y+t,2,1,'#2a7a2a'); }
  speckle(g,60,70,50,24,'#3a8a34',60,r); });}
function stoneHead(){ return mk(44,60,(g)=>{ R(g,6,8,32,48,'#8a8676'); R(g,6,8,32,4,'#a8a490'); R(g,10,20,9,6,'#3a3a30'); R(g,25,20,9,6,'#3a3a30'); R(g,19,26,6,14,'#7a7666'); R(g,13,44,18,4,'#3a3a30');
  for(let k=0;k<5;k++) for(let t=0;t<16;t++) R(g,7+k*7+Math.sin(t*0.7+k)*2,6+t,2,1,'#2a8a2a'); R(g,2,56,40,4,'#00000040'); });}
function waterfall(){ return mk(96,120,(g)=>{ const r=rng(4); for(let i=0;i<10;i++) disc(g,14+r()*68,20+r()*90,16+r()*10,22,i%2?'#4a4a44':'#5a5a52'); R(g,36,0,24,110,'#a8d8f0'); for(let y=0;y<110;y+=3) R(g,38+((y*7)%18),y,3,2,'#ffffff');
  for(let i=0;i<10;i++) disc(g,48+(r()-0.5)*40,112,8,5,'#f0f8ff'); speckle(g,48,40,46,40,'#2a7a2a',90,r); });}
// Stage 5: aurora night in the snow
function spruce(seed){ const r=rng(seed); return mk(50,130,(g)=>{ R(g,23,110,5,20,'#2a1a10'); for(let y=4;y<114;y++){ const t=(y-4)/110, w=Math.max(1,t*22+((y%9)<3?2:0)); R(g,25-w,y,w*2,1,(y%9)<4?'#0e2a24':'#14342c');
    if((y%9)===0) R(g,25-w,y-1,w*2,2,'#eef4ff'); } for(let i=0;i<30;i++){ const y=10+r()*100, w=(y-4)/110*20; R(g,25+(r()-0.5)*w*2,y,2,1,'#ffffff'); } R(g,4,128,42,2,'#00000030'); });}
function logCabin(){ return mk(88,68,(g)=>{ R(g,6,30,76,38,'#6a3e1e'); for(let y=30;y<68;y+=4){ R(g,6,y,76,1,'#4a2a12'); R(g,3,y,4,3,'#8a5a30'); R(g,81,y,4,3,'#8a5a30'); }
  for(let y=0;y<24;y++){ const w=10+y*1.9; R(g,44-w,y+8,w*2,1,'#3a2a20'); } for(let y=0;y<12;y++){ const w=12+y*2; R(g,44-w,y+4,w*2,1,'#f4f8ff'); } R(g,0,30,88,3,'#f0f4fc');
  for(const x of [14,58]){ R(g,x,40,16,12,'#ffc860'); R(g,x+7,40,2,12,'#4a2a12'); R(g,x,45,16,2,'#4a2a12'); } R(g,38,48,12,20,'#2a1a0e'); R(g,64,0,8,14,'#5a4a40'); });}
function snowman(){ return mk(30,46,(g)=>{ disc(g,15,34,11,10,'#f4f8ff'); disc(g,15,18,8,7,'#ffffff'); disc(g,15,7,6,6,'#ffffff'); R(g,12,6,2,2,'#111'); R(g,17,6,2,2,'#111'); R(g,15,8,5,2,'#ff8a20');
  R(g,9,0,12,2,'#1a1a1a'); R(g,11,-4,8,5,'#1a1a1a'); R(g,8,12,14,3,'#d82828'); R(g,4,44,22,2,'#00000030'); });}
function markerPost(){ return mk(10,40,(g)=>{ R(g,3,2,4,38,'#f4f4f4'); R(g,3,4,4,6,'#e02424'); R(g,3,14,4,3,'#e02424'); R(g,2,0,6,2,'#222'); });}
function reindeer(){ return mk(44,40,(g)=>{ const C='#5a3a24'; R(g,10,14,22,11,C); R(g,30,8,6,8,C); R(g,34,10,6,4,C); R(g,12,25,2,13,C); R(g,16,25,2,13,C); R(g,26,25,2,13,C); R(g,30,25,2,13,C);
  for(const x of [30,34]){ R(g,x,0,1,8,'#c8b090'); R(g,x-2,2,2,1,'#c8b090'); R(g,x+1,3,2,1,'#c8b090'); } R(g,10,14,22,3,'#7a5a3a'); R(g,40,11,2,2,'#e02424'); R(g,6,38,32,2,'#00000030'); });}
function drift(seed){ const r=rng(seed); return mk(96,24,(g)=>{ for(let i=0;i<9;i++) disc(g,6+r()*84,15,8+r()*8,7,'#e8eef8'); R(g,0,15,96,9,'#e8eef8'); for(let i=0;i<9;i++) disc(g,6+r()*84,12,6,3,'#ffffff'); speckle(g,48,17,44,5,'#aab8d0',40,r); });}
//@@SPLIT@@
const PLAN1=[[20,50,20,0,0],[25,50,25,-2,10],[30,40,30,3,-20],[20,60,20,0,30],[25,30,25,-4,-10],[30,50,30,2,40],[20,30,20,5,-30],[40,40,40,-3,0],
  [25,60,25,0,20],[30,30,30,4,-40],'CHECK',[20,50,20,-5,10],[30,40,30,-2,30],[25,25,25,6,-20],[40,70,40,0,0],[25,40,25,-4,40],[30,30,30,3,-30],
  [20,50,20,-2,10],[30,40,30,0,-20],[30,40,30,0,0],'GOAL',[200,200,200,0,0]];
//@@SPLIT@@
const SPR={}, STAGE_SPR={}; let CROWDS=null;
const APEXBB=()=>billboard([['APEX',2,6,'#1a1a1a'],['MOTO',2,22,'#e02424']],'#f4f4f8');
function stageSprites(i){ if(STAGE_SPR[i]) return STAGE_SPR[i]; let S;
  if(i===0) S={ boat:[fishBoat('#c83a2a','#f4f4f4'),fishBoat('#2a5ab0','#f0e0c0'),fishBoat('#2a8a5a','#f4f4f4')], sail:[sailBoat('#f4f0e8'),sailBoat('#ff8a5a'),sailBoat('#5ac0f0')],
    crates:[crates(1),crates(2),crates(3)], bollard:bollard(), crane:harbourCrane(), hut:[netHut('#4a7aa8'),netHut('#c8a070'),netHut('#a84a4a')], lantern:lantern(),
    pole:[pennantPole('#e02424','#f4f4f4'),pennantPole('#2a6ae8','#f0c020')], buoys:buoys(),
    bb:[billboard([['FISH',2,6,'#fff'],['& CHIPS',2,22,'#ffe040']],'#2a5ab0'), APEXBB(), billboard([['FERRY',2,6,'#fff'],['PORT',2,22,'#fff']],'#c83a2a'), billboard([['SEA',2,6,'#2a1050'],['VIEW',2,22,'#2a1050']],'#ffd8a8')] };
  if(i===1) S={ mill:[windmill(1),windmill(2),windmill(3)], bed:[tulipBed('#e8203a','#f4d020'),tulipBed('#ff60b0','#f4f4f4'),tulipBed('#ff8a10','#c81848'),tulipBed('#8a3ad0','#f4d020')],
    farm:[gableFarm('#a84a30'),gableFarm('#8a3a28'),gableFarm('#c86a40')], tree:[lolliTree(1),lolliTree(2)], cow:cow(), bikes:bikeRack(),
    bb:[billboard([['FLOWER',2,6,'#fff'],['MARKET',2,22,'#ffe040']],'#e8203a'), APEXBB(), billboard([['CHEESE',2,6,'#3a2010'],['FARM',2,22,'#3a2010']],'#f4d020')] };
  if(i===2) S={ fern:[treeFern(1),treeFern(2),treeFern(3)], lava:[lavaRock(1),lavaRock(2)], vent:[steamVent(1),steamVent(2)], dead:[charTree(1),charTree(2)], sign:warnSign(), obs:[obsidian(1),obsidian(2)],
    bb:[billboard([['LAVA',2,6,'#fff'],['TOURS',2,22,'#ffe040']],'#c83a1a'), APEXBB(), billboard([['HOT',2,6,'#1a1a1a'],['SPRINGS',2,22,'#1a1a1a']],'#f0c020')] };
  if(i===3) S={ kapok:[kapok(1),kapok(2),kapok(3)], banana:[banana(1),banana(2)], fern:[fernClump(1),fernClump(2)], ruin:[ruin(1),ruin(2)], head:stoneHead(), fall:waterfall(),
    bb:[billboard([['RIVER',2,6,'#fff'],['RAFTING',2,22,'#ffe040']],'#2a7a3a'), APEXBB(), billboard([['CANOPY',2,6,'#1a1a1a'],['WALK',2,22,'#1a1a1a']],'#f4d060')] };
  if(i===4) S={ spruce:[spruce(1),spruce(2),spruce(3)], cabin:Object.assign(logCabin(),{emit:'tower'}), snowman:snowman(), post:Object.assign(markerPost(),{emit:'neon'}), deer:reindeer(), drift:[drift(1),drift(2)],
    bb:[Object.assign(billboard([['NORTH',2,6,'#fff'],['LIGHTS',2,22,'#a0ffd0']],'#1a2a5a'),{emit:'neon'}), Object.assign(APEXBB(),{emit:'neon'}), Object.assign(billboard([['HOT',2,6,'#fff'],['SAUNA',2,22,'#ffe040']],'#8a3a1a'),{emit:'neon'})] };
  Object.assign(S,{ chev:[chevron(1),chevron(-1)], start:gantry('START','#c81c2a','#fff'), check:gantry('CHECKPOINT','#1c3ca8','#ffe040'), goal:gantry(i===4?'FINISH':'GOAL','#1a1a1a','#fff') });
  return STAGE_SPR[i]=S; }

function decorate(i,S,put,r,a,b,s0,s1){
  for(let n=a;n<b;n++){ const f=(n-s0)/(s1-s0);
    if(i===0){ // the sea is on the left: boats, slipways and crates on the quay side; huts and lanterns inland
      if(n%5==0) put(n,S.lantern,1.4,0.15); if(n%5==2) put(n,S.bollard,-1.3,0.4);
      if(f<0.5){ if(n%9==0) put(n,S.boat[(n/9|0)%3],-(2.0+r()*0.6),0.8); if(n%13==4) put(n,S.sail[(n/13|0)%3],-(2.8+r()*0.8),0.3); if(n%11==6) put(n,S.crates[n%3],2.0+r()*0.5,0.9);
        if(n%17==3) put(n,S.hut[n%3],2.6+r()*0.4,0.8); if(n%140==70) put(n,S.crane,-3.4,0.4); }
      else { if(n%7==0) put(n,S.sail[(n/7|0)%3],-(2.2+r()*1.2),0.3); if(n%10==5) put(n,S.pole[n%2],1.9,0.15); if(n%12==3) put(n,S.buoys,(n%24?-2.0:2.1),0.8);
        if(n%19==0) put(n,S.hut[(n/19|0)%3],(n%38?2.5:-2.6),0.8); if(n%23==11) put(n,S.boat[n%3],-(2.4+r()*0.6),0.8); }
      if(n%97==0) put(n,S.bb[(n/97|0)%4],(n%194?2.4:-2.4),0.9); }
    if(i===1){ // flat polder: tulip beds right up to the verge, windmills, farms and rows of round trees
      if(n%2==0){ put(n,S.bed[(n/40|0)%4],-1.75,0.1); put(n,S.bed[((n/40|0)+2)%4],1.75,0.1); }
      if(n%2==1&&n%8<4){ put(n,S.bed[((n/40|0)+1)%4],-2.8,0.1); put(n,S.bed[((n/40|0)+3)%4],2.8,0.1); }
      if(n%37==0) put(n,S.mill[(n/37|0)%3],(n%74?-1:1)*(3.2+r()*0.8),0.4);
      if(f>0.3&&f<0.5||f>0.75&&f<0.9){ if(n%6==0) put(n,S.tree[n%2],-1.4,0.25); if(n%6==3) put(n,S.tree[(n+1)%2],1.4,0.25); if(n%29==0) put(n,S.farm[n%3],(n%58?2.6:-2.7),0.8); if(n%31==15) put(n,S.bikes,1.9,0.4); }
      else if(n%14==7) put(n,S.cow,(n%28?3.4:-3.6)+r()*0.4,0.3);
      if(n%101==0) put(n,S.bb[(n/101|0)%3],(n%202?2.5:-2.5),0.9); }
    if(i===2){ // black lava fields, tree ferns, steam vents and warning signs
      if(n%7==0) put(n,S.fern[n%3],-(1.7+r()*1.0),0.3); if(n%7==3) put(n,S.fern[(n+1)%3],1.7+r()*1.0,0.3);
      if(n%9==5) put(n,S.lava[n%2],(n%18?2.0:-2.0)+r()*0.4,0.8); if(n%11==2) put(n,S.obs[n%2],(n%22?-2.6:2.6),0.6);
      if(n%29==0) put(n,S.vent[n%2],(n%58?-1:1)*(2.4+r()*0.8),0.4); if(n%23==9) put(n,S.dead[n%2],(n%46?2.8:-2.9),0.3);
      if(n%61==30) put(n,S.sign,1.5,0.4); if(n%111==0) put(n,S.bb[(n/111|0)%3],(n%222?2.4:-2.4),0.9); }
    if(i===3){ // rainforest: giant trees close to the road, ferns, ruins and a waterfall or two
      if(n%2==0) put(n,S.fern[n%2],(n%4?-1.45:1.45),0.1);
      if(n%5==0) put(n,S.kapok[(n/5|0)%3],-(2.3+r()*0.8),0.15); if(n%5==2) put(n,S.kapok[(n/5+1|0)%3],2.3+r()*0.8,0.15);
      if(n%7==4) put(n,S.banana[n%2],(n%14>6?1.8:-1.8),0.3); if(n%53==0) put(n,S.ruin[n%2],(n%106?2.9:-3.0),0.7);
      if(n%41==20) put(n,S.head,(n%82>40?2.0:-2.0),0.6); if(n%150==75) put(n,S.fall,-3.2,0.8); if(n%121==0) put(n,S.bb[(n/121|0)%3],(n%242?2.5:-2.5),0.9); }
    if(i===4){ // snow, spruce forest, marker posts and the odd lit cabin
      if(n%3==0) put(n,S.post,-1.25,0.1); if(n%3==1) put(n,S.post,1.25,0.1);
      if(n%3==2) put(n,S.drift[n%2],(n%6>2?1.6:-1.6),0.5);
      if(n%4==0) put(n,S.spruce[n%3],-(2.0+r()*1.2),0.2); if(n%4==2) put(n,S.spruce[(n+1)%3],2.0+r()*1.2,0.2);
      if(n%47==0) put(n,S.cabin,(n%94?-1:1)*2.8,0.8); if(n%59==20) put(n,S.snowman,(n%118>58?1.8:-1.8),0.5); if(n%71==35) put(n,S.deer,(n%142>70?3.0:-3.2),0.4);
      if(n%121==0) put(n,S.bb[(n/121|0)%3],(n%242?2.5:-2.5),0.9); }
  }
}
