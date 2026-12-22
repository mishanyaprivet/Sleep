// ===== F: АНИМЕ — узкий подбородок, вытянутые глаза с бликами, пряди-«перья», значки эмоций =====
const AN={K:{skin:'#ffe4cc',sh:'#f2b896',hair:'#4a2a1a',hairL:'#8a5a3a',iris:'#3a9a4a',top:'#5a4ad0',topL:'#7a6af0',fem:0},
          D:{skin:'#fff0e2',sh:'#f6c4a8',hair:'#e8642a',hairL:'#ffb070',iris:'#2a7ae0',top:'#ff7ab0',topL:'#ffa8cc',fem:1}};
const AO='#2a120c';
function anEye(sp,st,t,s){const sc=st.expr==='scared'?1.15:1;const op=st.expr==='sleepy'?.08:st.expr==='smug'?.55:1;const bl=st.blink?1-clamp(st.blink):1;const h=58*op*bl;
  ctx.save();ctx.translate(s*92,10);ctx.scale(s*sc,sc);
  if(h<8){ctx.strokeStyle=AO;ctx.lineWidth=8;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(-50,4);ctx.quadraticCurveTo(0,st.expr==='happy'?-26:18,54,2);ctx.stroke();ctx.restore();return}
  const E=new Path2D(`M-50 ${-h*.15} C-36 ${-h*1.05} 30 ${-h*1.1} 56 ${-h*.55} L50 ${h*.55} C20 ${h*.95} -30 ${h*.9} -46 ${h*.3} Z`);ctx.fillStyle='#fff';ctx.fill(E);ctx.save();ctx.clip(E);
  const g=ctx.createLinearGradient(0,-h,0,h);g.addColorStop(0,shc(sp.iris,-.65));g.addColorStop(.5,sp.iris);g.addColorStop(1,shc(sp.iris,.55));ctx.fillStyle=g;const lx=(st.look||0)*10*s;ctx.beginPath();ctx.ellipse(6+lx,4,32,h*.92,0,0,7);ctx.fill();
  ell(6+lx,0,16,h*.5,'#140a10');ell(-6+lx,-h*.42,11,16,'#fff');ell(20+lx,h*.4,6,8,'rgba(255,255,255,.9)');ctx.fillStyle='rgba(60,20,10,.3)';ctx.fillRect(-60,-h*1.2,130,h*.55);ctx.restore();
  ctx.fillStyle=AO;ctx.beginPath();ctx.moveTo(-54,-h*.1);ctx.bezierCurveTo(-38,-h*1.18,30,-h*1.22,64,-h*.62);ctx.lineTo(72,-h*.78);ctx.bezierCurveTo(30,-h*1.42,-40,-h*1.38,-58,-h*.2);ctx.fill();
  if(sp.fem){ctx.strokeStyle=AO;ctx.lineWidth=5;[[54,-h*.7],[44,-h*.92]].forEach(([a,b])=>{ctx.beginPath();ctx.moveTo(a,b);ctx.lineTo(a+18,b-16);ctx.stroke()})}
  ctx.strokeStyle=AO;ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(-30,h*.75);ctx.quadraticCurveTo(10,h*1.0,44,h*.6);ctx.stroke();ctx.restore()}
