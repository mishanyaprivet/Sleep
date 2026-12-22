// ===== PRO: детальные персонажи (свет, тени, контровой свет, пряди, глянец) =====
const PO='#2a140c';
function blurFill(path,col,b=6,alpha=1){ctx.save();ctx.filter=`blur(${b}px)`;ctx.globalAlpha=alpha;ctx.fillStyle=col;ctx.fill(path);ctx.restore()}
function blurEll(x,y,rx,ry,col,b=6,rot=0){ctx.save();ctx.filter=`blur(${b}px)`;ctx.fillStyle=col;ctx.beginPath();ctx.ellipse(x,y,rx,ry,rot,0,7);ctx.fill();ctx.restore()}
function strokeP(path,col,lw,alpha=1){ctx.save();ctx.globalAlpha=alpha;ctx.strokeStyle=col;ctx.lineWidth=lw;ctx.lineCap='round';ctx.lineJoin='round';ctx.stroke(path);ctx.restore()}
function mix(a,b,k){const p=h=>{const n=parseInt(h.slice(1),16);return[n>>16,(n>>8)&255,n&255]};const A=p(a),B=p(b);return`rgb(${A.map((v,i)=>v+(B[i]-v)*k|0).join(',')})`}
const PEXP={neutral:{open:1,lid:.12,bi:0,bo:0,fur:0,sm:.05,mo:0},smirk:{open:.92,lid:.28,bi:-2,bo:4,fur:0,sm:.3,mo:0,smirk:1},shock:{open:1.32,lid:0,bi:24,bo:16,fur:0,sm:0,mo:.85},
 angry:{open:.85,lid:.38,bi:-20,bo:8,fur:1,sm:-.4,mo:0},sad:{open:.9,lid:.32,bi:18,bo:-8,fur:0,sm:-.5,mo:0},happy:{open:.78,lid:.22,bi:6,bo:6,fur:0,sm:.6,mo:.18},
 tired:{open:.55,lid:.62,bi:4,bo:-6,fur:0,sm:-.1,mo:0},worried:{open:1.06,lid:.05,bi:16,bo:-4,fur:0,sm:-.25,mo:.1}};
const HEADP={m:'M-190 -20 C-195 -205 -110 -292 0 -292 C110 -292 195 -205 190 -20 C188 72 176 142 150 182 C115 234 62 260 0 264 C-62 260 -115 234 -150 182 C-176 142 -188 72 -190 -20 Z',
 f:'M-178 -20 C-183 -205 -104 -290 0 -290 C104 -290 183 -205 178 -20 C176 70 164 136 138 178 C104 228 56 250 0 254 C-56 250 -104 228 -138 178 C-164 136 -176 70 -178 -20 Z'};
const PSP={
 TEMA:{skin:'#f7bd8e',sh:'#d97c4c',deep:'#a8502e',hair:'#7a4220',hairL:'#d68a40',hairD:'#3a1a08',iris:'#5a9a2e',brow:'#3a1e10',lip:'#c27a62',top:'hoodie',col:'#2f5fd8',colL:'#5a86ff',colD:'#16307a',hs:'spiky',seed:1},
 KOLYA:{skin:'#ffd2b0',sh:'#e8946a',deep:'#b8603e',hair:'#e8b84a',hairL:'#fff0a0',hairD:'#9a6a1a',iris:'#3a86e8',brow:'#b88a3a',lip:'#d0806a',top:'jersey',col:'#2f5fd8',colL:'#5a86ff',colD:'#16307a',num:'10',hs:'cap',capCol:'#e8262c',seed:3},
 SERGA:{skin:'#d9925e',sh:'#a85e34',deep:'#7a3a1a',hair:'#2a1a12',hairL:'#6a4a3a',hairD:'#0e0806',iris:'#6a3a12',brow:'#1a0e08',lip:'#a85a4a',top:'jersey',col:'#e03a3a',colL:'#ff6a5a',colD:'#7a1010',stripe:'#1b1b1b',num:'7',hs:'curly',seed:5},
 LERA:{skin:'#ffcfb0',sh:'#ec9470',deep:'#c06048',hair:'#d65a1a',hairL:'#ffad5a',hairD:'#7a2a08',iris:'#3a7ad8',brow:'#8a3a14',lip:'#e0486e',top:'cami',col:'#ff4f8b',colL:'#ff8ab5',colD:'#b81f58',hs:'long',fem:1,seed:2,rim:'#ffc8ec'}};
