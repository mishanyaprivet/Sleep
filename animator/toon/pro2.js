// ===== PRO2: руки на теле, ноги, необычная мимика, красивые субтитры, без вспышек =====
window.NOFLASH=1;
Object.assign(PEXP,{joy:{open:1,lid:0,bi:10,bo:8,fur:0,sm:.7,mo:.35,eyeMode:'happy'},bulge:{open:1.45,lid:0,bi:28,bo:20,fur:0,sm:0,mo:.2,eyeMode:'big',mm:'wavy'},
 pout:{open:.9,lid:.3,bi:-14,bo:8,fur:1,sm:0,mo:0,mm:'pout',puff:1},dead:{open:1,lid:0,bi:10,bo:-4,fur:0,sm:0,mo:.3,eyeMode:'x',mm:'tongue'},
 sleepy:{open:.3,lid:.8,bi:2,bo:-6,fur:0,sm:0,mo:.12,mm:'drool'},smug:{open:.85,lid:.5,bi:-6,bo:10,fur:0,sm:.45,mo:0,smirk:1,wink:1},
 cry2:{open:.6,lid:.3,bi:24,bo:-12,fur:0,sm:-.5,mo:.2,mm:'wavy'},kissy:{open:1,lid:0,bi:8,bo:8,fur:0,sm:0,mo:0,eyeMode:'happy',mm:'pout'},
 squish:{open:1.3,lid:0,bi:20,bo:24,fur:0,sm:-.2,mo:.6,eyeMode:'big',mm:'tongue'}});
const _pEye=pEye;pEye=function(sp,st,e,s,t){
  if(e.eyeMode==='happy'||(e.wink&&s<0)){ctx.save();ctx.translate(s*86,-8);ctx.scale(s,1);const p=new Path2D();p.moveTo(-48,10);p.quadraticCurveTo(2,-34,54,6);strokeP(p,'#1a0d08',sp.fem?11:9);if(sp.fem){[[30,-12],[44,-4]].forEach(([x,y])=>{const q=new Path2D();q.moveTo(x,y);q.lineTo(x+10,y-12);strokeP(q,'#1a0d08',3.5)})}ctx.restore();return}
  if(e.eyeMode==='x'){ctx.save();ctx.translate(s*86,-8);const a=new Path2D('M-34 -30 L34 30 M34 -30 L-34 30');strokeP(a,'#1a0d08',11);ctx.restore();return}
  if(e.eyeMode==='big'){const e2=Object.assign({},e,{open:s>0?1.55:1.2});ctx.save();ctx.translate(s*6,0);ctx.scale(s>0?1.18:1.02,s>0?1.18:1.02);_pEye(sp,st,e2,s,t);ctx.restore();return}
  _pEye(sp,st,e,s,t)};
const _pMouth=pMouth;pMouth=function(sp,st,e,t){
  if(e.puff){blurEll(-120,95,50,40,'rgba(255,120,120,.45)',8);blurEll(120,95,50,40,'rgba(255,120,120,.4)',8)}
  if(e.mm==='wavy'){const p=new Path2D();p.moveTo(-60,155);for(let i=1;i<=6;i++)p.quadraticCurveTo(-60+i*20-10,155+(i%2?-12:12),-60+i*20,155);strokeP(p,PO,7);return}
  if(e.mm==='pout'){const p=new Path2D('M-26 150 C-30 128 -6 120 0 130 C6 120 30 128 26 150 C30 172 -30 172 -26 150 Z');ctx.fillStyle=sp.fem?sp.lip:mix(sp.lip,sp.skin,.3);ctx.fill(p);strokeP(p,PO,4.5);ell(-6,160,8,4,'rgba(255,255,255,.6)');return}
  if(e.mm==='tongue'){_pMouth(sp,st,Object.assign({},e,{mo:Math.max(e.mo,.55)}),t);const tg=new Path2D('M-26 175 C-28 230 28 230 26 175 Z');ctx.fillStyle='#e8607a';ctx.fill(tg);strokeP(tg,PO,4);strokeP(new Path2D('M0 182 L0 210'),'#b83a54',3);return}
  if(e.mm==='drool'){_pMouth(sp,st,e,t);const k=(t*.6)%1;ctx.save();ctx.translate(40,162);const d=new Path2D(`M0 0 C6 ${20+k*40} 10 ${30+k*50} 0 ${36+k*55} C-10 ${30+k*50} -6 ${20+k*40} 0 0 Z`);ctx.fillStyle='rgba(170,225,255,.85)';ctx.fill(d);strokeP(d,'#4a8ac8',2);ctx.restore();return}
  _pMouth(sp,st,e,t)};
