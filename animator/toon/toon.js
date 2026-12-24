// ===== TOON: яркий мультяшный движок для комедийных скетчей (стиль аватарки «НУ КОРОЧЕ») =====
const W=1080,H=1920;const cv=document.getElementById('c');let ctx=cv.getContext('2d');
const O='#1a0f0a';const FONT='"Rubik",sans-serif',FONT2='"Russo One","Rubik",sans-serif';
const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),lerp=(a,b,k)=>a+(b-a)*k,eo=k=>1-Math.pow(1-clamp(k),3);
const eob=k=>{k=clamp(k);const c=1.9;return 1+(c+1)*Math.pow(k-1,3)+c*Math.pow(k-1,2)};
const pop=(t,t0,d=.28)=>t<t0?0:eob((t-t0)/d);
function rng(s){return()=>{s=(s*16807)%2147483647;return(s-1)/2147483646}}
function shc(hex,f){const n=parseInt(hex.slice(1),16);let r=n>>16,g=(n>>8)&255,b=n&255;if(f<0){r*=1+f;g*=1+f;b*=1+f}else{r+=(255-r)*f;g+=(255-g)*f;b+=(255-b)*f}return `rgb(${r|0},${g|0},${b|0})`}
const P=s=>new Path2D(s);
function fillStroke(p,fill,lw=10){if(fill){ctx.fillStyle=fill;ctx.fill(p)}if(lw){ctx.strokeStyle=O;ctx.lineWidth=lw;ctx.lineJoin='round';ctx.lineCap='round';ctx.stroke(p)}}
function line(pts,col=O,lw=10){ctx.strokeStyle=col;ctx.lineWidth=lw;ctx.lineCap='round';ctx.lineJoin='round';ctx.beginPath();ctx.moveTo(pts[0],pts[1]);for(let i=2;i<pts.length;i+=2)ctx.lineTo(pts[i],pts[i+1]);ctx.stroke()}
function ell(x,y,rx,ry,fill,lw=0,rot=0){ctx.beginPath();ctx.ellipse(x,y,Math.max(.1,rx),Math.max(.1,ry),rot,0,7);if(fill){ctx.fillStyle=fill;ctx.fill()}if(lw){ctx.strokeStyle=O;ctx.lineWidth=lw;ctx.stroke()}}

// ---------- фоны ----------
function rays(c1,c2,cx=540,cy=900,t=0,n=18){const g=ctx.createRadialGradient(cx,cy,50,cx,cy,1400);g.addColorStop(0,c1);g.addColorStop(1,c2);ctx.fillStyle=g;ctx.fillRect(-50,-50,W+100,H+100);
  ctx.save();ctx.translate(cx,cy);ctx.rotate(t*.12);ctx.fillStyle='rgba(255,255,255,.13)';for(let i=0;i<n;i++){const a=i*Math.PI*2/n;ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(Math.cos(a)*2600,Math.sin(a)*2600);ctx.lineTo(Math.cos(a+Math.PI/n)*2600,Math.sin(a+Math.PI/n)*2600);ctx.fill()}ctx.restore();
  ctx.fillStyle='rgba(0,0,0,.07)';for(let x=20;x<W;x+=44)for(let y=20;y<H;y+=44){const d=Math.hypot(x-cx,y-cy);if(d>520){ctx.beginPath();ctx.arc(x,y,3+((x*7+y*3)%5),0,7);ctx.fill()}}}
function speedLines(cx,cy,t,col='rgba(255,255,255,.6)'){const r=rng(9);ctx.strokeStyle=col;ctx.lineCap='round';for(let i=0;i<40;i++){const a=r()*7,ph=(t*2.5+r())%1,r0=520+ph*700,l=80+r()*160;ctx.lineWidth=4+r()*6;ctx.beginPath();ctx.moveTo(cx+Math.cos(a)*r0,cy+Math.sin(a)*r0);ctx.lineTo(cx+Math.cos(a)*(r0+l),cy+Math.sin(a)*(r0+l));ctx.stroke()}}

// комната геймера
function room(t,opt={}){const wall=opt.wall||'#ffcf4d';ctx.fillStyle=wall;ctx.fillRect(-60,-60,W+120,H+120);
  ctx.fillStyle=shc(wall,-.06);for(let x=-40;x<W+60;x+=120)ctx.fillRect(x,-60,56,1460);
  // окно
  ctx.save();ctx.translate(120,330);fillStroke(P('M0 0 H360 V430 H0 Z'),'#8fe0ff',12);ctx.fillStyle='rgba(255,255,255,.55)';ctx.beginPath();ctx.moveTo(40,380);ctx.lineTo(160,40);ctx.lineTo(210,40);ctx.lineTo(90,380);ctx.fill();ell(270,120,50,50,'#fff7b0');line([180,0,180,430],O,12);line([0,215,360,215],O,12);
  fillStroke(P('M-30 -20 H120 V470 H-30 Z'),'#ff5d8f',10);fillStroke(P('M240 -20 H390 V470 H240 Z'),'#ff5d8f',10);ctx.restore();
  // постер
  ctx.save();ctx.translate(640,300);ctx.rotate(.04);fillStroke(P('M0 0 H300 V400 H0 Z'),'#3a2a6e',10);ctx.fillStyle='#ffde3a';ctx.font=`900 120px ${FONT2}`;ctx.textAlign='center';ctx.fillText('GG',150,200);ctx.fillStyle='#ff4d6d';ctx.font=`900 46px ${FONT}`;ctx.fillText('WP',150,290);ell(150,350,60,14,'#5ce1e6');ctx.restore();
  // полка
  fillStroke(P('M600 820 H1000 V850 H600 Z'),'#a8683a',8);[['#ff4d6d',630],['#5ce1e6',680],['#7c5cff',725],['#ffde3a',775]].forEach(([c,x],i)=>fillStroke(P(`M${x} ${820-110+i*8} h40 V820 h-40 Z`),c,6));ell(900,780,40,40,'#4fd26a',7);
  // пол
  ctx.fillStyle='#c9733f';ctx.fillRect(-60,1400,W+120,H);line([-60,1400,W+60,1400],O,12);ctx.fillStyle='rgba(0,0,0,.08)';for(let x=-60;x<W+60;x+=150)ctx.fillRect(x,1400,8,600)}
function desk(x,y,w,opt={}){ // столешница + монитор задом
  if(opt.monitor!==false){ctx.save();ctx.translate(x+w*(opt.mx||.62),y);fillStroke(P('M-40 0 L-25 -110 L25 -110 L40 0 Z'),'#2b2b35',8);fillStroke(P('M-230 -110 H230 V-440 H-230 Z'),'#2b2b35',10);ctx.fillStyle='#3d3d4a';ctx.fillRect(-200,-410,400,270);
    const g=ctx.createRadialGradient(-200,-275,20,-260,-275,380);g.addColorStop(0,'rgba(120,220,255,.28)');g.addColorStop(1,'rgba(120,220,255,0)');ctx.fillStyle=g;ctx.fillRect(-700,-700,700,900);ctx.restore()}
  fillStroke(P(`M${x} ${y} H${x+w} V${y+40} H${x} Z`),'#e08a4a',10);fillStroke(P(`M${x+20} ${y+40} H${x+w-20} V${y+420} H${x+20} Z`),'#b8622e',10);
  if(opt.cola){ctx.save();ctx.translate(x+70,y);fillStroke(P('M0 0 H60 V-130 Q60 -160 40 -175 V-200 H20 V-175 Q0 -160 0 -130 Z'),'#c4161c',7);ctx.fillStyle='#fff';ctx.fillRect(4,-95,52,22);ctx.restore()}
  if(opt.chips){ctx.save();ctx.translate(x+200,y);fillStroke(P('M-70 0 Q-80 -60 -60 -70 H60 Q80 -60 70 0 Z'),'#ffde3a',7);for(let i=0;i<6;i++)ell(-45+i*18,-70-(i%2)*10,16,10,'#f5b335',4,i);ctx.restore()}}