function pEye(sp,st,e,s,t){const open=e.open*(1-clamp(st.blink||0));const h=24*open*(sp.fem?1.08:1),lid=e.lid;const hu=h*(1-lid*.55);
  ctx.save();ctx.translate(s*86,-8);ctx.scale(s,1);
  if(sp.fem)blurEll(4,-34,56,20,'rgba(160,70,110,.35)',7);
  blurEll(0,-30,60,22,`rgba(120,50,30,${.18+lid*.15})`,8);
  if(h<3){const p=new Path2D();p.moveTo(-50,2);p.quadraticCurveTo(0,14,54,-2);strokeP(p,'#1a0d08',sp.fem?9:7);if(sp.fem){[[30,8],[42,4],[52,-1]].forEach(([x,y])=>{const q=new Path2D();q.moveTo(x,y);q.lineTo(x+8,y+10);strokeP(q,'#1a0d08',3)})}ctx.restore();return}
  const E=new Path2D();E.moveTo(-50,4);E.bezierCurveTo(-30,-hu*1.3,25,-hu*1.35,54,-3);E.bezierCurveTo(28,h*.95,-25,h*1.0,-50,4);E.closePath();
  const wg=ctx.createLinearGradient(0,-h,0,h);wg.addColorStop(0,'#d9cfc8');wg.addColorStop(.5,'#fbf8f4');wg.addColorStop(1,'#efe6de');ctx.fillStyle=wg;ctx.fill(E);
  ctx.save();ctx.clip(E);const lx=(st.look||0)*15*s,ly=2+(st.lookY||0)*9;const ir=sp.fem?24:22;
  const ig=ctx.createRadialGradient(lx,ly+8,2,lx,ly,ir);ig.addColorStop(0,shc(sp.iris,.45));ig.addColorStop(.55,sp.iris);ig.addColorStop(1,shc(sp.iris,-.55));ctx.fillStyle=ig;ctx.beginPath();ctx.arc(lx,ly,ir,0,7);ctx.fill();
  ctx.strokeStyle=shc(sp.iris,-.65);ctx.lineWidth=3;ctx.stroke();ctx.strokeStyle=shc(sp.iris,.3);ctx.globalAlpha=.35;ctx.lineWidth=1.5;for(let a=0;a<14;a++){ctx.beginPath();ctx.moveTo(lx+Math.cos(a*.45)*11,ly+Math.sin(a*.45)*11);ctx.lineTo(lx+Math.cos(a*.45)*20,ly+Math.sin(a*.45)*20);ctx.stroke()}ctx.globalAlpha=1;
  ell(lx,ly,e.open>1.2?8:10.5,e.open>1.2?8:10.5,'#0c0605');
  const tg=ctx.createLinearGradient(0,-hu*1.3,0,-hu*.2);tg.addColorStop(0,'rgba(60,20,10,.55)');tg.addColorStop(1,'rgba(60,20,10,0)');ctx.fillStyle=tg;ctx.fillRect(-60,-60,120,60);
  ctx.restore();
  ell(lx-7*s,ly-9,6.5,6.5,'#fff');ell(lx+8*s,ly+8,3,3,'rgba(255,255,255,.85)');
  const U=new Path2D();U.moveTo(-50,4);U.bezierCurveTo(-30,-hu*1.3,25,-hu*1.35,54,-3);if(sp.fem)U.lineTo(70,-16);strokeP(U,'#1a0d08',sp.fem?10:8);
  if(sp.fem){[[18,-hu*1.15],[32,-hu*1.0],[44,-hu*.7],[54,-4]].forEach(([x,y],i)=>{const q=new Path2D();q.moveTo(x,y);q.quadraticCurveTo(x+8,y-10,x+14+i*2,y-14);strokeP(q,'#1a0d08',3.5)})}
  const Lw=new Path2D();Lw.moveTo(54,-3);Lw.bezierCurveTo(28,h*.95,-10,h*1.0,-30,h*.75);strokeP(Lw,'#8a4a38',3,.6);
  if(lid<.5){const C=new Path2D();C.moveTo(-36,-hu*1.25-12);C.quadraticCurveTo(10,-hu*1.6-14,46,-hu*1.05-10);strokeP(C,'#9a5a40',3,.55)}
  ctx.restore()}
function pBrow(sp,st,e,s){ctx.save();ctx.translate(s*86,-8);ctx.scale(s,1);let yi=-62-e.bi-(st.browUp||0),yo=-58-e.bo-(st.browUp||0),xi=-48+(e.fur?8:0);if(e.fur)yi+=6;if(e.smirk&&s>0){yi-=14;yo-=18}
  const B=new Path2D();const bw=sp.fem?9:14;B.moveTo(xi,yi+bw);B.quadraticCurveTo(0,Math.min(yi,yo)-16+bw*.4,62,yo+2);B.quadraticCurveTo(10,Math.min(yi,yo)-6-bw,xi,yi-bw);B.closePath();ctx.fillStyle=sp.brow;ctx.fill(B);
  ctx.save();ctx.clip(B);ctx.strokeStyle=shc(sp.brow,.25);ctx.lineWidth=2;for(let i=0;i<12;i++){const x=xi+i*9;ctx.beginPath();ctx.moveTo(x,yi+12);ctx.lineTo(x+10,yi-12);ctx.stroke()}ctx.restore();ctx.restore()}
