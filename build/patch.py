import re, sys, os
HERE=os.path.dirname(os.path.abspath(__file__)); SRC=os.path.join(HERE,'wedge.html'); OUT=os.path.join(HERE,'..','index.html'); D=os.path.join(HERE,'src','')
L=open(SRC).read().split('\n')
def find(prefix,start=0):
    for i in range(start,len(L)):
        if L[i].startswith(prefix): return i
    raise SystemExit('missing line: '+prefix)
rd=lambda f: open(D+f).read()
art=rd('stage_art.js').split('//@@SPLIT@@\n')
# ---- line-block replacements (bottom up so indices stay valid) ----
a=find('const SPLASH={'); b=find('function drawAttract(')
L[a:b]=['const SPLASH={};']+rd('logo_splash.js').split('\n')
a=find('const LOGO_IMG=new Image()'); L[a]='const LOGO_IMG=makeLogo();'
a=find('const SPR={}, STAGE_SPR={}'); b=find('// difficulty: time')
L[a:b]=art[3].split('\n')
a=find('const PLAN1='); b=find('const SPR={}')
L[a:b]=art[2].split('\n')
a=find('// ---------- the five stages'); b=find('let STAGE=0')
L[a:b]=art[0].split('\n')
a=find('// ---------- stage scenery art (1x'); L[a:a]=art[1].split('\n')
a=find('</script>'); L[a:a]=rd('bike_models.js').split('\n')
a=find('const crashModel='); L[a]="const crashModel=(side)=>{ const m=bikeModel(PLAYER_BIKE); return side?poseBike(m,1.3,0):m; };"
s='\n'.join(L)
def rep(old,new,cnt=1):
    global s
    n=s.count(old)
    if n<1: raise SystemExit('not found: '+old[:90])
    if cnt and n!=cnt: raise SystemExit('count %d != %d: %s'%(n,cnt,old[:90]))
    s=s.replace(old,new)
# ---- names, page text ----
rep('<title>Wedge Runner</title>','<title>Apex Rider</title>')
s=re.sub(r'<meta name="claude:search" content="[^"]*">','<meta name="claude:search" content="Apex Rider is a 16-bit style arcade motorbike racing game. Ride a race-replica sport bike through five stages, from a harbour at dawn to the aurora-lit snowfields, leaning into bends, pulling wheelies and using turbo to beat the clock. Pseudo-3D pixel-art racer with CRT scanlines, an original chiptune soundtrack and keyboard, pad or touch controls.">',s)
rep('Arrows or WASD to drive &middot; Enter to start','Arrows or WASD to ride &middot; X wheelie &middot; Z turbo &middot; Enter to start')
rep("'wedge-","'apex-",0)
rep('COAST TO CITY','HARBOUR TO AURORA',0)
rep("['TR7',2000000,","['APX',2000000,")
rep("const word='WEDGE RUNNER'","const word='APEX RIDER'")
# ---- the player's bike replaces the TR7 ----
rep("const TR7W=TR7SET(false), TR7=TR7W[0], TR7PW=TR7SET(true);","const TR7W=BIKESET(), TR7=TR7W[0], TR7PW=TR7W, BIKEWH=BIKEWHSET();")
rep("C3.render(crashModel(1),i/16*Math.PI*2,{f:CARF})","C3.render(crashModel(1),i/16*Math.PI*2,{f:BIKEF*0.85,sw:0.5,sl:0.7})")
rep("C3.render(crashModel(0),0.3,{f:CARF,roll:i/12*Math.PI*2,noShadow:1})","C3.render(crashModel(0),0.3,{f:BIKEF*0.85,roll:i/12*Math.PI*2,noShadow:1})")
rep("const PLAYER_W=150/(roadW*W/2)*camH;","const PLAYER_W=78/(roadW*W/2)*camH;")
rep("const TRAFFIC_SET=[trafficSprites(metroModel(","const TRAFFIC_SET_OLD=()=>[trafficSprites(metroModel(")
rep("const G={state:'title'","const TRAFFIC_SET=RIVALS.map(o=>trafficSprites(bikeModel(o),0.72));\nconst G={state:'title'")
rep("const trafficSprites=(m,wm)=>{ const fr=TRAFFIC_YAWS.map(y=>C3.render(m,y,{f:CARF,cam:[0,0.95,-6.4],pitch:0.03,shadow:0.25}));",
    "const trafficSprites=(m,wm)=>{ C3.Model.setWheelPhase(0.25,3.4,40); const fr=TRAFFIC_YAWS.map(y=>C3.render(m,y*0.6,{f:CARF*1.6,cam:[0,1.3,-6.4],pitch:0.08,shadow:0.3,sw:0.34,sl:0.62})); C3.Model.setWheelPhase(0);")
# single central tail light on bikes
rep("if(c.brk>0) for(const s of [-1,1]) blob(x+s*w*0.36,'rgba(255,50,40,1)');","if(c.brk>0) blob(x,'rgba(255,50,40,1)');")
rep("for(const s of [-1,1]){ const tx=e.x+s*e.w*0.33;","for(const s of [0]){ const tx=e.x;")
rep("function carLamps(c,x,y,w,h){ const ty=y+h*0.52,","function carLamps(c,x,y,w,h){ const ty=y+h*0.55,")
# player sprite choice: lean frames, wheelie frames
rep("img=(lampsUp?TR7PW:TR7W)[Math.floor(G.wrot*3)%3][clamp(Math.round(G.yaw),-3,3)+3];",
    "wh=G.wheelie||0, img=wh>0.08?BIKEWH[clamp(Math.round(wh*4)-1,0,3)][clamp(Math.round(G.yaw/1.2),-2,2)+2]:(lampsUp?TR7PW:TR7W)[Math.floor(G.wrot*3)%3][clamp(Math.round(G.yaw),-3,3)+3];")