// карта MOBA (своя, без чужих ассетов)
function mobaScreen(x,y,w,h,t){ctx.save();ctx.beginPath();ctx.rect(x,y,w,h);ctx.clip();ctx.fillStyle='#3f8f3a';ctx.fillRect(x,y,w,h);
  ctx.translate(x,y);const r=rng(4);ctx.fillStyle='#4fa547';for(let i=0;i<40;i++)ell(r()*w,r()*h,30+r()*50,20+r()*30,'#4fa547');
  ctx.strokeStyle='#d8b97a';ctx.lineWidth=w*.06;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(w*.08,h*.92);ctx.lineTo(w*.08,h*.08);ctx.lineTo(w*.92,h*.08);ctx.moveTo(w*.08,h*.92);ctx.lineTo(w*.92,h*.92);ctx.lineTo(w*.92,h*.08);ctx.moveTo(w*.1,h*.9);ctx.lineTo(w*.9,h*.1);ctx.stroke();
  ctx.strokeStyle='#4aa8e8';ctx.lineWidth=w*.08;ctx.beginPath();ctx.moveTo(-10,h*.2);ctx.quadraticCurveTo(w*.45,h*.55,w+10,h*.8);ctx.stroke();ctx.strokeStyle='rgba(255,255,255,.35)';ctx.lineWidth=6;ctx.stroke();
  for(let i=0;i<26;i++){const tx=r()*w,ty=r()*h;if(Math.abs(tx/w-ty/h)<.2&&r()<.7)continue;ell(tx,ty,w*.035,w*.035,'#1f5e2a',4)}
  ell(w*.1,h*.9,w*.09,w*.09,'#3fd06a',6);ell(w*.9,h*.1,w*.09,w*.09,'#e83a3a',6);
  for(let i=0;i<6;i++){const k=((t*.18+i/6)%1);ell(lerp(w*.14,w*.5,k),lerp(h*.86,h*.5,k),w*.016,w*.016,'#7dff8a',3);ell(lerp(w*.86,w*.52,k),lerp(h*.14,h*.48,k),w*.016,w*.016,'#ff6b6b',3)}
  // HUD
  ctx.fillStyle='rgba(0,0,0,.6)';ctx.fillRect(0,0,w,h*.07);ctx.fillStyle='#7dff8a';ctx.font=`900 ${h*.05|0}px ${FONT}`;ctx.textAlign='left';ctx.fillText('12',w*.3,h*.055);ctx.fillStyle='#fff';ctx.textAlign='center';ctx.fillText('17:42',w*.5,h*.055);ctx.fillStyle='#ff6b6b';ctx.textAlign='right';ctx.fillText('9',w*.7,h*.055);ctx.restore()}

// ---------- персонажи ----------
const HEAD='M330 380 C330 250 420 190 505 190 C600 190 680 250 680 380 C680 470 660 540 620 590 C580 640 540 660 500 660 C455 660 420 640 385 595 C345 545 330 475 330 380 Z';
const PH={};const ph=s=>PH[s]||(PH[s]=new Path2D(s));
const EXPR={ // eo: раскрытие глаз; bi/bo: брови (вверх +); m: улыбка; o: рот открыт
 neutral:{eo:1,bi:0,bo:0,m:.1,o:0},smirk:{eo:.85,bi:-6,bo:-4,m:.5,o:0,smirk:1},shock:{eo:1.3,bi:28,bo:18,m:0,o:.9},angry:{eo:.8,bi:-26,bo:6,m:-.5,o:0},
 sad:{eo:.9,bi:24,bo:-10,m:-.6,o:0},focus:{eo:.62,bi:-10,bo:0,m:0,o:0},happy:{eo:.85,bi:8,bo:6,m:.7,o:.25},worried:{eo:1.05,bi:20,bo:-6,m:-.3,o:.15},annoyed:{eo:.6,bi:-8,bo:8,m:-.35,o:0},tired:{eo:.42,bi:6,bo:-6,m:-.15,o:0},cry:{eo:.55,bi:26,bo:-12,m:-.7,o:.35}};
const SP={
 TEMA:{name:'ТЁМА',pants:'#34416a',legs:'#34416a',skin:'#f2c9a5',skinD:'#d9a07d',hair:'#3b2418',hairL:'#6b4128',iris:'#7a9a3a',irisD:'#3e5418',top:'hoodie',col:'#2f5fd8',colD:'#1f3fa0',hairStyle:'spiky'},
 GOAL:{name:'ТЁМА',pants:'#2f5fd8',legs:'#2f5fd8',skin:'#f2c9a5',skinD:'#d9a07d',hair:'#3b2418',hairL:'#6b4128',iris:'#7a9a3a',irisD:'#3e5418',top:'jersey',col:'#e8262c',colD:'#a50d12',hairStyle:'spiky',num:'1',glove:'#ffde3a'},
 KOLYA:{name:'КОЛЯ',seed:3,pants:'#1b1b1b',legs:'#1b1b1b',skin:'#f7d7bd',skinD:'#e0b08c',hair:'#e8c25a',hairL:'#fff0a0',iris:'#4a8ad8',irisD:'#1d4f8f',top:'jersey',col:'#2f5fd8',colD:'#1a3fa8',hairStyle:'cap',capCol:'#ff4d6d',capTxt:'K',num:'10'},
 SERGA:{name:'СЕРЁГА',seed:5,pants:'#1b1b1b',legs:'#1b1b1b',skin:'#d9a37e',skinD:'#b97f5c',hair:'#1b1b1b',hairL:'#4a4a55',iris:'#5a3a1a',irisD:'#2a1a0a',top:'jersey',col:'#e03a3a',colD:'#1b1b1b',stripe:'#1b1b1b',hairStyle:'curly',num:'7'},
 LERA:{name:'ЛЕРА',skin:'#f7d2b6',skinD:'#e2a988',hair:'#f07a28',hairL:'#ffb066',iris:'#3a86d8',irisD:'#1d4f8f',top:'tank',col:'#ff4f8b',colD:'#c7235e',hairStyle:'long',fem:1,lips:'#e0406a',legs:'#3a6ee0'}};
function eyes(sp,st,e){const lk=(st.look||0)*16,lky=(st.lookY||0)*12;const bl=st.blink?clamp(st.blink):0;
  [425,582].forEach((cx,i)=>{const ry=52*Math.max(1,e.eo)*(1-bl*.95),rx=47*(e.eo>1?1+(e.eo-1)*.3:1);const lid=e.eo<1?(1-e.eo)*1.1:0;
    if(ry<6){line([cx-46,405,cx+46,405],O,9);return}
    ell(cx,405,rx,ry,'#fff');ctx.save();ctx.beginPath();ctx.ellipse(cx,405,rx,ry,0,0,7);ctx.clip();
    const ir=e.eo>1.2?24:27;ell(cx+lk,410+lky,ir,ir,sp.iris);if(window.NEO){const ig=ctx.createRadialGradient(cx+lk,420+lky,4,cx+lk,410+lky,ir);ig.addColorStop(0,'rgba(255,255,255,.45)');ig.addColorStop(1,'rgba(0,0,0,.25)');ctx.fillStyle=ig;ctx.beginPath();ctx.arc(cx+lk,410+lky,ir,0,7);ctx.fill()}ctx.strokeStyle=sp.irisD;ctx.lineWidth=5;ctx.stroke();ell(cx+lk,410+lky,e.eo>1.2?10:13,e.eo>1.2?10:13,'#111');ell(cx+lk+10,398+lky,8,8,'#fff');ell(cx+lk-8,418+lky,4,4,'#fff');
    if(lid>0){ctx.fillStyle=sp.skin;ctx.fillRect(cx-rx-5,405-ry-5,rx*2+10,2*ry*lid+5)}ctx.restore();
    ell(cx,405,rx,ry,null,8);if(window.NEO){ctx.strokeStyle=O;ctx.lineWidth=sp.fem?15:12;ctx.lineCap='round';ctx.beginPath();ctx.ellipse(cx,405,rx,ry,0,Math.PI*1.08,Math.PI*1.92);ctx.stroke()}if(lid>0)line([cx-rx+2,405-ry+2*ry*lid,cx+rx-2,405-ry+2*ry*lid],O,9);
    if(sp.fem){const s=i?1:-1;const ly=405-ry+2*ry*lid;line([cx+s*38,ly+6,cx+s*62,ly-12],O,7);line([cx+s*22,ly,cx+s*38,ly-20],O,6)}})}
function brows(sp,e,st){const col=sp.fem?shc(sp.hair,-.35):O;const w=sp.fem?13:20;
  [[425,-1],[582,1]].forEach(([cx,s])=>{let bi=e.bi,bo=e.bo;if(e.smirk&&s>0){bi+=22;bo+=26}const yi=330-bi-(st.browUp||0),yo=338-bo-(st.browUp||0);
    ctx.strokeStyle=col;ctx.lineWidth=w;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(cx-s*44,yi);ctx.quadraticCurveTo(cx+s*0,Math.min(yi,yo)-16,cx+s*50,yo);ctx.stroke()})}
function mouth(sp,st,e){const tk=clamp(st.talk||0);let o=Math.max(e.o,tk*.7);ctx.save();ctx.translate(507,560);
  if(o>.08){const w=e.smirk?46:52-o*6,h=14+o*62;const p=new Path2D();p.moveTo(-w,0);p.bezierCurveTo(-w*.8,-h*.35-e.m*16,w*.8,-h*.35-e.m*16-(e.smirk?14:0),w,e.smirk?-14:0);p.bezierCurveTo(w*.8,h*1.1,-w*.8,h*1.1,-w,0);p.closePath();
    ctx.fillStyle='#5a1a1e';ctx.fill(p);ctx.save();ctx.clip(p);ctx.fillStyle='#fff';ctx.fillRect(-w,-h,w*2,h*.62);ell(0,h*.85,w*.6,h*.38,'#e2626e');ctx.restore();ctx.strokeStyle=sp.lips||O;ctx.lineWidth=sp.lips?9:8;ctx.stroke(p);if(sp.lips){ctx.strokeStyle=O;ctx.lineWidth=4;ctx.stroke(p)}}
  else if(e.smirk){ctx.strokeStyle=O;ctx.lineWidth=10;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(-50,6);ctx.bezierCurveTo(-10,18,30,12,58,-26);ctx.stroke();ctx.lineWidth=7;ctx.beginPath();ctx.moveTo(52,-30);ctx.lineTo(64,-18);ctx.stroke();if(sp.lips){ctx.strokeStyle=sp.lips;ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(-40,14);ctx.bezierCurveTo(-10,26,26,20,48,-10);ctx.stroke()}}
  else{const m=e.m*26;ctx.strokeStyle=O;ctx.lineWidth=10;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(-42,-m*.6);ctx.quadraticCurveTo(0,m*.9,42,-m*.6);ctx.stroke();if(sp.lips){ctx.fillStyle=sp.lips;ctx.beginPath();ctx.moveTo(-30,-m*.4+4);ctx.quadraticCurveTo(0,m*.8+18,30,-m*.4+4);ctx.quadraticCurveTo(0,m*.6+6,-30,-m*.4+4);ctx.fill()}}
  ctx.restore()}