// ---- ноги ----
function pLegs(sp,st,t){const pj=sp.pants||(sp.fem?null:shc(sp.col,-.2));const shoe=sp.shoe||'#f4f4f8';const wk=st.walk;
  [-1,1].forEach(s=>{const ph=wk!=null?Math.sin(wk+(s>0?Math.PI:0)):0;const hip=[s*110,1180];const kneeA=ph*.32,shinA=ph*.32-Math.max(0,-ph)*.5;
    const K=[hip[0]+Math.sin(kneeA)*520,hip[1]+Math.cos(kneeA)*520],A=[K[0]+Math.sin(shinA)*500,K[1]+Math.cos(shinA)*500];
    const leg=(a,b,w,col)=>{const p=new Path2D();p.moveTo(a[0],a[1]);p.lineTo(b[0],b[1]);strokeP(p,PO,w+12);strokeP(p,col,w)};
    const skin=sp.skin;const thighC=sp.fem?(sp.shorts?skin:sp.legCol||skin):pj,shinC=sp.fem?skin:pj;
    const ol=(a,b,w)=>{const p=new Path2D();p.moveTo(a[0],a[1]);p.lineTo(b[0],b[1]);strokeP(p,PO,w+12)};const fl=(a,b,w,c)=>{const p=new Path2D();p.moveTo(a[0],a[1]);p.lineTo(b[0],b[1]);strokeP(p,c,w)};ol(hip,K,170);ol(K,A,140);fl(hip,K,170,thighC);fl(K,A,140,shinC);ell(K[0],K[1],74,74,shinC===thighC?thighC:shinC);
    const sh2=new Path2D();sh2.moveTo(hip[0]+s*40,hip[1]);sh2.lineTo(K[0]+s*35,K[1]);sh2.lineTo(A[0]+s*30,A[1]);ctx.save();ctx.filter='blur(6px)';strokeP(sh2,'rgba(0,0,0,.25)',50);ctx.restore();
    const hl=new Path2D();hl.moveTo(hip[0]-s*45,hip[1]+40);hl.lineTo(K[0]-s*40,K[1]);hl.lineTo(A[0]-s*35,A[1]-40);strokeP(hl,'rgba(255,255,255,.22)',14);
    if(!sp.fem||sp.pants){const kn=new Path2D();kn.moveTo(K[0]-40,K[1]-10);kn.quadraticCurveTo(K[0],K[1]+20,K[0]+40,K[1]-10);strokeP(kn,'rgba(0,0,0,.25)',6)}
    ctx.save();ctx.translate(A[0],A[1]+40);const F=new Path2D('M-85 -30 C-95 40 -60 70 0 70 C70 70 100 40 90 -30 C60 -60 -60 -60 -85 -30 Z');const fg=ctx.createLinearGradient(0,-60,0,70);fg.addColorStop(0,'#ffffff');fg.addColorStop(1,shc(shoe,-.25));ctx.fillStyle=sp.fem?'#ff9ac0':fg;ctx.fill(F);strokeP(F,PO,6);if(sp.fem){ell(0,-10,30,20,'#fff',4)}else{strokeP(new Path2D('M-60 30 H60'),'#c8c8d0',5)}ctx.restore()});
  if(sp.fem){const Sh=new Path2D('M-270 1120 H270 L285 1390 L30 1390 L0 1330 L-30 1390 L-285 1390 Z');const g=ctx.createLinearGradient(-280,0,280,0);g.addColorStop(0,sp.colL);g.addColorStop(1,sp.colD);ctx.fillStyle=g;ctx.fill(Sh);ctx.save();ctx.clip(Sh);for(let i=0;i<6;i++)ell(-200+i*80,1250+(i%2)*40,14,14,'rgba(255,255,255,.55)');ctx.restore();strokeP(Sh,PO,6)}
  else{const Hp=new Path2D('M-265 1100 H265 L280 1330 L20 1330 L0 1250 L-20 1330 L-280 1330 Z');ctx.fillStyle=pj;ctx.fill(Hp);blurFill(new Path2D('M60 1100 H280 V1330 H80 Z'),'rgba(0,0,0,.3)',10);strokeP(Hp,PO,6)}}
