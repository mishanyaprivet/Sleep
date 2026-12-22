// ===== 10 стилей субтитров (+ плашки сверху в том же стиле). Выбор: window.CAPSTYLE = 1..10 =====
window.CAPSTYLE=window.CAPSTYLE||7;
const CS={
 1:{name:'Классика TikTok',font:'900 96px Montserrat',fill:'#fff',act:'#ffe600',stroke:'#000',sw:22,shadow:0},
 2:{name:'Жёлтый MrBeast',font:'900 100px Montserrat',fill:'#ffe600',act:'#3dff6e',stroke:'#000',sw:24,shadow:10},
 3:{name:'Плашка-строка',font:'900 84px Nunito',fill:'#fff',act:'#ffd23a',box:'rgba(10,10,20,.72)'},
 4:{name:'Пилюля на слове',font:'900 92px Rubik',fill:'#fff',act:'#fff',stroke:'#120818',sw:22,pill:['#ff3a8a','#ff7a3a']},
 5:{name:'Градиент-комикс',font:'900 98px Unbounded',grad:['#ffe14a','#ff5a1f'],act:'#fff',stroke:'#2a0a00',sw:22,shadow:12,small:.82},
 6:{name:'Стикер',font:'900 94px Nunito',fill:'#fff',act:'#fff',stroke:'#1f6bff',sw:16,outer:'#000',tilt:1},
 7:{name:'Минимал + подчёркивание',font:'700 92px Oswald',fill:'#fff',act:'#fff',soft:1,under:'#ff3a6a'},
 8:{name:'Неон',font:'900 92px "Exo 2"',fill:'#eafcff',act:'#ffffff',glow:'#00e5ff',glowA:'#ff3af2'},
 9:{name:'Караоке-заливка',font:'900 94px Montserrat',fill:'#ffffff',act:'#ffd000',stroke:'#000',sw:20,karaoke:1},
 10:{name:'Одно слово крупно',font:'900 150px Unbounded',fill:'#fff',act:'#ffe600',stroke:'#000',sw:26,single:1,small:.75}};