function hairBack(sp,t){if(sp.hairStyle==='long'){const sw=Math.sin(t*2)*6;fillStroke(ph(`M300 360 C280 170 420 110 505 112 C610 110 735 170 712 360 C735 560 ${750+sw} 760 ${720+sw} 960 L560 960 L450 960 L${290+sw} 960 C${260+sw} 760 285 560 300 360 Z`),sp.hair,10);
   ctx.strokeStyle=shc(sp.hair,-.2);ctx.lineWidth=7;[[300,600,290,900],[710,600,725,900],[330,700,320,960],[690,700,700,960]].forEach(([a,b,c,d])=>{ctx.beginPath();ctx.moveTo(a,b);ctx.quadraticCurveTo(a-10,(b+d)/2,c,d);ctx.stroke()})}}
function hairFront(sp,t){hairFront0(sp,t);if(window.NEO&&sp.hairStyle!=='cap'&&sp.hairStyle!=='curly'){ctx.save();ctx.strokeStyle='rgba(255,255,255,.35)';ctx.lineWidth=6;ctx.lineCap='round';[[420,190,470,175],[540,170,600,185],[380,230,410,215]].forEach(([a,b,c,d])=>{ctx.beginPath();ctx.moveTo(a,b);ctx.lineTo(c,d);ctx.stroke()});ctx.strokeStyle=shc(sp.hair,-.35);ctx.lineWidth=4;for(let i=0;i<9;i++){ctx.beginPath();ctx.moveTo(360+i*38,175+Math.abs(i-4)*12);ctx.quadraticCurveTo(370+i*38,240,350+i*40,300);ctx.stroke()}ctx.restore()}}
function hairFront0(sp,t){if(sp.hairStyle==='spiky'){fillStroke(ph('M312 405 C285 300 325 175 430 145 C470 115 565 108 615 140 C700 168 732 262 703 380 C692 335 672 305 652 290 C644 326 612 308 600 272 C570 306 520 306 500 268 C480 306 428 312 418 272 C398 316 360 326 344 302 C334 334 328 366 312 405 Z'),sp.hair,10);
   ['M455 150 L438 80 L515 132 Z','M535 136 L570 70 L592 148 Z','M605 150 L668 112 L650 182 Z','M380 180 L330 150 L360 220 Z'].forEach(s=>fillStroke(ph(s),sp.hair,9));
   ctx.strokeStyle=sp.hairL;ctx.lineWidth=8;['M400 200 C430 175 470 165 500 168','M540 170 C580 172 620 190 640 215','M380 250 C395 230 410 222 430 216','M560 230 C590 236 615 252 630 275'].forEach(s=>ctx.stroke(ph(s)))}
  if(sp.hairStyle==='buzz'){fillStroke(ph('M322 380 C320 230 410 175 505 175 C605 175 690 230 688 380 C675 320 640 285 600 270 C560 255 450 255 410 270 C370 285 335 320 322 380 Z'),sp.hair,9);ctx.fillStyle=shc(sp.hair,.2);for(let i=0;i<30;i++){const a=Math.PI+i/29*Math.PI;ell(505+Math.cos(a)*150,330+Math.sin(a)*130,4,4,shc(sp.hair,.25))}}
  if(sp.hairStyle==='curly'){ctx.fillStyle=sp.hair;const cs=[[340,330],[370,250],[430,195],[505,175],[580,195],[640,250],[670,330],[400,300],[470,240],[540,240],[610,300],[505,260]];cs.forEach(([x,y])=>ell(x,y,62,58,sp.hair,9));cs.forEach(([x,y])=>ell(x,y,52,48,sp.hair));ctx.strokeStyle=sp.hairL;ctx.lineWidth=7;cs.slice(0,7).forEach(([x,y])=>{ctx.beginPath();ctx.arc(x,y,26,3.6,5.4);ctx.stroke()})}
  if(sp.hairStyle==='cap'){fillStroke(ph('M318 360 C310 200 410 150 505 150 C610 150 700 200 692 360 Z'),sp.capCol,10);fillStroke(ph('M318 340 H692 V375 H318 Z'),shc(sp.capCol,-.25),8);fillStroke(ph('M600 175 Q700 140 760 200 Q700 215 640 230 Z'),shc(sp.capCol,-.2),8);ell(505,165,18,12,shc(sp.capCol,-.3),5);ctx.fillStyle='#fff';ctx.font=`900 70px ${FONT2}`;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(sp.capTxt||'',505,265)}
  if(sp.hairStyle==='long'){fillStroke(ph('M318 420 C290 250 380 150 505 150 C640 150 725 250 694 420 C680 330 640 268 590 250 C560 300 470 330 360 330 C345 360 330 390 318 420 Z'),sp.hair,10);
   ctx.strokeStyle=sp.hairL;ctx.lineWidth=9;ctx.lineCap='round';['M400 210 C450 180 520 175 570 190','M590 220 C630 240 660 280 670 320','M380 300 C440 300 500 280 545 255'].forEach(s=>ctx.stroke(ph(s)));
   fillStroke(ph('M600 210 L650 190 L660 225 L610 240 Z'),'#ffde3a',7)}}
function head(sp,st,t){const e=Object.assign({},EXPR[st.expr||'neutral']||EXPR.neutral);
  if(sp.hairStyle!=='long'){ell(333,425,34,50,sp.skin,9);ell(677,425,34,50,sp.skinD,9)}
  else{ell(333,440,30,44,sp.skin,8);ell(677,440,30,44,sp.skinD,8);ell(333,500,9,9,'#ffde3a',4);ell(677,500,9,9,'#ffde3a',4)}
  const hp=ph(HEAD);ctx.fillStyle=sp.skin;ctx.fill(hp);ctx.save();ctx.clip(hp);ctx.fillStyle=sp.skinD;ctx.globalAlpha=.75;ctx.fill(ph('M610 250 C700 360 690 560 540 680 L760 680 L760 250 Z'));ctx.globalAlpha=.6;ctx.fill(ph('M380 600 C430 670 580 670 630 600 L640 700 L360 700 Z'));ctx.globalAlpha=1;
  ell(400,500,45,26,'rgba(240,138,128,.5)');ell(610,500,45,26,'rgba(240,138,128,.45)');if(window.FLATPLUS){ctx.fillStyle=shc(sp.skinD,-.08);ctx.globalAlpha=.55;ctx.fill(ph(sp.hairStyle==='long'?'M300 150 H720 V350 C640 300 560 300 505 330 C450 300 370 300 300 350 Z':'M300 150 H720 V330 C650 300 580 320 505 300 C430 320 360 300 300 330 Z'));ctx.globalAlpha=1;ell(450,300,60,22,'rgba(255,255,255,.22)');ell(512,480,10,7,'rgba(255,255,255,.45)');ell(505,620,30,10,'rgba(255,255,255,.18)')}if(st.red)ctx.fillStyle=`rgba(255,40,40,${.35*st.red})`,ctx.fillRect(300,150,420,520);if(window.NEO){ctx.fillStyle=sp.skinD;ctx.globalAlpha=.55;ctx.fill(ph('M300 250 H720 V345 Q505 300 300 345 Z'));ctx.globalAlpha=.35;ctx.fill(ph('M330 380 C340 520 400 620 500 662 C420 600 370 500 360 380 Z'));ctx.globalAlpha=1;ell(470,250,90,28,'rgba(255,255,255,.18)');ell(520,505,22,10,'rgba(255,255,255,.3)');const rg=ctx.createRadialGradient(505,420,120,505,420,380);rg.addColorStop(0,'rgba(0,0,0,0)');rg.addColorStop(1,window.NEO_TINT||'rgba(120,40,200,.25)');ctx.fillStyle=rg;ctx.fillRect(300,150,420,520)}ctx.restore();
  ctx.strokeStyle=O;ctx.lineWidth=10;ctx.stroke(hp);
  eyes(sp,st,e);brows(sp,e,st);
  ctx.strokeStyle=O;ctx.lineWidth=5;ctx.lineCap='round';ctx.stroke(ph(sp.fem?'M508 440 C500 470 497 486 507 492 C514 496 524 492 528 486':'M506 425 C494 462 488 486 504 496 C516 503 532 496 534 484'));
  mouth(sp,st,e);hairFront(sp,t);
  if(st.sweat){ctx.save();ctx.translate(712,330+((t*60)%40));fillStroke(ph('M0 0 C15 15 20 30 13 42 C1 44 -7 30 0 0 Z'),'#8fd0ff',5);ctx.restore()}
  if(st.bandage){ctx.save();ctx.translate(410,470);ctx.rotate(-.5);fillStroke(ph('M-60 -18 H60 V18 H-60 Z'),'#f5e0c0',6);ctx.rotate(1);fillStroke(ph('M-60 -18 H60 V18 H-60 Z'),'#f5e0c0',6);ctx.restore()}
  if(st.tears){ctx.fillStyle='rgba(120,200,255,.85)';[425,582].forEach((x,i)=>{const k=((t*1.5+i*.5)%1);ctx.beginPath();ctx.ellipse(x+(i?20:-20),470+k*160,14,22,0,0,7);ctx.fill();ctx.strokeStyle=O;ctx.lineWidth=4;ctx.stroke()})}
  if(st.vein){ctx.save();ctx.translate(640,250);ctx.strokeStyle='#e0141e';ctx.lineWidth=9;[0,1,2,3].forEach(i=>{ctx.rotate(Math.PI/2);ctx.beginPath();ctx.moveTo(8,8);ctx.quadraticCurveTo(26,8,26,30);ctx.stroke()});ctx.restore()}}