rep("G.yaw=lerp(G.yaw||0,(G.state==='play'?G.steer*2.2:0)+clamp(pSeg.curve*G.speed/maxSpeed*0.35,-1.5,1.5),0.15);",
    "G.yaw=lerp(G.yaw||0,(G.state==='play'?G.steer*1.6:0)+clamp(pSeg.curve*G.speed/maxSpeed*0.55,-2.2,2.2),0.12);")
# heroes and ending vehicle
rep("function heroCar(yaw){ const im=Object.assign(C3.render(tr7Model({popup:true}),yaw,{f:470,pitch:0.16}),{yaw,roll:0});","function heroCar(yaw){ const im=Object.assign(renderBike(PLAYER_BIKE,0,0,yaw,900,{pitch:0.16}),{yaw,roll:0});")
rep("const im=Object.assign(C3.render(tr7Model({popup:true}),3.85,{f:430,pitch:0.14}),{yaw:3.85,roll:0});","const im=Object.assign(renderBike(PLAYER_BIKE,0,0,3.85,850,{pitch:0.14}),{yaw:3.85,roll:0});")
rep("return ENDCAR[kind]=Object.assign(C3.render(tr7Model({popup}),yaw,{f,pitch:0.13}),{yaw,roll:0}); }","return ENDCAR[kind]=Object.assign(renderBike(PLAYER_BIKE,0,0,yaw,f*1.7,{pitch:0.13}),{yaw,roll:0}); }")
rep("const C=['#92d02a','#6aa018','#161616','#2a2a2a','#cfe4ff','#d8d8d8','#e83030','#f2cc14'];","const C=['#f4f4f8','#e02424','#1c3ca8','#161616','#2a2a2a','#7a8aa0','#d8d8d8','#f2cc14'];")
# ---- sky, ridges, sea for the new stages ----
rep("if(T.clouds==='none') for(let k=0;k<40;k++) R(g,r()*W,r()*(hz-120),1,1,'#8aa0d8'); });",
"""if(T.clouds==='none') for(let k=0;k<40;k++) R(g,r()*W,r()*(hz-120),1,1,'#8aa0d8');
    if(T.clouds==='dawn') for(let k=0;k<9;k++){ const y=hz-30-r()*170, x=r()*W, w=50+r()*170; R(g,x,y,w,2,'#ffc8b0'); R(g,x+12,y-2,w*0.6,2,'#e898b8'); R(g,x+4,y+2,w*0.85,1,'#fff0d8'); }
    if(T.clouds==='ash') for(let k=0;k<14;k++){ const y=hz-50-r()*160, x=r()*W, w=90+r()*200; g.globalAlpha=0.55; for(let j=0;j<4;j++) R(g,x+j*14,y+j*3,w-j*20,3,j%2?'#2a1210':'#4a2018'); g.globalAlpha=1; }
    if(T.clouds==='mist') for(let k=0;k<10;k++){ const y=hz-10-r()*140, x=r()*W, w=120+r()*200; g.globalAlpha=0.35; R(g,x,y,w,6,'#dce8e0'); R(g,x+20,y-4,w*0.6,4,'#eef4ee'); g.globalAlpha=1; }
    if(T.clouds==='aurora'){ for(let k=0;k<160;k++) R(g,r()*W,r()*(hz-20),r()<0.1?2:1,r()<0.1?2:1,r()<0.3?'#ffffff':'#8898c8');
      for(let band=0;band<3;band++){ const base=hz-150-band*44, col=['#40ffa0','#30e0c0','#b060ff'][band];
        for(let x=0;x<W;x+=2){ const y=base+Math.sin(x/90+band*2)*26+Math.sin(x/37+band)*9, h=40+Math.sin(x/53+band*3)*22; for(let j=0;j<h;j+=2){ g.globalAlpha=0.5*(1-j/h); g.fillStyle=col; g.fillRect(x,y+j,2,2); } } } g.globalAlpha=1; } });""")
rep("  if(shape==='city'){","""  if(shape==='islands'){ for(let x=0;x<width;x++){ const v=smooth(x); const h=v>0.55?Math.round((v-0.55)*2.6*hmax):0; if(h>0){ R(g,x,B-h,1,h,c); R(g,x,B-h,1,PX,ct); } } }
  if(shape==='dykes'){ for(let x=0;x<width;x++){ const h=Math.round(hmax*(0.25+0.08*Math.sin(x*0.01))); R(g,x,B-h,1,h,c); R(g,x,B-h,1,PX,ct); if(x%160<4) R(g,x,B-h-14*PX,1,14*PX,'#3a5a7a'); } }
  if(shape==='volcano'){ const cx=width*0.3; for(let x=0;x<width;x++){ const d=Math.min(Math.abs(x-cx),Math.abs(x-cx-width),Math.abs(x-cx+width)); let v=Math.max(0.16+0.08*smooth(x),1-d/(width*0.18)); v=Math.min(v,0.92);
      const h=Math.round(v*hmax); R(g,x,B-h,1,h,c); if(v>=0.9){ R(g,x,B-h,1,2*PX,ct); } else if(d<width*0.14&&r()<0.04){ const L=Math.round(h*0.5*(1-d/(width*0.14))*r()); for(let k=0;k<L;k++) R(g,x+Math.round(Math.sin(k*0.3)*2),B-h+k,1,1,ct); } } }
  if(shape==='canopy'){ for(let x=0;x<width;x++){ const h=Math.round(hmax*(0.55+0.3*Math.abs(Math.sin(x/14)))+smooth(x)*hmax*0.3); R(g,x,B-h,1,h,c); R(g,x,B-h,1,PX,ct); } }
  if(shape==='city'){""")