function pMouth(sp,st,e,t){const mo=Math.max(e.mo,clamp(st.talk||0)*.85);const sm=e.sm;const mw=sp.fem?52:58;const ly=150-sm*6;const cl=[-mw,ly-sm*16+(e.smirk?6:0)],cr=[mw,ly-sm*16-(e.smirk?16:0)];
  blurEll(8,ly+40,50,14,'rgba(120,50,30,.25)',6);
  if(mo>.06){const oh=10+mo*62,top=ly-4-mo*6;const M=new Path2D();M.moveTo(cl[0]+6,cl[1]);M.bezierCurveTo(-24,top-6,24,top-6,cr[0]-6,cr[1]);M.bezierCurveTo(30,ly+oh,-30,ly+oh,cl[0]+6,cl[1]);M.closePath();
    ctx.fillStyle='#4a1214';ctx.fill(M);ctx.save();ctx.clip(M);ctx.fillStyle='#f6f1ea';ctx.beginPath();ctx.ellipse(0,top+2,mw*.75,13,0,0,7);ctx.fill();ctx.fillStyle='rgba(0,0,0,.15)';ctx.fillRect(-mw,top+10,mw*2,4);ell(0,ly+oh*.85,mw*.55,oh*.32,'#d65a6a');ctx.restore();
    const UL=new Path2D();UL.moveTo(cl[0],cl[1]);UL.bezierCurveTo(-30,top-14,-12,top-22,0,top-14);UL.bezierCurveTo(12,top-22,30,top-14,cr[0],cr[1]);UL.bezierCurveTo(24,top-2,-24,top-2,cl[0],cl[1]);ctx.fillStyle=sp.fem?sp.lip:mix(sp.lip,sp.skin,.35);ctx.fill(UL);
    const LL=new Path2D();LL.moveTo(cl[0]+6,cl[1]);LL.bezierCurveTo(-30,ly+oh+2,30,ly+oh+2,cr[0]-6,cr[1]);LL.bezierCurveTo(30,ly+oh+20,-30,ly+oh+20,cl[0]+6,cl[1]);ctx.fillStyle=sp.fem?sp.lip:mix(sp.lip,sp.skin,.45);ctx.fill(LL);
    strokeP(M,PO,4);ell(-10,ly+oh+9,14,4,'rgba(255,255,255,.55)')}
  else{const U=new Path2D();U.moveTo(cl[0],cl[1]);U.bezierCurveTo(-28,ly-16,-12,ly-22,0,ly-14);U.bezierCurveTo(12,ly-22,28,ly-16,cr[0],cr[1]);U.quadraticCurveTo(0,ly+6+sm*8,cl[0],cl[1]);ctx.fillStyle=sp.fem?sp.lip:mix(sp.lip,sp.skin,.4);ctx.fill(U);
    const Lo=new Path2D();Lo.moveTo(cl[0]+4,cl[1]);Lo.quadraticCurveTo(0,ly+6+sm*8,cr[0]-4,cr[1]);Lo.bezierCurveTo(28,ly+(sp.fem?30:22),-28,ly+(sp.fem?30:22),cl[0]+4,cl[1]);ctx.fillStyle=sp.fem?shc(sp.lip,.1):mix(sp.lip,sp.skin,.55);ctx.fill(Lo);
    const Ln=new Path2D();Ln.moveTo(cl[0],cl[1]);Ln.quadraticCurveTo(0,ly+6+sm*8,cr[0],cr[1]);strokeP(Ln,PO,4.5);[cl,cr].forEach(c=>{const q=new Path2D();q.arc(c[0],c[1]-2,7,0,7);});
    ell(-8,ly+(sp.fem?18:14),sp.fem?16:10,4,'rgba(255,255,255,.55)')}}
function pNose(sp){const k=sp.fem?.88:1;ctx.save();ctx.scale(k,k);const S=new Path2D();S.moveTo(10,-20);S.quadraticCurveTo(28,30,30,70);S.quadraticCurveTo(22,98,0,104);S.lineTo(40,104);S.lineTo(40,-20);S.closePath();blurFill(S,sp.sh,7,.55);
  ell(-4,74,24,18,'rgba(255,255,255,.18)');ell(-8,20,6,30,'rgba(255,255,255,.18)');
  ell(-13,90,7,4,'#5a2618');ell(13,90,7,4,'#5a2618');const A=new Path2D();A.moveTo(-26,72);A.quadraticCurveTo(-34,90,-18,96);const B=new Path2D();B.moveTo(26,72);B.quadraticCurveTo(34,90,18,96);strokeP(A,'#8a4a38',3.5);strokeP(B,'#8a4a38',3.5);
  const T=new Path2D();T.moveTo(-14,98);T.quadraticCurveTo(0,104,14,98);strokeP(T,'#8a4a38',3,.6);blurEll(10,112,24,8,'rgba(100,40,20,.35)',5);ctx.restore()}
function pEar(sp,s){ctx.save();ctx.translate(s*(sp.fem?176:186),30);ctx.scale(s,1);const E=new Path2D();E.moveTo(-6,-50);E.bezierCurveTo(30,-70,44,-10,34,30);E.bezierCurveTo(28,60,10,74,-6,64);E.closePath();ctx.fillStyle=s>0?sp.sh:sp.skin;ctx.fill(E);strokeP(E,PO,5);
  const I=new Path2D();I.moveTo(4,-38);I.bezierCurveTo(26,-44,30,0,20,26);strokeP(I,sp.deep,4,.7);if(sp.fem)ell(18,70,8,8,'#ffd24a',3);ctx.restore()}
function pHead(sp,st,t){const e=Object.assign({},PEXP[st.expr||'neutral']||PEXP.neutral);const H=ph(sp.fem?HEADP.f:HEADP.m);
  pEar(sp,-1);pEar(sp,1);
  ctx.fillStyle=sp.skin;ctx.fill(H);ctx.save();ctx.clip(H);
  ctx.save();ctx.filter='blur(14px)';ctx.strokeStyle=sp.sh;ctx.globalAlpha=.55;ctx.lineWidth=60;ctx.stroke(H);ctx.restore();const sh=new Path2D();sh.moveTo(95,-300);sh.bezierCurveTo(150,-120,130,40,100,120);sh.bezierCurveTo(80,190,60,240,20,290);sh.lineTo(260,290);sh.lineTo(260,-300);sh.closePath();blurFill(sh,sp.sh,16,.95);blurFill(sh,sp.deep,26,.25);blurEll(-60,-60,60,90,'rgba(255,245,230,.22)',18);blurEll(-4,20,10,50,'rgba(255,255,255,.25)',6);
  blurEll(-120,40,40,60,'rgba(255,255,255,.14)',12);blurEll(-20,235,40,16,'rgba(255,255,255,.18)',8);
  blurEll(-112,72,46,26,'rgba(255,110,110,.32)',12);blurEll(112,72,46,26,'rgba(255,110,110,.28)',12);
  if(st.red)blurEll(0,40,200,120,`rgba(255,40,40,${.35*st.red})`,20);
  ctx.save();ctx.translate(-12,0);strokeP(H,st.rim||sp.rim||'#7fe8ff',14,.9);ctx.restore();ctx.restore();
  strokeP(H,PO,6);
  pEye(sp,st,e,-1,t);pEye(sp,st,e,1,t);pBrow(sp,st,e,-1);pBrow(sp,st,e,1);pNose(sp);pMouth(sp,st,e,t);
  if(st.bandage){ctx.save();ctx.translate(-105,60);[-.6,.6].forEach(r=>{ctx.save();ctx.rotate(r);const b=new Path2D('M-62 -18 H62 V18 H-62 Z');ctx.fillStyle='#f5dcc0';ctx.fill(b);strokeP(b,PO,4);ctx.fillStyle='rgba(180,120,80,.4)';for(let i=-2;i<=2;i++)ell(i*12,0,3,3,'rgba(160,100,60,.5)');ctx.restore()});ctx.restore()}
  if(st.sweat){ctx.save();ctx.translate(170,-120+((t*60)%40));const d=new Path2D('M0 0 C14 16 18 32 10 42 C0 46 -8 32 0 0 Z');ctx.fillStyle='#9ad8ff';ctx.fill(d);strokeP(d,PO,3);ctx.restore()}
  if(st.tears){[-1,1].forEach((s,i)=>{const k=(t*1.4+i*.5)%1;ctx.save();ctx.translate(s*95,30+k*170);const d=new Path2D('M0 -16 C10 -4 12 8 0 14 C-12 8 -10 -4 0 -16 Z');ctx.fillStyle='rgba(140,210,255,.9)';ctx.fill(d);strokeP(d,'#3a7ab8',2);ctx.restore()})}}
