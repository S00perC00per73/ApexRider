// ---------- tiny flat-shaded 3D renderer for pre-rendered car sprites ----------
// Car space: x right, y up, z forward (metres). Camera sits behind and above, like the game camera.
const C3 = (() => {
  const hex = h => h[0]==='#'?[parseInt(h.slice(1,3),16), parseInt(h.slice(3,5),16), parseInt(h.slice(5,7),16)]:h.match(/[\d.]+/g).slice(0,3).map(Number);
  const shadeCol = (h, k, a=1) => { const [r,g,b]=hex(h); const f=v=>Math.max(0,Math.min(255,Math.round(v*k))); return a<1?`rgba(${f(r)},${f(g)},${f(b)},${a})`:`rgb(${f(r)},${f(g)},${f(b)})`; };
  const sub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]], cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]], dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
  const norm=a=>{ const l=Math.hypot(a[0],a[1],a[2])||1; return [a[0]/l,a[1]/l,a[2]/l]; };
  const LIGHT=norm([-0.45,0.85,-0.55]); let STRUT_N=8;

  // A model is a list of parts: {pts:[[x,y,z]...], col, ref:[x,y,z] (a point inside, to orient the normal), alpha, gloss, inner, text}
  function Model(){ this.faces=[]; this.balls=[]; }
  Model.prototype.face=function(pts,col,ref,o={}){ this.faces.push(Object.assign({pts,col,ref},o)); return this; };
  Model.prototype.box=function(x0,x1,y0,y1,z0,z1,col,o={}){ const c=[(x0+x1)/2,(y0+y1)/2,(z0+z1)/2];
    const P=(x,y,z)=>[x,y,z];
    this.face([P(x0,y0,z0),P(x1,y0,z0),P(x1,y1,z0),P(x0,y1,z0)],o.back||col,c,o);
    this.face([P(x0,y0,z1),P(x1,y0,z1),P(x1,y1,z1),P(x0,y1,z1)],o.front||col,c,o);
    this.face([P(x0,y1,z0),P(x1,y1,z0),P(x1,y1,z1),P(x0,y1,z1)],o.top||col,c,o);
    this.face([P(x0,y0,z0),P(x1,y0,z0),P(x1,y0,z1),P(x0,y0,z1)],col,c,o);
    this.face([P(x0,y0,z0),P(x0,y1,z0),P(x0,y1,z1),P(x0,y0,z1)],o.side||col,c,o);
    this.face([P(x1,y0,z0),P(x1,y1,z0),P(x1,y1,z1),P(x1,y0,z1)],o.side||col,c,o);
    return this; };
  // rounded box: chamfered octagon profile, tapered ends
  Model.prototype.rbox=function(x0,x1,y0,y1,z0,z1,col,c=0.03,o={}){ c=Math.min(c,(y1-y0)/2.2,(z1-z0)/2.2,(x1-x0)/2.2); const ref=[(x0+x1)/2,(y0+y1)/2,(z0+z1)/2];
    const prof=(k)=>{ const Y0=y0+k,Y1=y1-k,Z0=z0+k,Z1=z1-k,cc=Math.max(0.001,c-k*0.5); return [[Y0+cc,Z0],[Y1-cc,Z0],[Y1,Z0+cc],[Y1,Z1-cc],[Y1-cc,Z1],[Y0+cc,Z1],[Y0,Z1-cc],[Y0,Z0+cc]]; };
    const xs=[[x0,c*0.7],[x0+c,0],[x1-c,0],[x1,c*0.7]]; const P=xs.map(([x,k])=>prof(k).map(([y,z])=>[x,y,z]));
    for(let i=0;i<3;i++) for(let j=0;j<8;j++){ const jj=(j+1)%8; const yz=P[i][j]; const isTop=P[i][j][1]>=y1-1e-6&&P[i][jj][1]>=y1-1e-6; this.face([P[i][j],P[i][jj],P[i+1][jj],P[i+1][j]], isTop&&o.top?o.top:col, ref, o); }
    this.face(P[0],col,ref,o); this.face(P[3],col,ref,o); return this; };
  // a square-section bar between two points (raked pillars and the like)
  Model.prototype.strut=function(a,b,w,col,o={}){ const d=norm(sub(b,a)); let u=norm(cross(d,[0,1,0])); if(!isFinite(u[0])||Math.hypot(...cross(d,[0,1,0]))<1e-6) u=[1,0,0]; const v=norm(cross(u,d));
    const N=STRUT_N, sq=o.sq||1, ring=(p,h)=>Array.from({length:N},(_,k)=>{ const t=(k+0.5)/N*Math.PI*2, i=Math.cos(t)*1.0824*sq, j=Math.sin(t)*1.0824; return [p[0]+(u[0]*i+v[0]*j)*h,p[1]+(u[1]*i+v[1]*j)*h,p[2]+(u[2]*i+v[2]*j)*h]; });
    const A=ring(a,w/2),B=ring(b,(o.w2??w)/2), c=[(a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2];
    for(let i=0;i<N;i++){ const j=(i+1)%N; this.face([A[i],A[j],B[j],B[i]],col,c,o); } this.face(A,col,a.map((x,k)=>x+(b[k]-x)*0.01),o); this.face(B,col,b.map((x,k)=>x+(a[k]-x)*0.01),o); return this; };
  Model.prototype.mbox=function(xa,xb,y0,y1,z0,z1,col,o){ this.box(xa,xb,y0,y1,z0,z1,col,o); this.box(-xb,-xa,y0,y1,z0,z1,col,o); return this; };
  // loft: stations [{z,yb,yt,wb,wt}] rear -> front
  // rounded cross-section: slightly bulged sides, a radiused shoulder and a crowned top
  function section(st,o){ const yb=st.yb, yt=st.yt, wb=st.wb, wt=st.wt; const h=yt-yb; const r=Math.min(o.rad??0.1,h*0.35,wt*0.4); const cr=o.crown??0.02, bulge=o.bulge??0.03;
    const R=[]; const NS=4, NA=4, NT=4;
    for(let k=0;k<=NS;k++){ const t=k/NS; R.push([wb+(wt-wb)*t+bulge*Math.sin(Math.PI*t)*(1-t*0.3), yb+(yt-r-yb)*t]); }
    for(let k=1;k<=NA;k++){ const a=k/NA*Math.PI/2; R.push([(wt-r)+r*Math.cos(a),(yt-r)+r*Math.sin(a)]); }
    for(let k=1;k<=NT;k++){ const t=k/NT; R.push([(wt-r)*(1-t), yt+cr*Math.sin(t*Math.PI/2)]); }
    const full=[...R.map(([x,y])=>[x,y])]; for(let i=R.length-2;i>=0;i--) full.push([-R[i][0],R[i][1]]);
    return {pts:full, nSide:NS+Math.floor(NA/2), half:R.length-1}; }
  Model.prototype.loft=function(st,o){ const S=o.side, T=o.top;
    if(!o.rim){
      const secs=st.map(x=>section(x,o));
      for(let i=0;i<st.length-1;i++){ const a=st[i], b=st[i+1], A=secs[i].pts, B=secs[i+1].pts, ns=secs[i].nSide, half=secs[i].half; const ym=(a.yb+a.yt+b.yb+b.yt)/4, zm=(a.z+b.z)/2;
        for(let j=0;j<A.length-1;j++){ const fromCentre=Math.min(j,A.length-2-j); const isSide=fromCentre<ns;
          const col=isSide?(typeof S==='function'?S(a,b):S):T; if(!col) continue;
          this.face([[A[j][0],A[j][1],a.z],[A[j+1][0],A[j+1][1],a.z],[B[j+1][0],B[j+1][1],b.z],[B[j][0],B[j][1],b.z]], col, [0,ym,zm], {gloss:o.gloss,lowSide:isSide&&fromCentre<2&&a.yb<0.33&&b.yb<0.33}); } }
      const cap=(i,col,dir,inset)=>{ if(!col) return; const s0=st[i]; const pts=secs[i].pts.map(([x,y])=>[x,y,s0.z]);
        this.face(pts,col,[0,(s0.yb+s0.yt)/2,s0.z-dir]);
        if(inset){ const k=inset.k, cy=(s0.yb+s0.yt)/2; this.face(pts.map(p=>[p[0]*k,cy+(p[1]-cy)*k,s0.z+dir*0.006]),inset.col,[0,cy,s0.z-dir],{gloss:1,bias:-0.01}); } };
      cap(0,o.rear,-1,o.rearInset); cap(st.length-1,o.front,1,o.frontInset);
      return this; }
    for(let i=0;i<st.length-1;i++){ const a=st[i], b=st[i+1]; const ym=(a.yb+a.yt+b.yb+b.yt)/4, zm=(a.z+b.z)/2;
      for(const s of [-1,1]){
        const bl=o.bulge??0.03, m=(p,q)=>p;
        this.face([[s*a.wb,a.yb,a.z],[s*(a.wt+bl),(a.yb+a.yt)/2,a.z],[s*(b.wt+bl),(b.yb+b.yt)/2,b.z],[s*b.wb,b.yb,b.z]], typeof S==='function'?S(a,b):S, [0,ym,zm], {gloss:o.gloss});
        this.face([[s*(a.wt+bl),(a.yb+a.yt)/2,a.z],[s*a.wt,a.yt,a.z],[s*b.wt,b.yt,b.z],[s*(b.wt+bl),(b.yb+b.yt)/2,b.z]], typeof S==='function'?S(a,b):S, [0,ym,zm], {gloss:o.gloss});
        if(o.inner) this.face([[s*(a.wb-0.04),a.yb+0.05,a.z],[s*(a.wt-0.04),a.yt,a.z],[s*(b.wt-0.04),b.yt,b.z],[s*(b.wb-0.04),b.yb+0.05,b.z]], o.inner, [s*2,ym,zm]);
        const rr=o.rim; this.face([[s*a.wt,a.yt,a.z],[s*(a.wt-rr),a.yt+0.015,a.z],[s*(b.wt-rr),b.yt+0.015,b.z],[s*b.wt,b.yt,b.z]], T, [s*(a.wt-rr/2),a.yt-1,zm], {gloss:o.gloss});
      } }
    return this; };
  // wheel rotation phase (0..1 of a tread block), so the sprites can be rendered at a few phases and cycled with speed
  let WPH=0, WPH_C=1.9, WPH_N=16;
  Model.prototype.wheel=function(x,z,r,w,tyre,rim){ const n=WPH_N, s=Math.sign(x), xo=x+s*w/2, xi=x-s*w/2, a0=-WPH*Math.PI*2/(n/2);
    const ring=(xx,rr,y0)=>Array.from({length:n},(_,i)=>{ const a=i/n*Math.PI*2+a0; return [xx,y0+Math.sin(a)*rr,z+Math.cos(a)*rr]; });
    let o;
    if(this.roundTyres){ // rounded tyre profile: sidewall shoulders and a crowned tread, so it looks round from behind too
      const sw=0.84, xm1=x+s*w*0.3, xm2=x-s*w*0.3, A=ring(xo,r*sw,r), B=ring(xm1,r,r), Cc=ring(xm2,r,r), D=ring(xi,r*sw,r); o=A;
      const sh=shadeCol(tyre,1.25);
      for(let i=0;i<n;i++){ const j=(i+1)%n, tc=i%2?tyre:shadeCol(tyre,WPH_C), wo={wheel:[x,r,z,s]};
        this.face([A[i],A[j],B[j],B[i]],sh,[x,r,z],wo); this.face([B[i],B[j],Cc[j],Cc[i]],tc,[x,r,z],wo); this.face([Cc[i],Cc[j],D[j],D[i]],sh,[x,r,z],wo); }
      this.face(A,tyre,[x,r,z],{wheel:[x,r,z,s]}); }
    else { o=ring(xo,r,r); const inn=ring(xi,r,r);
    for(let i=0;i<n;i++){ const j=(i+1)%n; this.face([o[i],o[j],inn[j],inn[i]],i%2?tyre:shadeCol(tyre,WPH_C),[x,r,z],{wheel:[x,r,z,s]}); }
    this.face(o,tyre,[x,r,z],{wheel:[x,r,z,s]}); } this.face(ring(xo+s*0.004,r*0.66,r),rim,[x,r,z],{gloss:1,wheel:[x,r,z,s]});
    for(let k=0;k<4;k++){ const a=a0*2+k*Math.PI/2, P=(rr,da)=>[xo+s*0.006,r+Math.sin(a+da)*rr,z+Math.cos(a+da)*rr];
      this.face([P(r*0.3,-0.32),P(r*0.56,-0.26),P(r*0.56,0.26),P(r*0.3,0.32)],shadeCol(rim,0.4),[x,r,z],{wheel:[x,r,z,s]}); }
    this.face(ring(xo+s*0.008,r*0.22,r),shadeCol(rim,0.55),[x,r,z],{wheel:[x,r,z,s]});
    return this; };
  Model.setWheelPhase=(p,c,n)=>{ WPH=p; WPH_C=c||1.9; WPH_N=n||16; };
  Model.prototype.ball=function(x,y,z,r,col,o={}){ this.balls.push(Object.assign({c:[x,y,z],r,col},o)); return this; };

  // render a model into a canvas at a given yaw (radians, + = car turning right, showing its left side)
  function render(model,yaw,opt){
    const SS=opt.ss||2; const f=opt.f*SS, Wc=Math.round(f*1.6), Hc=Math.round(f*1.1), cam=opt.cam||[0,1.5,-6.4], pitch=opt.pitch??0.11;
    const cy=Math.cos(yaw), sy=Math.sin(yaw), cp=Math.cos(pitch), sp=Math.sin(pitch);
    const rl=opt.roll||0, cr=Math.cos(rl), sr=Math.sin(rl), PV=0.6; // optional barrel roll about the car's long axis (crash frames)
    const rot0=p=>[p[0]*cy+p[2]*sy, p[1], -p[0]*sy+p[2]*cy];
    const rot=rl?p=>rot0([p[0]*cr-(p[1]-PV)*sr, p[0]*sr+(p[1]-PV)*cr+PV, p[2]]):rot0;
    const toCam=p=>{ const q=sub(p,cam); return [q[0], q[1]*cp+q[2]*sp, -q[1]*sp+q[2]*cp]; };
    const o0=toCam([0,0,0]); const ox=Wc/2, oy=Hc*0.75;
    const proj=c=>[ox+f*c[0]/c[2], oy-f*c[1]/c[2]+f*o0[1]/o0[2]];
    const camW=cam;
    const items=[];
    for(const fc of model.faces){ const wp=fc.pts.map(rot); const ref=rot(fc.ref);
      let n=norm(cross(sub(wp[1],wp[0]),sub(wp[2],wp[0]))); const cen=wp.reduce((a,p)=>[a[0]+p[0]/wp.length,a[1]+p[1]/wp.length,a[2]+p[2]/wp.length],[0,0,0]);
      if(dot(n,sub(cen,ref))<0) n=[-n[0],-n[1],-n[2]];
      if(dot(n,sub(camW,cen))<=0) continue; // back-face cull
      const cc=wp.map(toCam); let depth=cc.reduce((a,p)=>a+p[2],0)/cc.length; 
      let k=0.46+0.66*Math.max(0,dot(n,LIGHT)); { const hv=norm([LIGHT[0],LIGHT[1]+1,LIGHT[2]-1]), sp=Math.max(0,dot(n,hv)); k+=fc.gloss?0.42*Math.pow(sp,18)+0.08*Math.pow(sp,3):0.1*Math.pow(sp,8); } if(opt.ao&&!rl){ const yy=fc.pts.reduce((a,p)=>a+p[1],0)/fc.pts.length; k*=0.8+0.2*Math.min(1,Math.max(0,yy/(opt.aoH||1.2))); }
      const DEC={'#c81818':1,'#e07a10':1,'#d8d8d8':1,'#f2cc14':1,'#901010':1,'#e08010':1,'#e02828':1,'#e83030':1,'#f08c18':1}; items.push({type:'f',pts:cc.map(proj),col:shadeCol(fc.col,k,fc.alpha||1),depth:depth+(fc.bias>0?fc.bias:0),layer:rl?(DEC[fc.col]?1:0):fc.lowSide?-2:fc.wheel?(dot(rot([fc.wheel[3],0,0]),sub(camW,rot(fc.wheel)))>0?-1:-3):DEC[fc.col]?(fc.col==='#901010'?2:1.5):(fc.bias<0?1:0),fc,cc});
    }
    for(const b of model.balls){ const c=toCam(rot(b.c)); const p=proj(c); items.push({type:'b',p,r:f*b.r/c[2],b,depth:c[2]-b.r+(b.bias||0)}); }
    items.sort((a,b)=>((a.layer||0)-(b.layer||0))||(b.depth-a.depth));
    const cv=document.createElement('canvas'); cv.width=Wc; cv.height=Hc; const g=cv.getContext('2d');
    // ground shadow
    const sh=[[-0.86,0,-2.05],[0.86,0,-2.05],[0.86,0,2.05],[-0.86,0,2.05]].map(p=>proj(toCam(rot([p[0]*(opt.sw||1),0,p[2]*(opt.sl||1)]))));
    const OL=opt.outline; const shc=document.createElement('canvas'); shc.width=Wc; shc.height=Hc; { const q=shc.getContext('2d'); q.fillStyle='rgba(0,0,0,'+(opt.noShadow?0:(opt.shadow??0.4))+')'; q.filter='blur('+(2*SS)+'px)'; q.beginPath(); sh.forEach((p,i)=>i?q.lineTo(p[0],p[1]+1):q.moveTo(p[0],p[1]+1)); q.closePath(); q.fill(); q.filter='none'; }
    if(!OL) g.drawImage(shc,0,0);
    for(const it of items){
      if(it.type==='f'){ g.fillStyle=it.col; g.strokeStyle=it.col; g.lineWidth=0.7*SS; g.beginPath(); it.pts.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1])); g.closePath(); g.fill(); if(!it.fc.alpha) g.stroke();
        if(it.fc.text){ const [a,b,,d]=it.pts; const t=it.fc.text; g.save(); g.setTransform((b[0]-a[0])/40,(b[1]-a[1])/40,(d[0]-a[0])/12,(d[1]-a[1])/12,a[0],a[1]); g.fillStyle=t.col; g.font='bold 11px monospace'; g.textAlign='center'; g.textBaseline='middle'; g.fillText(t.s,20,6.5); g.restore(); } }
      else if(it.b.hidden) continue;
      else { const {p,r,b}=it; const gr=g.createRadialGradient(p[0]-r*0.35,p[1]-r*0.45,r*0.1,p[0],p[1],r); if(b.matte){ gr.addColorStop(0,shadeCol(b.col,1.08)); gr.addColorStop(0.7,shadeCol(b.col,0.92)); gr.addColorStop(1,shadeCol(b.col,0.68)); } else { gr.addColorStop(0,shadeCol(b.col,1.35)); gr.addColorStop(0.6,b.col); gr.addColorStop(1,shadeCol(b.col,0.55)); }
        g.fillStyle=gr; g.beginPath(); g.ellipse(p[0],p[1],r,r*(b.sy||1),0,0,Math.PI*2); g.fill(); }
    }
    // crop to content, remember where the ground point under the car's centre is
    let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9; const grow=(p)=>{ x0=Math.min(x0,p[0]);y0=Math.min(y0,p[1]);x1=Math.max(x1,p[0]);y1=Math.max(y1,p[1]); };
    items.forEach(it=>it.type==='f'?it.pts.forEach(grow):(grow([it.p[0]-it.r,it.p[1]-it.r]),grow([it.p[0]+it.r,it.p[1]+it.r]))); sh.forEach(grow);
    x0=Math.floor(x0)-2; y0=Math.floor(y0)-2; x1=Math.ceil(x1)+2; y1=Math.ceil(y1)+3;
    const mkOut=(sc)=>{ const D=SS/sc, out=document.createElement('canvas'); out.width=Math.ceil((x1-x0)/SS)*sc; out.height=Math.ceil((y1-y0)/SS)*sc; const og=out.getContext('2d'); og.imageSmoothingEnabled=true; og.imageSmoothingQuality='high'; og.drawImage(cv,-x0/D,-y0/D,Wc/D,Hc/D);
      if(OL){ const sil=document.createElement('canvas'); sil.width=out.width; sil.height=out.height; const sg=sil.getContext('2d'); sg.drawImage(out,0,0); sg.globalCompositeOperation='source-in'; sg.fillStyle=OL; sg.fillRect(0,0,sil.width,sil.height);
        og.globalCompositeOperation='destination-over'; for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]) og.drawImage(sil,dx,dy); og.drawImage(shc,-x0/D,-y0/D,Wc/D,Hc/D); og.globalCompositeOperation='source-over'; }
      return out; };
    const out=mkOut(1); if(opt.hi) out.hi=mkOut(2);
    out.ax=(ox-x0)/SS; out.ay=(oy-y0)/SS; out.bottom=out.height;
    out.tags={}; items.forEach(it=>{ if(it.type==='b'&&it.b.tag) out.tags[it.b.tag]={x:(it.p[0]-x0)/SS,y:(it.p[1]-y0)/SS,r:it.r/SS}; });
    return out;
  }
  return {Model,render,shadeCol};
})();