rep("BG.far=ridge(4+i*17,(T.far[2]==='peaks'?52:T.far[2]==='city'?40:30)*PX,","BG.far=ridge(4+i*17,(T.far[2]==='peaks'?52:T.far[2]==='volcano'?70:T.far[2]==='city'?40:30)*PX,")
rep("BG.near=ridge(104+i*17,(T.near[2]==='city'?26:T.near[2]==='forest'?20:15)*PX,","BG.near=ridge(104+i*17,(T.near[2]==='city'?26:T.near[2]==='forest'?20:T.near[2]==='canopy'?24:T.near[2]==='islands'?12:15)*PX,")
rep("for(let yy=sy;yy<=horizon+2;yy++) R(ctx,0,yy,W,1,yy-sy<2*PX?'#4a3aa0':'#2a3a98');","const SC=T.sea; for(let yy=sy;yy<=horizon+2;yy++) R(ctx,0,yy,W,1,yy-sy<2*PX?SC.top:SC.body);")
rep("R(ctx,x,yy,w,1,r()<0.5?'#ffd070':'#ff9a50'); }\n    R(ctx,0,horizon+2,W,H,'#2a3a98'); }","R(ctx,x,yy,w,1,r()<0.5?SC.glint[0]:SC.glint[1]); }\n    R(ctx,0,horizon+2,W,H,SC.body); }")
# ---- weather: rain in the rainforest, volcanic haze on the isle, dusk then night towards the aurora ----
rep("return s.wx={ rain:wramp(i,g1+250,g1+500)*(1-wramp(i,e1-500,e1-250)), fog:wramp(i,g3+150,g3+400)*(1-wramp(i,e3-700,e3-450)), dusk:wramp(i,g3+100,e3)*0.5 }; }",
    "return s.wx={ rain:wramp(i,g3+150,g3+400)*(1-wramp(i,e3-650,e3-400)), fog:0.55*wramp(i,e1+200,e1+450)*(1-wramp(i,g3-500,g3-250)), dusk:wramp(i,g3+200,e3)*0.5*(1-wramp(i,e3+40,e3+260)) }; }")
rep("G.braking=!!Q.get('brake');","G.braking=!!Q.get('brake'); G.wheelie=+(Q.get('wh')||0); if(Q.get('fx')) G.fixedYaw=+Q.get('fx');")
open(OUT,'w').write(s); print('ok',len(s))

# ================== part 2: wheelie, turbo, bike HUD, controls, sound ==================
s=open(OUT).read()
rep("const KEYS={ArrowLeft:'left',","const KEYS={KeyX:'wheelie',KeyZ:'turbo',ArrowLeft:'left',")
# gamepad: LB wheelie, RB turbo
rep("I.padSteer=Math.abs(st)<0.03?0:clamp(st,-1,1);","I.padWh=!!(p.buttons[4]?.pressed||p.buttons[2]?.pressed); I.padTurbo=!!(p.buttons[5]?.pressed||p.buttons[3]?.pressed); I.padSteer=Math.abs(st)<0.03?0:clamp(st,-1,1);")
rep("if(!c&&p.mapping==='standard'){ skip.add(6); skip.add(7); skip.add(12); skip.add(13); }","skip.add(2); skip.add(3); skip.add(4); skip.add(5); if(!c&&p.mapping==='standard'){ skip.add(6); skip.add(7); skip.add(12); skip.add(13); }")
# touch buttons for wheelie and turbo
rep("#tl{left:0}#tr{left:22vw}","#tw::after{content:'WHEELIE'}#tt::after{content:'TURBO'}#tw{right:22vw;height:12vh;width:16vw}#tt{right:22vw;height:12vh;bottom:12vh;width:16vw}\n#tl{left:0}#tr{left:22vw}")
rep('<div class="tb" id="tbk"></div>','<div class="tb" id="tbk"></div><div class="tb" id="tw"></div><div class="tb" id="tt"></div>')
rep("[['tl','left'],['tr','right'],['tg','up'],['tbk','down']]","[['tl','left'],['tr','right'],['tg','up'],['tbk','down'],['tw','wheelie'],['tt','turbo']]")
# a great launch lifts the front wheel
rep("else if(G.rpm>=0.5){ G.boost=1.3; G.msg='GREAT START!';","else if(G.rpm>=0.5){ G.boost=1.3; G.autoWh=0.8; G.msg='GREAT START!';")
# ---- the riding model: wheelie and turbo ----
rep("    G.prevUp=up;\n    G.time-=dt; G.lap+=dt; G.score+=G.speed*dt*0.5;",
"""    G.prevUp=up;
    // WHEELIE: hold X (or LB) with the throttle open. The longer you hold it, the more points when the front comes down;
    // hold it at the balance point too long and you loop it. You can't steer much with the front wheel in the air.
    const wantW=(I.wheelie||I.padWh||G.autoWh>0)&&up&&sp>0.12&&!(G.overheat>0); if(G.autoWh>0) G.autoWh-=dt;
    if(wantW){ G.wheelie=Math.min(1,(G.wheelie||0)+dt*((G.wheelie||0)>0.7?0.45:1.6)); G.whT=(G.whT||0)+dt; if(G.wheelie>=1){ G.whOver=(G.whOver||0)+dt; if(G.whOver>1.1){ G.wheelie=0; G.whT=0; G.whOver=0; startWreck('flip',G.x>0?-1:1); G.msg='LOOPED IT!'; } } else G.whOver=0; }
    else if((G.wheelie||0)>0){ G.wheelie=Math.max(0,G.wheelie-dt*2.6); G.whOver=0; if(G.wheelie===0){ if(G.whT>0.7){ const pts=Math.floor(G.whT*sp*8)*5000; G.score+=pts; G.msg='WHEELIE +'+pts; G.msgCol=LIME; G.msgT=1.4; G.sub=''; sfx('check'); } G.whT=0; sfx('bump'); } }
    if(G.wheelie>0.1){ G.x-=G.steer*dx*0.65*G.wheelie; G.x-=dx*sp*pSeg.curve*centrifugal*0.4*G.wheelie; G.score+=G.speed*dt*G.wheelie; }
    // TURBO: hold Z (or RB) once you're flat out for extra top speed. It heats the engine; let it cool or it overheats and you lose power for a while.
    G.turboOn=false; if(G.overheat>0){ G.overheat-=dt; if(G.speed>maxSpeed*0.7) G.speed-=maxSpeed*0.35*dt; G.heat=Math.max(0,G.heat-dt/3.5); }
    else if((I.turbo||I.padTurbo)&&up&&sp>0.85){ G.turboOn=true; G.heat=(G.heat||0)+dt/5.5; G.speed+=accel*0.55*dt; if(G.heat>=1){ G.heat=1; G.overheat=3; G.msg='OVERHEAT!'; G.msgCol=r=>['#ffe0e0','#ffa0a0','#ff6060','#ff3030','#e01010','#c00000','#900000'][r]; G.msgT=1.6; G.sub=''; sfx('crash'); } }
    else G.heat=Math.max(0,(G.heat||0)-dt/7);
    if(G.speed>maxSpeed&&!G.turboOn) G.speed=Math.max(maxSpeed,G.speed-maxSpeed*0.22*dt);
    G.time-=dt; G.lap+=dt; G.score+=G.speed*dt*0.5;""")
