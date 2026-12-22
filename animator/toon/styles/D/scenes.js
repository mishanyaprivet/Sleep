// ===== D: персонажи из тру-крайм движка (chars.part) в своей области видимости =====
{
// ================= HERO: individual characters with bodies, gestures, no grins =================
function shc(hex,f){const n=parseInt(hex.slice(1),16);let r=n>>16,g=(n>>8)&255,b=n&255;if(f<0){r*=1+f;g*=1+f;b*=1+f}else{r+=(255-r)*f;g+=(255-g)*f;b+=(255-b)*f}return `rgb(${r|0},${g|0},${b|0})`}
let STB=null;function stubbleTex(){if(STB)return STB;STB=document.createElement('canvas');STB.width=STB.height=512;const g=STB.getContext('2d');const r=rng(17);for(let i=0;i<9000;i++){g.fillStyle=`rgba(35,26,22,${.15+r()*.35})`;g.fillRect(r()*512,r()*512,1.1,1.1+r()*1.2)}return STB}
const EXP={neutral:{open:1,bi:0,bo:0,m:0},tired:{open:.62,bi:.02,bo:-.03,m:-.15},angry:{open:.8,bi:-.09,bo:.03,m:-.5},worried:{open:1.1,bi:.09,bo:-.02,m:-.35},scared:{open:1.35,bi:.1,bo:.04,m:-.2},surprised:{open:1.4,bi:.1,bo:.1,m:0},smirk:{open:.85,bi:-.01,bo:.02,m:.25},sad:{open:.8,bi:.08,bo:-.04,m:-.4},cold:{open:.78,bi:-.02,bo:.02,m:0}};
function heroHead(sp,st,R){const e=EXP[st.expr||'neutral']||EXP.neutral;const turn=st.turn||0,dx=turn*R*.17;const skin=sp.skin,sh=shc(skin,-.22),dk=shc(skin,-.55);
  const F={oval:[.9,.72,.28,1.08,1.25],square:[.94,.88,.42,1.05,1.2],long:[.84,.7,.3,1.24,1.3],round:[.98,.86,.34,1.0,1.18],heart:[.92,.6,.2,1.06,1.24],wide:[1.0,.95,.48,1.02,1.15]}[sp.face||'oval'];const [cw,jw,chw,chy,top]=F;
  const cY=-.1*R-(top-.1)*R/.75;const hp=new Path2D();hp.moveTo(-cw*R,-.1*R);hp.bezierCurveTo(-cw*R,cY,cw*R,cY,cw*R,-.1*R);hp.bezierCurveTo(cw*R,.35*R,jw*R,.5*R,jw*R*.93,.68*R);hp.bezierCurveTo(jw*R*.72,chy*R*.93,chw*R,chy*R,0,chy*R);hp.bezierCurveTo(-chw*R,chy*R,-jw*R*.72,chy*R*.93,-jw*R*.93,.68*R);hp.bezierCurveTo(-jw*R,.5*R,-cw*R,.35*R,-cw*R,-.1*R);hp.closePath();
  // back hair
  const hair=sp.hair,hs=sp.hairStyle;
  if(hs==='bob'||hs==='long'){ctx.fillStyle=shc(hair,-.25);ctx.beginPath();ctx.moveTo(-cw*R*1.12,(hs==='long'?1.6:.85)*R);ctx.bezierCurveTo(-cw*R*1.25,-top*R*1.1,cw*R*1.25,-top*R*1.1,cw*R*1.12,(hs==='long'?1.6:.85)*R);ctx.closePath();ctx.fill()}
  if(hs==='bun'){ctx.fillStyle=shc(hair,-.1);ctx.beginPath();ctx.ellipse(turn*R*.2,-top*R*.95,R*.42,R*.34,0,0,7);ctx.fill();ctx.strokeStyle=shc(hair,-.35);ctx.lineWidth=R*.03;ctx.beginPath();ctx.ellipse(turn*R*.2,-top*R*.95,R*.28,R*.2,.3,0,5);ctx.stroke()}
  // neck
  ctx.fillStyle=sh;ctx.beginPath();ctx.moveTo(-R*.44,R*.55);ctx.lineTo(-R*.5,R*1.45);ctx.lineTo(R*.5,R*1.45);ctx.lineTo(R*.44,R*.55);ctx.fill();const ng=ctx.createLinearGradient(0,R*.9,0,R*1.45);ng.addColorStop(0,'rgba(40,20,10,0)');ng.addColorStop(1,'rgba(40,20,10,.35)');ctx.fillStyle=ng;ctx.fillRect(-R*.5,R*.9,R*1.0,R*.55);ctx.fillStyle='rgba(40,20,10,.25)';ctx.beginPath();ctx.ellipse(0,chy*R*.98,R*.42,R*.16,0,0,7);ctx.fill();
  // ears
  [-1,1].forEach(s=>{const ex=s*cw*R*.99-dx*.4;if(turn*s<-.6)return;ctx.fillStyle=skin;ctx.beginPath();ctx.ellipse(ex,R*.02,R*.13*(sp.ears||1),R*.22*(sp.ears||1),s*.15,0,7);ctx.fill();ctx.strokeStyle=sh;ctx.lineWidth=R*.03;ctx.beginPath();ctx.arc(ex+s*R*.02,R*.02,R*.08,s>0?-1.3:1.8,s>0?1.3:4.4);ctx.stroke()});
  // head fill + shading
  ctx.fillStyle=skin;ctx.fill(hp);ctx.save();ctx.clip(hp);
  let g=ctx.createLinearGradient(-R,0,R,0);g.addColorStop(0,'rgba(255,245,230,.16)');g.addColorStop(.5,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(70,30,15,.30)');ctx.fillStyle=g;ctx.fillRect(-R*1.2,-R*1.5,R*2.4,R*3);
  ctx.fillStyle='rgba(70,30,15,.14)';ctx.beginPath();ctx.ellipse(R*.62+dx,R*.35,R*.32,R*.5,0,0,7);ctx.fill();
  ctx.fillStyle='rgba(255,245,235,.14)';[-1,1].forEach(q=>{ctx.beginPath();ctx.ellipse(q*R*.48+dx,R*.12,R*.18,R*.08,q*.3,0,7);ctx.fill()});ctx.beginPath();ctx.ellipse(dx*1.2-R*.02,-R*.02,R*.035,R*.2,0,0,7);ctx.fill();ctx.beginPath();ctx.ellipse(dx,chy*R*.86,R*.16,R*.07,0,0,7);ctx.fill();
  if(sp.blush){ctx.fillStyle='rgba(220,110,100,.16)';[-1,1].forEach(s=>{ctx.beginPath();ctx.ellipse(s*R*.48+dx,R*.28,R*.2,R*.12,0,0,7);ctx.fill()})}
  if(sp.ruddy){ctx.fillStyle='rgba(200,70,60,.16)';ctx.beginPath();ctx.ellipse(dx,R*.25,R*.75,R*.3,0,0,7);ctx.fill()}
  if(sp.stubble){ctx.save();ctx.globalAlpha=sp.stubble;const sb=new Path2D();sb.moveTo(-cw*R,R*.18);sb.quadraticCurveTo(0,R*.42,cw*R,R*.18);sb.lineTo(cw*R,R*1.4);sb.lineTo(-cw*R,R*1.4);sb.closePath();ctx.clip(sb);ctx.fillStyle='rgba(70,55,50,.2)';ctx.fillRect(-R*1.2,0,R*2.4,R*1.5);ctx.drawImage(stubbleTex(),-R,0,R*2,R*1.4);ctx.restore()}
  if(st.light){ctx.fillStyle=st.light;ctx.globalCompositeOperation='soft-light';ctx.fillRect(-R*1.2,-R*1.5,R*2.4,R*3);ctx.globalCompositeOperation='source-over'}
  if(st.under){const ug=ctx.createLinearGradient(0,-R,0,R);ug.addColorStop(0,`rgba(5,5,10,${.55*st.under})`);ug.addColorStop(1,`rgba(255,160,80,${.18*st.under})`);ctx.fillStyle=ug;ctx.fillRect(-R*1.2,-R*1.5,R*2.4,R*3)}
  ctx.save();ctx.translate(-R*.07,0);ctx.strokeStyle=st.rimFace||'rgba(255,240,215,.28)';ctx.lineWidth=R*.1;ctx.stroke(hp);ctx.restore();ctx.fillStyle='rgba(80,35,20,.16)';ctx.beginPath();ctx.moveTo(cw*R*.2,chy*R*.98);ctx.quadraticCurveTo(jw*R*.9,R*.8,cw*R*.95,R*.1);ctx.lineTo(cw*R*1.2,R*1.3);ctx.fill();
  ctx.restore();ctx.strokeStyle=dk;ctx.lineWidth=R*.025;ctx.stroke(hp);
  // wrinkles
  const wr=sp.wrinkles||0;ctx.strokeStyle=`rgba(110,55,35,${.35*wr+.1})`;ctx.lineWidth=R*.018;ctx.lineCap='round';
  if(wr>.3){for(let i=0;i<3;i++){ctx.beginPath();ctx.moveTo(-R*.42+dx,-R*.52-i*R*.1);ctx.quadraticCurveTo(dx,-R*.58-i*R*.1,R*.42+dx,-R*.52-i*R*.1);ctx.stroke()}}
  if(wr>0||e.m<-.3){[-1,1].forEach(s=>{ctx.beginPath();ctx.moveTo(s*R*.2+dx,R*.22);ctx.quadraticCurveTo(s*R*.36+dx,R*.42,s*R*.3+dx,R*.6);ctx.stroke()})}
  // eyes
  const ex=R*.34*(sp.eyeGap||1),ey=-R*.06,ew=R*.17*(sp.eyeW||1),open=e.open*(st.blink?1-clamp(st.blink):1),eh=R*.095*open*(sp.eyeH||1);const lk=(st.look||0)*R*.05,lky=(st.lookY||0)*R*.03;
  [-1,1].forEach(s=>{const far=(turn*s<0)?1-Math.abs(turn)*.35:1;const cx=s*ex+dx*(s*turn>0?1.1:.8),w=ew*far;
    if(sp.bags){ctx.strokeStyle=`rgba(110,60,50,${.3+.3*sp.bags})`;ctx.lineWidth=R*.02;for(let k=0;k<1+Math.round(sp.bags);k++){ctx.beginPath();ctx.moveTo(cx-w*.8,ey+R*.13+k*R*.05);ctx.quadraticCurveTo(cx,ey+R*.2+k*R*.05,cx+w*.9,ey+R*.12+k*R*.05);ctx.stroke()}}
    ctx.fillStyle='rgba(90,40,30,.18)';ctx.beginPath();ctx.ellipse(cx,ey-R*.02,w*1.25,R*.14,0,0,7);ctx.fill();
    if(eh<R*.012){ctx.strokeStyle=dk;ctx.lineWidth=R*.03;ctx.beginPath();ctx.moveTo(cx-w,ey);ctx.quadraticCurveTo(cx,ey+R*.03,cx+w,ey);ctx.stroke();return}
    const ep=new Path2D();ep.moveTo(cx-w,ey+R*.01);ep.bezierCurveTo(cx-w*.5,ey-eh*1.6,cx+w*.45,ey-eh*1.7,cx+w,ey-R*.005);ep.bezierCurveTo(cx+w*.5,ey+eh*1.15,cx-w*.5,ey+eh*1.1,cx-w,ey+R*.01);
    ctx.fillStyle='#f4efe8';ctx.fill(ep);ctx.save();ctx.clip(ep);const ir=R*.082*(sp.iris_s||1);ctx.fillStyle=sp.iris||'#5a4632';ctx.beginPath();ctx.arc(cx+lk,ey+lky,ir,0,7);ctx.fill();ctx.fillStyle='rgba(0,0,0,.25)';ctx.beginPath();ctx.arc(cx+lk,ey+lky,ir,0,7);ctx.lineWidth=R*.012;ctx.strokeStyle='rgba(0,0,0,.4)';ctx.stroke();ctx.fillStyle='#0d0a08';ctx.beginPath();ctx.arc(cx+lk,ey+lky,ir*.48,0,7);ctx.fill();ctx.fillStyle='rgba(255,255,255,.9)';ctx.beginPath();ctx.arc(cx+lk-ir*.3,ey+lky-ir*.35,ir*.22,0,7);ctx.fill();
      ctx.fillStyle='rgba(60,30,20,.28)';ctx.fillRect(cx-w,ey-eh*2,w*2,eh*.9);const lid=sp.lid||0;if(lid){ctx.fillStyle=skin;ctx.beginPath();ctx.moveTo(cx-w*1.1,ey-eh*2);ctx.lineTo(cx+w*1.1,ey-eh*2);ctx.lineTo(cx+w*1.1,ey-eh*(1.6-lid*1.6));ctx.quadraticCurveTo(cx,ey-eh*(1.9-lid*2.2),cx-w*1.1,ey-eh*(1.4-lid*1.6));ctx.fill()}ctx.restore();
    ctx.strokeStyle=sp.lash||dk;ctx.lineWidth=R*(sp.fem?.04:.03);ctx.beginPath();ctx.moveTo(cx-w*1.02,ey+R*.01);ctx.bezierCurveTo(cx-w*.5,ey-eh*1.6,cx+w*.45,ey-eh*1.7,cx+w*1.05,ey-R*.01);ctx.stroke();if(sp.fem){ctx.beginPath();ctx.moveTo(cx+s*w*1.0,ey-R*.01);ctx.lineTo(cx+s*w*1.25,ey-R*.06);ctx.stroke()}
    ctx.strokeStyle='rgba(110,60,45,.5)';ctx.lineWidth=R*.016;ctx.beginPath();ctx.moveTo(cx-w*1.05,ey-eh*2.3-R*.02);ctx.quadraticCurveTo(cx,ey-eh*2.9-R*.03,cx+w*1.05,ey-eh*2.2-R*.02);ctx.stroke()});
  // brows
  const bt=R*.055*(sp.browT||1);ctx.fillStyle=sp.browCol||shc(hair,-.2);
  [-1,1].forEach(s=>{const far=(turn*s<0)?1-Math.abs(turn)*.3:1;const i0=s*R*.12+dx,o0=s*R*(.52*(sp.eyeGap||1))*far+dx;const by=ey-R*.25-(sp.browY||0)*R;let yi=by-e.bi*R,yo=by-e.bo*R-(sp.browArch||0)*R*.04;if(st.expr==='smirk'&&s>0){yi-=R*.04;yo-=R*.05}
    ctx.beginPath();ctx.moveTo(i0,yi+bt*.5);ctx.quadraticCurveTo((i0+o0)/2,Math.min(yi,yo)-R*.05-(sp.browArch||0)*R*.06,o0,yo+bt*.2);ctx.lineTo(o0,yo-bt*.2);ctx.quadraticCurveTo((i0+o0)/2,Math.min(yi,yo)-R*.05-bt-(sp.browArch||0)*R*.06,i0,yi-bt*.6);ctx.closePath();ctx.fill()});
  // nose
  const nt=sp.nose||'straight',nl=R*({straight:.36,big:.42,snub:.28,hook:.4,small:.3}[nt]),nw=R*({straight:.11,big:.16,snub:.1,hook:.12,small:.08}[nt]);const nx=dx*1.25;
  ctx.fillStyle='rgba(120,55,35,.22)';ctx.beginPath();ctx.moveTo(nx+R*.04,ey);if(nt==='hook')ctx.quadraticCurveTo(nx+R*.16,ey+nl*.4,nx+nw*.9,ey+nl*.95);else ctx.quadraticCurveTo(nx+R*.09,ey+nl*.6,nx+nw,ey+nl);ctx.lineTo(nx+nw*.2,ey+nl*1.08);ctx.quadraticCurveTo(nx+R*.02,ey+nl*.5,nx-R*.01,ey);ctx.fill();
  ctx.fillStyle='rgba(255,240,225,.25)';ctx.beginPath();ctx.ellipse(nx-R*.015,ey+nl*.92,nw*.45,nw*.35,0,0,7);ctx.fill();
  ctx.strokeStyle='rgba(110,50,30,.6)';ctx.lineWidth=R*.02;ctx.beginPath();ctx.moveTo(nx-nw,ey+nl*.98);ctx.quadraticCurveTo(nx-nw*.9,ey+nl*1.1,nx-nw*.35,ey+nl*1.08);ctx.moveTo(nx+nw,ey+nl*.98);ctx.quadraticCurveTo(nx+nw*.9,ey+nl*1.1,nx+nw*.35,ey+nl*1.08);ctx.stroke();
  // mustache
  const my=ey+nl+R*.24,mw=R*.24*(sp.mouthW||1);
  // mouth
  const tk=st.talk||0;const mc=e.m;const mx=dx*1.15;const lipC=sp.lips||shc(skin,-.35);
  ctx.save();ctx.translate(mx,my);
  if(st.expr==='scared'||st.expr==='surprised'||tk>.08){const oh=R*(.04+.14*Math.max(tk,st.expr==='scared'?.6:st.expr==='surprised'?.5:0)),ow=mw*(st.expr==='scared'?.6:.8-tk*.15);
    ctx.fillStyle='#3a1416';ctx.beginPath();ctx.moveTo(-ow,0);ctx.bezierCurveTo(-ow*.6,-oh*.55-mc*R*.03,ow*.6,-oh*.55-mc*R*.03,ow,0);ctx.bezierCurveTo(ow*.6,oh*1.25,-ow*.6,oh*1.25,-ow,0);ctx.fill();ctx.save();ctx.clip();ctx.fillStyle='#ece6da';ctx.fillRect(-ow,-oh,ow*2,oh*.55);ctx.fillStyle='#9a4a4a';ctx.beginPath();ctx.ellipse(0,oh*.9,ow*.6,oh*.35,0,0,7);ctx.fill();ctx.restore();
    ctx.strokeStyle=lipC;ctx.lineWidth=R*(sp.fem?.04:.025);ctx.beginPath();ctx.moveTo(-ow,0);ctx.bezierCurveTo(-ow*.6,-oh*.55,ow*.6,-oh*.55,ow,0);ctx.stroke()}
  else{const lc=mc*R*.07,rc=(st.expr==='smirk'?R*.09:mc*R*.07);ctx.strokeStyle=shc(skin,-.5);ctx.lineWidth=R*.026;ctx.beginPath();ctx.moveTo(-mw,-lc);ctx.quadraticCurveTo(0,R*.012,mw,-rc);ctx.stroke();
    if(sp.lips){ctx.fillStyle=sp.lips;ctx.beginPath();ctx.moveTo(-mw,-lc);ctx.quadraticCurveTo(-mw*.4,-R*.06,0,-R*.035);ctx.quadraticCurveTo(mw*.4,-R*.06,mw,-rc);ctx.quadraticCurveTo(0,R*.01,-mw,-lc);ctx.fill();ctx.beginPath();ctx.moveTo(-mw*.9,-lc+R*.005);ctx.quadraticCurveTo(0,R*.09,mw*.9,-rc+R*.005);ctx.quadraticCurveTo(0,R*.015,-mw*.9,-lc+R*.005);ctx.fill();ctx.fillStyle='rgba(255,255,255,.25)';ctx.beginPath();ctx.ellipse(-mw*.2,R*.045,mw*.25,R*.012,0,0,7);ctx.fill()}
    else{ctx.fillStyle='rgba(120,60,45,.25)';ctx.beginPath();ctx.ellipse(0,R*.06,mw*.55,R*.03,0,0,7);ctx.fill()}}
  ctx.restore();
  if(sp.mustache){ctx.fillStyle=sp.mustacheCol||shc(hair,-.1);ctx.beginPath();ctx.moveTo(mx-mw*1.25,my+R*.02);ctx.quadraticCurveTo(mx-mw*.6,my-R*.16,mx,my-R*.09);ctx.quadraticCurveTo(mx+mw*.6,my-R*.16,mx+mw*1.25,my+R*.02);ctx.quadraticCurveTo(mx,my-R*.05,mx-mw*1.25,my+R*.02);ctx.fill()}
  if(sp.mole){ctx.fillStyle='#5a3226';ctx.beginPath();ctx.arc(R*.34+dx,R*.42,R*.022,0,7);ctx.fill()}
  if(sp.freckles){ctx.fillStyle='rgba(160,90,50,.45)';const r=rng(3);for(let i=0;i<22;i++){const s=r()<.5?-1:1;ctx.beginPath();ctx.arc(s*R*(.22+r()*.3)+dx,R*(.08+r()*.18),R*.012,0,7);ctx.fill()}}
  if(sp.scar){ctx.strokeStyle='rgba(150,80,70,.7)';ctx.lineWidth=R*.025;ctx.beginPath();ctx.moveTo(-R*.62+dx,-R*.3);ctx.lineTo(-R*.5+dx,R*.05);ctx.stroke()}
  // front hair
  const hcol=hair,hd=shc(hair,-.3),hl=shc(hair,.25);ctx.fillStyle=hcol;
  const hairline=-R*.58-(sp.forehead||0)*R;
  if(hs==='messy'||hs==='side'||hs==='crew'||hs==='slick'){const vol=hs==='crew'?.08:hs==='slick'?.1:hs==='side'?.2:.24;ctx.beginPath();ctx.moveTo(-cw*R*1.02,R*.0);ctx.lineTo(-cw*R*1.03,hairline+R*.1);ctx.bezierCurveTo(-cw*R*1.05,cY-vol*R*2,cw*R*1.05,cY-vol*R*2,cw*R*1.03,hairline+R*.1);ctx.lineTo(cw*R*1.02,R*.0);ctx.lineTo(cw*R*.9,R*-.05);
    if(hs==='side'){ctx.lineTo(cw*R*.85,hairline);ctx.quadraticCurveTo(R*.2,hairline-R*.12,-R*.25+dx,hairline-R*.18);ctx.quadraticCurveTo(-R*.6,hairline+R*.05,-cw*R*.88,hairline+R*.2)}
    else if(hs==='messy'){ctx.lineTo(cw*R*.85,hairline+R*.06);ctx.lineTo(cw*R*.55,hairline+R*.2);ctx.lineTo(cw*R*.4,hairline+R*.04);ctx.lineTo(R*.1,hairline+R*.26);ctx.lineTo(-R*.05,hairline+R*.05);for(let i=0;i<6;i++){const x=cw*R*.85-(i+1)*cw*R*1.7/6;ctx.lineTo(x+R*.1,hairline+R*(i%2?.14:.02));}ctx.lineTo(-cw*R*.88,hairline+R*.1)}
    else{ctx.lineTo(cw*R*.86,hairline+R*.05);ctx.quadraticCurveTo(0,hairline-R*.06,-cw*R*.86,hairline+R*.05)}
    ctx.lineTo(-cw*R*.9,R*-.05);ctx.closePath();ctx.fill();ctx.save();ctx.clip();ctx.strokeStyle=hd;ctx.lineWidth=R*.025;for(let i=0;i<7;i++){ctx.beginPath();const x=-cw*R*.8+i*cw*R*.27;ctx.moveTo(x,hairline-R*.02);ctx.quadraticCurveTo(x+R*.08,hairline-R*.4,x+R*.22,cY*.92);ctx.stroke()}
    ctx.strokeStyle=hl;ctx.globalAlpha=.5;ctx.lineWidth=R*.04;ctx.beginPath();ctx.moveTo(-R*.5,cY*.82);ctx.quadraticCurveTo(-R*.1,cY*1.05,R*.35,cY*.9);ctx.stroke();ctx.globalAlpha=1;ctx.restore()}
  else if(hs==='balding'){ctx.beginPath();ctx.moveTo(-cw*R*1.03,R*.05);ctx.quadraticCurveTo(-cw*R*1.1,-R*.6,-cw*R*.6,-R*.85);ctx.lineTo(-cw*R*.75,-R*.4);ctx.lineTo(-cw*R*.9,R*-.02);ctx.fill();ctx.beginPath();ctx.moveTo(cw*R*1.03,R*.05);ctx.quadraticCurveTo(cw*R*1.1,-R*.6,cw*R*.6,-R*.85);ctx.lineTo(cw*R*.75,-R*.4);ctx.lineTo(cw*R*.9,R*-.02);ctx.fill();
    ctx.fillStyle='rgba(255,255,255,.18)';ctx.beginPath();ctx.ellipse(-R*.2,cY*.82,R*.3,R*.1,-.2,0,7);ctx.fill()}
  else if(hs==='bob'||hs==='bun'||hs==='long'){ctx.beginPath();ctx.moveTo(-cw*R*1.05,R*(hs==='bun'?-.1:.4));ctx.bezierCurveTo(-cw*R*1.12,cY*1.12,cw*R*1.12,cY*1.12,cw*R*1.05,R*(hs==='bun'?-.1:.4));ctx.lineTo(cw*R*.92,R*-.1);ctx.quadraticCurveTo(cw*R*.6,hairline-R*.05,R*.1+dx,hairline-R*.12);ctx.quadraticCurveTo(-R*.4,hairline+R*.08,-cw*R*.92,R*-.05);ctx.closePath();ctx.fill();ctx.save();ctx.clip();
    ctx.strokeStyle=hd;ctx.lineWidth=R*.02;for(let i=0;i<8;i++){ctx.beginPath();ctx.moveTo(R*.1+dx,hairline-R*.1);ctx.quadraticCurveTo(-R*.9+i*R*.26,cY*1.0,-cw*R*1.0+i*R*.28,R*.2);ctx.stroke()}ctx.strokeStyle=hl;ctx.globalAlpha=.45;ctx.lineWidth=R*.05;ctx.beginPath();ctx.moveTo(-R*.55,cY*.8);ctx.quadraticCurveTo(0,cY*1.08,R*.5,cY*.8);ctx.stroke();ctx.globalAlpha=1;ctx.restore()}
  // glasses
  if(sp.glasses){ctx.strokeStyle='#1a1410';ctx.lineWidth=R*.03;[-1,1].forEach(s=>{ctx.beginPath();ctx.ellipse(s*ex+dx,ey,R*.21,R*.17,0,0,7);ctx.stroke()});ctx.beginPath();ctx.moveTo(-ex+dx+R*.21,ey);ctx.quadraticCurveTo(dx,ey-R*.05,ex+dx-R*.21,ey);ctx.stroke();ctx.fillStyle='rgba(255,255,255,.12)';[-1,1].forEach(s=>{ctx.beginPath();ctx.ellipse(s*ex+dx-R*.05,ey-R*.05,R*.08,R*.05,-.5,0,7);ctx.fill()})}
  // hats
  if(sp.hat==='militia'){ctx.fillStyle='#4a5866';ctx.beginPath();ctx.ellipse(0,cY*.86,R*1.08,R*.38,0,Math.PI,0);ctx.fill();ctx.fillRect(-R*.95,cY*.86,R*1.9,R*.26);ctx.fillStyle='#a3231f';ctx.fillRect(-R*.95,cY*.86+R*.1,R*1.9,R*.14);ctx.fillStyle='#14181c';ctx.beginPath();ctx.ellipse(0,cY*.86+R*.28,R*.92,R*.14,0,0,Math.PI);ctx.fill();ctx.fillStyle='#d4a72c';ctx.beginPath();ctx.arc(0,cY*.86-R*.05,R*.1,0,7);ctx.fill()}
  if(sp.hat==='fedora'){ctx.fillStyle='#2e2a26';ctx.beginPath();ctx.ellipse(0,cY*.78,R*1.35,R*.22,0,0,7);ctx.fill();ctx.beginPath();ctx.moveTo(-R*.82,cY*.78);ctx.bezierCurveTo(-R*.85,cY*1.5,R*.85,cY*1.5,R*.82,cY*.78);ctx.fill();ctx.fillStyle='#16130f';ctx.fillRect(-R*.83,cY*.78-R*.16,R*1.66,R*.14)}
  if(sp.hat==='kepka'){ctx.fillStyle='#3a3530';ctx.beginPath();ctx.ellipse(0,cY*.82,R*1.05,R*.42,0,Math.PI,0);ctx.fill();ctx.beginPath();ctx.ellipse(R*.1,cY*.8,R*1.05,R*.16,0,0,Math.PI);ctx.fill()}
}
// body: origin = neck base. mode: 'half' or 'full'. gestures with progress gk
function heroHand(R,skin,pose,s){const sh=shc(skin,-.28);ctx.fillStyle=skin;ctx.strokeStyle=sh;ctx.lineWidth=R*.03;
  ctx.beginPath();ctx.ellipse(0,R*.2,R*.24,R*.27,0,0,7);ctx.fill();ctx.stroke();
  const curl=pose==='fist'?.25:pose==='open'?1:.7;ctx.lineCap='round';
  for(let i=0;i<4;i++){const fx=-R*.17+i*R*.115,len=R*(i===1||i===2?.36:.3)*curl;ctx.strokeStyle=sh;ctx.lineWidth=R*.12;ctx.beginPath();ctx.moveTo(fx,R*.32);ctx.lineTo(fx+(pose==='open'?(i-1.5)*R*.05:0),R*.32+len);ctx.stroke();ctx.strokeStyle=skin;ctx.lineWidth=R*.09;ctx.beginPath();ctx.moveTo(fx,R*.32);ctx.lineTo(fx+(pose==='open'?(i-1.5)*R*.05:0),R*.32+len-R*.01);ctx.stroke()}
  ctx.strokeStyle=sh;ctx.lineWidth=R*.13;ctx.beginPath();ctx.moveTo(-s*R*.18,R*.12);ctx.lineTo(-s*R*.34,R*.36);ctx.stroke();ctx.strokeStyle=skin;ctx.lineWidth=R*.1;ctx.stroke();
  ctx.fillStyle='rgba(255,255,255,.12)';ctx.beginPath();ctx.ellipse(-R*.06,R*.12,R*.12,R*.07,0,0,7);ctx.fill()}
function heroArm(s,R,sp,a1,a2,hand,sleeve,tw,pose){const ua=R*2.75,fa=R*2.55;const dir=a=>[-Math.sin(a),Math.cos(a)];
  const S=[s*tw*.86,R*.78],d1=dir(a1),E=[S[0]+d1[0]*ua,S[1]+d1[1]*ua],d2=dir(a1+a2),Wr=[E[0]+d2[0]*fa,E[1]+d2[1]*fa];
  const dk=shc(sleeve,-.35),lt=shc(sleeve,.12);ctx.lineCap='round';ctx.lineJoin='round';
  const seg=(p,q,w,col)=>{ctx.strokeStyle=col;ctx.lineWidth=w;ctx.beginPath();ctx.moveTo(p[0],p[1]);ctx.lineTo(q[0],q[1]);ctx.stroke()};
  seg(S,E,R*.78,shc(sleeve,-.6));seg(E,Wr,R*.66,shc(sleeve,-.6));seg(S,E,R*.7,sleeve);seg(E,Wr,R*.58,sleeve);
  const off=[d1[1]*R*.16*s,-d1[0]*R*.16*s];seg([S[0]+off[0],S[1]+off[1]],[E[0]+off[0],E[1]+off[1]],R*.28,dk);const off2=[d2[1]*R*.14*s,-d2[0]*R*.14*s];seg([E[0]+off2[0],E[1]+off2[1]],[Wr[0]+off2[0],Wr[1]+off2[1]],R*.22,dk);
  seg([S[0]-off[0]*.9,S[1]-off[1]*.9],[E[0]-off[0]*.9,E[1]-off[1]*.9],R*.08,lt);
  ctx.strokeStyle='rgba(0,0,0,.25)';ctx.lineWidth=R*.04;ctx.beginPath();ctx.arc(E[0],E[1],R*.22,a1+a2+.6,a1+a2+2.4);ctx.stroke();
  ctx.save();ctx.translate(Wr[0],Wr[1]);ctx.rotate(a1+a2);ctx.fillStyle=shc(sleeve,-.45);ctx.beginPath();ctx.roundRect(-R*.32,-R*.2,R*.64,R*.2,R*.06);ctx.fill();ctx.fillStyle=sp.cuff||'#d8d4cc';ctx.fillRect(-R*.24,-R*.02,R*.48,R*.07);
  heroHand(R,sp.skin,pose||'relax',s);if(hand)hand(R);ctx.restore()}
const GEST={idle:[[.12,-.06],[.12,-.06]],pocket:[[.22,-.35],[.22,-.35]],smoke:[[.7,-2.75],[.12,-.06]],hold:[[.18,-1.8],[.18,-1.8]],chin:[[.12,-2.55],[.12,-.06]],shrug:[[.3,.75],[.3,.75]],point:[[1.45,.1],[.12,-.06]],raise:[[2.5,.15],[.12,-.06]],slam:[[.75,-1.5],[.12,-.06]],cross:[[.28,-2.05],[.28,-2.05]],note:[[.9,-1.3],[.12,-.06]],fist:[[.5,-2.2],[.12,-.06]]};
function hero(x,y,sc,sp,st={}){const R=40;ctx.save();ctx.translate(x,y);ctx.scale(sc*(st.flip?-1:1),sc);const t=st.t||0;const br=Math.sin(t*1.6+(sp.seed||0))*.012;
  const out=sp.outfit||{type:'coat',col:'#3a3630'};const col=out.col;const full=st.mode==='full';const wk=st.walk!=null?st.walk:null;
  // legs
  if(full){const lg=out.pants||'#24242a';[-1,1].forEach(s=>{const ph=wk!=null?Math.sin(wk+(s>0?Math.PI:0)):0;ctx.save();ctx.translate(s*R*.58,R*6.0);ctx.rotate(ph*.3);const kn=Math.max(0,-ph)*.35;ctx.lineCap='round';ctx.strokeStyle=shc(lg,-.5);ctx.lineWidth=R*1.0;ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(0,R*3.2);ctx.lineTo(-kn*R*2,R*6.3);ctx.stroke();ctx.strokeStyle=lg;ctx.lineWidth=R*.9;ctx.stroke();ctx.strokeStyle='rgba(0,0,0,.25)';ctx.lineWidth=R*.25;ctx.beginPath();ctx.moveTo(R*.25,R*.2);ctx.lineTo(R*.25,R*3.1);ctx.lineTo(R*.25-kn*R*2,R*6.2);ctx.stroke();
    ctx.translate(-kn*R*2,R*6.5);ctx.fillStyle='#0e0e10';ctx.beginPath();ctx.moveTo(-R*.45,-R*.3);ctx.lineTo(R*.35,-R*.3);ctx.quadraticCurveTo(R*.95,-R*.2,R*.95,R*.12);ctx.lineTo(-R*.5,R*.12);ctx.closePath();ctx.fill();ctx.fillStyle='rgba(255,255,255,.12)';ctx.fillRect(-R*.2,-R*.28,R*.6,R*.06);ctx.restore()})}
  // gestures
  const G=GEST[st.gest||'idle']||GEST.idle,G0=GEST.idle,gk=st.gk==null?1:eo(clamp(st.gk));const sw=wk!=null?Math.sin(wk)*.25:0;
  const aR=[-(lerp(G0[0][0],G[0][0],gk))+sw,-(lerp(G0[0][1],G[0][1],gk))],aL=[(lerp(G0[1][0],G[1][0],gk))+sw,(lerp(G0[1][1],G[1][1],gk))];
  const sleeve=out.sleeve||col;
  ctx.save();ctx.scale(1,1+br);
  const BACK={idle:1,pocket:1,shrug:0};const armsBack=BACK[st.gest||'idle']===1&&!st.item;const tw0=R*1.9*(sp.build||1);const hp0=st.hand||'relax';const drawArms=(sh)=>{ctx.save();ctx.translate(0,-sh);heroArm(-1,R,sp,aL[0],aL[1],st.itemL||null,sleeve,tw0,st.handL||'relax');heroArm(1,R,sp,aR[0],aR[1],st.item||null,sleeve,tw0,st.hand||(st.gest==='shrug'?'open':st.gest==='slam'||st.gest==='fist'?'fist':(st.item?'fist':'relax')));ctx.restore()};
  if(armsBack)drawArms(st.gest==='shrug'?gk*R*.35:0);
  const shoulderUp=(st.gest==='shrug'?gk*R*.35:0);
  // torso
  const tw=R*1.9*(sp.build||1),ww=R*1.55*(sp.build||1)*(sp.belly||1);const len=full?R*6.6:R*7.5;
  const fl=out.type==='coat'?1.14:1.02;const tp=new Path2D();tp.moveTo(-R*.5,-R*.05);tp.bezierCurveTo(-tw*.55,R*.08-shoulderUp,-tw*.95,R*.2-shoulderUp,-tw,R*.85-shoulderUp);tp.bezierCurveTo(-tw*1.02,R*2.2,-ww*.98,R*3.6,-ww*.95,R*4.8);tp.bezierCurveTo(-ww*.98,R*5.8,-ww*fl,len*.9,-ww*fl,len);tp.lineTo(ww*fl,len);tp.bezierCurveTo(ww*fl,len*.9,ww*.98,R*5.8,ww*.95,R*4.8);tp.bezierCurveTo(ww*.98,R*3.6,tw*1.02,R*2.2,tw,R*.85-shoulderUp);tp.bezierCurveTo(tw*.95,R*.2-shoulderUp,tw*.55,R*.08-shoulderUp,R*.5,-R*.05);tp.closePath();
  ctx.fillStyle=col;ctx.fill(tp);ctx.save();ctx.clip(tp);let g=ctx.createLinearGradient(-tw,0,tw,0);g.addColorStop(0,'rgba(255,255,255,.08)');g.addColorStop(.55,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,.35)');ctx.fillStyle=g;ctx.fillRect(-tw*1.2,-R,tw*2.4,len+R*2);ctx.fillStyle='rgba(0,0,0,.16)';ctx.beginPath();ctx.moveTo(tw*.25,-R);ctx.bezierCurveTo(tw*.55,R*2,tw*.35,R*4.5,tw*.5,len+R);ctx.lineTo(tw*1.3,len+R);ctx.lineTo(tw*1.3,-R);ctx.fill();
  ctx.strokeStyle='rgba(0,0,0,.2)';ctx.lineWidth=R*.05;ctx.lineCap='round';[[-1,1],[1,1]].forEach(([q])=>{ctx.beginPath();ctx.moveTo(q*tw*.82,R*1.6);ctx.quadraticCurveTo(q*tw*.6,R*2.3,q*tw*.7,R*3.0);ctx.stroke();ctx.beginPath();ctx.moveTo(q*ww*.85,R*4.6);ctx.quadraticCurveTo(q*ww*.6,R*4.9,q*ww*.35,R*4.7);ctx.stroke()});
  // inner shirt / layers
  const inner=out.inner||'#d8d4cc';if(out.type!=='sweater'){ctx.fillStyle=inner;ctx.beginPath();ctx.moveTo(-R*.55,-R*.1);ctx.lineTo(R*.55,-R*.1);ctx.lineTo(0,R*(out.type==='labcoat'?2.2:2.6));ctx.closePath();ctx.fill();
    if(out.tie){ctx.fillStyle=out.tie;ctx.beginPath();ctx.moveTo(-R*.16,R*.15);ctx.lineTo(R*.16,R*.15);ctx.lineTo(R*.1,R*.4);ctx.lineTo(R*.22,R*2.3);ctx.lineTo(0,R*2.6);ctx.lineTo(-R*.22,R*2.3);ctx.lineTo(-R*.1,R*.4);ctx.closePath();ctx.fill()}
    if(out.turtle){ctx.fillStyle=out.turtle;ctx.beginPath();ctx.moveTo(-R*.6,-R*.15);ctx.lineTo(R*.6,-R*.15);ctx.lineTo(0,R*2.4);ctx.closePath();ctx.fill();ctx.fillRect(-R*.5,-R*.3,R*1.0,R*.45)}
    // lapels
    ctx.fillStyle=shc(col,-.15);[-1,1].forEach(s=>{ctx.beginPath();ctx.moveTo(s*R*.5,-R*.1);ctx.lineTo(s*R*1.05,R*.2);ctx.lineTo(s*R*.75,R*1.0);ctx.lineTo(s*R*.95,R*1.15);ctx.lineTo(0,R*(out.type==='labcoat'?2.2:2.6));ctx.closePath();ctx.fill();ctx.strokeStyle='rgba(0,0,0,.35)';ctx.lineWidth=R*.04;ctx.stroke()});
    if(out.type==='coat'&&out.collarUp){ctx.fillStyle=shc(col,-.05);[-1,1].forEach(s=>{ctx.beginPath();ctx.moveTo(s*R*.35,-R*.9);ctx.lineTo(s*R*1.0,-R*.4);ctx.lineTo(s*R*1.05,R*.3);ctx.lineTo(s*R*.5,R*.0);ctx.closePath();ctx.fill()})}
    if(out.type==='coat'){ctx.fillStyle=shc(col,-.25);ctx.fillRect(-ww*1.05,R*4.75,ww*2.1,R*.38);ctx.fillStyle=shc(col,-.5);ctx.fillRect(-R*.2,R*4.72,R*.4,R*.44)}const nb=out.type==='coat'?2:1;ctx.fillStyle=shc(col,-.45);for(let i=0;i<3;i++)for(let k=0;k<nb;k++){ctx.beginPath();ctx.arc((k?R*.45:-R*.15)+(nb===1?R*.2:0),R*(3.2+i*1.3),R*.09,0,7);ctx.fill()}}
  else{ctx.fillStyle=shc(col,-.1);ctx.fillRect(-R*.55,-R*.35,R*1.1,R*.5);ctx.strokeStyle='rgba(0,0,0,.15)';ctx.lineWidth=R*.05;for(let i=0;i<14;i++){ctx.beginPath();ctx.moveTo(-tw+i*R*.3,R*.4);ctx.lineTo(-tw+i*R*.3,len);ctx.stroke()}}
  if(out.type==='uniform'){ctx.fillStyle='#b8902a';[-1,1].forEach(s=>{ctx.save();ctx.translate(s*tw*.72,R*.35-shoulderUp);ctx.rotate(s*.25);ctx.fillRect(-R*.45,-R*.12,R*.9,R*.26);ctx.fillStyle='#a3231f';ctx.fillRect(-R*.45,-R*.03,R*.9,R*.07);ctx.fillStyle='#e8c050';for(let k=0;k<(out.stars||3);k++){ctx.beginPath();ctx.arc(-R*.25+k*R*.25,R*.0,R*.05,0,7);ctx.fill()}ctx.fillStyle='#b8902a';ctx.restore()});ctx.fillStyle='#a3231f';[-1,1].forEach(s=>{ctx.beginPath();ctx.moveTo(s*R*.55,R*.05);ctx.lineTo(s*R*.95,R*.25);ctx.lineTo(s*R*.75,R*.55);ctx.closePath();ctx.fill()})}
  if(out.type==='labcoat'){ctx.fillStyle='rgba(0,0,0,.1)';ctx.fillRect(R*.6,R*3.4,R*.8,R*.9);ctx.fillStyle='#3a6a9a';ctx.fillRect(R*.75,R*3.25,R*.06,R*.4)}
  ctx.save();ctx.translate(-R*.1,R*.05);ctx.strokeStyle=st.rim||'rgba(255,235,200,.22)';ctx.lineWidth=R*.18;ctx.stroke(tp);ctx.restore();ctx.restore();ctx.strokeStyle=shc(col,-.6);ctx.lineWidth=R*.05;ctx.stroke(tp);
  // head
  ctx.save();ctx.translate((st.turn||0)*R*.1,-R*(1.62+((window.HS||1.2)-1.2)*1.25)-shoulderUp*.3);ctx.rotate((st.tilt||0)+Math.sin(t*.7+(sp.seed||0))*.015);heroHead(sp,st,R*(window.HS||1.2));ctx.restore();
  // arms
  const hand=st.item?(R)=>st.item(R):null;
  if(!armsBack)drawArms(shoulderUp);
  ctx.restore();ctx.restore()}
// items held in hand (drawn in hand space)
const ITEM={cig:(R)=>{ctx.fillStyle='#eee';ctx.save();ctx.rotate(-1.2);ctx.fillRect(-R*.05,-R*.1,R*.12,-R*.75);ctx.fillStyle='#ff7a2a';ctx.fillRect(-R*.05,-R*.85,R*.12,-R*.1);ctx.restore()},
 thermos:(R)=>{ctx.save();ctx.translate(0,R*.1);ctx.fillStyle='#2f6a4a';ctx.beginPath();ctx.roundRect(-R*.35,-R*1.6,R*.7,R*2.2,R*.2);ctx.fill();ctx.fillStyle='#c0c4c8';ctx.fillRect(-R*.38,-R*1.85,R*.76,R*.35);ctx.fillStyle='#d8b030';ctx.fillRect(-R*.35,-R*.8,R*.7,R*.16);ctx.fillStyle='rgba(255,255,255,.25)';ctx.fillRect(-R*.25,-R*1.5,R*.1,R*1.9);ctx.restore()},
 note:(R)=>{ctx.save();ctx.rotate(.2);ctx.fillStyle='#ece3cc';ctx.fillRect(-R*.2,-R*1.2,R*1.5,R*1.0);ctx.fillStyle='#1d2a5a';ctx.fillRect(0,-R*.95,R*1.1,R*.08);ctx.fillRect(0,-R*.7,R*.8,R*.08);ctx.restore()},
 gun:(R)=>{ctx.fillStyle='#1a1a1c';ctx.save();ctx.rotate(-.1);ctx.fillRect(-R*.15,-R*.1,R*.3,R*.7);ctx.fillRect(-R*.15,-R*.1,R*1.2,R*.3);ctx.restore()},
 torch:(R)=>{ctx.fillStyle='#2a2a2a';ctx.save();ctx.rotate(-1.4);ctx.fillRect(-R*.15,0,R*.3,-R*1.1);ctx.fillStyle='#fff6d8';ctx.fillRect(-R*.18,-R*1.1,R*.36,-R*.12);ctx.restore()}};
// character specs
const CH={
 VER:{skin:'#e6c2a6',hair:'#2a221d',hairStyle:'messy',face:'long',stubble:.85,bags:1,lid:.35,browT:1.35,browCol:'#1e1814',nose:'straight',iris:'#5f6f78',eyeW:.95,mouthW:.95,seed:1,build:1.05,outfit:{type:'coat',col:'#4b453c',collarUp:true,inner:'#2a2a2e',turtle:'#24252a'}},
 MUH:{skin:'#f3d3b8',hair:'#c79c5a',hairStyle:'side',face:'round',bags:0,lid:0,browT:.8,nose:'snub',iris:'#5a8ab0',eyeW:1.12,eyeH:1.15,ears:1.2,freckles:1,blush:1,seed:2,build:.92,outfit:{type:'coat',col:'#6b5236',inner:'#d8d0c0',tie:null,turtle:'#8a3a2a'}},
 RYB:{skin:'#e2ad92',hair:'#8d8a85',hairStyle:'balding',face:'wide',ruddy:1,wrinkles:1,bags:1,lid:.25,browT:1.5,browCol:'#6e6a64',browY:-.02,nose:'big',iris:'#4a4030',eyeW:.85,mouthW:1.15,mustache:true,mustacheCol:'#76726c',seed:3,build:1.18,belly:1.15,outfit:{type:'uniform',col:'#3c4a5a',inner:'#cfd6dc',tie:'#2a2f36',stars:3}},
 VERA:{skin:'#f2d8c8',hair:'#dcc08c',hairStyle:'bun',face:'heart',fem:1,lips:'#8e1f2e',bags:0,lid:.2,browT:.55,browArch:1,browCol:'#9a7a50',nose:'small',iris:'#7d8c96',eyeW:1.05,mouthW:.85,mole:1,seed:4,build:.82,outfit:{type:'labcoat',col:'#c9c6be',inner:'#2a2a30',turtle:'#2a2a30'}}};

window.heroTC=hero;window.EXP_TC=EXP;
}
const TC_SP={
 K:{skin:'#efc6a6',hair:'#3a2418',hairStyle:'messy',face:'long',stubble:.55,bags:.6,lid:.15,browT:1.2,browCol:'#2a1a12',nose:'straight',iris:'#5a7a3a',eyeW:1,mouthW:.95,seed:1,build:1.0,outfit:{type:'sweater',col:'#5a46c8'}},
 D:{skin:'#f6d6c2',hair:'#c45a22',hairStyle:'long',face:'heart',fem:1,lips:'#c83a5a',bags:0,lid:.1,browT:.6,browArch:1,browCol:'#8a3a18',nose:'small',iris:'#3a8a5a',eyeW:1.05,mouthW:.85,freckles:1,seed:4,build:.82,outfit:{type:'sweater',col:'#e85a96'}}};
const TC_EX={neutral:'neutral',sleepy:'tired',scared:'scared',smug:'smirk',happy:'smirk',worried:'worried',whisper:'worried'};
function DRAW_D(who,x,y,s,st){window.HS=1.25;const g={face:'chin',point:'point',idle:'idle',shrug:'shrug'}[st.pose||'idle'];
  heroTC(x,y,s,TC_SP[who],{t:st.t,expr:TC_EX[st.expr]||'neutral',gest:g,gk:st.gk==null?1:st.gk,look:st.look||0,talk:st.talk||0,blink:st.blink||0,turn:st.turn||0,tilt:st.tilt||0,light:'rgba(255,200,140,.25)'})}

// ===== детальные окружения для «Любви» =====
function starsSky(x,y,w,h,t){const g=ctx.createLinearGradient(0,y,0,y+h);g.addColorStop(0,'#0a0a2e');g.addColorStop(1,'#3a2a7a');ctx.fillStyle=g;ctx.fillRect(x,y,w,h);const r=rng(3);for(let i=0;i<40;i++){const a=.4+.6*Math.abs(Math.sin(t*2+i));ell(x+r()*w,y+r()*h*.7,1.5+r()*2.5,1.5+r()*2.5,`rgba(255,255,230,${a})`)}}
function moon(x,y,r){ctx.save();ctx.shadowColor='#fff6c8';ctx.shadowBlur=60;ell(x,y,r,r,'#fff6d0');ctx.restore();ell(x-r*.3,y-r*.2,r*.18,r*.18,'rgba(200,190,150,.5)');ell(x+r*.25,y+r*.3,r*.12,r*.12,'rgba(200,190,150,.5)');ell(x+r*.35,y-r*.35,r*.08,r*.08,'rgba(200,190,150,.45)')}
function cityLine(x,y,w,t){const r=rng(8);let cx=x;while(cx<x+w){const bw=40+r()*70,bh=60+r()*160;ctx.fillStyle='#14123a';ctx.fillRect(cx,y-bh,bw,bh);for(let i=0;i<6;i++){if(r()<.5)ctx.fillStyle='#ffd86a',ctx.fillRect(cx+6+r()*(bw-16),y-bh+10+r()*(bh-20),8,10)}cx+=bw+4}}
function curtain(x,y,w,h,col,s){const p=P(`M${x} ${y} H${x+w} C${x+w-s*30} ${y+h*.5} ${x+w+s*20} ${y+h*.8} ${x+w-s*10} ${y+h} H${x} Z`);const g=ctx.createLinearGradient(x,0,x+w,0);g.addColorStop(0,shc(col,-.3));g.addColorStop(.5,col);g.addColorStop(1,shc(col,-.2));ctx.fillStyle=g;ctx.fill(p);ctx.save();ctx.clip(p);for(let i=1;i<5;i++)strokeP(P(`M${x+i*w/5} ${y} Q${x+i*w/5+10} ${y+h/2} ${x+i*w/5-5} ${y+h}`),shc(col,-.35),6,.6);ctx.restore();strokeP(p,PO,5)}
function lampD(x,y,t,on=1){if(on){ctx.save();ctx.globalCompositeOperation='screen';const g=ctx.createRadialGradient(x,y-120,10,x,y-60,620);g.addColorStop(0,'rgba(255,214,140,.75)');g.addColorStop(.4,'rgba(255,190,110,.25)');g.addColorStop(1,'rgba(255,190,110,0)');ctx.fillStyle=g;ctx.fillRect(x-700,y-800,1400,1400);ctx.restore()}
  fillStroke(P(`M${x-26} ${y} H${x+26} L${x+18} ${y-120} H${x-18} Z`),'#c9a26a',5);fillStroke(P(`M${x-70} ${y+10} H${x+70} V${y+30} H${x-70} Z`),'#8a6a3a',5);const sh=P(`M${x-90} ${y-110} L${x-55} ${y-230} H${x+55} L${x+90} ${y-110} Z`);const g2=ctx.createLinearGradient(0,y-230,0,y-110);g2.addColorStop(0,'#fff0c0');g2.addColorStop(1,'#ffc860');ctx.fillStyle=g2;ctx.fill(sh);strokeP(sh,PO,5)}
function nightstand(x,y,w,h,t,opt={}){const p=P(`M${x} ${y} H${x+w} V${y+h} H${x} Z`);const g=ctx.createLinearGradient(x,0,x+w,0);g.addColorStop(0,'#a8743a');g.addColorStop(1,'#6a4220');ctx.fillStyle=g;ctx.fill(p);strokeP(p,PO,6);fillStroke(P(`M${x-10} ${y-20} H${x+w+10} V${y} H${x-10} Z`),'#c08a4a',5);
  [0,1].forEach(i=>{fillStroke(P(`M${x+20} ${y+20+i*(h-30)/2} H${x+w-20} V${y+(i+1)*(h-30)/2} H${x+20} Z`),'#8a5a2a',4);ell(x+w/2,y+(i+.5)*(h-30)/2+15,10,10,'#ffd24a',3)});
  if(opt.books){[['#e03a6a',0],['#3a86e8',1],['#4fd26a',2]].forEach(([c,i])=>fillStroke(P(`M${x+w-140} ${y-20-i*26} h110 v-24 h-110 Z`),c,4))}if(opt.clock)clockProp(x+90,y-40,.42,t,opt.clock)}
function bedroomD(t,dim=0){const g=ctx.createLinearGradient(0,0,0,1500);g.addColorStop(0,'#3a2a8a');g.addColorStop(1,'#5a3ab0');ctx.fillStyle=g;ctx.fillRect(-60,-60,W+120,1600);
  ctx.globalAlpha=.12;for(let y=40;y<1480;y+=90)for(let x=(y/90%2)*60;x<W;x+=120){ctx.save();ctx.translate(x,y);ctx.rotate(Math.PI/4);ctx.fillStyle='#fff';ctx.fillRect(-10,-10,20,20);ctx.restore()}ctx.globalAlpha=1;
  starsSky(640,220,360,520,t);moon(900,340,55);cityLine(640,740,360,t);fillStroke(P('M630 210 H1010 V750 H630 Z'),null,0);ctx.strokeStyle='#e8e0ff';ctx.lineWidth=18;ctx.strokeRect(630,210,380,540);line([820,210,820,750],'#e8e0ff',12);line([630,480,1010,480],'#e8e0ff',12);fillStroke(P('M600 750 H1040 V785 H600 Z'),'#e8e0ff',5);
  curtain(560,170,130,640,'#ff6aa8',1);curtain(950,170,130,640,'#ff6aa8',-1);fillStroke(P('M540 160 H1100 V185 H540 Z'),'#c8a060',4);
  ctx.save();ctx.translate(90,300);ctx.rotate(-.04);fillStroke(P('M0 0 H240 V330 H0 Z'),'#1a1a3a',6);const pg=ctx.createLinearGradient(0,0,240,330);pg.addColorStop(0,'#ff4fb8');pg.addColorStop(1,'#5a6cff');ctx.fillStyle=pg;ctx.fillRect(14,14,212,302);heartP(120,150,1.6,'#fff');ctx.fillStyle='#fff';ctx.font=`900 34px ${FONT2}`;ctx.textAlign='center';ctx.fillText('LOVE',120,280);ctx.restore();
  ctx.fillStyle='#5a3a2a';ctx.fillRect(-60,1500,W+120,H);for(let i=0;i<8;i++)line([-60,1520+i*60,W+60,1520+i*60],'rgba(0,0,0,.25)',4);ell(540,1760,420,90,'#ff8ac0',6);ell(540,1760,330,60,'#ffb0d8');
  fillStroke(P('M150 720 Q150 640 230 640 H850 Q930 640 930 720 V1300 H150 Z'),'#8a5a3a',8);for(let i=0;i<4;i++)for(let j=0;j<3;j++)ell(260+i*190,760+j*120,14,14,'#6a3a20',3);
  nightstand(-20,1150,250,330,t,{books:1,clock:'03:12'});lampD(110,1130,t);
  if(dim){ctx.fillStyle=`rgba(10,5,40,${dim})`;ctx.fillRect(-60,-60,W+120,H+120)}}
function bedFront(x,y,w,t,col='#5ce1e6'){const p=P(`M${x-30} ${y} Q${x+w/2} ${y-50} ${x+w+30} ${y} L${x+w+50} ${y+600} H${x-50} Z`);const g=ctx.createLinearGradient(0,y,0,y+600);g.addColorStop(0,shc(col,.25));g.addColorStop(1,shc(col,-.3));ctx.fillStyle=g;ctx.fill(p);ctx.save();ctx.clip(p);
  for(let i=0;i<7;i++)strokeP(P(`M${x+i*w/6} ${y+10} Q${x+i*w/6+40} ${y+250} ${x+i*w/6-20} ${y+600}`),shc(col,-.35),10,.5);for(let i=0;i<5;i++)for(let j=0;j<3;j++)heartP(x+80+i*w/5,y+130+j*150,.5,'rgba(255,255,255,.55)');ctx.restore();strokeP(p,PO,7)}
function bedTopD(t,people,blanket,opt={}){ctx.fillStyle='#6a4a32';ctx.fillRect(-60,-60,W+120,H+120);for(let i=0;i<16;i++){line([-60+i*80,-60,-60+i*80,H+60],'rgba(0,0,0,.22)',4);for(let j=0;j<6;j++)line([-60+i*80,(i*137+j*400)%2000,-60+i*80+80,(i*137+j*400)%2000],'rgba(0,0,0,.2)',3)}
  ell(540,1830,520,120,'#ff8ac0',6);ell(540,1830,420,80,'#ffb0d8');[[60,1840,-.3],[150,1860,.2]].forEach(([x,y,r])=>{ctx.save();ctx.translate(x,y);ctx.rotate(r);fillStroke(P('M-30 -55 Q0 -70 30 -55 L35 50 Q0 66 -35 50 Z'),'#ff9ac0',5);ell(0,-20,18,12,'#fff',3);ctx.restore()});
  fillStroke(P('M-20 60 H170 V330 H-20 Z'),'#a8743a',6);ctx.save();ctx.globalCompositeOperation='screen';const lg=ctx.createRadialGradient(80,180,10,80,180,420);lg.addColorStop(0,'rgba(255,214,140,.8)');lg.addColorStop(1,'rgba(255,214,140,0)');ctx.fillStyle=lg;ctx.fillRect(-400,-300,900,900);ctx.restore();ell(80,180,70,70,'#ffe6a8',6);ell(80,180,30,30,'#fff8e0');fillStroke(P('M20 270 h60 v40 h-60 Z'),'#1b1b1b',4);
  fillStroke(P('M150 140 H1000 V1800 H150 Z'),'#c08a4a',12);const sg=ctx.createLinearGradient(0,180,0,1780);sg.addColorStop(0,'#fffaf4');sg.addColorStop(1,'#efe0f4');fillStroke(P('M180 180 H970 V1770 H180 Z'),sg,8);for(let i=0;i<10;i++)strokeP(P(`M${220+i*80} ${600+i*30} q40 120 -10 260`),'rgba(140,110,160,.25)',5);
  fillStroke(P('M150 100 H1000 V200 H150 Z'),'#7a4a2a',10);[[370,360],[780,360]].forEach(([x,y])=>{const pg=ctx.createRadialGradient(x-40,y-30,10,x,y,190);pg.addColorStop(0,'#fff');pg.addColorStop(1,'#d8d0ec');ctx.fillStyle=pg;ctx.beginPath();ctx.ellipse(x,y,180,90,0,0,7);ctx.fill();strokeP(P(`M${x-180} ${y} A180 90 0 1 0 ${x+180} ${y} A180 90 0 1 0 ${x-180} ${y}`),PO,6);strokeP(P(`M${x-90} ${y-20} q30 30 70 10`),'rgba(120,100,150,.4)',4)});
  litChar(()=>people.forEach(p=>{ctx.save();ctx.translate(p.x,p.y);ctx.rotate(p.rot||0);proChar(0,0,p.s||.36,p.sp,Object.assign({t,legs:1},p.st));ctx.restore()}),'#ffffff','rgba(255,215,170,.08)','rgba(40,0,80,.15)');
  if(blanket){const [bx,bw,by]=blanket;const bp=P(`M${bx} ${by} Q${bx+bw/2} ${by-60} ${bx+bw} ${by} L${bx+bw+20} 1760 H${bx-20} Z`);const bg=ctx.createLinearGradient(bx,0,bx+bw,0);bg.addColorStop(0,'#8af0ff');bg.addColorStop(1,'#2fb0d8');ctx.fillStyle=bg;ctx.fill(bp);
    ctx.save();ctx.clip(bp);for(let i=0;i<7;i++)strokeP(P(`M${bx+30+i*bw/7} ${by+20} Q${bx+70+i*bw/7} ${by+500} ${bx+20+i*bw/7} 1760`),'rgba(0,60,100,.25)',12);for(let i=0;i<4;i++)for(let j=0;j<4;j++)heartP(bx+80+i*(bw-120)/3,by+150+j*230,.6,'rgba(255,255,255,.5)');ctx.restore();strokeP(bp,PO,7)}
  const v=ctx.createRadialGradient(540,900,500,540,900,1300);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(10,0,40,.5)');ctx.fillStyle=v;ctx.fillRect(-60,-60,W+120,H+120)}
function kitchenD(t){ctx.fillStyle='#2a3a6a';ctx.fillRect(-60,-60,W+120,H+120);for(let y=700;y<1300;y+=70)for(let x=(y/70%2)*35;x<W;x+=70)fillStroke(P(`M${x} ${y} h66 v66 h-66 Z`),'#3a5088',2);
  for(let i=0;i<4;i++)fillStroke(P(`M${20+i*260} 120 h240 v460 h-240 Z`),'#e8e0d0',6),ell(220+i*260,350,8,30,'#c8a060',3);
  fillStroke(P('M-20 1300 H1100 V1360 H-20 Z'),'#c8b8a0',6);fillStroke(P('M-20 1360 H1100 V2000 H-20 Z'),'#8a6a4a',6);
  ctx.save();ctx.translate(140,1300);fillStroke(P('M-60 0 C-60 -120 60 -120 60 0 Z'),'#e03a3a',5);fillStroke(P('M50 -60 l50 -30 v12 l-44 28 Z'),'#c02020',3);ctx.restore();ctx.save();ctx.translate(920,1300);fillStroke(P('M-90 0 Q-90 -60 0 -60 Q90 -60 90 0 Z'),'#c8e8ff',5);ell(-30,-70,30,30,'#ff5a3a',4);ell(20,-75,26,26,'#ffde3a',4);ell(50,-60,24,24,'#4fd26a',4);ctx.restore();
  ctx.save();ctx.globalCompositeOperation='screen';const g=ctx.createRadialGradient(540,1150,20,540,1150,700);g.addColorStop(0,'rgba(255,220,140,.6)');g.addColorStop(1,'rgba(255,220,140,0)');ctx.fillStyle=g;ctx.fillRect(-200,400,1500,1500);ctx.restore()}
function parkD(t){const g=ctx.createLinearGradient(0,0,0,900);g.addColorStop(0,'#5ab8ff');g.addColorStop(1,'#cdeeff');ctx.fillStyle=g;ctx.fillRect(-60,-60,W+120,980);ctx.save();ctx.shadowColor='#fff8c0';ctx.shadowBlur=80;ell(880,200,80,80,'#fff6b0');ctx.restore();
  [[160,180],[560,120],[300,330]].forEach(([x,y],i)=>{const dx=(t*12+i*200)%1300-100;[[0,0,70],[60,-20,60],[110,5,55],[45,20,60]].forEach(([a,b,r])=>ell(x+dx+a-400,y+b,r,r*.7,'rgba(255,255,255,.95)'))});
  for(let i=0;i<5;i++){const bx=((t*40+i*260)%1400)-100;const p=P(`M${bx} ${300+i*30} q14 -14 28 0 q14 -14 28 0`);strokeP(p,'#2a2a3a',4)}
  ctx.fillStyle='#7ac06a';ctx.beginPath();ctx.moveTo(-60,900);for(let x=-60;x<=W+60;x+=60)ctx.lineTo(x,840+Math.sin(x*.01)*30);ctx.lineTo(W+60,1000);ctx.lineTo(-60,1000);ctx.fill();
  const r=rng(12);for(let i=0;i<14;i++){const x=-40+i*85,h=r()*60;ell(x,870-h,70,90+h,shc('#3a8a4a',r()*.2-.1));}
  ctx.fillStyle='#62b85a';ctx.fillRect(-60,920,W+120,H);for(let i=0;i<400;i++){const x=r()*W,y=940+r()*1000;line([x,y,x+(r()-.5)*10,y-14-r()*14],r()<.5?'#4a9a42':'#86d27a',3)}
  ctx.fillStyle='#e9d4a0';ctx.beginPath();ctx.moveTo(470,930);ctx.quadraticCurveTo(300,1300,80,1940);ctx.lineTo(760,1940);ctx.quadraticCurveTo(620,1300,600,930);ctx.fill();for(let i=0;i<40;i++)ell(300+r()*400,1000+r()*900,10+r()*14,6+r()*8,'rgba(150,120,80,.35)');
  ell(900,1060,170,50,'#6ac0ff',5);ell(880,1050,30,14,'#fff');[[860,1040],[940,1065]].forEach(([x,y])=>{ell(x,y,22,14,'#fff',3);ell(x+16,y-12,10,10,'#fff',3);ell(x+24,y-12,6,3,'#ffb020')});
  [[100,640],[990,620]].forEach(([x,y])=>{fillStroke(P(`M${x-24} ${y+330} H${x+24} V${y+60} H${x-24} Z`),'#7a4a2a',6);[[0,0,150],[-90,40,110],[90,40,110],[-50,-80,100],[60,-70,100]].forEach(([a,b,rr],i)=>{const fg=ctx.createRadialGradient(x+a-30,y+b-30,10,x+a,y+b,rr);fg.addColorStop(0,'#7ad86a');fg.addColorStop(1,'#2a7a3a');ctx.fillStyle=fg;ctx.beginPath();ctx.arc(x+a,y+b,rr,0,7);ctx.fill();strokeP(P(`M${x+a-rr} ${y+b} A${rr} ${rr} 0 1 0 ${x+a+rr} ${y+b} A${rr} ${rr} 0 1 0 ${x+a-rr} ${y+b}`),PO,5)});for(let k=0;k<10;k++)ell(x-100+r()*200,y-60+r()*180,10,10,r()<.5?'#ff6a8a':'#ffde3a',3)});
  ctx.save();ctx.translate(780,960);fillStroke(P('M0 0 H14 V-260 H0 Z'),'#2a2a3a',4);fillStroke(P('M-22 -290 H36 L26 -255 H-12 Z'),'#2a2a3a',4);ell(7,-268,14,10,'#fff3b0');ctx.restore();
  ctx.save();ctx.translate(230,1000);fillStroke(P('M0 0 H260 V22 H0 Z'),'#c07a3a',4);fillStroke(P('M0 -70 H260 V-50 H0 Z'),'#c07a3a',4);fillStroke(P('M0 -40 H260 V-20 H0 Z'),'#c07a3a',4);[[20,0],[230,0]].forEach(([x])=>fillStroke(P(`M${x} -80 h12 v140 h-12 Z`),'#2a2a3a',3));ctx.restore();
  [[60,1150],[1000,1180],[150,1700],[980,1650]].forEach(([x,y])=>{for(let k=0;k<6;k++){const a=k*1.05;ell(x+Math.cos(a)*26,y+Math.sin(a)*26,18,18,['#ff6a8a','#ffde3a','#ff9a3a','#c08aff'][k%4],3)}ell(x,y,12,12,'#fff3a0',3)})}
function plaidD(x,y,w,h){const p=P(`M${x} ${y} L${x+w} ${y-20} L${x+w+40} ${y+h} L${x-30} ${y+h+20} Z`);ctx.fillStyle='#ff4d6d';ctx.fill(p);ctx.save();ctx.clip(p);ctx.fillStyle='rgba(255,255,255,.35)';for(let i=x-60;i<x+w+60;i+=90)ctx.fillRect(i,y-40,28,h+80);ctx.fillStyle='rgba(120,0,30,.25)';for(let j=y;j<y+h+40;j+=90)ctx.fillRect(x-60,j,w+140,28);ctx.restore();strokeP(p,PO,6);
  ctx.save();ctx.translate(x+w-80,y+40);fillStroke(P('M-80 0 H80 L65 110 H-65 Z'),'#c08a4a',5);strokeP(P('M-70 0 Q0 -110 70 0'),PO,8);strokeP(P('M-70 0 Q0 -110 70 0'),'#a0703a',5);for(let i=-60;i<70;i+=24)line([i,10,i,100],'rgba(0,0,0,.25)',3);ell(-20,-6,26,20,'#ff5a3a',4);ctx.restore()}
function dogD(x,y,s,t){const wag=Math.sin(t*16)*.5,pant=Math.abs(Math.sin(t*9));ctx.save();ctx.translate(x,y);ctx.scale(s,s);const O2=PO,fur='#e8963a',furD='#b8641a',wht='#fff8ee';
  ctx.save();ctx.translate(150,-110);ctx.rotate(-.9+wag);const tl=P('M0 0 C20 -40 40 -70 30 -110 C55 -80 50 -30 20 10 Z');ctx.fillStyle=fur;ctx.fill(tl);strokeP(tl,O2,5);ctx.restore();
  [[-110,0],[-60,10],[70,10],[120,0]].forEach(([lx,ly],i)=>{const L=P(`M${lx-20} ${ly-60} H${lx+20} V${ly+40} Q${lx+20} ${ly+56} ${lx} ${ly+56} Q${lx-20} ${ly+56} ${lx-20} ${ly+40} Z`);ctx.fillStyle=i%2?wht:fur;ctx.fill(L);strokeP(L,O2,5);ell(lx,ly+48,24,12,wht,4)});
  const B=P('M-170 -120 C-180 -20 -120 20 0 20 C120 20 190 -10 180 -110 C170 -190 -160 -200 -170 -120 Z');const bg=ctx.createLinearGradient(0,-190,0,20);bg.addColorStop(0,shc(fur,.2));bg.addColorStop(1,furD);ctx.fillStyle=bg;ctx.fill(B);ctx.save();ctx.clip(B);ell(-40,10,120,60,wht);ctx.restore();strokeP(B,O2,6);
  ctx.save();ctx.translate(-170,-170);const hd=P('M-100 0 C-110 -90 -40 -130 20 -120 C90 -110 120 -40 100 20 C80 80 -80 90 -100 0 Z');const hg=ctx.createRadialGradient(-20,-60,10,0,0,130);hg.addColorStop(0,shc(fur,.25));hg.addColorStop(1,furD);ctx.fillStyle=hg;ctx.fill(hd);
  ctx.save();ctx.clip(hd);ell(-10,40,60,55,wht);ctx.restore();strokeP(hd,O2,6);
  [[-70,-100,-.4],[50,-105,.4]].forEach(([ex,ey,er])=>{ctx.save();ctx.translate(ex,ey);ctx.rotate(er+Math.sin(t*3)*.05);const E=P('M-34 20 L0 -70 L34 20 Z');ctx.fillStyle=fur;ctx.fill(E);strokeP(E,O2,5);fillStroke(P('M-18 12 L0 -44 L18 12 Z'),'#ffb0b8',0);ctx.restore()});
  [[-42,-30],[34,-30]].forEach(([ex,ey])=>{ell(ex,ey,17,20,'#1a0d08');ell(ex-5,ey-7,6,6,'#fff');ell(ex+5,ey+6,3,3,'#fff')});ell(-4,12,20,14,'#1a0d08');ell(-10,8,6,4,'#fff');
  const m=P(`M-30 34 Q-4 ${54+pant*20} 22 34`);strokeP(m,O2,5);if(pant>.3){const tg=P(`M-14 ${44+pant*14} Q-4 ${90+pant*20} 8 ${44+pant*14} Z`);ctx.fillStyle='#ff6a8a';ctx.fill(tg);strokeP(tg,O2,3)}
  ctx.restore();strokeP(P('M-260 -100 Q-170 -40 -90 -110'),'#e0141e',16);ell(-170,-62,14,14,'#ffd24a',4);ctx.restore()}

window.DRAW=DRAW_D;window.STYLE_ID='D';
// ===== общий сценарий окна 6–11.5 с для стилей D/E/F; стиль задаёт DRAW и фон =====
const blinkS=(t,s=0)=>{const p=(t+s)%3.1;return p<.12?Math.sin(p/.12*Math.PI):0};
function talkS(t,a,b){if(t<a||t>=b||!T.amp)return 0;const i=Math.round(t*60);return clamp((T.amp[Math.min(T.amp.length-1,i)]||0)*1.6)}
function grain(t){const r=rng((t*30|0)+1);ctx.fillStyle='rgba(255,255,255,.035)';for(let i=0;i<500;i++)ctx.fillRect(r()*W,r()*H,2,2);ctx.fillStyle='rgba(0,0,0,.05)';for(let i=0;i<500;i++)ctx.fillRect(r()*W,r()*H,2,2)}
const BG={
 D:(t,kind)=>{bedroomD(t,kind==='dark'?.55:.15);ctx.fillStyle='rgba(255,150,60,.10)';ctx.globalCompositeOperation='soft-light';ctx.fillRect(0,0,W,H);ctx.globalCompositeOperation='source-over'},
 E:(t,kind)=>{const g=ctx.createLinearGradient(0,0,0,H);g.addColorStop(0,kind==='dark'?'#5a5aa8':'#c8b8ff');g.addColorStop(1,kind==='dark'?'#2a2a60':'#ffc8e0');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);const r=rng(6);for(let i=0;i<30;i++){const x=r()*W,y=r()*H,k=.5+.5*Math.sin(t*3+i);ctx.globalAlpha=.5*k;heartP(x,y,.4+r()*.5,i%2?'#fff':'#ffe0f0')}ctx.globalAlpha=1;
   ell(860,330,90,90,'#fff6c8');fillStroke(P('M120 1640 Q540 1560 960 1640 V1920 H120 Z'),'#ffffff',0)},
 F:(t,kind)=>{blurScene(()=>bedroomD(t,kind==='dark'?.5:0),5);if(kind==='shock'){ctx.fillStyle='rgba(255,255,255,.25)';ctx.fillRect(0,0,W,H);speedLines(540,800,t,'rgba(255,255,255,.85)')}}};
const FINISH={D:(t)=>{const v=ctx.createRadialGradient(540,900,420,540,900,1250);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(10,0,20,.6)');ctx.fillStyle=v;ctx.fillRect(0,0,W,H);grain(t)},E:()=>{},F:(t,sh)=>{if(sh&&sh.spark)sparkles(t)}};
window.init=()=>{const S=i=>T.scenes[i].start,L=(i,re)=>{const w=T.words.find(w=>w.l===i&&re.test(w.w));return w?w.s:S(i)};const lE=i=>T.scenes[i].end;const E=i=>S(i)-.05;window.TOTAL=T.dur+1;
 const D=window.DRAW,ST=window.STYLE_ID;const pop=(t,t0)=>ST==='E'?eob(clamp((t-t0)/.35)):1;
 const bust=(who,st,x=540,y=ST==='D'?1330:ST==='E'?980:900,s=ST==='D'?4.4:ST==='E'?1.25:1.35)=>D(who,x,y,s,st);
 SHOTS=[
  {s:0,e:L(2,/^Лера/i)-.05,zoom:[1.0,1.06],draw:(t,u)=>{BG[ST](t,'night');bust('K',{t,expr:'sleepy',pop:pop(t,E(2)),blink:0})}},
  {s:L(2,/^Лера/i)-.05,e:L(2,/^А$/)-.05,zoom:ST==='F'?[1.25,1.0]:[1.0,1.1],draw:(t,u)=>{BG[ST](t,'dark');bust('D',{t,expr:'scared',pose:'face',gk:clamp(u/.25),pop:pop(t,L(2,/^Лера/i)),sweat:1,blush:0})}},
  {s:L(2,/^А$/)-.05,e:E(3),zoom:ST==='F'?[1.3,1.05]:[1.04,1.14],draw:(t,u)=>{BG[ST](t,ST==='F'?'shock':'night');bust('K',{t,expr:'scared',sweat:1,look:-.8,pop:pop(t,L(2,/^А$/))})}},
  {s:E(3),e:E(4),zoom:[1.0,1.06],draw:(t,u)=>{const tb=L(3,/^будит/i);BG[ST](t,'night');const sc=ST==='D'?3.0:ST==='E'?.85:.95,yy=ST==='D'?1400:ST==='E'?1080:1000;
    D('D',300,yy,sc,{t,expr:t>=tb?'smug':'sleepy',pose:t>=tb?'point':'idle',look:1,pop:pop(t,E(3))});D('K',790,yy,sc,{t,expr:t>=tb?'scared':'sleepy',look:-.6,sweat:t>=tb?1:0,pop:pop(t,E(3)+.1)})}},
  {s:E(4),e:99,spark:1,zoom:[1.0,1.1],draw:(t,u)=>{BG[ST](t,'night');bust('D',{t,expr:'whisper',look:.4,talk:talkS(t,S(4),lE(4)),blink:blinkS(t),blush:1,pop:pop(t,E(4))})}}];
 const _o=window.render;};
const _rS=render;render=function(t){const cap=captions;captions=()=>{};_rS(t);captions=cap;const sh=SHOTS.find(s=>t>=s.s&&t<s.e);FINISH[window.STYLE_ID](t,sh);captions(t)};
