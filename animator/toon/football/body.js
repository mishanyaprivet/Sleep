// ===== «Короче говоря, я решил сыграть в футбол» — детальный стиль v3 =====
const TP=Object.assign({},PSP.TEMA,{pants:'#34416a'}),KO=Object.assign({},PSP.KOLYA,{pants:'#1b1b24',rim:'#ffe08a'}),SE=Object.assign({},PSP.SERGA,{pants:'#1b1b24',rim:'#ff9a7a'}),TG=Object.assign({},PSP.TEMA,{top:'jersey',col:'#e8262c',colL:'#ff6a5a',colD:'#7a0a0a',num:'1',glove:'#ffde3a',pants:'#1b1b24'});
window.HLW=/^(ФУТБОЛ|ЛЕГЕНДОЙ|ФИФА|ДОТУ|ТАНКИ|МАМЕ|СЛОМАЙ|ПОСЛЕДНИМ|СОТКУ|ЛИЦОМ|ЗАБИЛИ|КРИВОНОГИЕ|ДЕНЕГ|РУКОЙ|ПЕНАЛЬТИ|АСФАЛЬТЕ|ПРОМАЗАЛ|ЛОВЛЮ|ПОБЕДИЛИ|БУФФОН|НОГУ|ПРАВА)/i;
const blink=(t,seed=0)=>{const p=(t+seed)%3.1;return p<.12?Math.sin(p/.12*Math.PI):0};
const RIMT='#7fe8ff',RIMK='#ffe08a',RIMS='#ff9a7a';
const UP={l:{x:-380,y:-150,pose:'fist'},r:{x:380,y:-150,pose:'fist'}},SHRUG={l:{x:-560,y:420,pose:'open'},r:{x:560,y:420,pose:'open'}},CATCH={l:{x:-260,y:260,pose:'open'},r:{x:260,y:260,pose:'open'}},HANDS_HEAD={l:{x:-170,y:-220,pose:'open'},r:{x:170,y:-220,pose:'open'}};
function yardBg(t,goal=true){blurScene(()=>yardD(t,{goal}),3)}
function full(people,rim='#ffffff'){litChar(()=>people.forEach(p=>{ctx.save();ctx.translate(p.x,p.y);ctx.rotate(p.rot||0);proChar(0,0,p.s,p.sp,Object.assign({legs:1},p.st));ctx.restore()}),rim)}
window.PILLSKIP=[/ЛЕГЕНДА ДВОРА/,/КАРЬЕРА В ФИФА/,/^ДОТА\?$/,/^ТАНКИ\?$/,/ТАК МОЖНО/,/МИНУТ ПОИСКОВ/,/ЗВОНЮ МАМЕ/,/НЕ СЛОМАЙ/,/МНЕ 22/,/НА КОНУ/,/^НОГОЙ/,/^РУКОЙ/,/^ЛИЦОМ/,/КРИВОНОГИЕ/,/ДЕНЕГ/,/ЗА ВАС ИГРАЮ/,/^ПЕНАЛЬТИ$/,/В УГОЛ/,/^АСФАЛЬТ$/,/ПЕРЕХОТЕЛ/,/РЕПУТАЦИЯ/,/^ШТРАФНОЙ$/,/МЯЧ ЛЕТИТ/,/ПОЙМАЛ/,/^ПОБЕДА!$/,/КАК БУФФОН/];
window.init=()=>{
 const S=i=>T.scenes[i].start,L=(i,re,n=0)=>{const ws=T.words.filter(w=>w.l===i&&re.test(w.w));return ws[n]?ws[n].s:S(i)};const lE=i=>T.scenes[i].end;const E=i=>S(i)-.05;
 window.TOTAL=T.dur+1.2;const tNa=L(1,/^на$/i);
 const top=()=>header('ПАЦАНЫ ПОЗВАЛИ МЕНЯ','НА ФУТБОЛ','#7dff8a');
 SHOTS=[
  // ---------- ХУК ----------
  {s:0,e:E(1),zoom:[1.0,1.06],fx:540,fy:1100,draw:(t,u)=>{yardD(t);const by=1720-Math.abs(Math.sin(u*7))*300;ell(540,1800,60,16,'rgba(0,0,0,.3)');
    full([{x:290,y:700,s:.4,sp:KO,st:{t,expr:'joy',look:.4,arms:{r:{x:420,y:-200,pose:'open',r:Math.sin(t*10)*.3}}}},{x:790,y:690,s:.41,sp:SE,st:{t,expr:'smug',look:-.4,blink:blink(t,1),arms:{l:{x:-420,y:-200,pose:'open',r:Math.sin(t*10+1)*.3}}}}]);soccer(540,by,.8,t);top()}},
  {s:E(1),e:tNa-.05,zoom:[1.0,1.12],draw:(t,u)=>{yardBg(t);speedLines(540,800,t,'rgba(255,255,255,.45)');bust(TG,{t,expr:'smug',arms:UP},RIMT);pill(540,330,'ЛЕГЕНДА ДВОРА',pop(t,L(1,/^легендой/i)),'#e0141e','#ffde3a',60)}},
  {s:tNa-.05,e:E(2),zoom:[1.04,1.1],draw:(t,u)=>{yardBg(t);ctx.fillStyle='rgba(30,40,80,.35)';ctx.fillRect(0,0,W,H);bust(TG,{t,expr:'cry2',bandage:1,tears:1,arms:{r:{x:120,y:900}}},RIMT);stamp(540,360,'5 МИНУТ','#e0141e',clamp((t-L(1,/^пять/i))/.18),-.12,100)}},
  // ---------- ДОМА ----------
  {s:E(2),e:E(3),zoom:[1.0,1.1],draw:(t,u)=>{homeD(t);ctx.save();ctx.translate(540,900);ctx.rotate(-.02);fillStroke(P('M-470 -300 H470 V300 H-470 Z'),'#16161e',14);fifaScreen(-440,-270,880,540,t);ctx.restore();fillStroke(P('M-40 1210 H1120 V1260 H-40 Z'),'#c08a4a',6);
    pill(540,420,'КАРЬЕРА В ФИФА',pop(t,L(2,/^ФИФА/i)),'#1d2450','#7dff8a',56);chatBubble(560,1380,'Серёга:','го во двор!',pop(t,L(2,/^пишут/i)),'#ff5a46')}},
  {s:E(3),e:L(3,/^А$/)-.05,zoom:[1.0,1.08],draw:(t,u)=>{homeD(t);bust(TP,{t,expr:'smug',talk:talkA(t,S(3),L(3,/^А$/)),blink:blink(t),arms:SHRUG},RIMT);pill(300,330,'ДОТА?',pop(t,L(3,/^Доту/i)),'#1d2450','#ffde3a',56);pill(780,420,'ТАНКИ?',pop(t,L(3,/^танки/i)),'#1d2450','#fff',56)}},
  {s:L(3,/^А$/)-.05,e:E(4),zoom:[1.0,1.08],draw:(t,u)=>{homeD(t);proPhone(t,TP,'Серёга',[['в настоящий',(t-L(3,/^настоящий/i))/.25],['ФУТБОЛ ⚽',(t-L(3,/^футбол/i))/.25]],{time:'14:20'})}},
  {s:E(4),e:E(5),zoom:[1.02,1.14],draw:(t,u)=>{homeD(t);bust(TP,{t,expr:'bulge',blink:0,arms:HANDS_HEAD},RIMT);pill(540,330,'ТАК МОЖНО?!',pop(t,L(4,/^можно/i)),'#1d2450','#ffde3a',60)}},
  {s:E(5),e:L(5,/^Пришлось/i)-.05,zoom:[1.0,1.06],draw:(t,u)=>{homeD(t);wardrobe(560,1500,t);full([{x:330,y:620,s:.46,sp:TP,st:{t,expr:'worried',sweat:1,look:.8,arms:{r:{x:640,y:250,pose:'grip'},l:{x:-300,y:-100,pose:'open'}}}}]);pill(540,330,'+30 МИНУТ ПОИСКОВ',pop(t,L(5,/^форму/i)),'#1d2450','#fff',50)}},
  {s:L(5,/^Пришлось/i)-.05,e:E(6),zoom:[1.0,1.08],draw:(t,u)=>{homeD(t);bust(TP,{t,expr:'worried',blink:blink(t),arms:{r:{x:230,y:120,pose:'grip',item:'phone'}}},RIMT);pill(540,330,'ЗВОНЮ МАМЕ',pop(t,L(5,/^маме/i)),'#b81f58','#fff',56)}},
  {s:E(6),e:E(7),zoom:[1.0,1.08],draw:(t,u)=>{homeD(t);phoneUI(540,880,1.1,t,()=>callScreen(t,'МАМА','#7c5cff'));pill(540,1560,'НИЧЕГО НЕ СЛОМАЙ!',pop(t,L(6,/^сломай/i)),'#e0141e','#fff',52)}},
  {s:E(7),e:E(8),zoom:[1.0,1.1],draw:(t,u)=>{homeD(t);bust(TP,{t,expr:'tired',talk:talkA(t,S(7),lE(7)),arms:{r:{x:230,y:120,pose:'grip',item:'phone'},l:{x:-520,y:400,pose:'open'}}},RIMT);pill(540,330,'МАМ, МНЕ 22!',pop(t,L(7,/^два/i)),'#1d2450','#fff',56)}},
  // ---------- ДВОР ----------
  {s:E(8),e:E(9),zoom:[1.0,1.05],fx:540,fy:1100,draw:(t,u)=>{const tl=L(8,/^последним/i);yardD(t,{goal:false});full([{x:200,y:720,s:.36,sp:KO,st:{t,expr:'smug',look:.5,arms:{r:{x:600,y:300,pose:'point'}}}},{x:880,y:720,s:.36,sp:SE,st:{t,expr:'neutral',look:-.5,arms:{l:{x:-150,y:700},r:{x:150,y:700}}}},{x:540,y:lerp(820,760,eo(u/.4)),s:.38,sp:TG,st:{t,expr:t>=tl?'cry2':'worried',look:t>=tl?0:.6}}]);
    pill(200,430,'КАПИТАН',pop(t,L(8,/^капитанов/i)),'#1d2450','#ffe08a',44);pill(880,430,'КАПИТАН',pop(t,L(8,/^капитанов/i)+.1),'#1d2450','#ff9a7a',44);stamp(540,560,'ПОСЛЕДНИЙ','#e0141e',clamp((t-tl)/.18),-.1,80)}},
  {s:E(9),e:E(10),zoom:[1.0,1.08],draw:(t,u)=>{const ts=L(9,/^Судьба/i);yardD(t);full([{x:540,y:640,s:.5,sp:TG,st:{t,expr:t>ts?'smug':'neutral',arms:t>ts?UP:CATCH}}]);pill(540,330,'НА КОНУ: СОТКА',pop(t,L(9,/^сотку/i)),'#2a8a3a','#fff',56)}},
  {s:E(10),e:E(11),draw:(t,u)=>{const t1=L(10,/^Отбил/i,0),t2=L(10,/^Отбил/i,1),tf=L(10,/^лицом/i),hit=t>=tf;yardBg(t);
    bust(TG,{t,expr:hit?'dead':'angry',red:hit?1:0,bandage:hit?1:0,arms:t<t2?{l:{x:-520,y:300,pose:'open'}}:t<tf?{r:{x:520,y:250,pose:'open'}}:{l:{x:-560,y:500},r:{x:560,y:500}}},RIMT);
    flyBall(-100,600,.4,330,1500,1,(t-t1+.25)/.25,t);flyBall(330,1500,1,-200,1200,.6,(t-t1)/.3,t);flyBall(1200,600,.4,750,1050,1,(t-t2+.25)/.25,t);flyBall(750,1050,1,1300,700,.5,(t-t2)/.3,t);
    flyBall(540,200,.3,540,760,1.4,(t-tf+.3)/.3,t);if(hit){starsRing(540,420,t);flyBall(540,760,1.4,900,-100,.5,(t-tf)/.4,t)}
    [['НОГОЙ!',t1,280,330],['РУКОЙ!',t2,800,330],['ЛИЦОМ...',tf,540,300]].forEach(([s,ti,x,y])=>pill(x,y,s,pop(t,ti+.1),'#1d2450','#ffde3a',52))}},
  {s:E(11),e:E(12),zoom:[1.0,1.05],fx:540,fy:1100,draw:(t,u)=>{const tg=L(11,/^забили/i);yardD(t);flyBall(1100,1700,.6,540,1100,.5,(t-tg+.5)/.5,t);if(t>=tg)soccer(540,1110,.5,0);
    full([{x:lerp(560,860,eo(u/.8)),y:700,s:.4,sp:TG,st:{t,walk:u<.8?u*12:null,expr:t>=tg?'bulge':'joy',look:t>=tg?-1:.5}}]);if(t>=tg)stamp(540,520,'ГОЛ','#e0141e',clamp((t-tg)/.18),-.1,130)}},
  {s:E(12),e:E(13),zoom:[1.0,1.14],draw:(t,u)=>{yardBg(t);bust(TG,{t,expr:'angry',vein:1,talk:t>L(12,/^начал$/i)?talkA(t,S(12),lE(12)):0,arms:{r:{x:640,y:250,pose:'point'}}},RIMT);pill(540,330,'ЗАЩИТНИКИ КРИВОНОГИЕ!',pop(t,L(12,/^кривоногие/i)),'#e0141e','#fff',46)}},
  {s:E(13),e:E(14),zoom:[1.0,1.14],draw:(t,u)=>{yardBg(t);bust(SE,{t,expr:'angry',vein:1,talk:talkA(t,S(13),lE(13)),arms:{l:{x:-640,y:250,pose:'point'}}},RIMS);pill(540,300,'СЕРЁГА',1,'#1d2450','#ff9a7a',44);pill(540,410,'½ ДЕНЕГ — ТВОИ',pop(t,L(13,/^половину/i)),'#e0141e','#fff',52)}},
  {s:E(14),e:L(14,/^Пока/i)-.05,zoom:[1.0,1.12],draw:(t,u)=>{yardBg(t);bust(KO,{t,expr:'smug',look:.3,arms:{r:{x:240,y:360,pose:'grip',item:'ball'}}},RIMK);stamp(540,330,'РУКА!','#e0141e',clamp((t-L(14,/^рукой/i))/.18),-.1,100)}},
  {s:L(14,/^Пока/i)-.05,e:E(15),zoom:[1.0,1.05],fx:540,fy:1100,draw:(t,u)=>{const tg=L(14,/^забили/i);yardD(t);flyBall(1100,1700,.6,620,1100,.5,(t-tg+.45)/.45,t);if(t>=tg){soccer(620,1110,.5,0);scoreTag(540,520,0,2,pop(t,tg))}
    full([{x:300,y:720,s:.4,sp:TG,st:{t,expr:t>=tg?'bulge':'angry',look:-.6,talk:t<tg?talkA(t,S(14),tg):0,arms:t<tg?{r:{x:-600,y:250,pose:'point'}}:HANDS_HEAD}},{x:860,y:740,s:.38,sp:KO,st:{t,expr:'smug',look:-1}}])}},
  {s:E(15),e:E(16),zoom:[1.0,1.1],draw:(t,u)=>{yardBg(t);bust(KO,{t,expr:'tired',talk:talkA(t,S(15),lE(15)),arms:SHRUG},RIMK);pill(540,300,'КОЛЯ',1,'#1d2450','#ffe08a',44);pill(540,410,'Я ЗА ВАС ИГРАЮ!',pop(t,L(15,/^вас/i)),'#2f5fd8','#fff',52)}},
  {s:E(16),e:L(16,/^Но$/i)-.05,zoom:[1.0,1.08],draw:(t,u)=>{yardD(t);full([{x:540,y:640,s:.5,sp:TG,st:{t,expr:'neutral',arms:CATCH}}]);soccer(540,1780,1,0);pill(540,330,'ПЕНАЛЬТИ',pop(t,S(16)+.05),'#e0141e','#fff',60);if(t>L(16,/^угол/i))pill(540,440,'ПРОФИ ПРЫГАЮТ В УГОЛ',pop(t,L(16,/^угол/i)),'#1d2450','#fff',44)}},
  {s:L(16,/^Но$/i)-.05,e:E(17),zoom:[1.0,1.15],draw:(t,u)=>{const ta=L(16,/^асфальте/i),tp=L(16,/^перехотел/i);if(t<tp){ctx.fillStyle='#8a8a96';ctx.fillRect(0,0,W,H);const r=rng(4);for(let i=0;i<300;i++)ell(r()*W,r()*H,6+r()*20,4+r()*10,'rgba(0,0,0,.14)');line([200,300,420,700,380,1100,620,1500,580,1900],PO,10);line([420,700,700,760],PO,6);ell(760,1300,90,60,'rgba(40,40,50,.5)');pill(540,800,'АСФАЛЬТ',pop(t,ta),'#1d2450','#fff',90)}
    else{yardBg(t);bust(TG,{t,expr:'bulge',sweat:1,arms:{l:{x:-150,y:650},r:{x:150,y:650}}},RIMT);pill(540,330,'ПЕРЕХОТЕЛ ПРЫГАТЬ',pop(t,tp+.1),'#1d2450','#fff',52)}}},
  {s:E(17),e:E(18),zoom:[1.0,1.06],draw:(t,u)=>{const tm=L(17,/^промазал/i);yardD(t);full([{x:540,y:640,s:.5,sp:TG,st:{t,expr:t>=tm+.4?'joy':'worried',arms:t>=tm+.4?UP:CATCH}}]);flyBall(540,1850,1.2,1100,150,.3,(t-tm+.1)/.7,t);
    if(t>=tm+.2)pill(540,330,'МИМО!',pop(t,tm+.2),'#2a8a3a','#fff',70);if(t>=L(17,/^спасена/i))pill(540,450,'РЕПУТАЦИЯ СПАСЕНА',pop(t,L(17,/^спасена/i)),'#1d2450','#ffde3a',48)}},
  {s:E(18),e:E(19),zoom:[1.0,1.06],fx:540,fy:1100,draw:(t,u)=>{const tw=L(18,/^Стенку/i);yardD(t,{goal:false});full([{x:300,y:700,s:.4,sp:KO,st:{t,expr:'bulge',arms:t>=tw?HANDS_HEAD:{}}},{x:790,y:700,s:.4,sp:SE,st:{t,expr:'worried',arms:t>=tw+.15?HANDS_HEAD:{}}}]);soccer(540,1780,.9,0);
    pill(540,330,'ШТРАФНОЙ',pop(t,L(18,/^Штрафной/i)),'#e0141e','#fff',60);pill(540,440,'СТЕНКА: 0 ЧЕЛОВЕК',pop(t,L(18,/^хочет/i)),'#1d2450','#ffde3a',48)}},
  {s:E(19),e:L(19,/^Я$/)-.05,zoom:[1.0,1.2],draw:(t,u)=>{yardBg(t);speedLines(540,900,t);const k=clamp(u/1.3);soccer(540,lerp(1500,850,k),lerp(.8,2.4,eo(k)),t*3);pill(540,330,'МЯЧ ЛЕТИТ!',pop(t,L(19,/^летит/i)),'#1d2450','#fff',60)}},
  {s:L(19,/^Я$/)-.05,e:E(20),draw:(t,u)=>{const tc=L(19,/^ловлю/i);yardBg(t);speedLines(540,900,t);const k=clamp((t-S(19)-1.3)/(tc-S(19)-1.3));
    full([{x:lerp(200,520,eo(k)),y:lerp(1000,820,eo(k)),s:.42,rot:-1.3,sp:TG,st:{t,walk:1.3,expr:t>=tc?'smug':'angry',arms:t>=tc?{r:{x:300,y:-300,pose:'grip',item:'ball'},l:{x:-200,y:-300,pose:'open'}}:{l:{x:-200,y:-500,pose:'open'},r:{x:200,y:-500,pose:'open'}}}}],RIMT);
    if(t<tc)soccer(lerp(1150,860,k),lerp(500,560,k),1.1,t*3);if(t>=tc)pill(540,330,'ПОЙМАЛ!!!',pop(t,tc),'#2a8a3a','#fff',80)}},
  // ---------- ПОБЕДА И ФИНАЛ ----------
  {s:E(20),e:E(21),zoom:[1.0,1.05],fx:540,fy:1100,draw:(t,u)=>{yardD(t,{goal:false});confetti(t);full([{x:220,y:720,s:.36,sp:KO,st:{t,expr:'joy',arms:UP}},{x:860,y:720,s:.36,sp:SE,st:{t,expr:'joy',arms:UP}},{x:540,y:660+Math.sin(t*9)*14,s:.42,sp:TG,st:{t,expr:'joy',arms:{l:{x:-380,y:-150,pose:'fist'},r:{x:380,y:-150,pose:'grip',item:'ball'}}}}]);
    pill(540,330,'ПОБЕДА!',pop(t,L(20,/^победили/i)),'#2a8a3a','#fff',70);pill(540,450,'+100',pop(t,L(20,/^наша/i)),'#1d2450','#ffde3a',60)}},
  {s:E(21),e:E(22),zoom:[1.0,1.04],fx:540,fy:1100,draw:(t,u)=>{yardD(t,{goal:false});confetti(t*.6);full([{x:lerp(-100,900,clamp(u/1.6)),y:680-Math.abs(Math.sin(t*8))*30,s:.42,sp:TG,st:{t,walk:t*13,expr:'joy',look:1,arms:{l:{x:-560,y:-100,pose:'open'},r:{x:560,y:-100,pose:'open'}}}}]);pill(540,330,'КАК БУФФОН',pop(t,L(21,/^Буффон/i)),'#1d2450','#ffde3a',60)}},
  {s:E(22),e:E(23),zoom:[1.0,1.06],fx:540,fy:1300,draw:(t,u)=>{const tb=L(22,/^Сломал/i);yardD(t,{goal:false});const k=eo(clamp(u/.35));full([{x:lerp(540,600,k),y:lerp(680,1350,k),s:.42,rot:lerp(0,1.5,k),sp:TG,st:{t,walk:k>.5?2:null,expr:t>=tb?'dead':'bulge',bandage:t>=tb?1:0,arms:{l:{x:-500,y:-200,pose:'open'},r:{x:500,y:-200,pose:'open'}}}}]);
    if(u>.35)starsRing(380,1150,t,110);stamp(540,420,'ХРУСТЬ','#e0141e',clamp((t-tb)/.15),-.1,110)}},
  {s:E(23),e:E(24),zoom:[1.0,1.08],draw:(t,u)=>{homeD(t);proPhone(t,TG,'Мама',[['я же говорила',(t-S(23)-.15)/.25],['🙂',(t-S(23)-.6)/.25]],{time:'19:40'})}},
  {s:E(24),e:E(25),zoom:[1.0,1.08],draw:(t,u)=>{yardBg(t);bust(TG,{t,expr:'smug',bandage:1,talk:talkA(t,S(24),lE(24)),arms:{r:{x:200,y:700}}},RIMT,540,820);header('КОРОЧЕ ГОВОРЯ','Я РЕШИЛ СЫГРАТЬ В ФУТБОЛ','#ffde3a',240)}},
  {s:E(25),e:99,zoom:[1.0,1.06],draw:(t,u)=>{const tc=L(25,/^Пиши/i);yardBg(t);bust(TG,{t,expr:'joy',bandage:1,talk:talkA(t,S(25),lE(25)),arms:t>=tc?{r:{x:200,y:1100,pose:'point'}}:{}},RIMT,540,800);
    pill(540,300,'ПРО КАКУЮ СИТУАЦИЮ?',pop(t,S(25)+.1),'#1d2450','#fff',52);if(t>=tc)pill(540,420,'ПИШИ В КОММЕНТАХ ↓',pop(t,tc),'#e0141e','#fff',56)}}];
 window.EVENTS={stamp:[L(1,/^пять/i),L(19,/^ловлю/i)]};
};
