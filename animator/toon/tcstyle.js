// ===== субтитры и надписи как в тру-крайм роликах =====
const TCF='"Inter Display","Inter",sans-serif';
function tcRR(x,y,w,h,r){ctx.beginPath();ctx.moveTo(x+r,y);ctx.arcTo(x+w,y,x+w,y+h,r);ctx.arcTo(x+w,y+h,x,y+h,r);ctx.arcTo(x,y+h,x,y,r);ctx.arcTo(x,y,x+w,y,r);ctx.closePath()}
captions=function(t,y=1250){const i=CHUNKS.findIndex((c,i)=>t>=c[0].s-0.04&&(i+1>=CHUNKS.length?t<=c[c.length-1].e+0.5:t<CHUNKS[i+1][0].s-0.04));if(i<0)return;const ch=CHUNKS[i];
  const fs=84;ctx.save();ctx.font=`900 ${fs}px ${TCF}`;ctx.textBaseline='middle';const items=ch.map(w=>w.w.toUpperCase());const sp=22;const widths=items.map(s=>ctx.measureText(s).width);
  let lines=[[]],lw=[0];items.forEach((it,j)=>{const L=lines.length-1;if(lw[L]+widths[j]>W-130&&lines[L].length){lines.push([]);lw.push(0)}lines[lines.length-1].push(j);lw[lines.length-1]+=widths[j]+sp});
  const ca=clamp((t-ch[0].s+.04)/.2);ctx.save();ctx.globalCompositeOperation='screen';const bw=Math.max(...lw)*.75+120;const g=ctx.createRadialGradient(W/2,y-10,10,W/2,y,bw);g.addColorStop(0,`rgba(255,200,140,${.16*ca})`);g.addColorStop(1,'rgba(255,200,140,0)');ctx.setTransform(1,0,0,.42,0,y*.58);ctx.fillStyle=g;ctx.fillRect(0,y-bw,W,bw*2);ctx.restore();
  const HLr=window.HLW||HL;
  lines.forEach((ln,li)=>{let x=W/2-(lw[li]-sp)/2;const yy=y+li*98-(lines.length-1)*49;
    ln.forEach(j=>{const w=ch[j];const active=t>=w.s-0.03;const bare=w.w.replace(/[^\p{L}0-9]/gu,'');const red=HLr.test(bare.toUpperCase());
      const k=clamp((t-w.s+0.03)/.14);const lift=active?(1-eo(k))*18:0;const sc=active?1+.08*Math.sin(Math.PI*clamp(k)):0.96;const ww=widths[j];
      ctx.save();ctx.translate(x+ww/2,yy+lift);ctx.scale(sc,sc);ctx.globalAlpha=active?1:.38;ctx.textAlign='center';ctx.lineJoin='round';
      ctx.shadowColor='rgba(0,0,0,.85)';ctx.shadowBlur=22;ctx.shadowOffsetY=6;ctx.lineWidth=11;ctx.strokeStyle='#0a0606';ctx.strokeText(items[j],0,0);ctx.shadowColor='transparent';
      if(red&&active){ctx.shadowColor='rgba(255,60,70,.85)';ctx.shadowBlur=30}else if(active){ctx.shadowColor='rgba(255,220,170,.35)';ctx.shadowBlur=18}
      const gr=ctx.createLinearGradient(0,-fs*.5,0,fs*.5);if(red){gr.addColorStop(0,'#ff8a90');gr.addColorStop(.35,'#ff4654');gr.addColorStop(1,'#b8101f')}else{gr.addColorStop(0,'#fffaf0');gr.addColorStop(.5,'#ffffff');gr.addColorStop(1,'#cfc6b8')}
      ctx.fillStyle=gr;ctx.fillText(items[j],0,0);ctx.shadowColor='transparent';
      if(active){const sw=clamp((t-w.s)/.45);if(sw<1){const bx=-ww/2-60+(ww+120)*sw;const lg=ctx.createLinearGradient(bx-50,0,bx+50,0);lg.addColorStop(0,'rgba(255,255,255,0)');lg.addColorStop(.5,'rgba(255,250,235,.85)');lg.addColorStop(1,'rgba(255,255,255,0)');ctx.fillStyle=lg;ctx.fillText(items[j],0,0)}
        const rg=ctx.createLinearGradient(0,-fs*.5,0,-fs*.1);rg.addColorStop(0,'rgba(255,245,225,.55)');rg.addColorStop(1,'rgba(255,245,225,0)');ctx.fillStyle=rg;ctx.fillText(items[j],0,0)}
      ctx.restore();x+=ww+sp})});ctx.restore()};