rep("G.x=clamp(G.x,-3,3); G.speed=clamp(G.speed,0,maxSpeed);","G.x=clamp(G.x,-3,3); G.speed=clamp(G.speed,0,maxSpeed*1.16); if(G.wreck||G.state!=='play'){ G.wheelie=Math.max(0,(G.wheelie||0)-1/30); G.turboOn=false; }")
rep("function startWreck(type,dir){","function startWreck(type,dir){ G.wheelie=0; G.whT=0; G.turboOn=false;")
# reset per game
rep("const G={state:'title'","const RESET_BIKE=()=>{ G.wheelie=0; G.whT=0; G.whOver=0; G.heat=0; G.overheat=0; G.turboOn=false; G.autoWh=0; };\nconst G={state:'title'")
# ---- HUD: mph, 6 gears, turbo heat and wheelie meter ----
rep("const mph=Math.round(G.speed/maxSpeed*125)","const mph=Math.round(G.speed/maxSpeed*172)")
rep("const gearOf=s=>{ const p=s/maxSpeed; return p<0.02?1:p<0.2?1:p<0.38?2:p<0.56?3:p<0.76?4:5; };","const gearOf=s=>{ const p=s/maxSpeed; return p<0.17?1:p<0.32?2:p<0.47?3:p<0.62?4:p<0.8?5:6; };")
rep("const lo=[0,0,0.2,0.38,0.56,0.76][gear], hi=[0,0.2,0.38,0.56,0.76,1.05][gear];","const lo=[0,0,0.17,0.32,0.47,0.62,0.8][gear], hi=[0,0.17,0.32,0.47,0.62,0.8,1.18][gear];")
rep("const f=G.state==='title'?0:45+r2*(G.state==='ready'?190:110)+gear*6, ff=f||30;","const f=G.state==='title'?0:(70+r2*(G.state==='ready'?300:190)+gear*9)*(G.turboOn?1.08:1), ff=f||30;")
rep("  text(ctx,'GEAR',62*P,H-16*P,CYAN); text(ctx,String(gearOf(G.speed)),90*P,H-16*P,'#ffffff');",
"""  text(ctx,'GEAR',62*P,H-16*P,CYAN); text(ctx,String(gearOf(G.speed)),90*P,H-16*P,'#ffffff');
  // turbo heat gauge and wheelie timer
  { const x=6*P, y=H-44*P, hb=G.heat||0, oh=G.overheat>0; R(ctx,x,y,104*P,10*P,'#000000a0'); text(ctx,'TURBO',x+2*P,y+2*P,oh?((performance.now()/150|0)%2?'#ff3030':'#ffffff'):G.turboOn?GOLD:CYAN,PX);
    for(let i=0;i<14;i++){ const on=i<Math.round(hb*14); R(ctx,x+34*P+i*5*P,y+2*P,4*P,6*P,on?(i<8?'#40c8f8':i<11?'#f0e020':'#f03020'):'#303040'); } }
  if((G.wheelie||0)>0.1&&G.state==='play'){ const s2='WHEELIE '+(G.whT||0).toFixed(1); text(ctx,s2,6*P,H-60*P,(G.whOver>0&&(performance.now()/120|0)%2)?'#ff4040':LIME,2*P); }
""")
rep("ctext('ARROWS STEER - UP ACCELERATE - DOWN BRAKE',H-18*PX,'#e8d0ff',PX);","ctext('ARROWS STEER - UP GAS - DOWN BRAKE - X WHEELIE - Z TURBO',H-18*PX,'#e8d0ff',PX);")
open(OUT,'w').write(s); print('part2 ok',len(s))

