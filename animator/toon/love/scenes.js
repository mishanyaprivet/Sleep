// ===== «Короче говоря, любовь — она такая» =====
const TEMA=SP.TEMA,LERA=SP.LERA,PJT=Object.assign({},SP.TEMA,{col:'#7c5cff',colD:'#5a3ad8'}),PJL=Object.assign({},SP.LERA,{col:'#ffb3d1',colD:'#ff7ab0'});
const blink=(t,seed=0)=>{const p=(t+seed)%3.1;return p<.12?Math.sin(p/.12*Math.PI):0};
const talkW=(t,from,to)=>t>=from&&t<to-.1?.45+.55*Math.abs(Math.sin(t*17)):0;
const chew=t=>.25+.35*Math.abs(Math.sin(t*14));
function nightRoom(t,dim=0){ctx.fillStyle='#6a5acd';ctx.fillRect(-60,-60,W+120,H+120);ctx.fillStyle='#6152c0';for(let x=-40;x<W+60;x+=120)ctx.fillRect(x,-60,56,H+120);
  ctx.save();ctx.translate(760,260);fillStroke(P('M0 0 H260 V320 H0 Z'),'#1d1b4a',12);ell(170,110,40,40,'#fff3c4');[[60,70],[90,200],[210,240]].forEach(([x,y])=>ell(x,y,6,6,'#fff'));line([130,0,130,320],O,10);ctx.restore();
  lamp(170,640,t);if(dim){ctx.fillStyle=`rgba(10,10,40,${dim})`;ctx.fillRect(0,0,W,H)}}
function lamp(x,y,t){const g=ctx.createRadialGradient(x,y,20,x,y,520);g.addColorStop(0,'rgba(255,240,170,.55)');g.addColorStop(1,'rgba(255,240,170,0)');ctx.fillStyle=g;ctx.fillRect(x-520,y-520,1040,1040);
  fillStroke(P(`M${x-90} ${y} L${x-50} ${y-130} H${x+50} L${x+90} ${y} Z`),'#ffde3a',9);line([x,y,x,y+260],O,14);fillStroke(P(`M${x-70} ${y+260} H${x+70} V${y+290} H${x-70} Z`),'#3a2418',8)}
function zzz(x,y,t,k=1){if(k<=0)return;for(let i=0;i<3;i++){const ph=(t*.8+i/3)%1;ctx.save();ctx.globalAlpha=1-ph;ctx.translate(x+ph*90,y-ph*220);ctx.font=`900 ${50+i*16}px ${FONT2}`;ctx.fillStyle='#fff';ctx.strokeStyle=O;ctx.lineWidth=8;ctx.textAlign='center';ctx.strokeText('Z',0,0);ctx.fillText('Z',0,0);ctx.restore()}}
// кровать сверху: изголовье вверху, люди «стоят» = лежат на спине
function topBed(t,people,blanket){ctx.fillStyle='#8a6fd8';ctx.fillRect(-60,-60,W+120,H+120);const r=rng(2);ctx.fillStyle='rgba(0,0,0,.08)';for(let i=0;i<14;i++)ctx.fillRect(-60,i*150,W+120,6);
  fillStroke(P('M120 260 H960 V1760 H120 Z'),'#c98a4a',12);fillStroke(P('M150 300 H930 V1730 H150 Z'),'#fff7f0',8);fillStroke(P('M120 220 H960 V320 H120 Z'),'#8a5a3a',10);
  ell(345,470,150,70,'#fff',8);ell(735,470,150,70,'#fff',8);
  people.forEach(p=>{ctx.save();ctx.translate(p.x,p.y);ctx.rotate(p.rot||0);toon(0,0,p.s||.5,p.sp,Object.assign({t,legs:1},p.st));ctx.restore()});
  if(blanket){const [bx,bw,by]=blanket;fillStroke(P(`M${bx} ${by} Q${bx+bw/2} ${by-50} ${bx+bw} ${by} L${bx+bw+20} 1720 H${bx-20} Z`),'#5ce1e6',10);ctx.fillStyle='rgba(255,255,255,.4)';for(let i=0;i<4;i++)for(let j=0;j<5;j++)ell(bx+60+i*(bw-120)/3,by+120+j*140,22,22,'rgba(255,255,255,.45)')}}
