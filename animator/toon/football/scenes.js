// ===== «Короче говоря, я решил сыграть в футбол» — полный ролик =====
const GOAL=SP.GOAL,KOLYA=SP.KOLYA,SERGA=SP.SERGA,TEMA=SP.TEMA;
const blink=(t,seed=0)=>{const p=(t+seed)%3.1;return p<.12?Math.sin(p/.12*Math.PI):0};
const talkW=(t,from,to)=>t>=from&&t<to-.1?.45+.55*Math.abs(Math.sin(t*17)):0;
function fifaScreen(x,y,w,h,t){ctx.save();ctx.beginPath();ctx.rect(x,y,w,h);ctx.clip();ctx.translate(x,y);ctx.fillStyle='#3faa4a';ctx.fillRect(0,0,w,h);ctx.fillStyle='#4fbf5a';for(let i=0;i<8;i+=2)ctx.fillRect(i*w/8,0,w/8,h);
  ctx.strokeStyle='#fff';ctx.lineWidth=5;ctx.strokeRect(10,10,w-20,h-20);line([w/2,10,w/2,h-10],'#fff',5);ctx.beginPath();ctx.arc(w/2,h/2,h*.18,0,7);ctx.stroke();ctx.strokeRect(10,h*.3,w*.12,h*.4);ctx.strokeRect(w-10-w*.12,h*.3,w*.12,h*.4);
  for(let i=0;i<5;i++){ell(w*(.25+.1*i)+Math.sin(t*2+i)*20,h*(.25+.12*i),10,10,'#e8262c',3);ell(w*(.75-.1*i)+Math.cos(t*2+i)*20,h*(.3+.1*i),10,10,'#2f5fd8',3)}ell(w/2+Math.sin(t*3)*60,h/2+Math.cos(t*2)*30,7,7,'#fff',3);
  ctx.fillStyle='rgba(0,0,0,.6)';ctx.fillRect(0,0,w,h*.1);ctx.fillStyle='#fff';ctx.font=`900 ${h*.07|0}px ${FONT}`;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('КАРЬЕРА  2 : 1  78\'',w/2,h*.05);ctx.restore()}
function phoneUI(cx,cy,s,t,draw){ctx.save();ctx.translate(cx,cy);ctx.scale(s,s);fillStroke(P('M-260 -470 Q-260 -520 -210 -520 H210 Q260 -520 260 -470 V470 Q260 520 210 520 H-210 Q-260 520 -260 470 Z'),'#1b1b1b',12);
  ctx.fillStyle='#f4f1ff';ctx.beginPath();ctx.roundRect(-235,-470,470,940,30);ctx.fill();fillStroke(P('M-60 -505 H60 V-485 H-60 Z'),'#333',0);draw();ctx.restore()}
function callScreen(t,name,col){ctx.fillStyle=col;ctx.beginPath();ctx.roundRect(-235,-470,470,940,30);ctx.fill();ell(0,-200,110,110,'#fff',8);heartP(0,-195,1.6,'#ff4f8b');ctx.fillStyle='#fff';ctx.font=`900 70px ${FONT}`;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(name,0,-30);
  ctx.font=`700 40px ${FONT}`;ctx.fillText('00:'+String(Math.floor(t*1.5)%60).padStart(2,'0'),0,40);for(let i=0;i<9;i++){const h=20+Math.abs(Math.sin(t*9+i))*70;fillStroke(P(`M${-160+i*40} ${200-h/2} h20 v${h} h-20 Z`),'#fff',0)}ell(0,370,60,60,'#e0141e',6)}
function wardrobe(x,y,t,k){fillStroke(P(`M${x} ${y} V${y-900} H${x+520} V${y} Z`),'#c98a4a',10);fillStroke(P(`M${x+20} ${y-20} V${y-880} H${x+500} V${y-20} Z`),'#3a2418',8);
  const r=rng(8);for(let i=0;i<8;i++){const ph=(t*1.2+i/8)%1;const cx=x+260+(r()-.5)*700*ph,cy=y-500-Math.sin(ph*Math.PI)*600+ph*500;ctx.save();ctx.translate(cx,cy);ctx.rotate(t*4+i);fillStroke(P('M-60 -40 H60 L80 -10 L50 0 V60 H-50 V0 L-80 -10 Z'),['#ff4d6d','#5ce1e6','#ffde3a','#7c5cff'][i%4],6);ctx.restore()}}