// ---- волосы ----
function spikes(sp,t){const r=rng(11+(sp.seed||0)),sw=Math.sin(t*1.7)*4;const out=[];const N=14;for(let i=0;i<N;i++){const k=i/(N-1);const a=Math.PI*(1.08+k*.84);const bx=Math.cos(a)*175,by=-120+Math.sin(a)*185;const ta=-Math.PI/2+(k-.5)*1.5+.35+(r()-.5)*.3;const len=110+r()*110-Math.abs(k-.5)*60;out.push([bx,by,bx+Math.cos(ta)*len+sw,by+Math.sin(ta)*len,a,80+r()*30])}return out}
function pHairBack(sp,t){if(sp.hs==='curly'){const r=rng(5);for(let i=0;i<26;i++){const a=Math.PI*(.95+i/25*1.1),rr=215+r()*40;curl(sp,Math.cos(a)*rr,-60+Math.sin(a)*rr*1.05,60+r()*20)}}if(sp.hs==='long'){const sw=Math.sin(t*1.3)*6;const B=new Path2D(`M-220 -160 C-270 120 -300 400 ${-290+sw} 600 Q0 660 ${290+sw} 600 C300 400 270 120 220 -160 Z`);ctx.fillStyle=sp.hairD;ctx.fill(B);strokeP(B,PO,6);
   ctx.save();ctx.clip(B);for(let i=0;i<26;i++){const x=-280+i*22;const p=new Path2D();p.moveTo(x*.7,-150);p.quadraticCurveTo(x*1.05,300,x+sw,820);strokeP(p,i%3?shc(sp.hairD,.2):sp.hair,3,.5)}ctx.restore()}
  if(sp.hs==='spiky'){spikes(sp,t).forEach(([bx,by,tx,ty,a,w])=>{const P2=lock(bx+20,by+10,tx+25,ty-10,w+10);ctx.fillStyle=sp.hairD;ctx.fill(P2);strokeP(P2,PO,5)})}}