// руки: углы от вертикали вниз; >0 — наружу. a2 — абсолютный угол предплечья
const POSE={idle:[[.12,.05],[.12,.05]],cross:[[.12,-1.65],[.18,-1.45]],hips:[[.75,-.7],[.75,-.7]],self:[[.15,-2.2],[.12,.05]],point:[[1.35,1.45],[.12,.05]],up:[[.5,2.85],[.12,.05]],shrug:[[.85,2.3],[.85,2.3]],game:[[.05,-.9],[.05,-.9]],wave:[[1.1,2.6],[.12,.05]],fist:[[.5,-2.75],[.5,-2.75]],phone:[[.3,-2.8],[.12,.05]],arms:[[1.45,1.6],[1.45,1.6]],cheer:[[.9,2.3],[.9,2.3]],catch:[[.35,-2.2],[.35,-2.2]],face:[[.3,-2.75],[.3,-2.75]]};
function arm(sp,side,a1,a2,hand,item){const sx=500+side*(sp.top==='tank'?250:285),sy=sp.top==='tank'?850:860;const L1=290,L2=270;const d=a=>[side*Math.sin(a),Math.cos(a)];
  const e=[sx+d(a1)[0]*L1,sy+d(a1)[1]*L1],w=[e[0]+d(a2)[0]*L2,e[1]+d(a2)[1]*L2];const bare=sp.top==='tank';const col=bare?sp.skin:sp.col,wd=bare?104:122;
  line([sx,sy,e[0],e[1],w[0],w[1]],O,wd+18);line([sx,sy,e[0],e[1],w[0],w[1]],col,wd);
  if(!bare){line([e[0],e[1],w[0],w[1]],shc(sp.col,-.12),wd*.45);ctx.save();ctx.translate(w[0],w[1]);ctx.rotate(Math.atan2(d(a2)[1],d(a2)[0])-Math.PI/2);fillStroke(ph('M-62 -26 H62 V8 H-62 Z'),sp.colD,8);ctx.restore()}
  ctx.save();ctx.translate(w[0]+d(a2)[0]*28,w[1]+d(a2)[1]*28);ctx.rotate(Math.atan2(d(a2)[1],d(a2)[0])-Math.PI/2);
  if(hand==='point'){fillStroke(ph('M-14 10 H14 V110 Q14 126 0 126 Q-14 126 -14 110 Z'),sp.skin,8)}
  if(item)item();if(sp.glove){fillStroke(P('M-62 -10 H62 V60 Q62 100 0 100 Q-62 100 -62 60 Z'),sp.glove,9);ell(0,40,70,72,sp.glove,9);line([-30,90,-30,104],O,7);line([0,96,0,112],O,7);line([30,90,30,104],O,7);fillStroke(P('M-60 -14 H60 V12 H-60 Z'),'#fff',7);ctx.restore();return}(window.fhand?fhand(sp,hand):ell(0,16,52,56,sp.skin,9));ctx.restore()}
function body(sp,st,t){if(window.FLATPLUS&&st.legs==null)st.legs=1;const pose=POSE[st.pose||'idle']||POSE.idle,gk=st.gk==null?1:eo(st.gk);const ar=(i)=>[lerp(POSE.idle[i][0],pose[i][0],gk),lerp(POSE.idle[i][1],pose[i][1],gk)];
  if(sp.legs&&st.legs){[-1,1].forEach(s=>{const ph2=st.walk!=null?Math.sin(st.walk+(s>0?Math.PI:0))*.25:0;ctx.save();ctx.translate(500+s*95,1430);ctx.rotate(ph2);line([0,0,0,560],O,128);line([0,0,0,560],sp.pants||sp.skin,110);fillStroke(ph('M-62 530 H70 Q110 540 110 600 H-62 Z'),'#fff',9);line([-50,575,100,575],'#ff4f8b',10);ctx.restore()});if(!sp.pants)fillStroke(ph('M280 1300 H720 L735 1520 L520 1520 L500 1470 L480 1520 L265 1520 Z'),sp.legs,10)}
  hairBack(sp,t);
  // торс
  if(sp.top==='jersey'){const hb=st.legs?1480:1700;fillStroke(ph(`M120 1000 C135 830 260 750 400 735 L600 735 C740 750 865 830 880 1000 L900 ${hb} L100 ${hb} Z`),sp.col,10);ctx.fillStyle=sp.colD;ctx.globalAlpha=.6;ctx.fill(ph(`M600 735 C740 750 865 830 880 1000 L895 ${hb-10} L700 ${hb-10} C700 1300 690 880 600 760 Z`));ctx.globalAlpha=1;
    if(sp.stripe){ctx.save();ctx.clip(ph(`M120 1000 C135 830 260 750 400 735 L600 735 C740 750 865 830 880 1000 L900 ${hb} L100 ${hb} Z`));ctx.fillStyle=sp.stripe;for(let x=170;x<900;x+=170)ctx.fillRect(x,700,70,1100);ctx.restore();ctx.strokeStyle=O;ctx.lineWidth=10;ctx.stroke(ph(`M120 1000 C135 830 260 750 400 735 L600 735 C740 750 865 830 880 1000 L900 ${hb} L100 ${hb} Z`))}
    fillStroke(ph('M442 600 H562 V790 H442 Z'),sp.skinD,9);fillStroke(ph('M400 735 L500 860 L600 735 L640 745 L500 900 L360 745 Z'),sp.colD,8);
    if(sp.num){ctx.fillStyle='#fff';ctx.font=`900 220px ${FONT2}`;ctx.textAlign='center';ctx.textBaseline='middle';ctx.lineWidth=12;ctx.strokeStyle=O;ctx.strokeText(sp.num,500,1150);ctx.fillText(sp.num,500,1150)}}
  else if(sp.top==='hoodie'){const hb=st.legs?1480:1700;fillStroke(ph(`M120 1000 C135 830 260 750 400 735 L600 735 C740 750 865 830 880 1000 L900 ${hb} L100 ${hb} Z`),sp.col,10);ctx.fillStyle=sp.colD;ctx.globalAlpha=.85;ctx.fill(ph(`M600 735 C740 750 865 830 880 1000 L895 ${hb-10} L700 ${hb-10} C700 1300 690 880 600 760 Z`));ctx.globalAlpha=1;
    fillStroke(ph('M300 760 C330 690 670 690 700 760 C720 840 620 880 500 880 C380 880 280 840 300 760 Z'),sp.colD,10);
    fillStroke(ph('M442 600 H562 V790 H442 Z'),'#d9a07d',9);
    fillStroke(ph('M370 755 C420 820 580 820 630 755 C670 790 650 840 600 852 C550 866 450 866 400 852 C350 840 330 790 370 755 Z'),sp.col,10);
    if(sp.print){ctx.fillStyle=sp.printCol||'#ffde3a';ctx.font=`900 150px ${FONT2}`;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(sp.print,500,1100);ctx.strokeStyle=O;ctx.lineWidth=6;ctx.strokeText(sp.print,500,1100)}line([455,830,445,950],'#eee',12);line([545,830,555,950],'#eee',12);fillStroke(ph('M436 940 h18 v34 h-18 Z'),'#bbb',4);fillStroke(ph('M546 940 h18 v34 h-18 Z'),'#bbb',4);
    if(st.headset){ctx.save();ctx.translate(500,800);ctx.strokeStyle=O;ctx.lineWidth=40;ctx.beginPath();ctx.arc(0,-40,170,.15,Math.PI-.15);ctx.stroke();ctx.strokeStyle='#2b2b35';ctx.lineWidth=26;ctx.stroke();fillStroke(ph('M-200 -30 h70 v100 h-70 Z'),'#ff4d6d',8);fillStroke(ph('M130 -30 h70 v100 h-70 Z'),'#ff4d6d',8);ctx.restore()}}
  else{const FP=window.FLATPLUS;fillStroke(ph(FP?'M205 1000 C205 850 300 790 420 770 H580 C700 790 795 850 795 1000 L740 1360 H260 Z':'M180 1000 C190 850 300 790 420 770 L580 770 C700 790 810 850 820 1000 L840 1400 L160 1400 Z'),sp.skin,10);
    fillStroke(ph('M445 600 H555 V790 H445 Z'),sp.skinD,9);ell(500,790,60,22,sp.skinD);
    line([315,880,335,770],O,34);line([685,880,665,770],O,34);line([315,880,335,770],sp.col,18);line([685,880,665,770],sp.col,18);fillStroke(ph(FP?'M250 870 C330 900 400 880 430 845 Q500 870 570 845 C600 880 670 900 750 870 C772 1000 768 1110 735 1200 C745 1280 765 1340 772 1400 H228 C235 1340 255 1280 265 1200 C232 1110 228 1000 250 870 Z':'M250 870 C330 900 400 880 430 845 Q500 870 570 845 C600 880 670 900 750 870 L790 1340 L210 1340 Z'),sp.col,10);
    ctx.fillStyle='#fff';ctx.font=`900 70px ${FONT}`;ctx.textAlign='center';ctx.fillText('♥',500,1100)}
  // голова
  ctx.save();ctx.translate(500,735);ctx.rotate((st.tilt||0)+Math.sin(t*1.3+(sp.seed||0))*.012);ctx.translate(-500,-735+(window.FLATPLUS?36:0));head(sp,st,t);if(st.headOn){ctx.strokeStyle=O;ctx.lineWidth=44;ctx.beginPath();ctx.arc(505,420,215,Math.PI+.15,-.15);ctx.stroke();ctx.strokeStyle='#2b2b35';ctx.lineWidth=28;ctx.stroke();fillStroke(ph('M268 360 h80 v130 h-80 Z'),'#ff4d6d',9);fillStroke(ph('M662 360 h80 v130 h-80 Z'),'#ff4d6d',9);line([300,490,340,580,420,590],O,10)}ctx.restore();
  const hr=st.pose==='point'||st.pose==='up'?'point':(st.pose==='fist'?'fist':null);
  arm(sp,-1,...ar(1),null,st.itemL);arm(sp,1,...ar(0),hr,st.item)}