function capWords(c){return c.map(w=>w.w.replace(/[.,:;…«»!?]+$/,'').replace(/^[«]/,'').toUpperCase())}
captions=function(t,y=1250){const c=CHUNKS.find(c=>t>=c.s&&t<c.e);if(!c)return;const S=CS[window.CAPSTYLE]||CS[1];const k=eob(clamp((t-c.s)/.2));
  ctx.save();ctx.translate(540,y);ctx.font=S.font;if(S.small)ctx.font=S.font.replace(/(\d+)px/,(m,n)=>Math.round(n*S.small)+'px');ctx.textBaseline='middle';ctx.textAlign='center';ctx.lineJoin='round';
  let words=capWords(c);let idx=c.map(w=>t>=w.s-.03);let cur=-1;idx.forEach((a,i)=>{if(a)cur=i});
  if(S.single){if(cur<0)cur=0;const s=words[cur];const w=c[cur];const kk=eob(clamp((t-w.s)/.18));const sz=ctx.measureText(s).width;const f=Math.min(1,900/sz);ctx.scale(f*(.6+.4*kk),f*(.6+.4*kk));ctx.rotate(Math.sin(cur*1.7)*.05);
    ctx.lineWidth=S.sw;ctx.strokeStyle=S.stroke;ctx.strokeText(s,6,12);ctx.fillStyle=S.stroke;ctx.fillText(s,6,12);ctx.strokeText(s,0,0);ctx.fillStyle=(window.HLW||HL).test(s)?S.act:S.fill;ctx.fillText(s,0,0);ctx.restore();return}
  const ws=words.map(s=>ctx.measureText(s).width);const gap=S.box?20:24;const tot=ws.reduce((a,b)=>a+b,0)+gap*(words.length-1);const fit=Math.min(1,940/tot);ctx.scale(fit*(.82+.18*k),fit*(.82+.18*k));
  if(S.box){const h=parseInt(S.font.match(/(\d+)px/)[1])*1.3;ctx.fillStyle=S.box;ctx.beginPath();ctx.roundRect(-tot/2-34,-h/2-6,tot+68,h+12,22);ctx.fill()}
  let x=-tot/2;words.forEach((s,i)=>{const w=c[i],act=idx[i],isCur=i===cur;const kw=(window.HLW||HL).test(s);ctx.save();ctx.translate(x+ws[i]/2,0);
    const b=isCur?1+.12*Math.max(0,1-(t-w.s)/.16):1;ctx.scale(b,b);if(S.tilt)ctx.rotate(((i*37)%7-3)*.012);
    const H=parseInt(ctx.font.match(/(\d+)px/)[1]);
    if(S.pill&&isCur){const g=ctx.createLinearGradient(-ws[i]/2,0,ws[i]/2,0);g.addColorStop(0,S.pill[0]);g.addColorStop(1,S.pill[1]);ctx.fillStyle='rgba(0,0,0,.35)';ctx.beginPath();ctx.roundRect(-ws[i]/2-18,-H*.6+8,ws[i]+36,H*1.2,H*.6);ctx.fill();ctx.fillStyle=g;ctx.beginPath();ctx.roundRect(-ws[i]/2-18,-H*.6,ws[i]+36,H*1.2,H*.6);ctx.fill()}
    if(S.glow){ctx.shadowColor=isCur?S.glowA:S.glow;ctx.shadowBlur=isCur?40:26;ctx.fillStyle=act?S.fill:'rgba(234,252,255,.45)';ctx.fillText(s,0,0);ctx.fillText(s,0,0);ctx.shadowBlur=0;ctx.lineWidth=3;ctx.strokeStyle=isCur?S.glowA:S.glow;ctx.strokeText(s,0,0);ctx.restore();x+=ws[i]+gap;return}
    if(S.soft){ctx.shadowColor='rgba(0,0,0,.75)';ctx.shadowBlur=18;ctx.shadowOffsetY=6;ctx.fillStyle=act?S.fill:'rgba(255,255,255,.55)';ctx.fillText(s,0,0);ctx.shadowColor='transparent';if(isCur){ctx.fillStyle=S.under;ctx.beginPath();ctx.roundRect(-ws[i]/2,H*.5,ws[i]*clamp((t-w.s)/Math.max(.1,w.e-w.s)),12,6);ctx.fill()}ctx.restore();x+=ws[i]+gap;return}
    if(S.box){ctx.fillStyle=isCur?S.act:(act?S.fill:'rgba(255,255,255,.55)');ctx.fillText(s,0,0);ctx.restore();x+=ws[i]+gap;return}
    if(S.outer){ctx.lineWidth=S.sw+16;ctx.strokeStyle=S.outer;ctx.strokeText(s,0,4)}
    if(S.shadow){ctx.lineWidth=S.sw;ctx.strokeStyle=S.stroke;ctx.strokeText(s,0,S.shadow);ctx.fillStyle=S.stroke;ctx.fillText(s,0,S.shadow)}
    if(S.sw&&!(S.pill&&isCur)){ctx.lineWidth=S.sw;ctx.strokeStyle=isCur&&S.outer?'#ff2a6a':S.stroke;ctx.strokeText(s,0,0)}
    let f;if(S.grad){f=ctx.createLinearGradient(0,-H/2,0,H/2);f.addColorStop(0,S.grad[0]);f.addColorStop(1,S.grad[1]);if(isCur)f=S.act}else f=isCur?S.act:(act?(kw&&S.act!=='#fff'?S.act:S.fill):(S.karaoke?S.fill:'rgba(255,255,255,.55)'));
    if(S.karaoke&&act){ctx.fillStyle=S.fill;ctx.fillText(s,0,0);const p=isCur?clamp((t-w.s)/Math.max(.12,w.e-w.s)):1;ctx.save();ctx.beginPath();ctx.rect(-ws[i]/2,-H,ws[i]*p,H*2);ctx.clip();ctx.fillStyle=S.act;ctx.fillText(s,0,0);ctx.restore()}
    else{if(!act&&S.grad)ctx.globalAlpha=.55;ctx.fillStyle=f;ctx.fillText(s,0,0)}
    ctx.restore();x+=ws[i]+gap});ctx.restore()};
