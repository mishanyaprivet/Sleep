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