# ================== part 3: new music, stage reset ==================
s=open(OUT).read()
rep("function startStage(i,score){ resetCars();","function startStage(i,score){ RESET_BIKE(); resetCars();")
rep("const BPM=152,","const BPM=160,")
L=s.split('\n')
a=find('// ---------- "Wedge Runner" theme'); b=find('const ORDER=')
L[a:b]=rd('music.js').split('\n')
a=find('// each stage plays the same theme'); b=find('];',a)
L[a:b+1]=rd('music_mv.js').split('\n')
s='\n'.join(L)
open(OUT,'w').write(s); print('part3 ok',len(s))

# ================== part 4: coming off the bike, ending text, timing ==================
s=open(OUT).read()
rep("const ROLL=Array.from({length:12},(_,i)=>Object.assign(C3.render(crashModel(0),0.3,",
    "const RIDER_ROLL=Array.from({length:12},(_,i)=>C3.render(bikeModel(Object.assign({riderOnly:1},PLAYER_BIKE)),0.9,{f:BIKEF*0.85,roll:i/12*Math.PI*2,noShadow:1}));\nconst ROLL=Array.from({length:12},(_,i)=>Object.assign(C3.render(bikeModel(Object.assign({noRider:1},PLAYER_BIKE)),0.3,")
rep("const cx0=Math.round(W/2-ci.ax+shake), cy0=Math.round(gnd-ci.ay-w.lift); ctx.drawImage(ci,cx0,cy0); drawCrashHeads(ci,cx0,cy0); }",
"""const cx0=Math.round(W/2-ci.ax+shake), cy0=Math.round(gnd-ci.ay-w.lift); ctx.drawImage(ci,cx0,cy0);
    if(w.type==='flip'){ // the rider is thrown clear: tumbles through the air, then slides along the road
      const rt=w.t, air=Math.max(0,560*rt-620*rt*rt), slide=Math.min(1,rt/1.6), k=1-0.3*slide, rx=W/2+shake+w.dir*(30+slide*170), ry=gnd-8-air;
      const ri=RIDER_ROLL[air>0?Math.floor(rt*14)%12:(w.dir>0?3:9)]; ctx.fillStyle='rgba(0,0,0,0.35)'; ctx.beginPath(); ctx.ellipse(rx,gnd-4,40*k,6*k,0,0,Math.PI*2); ctx.fill();
      ctx.imageSmoothingEnabled=true; ctx.drawImage(ri,Math.round(rx-ri.ax*k),Math.round(ry-ri.height*k*0.7),Math.round(ri.width*k),Math.round(ri.height*k)); ctx.imageSmoothingEnabled=false;
      if(air<=0&&rt<2.2&&Math.random()<0.6) (G.smoke=G.smoke||[]).push({x:rx-W/2+(Math.random()-0.5)*30,y:0,r:5+Math.random()*6,a:0.4,vx:(Math.random()-0.5)*30,vy:-15-Math.random()*20}); } }""")
rep("endBanner('A PERFECT DRIVE!','SUNSET BEACH - '","endBanner('A PERFECT RIDE!','JOURNEY\\'S END - '")
rep("ctext('BEST DRIVERS',64,GOLD,3)","ctext('BEST RIDERS',64,GOLD,3)")
rep("const EXT=[0,36,32,39,46];","const EXT=[0,38,32,39,46];")
open(OUT,'w').write(s); print('part4 ok',len(s))
s=open(OUT).read()
rep("else if(up&&sp<thr+0.03) G.speed+=accel*dt*(1.15-sp*0.5)","else if(up&&sp<thr+0.03+(G.turboOn?0.16:0)) G.speed+=accel*dt*(1.15-Math.min(1,sp)*0.5)")
open(OUT,'w').write(s); print('part5 ok')
s=open(OUT).read()
rep("HERO=heroCar(3.85)","HERO=heroCar(0.75)",0)
rep("renderBike(PLAYER_BIKE,0,0,3.85,850,{pitch:0.14}),{yaw:3.85,roll:0})","renderBike(PLAYER_BIKE,-0.2,0,0.75,850,{pitch:0.14}),{yaw:0.75,roll:0})")
rep("ctext('NEW BEST DRIVER!'","ctext('NEW BEST RIDER!'")
rep("ctext('ARROWS STEER - UP GAS - DOWN BRAKE - X WHEELIE - Z TURBO',","ctext('ARROWS RIDE - X WHEELIE - Z TURBO',")
open(OUT,'w').write(s); print('part6 ok')