// x,y — основание шеи на экране; s — масштаб (1 = крупный план как на аватарке)
function toon(x,y,s,sp,st={}){const t=st.t||0;const b=Math.sin(t*2.2+(sp.seed||0))*4;ctx.save();ctx.translate(x,y+b*s);ctx.scale(s*(st.flip?-1:1),s);ctx.translate(-500,-735);body(sp,st,t);ctx.restore()}
// затылок (вид сзади, через плечо)
function backHead(x,y,s,sp,t){ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.translate(-500,-735);fillStroke(ph('M120 1000 C135 830 260 750 400 735 L600 735 C740 750 865 830 880 1000 L900 1700 L100 1700 Z'),sp.col,10);fillStroke(ph('M290 780 C300 640 700 640 710 780 C700 860 300 860 290 780 Z'),sp.colD,10);
  ell(333,425,34,50,sp.skinD,9);ell(677,425,34,50,sp.skinD,9);fillStroke(ph(HEAD),sp.hair,10);['M455 210 L438 120 L515 182 Z','M535 196 L570 110 L592 200 Z','M605 210 L668 160 L650 232 Z','M380 240 L330 200 L360 280 Z'].forEach(p=>fillStroke(ph(p),sp.hair,9));
  ctx.strokeStyle=sp.hairL;ctx.lineWidth=8;['M420 300 C460 260 540 260 590 300','M400 420 C450 380 560 380 620 420'].forEach(p=>ctx.stroke(ph(p)));
  ctx.strokeStyle=O;ctx.lineWidth=40;ctx.beginPath();ctx.arc(500,420,200,Math.PI+.2,-.2);ctx.stroke();ctx.strokeStyle='#2b2b35';ctx.lineWidth=26;ctx.stroke();fillStroke(ph('M290 380 h60 v110 h-60 Z'),'#ff4d6d',8);fillStroke(ph('M650 380 h60 v110 h-60 Z'),'#ff4d6d',8);ctx.restore()}

// ---------- графика поверх ----------
function sticker(x,y,text,bg,fg='#fff',k=1,rot=-.05,size=86){if(k<=0)return;ctx.save();ctx.translate(x,y);ctx.rotate(rot);ctx.scale(k,k);ctx.font=`900 ${size}px ${FONT}`;const w=ctx.measureText(text).width+size*.9,h=size*1.45;
  ctx.fillStyle=O;ctx.beginPath();ctx.roundRect(-w/2+10,-h/2+12,w,h,size*.3);ctx.fill();ctx.fillStyle=bg;ctx.beginPath();ctx.roundRect(-w/2,-h/2,w,h,size*.3);ctx.fill();ctx.strokeStyle=O;ctx.lineWidth=9;ctx.stroke();
  ctx.fillStyle=fg;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(text,0,size*.06);ctx.restore()}
function bigText(x,y,text,fill,k=1,rot=0,size=200,stroke=O){if(k<=0)return;ctx.save();ctx.translate(x,y);ctx.rotate(rot);ctx.scale(k,k);ctx.font=`900 ${size}px ${FONT2}`;ctx.textAlign='center';ctx.textBaseline='middle';ctx.lineJoin='round';
  ctx.strokeStyle=stroke;ctx.lineWidth=size*.16;ctx.strokeText(text,size*.04,size*.06);ctx.fillStyle=stroke;ctx.fillText(text,size*.04,size*.06);ctx.strokeText(text,0,0);ctx.fillStyle=fill;ctx.fillText(text,0,0);ctx.restore()}
function stamp(x,y,text,col,k,rot=-.15,size=130){if(k<=0)return;const s=k<1?lerp(2.2,1,eo(k)):1;ctx.save();ctx.translate(x,y);ctx.rotate(rot);ctx.scale(s,s);ctx.globalAlpha=clamp(k*2);ctx.font=`900 ${size}px ${FONT2}`;const w=ctx.measureText(text).width+60;
  ctx.fillStyle='rgba(255,255,255,.85)';ctx.fillRect(-w/2,-size*.75,w,size*1.5);ctx.strokeStyle=col;ctx.lineWidth=16;ctx.strokeRect(-w/2,-size*.75,w,size*1.5);ctx.fillStyle=col;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(text,0,size*.05);ctx.restore()}
function nameTag(x,y,text,bg,k=1){sticker(x,y,text,bg,'#fff',k,-.04,54)}
function flash(t,t0,d=.12,a=.7){if(t>=t0&&t<t0+d){ctx.fillStyle=`rgba(255,255,255,${a*(1-(t-t0)/d)})`;ctx.fillRect(0,0,W,H)}}

// ---------- субтитры ----------
let CHUNKS=[];
function buildChunks(words){CHUNKS=[];let cur=[];words.forEach((w,i)=>{cur.push(w);const end=/[.,!?:;…]$/.test(w.w)||cur.length>=3||(words[i+1]&&words[i+1].l!==w.l);if(end){CHUNKS.push(cur);cur=[]}});if(cur.length)CHUNKS.push(cur);
  CHUNKS.forEach((c,i)=>{c.s=c[0].s-.05;c.e=CHUNKS[i+1]?CHUNKS[i+1][0].s-.05:c[c.length-1].e+.6})}
let HL=/^(либо|дота|проиграла|спойлер)/i;
function captions(t,y=1250){const c=CHUNKS.find(c=>t>=c.s&&t<c.e);if(!c)return;const k=pop(t,c.s,.18);const size=88;ctx.save();ctx.translate(540,y);ctx.scale(.85+.15*k,.85+.15*k);ctx.font=`900 ${size}px ${FONT}`;ctx.textBaseline='middle';
  const txt=c.map(w=>w.w.replace(/[.,:;…]+$/,'').toUpperCase());const ws=txt.map(s=>ctx.measureText(s).width);const gap=window.FLATPLUS?38:26;let tot=ws.reduce((a,b)=>a+b,0)+gap*(txt.length-1);const fit=Math.min(1,960/tot);ctx.scale(fit,fit);let x=-tot/2;
  txt.forEach((s,i)=>{const w=c[i],act=t>=w.s-.03;ctx.save();ctx.translate(x+ws[i]/2,0);const wk=act?1+.12*Math.max(0,1-(t-w.s)/.15):1;ctx.scale(wk,wk);ctx.textAlign='center';ctx.lineJoin='round';
    ctx.lineWidth=22;ctx.strokeStyle=O;ctx.strokeText(s,4,8);ctx.fillStyle=O;ctx.fillText(s,4,8);ctx.strokeText(s,0,0);ctx.fillStyle=act?(HL.test(s)?'#ffde3a':'#ffffff'):'rgba(255,255,255,.55)';if(act&&HL.test(s))ctx.fillStyle='#ffde3a';ctx.fillText(s,0,0);ctx.restore();x+=ws[i]+gap});ctx.restore()}

