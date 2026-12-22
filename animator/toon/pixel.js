// ===== стиль F: пиксель-арт 16-бит =====
const _rP=render;const PXW=216,PXH=384;
render=function(t){const cap=captions;captions=()=>{};const st=sticker;_rP(t);captions=cap;
  const S=offc('PXS');S.width=PXW;S.height=PXH;const g=S.getContext('2d');g.imageSmoothingEnabled=true;g.filter='saturate(1.5) contrast(1.15)';g.drawImage(cv,0,0,PXW,PXH);g.filter='none';
  const id=g.getImageData(0,0,PXW,PXH),d=id.data;for(let i=0;i<d.length;i+=4){for(let k=0;k<3;k++)d[i+k]=Math.round(d[i+k]/36)*36}g.putImageData(id,0,0);
  ctx.save();ctx.setTransform(1,0,0,1,0,0);ctx.imageSmoothingEnabled=false;ctx.drawImage(S,0,0,W,H);ctx.imageSmoothingEnabled=true;ctx.fillStyle='rgba(0,0,0,.12)';for(let y=0;y<H;y+=5)ctx.fillRect(0,y,W,2);
  const v=ctx.createRadialGradient(540,960,600,540,960,1250);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(0,0,20,.45)');ctx.fillStyle=v;ctx.fillRect(0,0,W,H);ctx.restore();pixCap(t)};
function pixCap(t){const c=CHUNKS.find(c=>t>=c.s&&t<c.e);if(!c)return;ctx.save();ctx.setTransform(1,0,0,1,0,0);const x0=60,y0=1440,w=960,h=230;ctx.fillStyle='#10103a';ctx.fillRect(x0,y0,w,h);ctx.strokeStyle='#fff';ctx.lineWidth=8;ctx.strokeRect(x0+8,y0+8,w-16,h-16);ctx.strokeStyle='#5c7cff';ctx.lineWidth=4;ctx.strokeRect(x0+20,y0+20,w-40,h-40);
  const sp=c[0].l!=null&&T.scenes[c[0].l]?T.scenes[c[0].l].sp:'K';ctx.fillStyle='#ffd23a';ctx.font='26px "Press Start 2P"';ctx.textAlign='left';ctx.textBaseline='top';ctx.fillText(sp==='D'?'ЛЕРА:':'ТЁМА:',x0+44,y0+40);
  let txt='';c.forEach(wd=>{if(t>=wd.s-.03)txt+=wd.w.toUpperCase()+' '});const full=c.map(w=>w.w.toUpperCase()).join(' ');ctx.font='34px "Press Start 2P"';let sz=34;while(ctx.measureText(full).width>w-90&&sz>20){sz-=2;ctx.font=`${sz}px "Press Start 2P"`}
  ctx.fillStyle='#fff';ctx.fillText(txt,x0+44,y0+100);if((t*3|0)%2)ctx.fillText('▼',x0+w-80,y0+h-70);ctx.restore()}