# ================== part 7: three bikes and a bike-select screen ==================
s=open(OUT).read()
L=s.split('\n')
a=find('const TR7W=BIKESET()'); L[a]="let TR7W, TR7, TR7PW, BIKEWH;"
a=find('const crashModel='); L[a]="const crashModel=(side)=>{ const m=bikeModel(CUR.o); return side?poseBike(m,1.3,0):m; };"
a=find('const SPIN=Array.from'); L[a]="let SPIN;"
a=find('const RIDER_ROLL='); L[a]="let RIDER_ROLL;"
a=find('const ROLL=Array.from'); L[a]="let ROLL;"
a=find('// ---------- main loop ----------'); L[a:a]=rd('select.js').split('\n')
a=find("if(Q.get('dbg'))"); L[a:a]=["applyBike(BIKE_I);"]
s='\n'.join(L)
# start flow: title -> select -> race
rep("function newGame(){ musicFadeIn();","function newGame(){ if(G.state!=='select'){ toSelect(); return; } applyBike(G.selPick); musicFadeIn();")
rep("if(G.state==='title') newGame(); else if(G.state==='timeup'||(G.state==='goal'","if(G.state==='title'||G.state==='select') newGame(); else if(G.state==='timeup'||(G.state==='goal'")
rep("out.addEventListener('pointerdown',()=>{","out.addEventListener('pointerdown',(ev)=>{")
rep("if(G.state==='initials'){ iniConfirm(); return; } if(G.state==='title') newGame(); else if(G.state==='timeup'||G.state==='goal'&&","if(G.state==='initials'){ iniConfirm(); return; } if(G.state==='select'){ selectTap(ev); return; } if(G.state==='title') newGame(); else if(G.state==='timeup'||G.state==='goal'&&")
rep("  if(G.state==='paused') return;\n  if(G.state==='ready'){",
"""  if(G.state==='select'){ const L=I.left||(I.padSteer||0)<-0.5, Rr=I.right||(I.padSteer||0)>0.5; G.selT+=dt;
    if((L||Rr)&&!G.selHeld){ G.selPick=(G.selPick+(Rr?1:-1)+PBIKES.length)%PBIKES.length; sfx('beep'); } G.selHeld=L||Rr;
    G.pos=(G.pos+dt*maxSpeed*0.3)%((goalSeg-100)*segLen); G.speed=maxSpeed*0.3; updateCars(dt); return; }
  if(G.state==='paused') return;
  if(G.state==='ready'){""")
rep("else drawTitle(); } else { hud(G);","else drawTitle(); } else if(G.state==='select') drawSelect(); else { hud(G);")
# keep the player's bike off screen on the select screen
rep("else if(!(G.respawn>0&&Math.floor(G.respawn*10)%2)){","else if(G.state!=='select'&&!(G.respawn>0&&Math.floor(G.respawn*10)%2)){")
# heroes use the chosen bike
rep("renderBike(PLAYER_BIKE,0,0,yaw,900,{pitch:0.16})","renderBike(CUR.o,0,0,yaw,900,{pitch:0.16})")
rep("renderBike(PLAYER_BIKE,-0.2,0,0.75,850,{pitch:0.14})","renderBike(CUR.o,-0.2,0,0.75,850,{pitch:0.14})")
rep("renderBike(PLAYER_BIKE,0,0,yaw,f*1.7,{pitch:0.13})","renderBike(CUR.o,0,0,yaw,f*1.7,{pitch:0.13})")
# ---- each bike rides differently ----
rep("G.x+=G.steer*dx;","G.x+=G.steer*dx*CUR.steer;")
rep("G.x-=Math.sign(pSeg.curve)*over*D.slide*","G.x-=Math.sign(pSeg.curve)*over*D.slide/CUR.grip*")
rep("else if(up&&sp<thr+0.03+(G.turboOn?0.16:0)) G.speed+=accel*dt*(1.15-Math.min(1,sp)*0.5)","else if(up&&sp<(thr+0.03)*CUR.top+(G.turboOn?CUR.turbo-1:0)) G.speed+=accel*CUR.accel*dt*(1.15-Math.min(1,sp)*0.5)")
rep("G.wheelie=Math.min(1,(G.wheelie||0)+dt*((G.wheelie||0)>0.7?0.45:1.6));","G.wheelie=Math.min(1,(G.wheelie||0)+dt*CUR.whRate*((G.wheelie||0)>0.7?0.45:1.6));")
rep("if(G.whOver>1.1){","if(G.whOver>1.1*CUR.whBal){")
rep("G.heat=(G.heat||0)+dt/5.5;","G.heat=(G.heat||0)+dt/5.5*CUR.heat;")
rep("if(G.speed>maxSpeed&&!G.turboOn) G.speed=Math.max(maxSpeed,G.speed-maxSpeed*0.22*dt);","if(G.speed>maxSpeed*CUR.top&&!G.turboOn) G.speed=Math.max(maxSpeed*CUR.top,G.speed-maxSpeed*0.22*dt);")
rep("G.speed=clamp(G.speed,0,maxSpeed*1.16);","G.speed=clamp(G.speed,0,maxSpeed*CUR.turbo);")
rep("if((G.x<-1||G.x>1)&&G.speed>offRoadLimit*(DIFF[DIF].offroad>1.5?0.8:1)) G.speed+=offRoadDecel*DIFF[DIF].offroad*dt;",
    "if((G.x<-1||G.x>1)&&G.speed>offRoadLimit*CUR.offLimit*(DIFF[DIF].offroad>1.5?0.8:1)) G.speed+=offRoadDecel*DIFF[DIF].offroad*CUR.offroad*dt;")
rep("if(cl>0.6){ startWreck('flip',dir);","if(cl>0.6*CUR.tough){ startWreck('flip',dir);")
rep("else if(cl>0.35){ startWreck('spin',dir);","else if(cl>0.35*CUR.tough){ startWreck('spin',dir);")
# the off-road dust is a scrambler's natural habitat: less bounce
rep("const bounce=(Math.abs(G.x)>1&&G.speed>500)?Math.round(Math.random()*2*PX):0;","const bounce=(Math.abs(G.x)>1&&G.speed>500)?Math.round(Math.random()*(CUR.key==='scrambler'?1:2)*PX):0;")
# HUD: show which bike
rep("  text(ctx,'GEAR',62*P,H-16*P,CYAN);","  text(ctx,CUR.name,8*P,H-70*P,'#ffffff',P);\n  text(ctx,'GEAR',62*P,H-16*P,CYAN);")
open(OUT,'w').write(s); print('part7 ok',len(s))