// ---------- кадр ----------
let T=null,SHOTS=[];const wt=(re,from=0)=>{const w=T.words.find(w=>w.s>=from&&re.test(w.w));return w?w.s:null};
function setup(timing){T=timing;buildChunks(T.words);if(window.init)window.init();return{total:window.TOTAL||T.dur+.5,events:window.EVENTS||{}}}
function render(t){ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,W,H);const i=SHOTS.findIndex(s=>t>=s.s&&t<s.e);const sh=SHOTS[i>=0?i:SHOTS.length-1];const u=t-sh.s;
  ctx.save();const z=sh.zoom?lerp(sh.zoom[0],sh.zoom[1],eo(u/(sh.e-sh.s))):1;const cz=1+.06*(1-eo(u/.22));const zz=z*cz;const fx=sh.fx||540,fy=sh.fy||900;ctx.translate(fx,fy);ctx.scale(zz,zz);ctx.translate(-fx,-fy);sh.draw(t,u,sh);ctx.restore();
  if(sh.over)sh.over(t,u,sh);captions(t);if(!window.NOFLASH)flash(t,sh.s,.1,.5)}

// ---------- реквизит ----------
const ITEM={glass:()=>{ctx.save();ctx.translate(0,30);fillStroke(P('M-35 -70 H35 L28 70 H-28 Z'),'rgba(170,225,255,.9)',7);ctx.fillStyle='rgba(80,170,255,.6)';ctx.fillRect(-30,-10,60,75);ctx.restore()},carrot:()=>{ctx.save();ctx.translate(0,40);ctx.rotate(.4);fillStroke(P('M-22 -20 L22 -20 L0 150 Z'),'#ff8a1f',7);line([0,-20,-20,-70],'#4fd26a',10);line([0,-20,15,-75],'#4fd26a',10);ctx.restore()},icecream:()=>{ctx.save();ctx.translate(0,-20);fillStroke(P('M-30 0 L30 0 L0 110 Z'),'#e0a050',7);ell(0,-10,40,36,'#ffb3d1',7);ctx.restore()},phone:()=>{ctx.save();ctx.translate(0,40);fillStroke(P('M-38 -80 H38 V80 H-38 Z'),'#1b1b1b',7);ctx.fillStyle='#5ce1e6';ctx.fillRect(-28,-66,56,120);ctx.restore()},ball:()=>{soccer(0,110,.7,0)},
 plunger:()=>{ctx.save();ctx.translate(0,-60);fillStroke(P('M-12 0 H12 V380 H-12 Z'),'#c98a4a',7);fillStroke(P('M-75 380 Q-75 480 0 480 Q75 480 75 380 Z'),'#e0141e',8);ctx.restore()},
 bag:()=>{ctx.save();ctx.translate(0,60);fillStroke(P('M-90 0 H90 L75 220 H-75 Z'),'#ffde3a',8);line([-50,0,-40,-60,40,-60,50,0],O,10);ctx.fillStyle='#e0141e';ctx.font=`900 50px ${FONT}`;ctx.textAlign='center';ctx.fillText('ЕДА',0,130);ctx.restore()},
 chips:()=>{ctx.save();ctx.translate(0,-40);ctx.rotate(-.3);fillStroke(P('M-80 0 Q-95 -120 -70 -140 H70 Q95 -120 80 0 Q0 15 -80 0 Z'),'#ff4d6d',8);ctx.fillStyle='#ffde3a';ctx.font=`900 44px ${FONT}`;ctx.textAlign='center';ctx.fillText('ЧИПС',0,-55);ctx.restore()},
 suitcase:()=>{ctx.save();ctx.translate(0,90);fillStroke(P('M-130 0 H130 V250 H-130 Z'),'#7c5cff',9);line([-40,0,-40,-45,40,-45,40,0],O,12);line([-130,120,130,120],O,6);ctx.restore()},
 mouse:()=>{ell(0,40,40,55,'#2b2b35',7)}};
function bed(x,y,w,t){fillStroke(P(`M${x} ${y-420} Q${x} ${y-480} ${x+60} ${y-480} H${x+w-60} Q${x+w} ${y-480} ${x+w} ${y-420} V${y} H${x} Z`),'#8a5a3a',10);
  ell(x+w*.3,y-250,170,70,'#fff',8);ell(x+w*.7,y-250,170,70,'#fff',8)}
function blanket(x,y,w){fillStroke(P(`M${x-30} ${y} Q${x+w/2} ${y-60} ${x+w+30} ${y} V${y+700} H${x-30} Z`),'#5ce1e6',10);ctx.fillStyle='rgba(255,255,255,.35)';for(let i=0;i<5;i++)ell(x+80+i*w/5,y+180,26,26);}
function clockProp(x,y,s,t,txt='06:00',ring=0){ctx.save();ctx.translate(x,y);ctx.scale(s,s);if(ring)ctx.rotate(Math.sin(t*50)*.08*ring);ell(-70,-110,40,40,'#ffde3a',8);ell(70,-110,40,40,'#ffde3a',8);fillStroke(P('M-120 -100 H120 V60 H-120 Z'),'#ff4d6d',10);fillStroke(P('M-95 -75 H95 V35 H-95 Z'),'#14141a',6);ctx.fillStyle='#ff5a46';ctx.font=`900 80px ${FONT2}`;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(txt,0,-18);ctx.restore()}
function calendar(x,y,s,t,k){ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.rotate(-.04);fillStroke(P('M-300 -360 H300 V360 H-300 Z'),'#fff',12);fillStroke(P('M-300 -360 H300 V-200 H-300 Z'),'#e0141e',12);ctx.fillStyle='#fff';ctx.font=`900 80px ${FONT}`;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('ДЕКАБРЬ',0,-280);
  ctx.fillStyle=O;ctx.font=`900 300px ${FONT2}`;ctx.fillText('21',0,40);ctx.font=`900 70px ${FONT}`;ctx.fillStyle='#e0141e';ctx.fillText('ФИНАЛ!!!',0,300);
  if(k>0){ctx.strokeStyle='#e0141e';ctx.lineWidth=22;ctx.lineCap='round';ctx.beginPath();ctx.ellipse(0,50,230,165,-.1,-1.2,-1.2+Math.PI*2.1*eo(k));ctx.stroke()}ctx.restore()}
function door(x,y,open=0){fillStroke(P(`M${x} ${y} H${x+330} V${y-760} H${x} Z`),'#3a2418',10);if(open<1){ctx.save();const w=330*(1-open*.8);fillStroke(P(`M${x} ${y} H${x+w} V${y-740} H${x} Z`),'#e08a4a',10);ell(x+w-40,y-380,16,16,'#ffde3a',6);ctx.restore()}}
function deskFront(x,y,w,t,opt={}){ // стол анфас, монитор экраном к нам
  ctx.save();ctx.translate(x+w/2,y);fillStroke(P('M-30 0 L-20 -90 L20 -90 L30 0 Z'),'#2b2b35',8);fillStroke(P('M-300 -90 H300 V-470 H-300 Z'),'#2b2b35',12);mobaScreen(-280,-450,560,340,t);if(opt.shine){ctx.fillStyle='rgba(255,255,255,.5)';ctx.beginPath();ctx.moveTo(-280+opt.shine*700,-450);ctx.lineTo(-200+opt.shine*700,-450);ctx.lineTo(-320+opt.shine*700,-110);ctx.lineTo(-400+opt.shine*700,-110);ctx.fill()}
  if(opt.lose){ctx.fillStyle='rgba(120,0,0,.55)';ctx.fillRect(-280,-450,560,340);bigText(0,-280,'ПОРАЖЕНИЕ','#ff5a46',1,0,62)}ctx.restore();
  fillStroke(P(`M${x-40} ${y} H${x+w+40} V${y+46} H${x-40} Z`),'#e08a4a',10);fillStroke(P(`M${x-20} ${y+46} H${x+w+20} V${y+700} H${x-20} Z`),'#b8622e',10);
  fillStroke(P(`M${x+w/2-200} ${y-10} H${x+w/2+200} V${y+14} H${x+w/2-200} Z`),'#3d3d4a',6)}
function cola(x,y,s=1){ctx.save();ctx.translate(x,y);ctx.scale(s,s);fillStroke(P('M0 0 H60 V-130 Q60 -160 40 -175 V-200 H20 V-175 Q0 -160 0 -130 Z'),'#c4161c',7);ctx.fillStyle='#fff';ctx.fillRect(4,-95,52,22);ctx.restore()}
function chipsBowl(x,y,s=1,n=6){ctx.save();ctx.translate(x,y);ctx.scale(s,s);for(let i=0;i<n;i++)ell(-45+i*18,-50-(i%2)*10,16,10,'#f5b335',4,i);fillStroke(P('M-90 -50 Q-80 20 0 20 Q80 20 90 -50 Z'),'#5ce1e6',7);ctx.restore()}
function bill(x,y,rot,s=1){ctx.save();ctx.translate(x,y);ctx.rotate(rot);ctx.scale(s,s);fillStroke(P('M-90 -45 H90 V45 H-90 Z'),'#7ddc6a',6);ell(0,0,26,26,'#4fa547',4);ctx.fillStyle=O;ctx.font=`900 34px ${FONT}`;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('$',0,2);ctx.restore()}
function moneyRain(t,t0){const r=rng(21);for(let i=0;i<26;i++){const x=r()*W,sp=300+r()*300,ph=r()*2;const y=-150+((t-t0)*sp+ph*400)%2200;bill(x+Math.sin(t*3+i)*40,y,Math.sin(t*2+i)*.6,.9+r()*.4)}}
function heartP(x,y,s,col='#ff4f8b'){ctx.save();ctx.translate(x,y);ctx.scale(s,s);fillStroke(P('M0 30 C-60 -10 -70 -60 -35 -75 C-15 -83 0 -70 0 -55 C0 -70 15 -83 35 -75 C70 -60 60 -10 0 30 Z'),col,6);ctx.restore()}
function hearts(t,col){const r=rng(5);for(let i=0;i<10;i++){const x=r()*W,y=H-((t*120+r()*H)%H);heartP(x,y,.8+r()*.8,col)}}
function chatBubble(x,y,who,text,k,col='#ff5a46'){if(k<=0)return;ctx.save();ctx.translate(x,y);ctx.scale(k,k);ctx.font=`900 46px ${FONT}`;const w=Math.max(ctx.measureText(text).width,300)+70;
  ctx.fillStyle='rgba(10,10,20,.88)';ctx.beginPath();ctx.roundRect(-w/2,-70,w,150,24);ctx.fill();ctx.strokeStyle=O;ctx.lineWidth=8;ctx.stroke();ctx.textAlign='left';ctx.textBaseline='middle';ctx.fillStyle=col;ctx.font=`900 38px ${FONT}`;ctx.fillText(who,-w/2+35,-28);ctx.fillStyle='#fff';ctx.font=`900 46px ${FONT}`;ctx.fillText(text,-w/2+35,28);ctx.restore()}