function lock(bx,by,tx,ty,w){const dx=tx-bx,dy=ty-by,L=Math.hypot(dx,dy),nx=-dy/L,ny=dx/L;const P2=new Path2D();P2.moveTo(bx+nx*w/2,by+ny*w/2);P2.quadraticCurveTo(bx+dx*.5+nx*w*.55+dx*.05,by+dy*.5+ny*w*.55,tx,ty);P2.quadraticCurveTo(bx+dx*.55-nx*w*.25,by+dy*.55-ny*w*.25,bx-nx*w/2,by-ny*w/2);P2.closePath();return P2}
function curl(sp,x,y,r){const g=ctx.createRadialGradient(x-r*.35,y-r*.4,2,x,y,r);g.addColorStop(0,sp.hairL);g.addColorStop(.55,sp.hair);g.addColorStop(1,sp.hairD);ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fill();ctx.strokeStyle=PO;ctx.lineWidth=4;ctx.stroke();ctx.strokeStyle='rgba(255,255,255,.25)';ctx.lineWidth=4;ctx.beginPath();ctx.arc(x,y,r*.55,3.6,5.2);ctx.stroke()}
function pHairFront(sp,t){
  if(sp.hs==='curly'){const r=rng(9);[[-170,-170],[-110,-235],[-40,-262],[40,-262],[110,-235],[170,-170],[-75,-180],[0,-200],[75,-180],[-195,-90],[195,-90]].forEach(([x,y])=>curl(sp,x+(r()-.5)*10,y,52+r()*14))}
  if(sp.hs==='cap'){[[-190,-60],[190,-60],[-170,-120],[170,-120]].forEach(([x,y],i)=>{const P2=lock(x,y+40,x+(x<0?-30:30),y+120,60);ctx.fillStyle=sp.hair;ctx.fill(P2);strokeP(P2,PO,4)});
    const D=new Path2D('M-215 -60 C-225 -260 -110 -330 0 -330 C110 -330 225 -260 215 -60 C140 -95 -140 -95 -215 -60 Z');const g=ctx.createLinearGradient(-200,-320,200,-80);g.addColorStop(0,shc(sp.capCol,.35));g.addColorStop(.5,sp.capCol);g.addColorStop(1,shc(sp.capCol,-.45));ctx.fillStyle=g;ctx.fill(D);ctx.save();ctx.clip(D);[-90,0,90].forEach(x=>{const q=new Path2D();q.moveTo(0,-330);q.quadraticCurveTo(x*.8,-200,x*1.6,-60);strokeP(q,shc(sp.capCol,-.4),4,.6)});blurEll(-80,-250,80,30,'rgba(255,255,255,.35)',10);ctx.restore();strokeP(D,PO,6);
    const Bd=new Path2D('M-215 -60 C-140 -100 140 -100 215 -60 L212 -30 C140 -70 -140 -70 -212 -30 Z');ctx.fillStyle=shc(sp.capCol,-.3);ctx.fill(Bd);strokeP(Bd,PO,5);
    const Sn=new Path2D('M-50 -95 H50 V-62 H-50 Z');ctx.fillStyle=shc(sp.capCol,-.5);ctx.fill(Sn);strokeP(Sn,PO,4);ell(0,-332,14,8,shc(sp.capCol,-.4),3)}
  if(sp.hs==='spiky'){const cap=new Path2D('M-205 0 C-220 -220 -110 -318 0 -318 C110 -318 220 -220 205 0 C195 -80 175 -130 150 -160 C60 -205 -60 -205 -150 -160 C-175 -130 -195 -80 -205 0 Z');
    const g=ctx.createLinearGradient(-200,-320,200,-100);g.addColorStop(0,sp.hairL);g.addColorStop(.45,sp.hair);g.addColorStop(1,sp.hairD);ctx.fillStyle=g;ctx.fill(cap);strokeP(cap,PO,6);
    spikes(sp,t).forEach(([bx,by,tx,ty,a,w],i)=>{const P2=lock(bx,by,tx,ty,w);const lg=ctx.createLinearGradient(bx,by,tx,ty);lg.addColorStop(0,sp.hairD);lg.addColorStop(.45,sp.hair);lg.addColorStop(1,sp.hairL);ctx.fillStyle=lg;ctx.fill(P2);
      ctx.save();ctx.clip(P2);ctx.save();ctx.translate(-6,4);strokeP(P2,'rgba(255,230,190,.55)',8);ctx.restore();const S=new Path2D();S.moveTo(bx,by);S.quadraticCurveTo((bx+tx)/2+6,(by+ty)/2,tx,ty);strokeP(S,sp.hairD,3,.6);ctx.restore();strokeP(P2,PO,5)});
    const fr=[[-175,-190,-120,-70,95],[-80,-225,10,-118,110],[40,-220,120,-128,100],[140,-190,180,-90,80]];
    fr.forEach(([bx,by,tx,ty,w])=>{const P2=lock(bx,by,tx,ty,w);const lg=ctx.createLinearGradient(bx,by,tx,ty);lg.addColorStop(0,sp.hair);lg.addColorStop(1,sp.hairD);ctx.fillStyle=lg;ctx.fill(P2);ctx.save();ctx.clip(P2);ctx.save();ctx.translate(-5,-2);strokeP(P2,'rgba(255,225,180,.45)',7);ctx.restore();ctx.restore();strokeP(P2,PO,5)});
    blurEll(-60,-250,80,26,'rgba(255,235,200,.35)',10)}
  if(sp.hs==='long'){const sw=Math.sin(t*1.3)*5;[-1,1].forEach(s=>{ctx.save();ctx.scale(s,1);const C=new Path2D(`M-6 -322 C-170 -330 -262 -180 -240 -20 C-240 160 ${-275+sw} 380 ${-290+sw} 540 C-270 600 -215 610 -180 560 C-176 420 -172 260 -176 80 C-178 -40 -150 -170 -6 -262 Z`);
    const g=ctx.createLinearGradient(-240,-300,-120,600);g.addColorStop(0,sp.hairL);g.addColorStop(.35,sp.hair);g.addColorStop(1,sp.hairD);ctx.fillStyle=g;ctx.fill(C);ctx.save();ctx.clip(C);
    for(let i=0;i<22;i++){const k=i/21;const p=new Path2D();p.moveTo(-6-k*20,-320+k*40);p.bezierCurveTo(-140-k*80,-260,-210+k*30,-60,-215+k*30+sw*(k),560);strokeP(p,[sp.hairD,sp.hairL,shc(sp.hair,-.15)][i%3],i%3===1?2:2.5,.45)}
    const sh=new Path2D();sh.moveTo(-40,-285);sh.quadraticCurveTo(-170,-260,-215,-120);strokeP(sh,'rgba(255,240,210,.7)',16,.6);ctx.restore();strokeP(C,PO,6);ctx.restore()})}}