// ---- руки (двухзвенная, всегда от плеча) ----
function pHand2(sp,x,y,rot,sc,mir,pose,item){ctx.save();ctx.translate(x,y);ctx.rotate(rot);ctx.scale(sc*mir,sc);if(sp.glove)sp=Object.assign({},sp,{skin:sp.glove,sh:shc(sp.glove,-.3)});
  if(item&&PITEM[item]){ctx.save();ctx.scale(mir,1);PITEM[item]();ctx.restore()}
  const fing=pose==='grip'?[[-48,-30,0,70],[-16,-50,0,78],[16,-48,0,74],[46,-36,0,64]]:pose==='fist'?[[-48,-10,0,40],[-16,-18,0,44],[16,-16,0,42],[46,-8,0,38]]:pose==='point'?[[-48,-20,0,46],[-16,-80,0,140],[16,-26,0,46],[46,-16,0,40]]:[[-50,-60,-.18,110],[-17,-80,-.05,124],[17,-78,.05,120],[48,-60,.2,100]];
  fing.forEach(([fx,fy,fr,fl])=>{ctx.save();ctx.translate(fx,fy+40);ctx.rotate(fr);const F=new Path2D(`M-18 0 L-18 ${-fl+18} A18 18 0 0 1 18 ${-fl+18} L18 0 Z`);ctx.fillStyle=sp.skin;ctx.fill(F);blurFill(new Path2D(`M4 0 L4 ${-fl+10} L18 ${-fl+18} L18 0 Z`),sp.sh,3,.8);strokeP(F,PO,5);if(!sp.glove){const n=new Path2D();n.moveTo(-9,-fl+24);n.quadraticCurveTo(0,-fl+14,9,-fl+24);strokeP(n,sp.deep,2.5,.7)}ctx.restore()});
  const Pm=new Path2D('M-72 -20 C-74 60 -62 120 0 125 C62 120 76 60 72 -20 C40 -42 -40 -42 -72 -20 Z');ctx.fillStyle=sp.skin;ctx.fill(Pm);blurFill(new Path2D('M10 -30 L80 -30 L80 130 L20 130 Z'),sp.sh,8,.7);strokeP(Pm,PO,5);
  const Th=new Path2D('M-66 40 C-112 20 -132 -22 -120 -50 C-108 -68 -84 -52 -70 -20 Z');ctx.fillStyle=sp.skin;ctx.fill(Th);strokeP(Th,PO,5);if(sp.glove)fillStroke(new Path2D('M-76 100 H76 V140 H-76 Z'),'#fff',5);ctx.restore()}