function DRAW_F(who,x,y,s,st){const sp=AN[who],t=st.t||0;ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.rotate((st.tilt||0)+Math.sin(t*1.3)*.012);
  // волосы сзади
  if(sp.fem){fillStroke(P('M-230 -120 C-280 200 -300 520 -260 700 L260 700 C300 520 280 200 230 -120 Z'),shc(sp.hair,-.2),7)}
  // шея и тело
  fillStroke(P('M-46 180 L-52 330 L52 330 L46 180 Z'),sp.sh,6);fillStroke(P('M-300 700 C-300 450 -200 360 -60 320 Q0 350 60 320 C200 360 300 450 300 700 Z'),sp.top,7);
  ctx.save();ctx.clip(P('M-300 700 C-300 450 -200 360 -60 320 Q0 350 60 320 C200 360 300 450 300 700 Z'));ctx.fillStyle=sp.topL;ctx.beginPath();ctx.moveTo(-300,700);ctx.lineTo(-300,420);ctx.lineTo(-120,360);ctx.lineTo(-60,700);ctx.fill();ctx.restore();
  // лицо: заострённый подбородок
  const F=P('M-190 -60 C-196 -230 -110 -300 0 -300 C110 -300 196 -230 190 -60 C186 40 150 130 90 190 C55 222 25 240 0 244 C-25 240 -55 222 -90 190 C-150 130 -186 40 -190 -60 Z');ctx.fillStyle=sp.skin;ctx.fill(F);
  ctx.save();ctx.clip(F);ctx.fillStyle=sp.sh;ctx.beginPath();ctx.moveTo(110,-300);ctx.quadraticCurveTo(160,0,60,250);ctx.lineTo(300,250);ctx.lineTo(300,-300);ctx.fill();ctx.fillStyle='rgba(120,50,30,.25)';ctx.fillRect(-200,-300,400,70);ctx.restore();ctx.strokeStyle=AO;ctx.lineWidth=6;ctx.stroke(F);
  if(st.blush||st.expr==='happy'||st.expr==='whisper'){[-1,1].forEach(q=>{ctx.fillStyle='rgba(255,110,130,.45)';ctx.beginPath();ctx.ellipse(q*110,95,46,18,0,0,7);ctx.fill();ctx.strokeStyle='rgba(220,70,90,.7)';ctx.lineWidth=3;for(let i=0;i<4;i++){ctx.beginPath();ctx.moveTo(q*110-30+i*18,82);ctx.lineTo(q*110-38+i*18,106);ctx.stroke()}})}
  anEye(sp,st,t,-1);anEye(sp,st,t,1);
  // брови-штрихи
  [-1,1].forEach(q=>{const up=st.expr==='scared'?22:st.expr==='smug'&&q>0?16:0;const ang=st.expr==='scared'?-.25*q:st.expr==='sleepy'?.1*q:0;ctx.save();ctx.translate(q*92,-72-up);ctx.rotate(ang);ctx.strokeStyle=shc(sp.hair,-.2);ctx.lineWidth=7;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(-q*44,6);ctx.quadraticCurveTo(0,-10,q*46,2);ctx.stroke();ctx.restore()});
  ctx.strokeStyle=AO;ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(6,60);ctx.lineTo(-4,92);ctx.lineTo(8,94);ctx.stroke();
  const tk=clamp(st.talk||0);ctx.save();ctx.translate(0,150);if(st.expr==='scared'||tk>.1){const h=8+Math.max(tk,st.expr==='scared'?.8:0)*34;fillStroke(P(`M-26 0 Q0 -8 26 0 Q16 ${h*1.4} 0 ${h*1.4} Q-16 ${h*1.4} -26 0 Z`),'#9a2a3a',5);ell(0,h,10,h*.3,'#ff7a90')}
   else{ctx.strokeStyle=AO;ctx.lineWidth=5;ctx.beginPath();if(st.expr==='smug'){ctx.moveTo(-22,2);ctx.quadraticCurveTo(10,10,26,-10)}else if(st.expr==='sleepy'){ctx.moveTo(-16,0);ctx.lineTo(16,0)}else{ctx.moveTo(-20,-2);ctx.quadraticCurveTo(0,10,20,-2)}ctx.stroke()}ctx.restore();
  // чёлка-перья
  const locks=sp.fem?[[-200,-250,-150,40],[-140,-290,-90,-30],[-70,-300,-40,-60],[0,-305,10,-80],[70,-300,60,-50],[140,-285,120,-10],[200,-250,170,60]]:[[-200,-240,-160,-40],[-140,-300,-110,-60],[-70,-320,-60,-90],[0,-330,10,-100],[70,-320,80,-80],[140,-300,150,-40],[200,-240,190,-10]];
  fillStroke(P(sp.fem?'M-220 -60 C-240 -300 -110 -360 0 -360 C110 -360 240 -300 220 -60 C200 -200 120 -260 0 -270 C-120 -260 -200 -200 -220 -60 Z':'M-215 -40 C-240 -300 -110 -370 0 -370 C110 -370 240 -300 215 -40 C200 -180 120 -250 0 -260 C-120 -250 -200 -180 -215 -40 Z'),sp.hair,7);
  locks.forEach(([bx,by,tx,ty],i)=>{const sw=Math.sin(t*2+i)*4;fillStroke(P(`M${bx-48} ${by+20} Q${(bx+tx)/2-30} ${(by+ty)/2} ${tx+sw} ${ty} Q${(bx+tx)/2+20} ${(by+ty)/2-10} ${bx+48} ${by+10} Z`),sp.hair,6)});
  if(!sp.fem)[[-80,-380,-140,-460],[10,-385,30,-480],[100,-375,170,-450]].forEach(([bx,by,tx,ty])=>fillStroke(P(`M${bx-40} ${by+30} Q${bx} ${by-30} ${tx} ${ty} Q${bx+20} ${by-10} ${bx+40} ${by+30} Z`),sp.hair,6));
  ctx.strokeStyle=sp.hairL;ctx.lineWidth=10;ctx.lineCap='round';ctx.beginPath();ctx.arc(-30,-230,150,Math.PI*1.12,Math.PI*1.42);ctx.stroke();ctx.lineWidth=5;ctx.beginPath();ctx.arc(-20,-230,120,Math.PI*1.15,Math.PI*1.3);ctx.stroke();
  if(sp.fem){ctx.save();ctx.translate(150,-230);ctx.rotate(.3);fillStroke(P('M-36 -10 L0 -26 L36 -10 L0 6 Z'),'#ff5a8a',4);ell(0,-8,10,10,'#fff',3);ctx.restore()}
  // значки эмоций
  if(st.sweat){ctx.save();ctx.translate(200,-170);fillStroke(P('M0 0 C20 22 26 44 12 58 C-4 62 -14 44 0 0 Z'),'#a8dcff',5);ctx.restore()}
  if(st.vein){ctx.save();ctx.translate(-170,-230);ctx.strokeStyle='#e0141e';ctx.lineWidth=9;for(let i=0;i<4;i++){ctx.rotate(Math.PI/2);ctx.beginPath();ctx.moveTo(8,8);ctx.quadraticCurveTo(28,8,28,30);ctx.stroke()}ctx.restore()}
  ctx.restore()}
function sparkles(t,col='#fff'){const r=rng(3);for(let i=0;i<14;i++){const x=r()*W,y=r()*H*.8,k=Math.abs(Math.sin(t*3+i));ctx.save();ctx.translate(x,y);ctx.scale(k,k);ctx.fillStyle=col;ctx.beginPath();for(let j=0;j<8;j++){const rr=j%2?6:26,a=j*Math.PI/4;ctx.lineTo(Math.cos(a)*rr,Math.sin(a)*rr)}ctx.fill();ctx.restore()}}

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

window.DRAW=DRAW_F;window.STYLE_ID='F';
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
