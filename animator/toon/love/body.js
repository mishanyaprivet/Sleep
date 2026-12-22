// ===== «Короче говоря, любовь — она такая» — детальный стиль v3 =====
const TP=PSP.TEMA,LP=Object.assign({},PSP.LERA,{shorts:1}),TPJ=Object.assign({},PSP.TEMA,{col:'#7c5cff',colL:'#a58cff',colD:'#3e2aa0',pants:'#5a3ad0'}),TD=Object.assign({},PSP.TEMA,{pants:'#34416a'});
window.HLW=/^(ЛЕРА|ЛЕРУ|ОДЕЯЛО|КРОВАТЬ|РУКУ|ПАРК|ЛЮБИШЬ|ЛЮБЛЮ|БЫВШЕЙ|ДИКТАТОР|ЛЮБОВЬ|МОРКОВКА|БУДИЛЬНИК|ПОЛ|КАЗАРМА|СОБАЧКУ|ОТРУБИЛСЯ|ОБНЯЛА)/i;
const blink=(t,seed=0)=>{const p=(t+seed)%3.1;return p<.12?Math.sin(p/.12*Math.PI):0};
const chew=t=>.25+.35*Math.abs(Math.sin(t*14));
const RIMT='#7fe8ff',RIML='#ffc8ec';
const sleepS={expr:'sleepy',blink:0};
function inBed(t,people,dim=0){bedroomD(t,dim);litChar(()=>people.forEach(p=>proChar(p.x,p.y,p.s,p.sp,Object.assign({t},p.st))),'#ffffff');bedFront(120,1230,840,t)}
window.PILLSKIP=[/^ОДЕЯЛО$/,/^КРОВАТЬ$/,/^РУКУ$/,/СПИМ СО СВЕТОМ/,/БОИТСЯ ТЕМНОТЫ/,/БОЮСЬ ЛЕРУ/,/ДО УТРА/,/ПРОСТО ИНТЕРЕСНО/,/ЗАДЫХАЮСЬ/,/КАЗАРМА/,/НА КРАЮ/,/С КЕМ Я ЖИВУ/,/ДИКТАТОР, А НЕ/,/БУДИТЬ ЖАЛКО/,/ХРУМ/,/ЛАЙК У БЫВШЕЙ/,/2 ГОДА/,/^СЛЁЗЫ$/,/СЧАСТЛИВА/,/КОММЕНТ УДАЛЁН/,/ОБЕЩАЛ В ПАРК/,/ОТРУБИЛСЯ/];
window.init=()=>{
 const S=i=>T.scenes[i].start,L=(i,re,n=0)=>{const ws=T.words.filter(w=>w.l===i&&re.test(w.w));return ws[n]?ws[n].s:S(i)};const lE=i=>T.scenes[i].end;const E=i=>S(i)-.05;
 window.TOTAL=T.dur+1.2;
 const top=()=>header('ДЕВУШКА ОТЖАЛА У МЕНЯ','ВСЁ ЗА ОДНУ НОЧЬ');
 SHOTS=[
  // ---------- ХУК ----------
  {s:0,e:E(1),zoom:[1.0,1.06],draw:(t,u)=>{const t1=L(0,/^одеяло/i),t2=L(0,/^кровать/i),t3=L(0,/^руку/i);
    bedTopD(t,[{x:900,y:470,s:.33,rot:.45,sp:TPJ,st:{expr:'bulge',sweat:1,arms:{r:{x:600,y:200,pose:'open'}}}},{x:480,y:420,s:.4,rot:-.35,sp:LP,st:Object.assign({arms:{l:{x:-620,y:100},r:{x:640,y:250}}},sleepS)}],[200,640,900]);top();
    pill(230,420,'ОДЕЯЛО',pop(t,t1),'#1d2450','#7fe8ff',48);pill(540,420,'КРОВАТЬ',pop(t,t2),'#1d2450','#ffde3a',48);pill(850,420,'РУКУ',pop(t,t3),'#1d2450','#ff8ab5',48)}},
  {s:E(1),e:E(2),zoom:[1.0,1.06],draw:(t,u)=>{parkD(t);litChar(()=>{proChar(lerp(300,360,u),760,.42,LP,{t,legs:1,walk:t*9,expr:'joy',look:1,arms:{r:{x:620,y:260,pose:'open'}}});proChar(lerp(700,760,u),790,.42,TD,{t,legs:1,walk:t*5,expr:'sleepy',tilt:.15,arms:{l:{x:-520,y:300}}})},'#ffffff');zzz(820,560,t);top();pill(540,440,'8:00 УТРА',pop(t,L(1,/^утром/i)),'#1d2450','#fff',54)}},
  // ---------- НОЧЬ ----------
  {s:E(2),e:L(2,/^Лера/i)-.05,zoom:[1.0,1.08],fx:300,fy:1000,draw:(t,u)=>{inBed(t,[{x:400,y:820,s:.62,sp:LP,st:{expr:'smirk',blink:blink(t)}},{x:720,y:820,s:.62,sp:TPJ,st:{expr:'sleepy',look:-.5}}]);pill(540,330,'СПИМ СО СВЕТОМ',pop(t,L(2,/^светом/i)),'#1d2450','#ffde3a',50)}},
  {s:L(2,/^Лера/i)-.05,e:L(2,/^А$/)-.05,zoom:[1.0,1.12],draw:(t,u)=>{bedroomD(t,.55);bust(LP,{t,expr:'bulge',look:.5,blink:0,arms:{l:{x:-170,y:-120,pose:'open'},r:{x:170,y:-120,pose:'open'}}},RIML);pill(540,330,'БОИТСЯ ТЕМНОТЫ',pop(t,L(2,/^темноты/i)),'#1d2450','#fff',50)}},
  {s:L(2,/^А$/)-.05,e:E(3),zoom:[1.04,1.14],draw:(t,u)=>{bedroomD(t,.2);bust(TPJ,{t,expr:'worried',sweat:1,look:-.8,blink:0,arms:{r:{x:120,y:200,pose:'fist'}}},RIMT);pill(540,330,'А Я БОЮСЬ ЛЕРУ',pop(t,L(2,/^Леру/i)),'#b81f58','#fff',54)}},
  {s:E(3),e:E(4),zoom:[1.0,1.06],draw:(t,u)=>{const tb=L(3,/^будит/i);bedTopD(t,[{x:740,y:420,s:.36,sp:TPJ,st:{expr:t>=tb?'bulge':'sleepy'}},{x:360,y:420,s:.36,sp:LP,st:{expr:'smug',look:1,arms:t>=tb?{r:{x:700,y:300,pose:'point'}}:{}}}],[170,740,800]);if(t<tb)zzz(800,300,t)}},
  {s:E(4),e:E(5),zoom:[1.0,1.1],draw:(t,u)=>{inBed(t,[{x:540,y:800,s:1.0,sp:LP,st:{expr:'worried',look:.4,lookY:-.2,talk:talkA(t,S(4),lE(4)),blink:blink(t),tilt:.08,arms:{r:{x:110,y:240,pose:'open'}}}}]);heartP(880,420,1.3)}},
  {s:E(5),e:E(6),zoom:[1.0,1.08],draw:(t,u)=>{inBed(t,[{x:540,y:800,s:1.0,sp:TPJ,st:{expr:'sleepy',look:-.4,talk:talkA(t,S(5),lE(5)),tilt:-.08}}]);pill(540,330,'ДО УТРА?',pop(t,L(5,/^утра/i)),'#1d2450','#fff',54)}},
  {s:E(6),e:E(7),zoom:[1.0,1.1],draw:(t,u)=>{inBed(t,[{x:540,y:800,s:1.0,sp:LP,st:{expr:'pout',look:.2,talk:talkA(t,S(6),lE(6))*.6,blink:blink(t,2),arms:{l:{x:-120,y:700},r:{x:120,y:700}}}}]);pill(540,330,'МНЕ ПРОСТО ИНТЕРЕСНО!',pop(t,L(6,/^интересно/i)),'#b81f58','#fff',46)}},
  {s:E(7),e:E(8),zoom:[1.0,1.1],draw:(t,u)=>{const th=L(7,/^обняла/i),h=t>=th;bedroomD(t);hearts(t,'rgba(255,255,255,.5)');
    litChar(()=>{proChar(h?640:720,820,.85,TPJ,{t,expr:h?'squish':'neutral',red:h?clamp((t-th)/1):0,sweat:h?1:0,blink:0,look:-.5,tilt:h?.08:0});proChar(h?400:300,840,.85,LP,{t,expr:h?'kissy':'joy',look:1,tilt:h?.16:0,arms:h?{r:{x:620,y:330,pose:'open'},l:{x:-150,y:700}}:{}})},'#ffffff');bedFront(60,1360,960,t);
    if(h)pill(540,330,'ЗАДЫХАЮСЬ',pop(t,L(7,/^задохнулся/i)),'#e0141e','#fff',56)}},
  {s:E(8),e:E(9),zoom:[1.0,1.06],draw:(t,u)=>{const tb=L(8,/^одеяло/i),ts=L(8,/^захрапела/i);const k=eo(clamp((t-tb+.3)/.5));bedTopD(t,[{x:740,y:420,s:.36,sp:TPJ,st:{expr:t>=ts?'angry':'tired',blink:0,sweat:1,vein:1,arms:{r:{x:500,y:900,pose:'fist'}}}},{x:340,y:420,s:.36,sp:LP,st:{expr:'sleepy',talk:t>=ts?.3+.3*Math.abs(Math.sin(t*8)):0}}],[lerp(170,60,k),lerp(740,520,k),800]);
    if(t>=ts){pill(340,330,'ХРРР!',pop(t,ts)*(1+.06*Math.sin(t*16)),'#1d2450','#fff',60);pill(720,1560,'КАК КАЗАРМА',pop(t,L(8,/^казарма/i)),'#3a5a2a','#fff',50)}}},
  {s:E(9),e:E(10),zoom:[1.0,1.06],draw:(t,u)=>{const tl=L(9,/^ногу/i),te=L(9,/^краю/i);const k=eo(clamp((t-te+.6)/.6));bedTopD(t,[{x:lerp(740,880,k),y:430,s:.34,rot:k*.15,sp:TPJ,st:{expr:t>=te?'bulge':'angry',blink:0}},{x:lerp(340,520,k),y:420,s:.38,rot:t>=tl?-.35:0,sp:LP,st:Object.assign({walk:t>=tl?1.2:null},sleepS)}],null);if(t>=te)pill(760,1560,'Я НА КРАЮ!',pop(t,te),'#e0141e','#fff',54)}},
  {s:E(10),e:L(10,/^Вернулся/i)-.05,zoom:[1.0,1.08],draw:(t,u)=>{kitchenD(t);bust(TPJ,{t,expr:'sleepy',arms:{r:{x:200,y:300,pose:'grip',item:'glass'}}},RIMT)}},
  {s:L(10,/^Вернулся/i)-.05,e:E(11),zoom:[1.0,1.08],draw:(t,u)=>{bedTopD(t,[{x:560,y:520,s:.44,rot:-.5,sp:LP,st:Object.assign({walk:1.5,arms:{l:{x:-700,y:150},r:{x:700,y:350}}},sleepS)}],null);zzz(480,400,t);stamp(540,1550,'ВСЯ КРОВАТЬ','#e0141e',clamp((t-L(10,/^развалилась/i))/.18),-.12,90)}},
  {s:E(11),e:E(12),zoom:[1.02,1.14],draw:(t,u)=>{kitchenD(t);bust(TPJ,{t,expr:'tired',blink:blink(t),arms:{r:{x:30,y:160,pose:'open'}}},RIMT);pill(540,330,'С КЕМ Я ЖИВУ?!',pop(t,L(11,/^живу/i)),'#1d2450','#fff',56)}},
  {s:E(12),e:E(13),zoom:[1.0,1.06],draw:(t,u)=>{const tf=L(12,/^скинула/i);const k=eo(clamp((t-tf)/.4));bedTopD(t,[{x:lerp(880,1160,k),y:lerp(450,650,k),s:.32,rot:lerp(.1,.9,k),sp:TPJ,st:{expr:t>=tf?'dead':'tired',blink:0,arms:t>=tf?{l:{x:-500,y:-100},r:{x:500,y:-100}}:{}}},{x:520,y:480,s:.42,rot:-.4,sp:LP,st:Object.assign({walk:1.4,arms:{r:{x:720,y:300,pose:'open'}}},sleepS)}],null);
    if(t>=tf)starsRing(980,560,t,80);pill(540,1560,'ДИКТАТОР, А НЕ ДЕВУШКА!',pop(t,L(12,/^Диктатор/i)),'#e0141e','#fff',46)}},
  {s:E(13),e:E(14),zoom:[1.0,1.12],fx:620,fy:600,draw:(t,u)=>{const tn=L(13,/^онемела/i);bedTopD(t,[{x:720,y:420,s:.38,sp:TPJ,st:{expr:t>=tn?'bulge':'tired',blink:0,sweat:t>=tn?1:0,arms:{l:{x:-650,y:500}}}},{x:400,y:470,s:.36,rot:.3,sp:LP,st:sleepS}],[150,800,860]);
    if(t>=tn){ctx.save();ctx.globalAlpha=.6;pill(330,330,'РУКА: 0%',pop(t,tn),'#1d2450','#7fe8ff',54);ctx.restore()}if(t>=L(13,/^жалко/i))pill(740,1560,'А БУДИТЬ ЖАЛКО',pop(t,L(13,/^жалко/i)),'#b81f58','#fff',46)}},
  {s:E(14),e:L(14,/^Лера/i)-.05,zoom:[1.0,1.1],draw:(t,u)=>{kitchenD(t);microwave(260,860,t);pill(540,420,'ДЗЫНЬ!',pop(t,L(14,/^микроволновка/i)),'#1d2450','#ffde3a',64)}},
  {s:L(14,/^Лера/i)-.05,e:E(15),zoom:[1.0,1.1],draw:(t,u)=>{kitchenD(t);bust(LP,{t,expr:'joy',talk:chew(t),arms:{r:{x:160,y:330,pose:'grip',item:'icecream'}}},RIML);pill(540,330,'НОЧНОЙ ЖОР',pop(t,L(14,/^ест/i)),'#1d2450','#ffde3a',56)}},
  {s:E(15),e:E(16),zoom:[1.0,1.12],draw:(t,u)=>{kitchenD(t);bust(LP,{t,expr:'smug',talk:chew(t),blink:blink(t),arms:{r:{x:150,y:330,pose:'grip',item:'carrot'}}},RIML);pill(540,330,'ХРУМ-ХРУМ',pop(t,L(15,/^хрум/i))*(1+.05*Math.sin(t*20)),'#c85a0a','#fff',60)}},
  {s:E(16),e:E(17),zoom:[1.0,1.12],draw:(t,u)=>{bedroomD(t,.3);bust(LP,{t,expr:'angry',vein:1,talk:talkA(t,S(16),lE(16)),blink:0,arms:{r:{x:230,y:360,pose:'grip',item:'phone'},l:{x:-200,y:700}}},RIML);if(t>=L(16,/^лайкнул/i))pill(540,330,'ЛАЙК У БЫВШЕЙ?!',pop(t,L(16,/^лайкнул/i)),'#e0141e','#fff',56)}},
  {s:E(17),e:E(18),zoom:[1.0,1.14],draw:(t,u)=>{bedroomD(t,.3);bust(TPJ,{t,expr:'bulge',talk:talkA(t,S(17),lE(17)),blink:0,arms:{l:{x:-560,y:420,pose:'open'},r:{x:560,y:420,pose:'open'}}},RIMT);pill(540,330,'ЕМУ 2 ГОДА!',pop(t,L(17,/^два/i)),'#1d2450','#ffde3a',60)}},
  {s:E(18),e:L(18,/^написал/i)-.05,zoom:[1.0,1.08],draw:(t,u)=>{bedroomD(t,.35);bust(LP,{t,expr:'cry2',tears:1,blink:0,arms:{r:{x:120,y:150,pose:'open'}}},RIML);pill(540,330,'СЛЁЗЫ',pop(t,L(18,/^слёзы/i)),'#1d2450','#7fe8ff',60)}},
  {s:L(18,/^написал/i)-.05,e:L(18,/^Лера/i)-.05,zoom:[1.0,1.05],draw:(t,u)=>{bedroomD(t,.5);proPhone(t,TPJ,'Бывшая',[['новое фото ✨',1],['Тёма: фу, ну и фотка',(t-L(18,/^написал/i)-.15)/.25]],{time:'03:12'})}},
  {s:L(18,/^Лера/i)-.05,e:L(18,/^А$/)-.05,zoom:[1.0,1.1],draw:(t,u)=>{bedroomD(t);hearts(t,'rgba(255,255,255,.6)');bust(LP,{t,expr:'joy',arms:{l:{x:-380,y:-150,pose:'fist'},r:{x:380,y:-150,pose:'fist'}}},RIML);pill(540,330,'ЛЕРА СЧАСТЛИВА',pop(t,L(18,/^счастлива/i)),'#b81f58','#fff',54)}},
  {s:L(18,/^А$/)-.05,e:E(19),zoom:[1.0,1.08],draw:(t,u)=>{bedroomD(t,.6);bust(TPJ,{t,expr:'smug',look:.5,arms:{r:{x:200,y:330,pose:'grip',item:'phone'}}},RIMT);pill(540,330,'КОММЕНТ УДАЛЁН',pop(t,L(18,/^удалил/i)),'#1d2450','#7dff8a',54)}},
  {s:E(19),e:E(20),zoom:[1.0,1.1],draw:(t,u)=>{const tr=L(19,/^будильник/i);bedroomD(t);nightstand(290,1150,500,400,t);clockProp(540,1050,1.6,t,'08:00',t>=tr?1:0);pill(540,420,'5 МИНУТ СНА',pop(t,S(19)+.1),'#1d2450','#fff',56)}},
  {s:E(20),e:E(21),zoom:[1.0,1.1],draw:(t,u)=>{inBed(t,[{x:540,y:800,s:1.0,sp:LP,st:{expr:'joy',talk:talkA(t,S(20),lE(20)),arms:{r:{x:560,y:200,pose:'point'}}}}]);pill(540,330,'ТЫ ОБЕЩАЛ В ПАРК!',pop(t,L(20,/^парк/i)),'#2a8a3a','#fff',52)}},
  {s:E(21),e:L(21,/^Она$/i)-.05,zoom:[1.0,1.08],draw:(t,u)=>{parkD(t);plaidD(140,1330,780,330);litChar(()=>{proChar(340,1020,.56,LP,{t,expr:'joy',look:.6,arms:{r:{x:200,y:330,pose:'grip',item:'icecream'}}});proChar(740,1040,.56,TD,{t,expr:'sleepy',tilt:.1,arms:{l:{x:-200,y:330,pose:'grip',item:'icecream'}}})},'#ffffff')}},
  {s:L(21,/^Она$/i)-.05,e:E(22),zoom:[1.0,1.06],draw:(t,u)=>{const to=L(21,/^отрубился/i);parkD(t);plaidD(380,1330,640,330);litChar(()=>{proChar(260,820,.42,LP,{t,legs:1,expr:'joy',look:-.4,arms:{l:{x:-250,y:1300,pose:'open'}}});ctx.save();ctx.translate(720,1360);ctx.rotate(t>=to?1.4:0);proChar(0,t>=to?-120:-380,.5,TD,{t,legs:1,expr:t>=to?'sleepy':'tired',blink:0});ctx.restore()},'#ffffff');dogD(250,1720,.85,t);
    if(t>=to){zzz(760,1180,t);pill(760,330,'ОТРУБИЛСЯ',pop(t,to),'#1d2450','#fff',56)}}},
  {s:E(22),e:E(23),zoom:[1.0,1.1],draw:(t,u)=>{const th=L(22,/^обняла/i),h=t>=th;parkD(t);plaidD(60,1300,960,500);hearts(t*.5,'rgba(255,255,255,.6)');
    litChar(()=>{proChar(680,860,.82,TD,{t,expr:'sleepy',tilt:-.12});proChar(h?450:330,880,.82,LP,{t,expr:h?'kissy':'neutral',blink:h?0:blink(t),look:1,tilt:h?.14:0,arms:h?{r:{x:560,y:300,pose:'open'},l:{x:-120,y:700}}:{}})},'#ffffff');zzz(780,560,t)}},
  {s:E(23),e:E(24),zoom:[1.0,1.08],draw:(t,u)=>{parkD(t);hearts(t*.5,'rgba(255,255,255,.6)');litChar(()=>{proChar(700,900,.82,TD,{t,expr:'smirk',talk:talkA(t,S(23),lE(23)),blink:blink(t),look:-.6,arms:{l:{x:-280,y:300}}});proChar(380,910,.82,LP,{t,expr:'joy',look:1,tilt:.12,arms:{r:{x:300,y:300}}})},'#ffffff');
    header('КОРОЧЕ ГОВОРЯ','ЛЮБОВЬ — ОНА ТАКАЯ','#ffde3a',260)}},
  {s:E(24),e:99,zoom:[1.0,1.06],draw:(t,u)=>{const tc=L(24,/^Пиши/i);parkD(t);bust(TD,{t,expr:'joy',talk:talkA(t,S(24),lE(24)),arms:t>=tc?{r:{x:200,y:1100,pose:'point'}}:{}},RIMT,540,800);
    pill(540,300,'ПРО КАКУЮ СИТУАЦИЮ?',pop(t,S(24)+.1),'#1d2450','#fff',52);if(t>=tc)pill(540,420,'ПИШИ В КОММЕНТАХ ↓',pop(t,tc),'#e0141e','#fff',56)}}];
 window.EVENTS={stamp:[L(12,/^скинула/i)]};
};