function pArm(sp,s,tg,t){const S=[s*(sp.top==='cami'?262:300),560],a=340,b=330;const tx=tg.x,ty=tg.y;let dx=tx-S[0],dy=ty-S[1];let d=Math.hypot(dx,dy);const md=a+b-4;if(d>md){dx*=md/d;dy*=md/d;d=md}if(d<60)d=60;
  const th=Math.atan2(dy,dx),al=Math.acos(clamp((a*a+d*d-b*b)/(2*a*d),-1,1));const E1=[S[0]+Math.cos(th+al)*a,S[1]+Math.sin(th+al)*a],E2=[S[0]+Math.cos(th-al)*a,S[1]+Math.sin(th-al)*a];const E=(s*E1[0]>s*E2[0])?E1:E2;const Wp=[S[0]+dx,S[1]+dy];
  const bare=sp.top==='cami';const col=bare?sp.skin:sp.col,colD=bare?sp.sh:sp.colD,colL=bare?shc(sp.skin,.15):sp.colL;
  const seg=(p,q,w)=>{const P1=new Path2D();P1.moveTo(p[0],p[1]);P1.lineTo(q[0],q[1]);strokeP(P1,PO,w+12);strokeP(P1,col,w);const n=[-(q[1]-p[1]),q[0]-p[0]];const L=Math.hypot(...n);const o=[n[0]/L*w*.28*s,n[1]/L*w*.28*s];const P2=new Path2D();P2.moveTo(p[0]+o[0],p[1]+o[1]);P2.lineTo(q[0]+o[0],q[1]+o[1]);ctx.save();ctx.filter='blur(4px)';strokeP(P2,colD,w*.35,.8);ctx.restore();const P3=new Path2D();P3.moveTo(p[0]-o[0],p[1]-o[1]);P3.lineTo(q[0]-o[0],q[1]-o[1]);strokeP(P3,colL,w*.14,.6)};
  const w1=bare?112:132,w2=bare?98:118;const pl=(p,q,w,c)=>{const P1=new Path2D();P1.moveTo(p[0],p[1]);P1.lineTo(q[0],q[1]);strokeP(P1,c,w)};pl(S,E,w1+12,PO);pl(E,Wp,w2+12,PO);pl(S,E,w1,col);pl(E,Wp,w2,col);ell(E[0],E[1],w2/2+4,w2/2+4,col);
  const seg2=(p,q,w)=>{const n=[-(q[1]-p[1]),q[0]-p[0]];const L=Math.hypot(...n);const o=[n[0]/L*w*.28*s,n[1]/L*w*.28*s];const P2=new Path2D();P2.moveTo(p[0]+o[0],p[1]+o[1]);P2.lineTo(q[0]+o[0],q[1]+o[1]);ctx.save();ctx.filter='blur(5px)';strokeP(P2,colD,w*.38,.75);ctx.restore();const P3=new Path2D();P3.moveTo(p[0]-o[0],p[1]-o[1]);P3.lineTo(q[0]-o[0],q[1]-o[1]);strokeP(P3,colL,w*.12,.5)};seg2(S,E,w1);seg2(E,Wp,w2);
  if(!bare){const cu=new Path2D();const ang=Math.atan2(Wp[1]-E[1],Wp[0]-E[0]);ctx.save();ctx.translate(Wp[0],Wp[1]);ctx.rotate(ang-Math.PI/2);fillStroke(new Path2D('M-66 -40 H66 V4 H-66 Z'),colD,6);ctx.restore()}
  const ang=Math.atan2(Wp[1]-E[1],Wp[0]-E[0]);pHand2(sp,Wp[0]+Math.cos(ang)*20,Wp[1]+Math.sin(ang)*20,ang+Math.PI/2+(tg.r||0),.82,s>0?1:-1,tg.pose||'open',tg.item)}