s=open(OUT).read()
import base64
rep("@@SPLASH_DATA@@","data:image/jpeg;base64,"+base64.b64encode(open(os.path.join(HERE,'assets','splash_1280.jpg'),'rb').read()).decode())
open(OUT,'w').write(s); print('part8 ok',len(s))
# ---- part 9: stronger horizon tilt in bends (Steve), pivot nearer the middle and zoom just enough to hide the corners
s=open(OUT).read()
rep("clamp(-pSeg.curve*0.015*(G.speed/maxSpeed),-0.075,0.075)","clamp(-pSeg.curve*0.034*(G.speed/maxSpeed),-0.17,0.17)")
rep("const a=G.tilt, k=1+Math.abs(a)*1.6; octx.fillStyle='#000'; octx.fillRect(0,0,W*2,H*2); octx.save(); octx.translate(W,H*2*0.78); octx.rotate(a); octx.scale(k,k); octx.imageSmoothingEnabled=false; octx.drawImage(TILTC,-W,-H*2*0.78,W*2,H*2);",
    "const a=G.tilt, PV=0.6, py=H*2*PV, ca=Math.cos(a), sa=Math.sin(a); let k=1; for(const [cx,cy] of [[0,0],[W*2,0],[0,H*2],[W*2,H*2]]){ const dx=cx-W, dy=cy-py, x=dx*ca+dy*sa, y=-dx*sa+dy*ca; k=Math.max(k,Math.abs(x)/W,y<0?-y/py:y/(H*2-py)); } k*=1.01; octx.fillStyle='#000'; octx.fillRect(0,0,W*2,H*2); octx.save(); octx.translate(W,py); octx.rotate(a); octx.scale(k,k); octx.imageSmoothingEnabled=false; octx.drawImage(TILTC,-W,-py,W*2,H*2);")
open(OUT,'w').write(s); print('part9 ok')
# ---- part 10: player bike drawn at full output resolution (2x) for sharper detail (Steve: better quality bikes)
s=open(OUT).read()
a=s.index('// ---------- tiny flat-shaded 3D renderer'); b=s.index('\n})();',a)+len('\n})();'); s=s[:a]+rd('c3.js').rstrip('\n')+s[b:]
rep("const ctx=scr.getContext('2d'); ctx.imageSmoothingEnabled=false;","const ctx=scr.getContext('2d'); ctx.imageSmoothingEnabled=false;\nconst UNDER=document.createElement('canvas'); UNDER.width=W; UNDER.height=H;")
rep("""  else if(G.state!=='select'&&!(G.respawn>0&&Math.floor(G.respawn*10)%2)){
    ctx.drawImage(img,Math.round(W/2-img.ax+shake),Math.round(H-3*PX-img.height-bounce));""",
"""  else if(G.state!=='select'&&!(G.respawn>0&&Math.floor(G.respawn*10)%2)){
    if(img.hi&&HIRES_BIKE){ const ug=UNDER.getContext('2d'); ug.clearRect(0,0,W,H); ug.drawImage(scr,0,0); ctx.clearRect(0,0,W,H); G.hiBike={img:img.hi,x:Math.round(W/2-img.ax+shake),y:Math.round(H-3*PX-img.height-bounce)}; }
    else ctx.drawImage(img,Math.round(W/2-img.ax+shake),Math.round(H-3*PX-img.height-bounce));""")
rep("function present(){\n  octx.globalCompositeOperation='source-over';",
"""let HIRES_BIKE=true;
function present(){
  octx.globalCompositeOperation='source-over'; const HB=G.hiBike; G.hiBike=null;
  const drawScr=()=>{ if(HB){ octx.drawImage(UNDER,0,0,W*2,H*2); octx.imageSmoothingEnabled=true; octx.drawImage(HB.img,HB.x*2,HB.y*2); octx.imageSmoothingEnabled=false; } octx.drawImage(scr,0,0,W*2,H*2); };""")
rep("octx.drawImage(TILTC,-W,-py,W*2,H*2); octx.restore(); octx.drawImage(scr,0,0,W*2,H*2);","octx.drawImage(TILTC,-W,-py,W*2,H*2); octx.restore(); drawScr();")
rep("""  octx.drawImage(scr,0,0,W*2,H*2);
  if(!scanlines) return;
  octx.globalCompositeOperation='lighter'; octx.globalAlpha=0.28; octx.filter='blur(3px)'; octx.drawImage(scr,0,0,W*2,H*2);""",
"""  drawScr();
  if(!scanlines) return;
  octx.globalCompositeOperation='lighter'; octx.globalAlpha=0.28; octx.filter='blur(3px)'; octx.drawImage(HB?out:scr,0,0,W*2,H*2);""")
open(OUT,'w').write(s); print('part10 ok')
# ---- part 11: the bike leans only when the rider steers, not ahead of a bend (Steve)
s=open(OUT).read()
rep("G.yaw=lerp(G.yaw||0,(G.state==='play'?G.steer*1.6:0)+clamp(pSeg.curve*G.speed/maxSpeed*0.55,-2.2,2.2),0.12);",
    "G.yaw=lerp(G.yaw||0,(G.state==='play'?G.steer*2.6*(0.35+0.65*Math.min(1,G.speed/maxSpeed)):0)+clamp(pSeg.curve*G.speed/maxSpeed*0.1,-0.45,0.45),0.12);")