// ---- тело ----
function pBody(sp,st,t){const br=Math.sin(t*2.2)*3;ctx.save();ctx.translate(0,br-55);
  const N=new Path2D('M-80 230 C-82 300 -86 400 -96 470 L96 470 C86 400 82 300 80 170 Z');ctx.fillStyle=sp.skin;ctx.fill(N);ctx.save();ctx.clip(N);blurFill(new Path2D('M-120 210 C-60 340 60 340 120 210 L120 380 Q0 420 -120 380 Z'),sp.deep,10,.75);blurFill(new Path2D('M20 150 L140 150 L140 480 L40 480 Z'),sp.sh,8,.7);ctx.restore();strokeP(N,PO,5);
  if(sp.top==='jersey'){const T=new Path2D('M-305 1270 C-325 1000 -350 780 -348 640 C-340 520 -250 470 -110 445 L110 445 C250 470 340 520 348 640 C350 780 325 1000 305 1270 Z');const g=ctx.createLinearGradient(-370,0,370,0);g.addColorStop(0,sp.colL);g.addColorStop(.3,sp.col);g.addColorStop(.62,sp.col);g.addColorStop(.62,sp.colD);g.addColorStop(1,sp.colD);ctx.fillStyle=g;ctx.fill(T);if(window.hatch){const hp=new Path2D('M90 300 H400 V1400 H90 Z');ctx.save();ctx.clip(T);hatch(hp,90,shc(sp.colD,-.4),18);ctx.restore()}
    ctx.save();ctx.clip(T);if(sp.stripe){ctx.globalAlpha=.85;ctx.fillStyle=sp.stripe;for(let x=-330;x<380;x+=150)ctx.fillRect(x,400,60,900);ctx.globalAlpha=1}
    if(sp.num){ctx.font=`900 230px ${FONT2}`;ctx.textAlign='center';ctx.textBaseline='middle';ctx.lineWidth=14;ctx.strokeStyle=PO;ctx.strokeText(sp.num,0,920);ctx.fillStyle='#fff';ctx.fillText(sp.num,0,920)}
    [[-260,620,-200,1100],[180,600,140,1000]].forEach(([a,b,c,d])=>{const p=new Path2D();p.moveTo(a,b);p.quadraticCurveTo(a+40,(b+d)/2,c,d);strokeP(p,sp.colD,10,.4)});
    blurFill(new Path2D('M120 440 C260 480 350 560 360 700 L370 1300 L180 1300 Z'),'rgba(0,0,0,.35)',20);ctx.save();ctx.translate(-14,0);strokeP(T,st.rim||sp.rim||'#7fe8ff',18,.85);ctx.restore();ctx.restore();strokeP(T,PO,6);
    const V=new Path2D('M-120 448 L0 600 L120 448 L150 456 L0 650 L-150 456 Z');ctx.fillStyle=sp.colD;ctx.fill(V);strokeP(V,PO,5)}
  else if(sp.top==='hoodie'){const T=new Path2D('M-305 1270 C-325 1000 -350 780 -348 640 C-340 520 -250 470 -110 445 L110 445 C250 470 340 520 348 640 C350 780 325 1000 305 1270 Z');const g=ctx.createLinearGradient(-370,0,370,0);g.addColorStop(0,sp.colL);g.addColorStop(.3,sp.col);g.addColorStop(.62,sp.col);g.addColorStop(.62,sp.colD);g.addColorStop(1,sp.colD);ctx.fillStyle=g;ctx.fill(T);if(window.hatch){const hp=new Path2D('M90 300 H400 V1400 H90 Z');ctx.save();ctx.clip(T);hatch(hp,90,shc(sp.colD,-.4),18);ctx.restore()}
    ctx.save();ctx.clip(T);[[-260,620,-200,1100],[-150,560,-120,900],[180,600,140,1000],[260,700,280,1200]].forEach(([a,b,c,d])=>{const p=new Path2D();p.moveTo(a,b);p.quadraticCurveTo(a+40,(b+d)/2,c,d);strokeP(p,sp.colD,10,.45);const q=new Path2D();q.moveTo(a-12,b);q.quadraticCurveTo(a+28,(b+d)/2,c-12,d);strokeP(q,sp.colL,5,.4)});
    ctx.save();ctx.translate(-14,0);strokeP(T,st.rim||sp.rim||'#7fe8ff',18,.85);ctx.restore();ctx.restore();strokeP(T,PO,6);
    const R=new Path2D('M-220 520 C-200 400 200 400 220 520 C230 620 120 660 0 660 C-120 660 -230 620 -220 520 Z');ctx.fillStyle=sp.colD;ctx.fill(R);const R2=new Path2D('M-150 500 C-130 430 130 430 150 500 C150 560 80 590 0 590 C-80 590 -150 560 -150 500 Z');ctx.fillStyle=sp.col;ctx.fill(R2);strokeP(R,PO,6);strokeP(R2,PO,5);
    {const Pk=new Path2D('M-200 1000 Q0 970 200 1000 L230 1180 H-230 Z');ctx.fillStyle=sp.colD;ctx.globalAlpha=.55;ctx.fill(Pk);ctx.globalAlpha=1;strokeP(Pk,PO,5);const Hm=new Path2D('M-305 1210 H305 L305 1270 H-305 Z');ctx.fillStyle=sp.colD;ctx.fill(Hm);strokeP(Hm,PO,5)}
    [[-55,600,-62,820],[55,600,62,820]].forEach(([a,b,c,d])=>{const p=new Path2D();p.moveTo(a,b);p.quadraticCurveTo(a,(b+d)/2,c,d);strokeP(p,PO,14);strokeP(p,'#f4f4f8',9);fillStroke(new Path2D(`M${c-10} ${d} h20 v34 h-20 Z`),'#c8c8d0',3)})}
  else{const C=new Path2D('M-245 1210 C-225 1050 -250 900 -318 700 C-310 560 -240 495 -110 470 L110 470 C240 495 310 560 318 700 C250 900 225 1050 245 1210 Z');ctx.fillStyle=sp.skin;ctx.fill(C);ctx.save();ctx.clip(C);blurFill(new Path2D('M60 470 C200 500 330 560 360 700 L360 1300 L160 1300 Z'),sp.sh,14,.8);
    [[-1],[1]].forEach(([s])=>{const p=new Path2D();p.moveTo(s*40,520);p.quadraticCurveTo(s*130,505,s*230,530);strokeP(p,sp.deep,4,.55)});ctx.save();ctx.translate(-14,0);strokeP(C,st.rim||sp.rim||'#ffd0f0',16,.8);ctx.restore();ctx.restore();strokeP(C,PO,6);
    const Top=new Path2D('M-286 770 C-200 700 -120 690 -60 720 Q0 760 60 720 C120 690 200 700 286 770 C240 900 215 1030 250 1215 L-250 1215 C-215 1030 -240 900 -286 770 Z');const g=ctx.createLinearGradient(-330,0,330,0);g.addColorStop(0,sp.colL);g.addColorStop(.3,sp.col);g.addColorStop(.62,sp.col);g.addColorStop(.62,sp.colD);g.addColorStop(1,sp.colD);ctx.fillStyle=g;ctx.fill(Top);if(window.hatch){ctx.save();ctx.clip(Top);hatch(new Path2D('M90 300 H400 V1400 H90 Z'),90,shc(sp.colD,-.4),18);ctx.restore()}
    ctx.save();ctx.clip(Top);for(let i=0;i<5;i++){const p=new Path2D();p.moveTo(-200+i*100,780);p.quadraticCurveTo(-180+i*100,1000,-210+i*105,1300);strokeP(p,sp.colD,6,.35)}ctx.restore();strokeP(Top,PO,6);
    [[-1],[1]].forEach(([s])=>{const p=new Path2D();p.moveTo(s*220,745);p.lineTo(s*190,520);strokeP(p,PO,16);strokeP(p,sp.col,10)});
    const ch=new Path2D('M-110 480 Q0 640 110 480');strokeP(ch,'#e8b84a',4);ctx.save();ctx.translate(0,628);const hp=new Path2D('M0 22 C-26 4 -28 -16 -14 -22 C-6 -25 0 -18 0 -12 C0 -18 6 -25 14 -22 C28 -16 26 4 0 22 Z');ctx.fillStyle='#ffd24a';ctx.fill(hp);strokeP(hp,PO,3);ctx.restore()}
  ctx.restore()}