// пересобираем proChar: ноги → тело → голова → руки
proChar=function(x,y,s,sp,st={}){const t=st.t||0;ctx.save();ctx.translate(x,y);ctx.scale(s*(st.flip?-1:1),s);
  ctx.save();ctx.rotate(Math.sin(t*1.1+(sp.seed||0))*.01);pHairBack(sp,t);ctx.restore();
  if(st.legs){ctx.save();ctx.translate(0,-55);pLegs(sp,st,t);ctx.restore()}
  pBody(sp,st,t);
  ctx.save();ctx.translate(0,Math.sin(t*2.2)*2);ctx.rotate((st.tilt||0)+Math.sin(t*1.3+(sp.seed||0))*.015);pHead(sp,st,t);pHairFront(sp,t);ctx.restore();
  const br=Math.sin(t*2.2)*3-55;ctx.save();ctx.translate(0,br);const A=st.arms||{};const def=s2=>({x:s2*345,y:1180,pose:'open',r:0});
  if(!st.noArms){pArm(sp,-1,A.l||def(-1),t);pArm(sp,1,A.r||def(1),t)}ctx.restore();
  ctx.restore()};
// ---- красивые субтитры ----
captions=function(t,y=1250){const c=CHUNKS.find(c=>t>=c.s&&t<c.e);if(!c)return;const k=eob(clamp((t-c.s)/.22));const size=94;ctx.save();ctx.translate(540,y);ctx.font=`900 ${size}px ${FONT}`;ctx.textBaseline='middle';ctx.textAlign='center';ctx.lineJoin='round';
  const words=c.map(w=>w.w.replace(/[.,:;…«»]+$/,'').replace(/^[«]/,'').toUpperCase());const ws=words.map(s=>ctx.measureText(s).width);const gap=24;let tot=ws.reduce((a,b)=>a+b,0)+gap*(words.length-1);const fit=Math.min(1,940/tot);
  ctx.scale(fit*(.7+.3*k),fit*(.7+.3*k));ctx.globalAlpha=clamp(k*2);let x=-tot/2;const HLr=window.HLW||HL;const cols=[['#ffe94a','#ffb020'],['#7dff8a','#20c060'],['#ff8ad0','#ff3a8a']];
  words.forEach((s,i)=>{const w=c[i],act=t>=w.s-.03,cur=act&&(!c[i+1]||t<c[i+1].s-.03);const kw=HLr.test(s);ctx.save();ctx.translate(x+ws[i]/2,0);const bounce=cur?1+.14*Math.max(0,1-(t-w.s)/.18):1;ctx.scale(bounce,bounce);ctx.rotate(cur?-.03:0);
    if(cur){ctx.fillStyle='rgba(0,0,0,.35)';ctx.beginPath();ctx.roundRect(-ws[i]/2-18,-size*.62+10,ws[i]+36,size*1.24,26);ctx.fill();const bg=ctx.createLinearGradient(0,-size*.6,0,size*.6);const cc=kw?cols[0]:['#6a5cff','#3a2ad0'];bg.addColorStop(0,cc[0]);bg.addColorStop(1,cc[1]);ctx.fillStyle=bg;ctx.beginPath();ctx.roundRect(-ws[i]/2-18,-size*.62,ws[i]+36,size*1.24,26);ctx.fill();ctx.strokeStyle='#fff';ctx.lineWidth=5;ctx.stroke()}
    if(!cur){ctx.lineWidth=24;ctx.strokeStyle='#120818';ctx.strokeText(s,0,9);ctx.fillStyle='#120818';ctx.fillText(s,0,9);ctx.strokeText(s,0,0)}else{ctx.lineWidth=8;ctx.strokeStyle=kw?'#fff6c0':'#1a0d40';ctx.strokeText(s,0,0)}
    let fill;if(!act)fill='rgba(255,255,255,.5)';else if(kw&&!cur){const g=ctx.createLinearGradient(0,-size/2,0,size/2);g.addColorStop(0,cols[0][0]);g.addColorStop(1,cols[0][1]);fill=g}else{const g=ctx.createLinearGradient(0,-size/2,0,size/2);g.addColorStop(0,'#ffffff');g.addColorStop(1,'#e2e6ff');fill=g}
    ctx.fillStyle=cur?(kw?'#2a1400':'#ffffff'):fill;ctx.fillText(s,0,0);ctx.restore();x+=ws[i]+gap});ctx.restore()};