open(OUT,'w').write(s); print('part11 ok')
# ---- part 12: over hill crests the horizon drops and the sky picture left a gap at the top (old HUD pixels showed through with tilt on): fill it with the sky's top row
s=open(OUT).read()
# same fix as Wedge Runner: paint the stage's top sky colour first
rep("function drawBackground(offset,horizon){ const s=segOf(G.pos+playerZ); drawBG1(s.bi,offset,horizon);",
    "function drawBackground(offset,horizon){ const s=segOf(G.pos+playerZ);\n  // the sky picture is H tall and hangs from the horizon; over a crest the horizon drops below mid-screen, so paint the top colour first\n  // (otherwise the top strip keeps the last frame: with horizon tilt on it showed black with a ghost of the TIME digits)\n  R(ctx,0,0,W,H,STAGES[s.bi].th.sky[0]); drawBG1(s.bi,offset,horizon);")
open(OUT,'w').write(s); print('part12 ok')
# ---- part 13: turbo removed (Steve); brake too hard at speed and the back wheel locks and steps out
s=open(OUT).read()
rep("leaning into bends, pulling wheelies and using turbo to be","leaning into bends, pulling wheelies and braking hard enough to lock the back wheel to be")
rep("#tw::after{content:'WHEELIE'}#tt::after{content:'TURBO'}","#tw::after{content:'WHEELIE'}#tt{display:none!important}")
rep(" &middot; X wheelie &middot; Z turbo &middot;"," &middot; X wheelie &middot;")
rep("ctext('ARROWS RIDE - X WHEELIE - Z TURBO',","ctext('ARROWS RIDE - X WHEELIE',")
rep("text(ctx,'X WHEELIE  Z TURBO',10,H-14,'#e8e0ff',1);","text(ctx,'X WHEELIE',10,H-14,'#e8e0ff',1);")
rep("const KEYS={KeyX:'wheelie',KeyZ:'turbo',","const KEYS={KeyX:'wheelie',")
rep("I.padTurbo=!!(p.buttons[5]?.pressed||p.buttons[3]?.pressed);","I.padTurbo=false;")
rep("let TR7W, TR7, TR7PW, BIKEWH;","let TR7W, TR7, TR7PW, BIKEWH, SKIDF;")
# HUD: the turbo heat gauge goes; a REAR LOCKED warning flashes while skidding
a=s.index("  // turbo heat gauge and wheelie timer"); b=s.index("  if((G.wheelie||0)>0.1&&G.state==='play')",a)
s=s[:a]+"  // rear wheel locked warning and wheelie timer\n  if((G.skid||0)>0.3&&G.state==='play'&&(performance.now()/140|0)%2) text(ctx,'REAR LOCKED',6*P,H-44*P,'#ff5040',2*P);\n"+s[b:]
rep("else if((I.turbo||I.padTurbo)&&up&&sp>0.85){","else if(false){")
rep("G.speed=clamp(G.speed,0,maxSpeed*CUR.turbo);","G.speed=clamp(G.speed,0,maxSpeed*CUR.top*1.02);")
# skid physics
rep("    if(G.spin>0&&up) for(let k=0;k<2;k++) G.smoke.push(",
"""    // REAR WHEEL LOCK: hold the brake hard above ~60% speed and the back wheel locks; the tail steps out, braking gets worse,
    // and if you keep it locked too long at speed you lose the rear and go down. Brake in shorter dabs to avoid it.
    { const locked=(G.skid||0)>0, hard=brk>0.6&&sp>(locked?0.3:0.62)&&!((G.wheelie||0)>0.1); G.lockT=hard?(G.lockT||0)+dt:0;
      if(G.lockT>0.18*CUR.brakes){ if(!((G.skid||0)>0)){ G.skidSide=G.steer||(Math.random()<0.5?-1:1); G.skidT=0; sfx('screech',0.7); } G.skid=Math.min(1,(G.skid||0)+dt*3.2); }
      else G.skid=Math.max(0,(G.skid||0)-dt*2.4);
      if(G.skid>0){ G.skidT+=dt; G.speed-=breaking*brk*dt*0.4*G.skid; G.x+=G.skidSide*G.skid*dx*0.22*(1+0.6*Math.sin(G.skidT*8)); G.score=Math.max(0,G.score);
        if(Math.random()<0.8*G.skid) G.smoke.push({x:(Math.random()-0.5)*20-G.skidSide*G.skid*14,y:0,r:6+Math.random()*7,a:0.5,vx:(Math.random()-0.5)*40-G.skidSide*30,vy:-15-Math.random()*25});
        if(G.skid>=1&&sp>0.5&&G.skidT>0.75*CUR.brakes){ G.skid=0; G.lockT=0; startWreck('spin',G.skidSide); G.msg='LOST THE REAR!'; G.msgCol=r=>['#ffe0e0','#ffa0a0','#ff6060','#ff3030','#e01010','#c00000'][r]; G.msgT=1.6; G.sub=''; } } }
    if(G.spin>0&&up) for(let k=0;k<2;k++) G.smoke.push(""")
rep("const RESET_BIKE=()=>{ G.wheelie=0;","const RESET_BIKE=()=>{ G.skid=0; G.lockT=0; G.wheelie=0;")
rep("function startWreck(type,dir){ G.wheelie=0;","function startWreck(type,dir){ G.skid=0; G.lockT=0; G.wheelie=0;")
# skid sound: locked rear squeals
rep("const skid=G.wreck&&G.wreck.type==='spin'?0:","const skid=G.wreck&&G.wreck.type==='spin'?0:(G.state==='play'&&(G.skid||0)>0.05)?0.06+0.12*G.skid:")
# skid sprite: tail swung out, fishtailing between two amounts
rep("img=wh>0.08?BIKEWH[","img=(G.skid||0)>0.25&&SKIDF?SKIDF[G.skidSide>0?1:0][(G.skid>0.75&&Math.sin(G.skidT*8)>-0.3)?1:0]:wh>0.08?BIKEWH[")
open(OUT,'w').write(s); print('part13 ok')