function cityMap(t,k){ctx.fillStyle='#e9e4d4';ctx.fillRect(0,0,W,H);ctx.strokeStyle='#fff';ctx.lineWidth=60;for(let i=0;i<8;i++){ctx.beginPath();ctx.moveTo(-100,i*300-200+i*20);ctx.lineTo(W+100,i*300-120);ctx.stroke();ctx.beginPath();ctx.moveTo(i*200-100,-100);ctx.lineTo(i*190-40,H+100);ctx.stroke()}
  ctx.fillStyle='#a8e6a0';[[100,500,200,180],[700,1300,260,200],[600,300,180,140]].forEach(([a,b,c,d])=>{ctx.beginPath();ctx.roundRect(a,b,c,d,30);ctx.fill()});ctx.strokeStyle='#8fd0ff';ctx.lineWidth=90;ctx.beginPath();ctx.moveTo(-50,1700);ctx.quadraticCurveTo(500,1500,1150,1750);ctx.stroke()}
function house(x,y,s,col,lab){ctx.save();ctx.translate(x,y);ctx.scale(s,s);fillStroke(P('M-150 0 V-420 H150 V0 Z'),col,10);for(let r=0;r<4;r++)for(let c=0;c<3;c++)fillStroke(P(`M${-110+c*80} ${-380+r*90} h50 v55 h-50 Z`),'#8fe0ff',5);fillStroke(P('M-40 0 V-90 H40 V0 Z'),'#8a5a3a',6);
  if(lab)sticker(0,-520,lab,lab==='ТЫ'?'#2f5fd8':'#e0141e','#fff',1,0,60);ctx.restore()}
function pin(x,y,k,col='#e0141e'){if(k<=0)return;ctx.save();ctx.translate(x,y-(1-eo(k))*300);fillStroke(P('M0 0 C-30 -60 -70 -90 -70 -140 A70 70 0 1 1 70 -140 C70 -90 30 -60 0 0 Z'),col,8);ell(0,-140,26,26,'#fff',6);ctx.restore()}
function scales(x,y,tilt,t){ctx.save();ctx.translate(x,y);fillStroke(P('M-20 0 H20 V600 H-20 Z'),'#c9a227',8);fillStroke(P('M-160 600 H160 V650 H-160 Z'),'#c9a227',8);ctx.rotate(tilt);fillStroke(P('M-400 -14 H400 V14 H-400 Z'),'#ffde3a',8);ell(0,0,34,34,'#c9a227',8);
  [-1,1].forEach(s=>{ctx.save();ctx.translate(s*380,0);ctx.rotate(-tilt);line([0,0,-120,260],O,6);line([0,0,120,260],O,6);fillStroke(P('M-170 260 Q0 340 170 260 Z'),'#ffde3a',8);
    if(s<0)heartP(0,190,1.4,'#ff4f8b');else{ctx.save();fillStroke(P('M-110 250 H110 V100 H-110 Z'),'#2b2b35',8);mobaScreen(-95,112,190,125,t);ctx.restore()}ctx.restore()});ctx.restore()}
function pauseIcon(x,y,k){if(k<=0)return;ctx.save();ctx.translate(x,y);ctx.scale(eob(k),eob(k));ell(0,0,110,110,'rgba(255,255,255,.9)',10);fillStroke(P('M-50 -55 H-15 V55 H-50 Z'),O,0);ctx.fillStyle=O;ctx.fillRect(-50,-55,35,110);ctx.fillRect(15,-55,35,110);line([-120,120,120,-120],'#e0141e',22);ctx.restore()}
function rankBar(x,y,name,val,max,col,k){ctx.save();ctx.translate(x,y);ctx.fillStyle='rgba(0,0,0,.6)';ctx.beginPath();ctx.roundRect(0,0,760,110,20);ctx.fill();ctx.strokeStyle=O;ctx.lineWidth=8;ctx.stroke();ctx.fillStyle=col;ctx.beginPath();ctx.roundRect(10,10,740*(val/max)*eo(k),90,14);ctx.fill();
  ctx.fillStyle='#fff';ctx.font=`900 52px ${FONT}`;ctx.textAlign='left';ctx.textBaseline='middle';ctx.fillText(name,30,57);ctx.textAlign='right';ctx.fillText(Math.round(val*eo(k))+' MMR',740,57);ctx.restore()}
function soccer(x,y,s,t){ctx.save();ctx.translate(x,y);ctx.rotate(t*3);ctx.scale(s,s);ell(0,0,90,90,'#fff',9);ctx.fillStyle=O;for(let i=0;i<5;i++){const a=i*Math.PI*2/5;ctx.beginPath();ctx.arc(Math.cos(a)*62,Math.sin(a)*62,18,0,7);ctx.fill()}ctx.beginPath();for(let i=0;i<5;i++){const a=i*Math.PI*2/5-Math.PI/2;ctx.lineTo(Math.cos(a)*28,Math.sin(a)*28)}ctx.fill();ctx.restore()}
function yard(t,opt={}){ctx.fillStyle='#8fd8ff';ctx.fillRect(-60,-60,W+120,H+120);ell(880,260,90,90,'#fff3a8');
  [[-40,'#f2e2c4',0],[300,'#e6d2b0',1],[640,'#f2e2c4',2]].forEach(([x,c,k])=>{fillStroke(P(`M${x} 1020 V${330+k*40} H${x+360} V1020 Z`),c,10);for(let r=0;r<6;r++)for(let q=0;q<4;q++)fillStroke(P(`M${x+30+q*82} ${380+k*40+r*105} h52 v62 h-52 Z`),(r+q+k)%3?'#7cc6f0':'#ffe39a',5)});
  [[120,980],[980,960],[560,1000]].forEach(([x,y])=>{fillStroke(P(`M${x-15} ${y+60} H${x+15} V${y-60} H${x-15} Z`),'#8a5a3a',6);ell(x,y-120,120,100,'#4fd26a',9);ell(x-60,y-80,70,60,'#3fbf5a',0);});
  ctx.fillStyle='#6fc25a';ctx.fillRect(-60,1020,W+120,90);ctx.fillStyle='#a7a7b2';ctx.fillRect(-60,1100,W+120,H);line([-60,1100,W+60,1100],O,10);ctx.strokeStyle='rgba(255,255,255,.7)';ctx.lineWidth=12;ctx.beginPath();ctx.ellipse(540,1500,330,120,0,0,7);ctx.stroke();
  ctx.fillStyle='rgba(0,0,0,.06)';const r=rng(3);for(let i=0;i<60;i++)ell(r()*W,1120+r()*800,6+r()*14,3+r()*5,'rgba(0,0,0,.08)');
  if(opt.goal)goal(opt.goal[0],opt.goal[1],opt.goal[2]||1)}
function goal(x,y,s=1){ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.strokeStyle='rgba(255,255,255,.6)';ctx.lineWidth=3;for(let i=-400;i<=400;i+=40){line([i,-480,i*.9,0],'rgba(255,255,255,.55)',3)}for(let j=-480;j<=0;j+=40)line([-400,j,400,j],'rgba(255,255,255,.55)',3);
  line([-420,0,-420,-500,420,-500,420,0],O,46);line([-420,0,-420,-500,420,-500,420,0],'#2fb35a',30);ctx.restore()}
function ball(x,y,s,t,spin=3){soccer(x,y,s,t*spin/3)}
function phoneUI(cx,cy,s,t,draw){ctx.save();ctx.translate(cx,cy);ctx.scale(s,s);fillStroke(P('M-260 -470 Q-260 -520 -210 -520 H210 Q260 -520 260 -470 V470 Q260 520 210 520 H-210 Q-260 520 -260 470 Z'),'#1b1b1b',12);
  ctx.fillStyle='#f4f1ff';ctx.beginPath();ctx.roundRect(-235,-470,470,940,30);ctx.fill();fillStroke(P('M-60 -505 H60 V-485 H-60 Z'),'#333',0);draw();ctx.restore()}
