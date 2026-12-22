// ===== PRO3: стиль референса — вытянутые угловатые лица, жёсткий двухтонный свет, цветной контровой свет, без белой обводки =====
window.HARD=1;window.NOOUTLINE=1;const RO='#1e0e08';
const _blurFill=blurFill,_blurEll=blurEll;
blurFill=function(path,col,b=6,alpha=1){_blurFill(path,col,window.HARD?Math.min(b,1.5):b,alpha)};
blurEll=function(x,y,rx,ry,col,b=6,rot=0){_blurEll(x,y,rx,ry,col,window.HARD?Math.min(b,2):b,rot)};
// тоны кожи: свет / тень / глубокая тень
Object.assign(PSP.TEMA,{skin:'#ffc87a',sh:'#f08a3c',deep:'#b8541e',lit:'#ffe09a',stubble:.55});
Object.assign(PSP.LERA,{skin:'#ffd9a0',sh:'#f4a060',deep:'#c06a3a',lit:'#fff0c4',hair:'#c4501c',hairL:'#ff9a4a',hairD:'#5a1c06',liner:'#e0402a'});
Object.assign(PSP.KOLYA,{skin:'#ffd09a',sh:'#f0965a',deep:'#b8603e',lit:'#ffe8b8'});Object.assign(PSP.SERGA,{skin:'#e0965a',sh:'#b8642e',deep:'#7a3a14',lit:'#f4b478',stubble:.7});
const HEAD3={m:'M-168 -40 C-172 -215 -95 -300 0 -300 C95 -300 172 -215 168 -40 C166 50 156 120 140 175 C120 232 70 282 0 292 C-70 282 -120 232 -140 175 C-156 120 -166 50 -168 -40 Z',
 f:'M-160 -40 C-165 -215 -90 -298 0 -298 C90 -298 165 -215 160 -40 C158 50 146 125 118 190 C92 248 46 288 0 296 C-46 288 -92 248 -118 190 C-146 125 -158 50 -160 -40 Z'};
