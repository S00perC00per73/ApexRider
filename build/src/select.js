// ---------- choose your bike ----------
let BIKE_I=0; try{ const v=+localStorage.getItem('apex-bike'); if(v>=0&&v<PBIKES.length) BIKE_I=v|0; }catch(e){}
let CUR=PBIKES[BIKE_I]; const BIKE_SPR={};
function applyBike(i){ BIKE_I=i; CUR=PBIKES[i]; const o=CUR.o;
  const S=BIKE_SPR[i]||(BIKE_SPR[i]={ W:BIKESET(o), WH:BIKEWHSET(o), SK:BIKESKIDSET(o),
    SPIN:Array.from({length:16},(_,k)=>Object.assign(C3.render(poseBike(bikeModel(o),1.3,0),k/16*Math.PI*2,{f:BIKEF*0.85,sw:0.5,sl:0.7}),{yaw:k/16*Math.PI*2,roll:0})),
    RR:Array.from({length:12},(_,k)=>C3.render(bikeModel(Object.assign({riderOnly:1},o)),0.9,{f:BIKEF*0.85,roll:k/12*Math.PI*2,noShadow:1})),
    ROLL:Array.from({length:12},(_,k)=>Object.assign(C3.render(bikeModel(Object.assign({noRider:1},o)),0.3,{f:BIKEF*0.85,roll:k/12*Math.PI*2,noShadow:1}),{yaw:0.3,roll:k/12*Math.PI*2})) });
  TR7W=S.W; TR7=TR7W[0]; TR7PW=TR7W; BIKEWH=S.WH; SKIDF=S.SK; SPIN=S.SPIN; RIDER_ROLL=S.RR; ROLL=S.ROLL;
  HERO=null; DIGI=null; for(const k in ENDCAR) delete ENDCAR[k];
  try{ localStorage.setItem('apex-bike',String(i)); }catch(e){} }
const SEL_HERO={};
function selHero(i){ return SEL_HERO[i]||(SEL_HERO[i]=renderBike(PBIKES[i].o,-0.18,0,0.72,300,{pitch:0.14})); }
function toSelect(){ G.state='select'; G.selT=0; G.selHeld=true; G.selPick=BIKE_I; }
function selectTap(ev){ const r=out.getBoundingClientRect(), x=(ev.clientX-r.left)/r.width*W, k=clamp(Math.floor(x/(W/PBIKES.length)),0,PBIKES.length-1); if(k===G.selPick) newGame(); else { G.selPick=k; sfx('beep'); } }
function drawSelect(){ R(ctx,0,0,W,H,'#08041ac0'); ctext('CHOOSE YOUR BIKE',18,GOLD,3);
  const NB=PBIKES.length, cw=W/NB; for(let i=0;i<NB;i++){ const B=PBIKES[i], x0=i*cw, on=i===G.selPick, im=selHero(i);
    if(on){ R(ctx,x0+6,52,cw-12,H-100,'#ffffff18'); ctx.strokeStyle=(performance.now()/250|0)%2?'#ffd040':'#ff8a10'; ctx.lineWidth=3; ctx.strokeRect(x0+6,52,cw-12,H-100); }
    const sc=Math.min(1,(cw-30)/im.width), bob=on?Math.sin(performance.now()/180)*2:0; ctx.imageSmoothingEnabled=true; ctx.drawImage(im,Math.round(x0+cw/2-im.width*sc/2),Math.round(196-im.height*sc+bob),Math.round(im.width*sc),Math.round(im.height*sc)); ctx.imageSmoothingEnabled=false;
    const nm=B.name; text(ctx,nm,Math.round(x0+cw/2-tw(nm,2)/2),206,on?GOLD:'#ffffff',2); const words=B.note.split(' '), lines=[]; let ln=''; for(const w of words){ if(ln&&(ln+' '+w).length>24){ lines.push(ln); ln=w; } else ln=ln?ln+' '+w:w; } lines.push(ln); lines.forEach((l,j)=>text(ctx,l,Math.round(x0+cw/2-tw(l,1)/2),226+j*10,on?'#ffe8ff':'#a8a0c0',1));
    let y=256; for(const [k,v] of Object.entries(B.bars)){ text(ctx,k,x0+12,y,CYAN,1); for(let j=0;j<5;j++) R(ctx,x0+66+j*17,y-1,14,8,j<v?(on?['#40e040','#80e030','#d0e020','#f0b020','#f06020'][j]:'#8a8aa0'):'#2a2a3a'); y+=17; } }
  if((performance.now()/500|0)%2) ctext('LEFT/RIGHT TO CHOOSE - ENTER TO RIDE',H-38,'#ffffff',2); }
