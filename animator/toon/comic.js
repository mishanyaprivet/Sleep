// ===== стиль E: комикс — бумага, растр, рамка панели, облачка-субтитры =====
const _rC=render;
const DOTS=(()=>{const c=document.createElement('canvas');c.width=c.height=14;const g=c.getContext('2d');g.fillStyle='rgba(20,10,30,.9)';g.beginPath();g.arc(7,7,2.6,0,7);g.fill();return c})();
const PAPER=(()=>{const c=document.createElement('canvas');c.width=540;c.height=960;const g=c.getContext('2d');g.fillStyle='#fbf3dc';g.fillRect(0,0,540,960);const r=rng(4);for(let i=0;i<9000;i++){g.fillStyle=`rgba(120,90,40,${r()*.08})`;g.fillRect(r()*540,r()*960,1.5,1.5)}return c})();
render=function(t){const cap=captions;captions=()=>{};_rC(t);captions=cap;
  const A=offc('CM');const g=A.getContext('2d');g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,W,H);g.filter='contrast(1.35) saturate(1.55) brightness(1.05)';g.drawImage(cv,0,0);g.filter='none';
  // растр в тенях: точки, проявленные по тёмным местам
  const D=offc('DT');const d=D.getContext('2d');d.setTransform(1,0,0,1,0,0);d.globalCompositeOperation='source-over';d.fillStyle=d.createPattern(DOTS,'repeat');d.fillRect(0,0,W,H);d.globalCompositeOperation='destination-in';d.filter='grayscale(1) invert(1) contrast(2.2) brightness(.7)';d.drawImage(cv,0,0);d.filter='none';d.globalCompositeOperation='source-over';
  ctx.save();ctx.setTransform(1,0,0,1,0,0);ctx.drawImage(PAPER,0,0,W,H);
  const m=46;ctx.save();ctx.beginPath();ctx.rect(m,m+120,W-2*m,H-2*m-240);ctx.clip();ctx.globalCompositeOperation='multiply';ctx.drawImage(A,0,0);ctx.globalAlpha=.32;ctx.drawImage(D,0,0);ctx.restore();
  ctx.lineWidth=12;ctx.strokeStyle='#120a08';ctx.strokeRect(m,m+120,W-2*m,H-2*m-240);ctx.restore();
  ctx.save();ctx.setTransform(1,0,0,1,0,0);ctx.font=`900 40px ${FONT2}`;ctx.fillStyle='#120a08';ctx.textAlign='left';ctx.fillText('НУ КОРОЧЕ #3',m,m+80);ctx.textAlign='right';ctx.fillStyle='#e0141e';ctx.fillText('★ ЛЮБОВЬ',W-m,m+80);ctx.restore();
  comicCap(t)};
function comicCap(t){const c=CHUNKS.find(c=>t>=c.s&&t<c.e);if(!c)return;const k=eob(clamp((t-c.s)/.2));const txt=c.map(w=>w.w.toUpperCase()).join(' ');ctx.save();ctx.translate(540,1560);ctx.scale(k,k);ctx.rotate(-.02);ctx.font=`900 64px ${FONT}`;const w=Math.min(900,ctx.measureText(txt).width+90),h=130;
  ctx.fillStyle='#fff';ctx.strokeStyle='#120a08';ctx.lineWidth=8;ctx.beginPath();ctx.ellipse(0,0,w/2,h/2+10,0,0,7);ctx.fill();ctx.stroke();ctx.beginPath();ctx.moveTo(-60,h/2);ctx.lineTo(-100,h/2+60);ctx.lineTo(-10,h/2+4);ctx.fill();ctx.stroke();ctx.fillStyle='#fff';ctx.beginPath();ctx.ellipse(0,0,w/2-5,h/2+5,0,0,7);ctx.fill();
  const sc=Math.min(1,(w-80)/ctx.measureText(txt).width);ctx.scale(sc,sc);let x=-ctx.measureText(txt).width/2;ctx.textBaseline='middle';c.forEach((wd,i)=>{const s=wd.w.toUpperCase()+(i<c.length-1?' ':'');const act=t>=wd.s-.03;ctx.fillStyle=act?((window.HLW||HL).test(wd.w.toUpperCase())?'#e0141e':'#120a08'):'rgba(18,10,8,.35)';ctx.textAlign='left';ctx.fillText(s,x,4);x+=ctx.measureText(s).width});ctx.restore()}