function hs(path,col){ctx.fillStyle=col;ctx.fill(path)}
function pEar3(sp,s){ctx.save();ctx.translate(s*(sp.fem?156:164),20);ctx.scale(s,1);const E=new Path2D('M-4 -56 C34 -74 52 -12 40 30 C32 64 10 78 -6 66 Z');hs(E,s>0?sp.sh:sp.skin);strokeP(E,RO,5);const I=new Path2D('M6 -40 C30 -46 34 0 22 28');strokeP(I,sp.deep,4);if(s>0){const r=new Path2D('M38 -20 C46 10 40 40 26 60');strokeP(r,PO,0)}if(sp.fem)ell(20,74,8,8,'#ffd24a',3);ctx.restore()}
pHead=function(sp,st,t){const e=Object.assign({},PEXP[st.expr||'neutral']||PEXP.neutral);const H=ph(sp.fem?HEAD3.f:HEAD3.m);const rim=st.rim||sp.rim||'#ffb020';
  pEar3(sp,-1);pEar3(sp,1);
  const g=ctx.createLinearGradient(-170,0,60,0);g.addColorStop(0,sp.lit||shc(sp.skin,.2));g.addColorStop(1,sp.skin);ctx.fillStyle=g;ctx.fill(H);
  ctx.save();ctx.clip(H);
  const S=new Path2D('M70 -300 C110 -200 112 -90 96 -20 C86 40 96 110 112 160 C90 230 50 275 10 300 L260 300 L260 -300 Z');hs(S,sp.sh);
  const S2=new Path2D('M140 -300 C160 -150 160 40 140 170 C120 240 80 280 50 300 L260 300 L260 -300 Z');ctx.globalAlpha=.35;hs(S2,sp.deep);ctx.globalAlpha=1;
  hs(new Path2D('M-200 -300 H200 V-205 C120 -180 -120 -180 -200 -205 Z'),'rgba(150,60,20,.25)');
  if(sp.stubble){ctx.save();const B=new Path2D(sp.fem?'':'M-150 110 C-120 150 -80 160 -40 150 C-20 168 20 168 40 150 C80 160 120 150 150 110 L150 320 L-150 320 Z');ctx.clip(B);ctx.fillStyle=`rgba(90,40,20,${.18*sp.stubble})`;ctx.fillRect(-160,100,320,220);const r=rng(5);ctx.fillStyle=`rgba(70,30,14,${.55*sp.stubble})`;for(let i=0;i<260;i++){const x=-150+r()*300,y=110+r()*190;ctx.fillRect(x,y,2.4,2.4)}ctx.restore()}
  hs(new Path2D('M-120 70 C-100 64 -84 70 -70 84'),'rgba(0,0,0,0)');strokeP(new Path2D('M-120 64 C-106 58 -94 62 -86 70'),'rgba(150,60,20,.35)',3);strokeP(new Path2D('M118 64 C104 58 92 62 84 70'),'rgba(130,40,10,.4)',3);
  if(sp.fem){ell(-96,80,34,18,'rgba(255,110,110,.35)');ell(96,80,34,18,'rgba(255,90,90,.3)')}
  if(st.red)hs(new Path2D('M-170 -20 H170 V200 H-170 Z'),`rgba(255,40,40,${.3*st.red})`);
  ctx.save();ctx.translate(-12,0);strokeP(H,rim,14,.95);ctx.restore();ctx.restore();
  strokeP(H,RO,7);
  pEye(sp,st,e,-1,t);pEye(sp,st,e,1,t);pBrow(sp,st,e,-1);pBrow(sp,st,e,1);pNose(sp);pMouth(sp,st,e,t);
  if(st.bandage){ctx.save();ctx.translate(-92,70);ctx.rotate(-.35);const b=new Path2D('M-70 -24 H70 V24 H-70 Z');hs(b,'#f8e8d0');strokeP(b,RO,4);hs(new Path2D('M-22 -24 H22 V24 H-22 Z'),'#e8c8a8');ctx.fillStyle='#e0141e';ctx.font='900 30px sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('★',0,2);ctx.restore()}
  if(st.sweat){ctx.save();ctx.translate(150,-140+((t*60)%40));const d=new Path2D('M0 0 C14 16 18 32 10 42 C0 46 -8 32 0 0 Z');hs(d,'#9ad8ff');strokeP(d,RO,3);ctx.restore()}
  if(st.tears){[-1,1].forEach((s,i)=>{const k=(t*1.4+i*.5)%1;ctx.save();ctx.translate(s*90,30+k*170);const d=new Path2D('M0 -16 C10 -4 12 8 0 14 C-12 8 -10 -4 0 -16 Z');hs(d,'rgba(140,210,255,.9)');strokeP(d,'#3a7ab8',2);ctx.restore()})}
  if(st.vein){ctx.save();ctx.translate(110,-200);ctx.strokeStyle='#e0141e';ctx.lineWidth=7;for(let i=0;i<4;i++){ctx.rotate(Math.PI/2);ctx.beginPath();ctx.moveTo(6,6);ctx.quadraticCurveTo(20,6,20,24);ctx.stroke()}ctx.restore()}};
// глаза в стиле референса: миндаль, толстая верхняя линия, цветная нижняя подводка
const _pEye2=pEye;pEye=function(sp,st,e,s,t){if(e.eyeMode)return _pEye2(sp,st,e,s,t);const open=e.open*(1-clamp(st.blink||0));const h=21*open,lid=e.lid,hu=h*(1-lid*.55);
  ctx.save();ctx.translate(s*78,-8);ctx.scale(s,1);
  if(sp.fem)hs(new Path2D(`M-44 ${-hu*1.2-4} C-10 ${-hu*2-22} 40 ${-hu*2-18} 60 ${-hu*1.1-10} L54 -4 C30 ${-hu*1.3} -20 ${-hu*1.3} -44 2 Z`),'rgba(230,120,90,.45)');
  if(h<3){strokeP(new Path2D('M-44 2 Q0 14 52 -2'),RO,sp.fem?9:7);ctx.restore();return}
  const E=new Path2D();E.moveTo(-46,4);E.bezierCurveTo(-26,-hu*1.35,22,-hu*1.45,54,-6);E.bezierCurveTo(30,h*.8,-22,h*.9,-46,4);E.closePath();hs(E,'#fffaf2');
  ctx.save();ctx.clip(E);const lx=(st.look||0)*13*s,ly=2+(st.lookY||0)*8;const ir=sp.fem?19:18;const ig=ctx.createRadialGradient(lx,ly+6,2,lx,ly,ir);ig.addColorStop(0,shc(sp.iris,.55));ig.addColorStop(.6,shc(sp.iris,.15));ig.addColorStop(1,shc(sp.iris,-.5));ctx.fillStyle=ig;ctx.beginPath();ctx.arc(lx,ly,ir,0,7);ctx.fill();
  ctx.strokeStyle=shc(sp.iris,-.7);ctx.lineWidth=3;ctx.stroke();ell(lx,ly,e.open>1.2?6:8,e.open>1.2?6:8,'#100804');hs(new Path2D(`M-60 -40 H60 V${-hu*.7} C20 ${-hu*.5} -20 ${-hu*.5} -60 ${-hu*.7} Z`),'rgba(80,30,10,.35)');ctx.restore();
  ell(lx-6*s,ly-7,5.5,5.5,'#fff');ell(lx+6*s,ly+6,2.5,2.5,'rgba(255,255,255,.9)');
  const U=new Path2D();U.moveTo(-48,6);U.bezierCurveTo(-26,-hu*1.35,22,-hu*1.45,54,-6);if(sp.fem){U.lineTo(72,-22)}strokeP(U,RO,sp.fem?9:8);
  const Lw=new Path2D();Lw.moveTo(54,-6);Lw.bezierCurveTo(30,h*.8,-22,h*.9,-40,6);strokeP(Lw,sp.liner||'#9a4a30',sp.fem?4.5:3,sp.fem?.95:.7);
  if(lid<.55){const C=new Path2D();C.moveTo(-34,-hu*1.3-10);C.quadraticCurveTo(10,-hu*1.8-14,48,-hu*1.1-8);strokeP(C,'#8a3a1a',3,.7)}
  if(!sp.fem){strokeP(new Path2D(`M-30 ${h+12} Q4 ${h+20} 36 ${h+8}`),'rgba(150,60,20,.5)',3)}
  ctx.restore()};
// острые брови со штрихами
pBrow=function(sp,st,e,s){ctx.save();ctx.translate(s*78,-8);ctx.scale(s,1);let yi=-56-e.bi-(st.browUp||0),yo=-56-e.bo-(st.browUp||0);const xi=-50+(e.fur?8:0);if(e.fur)yi+=8;if(e.smirk&&s>0){yi-=12;yo-=16}
  const th=sp.fem?9:15;const B=new Path2D();B.moveTo(xi,yi+th*.5);B.lineTo(16,Math.min(yi,yo)-20+th*.3);B.lineTo(64,yo+6);B.lineTo(16,Math.min(yi,yo)-20-th);B.lineTo(xi,yi-th);B.closePath();hs(B,sp.brow);ctx.save();ctx.clip(B);ctx.strokeStyle=shc(sp.brow,.35);ctx.lineWidth=2;for(let i=0;i<14;i++){const x=xi+i*8;ctx.beginPath();ctx.moveTo(x,yi+14);ctx.lineTo(x+12,yi-20);ctx.stroke()}ctx.restore();ctx.restore()};
// нос: линия на теневой стороне + кончик
pNose=function(sp){const k=sp.fem?.9:1;ctx.save();ctx.scale(k,k);hs(new Path2D('M8 -30 C26 10 32 50 30 86 C22 100 8 104 0 104 L36 104 L36 -30 Z'),sp.sh);
  strokeP(new Path2D('M10 -26 C24 14 30 50 28 84'),'rgba(120,40,10,.55)',4);const T=new Path2D('M-16 92 C-22 82 -14 74 -6 80 C0 70 16 72 20 84 C24 94 14 102 4 100');strokeP(T,RO,4.5);ell(-4,86,8,4,'rgba(255,255,255,.5)');ell(-12,96,4,2.5,'#5a2010');ell(12,96,4,2.5,'#5a2010');hs(new Path2D('M-20 108 C0 118 20 116 30 106 C20 126 -10 126 -20 108 Z'),'rgba(150,60,20,.3)');ctx.restore()};
// губы
const _pMouth2=pMouth;pMouth=function(sp,st,e,t){if(e.mm||Math.max(e.mo,clamp(st.talk||0)*.85)>.06)return _pMouth2(sp,st,e,t);const sm=e.sm,mw=sp.fem?46:52,ly=162-sm*5;const cl=[-mw,ly-sm*14+(e.smirk?6:0)],cr=[mw,ly-sm*14-(e.smirk?14:0)];
  if(sp.fem){const U=new Path2D();U.moveTo(cl[0],cl[1]);U.bezierCurveTo(-26,ly-16,-10,ly-22,0,ly-13);U.bezierCurveTo(10,ly-22,26,ly-16,cr[0],cr[1]);U.quadraticCurveTo(0,ly+4+sm*6,cl[0],cl[1]);hs(U,shc(sp.lip,-.1));
    const Lo=new Path2D();Lo.moveTo(cl[0]+4,cl[1]);Lo.quadraticCurveTo(0,ly+4+sm*6,cr[0]-4,cr[1]);Lo.bezierCurveTo(26,ly+28,-26,ly+28,cl[0]+4,cl[1]);hs(Lo,sp.lip);ell(-6,ly+14,14,5,'rgba(255,255,255,.7)');strokeP(Lo,RO,3);strokeP(U,RO,3)}
  const Ln=new Path2D();Ln.moveTo(cl[0],cl[1]);Ln.quadraticCurveTo(0,ly+4+sm*6,cr[0],cr[1]);strokeP(Ln,RO,5);if(!sp.fem)strokeP(new Path2D(`M-24 ${ly+22} Q0 ${ly+30} 24 ${ly+22}`),'rgba(140,50,20,.55)',4)};
// без белой обводки — только мягкий общий свет
litChar=function(fn,rim='#7fe8ff',key='rgba(255,215,170,.10)',shade='rgba(60,0,60,.10)'){const A=layer('A',fn);const g=A.getContext('2d');g.save();g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='source-atop';const lg=g.createLinearGradient(0,0,W,0);lg.addColorStop(0,key);lg.addColorStop(.5,'rgba(0,0,0,0)');lg.addColorStop(1,shade);g.fillStyle=lg;g.fillRect(0,0,W,H);g.restore();
  ctx.save();ctx.setTransform(1,0,0,1,0,0);ctx.shadowColor='rgba(0,0,0,.35)';ctx.shadowBlur=30;ctx.shadowOffsetY=10;ctx.filter='saturate(1.2) contrast(1.06)';ctx.drawImage(A,0,0);ctx.restore()};

function hatch(path,x0,col,step=16){ctx.save();ctx.clip(path);ctx.strokeStyle=col;ctx.lineWidth=3;ctx.globalAlpha=.45;for(let x=x0-900;x<600;x+=step){ctx.beginPath();ctx.moveTo(x,300);ctx.lineTo(x+700,1400);ctx.stroke()}ctx.restore()}
