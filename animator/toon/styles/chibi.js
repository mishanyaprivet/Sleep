// ===== E: ЧИБИ — огромная голова, маленькое тело, глаза-бусины с бликами, сквош-стретч =====
const CB={K:{skin:'#ffdcc0',skinD:'#f5b896',hair:'#6a4030',hairL:'#a8704a',iris:'#3a9a5a',top:'#8a7aff',topD:'#6a5ae0',fem:0},
          D:{skin:'#ffe2cc',skinD:'#f8bda0',hair:'#ff7a3a',hairL:'#ffb070',iris:'#3a86e8',top:'#ff8ac0',topD:'#e868a0',fem:1}};
function cbEye(x,y,s,sp,st,t,side){const op=st.expr==='sleepy'?0:st.expr==='smug'?.45:1;const bl=st.blink?1-clamp(st.blink):1;const big=st.expr==='scared'?1.25:1;
  ctx.save();ctx.translate(x,y);ctx.scale(big,big);
  if(op*bl<.15||st.expr==='happy'){ctx.strokeStyle='#3a1a14';ctx.lineWidth=10;ctx.lineCap='round';ctx.beginPath();if(st.expr==='happy'){ctx.arc(0,10,34,Math.PI*1.15,Math.PI*1.85)}else{ctx.arc(0,-6,34,Math.PI*.15,Math.PI*.85)}ctx.stroke();ctx.restore();return}
  const h=62*op*bl;ctx.beginPath();ctx.ellipse(0,0,46,h,0,0,7);const g=ctx.createLinearGradient(0,-h,0,h);g.addColorStop(0,shc(sp.iris,-.55));g.addColorStop(.55,sp.iris);g.addColorStop(1,shc(sp.iris,.55));ctx.fillStyle=g;ctx.fill();ctx.strokeStyle='#2a1410';ctx.lineWidth=6;ctx.stroke();
  ctx.save();ctx.clip();ell((st.look||0)*10,6,24,30,'#1a0a14');ell(-14+(st.look||0)*8,-22,15,19,'#fff');ell(14,18,8,8,'rgba(255,255,255,.9)');ell(-4,34,22,8,'rgba(255,255,255,.35)');ctx.restore();
  ctx.strokeStyle='#2a1410';ctx.lineWidth=11;ctx.lineCap='round';ctx.beginPath();ctx.ellipse(0,0,48,h+2,0,Math.PI*1.12,Math.PI*1.88);ctx.stroke();if(sp.fem){[[side*40,-h*.6],[side*50,-h*.25]].forEach(([a,b])=>{ctx.beginPath();ctx.moveTo(a,b);ctx.lineTo(a+side*18,b-12);ctx.stroke()})}ctx.restore()}