function starsRing(x,y,t,r=140){for(let i=0;i<5;i++){const a=t*4+i*Math.PI*2/5;ctx.save();ctx.translate(x+Math.cos(a)*r,y+Math.sin(a)*r*.35);ctx.rotate(a);ctx.beginPath();for(let k=0;k<10;k++){const rr=k%2?14:34,aa=k*Math.PI/5;ctx.lineTo(Math.cos(aa)*rr,Math.sin(aa)*rr)}ctx.closePath();ctx.fillStyle='#ffde3a';ctx.fill();ctx.strokeStyle=O;ctx.lineWidth=6;ctx.stroke();ctx.restore()}}
function confetti(t){const r=rng(13);const cs=['#ff4d6d','#5ce1e6','#ffde3a','#4fd26a','#7c5cff'];for(let i=0;i<60;i++){const x=r()*W,sp=250+r()*300;const y=-50+((t*sp+r()*2000)%2000);ctx.save();ctx.translate(x+Math.sin(t*3+i)*30,y);ctx.rotate(t*5+i);ctx.fillStyle=cs[i%5];ctx.fillRect(-12,-6,24,12);ctx.restore()}}
function flyBall(x0,y0,s0,x1,y1,s1,k,t){if(k<0||k>1)return;ball(lerp(x0,x1,k),lerp(y0,y1,k)-Math.sin(k*Math.PI)*120,lerp(s0,s1,k),t,8)}
function scoreTag(x,y,a,b,k){sticker(x,y,`${a} : ${b}`,'#1b1b1b','#fff',k,-.03,70)}
window.init=()=>{
 const S=i=>T.scenes[i].start,L=(i,re,n=0)=>{const ws=T.words.filter(w=>w.l===i&&re.test(w.w));return ws[n]?ws[n].s:S(i)};const lineEnd=i=>T.scenes[i].end;const E=i=>S(i)-.05;
 window.TOTAL=T.dur+1.2;const tNa=L(1,/^на$/i);
 SHOTS=[
  // ---------- ХУК ----------
  {s:0,e:E(1),zoom:[1.0,1.1],fx:540,fy:1100,draw:(t,u)=>{yard(t,{goal:[540,1150,.9]});const bx=540+Math.sin(u*3)*40,by=1640-Math.abs(Math.sin(u*7))*260;ell(bx,1770,60,16,'rgba(0,0,0,.2)');ball(bx,by,.75,t);
    toon(290,1000,.48,KOLYA,{t,legs:1,expr:'happy',pose:'wave',gk:clamp(u/.2),look:.4,blink:blink(t)});toon(790,990,.5,SERGA,{t,legs:1,expr:'smirk',pose:'wave',look:-.4,blink:blink(t,1)});
    nameTag(290,610,'КОЛЯ',KOLYA.col,pop(t,.25));nameTag(790,590,'СЕРЁГА',SERGA.col,pop(t,.45))}},
  {s:E(1),e:tNa-.05,zoom:[1.0,1.12],draw:(t,u)=>{rays('#ffe066','#ff9a1f',540,800,t);speedLines(540,800,t,'rgba(255,255,255,.5)');toon(540,1220,1.15,GOAL,{t,expr:'smirk',pose:'fist',gk:clamp(u/.25),blink:blink(t)});sticker(540,420,'ЛЕГЕНДА ДВОРА','#e8262c','#ffde3a',pop(t,L(1,/^легендой/i)),-.05,80)}},
  {s:tNa-.05,e:E(2),zoom:[1.04,1.1],draw:(t,u)=>{rays('#b8c0d8','#5a6688',540,800,t);toon(540,1220,1.15,GOAL,{t,expr:'sad',bandage:1,sweat:1,look:.2,lookY:.5,blink:blink(t,1)});stamp(540,520,'5 МИНУТ','#e0141e',clamp((t-L(1,/^пять/i))/.18),-.12,110)}},
  // ---------- ДОМА ----------
  {s:E(2),e:E(3),zoom:[1.02,1.14],fx:560,fy:700,draw:(t,u)=>{rays('#7ddc6a','#1f7a3a',540,700,t);ctx.save();ctx.translate(540,720);ctx.rotate(-.03);fillStroke(P('M-500 -330 H500 V330 H-500 Z'),'#2b2b35',14);fifaScreen(-470,-300,940,600,t);ctx.restore();
    backHead(300,1560,1.05,TEMA,t);sticker(560,400,'КАРЬЕРА В ФИФА','#4fbf5a','#fff',pop(t,L(2,/^ФИФА/i)),-.04,70);chatBubble(600,900,'Серёга:','го во двор!',pop(t,L(2,/^пишут/i)),'#ff5a46')}},
  {s:E(3),e:L(3,/^А$/)-.05,zoom:[1.0,1.08],draw:(t,u)=>{rays('#5ce1e6','#1a3fa8',540,800,t);toon(540,1200,1.15,TEMA,{t,expr:'neutral',pose:'shrug',gk:clamp(u/.2),talk:talkW(t,S(3),L(3,/^А$/)),blink:blink(t)});
    sticker(300,420,'ДОТА?',TEMA.col,'#ffde3a',pop(t,L(3,/^Доту/i)),-.08,70);sticker(780,560,'ТАНКИ?','#4a5878','#fff',pop(t,L(3,/^танки/i)),.07,70)}},
  {s:L(3,/^А$/)-.05,e:E(4),zoom:[1.0,1.12],draw:(t,u)=>{rays('#7ddc6a','#1f7a3a',540,800,t);phoneUI(540,900,1.1,t,()=>{chatBubble(0,-300,'Серёга:','в настоящий',pop(t,L(3,/^настоящий/i)),'#ff5a46');chatBubble(0,-120,'Серёга:','ФУТБОЛ ⚽',pop(t,L(3,/^футбол/i)),'#ff5a46')})}},
  {s:E(4),e:E(5),zoom:[1.02,1.14],draw:(t,u)=>{rays('#ffde3a','#ff6a00',540,800,t);toon(540,1200,1.15,TEMA,{t,expr:'shock',look:0,blink:0,pose:'face',gk:clamp(u/.3)});sticker(540,420,'ТАК МОЖНО?!','#1b1b1b','#ffde3a',pop(t,L(4,/^можно/i)),-.04,80)}},
  {s:E(5),e:L(5,/^Пришлось/i)-.05,zoom:[1.0,1.06],fx:540,fy:1000,draw:(t,u)=>{room(t,{wall:'#b9a6ff'});wardrobe(280,1400,t);toon(540,1040,.62,TEMA,{t,legs:1,expr:'worried',sweat:1,pose:'shrug',look:-.3,blink:blink(t)});sticker(800,560,'+30 МИН','#1b1b1b','#ffde3a',pop(t,L(5,/^форму/i)),.06,64)}},
  {s:L(5,/^Пришлось/i)-.05,e:E(6),zoom:[1.0,1.08],draw:(t,u)=>{rays('#ffb3d1','#ff4f8b',540,800,t);toon(540,1200,1.15,TEMA,{t,expr:'worried',pose:'phone',gk:clamp(u/.25),item:ITEM.phone,blink:blink(t)});sticker(540,420,'ЗВОНЮ МАМЕ','#ff4f8b','#fff',pop(t,L(5,/^маме/i)),-.04,80)}},
  {s:E(6),e:E(7),zoom:[1.0,1.08],draw:(t,u)=>{rays('#ffc6e0','#b35ad8',540,800,t);phoneUI(540,880,1.1,t,()=>callScreen(t,'МАМА','#7c5cff'));sticker(540,1530,'НИЧЕГО НЕ СЛОМАЙ!','#e0141e','#fff',pop(t,L(6,/^сломай/i)),-.04,64)}},
  {s:E(7),e:E(8),zoom:[1.0,1.1],draw:(t,u)=>{rays('#9aa8c8','#4a5878',540,800,t);toon(540,1200,1.15,TEMA,{t,expr:'annoyed',pose:'phone',item:ITEM.phone,talk:talkW(t,S(7),lineEnd(7)),blink:blink(t)});sticker(540,420,'МНЕ 22!','#1b1b1b','#fff',pop(t,L(7,/^два/i)),.05,90)}},
  // ---------- ДВОР ----------
  {s:E(8),e:E(9),zoom:[1.0,1.08],fx:540,fy:1100,draw:(t,u)=>{yard(t);const tl=L(8,/^последним/i);toon(250,1000,.46,KOLYA,{t,legs:1,expr:'smirk',pose:'cross',look:.5,blink:blink(t)});toon(830,1000,.46,SERGA,{t,legs:1,expr:'neutral',pose:'cross',look:-.5,blink:blink(t,1)});
    toon(540,lerp(1100,1040,eo(u/.4)),.5,GOAL,{t,legs:1,expr:t>=tl?'sad':'worried',look:t>=tl?.0:.6,blink:blink(t,2)});nameTag(250,600,'КАПИТАН',KOLYA.col,pop(t,L(8,/^капитанов/i)));nameTag(830,600,'КАПИТАН',SERGA.col,pop(t,L(8,/^капитанов/i)+.1));
    stamp(540,560,'ПОСЛЕДНИЙ','#e0141e',clamp((t-tl)/.18),-.1,80)}},
  {s:E(9),e:E(10),zoom:[1.0,1.12],fx:540,fy:900,draw:(t,u)=>{yard(t,{goal:[540,1390,1.25]});toon(540,1220,1.0,GOAL,{t,expr:t>L(9,/^Судьба/i)?'smirk':'neutral',pose:'fist',gk:clamp((t-L(9,/^Судьба/i))/.25),blink:blink(t)});
    sticker(540,420,'НА КОНУ: СОТКА','#4fd26a','#fff',pop(t,L(9,/^сотку/i)),-.04,70)}},
  {s:E(10),e:E(11),draw:(t,u)=>{const t1=L(10,/^Отбил/i,0),t2=L(10,/^Отбил/i,1),t3=L(10,/^Отбил/i,2),tf=L(10,/^лицом/i);rays('#5ce1e6','#1a3fa8',540,800,t);const hit=t>=tf;
    toon(540,1220,1.15,GOAL,{t,expr:hit?'shock':'focus',red:hit?1:0,pose:t<t2?'idle':t<t3?'catch':'catch',gk:1,blink:0,bandage:hit?1:0});
    flyBall(-100,600,.4,330,1500,1,(t-t1+.25)/.25,t);flyBall(330,1500,1,-200,1200,.6,(t-t1)/.3,t);flyBall(1200,600,.4,700,1050,1,(t-t2+.25)/.25,t);flyBall(700,1050,1,1300,700,.5,(t-t2)/.3,t);
    flyBall(540,300,.3,540,870,1.4,(t-tf+.3)/.3,t);if(hit){starsRing(540,560,t);flyBall(540,870,1.4,900,-100,.5,(t-tf)/.4,t)}
    [['НОГОЙ!',t1,300,450],['РУКОЙ!',t2,780,450],['ЛИЦОМ...',tf,540,330]].forEach(([s,ti,x,y])=>sticker(x,y,s,'#ffde3a','#1b1b1b',pop(t,ti+.1),-.05,64))}},
  {s:E(11),e:E(12),zoom:[1.0,1.06],fx:540,fy:1100,draw:(t,u)=>{yard(t,{goal:[540,1250,.95]});const tg=L(11,/^забили/i);toon(lerp(540,300,eo(u/.8)),1160,.55,GOAL,{t,legs:1,walk:u<.8?u*12:null,expr:t>=tg?'shock':'happy',look:t>=tg?1:-.5,blink:0});
    flyBall(1100,1500,.6,540,1050,.5,(t-tg+.5)/.5,t);if(t>=tg){ball(540,1060,.5,0);stamp(540,560,'ГОЛ','#e0141e',clamp((t-tg)/.18),-.1,140)}}},
  {s:E(12),e:E(13),zoom:[1.0,1.15],draw:(t,u)=>{rays('#ff5a46','#a50d12',540,800,t);toon(540,1200,1.15,GOAL,{t,expr:'angry',vein:1,pose:'point',gk:clamp(u/.25),talk:t>L(12,/^начал$/i)?.5+.5*Math.abs(Math.sin(t*19)):0,blink:0});sticker(540,420,'КРИВОНОГИЕ!','#1b1b1b','#ff5a46',pop(t,L(12,/^кривоногие/i)),-.04,90)}},
  {s:E(13),e:E(14),zoom:[1.0,1.15],draw:(t,u)=>{rays('#ff5a46','#a50d12',540,800,t);toon(540,1200,1.15,SERGA,{t,expr:'angry',vein:1,pose:'hips',talk:talkW(t,S(13),lineEnd(13)),blink:0});nameTag(540,300,'СЕРЁГА',SERGA.col,1);sticker(540,450,'½ ДЕНЕГ — ТВОИ','#e0141e','#fff',pop(t,L(13,/^половину/i)),.04,70)}},
  {s:E(14),e:L(14,/^Пока/i)-.05,zoom:[1.0,1.12],draw:(t,u)=>{rays('#5ce1e6','#1a3fa8',540,800,t);toon(540,1200,1.15,KOLYA,{t,expr:'smirk',pose:'catch',item:ITEM.ball,look:.3,blink:blink(t)});stamp(540,440,'РУКА!','#e0141e',clamp((t-L(14,/^рукой/i))/.18),-.1,110)}},
  {s:L(14,/^Пока/i)-.05,e:E(15),zoom:[1.0,1.08],fx:540,fy:1100,draw:(t,u)=>{yard(t,{goal:[540,1250,.95]});const tg=L(14,/^забили/i);toon(300,1160,.55,GOAL,{t,legs:1,expr:t>=tg?'shock':'angry',pose:'point',look:-1,blink:0,talk:t<tg?.5+.5*Math.abs(Math.sin(t*19)):0});
    flyBall(1100,1500,.6,620,1050,.5,(t-tg+.45)/.45,t);if(t>=tg){ball(620,1060,.5,0);scoreTag(540,560,0,2,pop(t,tg))}}},
  {s:E(15),e:E(16),zoom:[1.0,1.1],draw:(t,u)=>{rays('#5ce1e6','#1a3fa8',540,800,t);toon(540,1200,1.15,KOLYA,{t,expr:'annoyed',pose:'shrug',gk:clamp(u/.2),talk:talkW(t,S(15),lineEnd(15)),blink:blink(t,1)});nameTag(540,300,'КОЛЯ',KOLYA.col,1);sticker(540,450,'Я ЗА ВАС!','#2f5fd8','#fff',pop(t,L(15,/^вас/i)),-.04,80)}},
  {s:E(16),e:L(16,/^Но$/i)-.05,zoom:[1.0,1.1],fx:540,fy:900,draw:(t,u)=>{yard(t,{goal:[540,1390,1.25]});toon(540,1220,1.0,GOAL,{t,expr:'focus',pose:'hips',blink:blink(t)});ball(540,1750,.8,0);
    sticker(540,420,'ПЕНАЛЬТИ','#e0141e','#fff',pop(t,S(16)+.05),-.04,80);if(t>L(16,/^угол/i)){ctx.save();ctx.globalAlpha=.85;ctx.translate(860,700);ctx.rotate(-1.1);toon(0,0,.35,GOAL,{t,expr:'smirk',pose:'cheer'});ctx.restore();sticker(820,560,'КАК ПРОФИ','#ffde3a','#1b1b1b',pop(t,L(16,/^угол/i)),.06,50)}}},
  {s:L(16,/^Но$/i)-.05,e:E(17),zoom:[1.0,1.15],draw:(t,u)=>{const ta=L(16,/^асфальте/i),tp=L(16,/^перехотел/i);if(t<tp){ctx.fillStyle='#a7a7b2';ctx.fillRect(0,0,W,H);const r=rng(4);for(let i=0;i<200;i++)ell(r()*W,r()*H,6+r()*20,4+r()*10,'rgba(0,0,0,.12)');line([200,300,420,700,380,1100,620,1500,580,1900],O,10);sticker(540,800,'АСФАЛЬТ','#1b1b1b','#fff',pop(t,ta),-.05,110)}
    else{rays('#9aa8c8','#4a5878',540,800,t);toon(540,1200,1.15,GOAL,{t,expr:'worried',sweat:1,pose:'cross',blink:blink(t)});sticker(540,420,'ПЕРЕХОТЕЛ','#4a5878','#fff',pop(t,tp+.1),.04,80)}}},
  {s:E(17),e:E(18),zoom:[1.0,1.08],fx:540,fy:1000,draw:(t,u)=>{const tm=L(17,/^промазал/i);yard(t,{goal:[540,1250,.95]});toon(540,1170,.55,GOAL,{t,legs:1,expr:t>=tm+.4?'happy':'worried',pose:t>=tm+.4?'cheer':'catch',gk:1,blink:0});
    flyBall(540,1850,1.2,1100,250,.3,(t-tm+.1)/.7,t);if(t>=tm+.2)sticker(540,560,'МИМО!','#4fd26a','#fff',pop(t,tm+.2),-.04,100);if(t>=L(17,/^спасена/i))sticker(540,420,'РЕПУТАЦИЯ СПАСЕНА','#1b1b1b','#ffde3a',pop(t,L(17,/^спасена/i)),.03,56)}},
  {s:E(18),e:E(19),zoom:[1.0,1.1],fx:540,fy:1100,draw:(t,u)=>{yard(t);const tw=L(18,/^Стенку/i);toon(250,1040,.46,KOLYA,{t,legs:1,expr:'scared',pose:'face',gk:clamp((t-tw)/.2),look:.5,blink:0});toon(830,1040,.46,SERGA,{t,legs:1,expr:'worried',pose:'face',gk:clamp((t-tw-.15)/.2),look:-.5,blink:0});ball(540,1720,.8,0);
    sticker(540,420,'ШТРАФНОЙ','#e0141e','#fff',pop(t,L(18,/^Штрафной/i)),-.04,80);sticker(540,580,'СТЕНКА: 0 ЧЕЛ.','#1b1b1b','#ffde3a',pop(t,L(18,/^хочет/i)),.04,60)}},
  {s:E(19),e:L(19,/^Я$/)-.05,zoom:[1.0,1.2],draw:(t,u)=>{rays('#ffe066','#ff6a00',540,800,t);speedLines(540,900,t);const k=clamp(u/1.3);ball(540,lerp(1500,800,k),lerp(.8,2.2,eo(k)),t,10);sticker(540,420,'МЯЧ ЛЕТИТ!','#1b1b1b','#fff',pop(t,L(19,/^летит/i)),-.04,80)}},
  {s:L(19,/^Я$/)-.05,e:E(20),draw:(t,u)=>{const tc=L(19,/^ловлю/i);rays('#5ce1e6','#1a3fa8',540,800,t);speedLines(540,900,t);const k=clamp((t-S(19)-1.3)/(tc-S(19)-1.3));
    ctx.save();ctx.translate(lerp(150,620,eo(k)),lerp(1350,900,eo(k)));ctx.rotate(-1.15);toon(0,0,.75,GOAL,{t,expr:t>=tc?'smirk':'focus',pose:'catch',item:t>=tc?ITEM.ball:null,blink:0});ctx.restore();
    if(t<tc)ball(lerp(1150,780,clamp((t-S(19)-1.3)/(tc-S(19)-1.3))),lerp(700,760,k),1,t,10);if(t>=tc)sticker(540,420,'ПОЙМАЛ!!!','#4fd26a','#fff',pop(t,tc),-.05,110)}},
  // ---------- ПОБЕДА И ФИНАЛ ----------
  {s:E(20),e:E(21),zoom:[1.0,1.08],fx:540,fy:1000,draw:(t,u)=>{yard(t);confetti(t);toon(250,1040,.46,KOLYA,{t,legs:1,expr:'happy',pose:'cheer',blink:blink(t)});toon(830,1040,.46,SERGA,{t,legs:1,expr:'happy',pose:'cheer',blink:blink(t,1)});
    toon(540,1000+Math.sin(t*9)*20,.5,GOAL,{t,legs:1,expr:'happy',pose:'fist',item:ITEM.ball,blink:0});sticker(540,420,'ПОБЕДА!','#4fd26a','#fff',pop(t,L(20,/^победили/i)),-.04,100);sticker(540,580,'+100','#ffde3a','#1b1b1b',pop(t,L(20,/^наша/i)),.05,80)}},
  {s:E(21),e:E(22),zoom:[1.0,1.06],fx:540,fy:1100,draw:(t,u)=>{yard(t);confetti(t*.6);toon(lerp(-150,800,clamp(u/1.6)),1040,.5,GOAL,{t,legs:1,walk:u*16,expr:'happy',pose:'arms',look:1,blink:0});sticker(540,420,'КАК БУФФОН','#1b1b1b','#ffde3a',pop(t,L(21,/^Буффон/i)),-.04,80)}},
  {s:E(22),e:E(23),zoom:[1.0,1.1],fx:540,fy:1300,draw:(t,u)=>{yard(t);const tb=L(22,/^Сломал/i);const k=eo(clamp(u/.35));ctx.save();ctx.translate(lerp(560,560,k),lerp(1040,1520,k));ctx.rotate(lerp(0,1.45,k));toon(0,0,.5,GOAL,{t,legs:1,expr:'shock',bandage:t>=tb?1:0,pose:'shrug',blink:0});ctx.restore();
    if(u>.35)starsRing(380,1480,t,110);stamp(540,520,'ХРУСТЬ','#e0141e',clamp((t-tb)/.15),-.1,120)}},
  {s:E(23),e:E(24),zoom:[1.0,1.08],draw:(t,u)=>{rays('#ffc6e0','#b35ad8',540,800,t);phoneUI(540,880,1.1,t,()=>{ctx.fillStyle='#7c5cff';ctx.fillRect(-235,-470,470,120);ctx.fillStyle='#fff';ctx.font=`900 56px ${FONT}`;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('МАМА',0,-410);
    chatBubble(0,-200,'Мама:','я же говорила',pop(t,S(23)+.15),'#ff4f8b');chatBubble(0,0,'Мама:','🙂',pop(t,S(23)+.6),'#ff4f8b')})}},
  {s:E(24),e:E(25),zoom:[1.0,1.1],draw:(t,u)=>{const tf=L(24,/^футбол/i);rays('#9aa8c8','#4a5878',540,800,t);toon(540,1330,1.15,GOAL,{t,expr:'smirk',bandage:1,pose:'shrug',gk:clamp(u/.3),talk:talkW(t,S(24),lineEnd(24)),blink:blink(t)});
    sticker(540,320,'КОРОЧЕ ГОВОРЯ','#e0141e','#fff',pop(t,S(24)+.05),-.04,80);bigText(540,480,'ФУТБОЛ.','#ffde3a',pop(t,tf,.35),-.06,140)}},
  {s:E(25),e:99,zoom:[1.0,1.06],draw:(t,u)=>{const tc=L(25,/^Пиши/i);rays('#ffde3a','#ff6a00',540,800,t);toon(540,1330,1.1,GOAL,{t,expr:'happy',bandage:1,pose:t>=tc?'point':'shrug',gk:clamp(u/.25),talk:talkW(t,S(25),lineEnd(25)),blink:blink(t)});
    sticker(540,330,'ПРО КАКУЮ СИТУАЦИЮ?',TEMA.col,'#fff',pop(t,S(25)+.1),-.04,64);
    if(t>=tc){const k=pop(t,tc);sticker(540,500,'ПИШИ В КОММЕНТАХ','#e0141e','#fff',k,.03,70);const b=Math.sin(t*8)*18;ctx.save();ctx.translate(540,1560+b);ctx.scale(k,k);fillStroke(P('M-45 -160 H45 V0 H110 L0 130 L-110 0 H-45 Z'),'#ffde3a',12);ctx.restore()}}}];
 window.EVENTS={stamp:[L(1,/^пять/i),L(19,/^ловлю/i)]};
};
