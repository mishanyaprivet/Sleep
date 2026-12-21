// ===== «Ну короче, Дота» — полный ролик =====
const TEMA=SP.TEMA,LERA=SP.LERA,TEAM=Object.assign({},SP.TEMA,{col:'#1d1d24',colD:'#000',print:'GG'});
const blink=(t,seed=0)=>{const p=(t+seed)%3.1;return p<.12?Math.sin(p/.12*Math.PI):0};
const talkW=(t,from,to)=>t>=from&&t<to-.1?.45+.55*Math.abs(Math.sin(t*17)):0;
function bedroom(t){ctx.fillStyle='#b9a6ff';ctx.fillRect(-60,-60,W+120,H+120);ctx.fillStyle='#ab96f5';for(let x=-40;x<W+60;x+=120)ctx.fillRect(x,-60,56,H+120);
  ctx.save();ctx.translate(700,280);fillStroke(P('M0 0 H300 V360 H0 Z'),'#ffe39a',12);ell(150,180,60,60,'#fff3c4');line([150,0,150,360],O,10);ctx.restore();
  ctx.save();ctx.translate(120,330);ctx.rotate(-.05);fillStroke(P('M0 0 H260 V180 H0 Z'),'#fff',8);heartP(130,95,1.1);ctx.restore()}
function bigMonitor(t,lose){ctx.save();ctx.translate(540,720);ctx.rotate(-.03);fillStroke(P('M-500 -330 H500 V330 H-500 Z'),'#2b2b35',14);mobaScreen(-470,-300,940,600,t);if(lose){ctx.fillStyle='rgba(130,0,0,.55)';ctx.fillRect(-470,-300,940,600);bigText(0,-120,'ПОРАЖЕНИЕ','#ff5a46',1,0,110)}ctx.restore();
  const g=ctx.createRadialGradient(540,720,100,540,720,700);g.addColorStop(0,'rgba(120,230,255,.25)');g.addColorStop(1,'rgba(120,230,255,0)');ctx.fillStyle=g;ctx.fillRect(0,0,W,H)}
function versus(t,u,lost,lk){ctx.save();ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(640,0);ctx.lineTo(440,H);ctx.lineTo(0,H);ctx.closePath();ctx.clip();rays('#ff7ab0','#c7235e',300,900,t);
  toon(lerp(140,300,eo(u/.3)),1170,.95,LERA,{t,expr:lost?'shock':'annoyed',look:1,pose:lost?'face':'cross',gk:lost?lk:1,sweat:lost?1:0,blink:lost?0:blink(t,1)});
  if(lost){ctx.fillStyle='rgba(60,60,80,.45)';ctx.fillRect(0,0,W,H)}ctx.restore();
  ctx.save();ctx.beginPath();ctx.moveTo(640,0);ctx.lineTo(W,0);ctx.lineTo(W,H);ctx.lineTo(440,H);ctx.closePath();ctx.clip();rays('#5ce1e6','#1a3fa8',800,900,t);
  toon(lerp(940,790,eo(u/.3)),1170,.95,TEMA,{t,expr:lost?'smirk':'neutral',look:-.7,headset:1,pose:lost?'up':'idle',gk:lost?lk:1,blink:blink(t,2)});ctx.restore();
  line([640,-20,440,H+20],O,34);line([640,-20,440,H+20],'#ffde3a',16)}