function pHand(sp,x,y,rot,sc,sleeve,pose='open',item){ctx.save();ctx.translate(x,y);ctx.rotate(rot);ctx.scale(sc,sc);const skin0=sp.skin,sh0=sp.sh;if(sp.glove){sp=Object.assign({},sp,{skin:sp.glove,sh:shc(sp.glove,-.3)})}
  const A=new Path2D('M-70 120 L-60 600 L70 600 L60 120 Z');const g=ctx.createLinearGradient(-70,0,70,0);g.addColorStop(0,shc(sleeve,.25));g.addColorStop(1,shc(sleeve,-.35));ctx.fillStyle=g;ctx.fill(A);strokeP(A,PO,6);fillStroke(new Path2D('M-72 110 H72 V150 H-72 Z'),shc(sleeve,-.4),5);
  if(item&&PITEM[item])PITEM[item]();const fing=pose==='grip'?[[-48,-30,.0,70],[-16,-50,0,78],[16,-48,0,74],[46,-36,0,64]]:[[-50,-60,-.18,110],[-17,-80,-.05,124],[17,-78,.05,120],[48,-60,.2,100]];
  fing.forEach(([fx,fy,fr,fl])=>{ctx.save();ctx.translate(fx,fy+40);ctx.rotate(fr);const F=new Path2D(`M-17 0 L-17 ${-fl+17} A17 17 0 0 1 17 ${-fl+17} L17 0 Z`);ctx.fillStyle=sp.skin;ctx.fill(F);blurFill(new Path2D(`M4 0 L4 ${-fl+10} L17 ${-fl+17} L17 0 Z`),sp.sh,3,.8);strokeP(F,PO,5);const n=new Path2D();n.moveTo(-8,-fl+22);n.quadraticCurveTo(0,-fl+14,8,-fl+22);strokeP(n,sp.deep,2.5,.7);ctx.restore()});
  const Pm=new Path2D('M-70 -20 C-72 60 -60 120 0 125 C60 120 74 60 70 -20 C40 -40 -40 -40 -70 -20 Z');ctx.fillStyle=sp.skin;ctx.fill(Pm);blurFill(new Path2D('M10 -30 L80 -30 L80 130 L20 130 Z'),sp.sh,8,.7);strokeP(Pm,PO,5);
  const Th=new Path2D('M-66 40 C-110 20 -130 -20 -118 -48 C-106 -66 -84 -50 -70 -20 Z');ctx.fillStyle=sp.skin;ctx.fill(Th);strokeP(Th,PO,5);if(sp.glove)fillStroke(new Path2D('M-74 100 H74 V140 H-74 Z'),'#fff',5);ctx.restore()}
const PITEM={ball:()=>{soccer(0,-110,1.25,0)},phone:()=>{ctx.save();ctx.translate(0,-120);fillStroke(new Path2D('M-70 -150 H70 V150 H-70 Z'),'#16161e',8);ctx.fillStyle='#3a6ad8';ctx.fillRect(-58,-136,116,272);ctx.fillStyle='rgba(255,255,255,.3)';ctx.fillRect(-58,-136,40,272);ctx.restore()},
 carrot:()=>{ctx.save();ctx.translate(10,-150);ctx.rotate(.3);const c=new Path2D('M-30 0 L30 0 L0 220 Z');ctx.fillStyle='#ff8a1f';ctx.fill(c);strokeP(c,PO,6);[[-14,60],[10,110],[-6,150]].forEach(([x,y])=>{const q=new Path2D();q.moveTo(x,y);q.lineTo(x+14,y);strokeP(q,'#c85a0a',4)});line([0,0,-28,-70],'#4fd26a',14);line([0,0,20,-80],'#4fd26a',14);ctx.restore()},
 icecream:()=>{ctx.save();ctx.translate(0,-120);const c=new Path2D('M-45 0 L45 0 L0 170 Z');ctx.fillStyle='#e0a050';ctx.fill(c);strokeP(c,PO,6);ell(0,-20,58,52,'#ffb3d1',6);ell(-18,-38,16,10,'rgba(255,255,255,.6)');ctx.restore()},
 glass:()=>{ctx.save();ctx.translate(0,-110);const g=new Path2D('M-55 -110 H55 L45 110 H-45 Z');ctx.fillStyle='rgba(180,230,255,.75)';ctx.fill(g);ctx.fillStyle='rgba(80,170,255,.6)';ctx.fillRect(-50,-20,100,125);strokeP(g,PO,6);ctx.restore()},
 plunger:()=>{ctx.save();ctx.translate(0,-80);fillStroke(new Path2D('M-14 0 H14 V-380 H-14 Z'),'#c98a4a',6);const c=new Path2D('M-90 -380 Q-90 -480 0 -480 Q90 -480 90 -380 Z');ctx.fillStyle='#e0141e';ctx.fill(c);strokeP(c,PO,6);ctx.restore()},
 chips:()=>{ctx.save();ctx.translate(0,-130);ctx.rotate(-.2);const c=new Path2D('M-90 100 Q-110 -40 -80 -120 H80 Q110 -40 90 100 Q0 120 -90 100 Z');ctx.fillStyle='#ff4d6d';ctx.fill(c);strokeP(c,PO,6);ctx.fillStyle='#ffde3a';ctx.font=`900 50px ${FONT}`;ctx.textAlign='center';ctx.fillText('ЧИПС',0,10);ctx.restore()}};