function DRAW_E(who,x,y,s,st){const sp=CB[who],t=st.t||0;const sq=1+Math.sin(t*5.5)*.025;const pop=st.pop==null?1:st.pop;ctx.save();ctx.translate(x,y);ctx.scale(s*pop/sq,s*pop*sq);
  // тельце
  const bob=Math.abs(Math.sin(t*5.5))*6;ctx.translate(0,-bob);
  fillStroke(P('M-150 470 C-170 330 -120 250 0 250 C120 250 170 330 150 470 Z'),sp.top,9);fillStroke(P('M-60 250 Q0 300 60 250 L40 300 Q0 320 -40 300 Z'),sp.topD,6);
  const hand=(hx,hy)=>ell(hx,hy,34,32,sp.skin,8);const ps=st.pose||'idle';
  if(ps==='face'){hand(-120,40);hand(120,40)}else if(ps==='point'){hand(-140,380);ctx.save();ctx.translate(190,180);ctx.rotate(-.6);fillStroke(P('M-20 -12 H60 Q74 0 60 12 H-20 Z'),sp.skin,7);ctx.restore();hand(170,200)}else{hand(-150,400);hand(150,400)}
  // голова
  if(sp.fem){fillStroke(P('M-250 -80 C-280 120 -260 300 -220 360 L220 360 C260 300 280 120 250 -80 Z'),sp.hair,9)}
  fillStroke(P('M-240 -40 C-240 -260 -120 -330 0 -330 C120 -330 240 -260 240 -40 C240 120 150 230 0 236 C-150 230 -240 120 -240 -40 Z'),sp.skin,10);
  ctx.save();ctx.clip(P('M-240 -40 C-240 -260 -120 -330 0 -330 C120 -330 240 -260 240 -40 C240 120 150 230 0 236 C-150 230 -240 120 -240 -40 Z'));ctx.fillStyle=sp.skinD;ctx.globalAlpha=.6;ctx.beginPath();ctx.ellipse(160,60,120,220,0,0,7);ctx.fill();ctx.globalAlpha=1;ctx.restore();
  ell(-130,110,46,26,'rgba(255,120,140,.5)');ell(130,110,46,26,'rgba(255,120,140,.5)');[-1,1].forEach(q=>{for(let i=0;i<3;i++){ctx.strokeStyle='rgba(230,90,110,.6)';ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(q*130-24+i*16,96);ctx.lineTo(q*130-32+i*16,120);ctx.stroke()}});
  cbEye(-95,30,1,sp,st,t,-1);cbEye(95,30,1,sp,st,t,1);
  const tk=clamp(st.talk||0);ctx.save();ctx.translate(0,140);if(st.expr==='scared'){ctx.strokeStyle='#3a1a14';ctx.lineWidth=7;ctx.beginPath();for(let i=0;i<=6;i++)ctx.lineTo(-36+i*12,(i%2?-8:8));ctx.stroke()}
   else if(tk>.1||st.expr==='happy'){const h=10+tk*30;fillStroke(P(`M-24 0 Q0 ${h*2} 24 0 Z`),'#a8304a',6);ell(0,h*.9,12,h*.35,'#ff7a90')}else if(st.expr==='smug'){ctx.strokeStyle='#3a1a14';ctx.lineWidth=7;ctx.beginPath();ctx.moveTo(-20,4);ctx.quadraticCurveTo(10,14,28,-8);ctx.stroke()}
   else{ctx.strokeStyle='#3a1a14';ctx.lineWidth=7;ctx.beginPath();ctx.arc(0,-6,14,.3,Math.PI-.3);ctx.stroke()}ctx.restore();
  // чёлка/волосы
  if(sp.fem){fillStroke(P('M-250 -60 C-260 -300 -100 -360 0 -350 C100 -360 260 -300 250 -60 C200 -180 120 -220 40 -230 C20 -170 -60 -150 -140 -150 C-190 -140 -230 -110 -250 -60 Z'),sp.hair,10);ell(150,-230,44,26,'#ffd24a',6);ell(150,-230,14,14,'#fff3a0')}
  else{fillStroke(P('M-246 -40 C-260 -300 -110 -370 0 -360 C120 -370 260 -300 246 -40 C230 -130 190 -180 150 -190 L120 -140 L90 -210 L40 -150 L0 -230 L-40 -150 L-90 -210 L-120 -140 L-150 -190 C-190 -180 -230 -130 -246 -40 Z'),sp.hair,10);[[-60,-380],[20,-400],[90,-375]].forEach(([a,b])=>fillStroke(P(`M${a-30} ${b+50} L${a} ${b} L${a+30} ${b+50} Z`),sp.hair,8))}
  ctx.strokeStyle=sp.hairL;ctx.globalAlpha=.7;ctx.lineWidth=12;ctx.beginPath();ctx.arc(-40,-220,130,Math.PI*1.1,Math.PI*1.45);ctx.stroke();ctx.globalAlpha=1;
  if(st.sweat){ctx.save();ctx.translate(230,-120+((t*70)%50));fillStroke(P('M0 0 C16 18 20 36 10 48 C-2 52 -10 36 0 0 Z'),'#9ad8ff',5);ctx.restore()}
  ctx.restore()}