// плашки сверху в стиле выбранных субтитров
const _pill=pill;pill=function(x,y,text,k=1,bg='#1d2450',fg='#fff',size=56){if(k<=0)return;if(window.PILLSKIP&&window.PILLSKIP.some(r=>r.test(text)))return;const S=CS[window.CAPSTYLE]||CS[1];const fam=S.font.replace(/^\d+ \d+px /,'');const wgt=S.font.split(' ')[0];
  ctx.save();ctx.translate(x,y);ctx.scale(k,k);ctx.font=`${wgt} ${size}px ${fam}`;ctx.textAlign='center';ctx.textBaseline='middle';ctx.lineJoin='round';const w=ctx.measureText(text).width;
  if(S.box){ctx.fillStyle=S.box;ctx.beginPath();ctx.roundRect(-w/2-30,-size*.75,w+60,size*1.5,18);ctx.fill();ctx.fillStyle=S.act;ctx.fillText(text,0,size*.04)}
  else if(S.glow){ctx.shadowColor=S.glow;ctx.shadowBlur=30;ctx.fillStyle='#fff';ctx.fillText(text,0,0);ctx.fillText(text,0,0)}
  else if(S.soft){ctx.shadowColor='rgba(0,0,0,.8)';ctx.shadowBlur=16;ctx.shadowOffsetY=5;ctx.fillStyle='#fff';ctx.fillText(text,0,0);ctx.shadowColor='transparent';ctx.fillStyle=S.under;ctx.fillRect(-w/2,size*.55,w,10)}
  else if(S.pill){const g=ctx.createLinearGradient(-w/2,0,w/2,0);g.addColorStop(0,S.pill[0]);g.addColorStop(1,S.pill[1]);ctx.fillStyle=g;ctx.beginPath();ctx.roundRect(-w/2-30,-size*.72,w+60,size*1.44,size*.72);ctx.fill();ctx.fillStyle='#fff';ctx.fillText(text,0,size*.04)}
  else{if(S.outer){ctx.lineWidth=S.sw*.7+12;ctx.strokeStyle=S.outer;ctx.strokeText(text,0,0)}if(S.shadow){ctx.lineWidth=S.sw*.7;ctx.strokeStyle=S.stroke;ctx.strokeText(text,0,6);ctx.fillStyle=S.stroke;ctx.fillText(text,0,6)}ctx.lineWidth=(S.sw||16)*.7;ctx.strokeStyle=S.stroke||'#000';ctx.strokeText(text,0,0);
    if(S.grad){const g=ctx.createLinearGradient(0,-size/2,0,size/2);g.addColorStop(0,S.grad[0]);g.addColorStop(1,S.grad[1]);ctx.fillStyle=g}else ctx.fillStyle=S.act==='#fff'?'#ffe600':S.act;ctx.fillText(text,0,0)}
  ctx.restore()};
const _header=header;header=function(l1,l2,c2,y=230,fs=62){const S=CS[window.CAPSTYLE]||CS[1];const fam=S.font.replace(/^\d+ \d+px /,'');const wgt=S.font.split(' ')[0];ctx.save();ctx.font=`${wgt} ${fs}px ${fam}`;ctx.textAlign='center';ctx.textBaseline='middle';ctx.lineJoin='round';
  [[l1,'#fff',y],[l2,S.act==='#fff'?'#ffe600':S.act,y+fs*1.16]].forEach(([s,c,yy])=>{if(!s)return;if(S.glow){ctx.shadowColor=S.glow;ctx.shadowBlur=26;ctx.fillStyle=c;ctx.fillText(s,540,yy);ctx.shadowBlur=0}else{ctx.lineWidth=fs*.26;ctx.strokeStyle='#000';ctx.strokeText(s,540,yy);ctx.fillStyle=c;ctx.fillText(s,540,yy)}});ctx.restore()};