// стикер тру-крайма: плашка цвета bg, тень, тонкая белая рамка внутри
function tcSticker(x,y,text,bg,fg='#fff',scale=1,rot=-.05,size=46){if(scale<=0)return;if(y<440)y=440;
  ctx.save();ctx.translate(x,y);ctx.rotate(rot);ctx.scale(scale,scale);ctx.font=`900 ${size}px ${TCF}`;const w=ctx.measureText(text).width+56,h=size*1.55;
  ctx.fillStyle='rgba(0,0,0,.35)';tcRR(-w/2+6,-h/2+8,w,h,14);ctx.fill();ctx.fillStyle=bg;tcRR(-w/2,-h/2,w,h,14);ctx.fill();
  ctx.strokeStyle='rgba(255,255,255,.85)';ctx.lineWidth=4;tcRR(-w/2+7,-h/2+7,w-14,h-14,9);ctx.stroke();
  ctx.fillStyle=fg;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(text,0,3);ctx.restore()}
const TCCOL={'#1d2450':'#1b1b1b','#e0141e':'#7a1a1a','#b81f58':'#7a1a3a','#2a8a3a':'#1f5a2a','#c85a0a':'#7a3a10','#3a5a2a':'#2a3a1a','#2f5fd8':'#1a2a5a'};
pill=function(x,y,text,k=1,bg='#1d2450',fg='#fff',size=56){if(k<=0)return;tcSticker(x,y,text,TCCOL[bg]||'#1b1b1b','#fff',k,-.03,Math.min(52,size*.9))};
sticker=function(x,y,text,bg,fg='#fff',k=1,rot=-.05,size=46){tcSticker(x,y,text,TCCOL[bg]||bg,fg==='#1b1b1b'?'#fff':fg,k,rot,Math.min(56,size*.75))};
stamp=function(x,y,text,col,k,rot=-.18,size=96){if(k<=0)return;const s=lerp(2.2,1,eo(k)),a=clamp(k*2);
  ctx.save();ctx.translate(x,y);ctx.rotate(rot);ctx.scale(s,s);ctx.globalAlpha=a*.92;ctx.font=`900 ${size}px ${TCF}`;const w=ctx.measureText(text).width+60,h=size*1.4;
  ctx.strokeStyle=col;ctx.lineWidth=10;tcRR(-w/2,-h/2,w,h,12);ctx.stroke();ctx.fillStyle=col;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(text,0,6);ctx.restore();ctx.globalAlpha=1};
// заголовок: как метка-чип из тру-крайма (тёмная плашка с красной точкой) + вторая строка стикером
header=function(l1,l2,c2,y=230,fs=62){ctx.save();ctx.font=`800 34px ${TCF}`;const lab=l1;const w=ctx.measureText(lab).width+90;ctx.fillStyle='rgba(10,10,14,.72)';tcRR(540-w/2,y-35,w,70,35);ctx.fill();ctx.strokeStyle='rgba(255,255,255,.25)';ctx.lineWidth=2;tcRR(540-w/2,y-35,w,70,35);ctx.stroke();
  ctx.fillStyle='#e63946';ctx.beginPath();ctx.arc(540-w/2+38,y,11,0,7);ctx.fill();ctx.fillStyle='#f4f1ea';ctx.textAlign='left';ctx.textBaseline='middle';ctx.fillText(lab,540-w/2+62,y+2);ctx.restore();
  if(l2)tcSticker(540,y+110,l2,'#7a1a1a','#fff',1,-.03,54)};
window.PILLSKIP=null;
