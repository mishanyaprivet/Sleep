function fifaScreen(x,y,w,h,t){ctx.save();ctx.beginPath();ctx.rect(x,y,w,h);ctx.clip();ctx.translate(x,y);ctx.fillStyle='#3faa4a';ctx.fillRect(0,0,w,h);ctx.fillStyle='#4fbf5a';for(let i=0;i<8;i+=2)ctx.fillRect(i*w/8,0,w/8,h);
  ctx.strokeStyle='#fff';ctx.lineWidth=5;ctx.strokeRect(10,10,w-20,h-20);line([w/2,10,w/2,h-10],'#fff',5);ctx.beginPath();ctx.arc(w/2,h/2,h*.18,0,7);ctx.stroke();ctx.strokeRect(10,h*.3,w*.12,h*.4);ctx.strokeRect(w-10-w*.12,h*.3,w*.12,h*.4);
  for(let i=0;i<5;i++){ell(w*(.25+.1*i)+Math.sin(t*2+i)*20,h*(.25+.12*i),10,10,'#e8262c',3);ell(w*(.75-.1*i)+Math.cos(t*2+i)*20,h*(.3+.1*i),10,10,'#2f5fd8',3)}ell(w/2+Math.sin(t*3)*60,h/2+Math.cos(t*2)*30,7,7,'#fff',3);
  ctx.fillStyle='rgba(0,0,0,.6)';ctx.fillRect(0,0,w,h*.1);ctx.fillStyle='#fff';ctx.font=`900 ${h*.07|0}px ${FONT}`;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('КАРЬЕРА  2 : 1  78\'',w/2,h*.05);ctx.restore()}
function callScreen(t,name,col){ctx.fillStyle=col;ctx.beginPath();ctx.roundRect(-235,-470,470,940,30);ctx.fill();ell(0,-200,110,110,'#fff',8);heartP(0,-195,1.6,'#ff4f8b');ctx.fillStyle='#fff';ctx.font=`900 70px ${FONT}`;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(name,0,-30);
  ctx.font=`700 40px ${FONT}`;ctx.fillText('00:'+String(Math.floor(t*1.5)%60).padStart(2,'0'),0,40);for(let i=0;i<9;i++){const h=20+Math.abs(Math.sin(t*9+i))*70;fillStroke(P(`M${-160+i*40} ${200-h/2} h20 v${h} h-20 Z`),'#fff',0)}ell(0,370,60,60,'#e0141e',6)}
function wardrobe(x,y,t,k){fillStroke(P(`M${x} ${y} V${y-900} H${x+520} V${y} Z`),'#c98a4a',10);fillStroke(P(`M${x+20} ${y-20} V${y-880} H${x+500} V${y-20} Z`),'#3a2418',8);
  const r=rng(8);for(let i=0;i<8;i++){const ph=(t*1.2+i/8)%1;const cx=x+260+(r()-.5)*700*ph,cy=y-500-Math.sin(ph*Math.PI)*600+ph*500;ctx.save();ctx.translate(cx,cy);ctx.rotate(t*4+i);fillStroke(P('M-60 -40 H60 L80 -10 L50 0 V60 H-50 V0 L-80 -10 Z'),['#ff4d6d','#5ce1e6','#ffde3a','#7c5cff'][i%4],6);ctx.restore()}}