function park(t){ctx.fillStyle='#8fd8ff';ctx.fillRect(-60,-60,W+120,H+120);ell(880,240,90,90,'#fff3a8');[[200,280],[620,200]].forEach(([x,y])=>{ell(x,y,110,45,'#fff');ell(x+70,y-20,80,40,'#fff')});
  ctx.fillStyle='#6fc25a';ctx.fillRect(-60,900,W+120,H);[[90,880],[350,860],[700,870],[980,890]].forEach(([x,y])=>{fillStroke(P(`M${x-18} ${y+80} H${x+18} V${y-40} H${x-18} Z`),'#8a5a3a',6);ell(x,y-120,130,110,'#3fbf5a',9)});
  ctx.fillStyle='#e9d8a6';ctx.beginPath();ctx.moveTo(400,900);ctx.lineTo(680,900);ctx.lineTo(1100,1920);ctx.lineTo(-20,1920);ctx.fill()}
function plaid(x,y,w,h){fillStroke(P(`M${x} ${y} H${x+w} V${y+h} H${x} Z`),'#ff4d6d',9);ctx.fillStyle='rgba(255,255,255,.35)';for(let i=x+40;i<x+w;i+=90)ctx.fillRect(i,y,28,h);for(let j=y+40;j<y+h;j+=90)ctx.fillRect(x,j,w,28)}
function dog(x,y,s,t){ctx.save();ctx.translate(x,y);ctx.scale(s,s);const wag=Math.sin(t*14)*.5;ctx.save();ctx.translate(120,-60);ctx.rotate(wag-.6);fillStroke(P('M0 0 Q20 -60 10 -90'),null,0);line([0,0,10,-80],O,26);line([0,0,10,-80],'#e8b56a',14);ctx.restore();
  fillStroke(P('M-120 -100 Q-130 -10 -100 0 H110 Q140 -10 130 -100 Q0 -140 -120 -100 Z'),'#e8b56a',9);[-90,-40,50,100].forEach(lx=>fillStroke(P(`M${lx-15} -10 H${lx+15} V60 H${lx-15} Z`),'#e8b56a',7));
  ell(-150,-150,80,70,'#e8b56a',9);ell(-200,-200,30,55,'#a8743a',7,-.4);ell(-100,-210,30,55,'#a8743a',7,.4);ell(-175,-160,10,12,'#111');ell(-125,-160,10,12,'#111');ell(-150,-120,18,12,'#111');ctx.restore()}
function microwave(x,y,t){fillStroke(P(`M${x} ${y} H${x+560} V${y+340} H${x} Z`),'#d8d8e0',10);const on=.6+.4*Math.sin(t*6);fillStroke(P(`M${x+30} ${y+30} H${x+400} V${y+310} H${x+30} Z`),`rgba(255,${200+on*40|0},90,${.7+on*.3})`,8);
  ell(x+215,y+250,90,22,'rgba(255,255,255,.4)');ctx.save();ctx.translate(x+215,y+200);ctx.scale(1,.35);ctx.rotate(t*2);fillStroke(P('M-80 0 A80 80 0 1 1 80 0 A80 80 0 1 1 -80 0'),'#fff',6);ctx.restore();
  fillStroke(P(`M${x+430} ${y+40} H${x+530} V${y+120} H${x+430} Z`),'#14141a',6);ctx.fillStyle='#4fd26a';ctx.font=`900 46px ${FONT2}`;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('0:'+String(30-Math.floor(t*2)%30).padStart(2,'0'),x+480,y+82)}
