// ===== улучшения «дотовского» стиля: 2x суперсэмплинг, пальцы, мимика, рот по голосу, свет =====
window.FLATPLUS=1;window.NOFLASH=1;const SSF=2;
cv.width=W*SSF;cv.height=H*SSF;
{const st=CanvasRenderingContext2D.prototype.setTransform;ctx.setTransform=function(a,b,c,d,e,f){if(typeof a==='object')return st.call(this,a);return st.call(this,a*SSF,b*SSF,c*SSF,d*SSF,e*SSF,f*SSF)};ctx.resetTransform=function(){st.call(this,SSF,0,0,SSF,0,0)}}
ctx.setTransform(1,0,0,1,0,0);
// слои (фон с размытием) работают в логических координатах
layer=function(k,fn){const c=offc(k),g=c.getContext('2d');g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,W,H);g.setTransform(new DOMMatrix().scale(1/SSF).multiply(ctx.getTransform()));const sv=ctx;ctx=g;try{fn()}finally{ctx=sv}return c};
// рот по громкости голоса
function ampAt(t){if(!T||!T.amp)return 0;const i=Math.round(t*60);return T.amp[Math.max(0,Math.min(T.amp.length-1,i))]||0}
// кисть с пальцами (в системе координат руки: пальцы смотрят вниз +y)
function fhand(sp,pose){const sk=sp.skin,sd=shc(sp.skin,-.18);const fist=pose==='fist';
  [[-34,0],[-12,0],[12,0],[34,0]].forEach(([fx],i)=>{const L=fist?26:(i===1||i===2?70:58);ctx.save();ctx.translate(fx,40);ctx.rotate((i-1.5)*(fist?0:.07));const F=P(`M-13 0 V${L-13} A13 13 0 0 0 13 ${L-13} V0 Z`);ctx.fillStyle=sk;ctx.fill(F);ctx.strokeStyle=O;ctx.lineWidth=6;ctx.stroke(F);ctx.restore()});
  const Pm=P('M-52 -10 C-56 40 -44 62 0 64 C44 62 56 40 52 -10 C30 -26 -30 -26 -52 -10 Z');ctx.fillStyle=sk;ctx.fill(Pm);ctx.save();ctx.clip(Pm);ctx.fillStyle=sd;ctx.fillRect(14,-30,60,100);ctx.restore();ctx.strokeStyle=O;ctx.lineWidth=7;ctx.stroke(Pm);
  const Th=P('M-48 10 C-86 4 -96 -24 -84 -40 C-72 -50 -58 -36 -50 -14 Z');ctx.fillStyle=sk;ctx.fill(Th);ctx.strokeStyle=O;ctx.lineWidth=6;ctx.stroke(Th)}
// новые выражения
Object.assign(EXPR,{joy:{eo:1,bi:10,bo:8,m:.7,o:.35,eyeMode:'happy'},bulge:{eo:1.45,bi:30,bo:22,m:0,o:.2,eyeMode:'big',mm:'wavy'},pout:{eo:.85,bi:-14,bo:8,m:0,o:0,mm:'pout',puff:1},
 dead:{eo:1,bi:10,bo:-4,m:0,o:.3,eyeMode:'x',mm:'tongue'},sleepy:{eo:.3,bi:4,bo:-6,m:0,o:.1,mm:'drool'},smug:{eo:.7,bi:-6,bo:10,m:.5,o:0,smirk:1},cry2:{eo:.6,bi:26,bo:-12,m:-.5,o:.2,mm:'wavy'},squish:{eo:1.3,bi:22,bo:26,m:-.2,o:.6,eyeMode:'big',mm:'tongue'}});
const _eyesF=eyes;eyes=function(sp,st,e){if(e.eyeMode==='happy'){[425,582].forEach(cx=>{ctx.strokeStyle=O;ctx.lineWidth=10;ctx.lineCap='round';ctx.beginPath();ctx.arc(cx,425,38,Math.PI*1.15,Math.PI*1.85);ctx.stroke()});return}
  if(e.eyeMode==='x'){[425,582].forEach(cx=>{line([cx-32,375,cx+32,435],O,10);line([cx+32,375,cx-32,435],O,10)});return}
  if(e.eyeMode==='big'){ctx.save();ctx.translate(582,405);ctx.scale(1.2,1.2);ctx.translate(-582,-405);_eyesF(sp,st,Object.assign({},e,{eo:1.4}));ctx.restore();return}
  _eyesF(sp,st,e)};
const _mouthF=mouth;mouth=function(sp,st,e){if(e.puff){ell(395,520,48,36,'rgba(255,120,120,.45)');ell(615,520,48,36,'rgba(255,120,120,.4)')}
  if(e.mm==='wavy'){ctx.strokeStyle=O;ctx.lineWidth=8;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(447,565);for(let i=1;i<=6;i++)ctx.quadraticCurveTo(447+i*20-10,565+(i%2?-12:12),447+i*20,565);ctx.stroke();return}
  if(e.mm==='pout'){const p=P('M481 562 C477 540 501 532 507 542 C513 532 537 540 533 562 C537 584 477 584 481 562 Z');ctx.fillStyle=sp.lips||'#d06a6a';ctx.fill(p);ctx.strokeStyle=O;ctx.lineWidth=6;ctx.stroke(p);return}
  if(e.mm==='tongue'){_mouthF(sp,st,Object.assign({},e,{o:Math.max(e.o,.6)}));fillStroke(P('M483 600 C481 660 533 660 531 600 Z'),'#e8607a',6);return}
  if(e.mm==='drool'){_mouthF(sp,st,e);const k=((st.t||0)*.6)%1;fillStroke(P(`M548 572 C554 ${590+k*40} 558 ${600+k*50} 548 ${606+k*55} C538 ${600+k*50} 542 ${590+k*40} 548 572 Z`),'rgba(170,225,255,.9)',3);return}
  _mouthF(sp,st,e)};
// цветной свет поверх кадра (перед субтитрами)
function lightPass(kind,t){if(!kind)return;ctx.save();if(kind==='night'){ctx.globalCompositeOperation='multiply';ctx.fillStyle='rgba(120,110,200,.18)';ctx.fillRect(0,0,W,H);ctx.globalCompositeOperation='screen';const g=ctx.createRadialGradient(120,1000,40,120,1000,900);g.addColorStop(0,'rgba(255,190,110,.35)');g.addColorStop(1,'rgba(255,190,110,0)');ctx.fillStyle=g;ctx.fillRect(0,0,W,H)}
  else if(kind==='day'){ctx.globalCompositeOperation='screen';const g=ctx.createRadialGradient(900,200,40,900,200,1400);g.addColorStop(0,'rgba(255,230,160,.13)');g.addColorStop(1,'rgba(255,230,160,0)');ctx.fillStyle=g;ctx.fillRect(0,0,W,H)}
  ctx.restore();ctx.save();const v=ctx.createRadialGradient(540,900,520,540,900,1300);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,kind==='night'?'rgba(10,0,40,.45)':'rgba(40,10,0,.25)');ctx.fillStyle=v;ctx.fillRect(0,0,W,H);ctx.restore()}
const _rF=render;render=function(t){const cap=captions;captions=()=>{};_rF(t);captions=cap;const sh=SHOTS.find(s=>t>=s.s&&t<s.e)||SHOTS[SHOTS.length-1];ctx.setTransform(1,0,0,1,0,0);lightPass(sh&&sh.light,t);captions(t,(sh&&sh.capY)||1250)};