function flyBall(x0,y0,s0,x1,y1,s1,k,t){if(k<0||k>1)return;ball(lerp(x0,x1,k),lerp(y0,y1,k)-Math.sin(k*Math.PI)*120,lerp(s0,s1,k),t,8)}
function scoreTag(x,y,a,b,k){sticker(x,y,`${a} : ${b}`,'#1b1b1b','#fff',k,-.03,70)}
// ===== «Короче говоря, я решил сыграть в футбол» — детальный стиль =====
const TP=PSP.TEMA,KO=PSP.KOLYA,SE=PSP.SERGA,TG=Object.assign({},PSP.TEMA,{top:'jersey',col:'#e8262c',colL:'#ff6a5a',colD:'#7a0a0a',num:'1',glove:'#ffde3a'});
const blink=(t,seed=0)=>{const p=(t+seed)%3.1;return p<.12?Math.sin(p/.12*Math.PI):0};
const RIMT='#7fe8ff',RIMK='#ffe08a',RIMS='#ff9a7a';
function yardBg(t,goal=true){blurScene(()=>yard(t,goal?{goal:[540,1250,.95]}:{}),8)}
const GL=(sc=1)=>[[-300,330,.35,sc,'grip'],[300,330,-.35,sc,'grip']];
window.init=()=>{
 const S=i=>T.scenes[i].start,L=(i,re,n=0)=>{const ws=T.words.filter(w=>w.l===i&&re.test(w.w));return ws[n]?ws[n].s:S(i)};const lE=i=>T.scenes[i].end;const E=i=>S(i)-.05;
 window.TOTAL=T.dur+1.2;const tNa=L(1,/^на$/i);
 const top=()=>header('ПАЦАНЫ ПОЗВАЛИ МЕНЯ','НА ФУТБОЛ','#7dff8a');
 SHOTS=[
  // ---------- ХУК ----------
  {s:0,e:E(1),zoom:[1.0,1.08],draw:(t,u)=>{yardBg(t);litChar(()=>{proChar(320,880,.8,KO,{t,expr:'happy',look:.4,blink:blink(t),rim:RIMK,hands:[[300,300,-.3,1,'open']]});proChar(770,860,.8,SE,{t,expr:'smirk',look:-.4,blink:blink(t,1),rim:RIMS,hands:[[-300,300,.3,1,'open']]})},'#ffffff');
    const by=1650-Math.abs(Math.sin(u*7))*260;ell(540,1780,60,16,'rgba(0,0,0,.25)');soccer(540,by,.8,t);top()}},
  {s:E(1),e:tNa-.05,zoom:[1.0,1.12],draw:(t,u)=>{softBg(t,'#ffd040','#a04000','#fff3a0');speedLines(540,800,t,'rgba(255,255,255,.45)');bust(TG,{t,expr:'smirk',blink:blink(t),hands:GL()},RIMT);pill(540,330,'ЛЕГЕНДА ДВОРА',pop(t,L(1,/^легендой/i)),'#e0141e','#ffde3a',60)}},
  {s:tNa-.05,e:E(2),zoom:[1.04,1.1],draw:(t,u)=>{softBg(t,'#8a98c8','#1a2040','#cfd8ff');bust(TG,{t,expr:'sad',bandage:1,sweat:1,lookY:.4,blink:blink(t,1)},RIMT);stamp(540,360,'5 МИНУТ','#e0141e',clamp((t-L(1,/^пять/i))/.18),-.12,100)}},
  // ---------- ДОМА ----------
  {s:E(2),e:E(3),zoom:[1.0,1.1],draw:(t,u)=>{softBg(t,'#4fd06a','#0a3a1a','#c0ffc8');ctx.save();ctx.translate(540,860);ctx.rotate(-.03);fillStroke(P('M-500 -330 H500 V330 H-500 Z'),'#16161e',14);fifaScreen(-470,-300,940,600,t);ctx.restore();
    pill(540,420,'КАРЬЕРА В ФИФА',pop(t,L(2,/^ФИФА/i)),'#1d2450','#7dff8a',56);chatBubble(560,1330,'Серёга:','го во двор!',pop(t,L(2,/^пишут/i)),'#ff5a46')}},
  {s:E(3),e:L(3,/^А$/)-.05,zoom:[1.0,1.08],draw:(t,u)=>{softBg(t,'#5a6cff','#08082a','#9ab0ff');bust(TP,{t,expr:'neutral',talk:talkA(t,S(3),L(3,/^А$/)),blink:blink(t),hands:[[-300,380,.5,1,'open'],[300,380,-.5,1,'open']]},RIMT);
    pill(300,330,'ДОТА?',pop(t,L(3,/^Доту/i)),'#1d2450','#ffde3a',56);pill(780,420,'ТАНКИ?',pop(t,L(3,/^танки/i)),'#1d2450','#fff',56)}},
  {s:L(3,/^А$/)-.05,e:E(4),zoom:[1.0,1.08],draw:(t,u)=>{softBg(t,'#4fd06a','#0a3a1a','#c0ffc8');proPhone(t,TP,'Серёга',[['в настоящий',(t-L(3,/^настоящий/i))/.25],['ФУТБОЛ ⚽',(t-L(3,/^футбол/i))/.25]],{time:'14:20'})}},
  {s:E(4),e:E(5),zoom:[1.02,1.14],draw:(t,u)=>{softBg(t,'#ffb020','#5a2000','#fff0a0');bust(TP,{t,expr:'shock',blink:0,hands:[[260,-150,-.5,1,'open']]},RIMT);pill(540,330,'ТАК МОЖНО?!',pop(t,L(4,/^можно/i)),'#1d2450','#ffde3a',60)}},
  {s:E(5),e:L(5,/^Пришлось/i)-.05,zoom:[1.0,1.06],draw:(t,u)=>{blurScene(()=>{room(t,{wall:'#b9a6ff'});wardrobe(280,1400,t)},6);bust(TP,{t,expr:'worried',sweat:1,blink:blink(t),look:-.4},RIMT);pill(540,330,'+30 МИНУТ ПОИСКОВ',pop(t,L(5,/^форму/i)),'#1d2450','#fff',50)}},
  {s:L(5,/^Пришлось/i)-.05,e:E(6),zoom:[1.0,1.08],draw:(t,u)=>{softBg(t,'#ff8ab5','#5a0a30','#fff0f8');bust(TP,{t,expr:'worried',blink:blink(t),hands:[[250,60,-.15,1,'grip','phone']]},RIMT);pill(540,330,'ЗВОНЮ МАМЕ',pop(t,L(5,/^маме/i)),'#b81f58','#fff',56)}},
  {s:E(6),e:E(7),zoom:[1.0,1.08],draw:(t,u)=>{softBg(t,'#c08aff','#2a0a50','#f0d8ff');phoneUI(540,880,1.1,t,()=>callScreen(t,'МАМА','#7c5cff'));pill(540,1560,'НИЧЕГО НЕ СЛОМАЙ!',pop(t,L(6,/^сломай/i)),'#e0141e','#fff',52)}},
  {s:E(7),e:E(8),zoom:[1.0,1.1],draw:(t,u)=>{softBg(t,'#8a98c8','#1a2040','#cfd8ff');bust(TP,{t,expr:'tired',talk:talkA(t,S(7),lE(7)),blink:blink(t),hands:[[250,60,-.15,1,'grip','phone']]},RIMT);pill(540,330,'МАМ, МНЕ 22!',pop(t,L(7,/^два/i)),'#1d2450','#fff',56)}},
  // ---------- ДВОР ----------
  {s:E(8),e:E(9),zoom:[1.0,1.06],draw:(t,u)=>{const tl=L(8,/^последним/i);yardBg(t,false);litChar(()=>{proChar(230,860,.6,KO,{t,expr:'smirk',look:.5,blink:blink(t),rim:RIMK});proChar(850,860,.6,SE,{t,expr:'neutral',look:-.5,blink:blink(t,1),rim:RIMS});proChar(540,lerp(1000,920,eo(u/.4)),.62,TG,{t,expr:t>=tl?'sad':'worried',look:t>=tl?0:.6,blink:blink(t,2),rim:RIMT})},'#ffffff');
    pill(230,430,'КАПИТАН',pop(t,L(8,/^капитанов/i)),'#1d2450','#ffe08a',44);pill(850,430,'КАПИТАН',pop(t,L(8,/^капитанов/i)+.1),'#1d2450','#ff9a7a',44);stamp(540,560,'ПОСЛЕДНИЙ','#e0141e',clamp((t-tl)/.18),-.1,80)}},
  {s:E(9),e:E(10),zoom:[1.0,1.1],draw:(t,u)=>{const ts=L(9,/^Судьба/i);yardBg(t);bust(TG,{t,expr:t>ts?'smirk':'neutral',blink:blink(t),hands:t>ts?GL():null},RIMT);pill(540,330,'НА КОНУ: СОТКА',pop(t,L(9,/^сотку/i)),'#2a8a3a','#fff',56)}},
  {s:E(10),e:E(11),draw:(t,u)=>{const t1=L(10,/^Отбил/i,0),t2=L(10,/^Отбил/i,1),tf=L(10,/^лицом/i),hit=t>=tf;softBg(t,'#5a6cff','#08082a','#9ab0ff');
    bust(TG,{t,expr:hit?'shock':'angry',red:hit?1:0,blink:0,bandage:hit?1:0,hands:t<t2?[[-300,330,.35,1,'grip']]:t<tf?[[300,330,-.35,1,'grip']]:GL()},RIMT);
    flyBall(-100,600,.4,330,1500,1,(t-t1+.25)/.25,t);flyBall(330,1500,1,-200,1200,.6,(t-t1)/.3,t);flyBall(1200,600,.4,750,1050,1,(t-t2+.25)/.25,t);flyBall(750,1050,1,1300,700,.5,(t-t2)/.3,t);
    flyBall(540,200,.3,540,760,1.4,(t-tf+.3)/.3,t);if(hit){starsRing(540,420,t);flyBall(540,760,1.4,900,-100,.5,(t-tf)/.4,t)}
    [['НОГОЙ!',t1,280,330],['РУКОЙ!',t2,800,330],['ЛИЦОМ...',tf,540,300]].forEach(([s,ti,x,y])=>pill(x,y,s,pop(t,ti+.1),'#1d2450','#ffde3a',52))}},
  {s:E(11),e:E(12),zoom:[1.0,1.06],draw:(t,u)=>{const tg=L(11,/^забили/i);yardBg(t);flyBall(1100,1500,.6,540,1000,.5,(t-tg+.5)/.5,t);if(t>=tg)soccer(540,1010,.5,0);
    bust(TG,{t,expr:t>=tg?'shock':'happy',look:t>=tg?-1:.5,blink:0},RIMT,lerp(700,860,eo(u/.8)),1100,.7);if(t>=tg)stamp(540,520,'ГОЛ','#e0141e',clamp((t-tg)/.18),-.1,130)}},
  {s:E(12),e:E(13),zoom:[1.0,1.14],draw:(t,u)=>{softBg(t,'#ff5040','#3a0508','#ffb070');bust(TG,{t,expr:'angry',blink:0,talk:t>L(12,/^начал$/i)?talkA(t,S(12),lE(12)):0,hands:[[320,300,-.5,1,'open']]},RIMT);pill(540,330,'ЗАЩИТНИКИ КРИВОНОГИЕ!',pop(t,L(12,/^кривоногие/i)),'#e0141e','#fff',46)}},
  {s:E(13),e:E(14),zoom:[1.0,1.14],draw:(t,u)=>{softBg(t,'#ff5040','#3a0508','#ffb070');bust(SE,{t,expr:'angry',talk:talkA(t,S(13),lE(13)),blink:0,hands:[[-300,320,.5,1,'open']]},RIMS);pill(540,300,'СЕРЁГА',1,'#1d2450','#ff9a7a',44);pill(540,410,'½ ДЕНЕГ — ТВОИ',pop(t,L(13,/^половину/i)),'#e0141e','#fff',52)}},
  {s:E(14),e:L(14,/^Пока/i)-.05,zoom:[1.0,1.12],draw:(t,u)=>{softBg(t,'#5a6cff','#08082a','#9ab0ff');bust(KO,{t,expr:'smirk',look:.3,blink:blink(t),hands:[[260,420,-.15,1,'grip','ball']]},RIMK);stamp(540,330,'РУКА!','#e0141e',clamp((t-L(14,/^рукой/i))/.18),-.1,100)}},
  {s:L(14,/^Пока/i)-.05,e:E(15),zoom:[1.0,1.06],draw:(t,u)=>{const tg=L(14,/^забили/i);yardBg(t);flyBall(1100,1500,.6,620,1000,.5,(t-tg+.45)/.45,t);if(t>=tg){soccer(620,1010,.5,0);scoreTag(540,520,0,2,pop(t,tg))}
    bust(TG,{t,expr:t>=tg?'shock':'angry',look:-.6,blink:0,talk:t<tg?talkA(t,S(14),tg):0,hands:t<tg?[[320,300,-.5,1,'open']]:null},RIMT,330,1050,.75)}},
  {s:E(15),e:E(16),zoom:[1.0,1.1],draw:(t,u)=>{softBg(t,'#5a6cff','#08082a','#9ab0ff');bust(KO,{t,expr:'tired',talk:talkA(t,S(15),lE(15)),blink:blink(t,1),hands:[[-300,380,.5,1,'open'],[300,380,-.5,1,'open']]},RIMK);pill(540,300,'КОЛЯ',1,'#1d2450','#ffe08a',44);pill(540,410,'Я ЗА ВАС ИГРАЮ!',pop(t,L(15,/^вас/i)),'#2f5fd8','#fff',52)}},
  {s:E(16),e:L(16,/^Но$/i)-.05,zoom:[1.0,1.1],draw:(t,u)=>{yardBg(t);bust(TG,{t,expr:'neutral',blink:blink(t),hands:GL()},RIMT);soccer(540,1700,1,0);pill(540,330,'ПЕНАЛЬТИ',pop(t,S(16)+.05),'#e0141e','#fff',60);if(t>L(16,/^угол/i))pill(540,440,'ПРОФИ ПРЫГАЮТ В УГОЛ',pop(t,L(16,/^угол/i)),'#1d2450','#fff',44)}},
  {s:L(16,/^Но$/i)-.05,e:E(17),zoom:[1.0,1.15],draw:(t,u)=>{const ta=L(16,/^асфальте/i),tp=L(16,/^перехотел/i);if(t<tp){ctx.fillStyle='#8a8a96';ctx.fillRect(0,0,W,H);const r=rng(4);for(let i=0;i<260;i++)ell(r()*W,r()*H,6+r()*20,4+r()*10,'rgba(0,0,0,.14)');line([200,300,420,700,380,1100,620,1500,580,1900],PO,10);pill(540,800,'АСФАЛЬТ',pop(t,ta),'#1d2450','#fff',90)}
    else{softBg(t,'#8a98c8','#1a2040','#cfd8ff');bust(TG,{t,expr:'worried',sweat:1,blink:blink(t)},RIMT);pill(540,330,'ПЕРЕХОТЕЛ ПРЫГАТЬ',pop(t,tp+.1),'#1d2450','#fff',52)}}},
  {s:E(17),e:E(18),zoom:[1.0,1.08],draw:(t,u)=>{const tm=L(17,/^промазал/i);yardBg(t);flyBall(540,1850,1.2,1100,150,.3,(t-tm+.1)/.7,t);bust(TG,{t,expr:t>=tm+.4?'happy':'worried',blink:0,hands:t>=tm+.4?GL():null},RIMT,540,880,.95);
    if(t>=tm+.2)pill(540,330,'МИМО!',pop(t,tm+.2),'#2a8a3a','#fff',70);if(t>=L(17,/^спасена/i))pill(540,450,'РЕПУТАЦИЯ СПАСЕНА',pop(t,L(17,/^спасена/i)),'#1d2450','#ffde3a',48)}},
  {s:E(18),e:E(19),zoom:[1.0,1.08],draw:(t,u)=>{const tw=L(18,/^Стенку/i);yardBg(t,false);litChar(()=>{proChar(300,880,.75,KO,{t,expr:'shock',blink:0,rim:RIMK,hands:t>=tw?[[-40,-200,.2,1,'open']]:null});proChar(790,880,.75,SE,{t,expr:'worried',blink:0,rim:RIMS,hands:t>=tw+.15?[[30,-200,-.2,1,'open']]:null})},'#ffffff');soccer(540,1720,.9,0);
    pill(540,330,'ШТРАФНОЙ',pop(t,L(18,/^Штрафной/i)),'#e0141e','#fff',60);pill(540,440,'СТЕНКА: 0 ЧЕЛОВЕК',pop(t,L(18,/^хочет/i)),'#1d2450','#ffde3a',48)}},
  {s:E(19),e:L(19,/^Я$/)-.05,zoom:[1.0,1.2],draw:(t,u)=>{softBg(t,'#ffd040','#a04000','#fff3a0');speedLines(540,900,t);const k=clamp(u/1.3);soccer(540,lerp(1500,850,k),lerp(.8,2.4,eo(k)),t*3);pill(540,330,'МЯЧ ЛЕТИТ!',pop(t,L(19,/^летит/i)),'#1d2450','#fff',60)}},
  {s:L(19,/^Я$/)-.05,e:E(20),draw:(t,u)=>{const tc=L(19,/^ловлю/i);softBg(t,'#5a6cff','#08082a','#9ab0ff');speedLines(540,900,t);const k=clamp((t-S(19)-1.3)/(tc-S(19)-1.3));
    litChar(()=>{ctx.save();ctx.translate(lerp(260,560,eo(k)),lerp(1150,900,eo(k)));ctx.rotate(-.9);proChar(0,0,.9,TG,{t,expr:t>=tc?'smirk':'angry',blink:0,rim:RIMT,hands:t>=tc?[[300,300,-.35,1,'grip','ball']]:GL()});ctx.restore()},RIMT);
    if(t<tc)soccer(lerp(1150,830,k),lerp(520,560,k),1.1,t*3);if(t>=tc)pill(540,330,'ПОЙМАЛ!!!',pop(t,tc),'#2a8a3a','#fff',80)}},
  // ---------- ПОБЕДА И ФИНАЛ ----------
  {s:E(20),e:E(21),zoom:[1.0,1.08],draw:(t,u)=>{yardBg(t,false);confetti(t);litChar(()=>{proChar(220,900,.6,KO,{t,expr:'happy',blink:blink(t),rim:RIMK,hands:[[300,200,-.3,1,'grip']]});proChar(860,900,.6,SE,{t,expr:'happy',blink:blink(t,1),rim:RIMS,hands:[[-300,200,.3,1,'grip']]});proChar(540,860+Math.sin(t*9)*14,.7,TG,{t,expr:'happy',blink:0,rim:RIMT,hands:[[300,330,-.35,1,'grip','ball'],[-300,330,.35,1,'grip']]})},'#ffffff');
    pill(540,330,'ПОБЕДА!',pop(t,L(20,/^победили/i)),'#2a8a3a','#fff',70);pill(540,450,'+100',pop(t,L(20,/^наша/i)),'#1d2450','#ffde3a',60)}},
  {s:E(21),e:E(22),zoom:[1.0,1.06],draw:(t,u)=>{yardBg(t);confetti(t*.6);bust(TG,{t,expr:'happy',blink:0,look:1,tilt:Math.sin(t*8)*.05,hands:[[-320,250,.6,1,'open'],[320,250,-.6,1,'open']]},RIMT,lerp(160,900,clamp(u/1.6)),850+Math.abs(Math.sin(t*8))*-30,.85);pill(540,330,'КАК БУФФОН',pop(t,L(21,/^Буффон/i)),'#1d2450','#ffde3a',60)}},
  {s:E(22),e:E(23),zoom:[1.0,1.08],draw:(t,u)=>{const tb=L(22,/^Сломал/i);yardBg(t);const k=eo(clamp(u/.35));litChar(()=>{ctx.save();ctx.translate(560,lerp(850,1250,k));ctx.rotate(lerp(0,1.35,k));proChar(0,0,.85,TG,{t,expr:'shock',bandage:t>=tb?1:0,blink:0,rim:RIMT});ctx.restore()},RIMT);
    if(u>.35)starsRing(400,1000,t,120);stamp(540,420,'ХРУСТЬ','#e0141e',clamp((t-tb)/.15),-.1,110)}},
  {s:E(23),e:E(24),zoom:[1.0,1.08],draw:(t,u)=>{softBg(t,'#c08aff','#2a0a50','#f0d8ff');proPhone(t,TG,'Мама',[['я же говорила',(t-S(23)-.15)/.25],['🙂',(t-S(23)-.6)/.25]],{time:'19:40'})}},
  {s:E(24),e:E(25),zoom:[1.0,1.08],draw:(t,u)=>{softBg(t,'#8a98c8','#1a2040','#cfd8ff');bust(TG,{t,expr:'smirk',bandage:1,talk:talkA(t,S(24),lE(24)),blink:blink(t)},RIMT,540,820);header('КОРОЧЕ ГОВОРЯ','Я РЕШИЛ СЫГРАТЬ В ФУТБОЛ','#ffde3a',240)}},
  {s:E(25),e:99,zoom:[1.0,1.06],draw:(t,u)=>{const tc=L(25,/^Пиши/i);softBg(t,'#ffb020','#5a2000','#fff0a0');bust(TG,{t,expr:'happy',bandage:1,talk:talkA(t,S(25),lE(25)),blink:blink(t),hands:t>=tc?[[320,420,-.3,1,'open']]:null},RIMT,540,800);
    pill(540,300,'ПРО КАКУЮ СИТУАЦИЮ?',pop(t,S(25)+.1),'#1d2450','#fff',52);if(t>=tc)pill(540,420,'ПИШИ В КОММЕНТАХ ↓',pop(t,tc),'#e0141e','#fff',56)}}];
 window.EVENTS={stamp:[L(1,/^пять/i),L(19,/^ловлю/i)]};
};