window.init=()=>{
 const S=i=>T.scenes[i].start,L=(i,re,n=0)=>{const ws=T.words.filter(w=>w.l===i&&re.test(w.w));return ws[n]?ws[n].s:S(i)};const lineEnd=i=>T.scenes[i].end;const E=i=>S(i)-.05;
 window.TOTAL=T.dur+1.2;
 const sleepT=(t)=>({t,expr:'neutral',blink:1});
 SHOTS=[
  // ---------- ХУК ----------
  {s:0,e:E(1),zoom:[1.0,1.08],draw:(t,u)=>{const t1=L(0,/^одеяло/i),t2=L(0,/^кровать/i),t3=L(0,/^руку/i);
    topBed(t,[{x:900,y:620,s:.42,rot:.25,sp:PJT,st:{expr:'shock',blink:0,pose:'shrug'}},{x:480,y:620,s:.48,rot:-.35,sp:PJL,st:{expr:'neutral',blink:1,pose:'arms'}}],[230,620,800]);zzz(420,500,t);
    [['ОДЕЯЛО',t1,300,420,'#5ce1e6'],['КРОВАТЬ',t2,560,330,'#ffde3a'],['РУКУ',t3,800,420,'#ff4d6d']].forEach(([s,ti,x,y,c])=>sticker(x,y,s,c,'#1b1b1b',pop(t,ti),[-.08,0,.08][[t1,t2,t3].indexOf(ti)],64))}},
  {s:E(1),e:E(2),zoom:[1.0,1.1],fx:540,fy:1100,draw:(t,u)=>{park(t);toon(330,1040,.55,LERA,{t,legs:1,walk:u*10,expr:'happy',pose:'point',look:1,blink:blink(t)});toon(760,1080,.55,TEMA,{t,legs:1,walk:u*6,expr:'tired',look:-.3,tilt:.15});sticker(540,420,'8:00 УТРА','#1b1b1b','#fff',pop(t,L(1,/^утром/i)),-.04,80);zzz(840,640,t)}},
  // ---------- НОЧЬ ----------
  {s:E(2),e:L(2,/^Лера/i)-.05,zoom:[1.0,1.06],fx:540,fy:900,draw:(t,u)=>{nightRoom(t);toon(540,1200,.85,PJT,{t,expr:'tired',look:-.6,blink:blink(t)});sticker(540,420,'СПИМ СО СВЕТОМ','#ffde3a','#1b1b1b',pop(t,L(2,/^светом/i)),-.04,64)}},
  {s:L(2,/^Лера/i)-.05,e:L(2,/^А$/)-.05,zoom:[1.0,1.1],draw:(t,u)=>{rays('#3a3a6a','#0d0d22',540,800,t);toon(540,1200,1.15,PJL,{t,expr:'scared',look:.5,blink:0,pose:'face',gk:clamp(u/.25)});sticker(540,420,'БОИТСЯ ТЕМНОТЫ','#1b1b1b','#fff',pop(t,L(2,/^темноты/i)),-.04,64)}},
  {s:L(2,/^А$/)-.05,e:E(3),zoom:[1.04,1.14],draw:(t,u)=>{rays('#ff7ab0','#c7235e',540,800,t);toon(540,1200,1.15,PJT,{t,expr:'scared',sweat:1,look:-.8,blink:0});sticker(540,420,'Я БОЮСЬ ЛЕРУ','#ff4f8b','#fff',pop(t,L(2,/^Леру/i)),.04,70)}},
  {s:E(3),e:E(4),zoom:[1.0,1.06],draw:(t,u)=>{const tb=L(3,/^будит/i);topBed(t,[{x:720,y:620,s:.5,sp:PJT,st:{expr:t>=tb?'shock':'neutral',blink:t>=tb?0:1}},{x:360,y:620,s:.5,sp:PJL,st:{expr:'neutral',blink:t>=tb?0:1,look:1,pose:t>=tb?'point':'idle'}}],[180,720,820]);if(t<tb)zzz(780,480,t)}},
  {s:E(4),e:E(5),zoom:[1.0,1.1],draw:(t,u)=>{nightRoom(t,.2);toon(540,1200,1.15,PJL,{t,expr:'worried',look:.4,lookY:-.2,talk:talkW(t,S(4),lineEnd(4)),blink:blink(t),tilt:.08});blanket(40,1720,1000);heartP(820,520,1.3)}},
  {s:E(5),e:E(6),zoom:[1.0,1.08],draw:(t,u)=>{nightRoom(t,.2);toon(540,1200,1.15,PJT,{t,expr:'tired',look:-.4,talk:talkW(t,S(5),lineEnd(5)),blink:0,tilt:-.06});blanket(40,1720,1000);sticker(540,420,'ДО УТРА?','#1b1b1b','#fff',pop(t,L(5,/^утра/i)),-.04,70)}},
  {s:E(6),e:E(7),zoom:[1.0,1.1],draw:(t,u)=>{rays('#ff7ab0','#c7235e',540,800,t);toon(540,1200,1.15,PJL,{t,expr:'annoyed',pose:'cross',look:.2,talk:talkW(t,S(6),lineEnd(6)),blink:blink(t,2)});sticker(540,420,'ПРОСТО ИНТЕРЕСНО!',LERA.col,'#fff',pop(t,L(6,/^интересно/i)),.04,64)}},
  {s:E(7),e:E(8),zoom:[1.0,1.12],draw:(t,u)=>{const th=L(7,/^обняла/i);rays('#ffb3d1','#ff4f8b',540,800,t);hearts(t,'rgba(255,255,255,.7)');const h=t>=th;
    toon(h?640:720,1230,1.0,PJT,{t,expr:h?'shock':'neutral',red:h?clamp((t-th)/1):0,sweat:h?1:0,blink:0,look:-.5});toon(h?420:330,1250,1.0,PJL,{t,expr:'happy',pose:h?'arms':'idle',gk:clamp((t-th)/.2),look:1,blink:1});
    if(h)sticker(540,420,'ЗАДЫХАЮСЬ','#e0141e','#fff',pop(t,L(7,/^задохнулся/i)),-.04,80)}},
  {s:E(8),e:E(9),zoom:[1.0,1.06],draw:(t,u)=>{const tb=L(8,/^одеяло/i),ts=L(8,/^захрапела/i);const k=eo(clamp((t-tb+.3)/.5));topBed(t,[{x:720,y:620,s:.5,sp:PJT,st:{expr:t>=ts?'annoyed':'tired',blink:0,sweat:1}},{x:360,y:620,s:.5,sp:PJL,st:{expr:'neutral',blink:1,talk:t>=ts?.4+.4*Math.abs(Math.sin(t*8)):0}}],[lerp(180,80,k),lerp(720,520,k),820]);
    if(t>=ts){sticker(360,380,'ХРРР!','#1b1b1b','#fff',pop(t,ts)*(1+.08*Math.sin(t*16)),-.08,80);sticker(700,1500,'КАЗАРМА','#4a6a3a','#fff',pop(t,L(8,/^казарма/i)),.05,70)}}},
  {s:E(9),e:E(10),zoom:[1.0,1.06],draw:(t,u)=>{const tl=L(9,/^ногу/i),te=L(9,/^краю/i);const k=eo(clamp((t-te+.6)/.6));topBed(t,[{x:lerp(720,880,k),y:620,s:.5,sp:PJT,st:{expr:t>=te?'shock':'annoyed',blink:0}},{x:lerp(360,520,k),y:620,s:.52,rot:t>=tl?-.35:0,sp:PJL,st:{expr:'neutral',blink:1}}],[180,720,820]);
    if(t>=te)sticker(760,1600,'КРАЙ!','#e0141e','#fff',pop(t,te),.06,80)}},
  {s:E(10),e:L(10,/^Вернулся/i)-.05,zoom:[1.0,1.08],draw:(t,u)=>{nightRoom(t,.35);toon(540,1200,1.1,PJT,{t,expr:'tired',pose:'phone',item:ITEM.glass,blink:blink(t)})}},
  {s:L(10,/^Вернулся/i)-.05,e:E(11),zoom:[1.0,1.08],draw:(t,u)=>{topBed(t,[{x:540,y:700,s:.6,rot:-.6,sp:PJL,st:{expr:'neutral',blink:1,pose:'arms'}}],null);zzz(480,560,t);stamp(540,1500,'ВСЯ КРОВАТЬ','#e0141e',clamp((t-L(10,/^развалилась/i))/.18),-.12,90)}},
  {s:E(11),e:E(12),zoom:[1.02,1.14],draw:(t,u)=>{rays('#9aa8c8','#4a5878',540,800,t);toon(540,1200,1.15,PJT,{t,expr:'tired',pose:'shrug',gk:clamp(u/.25),blink:blink(t)});sticker(540,420,'С КЕМ Я ЖИВУ?!','#1b1b1b','#fff',pop(t,L(11,/^живу/i)),-.04,72)}},
  {s:E(12),e:E(13),zoom:[1.0,1.06],draw:(t,u)=>{const tf=L(12,/^скинула/i);const k=eo(clamp((t-tf)/.4));topBed(t,[{x:lerp(860,1150,k),y:620,s:.46,rot:lerp(0,.6,k),sp:PJT,st:{expr:t>=tf?'shock':'tired',blink:0,pose:t>=tf?'shrug':'idle'}},{x:500,y:640,s:.58,rot:-.5,sp:PJL,st:{expr:'neutral',blink:1,pose:'arms'}}],null);
    if(t>=tf)starsRing(960,520,t,90);sticker(540,1600,'ДИКТАТОР!','#e0141e','#fff',pop(t,L(12,/^Диктатор/i)),-.04,90)}},
  {s:E(13),e:E(14),zoom:[1.0,1.12],fx:600,fy:700,draw:(t,u)=>{const tn=L(13,/^онемела/i);topBed(t,[{x:700,y:620,s:.55,sp:PJT,st:{expr:t>=tn?'worried':'tired',blink:0,pose:'arms',gk:1,sweat:t>=tn?1:0}},{x:330,y:640,s:.5,rot:.2,sp:PJL,st:{expr:'neutral',blink:1}}],[150,800,900]);
    if(t>=tn)sticker(330,350,'РУКА: 0%','#5ce1e6','#1b1b1b',pop(t,tn),-.06,64);if(t>=L(13,/^жалко/i))sticker(760,1500,'ЖАЛКО БУДИТЬ','#ff4f8b','#fff',pop(t,L(13,/^жалко/i)),.05,60)}},
  {s:E(14),e:L(14,/^Лера/i)-.05,zoom:[1.0,1.1],draw:(t,u)=>{ctx.fillStyle='#2a2a55';ctx.fillRect(0,0,W,H);microwave(260,700,t);sticker(540,420,'ДЗЫНЬ!','#ffde3a','#1b1b1b',pop(t,L(14,/^микроволновка/i)),-.06,90)}},
  {s:L(14,/^Лера/i)-.05,e:E(15),zoom:[1.0,1.1],draw:(t,u)=>{rays('#ffb066','#c75a10',540,800,t);toon(540,1200,1.15,PJL,{t,expr:'happy',pose:'self',item:ITEM.icecream,talk:chew(t),blink:blink(t)});sticker(540,420,'НОЧНОЙ ЖОР','#1b1b1b','#ffde3a',pop(t,L(14,/^ест/i)),-.04,70)}},
  {s:E(15),e:E(16),zoom:[1.0,1.12],draw:(t,u)=>{rays('#7ddc6a','#1f7a3a',540,800,t);toon(540,1200,1.15,PJL,{t,expr:'neutral',pose:'self',item:ITEM.carrot,talk:chew(t),blink:blink(t)});sticker(540,420,'ХРУМ-ХРУМ','#ff8a1f','#fff',pop(t,L(15,/^хрум/i))*(1+.06*Math.sin(t*20)),-.05,80);sticker(780,600,'МОРКОВКА','#4fd26a','#fff',pop(t,L(15,/^Морковка/i)),.06,56)}},
  {s:E(16),e:E(17),zoom:[1.0,1.12],draw:(t,u)=>{rays('#ff5a46','#a50d12',540,800,t);toon(540,1260,1.0,PJL,{t,expr:'angry',vein:1,pose:'phone',item:ITEM.phone,talk:talkW(t,S(16),lineEnd(16)),blink:0});
    if(t>=L(16,/^лайкнул/i))phoneUI(800,620,.45,t,()=>{ctx.fillStyle='#ddd';ctx.fillRect(-235,-470,470,700);ell(0,-200,120,140,'#f2c9a5',8);ctx.fillStyle='#1b1b1b';ctx.font=`900 60px ${FONT}`;ctx.textAlign='center';ctx.fillText('БЫВШАЯ',0,330);heartP(-120,420,1.4,'#e0141e')})}},
  {s:E(17),e:E(18),zoom:[1.0,1.14],draw:(t,u)=>{rays('#ffde3a','#ff6a00',540,800,t);toon(540,1200,1.15,PJT,{t,expr:'shock',pose:'shrug',gk:clamp(u/.2),talk:talkW(t,S(17),lineEnd(17)),blink:0});sticker(540,420,'ЕМУ 2 ГОДА!','#1b1b1b','#fff',pop(t,L(17,/^два/i)),-.04,80)}},
  {s:E(18),e:L(18,/^Лера/i)-.05,zoom:[1.0,1.08],draw:(t,u)=>{const tc=L(18,/^написал/i);rays('#b8c0d8','#5a6688',540,800,t);if(t<tc){toon(540,1200,1.15,PJL,{t,expr:'cry',tears:1,blink:0});sticker(540,420,'СЛЁЗЫ','#5ce1e6','#1b1b1b',pop(t,L(18,/^слёзы/i)),-.04,80)}
    else{phoneUI(540,880,1.1,t,()=>{ctx.fillStyle='#ddd';ctx.fillRect(-235,-470,470,400);ell(0,-280,100,120,'#f2c9a5',8);chatBubble(0,40,'Тёма:','фу, ну и фотка',pop(t,tc+.1),'#2f5fd8');ctx.fillStyle='#1b1b1b';ctx.font=`900 40px ${FONT}`;ctx.textAlign='center';ctx.fillText('ЛАЙК УБРАН',0,250)})}}},
  {s:L(18,/^Лера/i)-.05,e:L(18,/^А$/)-.05,zoom:[1.0,1.1],draw:(t,u)=>{rays('#ffb3d1','#ff4f8b',540,800,t);hearts(t,'rgba(255,255,255,.7)');toon(540,1200,1.15,PJL,{t,expr:'happy',pose:'fist',blink:blink(t)});sticker(540,420,'СЧАСТЛИВА','#ff4f8b','#fff',pop(t,L(18,/^счастлива/i)),-.04,80)}},
  {s:L(18,/^А$/)-.05,e:E(19),zoom:[1.0,1.08],draw:(t,u)=>{nightRoom(t,.45);toon(540,1200,1.15,PJT,{t,expr:'smirk',pose:'phone',item:ITEM.phone,look:.5,blink:blink(t)});sticker(540,420,'КОММЕНТ УДАЛЁН','#1b1b1b','#4fd26a',pop(t,L(18,/^удалил/i)),.04,64)}},
  {s:E(19),e:E(20),zoom:[1.0,1.1],draw:(t,u)=>{const tr=L(19,/^будильник/i);rays('#ffde3a','#ff6a00',540,800,t);clockProp(540,900,2.2,t,'08:00',t>=tr?1:0);if(t>=tr){speedLines(540,900,t)}sticker(540,420,'5 МИНУТ СНА','#1b1b1b','#fff',pop(t,S(19)+.1),-.04,70)}},
  {s:E(20),e:E(21),zoom:[1.0,1.1],draw:(t,u)=>{rays('#ffde3a','#ff9a1f',540,800,t);toon(540,1200,1.15,LERA,{t,expr:'happy',pose:'point',talk:talkW(t,S(20),lineEnd(20)),blink:blink(t)});sticker(540,420,'В ПАРК!','#4fd26a','#fff',pop(t,L(20,/^парк/i)),.04,90)}},
  {s:E(21),e:L(21,/^Она$/i)-.05,zoom:[1.0,1.08],fx:540,fy:1200,draw:(t,u)=>{park(t);plaid(180,1350,720,330);toon(380,1300,.6,LERA,{t,expr:'happy',item:ITEM.icecream,pose:'self',look:.5,blink:blink(t)});toon(720,1300,.6,TEMA,{t,expr:'tired',item:ITEM.icecream,pose:'self',look:-.3,tilt:.1})}},
  {s:L(21,/^Она$/i)-.05,e:E(22),zoom:[1.0,1.06],fx:540,fy:1200,draw:(t,u)=>{park(t);plaid(180,1350,720,330);dog(260,1250,.7,t);toon(200,1050,.5,LERA,{t,legs:1,expr:'happy',pose:'point',look:-.5,blink:blink(t)});
    const to=L(21,/^отрубился/i);ctx.save();ctx.translate(640,1500);ctx.rotate(t>=to?1.45:0);toon(0,t>=to?0:-180,.55,TEMA,{t,expr:t>=to?'neutral':'tired',blink:t>=to?1:0});ctx.restore();if(t>=to){zzz(700,1300,t);sticker(700,560,'ОТРУБИЛСЯ','#1b1b1b','#fff',pop(t,to),.04,70)}}},
  {s:E(22),e:E(23),zoom:[1.0,1.1],draw:(t,u)=>{const th=L(22,/^обняла/i);rays('#ffc6e0','#ff7ab0',540,800,t);hearts(t*.5,'rgba(255,255,255,.7)');toon(660,1250,1.0,TEMA,{t,expr:'neutral',blink:1,tilt:-.1});
    toon(t>=th?440:300,1270,1.0,LERA,{t,expr:t>=th?'happy':'neutral',pose:t>=th?'arms':'idle',gk:clamp((t-th)/.3),blink:t>=th?1:blink(t),look:1,tilt:t>=th?.12:0});zzz(760,600,t)}},
  {s:E(23),e:E(24),zoom:[1.0,1.08],draw:(t,u)=>{rays('#ffb3d1','#ff4f8b',540,800,t);hearts(t*.5,'rgba(255,255,255,.7)');toon(690,1330,.95,TEMA,{t,expr:'smirk',talk:talkW(t,S(23),lineEnd(23)),blink:blink(t),look:-.6});toon(380,1350,.95,LERA,{t,expr:'happy',look:1,blink:blink(t,1),tilt:.12});
    sticker(540,320,'КОРОЧЕ ГОВОРЯ','#e0141e','#fff',pop(t,S(23)+.05),-.04,80);bigText(540,490,'ЛЮБОВЬ — ОНА ТАКАЯ','#ffde3a',pop(t,L(23,/^любовь/i),.35),-.05,74)}},
  {s:E(24),e:99,zoom:[1.0,1.06],draw:(t,u)=>{const tc=L(24,/^Пиши/i);rays('#ffde3a','#ff6a00',540,800,t);toon(540,1330,1.1,TEMA,{t,expr:'happy',pose:t>=tc?'point':'shrug',gk:clamp(u/.25),talk:talkW(t,S(24),lineEnd(24)),blink:blink(t)});
    sticker(540,330,'ПРО КАКУЮ СИТУАЦИЮ?',TEMA.col,'#fff',pop(t,S(24)+.1),-.04,64);
    if(t>=tc){const k=pop(t,tc);sticker(540,500,'ПИШИ В КОММЕНТАХ','#e0141e','#fff',k,.03,70);const b=Math.sin(t*8)*18;ctx.save();ctx.translate(540,1560+b);ctx.scale(k,k);fillStroke(P('M-45 -160 H45 V0 H110 L0 130 L-110 0 H-45 Z'),'#ffde3a',12);ctx.restore()}}}];
 window.EVENTS={stamp:[L(12,/^скинула/i)]};
};