// x,y — точка между глазами на экране; s — масштаб
function proChar(x,y,s,sp,st={}){const t=st.t||0;ctx.save();ctx.translate(x,y);ctx.scale(s*(st.flip?-1:1),s);
  ctx.save();ctx.rotate(Math.sin(t*1.1+(sp.seed||0))*.01);pHairBack(sp,t);ctx.restore();
  pBody(sp,st,t);
  ctx.save();ctx.translate(0,Math.sin(t*2.2)*2);ctx.rotate((st.tilt||0)+Math.sin(t*1.3+(sp.seed||0))*.015);pHead(sp,st,t);pHairFront(sp,t);ctx.restore();
  if(st.hands)st.hands.forEach(h=>pHand(sp,h[0],h[1],h[2],h[3]||1,sp.col,h[4],h[5]));
  ctx.restore()}
// свет: персонаж на слое → общий градиент света + контровой свет + тонкий светлый контур и свечение
function litChar(fn,rim='#7fe8ff',key='rgba(255,215,170,.14)',shade='rgba(60,0,60,.16)'){const A=layer('A',fn);const g=A.getContext('2d');g.save();g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='source-atop';const lg=g.createLinearGradient(0,0,W,0);lg.addColorStop(0,key);lg.addColorStop(.5,'rgba(0,0,0,0)');lg.addColorStop(1,shade);g.fillStyle=lg;g.fillRect(0,0,W,H);g.restore();
  const B=offc('B'),b=B.getContext('2d');b.setTransform(1,0,0,1,0,0);b.globalCompositeOperation='source-over';b.clearRect(0,0,W,H);b.drawImage(A,0,0);b.globalCompositeOperation='source-in';b.fillStyle=rim;b.fillRect(0,0,W,H);b.globalCompositeOperation='source-over';
  ctx.save();ctx.setTransform(1,0,0,1,0,0);ctx.shadowColor=rim;ctx.shadowBlur=30;ctx.globalAlpha=.35;ctx.drawImage(B,0,0);ctx.globalAlpha=1;ctx.shadowBlur=0;for(let a=0;a<8;a++)ctx.drawImage(B,Math.cos(a*Math.PI/4)*5,Math.sin(a*Math.PI/4)*5);ctx.filter='saturate(1.35) contrast(1.08)';ctx.drawImage(A,0,0);ctx.filter='none';
  ctx.globalCompositeOperation='screen';ctx.globalAlpha=.07;ctx.filter='blur(18px)';ctx.drawImage(A,0,0);ctx.restore()}
function softBg(t,c1,c2,acc){const L=layer('BG',()=>{const g=ctx.createRadialGradient(540,650,50,540,900,1400);g.addColorStop(0,c1);g.addColorStop(1,c2);ctx.fillStyle=g;ctx.fillRect(-60,-60,W+120,H+120);
   const r=rng(5);for(let i=0;i<22;i++){const x=r()*W,y=r()*H,rr=30+r()*90;ctx.globalAlpha=.10+r()*.18;ell(x+Math.sin(t*.4+i)*20,y,rr,rr,acc)}ctx.globalAlpha=1;
   const w=ctx.createLinearGradient(0,0,0,H);w.addColorStop(0,'rgba(255,255,255,.08)');w.addColorStop(1,'rgba(0,0,0,.35)');ctx.fillStyle=w;ctx.fillRect(-60,-60,W+120,H+120)});
  blit(L,{filter:'blur(10px)'});const v=ctx.createRadialGradient(540,850,450,540,900,1300);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(0,0,0,.5)');ctx.fillStyle=v;ctx.fillRect(-60,-60,W+120,H+120)}

function ampAt(t){if(!T||!T.amp)return 0;const i=Math.round(t*60);return T.amp[Math.max(0,Math.min(T.amp.length-1,i))]||0}
function talkA(t,from,to){return t>=from&&t<to?clamp(ampAt(t)*1.6):0}
function blurScene(fn,b=9){const L=layer('BG',fn);blit(L,{filter:`blur(${b}px) saturate(1.15)`});const v=ctx.createRadialGradient(540,850,450,540,900,1300);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(0,0,0,.5)');ctx.fillStyle=v;ctx.fillRect(-60,-60,W+120,H+120)}
function bust(sp,st,rim,x=540,y=760,s=1.18){litChar(()=>proChar(x,y,s,sp,Object.assign({rim},st)),rim)}
function proPhone(t,sp,name,msgs,opt={}){handPhone(t,name,msgs,Object.assign({sleeve:sp.col,skin:sp.skin},opt))}