function starsRing(x,y,t,r=140){for(let i=0;i<5;i++){const a=t*4+i*Math.PI*2/5;ctx.save();ctx.translate(x+Math.cos(a)*r,y+Math.sin(a)*r*.35);ctx.rotate(a);ctx.beginPath();for(let k=0;k<10;k++){const rr=k%2?14:34,aa=k*Math.PI/5;ctx.lineTo(Math.cos(aa)*rr,Math.sin(aa)*rr)}ctx.closePath();ctx.fillStyle='#ffde3a';ctx.fill();ctx.strokeStyle=O;ctx.lineWidth=6;ctx.stroke();ctx.restore()}}
function confetti(t){const r=rng(13);const cs=['#ff4d6d','#5ce1e6','#ffde3a','#4fd26a','#7c5cff'];for(let i=0;i<60;i++){const x=r()*W,sp=250+r()*300;const y=-50+((t*sp+r()*2000)%2000);ctx.save();ctx.translate(x+Math.sin(t*3+i)*30,y);ctx.rotate(t*5+i);ctx.fillStyle=cs[i%5];ctx.fillRect(-12,-6,24,12);ctx.restore()}}
// ---------- NEO: неоновый стиль ----------
const OFF={};function offc(k){if(!OFF[k]){const c=document.createElement('canvas');c.width=W;c.height=H;OFF[k]=c}return OFF[k]}
function layer(k,fn){const c=offc(k),g=c.getContext('2d');g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,W,H);g.setTransform(ctx.getTransform());const sv=ctx;ctx=g;try{fn()}finally{ctx=sv}return c}
function blit(c,opt={}){ctx.save();ctx.setTransform(1,0,0,1,0,0);if(opt.filter)ctx.filter=opt.filter;if(opt.alpha!=null)ctx.globalAlpha=opt.alpha;ctx.drawImage(c,0,0);ctx.restore()}
function neoChar(x,y,s,sp,st,rim='#5ce1ff'){const A=layer('A',()=>toon(x,y,s,sp,st));const B=offc('B'),g=B.getContext('2d');g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='source-over';g.clearRect(0,0,W,H);g.drawImage(A,0,0);g.globalCompositeOperation='source-in';g.fillStyle=rim;g.fillRect(0,0,W,H);g.globalCompositeOperation='source-over';
  ctx.save();ctx.setTransform(1,0,0,1,0,0);ctx.shadowColor=rim;ctx.shadowBlur=45;ctx.drawImage(B,0,0);ctx.shadowBlur=0;const r=9;for(let a=0;a<8;a++)ctx.drawImage(B,Math.cos(a*Math.PI/4)*r,Math.sin(a*Math.PI/4)*r);ctx.drawImage(A,0,0);ctx.restore()}
function neoRoom(t,c1,c2,edge){const L=layer('BG',()=>{const g=ctx.createRadialGradient(540,700,60,540,800,1300);g.addColorStop(0,c1);g.addColorStop(1,c2);ctx.fillStyle=g;ctx.fillRect(-60,-60,W+120,H+120);
   const r=rng(31);for(let row=0;row<6;row++){const y=150+row*300;[[-40,380],[700,1120]].forEach(([x0,x1])=>{ctx.fillStyle='rgba(0,0,0,.35)';ctx.fillRect(x0,y+170,x1-x0,40);ctx.shadowColor=edge;ctx.shadowBlur=25;line([x0,y+172,x1,y+172],edge,7);line([x0+20,y-110,x0+20,y+190],edge,5);line([x1-20,y-110,x1-20,y+190],edge,5);ctx.shadowBlur=0;
     for(let k=0;k<3;k++){const ix=x0+70+k*(x1-x0-140)/2,iy=y+110;const ty=r()*5|0;const cc=['#ffde3a','#ff4fb8','#5ce1ff','#7dff8a','#ff8a3a'][r()*5|0];ctx.shadowColor=cc;ctx.shadowBlur=30;
       if(ty===0){ell(ix,iy,48,48,cc,6);ell(ix-15,iy-15,14,14,'rgba(255,255,255,.7)')}else if(ty===1){fillStroke(P(`M${ix-45} ${iy+50} H${ix+45} V${iy-30} H${ix-45} Z`),cc,6);line([ix,iy-30,ix,iy+50],'#fff',8);line([ix-45,iy+5,ix+45,iy+5],'#fff',8)}else if(ty===2){fillStroke(P(`M${ix} ${iy-70} L${ix+40} ${iy} L${ix} ${iy+55} L${ix-40} ${iy} Z`),cc,6)}else if(ty===3){fillStroke(P(`M${ix-40} ${iy+50} H${ix+40} L${ix+50} ${iy} H${ix-50} Z`),'#f5c48a',6);ell(ix,iy-15,48,36,cc,6)}else{ell(ix,iy+10,40,52,cc,6);line([ix-30,iy-30,ix+30,iy-30],'#fff',6)}ctx.shadowBlur=0}})}
   ctx.fillStyle='rgba(0,0,0,.25)';ctx.fillRect(380,-60,320,H+120)});
  blit(L,{filter:'blur(7px)'});const v=ctx.createRadialGradient(540,900,500,540,900,1300);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(0,0,0,.55)');ctx.fillStyle=v;ctx.fillRect(-60,-60,W+120,H+120)}
function header(l1,l2,c2='#7dff8a',y=230,fs=62){ctx.save();ctx.font=`900 ${fs}px ${FONT}`;ctx.textAlign='center';ctx.textBaseline='middle';ctx.lineJoin='round';[[l1,'#fff',y],[l2,c2,y+fs*1.16]].forEach(([s,c,yy])=>{if(!s)return;ctx.lineWidth=fs*.26;ctx.strokeStyle=O;ctx.strokeText(s,540,yy);ctx.fillStyle=c;ctx.fillText(s,540,yy)});ctx.restore()}
function pill(x,y,text,k=1,bg='#1d2450',fg='#fff',size=56){if(k<=0)return;ctx.save();ctx.translate(x,y);ctx.scale(k,k);ctx.font=`900 ${size}px ${FONT}`;const w=ctx.measureText(text).width+size*1.1,h=size*1.55;ctx.fillStyle=bg;ctx.beginPath();ctx.roundRect(-w/2,-h/2,w,h,h/2);ctx.fill();ctx.strokeStyle='#fff';ctx.lineWidth=7;ctx.stroke();ctx.strokeStyle=O;ctx.lineWidth=3;ctx.stroke();ctx.fillStyle=fg;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(text,0,size*.05);ctx.restore()}
function handPhone(t,name,msgs,opt={}){const sleeve=opt.sleeve||'#e8262c',skin=opt.skin||'#f2c9a5';ctx.save();ctx.translate(540,1000);ctx.rotate(opt.rot||-.03);
  line([-40,560,-60,1300],O,250);line([-40,560,-60,1300],sleeve,230);for(let i=0;i<5;i++)line([-150,620+i*90,70,600+i*90],'rgba(255,255,255,.25)',8);
  ell(-320,180,85,190,skin,10,-.2);fillStroke(P('M-330 -560 Q-330 -620 -270 -620 H270 Q330 -620 330 -560 V560 Q330 620 270 620 H-270 Q-330 620 -330 560 Z'),'#16161e',12);ctx.fillStyle='#1f2230';ctx.beginPath();ctx.roundRect(-305,-595,610,1190,50);ctx.fill();fillStroke(P('M-80 -580 H80 Q90 -555 80 -545 H-80 Q-90 -555 -80 -580 Z'),'#000',0);
  ell(-220,-470,48,48,'#e03a6a');ctx.fillStyle='#fff';ctx.font=`900 52px ${FONT}`;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(name[0],-220,-468);ctx.textAlign='left';ctx.font=`900 46px ${FONT}`;ctx.fillText(name,-150,-492);ctx.font=`700 32px ${FONT}`;ctx.fillStyle='#9aa0b8';ctx.fillText('печатает'+'...'.slice(0,1+Math.floor(t*3)%3),-150,-445);
  ctx.fillStyle='#2c3045';ctx.beginPath();ctx.roundRect(-80,-385,160,48,24);ctx.fill();ctx.fillStyle='#c8cce0';ctx.textAlign='center';ctx.font=`700 30px ${FONT}`;ctx.fillText(opt.time||'08:00',0,-360);
  let yy=-290;msgs.forEach(([txt,k])=>{if(k<=0)return;const lines=txt.split('\n');ctx.font=`700 44px ${FONT}`;const w=Math.max(...lines.map(l=>ctx.measureText(l).width))+60,h=lines.length*56+40;ctx.save();ctx.translate(-270,yy);ctx.scale(eob(Math.min(1,k)),eob(Math.min(1,k)));ctx.fillStyle='#343a52';ctx.beginPath();ctx.roundRect(0,0,w,h,26);ctx.fill();ctx.fillStyle='#fff';ctx.textAlign='left';ctx.textBaseline='top';lines.forEach((l,i)=>ctx.fillText(l,30,22+i*56));ctx.restore();yy+=h+22});
  [[300,-120],[310,-10],[305,100],[290,200]].forEach(([x,y],i)=>{ell(x+20,y,70,46,skin,10,-.15)});ctx.restore()}
window.setup=setup;window.render=render;