window.init=()=>{
 const S=i=>T.scenes[i].start,L=(i,re)=>{const w=T.words.find(w=>w.l===i&&re.test(w.w));return w?w.s:S(i)};const lineEnd=i=>T.scenes[i].end;
 const tLibo=L(0,/^либо/i),tYa=L(0,/^я/i),tLibo2=T.words.filter(w=>w.l===0&&/^либо/i.test(w.w))[1].s,tDota=L(0,/^дота/i),tSp=L(1,/^спойлер/i),tLose=L(1,/^проиграла/i);
 const c1=tLibo-.06,c2=tLibo2-.05,c3=tSp-.12;window.TOTAL=T.dur+1.2;
 SHOTS=[
  // ---------- ХУК ----------
  {s:0,e:c1,zoom:[1.0,1.12],fx:420,fy:1000,draw:(t,u)=>{room(t);
    const k=eo(u/.55);toon(560,1010,.55,TEMA,{t,expr:'focus',look:1,headset:1,pose:'game',blink:blink(t)});desk(380,1180,690,{cola:1,chips:1,mx:.82});
    toon(lerp(-260,230,k),930,.56,LERA,{t,legs:1,walk:k<1?u*14:null,pose:'cross',gk:clamp((u-.35)/.3),expr:'angry',look:1,vein:u>.6?1:0,blink:0});
    nameTag(230,470,'ЛЕРА',LERA.col,pop(t,.45));nameTag(560,580,'Я',TEMA.col,pop(t,.2))}},
  {s:c1,e:c2,zoom:[1.0,1.08],fx:540,fy:800,draw:(t,u)=>{rays('#ff7ab0','#c7235e',540,800,t);
    toon(540,1190,1.25,LERA,{t,expr:'angry',pose:'self',gk:clamp(u/.25),talk:talkW(t,tLibo,c2+.1),vein:1});
    sticker(540,400,'ЛИБО Я',LERA.col,'#fff',pop(t,tYa),-.06,110)}},
  {s:c2,e:c3,zoom:[1.04,1.16],fx:600,fy:700,draw:(t,u)=>{rays('#5ce1e6','#1a3fa8',540,700,t);bigMonitor(t);backHead(300,1560,1.05,TEMA,t);sticker(560,400,'ЛИБО ДОТА',TEMA.col,'#ffde3a',pop(t,tDota),.05,110)}},
  {s:c3,e:S(2)-.05,draw:(t,u)=>{const lost=t>=tLose;versus(t,u,lost,lost?clamp((t-tLose)/.2):0);
    nameTag(270,420,'ЛЕРА',LERA.col,pop(t,c3+.05));nameTag(830,420,'ДОТА',TEMA.col,pop(t,c3+.12));bigText(540,760,'VS',lost?'#fff':'#ffde3a',pop(t,c3+.08,.35),-.12,230);
    stamp(300,1000,'ПРОИГРАЛА','#e0141e',lost?clamp((t-tLose)/.18):0,-.2,92);if(lost)sticker(820,600,'+25 MMR','#4fd26a','#fff',pop(t,tLose+.25),.08,60)}},
  // ---------- УТРО ----------
  {s:S(2)-.05,e:L(2,/^Я$/)-.05,zoom:[1.0,1.12],draw:(t,u)=>{rays('#ffde3a','#ff9a1f',540,760,t);calendar(540,760,1.05,t,(t-L(2,/^финал/i))/.6)}},
  {s:L(2,/^Я$/)-.05,e:S(3)-.05,zoom:[1.0,1.06],fx:540,fy:1100,draw:(t,u)=>{bedroom(t);bed(40,1320,860,t);
    toon(270,900,.58,LERA,{t,expr:'neutral',blink:1,tilt:.12});toon(650,lerp(1000,880,eo(u/.3)),.58,TEMA,{t,expr:'shock',look:.6,blink:0,pose:'shrug',gk:clamp(u/.3)});blanket(40,1050,860);
    fillStroke(P('M920 1320 V1080 H1060 V1320 Z'),'#8a5a3a',10);clockProp(990,1010,.6,t,'05:58');sticker(560,430,'РАНЬШЕ БУДИЛЬНИКА',TEMA.col,'#fff',pop(t,L(2,/^раньше/i)),-.04,56)}},
  {s:S(3)-.05,e:S(4)-.05,zoom:[1.0,1.1],fx:540,fy:820,draw:(t,u)=>{bedroom(t);toon(540,1200,1.2,LERA,{t,expr:'annoyed',browUp:t>L(3,/^шептал/i)?14:0,look:.6,talk:talkW(t,S(3),lineEnd(3)),tilt:.05,blink:blink(t,1)});blanket(40,1720,1000);
    sticker(540,420,'«ДОТА»?',LERA.col,'#fff',pop(t,L(3,/^«?дота/i)),.05,100)}},
  {s:S(4)-.05,e:L(4,/^её/i)+.3,zoom:[1.0,1.08],fx:540,fy:800,draw:(t,u)=>{bedroom(t);toon(540,1200,1.2,TEMA,{t,expr:'smirk',look:-.5,talk:talkW(t,S(4),L(4,/^её/i)+.3),blink:blink(t,2)});blanket(40,1720,1000)}},
  {s:L(4,/^её/i)+.3,e:L(4,/^И$/)-.05,zoom:[1.0,1.1],draw:(t,u)=>{rays('#ffb3d1','#ff4f8b',540,800,t);hearts(t,'#fff');toon(540,1200,1.2,LERA,{t,expr:'happy',look:.3,tilt:-.08,blink:blink(t)});sticker(540,420,'ПРО МЕНЯ?!',LERA.col,'#fff',pop(t,L(4,/^её/i)+.35),-.05,90)}},
  {s:L(4,/^И$/)-.05,e:S(5)-.05,draw:(t,u)=>{room(t);door(700,1400,eo((u-.5)/.4));const k=clamp(u/1.1);toon(lerp(200,840,k),880,.55,TEMA,{t,legs:1,walk:u*13,expr:'happy',look:1,pose:'hold',item:ITEM.bag});
    toon(140,1250,.75,LERA,{t,expr:'shock',look:1,blink:0});sticker(600,420,'В МАГАЗИН',TEMA.col,'#ffde3a',pop(t,L(4,/^магазин/i)),.04,80)}},
  // ---------- ПОДГОТОВКА ----------
  {s:S(5)-.05,e:S(6)-.05,zoom:[1.0,1.08],fx:540,fy:1000,draw:(t,u)=>{room(t);const th=L(5,/^худи/i);const sp=t>=th?TEAM:TEMA;
    const tm=L(5,/^протёр/i),tk=L(5,/^кола/i),tc=L(5,/^чипсы/i);
    toon(840,1000,.62,sp,{t,expr:'focus',look:-.8,pose:t<tk?'self':'idle',blink:blink(t)});
    deskFront(160,1200,560,t,{shine:t>tm?clamp((t-tm)/.5):0});
    if(t>tk)cola(230,1200,pop(t,tk));if(t>tc){ctx.save();ctx.translate(600,1200);ctx.scale(pop(t,tc),pop(t,tc));chipsBowl(0,0,1.2);ctx.restore()}
    const items=[['МОНИТОР',tm],['КОЛА',tk],['ЧИПСЫ',tc],['ХУДИ КОМАНДЫ',th]];ctx.save();ctx.translate(60,340);ctx.fillStyle='rgba(255,255,255,.92)';ctx.beginPath();ctx.roundRect(0,0,560,330,26);ctx.fill();ctx.strokeStyle=O;ctx.lineWidth=9;ctx.stroke();
    items.forEach(([n,ti],i)=>{const on=t>=ti;ctx.fillStyle=on?'#1b1b1b':'rgba(0,0,0,.25)';ctx.font=`900 50px ${FONT}`;ctx.textAlign='left';ctx.textBaseline='middle';ctx.fillText(n,100,50+i*76);fillStroke(P(`M30 ${25+i*76} h50 v50 h-50 Z`),'#fff',6);if(on)line([38,50+i*76,52,66+i*76,78,32+i*76],'#4fd26a',12)});ctx.restore();
    if(t>=th)flash(t,th,.15,.6)}},
  {s:S(6)-.05,e:S(7)-.05,zoom:[1.0,1.1],fx:540,fy:900,draw:(t,u)=>{room(t);door(360,1500,1);toon(540,1180,.95,LERA,{t,expr:'annoyed',pose:'hips',look:.4,talk:talkW(t,S(6),lineEnd(6)),blink:blink(t,1),browUp:8});sticker(540,420,'МАСКАРАД?',LERA.col,'#fff',pop(t,L(6,/^маскарад/i)),-.05,90)}},
  {s:S(7)-.05,e:S(8)-.05,zoom:[1.0,1.1],draw:(t,u)=>{rays('#ffde3a','#ff6a00',540,800,t);toon(540,1200,1.15,TEAM,{t,expr:'happy',pose:'shrug',gk:clamp(u/.2),talk:talkW(t,S(7),lineEnd(7)),blink:blink(t)});sticker(540,420,'ЧЕМПИОНАТ МИРА!',TEAM.col,'#ffde3a',pop(t,S(7)+.1),-.04,80)}},
  {s:S(8)-.05,e:S(9)-.05,zoom:[1.0,1.1],draw:(t,u)=>{const tr=L(8,/^роналду/i);rays('#ff7ab0','#c7235e',540,800,t);toon(540,1200,1.15,LERA,{t,expr:t<tr?'happy':'neutral',pose:t>=tr?'up':'idle',gk:clamp((t-tr)/.2),talk:talkW(t,S(8),lineEnd(8)),look:.2,blink:blink(t,3)});
    if(t>tr){soccer(lerp(1300,860,eo((t-tr)/.4)),560,1,t);sticker(440,420,'РОНАЛДУ?!',LERA.col,'#fff',pop(t,tr+.1),-.06,90)}}},
  {s:S(9)-.05,e:S(10)-.05,zoom:[1.05,1.15],draw:(t,u)=>{rays('#9aa8c8','#4a5878',540,800,t);toon(540,1200,1.15,TEAM,{t,expr:'sad',pose:'face',gk:clamp(u/.25),red:1,sweat:1,blink:0});sticker(540,420,'КРИНЖ','#4a5878','#fff',pop(t,L(9,/^стыдно/i)),.05,90)}},
  // ---------- КАТКА ----------
  {s:S(10)-.05,e:S(11)-.05,zoom:[1.02,1.14],fx:560,fy:700,draw:(t,u)=>{rays('#5ce1e6','#1a3fa8',540,700,t);bigMonitor(t);chatBubble(540,860,'[ВСЕ] Nagibator228:','ваши сегодня сольют',pop(t,L(10,/^чате/i)));backHead(300,1560,1.05,TEAM,t)}},
  {s:S(11)-.05,e:L(11,/^потом/i)-.05,zoom:[1.0,1.1],draw:(t,u)=>{rays('#ff5a46','#a50d12',540,800,t);toon(540,1200,1.15,TEAM,{t,expr:'angry',vein:1,headset:1,pose:'fist',gk:clamp(u/.2),talk:.5+.5*Math.abs(Math.sin(t*19)),blink:0});
    ['#@%&!','$%#!!','@#$!'].forEach((s,i)=>sticker([260,820,540][i],[420,560,330][i],s,'#1b1b1b',['#ffde3a','#ff5a46','#5ce1e6'][i],pop(t,S(11)+.1+i*.2),[-.1,.08,0][i],64))}},
  {s:L(11,/^потом/i)-.05,e:L(11,/^Он$/)-.05,zoom:[1.0,1.25],fx:600,fy:900,draw:(t,u)=>{cityMap(t);pin(600,900,(t-L(11,/^вычислили/i))/.35);sticker(540,420,'ВЫЧИСЛИЛ ПО IP',TEAM.col,'#ffde3a',pop(t,L(11,/^ай-пи/i)),-.04,70)}},
  {s:L(11,/^Он$/)-.05,e:S(12)-.05,zoom:[1.0,1.06],draw:(t,u)=>{cityMap(t);house(330,1150,1,'#ffb066','ТЫ');house(760,1150,1,'#ff7ab0','ОН');pin(760,640,(t-L(11,/^Он$/))/.3);
    sticker(540,420,'СОСЕДНИЙ ПОДЪЕЗД','#e0141e','#fff',pop(t,L(11,/^соседнего/i)),-.04,64)}},
  {s:S(12)-.05,e:S(13)-.05,zoom:[1.0,1.08],fx:540,fy:900,draw:(t,u)=>{room(t);door(360,1500,1);toon(540,1180,.95,LERA,{t,expr:'annoyed',pose:'up',item:ITEM.plunger,look:.5,talk:talkW(t,S(12),lineEnd(12)),blink:blink(t,2)});sticker(540,420,'УНИТАЗ',LERA.col,'#fff',pop(t,L(12,/^унитаз/i)),.05,90)}},
  {s:S(13)-.05,e:S(14)-.05,zoom:[1.0,1.1],draw:(t,u)=>{rays('#ffde3a','#ff9a1f',540,800,t);toon(540,1200,1.15,TEAM,{t,expr:'smirk',headset:1,pose:'up',gk:clamp(u/.2),look:-.5,talk:talkW(t,S(13),lineEnd(13)),blink:blink(t)})}},
  {s:S(14)-.05,e:S(15)-.05,zoom:[1.02,1.12],fx:560,fy:700,draw:(t,u)=>{const tl=L(14,/^слили/i);rays('#5ce1e6','#1a3fa8',540,700,t);bigMonitor(t,t>=tl);
    ['ХАХАХА','АХАХАХ','ХАХА'].forEach((s,i)=>chatBubble([300,780,540][i],[560,700,840][i],['Пацан_1','Пацан_2','Пацан_3'][i],s,pop(t,S(14)+.1+i*.25),['#4fd26a','#5ce1e6','#ffde3a'][i]));backHead(300,1560,1.05,TEAM,t)}},
  // ---------- ФИНАЛ ----------
  {s:S(15)-.05,e:S(16)-.05,zoom:[1.0,1.12],draw:(t,u)=>{rays('#5ce1e6','#1a3fa8',540,800,t);const ch=L(15,/^сожрал/i);toon(540,1200,1.15,TEAM,{t,expr:'worried',sweat:1,pose:t>=ch?'self':'idle',gk:clamp((t-ch)/.15),item:ITEM.chips,blink:blink(t)});
    sticker(270,400,'● LIVE: ФИНАЛ','#e0141e','#fff',pop(t,S(15)+.05),-.03,50);sticker(760,560,'ЧИПСЫ: 0','#ffde3a','#1b1b1b',pop(t,L(15,/^чипсы/i)),.06,60)}},
  {s:S(16)-.05,e:S(17)-.05,zoom:[1.0,1.12],draw:(t,u)=>{rays('#d9b3ff','#8a5ad8',540,800,t);hearts(t*.5,'rgba(255,255,255,.6)');toon(540,1200,1.2,LERA,{t,expr:'sad',lookY:-.6,look:.3,talk:talkW(t,S(16),lineEnd(16)),blink:blink(t,1),tilt:.06})}},
  {s:S(17)-.05,e:S(18)-.05,zoom:[1.0,1.1],draw:(t,u)=>{rays('#7ddc6a','#1f7a3a',540,800,t);moneyRain(t,S(17));toon(540,1200,1.15,TEAM,{t,expr:'shock',pose:'shrug',gk:clamp(u/.2),talk:talkW(t,S(17),lineEnd(17)),blink:0});sticker(540,420,'$17 000 000','#4fd26a','#fff',pop(t,L(17,/^семнадцать/i)),-.05,90)}},
  {s:S(18)-.05,e:S(19)-.05,zoom:[1.0,1.22],draw:(t,u)=>{rays('#ff5a46','#a50d12',540,800,t);toon(540,1200,1.2,LERA,{t,expr:'angry',vein:1,pose:'hips',talk:talkW(t,S(18),lineEnd(18)),blink:0});
    sticker(300,420,'ЛИБО Я',LERA.col,'#fff',pop(t,L(18,/^я/i)),-.08,72);sticker(780,560,'ЛИБО ДОТА',TEMA.col,'#ffde3a',pop(t,L(18,/^дота/i)),.07,72)}},
  {s:S(19)-.05,e:S(20)-.05,zoom:[1.0,1.1],draw:(t,u)=>{rays('#ffc6e0','#b35ad8',540,800,t);hearts(t*.4,'rgba(255,255,255,.5)');toon(300,1220,.95,LERA,{t,expr:'sad',look:1,blink:blink(t,1)});toon(790,1220,.95,TEAM,{t,expr:'worried',look:-1,blink:blink(t,2)});
    pauseIcon(300,520,(t-L(19,/^паузу/i))/.3)}},
  {s:S(20)-.05,e:S(21)-.05,draw:(t,u)=>{rays('#fff3a8','#ffb020',540,700,t);const k=clamp(u/1.0);scales(540,560,Math.sin(u*6)*.12*(1-k)+.22*eo(k),t);sticker(540,400,'ВЗВЕШИВАЮ...','#1b1b1b','#ffde3a',pop(t,S(20)+.1),-.03,60)}},
  {s:S(21)-.05,e:S(22)-.05,zoom:[1.0,1.08],fx:540,fy:900,draw:(t,u)=>{const td=L(21,/^дота/i);room(t);door(80,1400,0);const k=clamp((t-td)/1.3);if(t>td)toon(lerp(360,200,k),880,.5,LERA,{t,legs:1,walk:t*12,expr:'angry',look:-1,pose:'idle',item:ITEM.suitcase});
    toon(740,1140,.8,TEAM,{t,expr:t>=td?'happy':'focus',pose:t>=td?'fist':'idle',gk:clamp((t-td)/.2),headset:1,blink:blink(t)});
    sticker(540,420,'ВЫБОР ОЧЕВИДЕН','#1b1b1b','#fff',pop(t,S(21)),-.04,64);bigText(540,700,'ДОТА!','#ffde3a',pop(t,td,.35),-.08,190)}},
  {s:S(22)-.05,e:S(23)-.05,zoom:[1.0,1.06],draw:(t,u)=>{const tr=L(22,/^рейтинг/i);rays('#ff7ab0','#c7235e',540,800,t);toon(540,1260,1.05,LERA,{t,expr:'smirk',headOn:1,look:-.3,blink:blink(t)});
    if(t>=tr){rankBar(160,330,'ЛЕРА',6500,7000,'#ff4f8b',(t-tr)/.8);rankBar(160,470,'ТЁМА',2100,7000,'#2f5fd8',(t-tr-.2)/.8)}}},
  {s:S(23)-.05,e:S(24)-.05,zoom:[1.0,1.1],draw:(t,u)=>{const td=L(23,/^дота/i);rays('#5ce1e6','#1a3fa8',540,800,t);toon(540,1330,1.15,TEAM,{t,expr:'smirk',headset:1,pose:'shrug',gk:clamp(u/.3),look:0,talk:talkW(t,S(23),lineEnd(23)),blink:blink(t)});
    bigText(540,480,'ДОТА.','#ffde3a',pop(t,td,.35),-.06,150);sticker(540,320,'КОРОЧЕ ГОВОРЯ','#e0141e','#fff',pop(t,S(23)+.05),-.04,80)}},
  {s:S(24)-.05,e:99,zoom:[1.0,1.06],draw:(t,u)=>{const tc=L(24,/^пиши/i);rays('#ffde3a','#ff6a00',540,800,t);toon(540,1330,1.1,TEAM,{t,expr:'happy',headset:1,pose:t>=tc?'point':'shrug',gk:clamp(u/.25),look:0,talk:talkW(t,S(24),lineEnd(24)),blink:blink(t)});
    sticker(540,330,'ПРО КАКУЮ СИТУАЦИЮ?',TEMA.col,'#fff',pop(t,S(24)+.1),-.04,64);
    if(t>=tc){const k=pop(t,tc);sticker(540,500,'ПИШИ В КОММЕНТАХ','#e0141e','#fff',k,.03,70);const b=Math.sin(t*8)*18;ctx.save();ctx.translate(540,1560+b);ctx.scale(k,k);fillStroke(P('M-45 -160 H45 V0 H110 L0 130 L-110 0 H-45 Z'),'#ffde3a',12);ctx.restore()}}}];
 window.EVENTS={stamp:[tLose],vs:[L(21,/^дота/i)]};
};
