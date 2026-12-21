// ===== «Ну короче, Дота» — тест стиля, хук 5 сек =====
const TEMA=SP.TEMA,LERA=SP.LERA;
const blink=(t,seed=0)=>{const p=(t+seed)%3.1;return p<.12?Math.sin(p/.12*Math.PI):0};
const talkW=(t,from,to)=>t>=from&&t<to?.45+.55*Math.abs(Math.sin(t*17)):0;
window.init=()=>{
 const tLibo=wt(/^либо/i),tYa=wt(/^я/i),tLibo2=wt(/^либо/i,tYa),tDota=wt(/^дота/i),tSp=wt(/^спойлер/i),tLose=wt(/^проиграла/i);
 const c1=tLibo-.06,c2=tLibo2-.05,c3=tSp-.12;window.TOTAL=T.dur+.75;
 SHOTS=[
  {s:0,e:c1,zoom:[1.0,1.12],fx:420,fy:1000,draw:(t,u)=>{room(t);
    const k=eo(u/.55);toon(560,1010,.55,TEMA,{t,expr:'focus',look:1,headset:1,pose:'game',blink:blink(t)});desk(380,1180,690,{cola:1,chips:1,mx:.82});
    toon(lerp(-260,230,k),930,.56,LERA,{t,legs:1,walk:k<1?u*14:null,pose:'cross',gk:clamp((u-.35)/.3),expr:'angry',look:1,vein:u>.6?1:0,blink:0});
    nameTag(230,470,'ЛЕРА',LERA.col,pop(t,.45));nameTag(560,580,'Я',TEMA.col,pop(t,.2))}},
  {s:c1,e:c2,zoom:[1.0,1.08],fx:540,fy:800,draw:(t,u)=>{rays('#ff7ab0','#c7235e',540,800,t);
    toon(540,1190,1.25,LERA,{t,expr:'angry',pose:'self',gk:clamp(u/.25),talk:talkW(t,tLibo,c2-.05),vein:1,look:0});
    sticker(540,400,'ЛИБО Я',LERA.col,'#fff',pop(t,tYa),-.06,110)}},
  {s:c2,e:c3,zoom:[1.04,1.16],fx:600,fy:700,draw:(t,u)=>{rays('#5ce1e6','#1a3fa8',540,700,t);
    ctx.save();ctx.translate(540,720);ctx.rotate(-.03);fillStroke(P('M-500 -330 H500 V330 H-500 Z'),'#2b2b35',14);mobaScreen(-470,-300,940,600,t);ctx.restore();
    const g=ctx.createRadialGradient(540,720,100,540,720,700);g.addColorStop(0,'rgba(120,230,255,.25)');g.addColorStop(1,'rgba(120,230,255,0)');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
    backHead(300,1560,1.05,TEMA,t);sticker(560,400,'ЛИБО ДОТА',TEMA.col,'#ffde3a',pop(t,tDota),.05,110)}},
  {s:c3,e:99,draw:(t,u)=>{const lost=t>=tLose;
    ctx.save();ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(640,0);ctx.lineTo(440,H);ctx.lineTo(0,H);ctx.closePath();ctx.clip();rays('#ff7ab0','#c7235e',300,900,t);
    toon(lerp(140,300,eo(u/.3)),1170,.95,LERA,{t,expr:lost?'shock':'annoyed',look:1,pose:lost?'face':'cross',gk:lost?clamp((t-tLose)/.2):1,sweat:lost?1:0,blink:lost?0:blink(t,1)});
    if(lost){ctx.fillStyle='rgba(60,60,80,.45)';ctx.fillRect(0,0,W,H)}ctx.restore();
    ctx.save();ctx.beginPath();ctx.moveTo(640,0);ctx.lineTo(W,0);ctx.lineTo(W,H);ctx.lineTo(440,H);ctx.closePath();ctx.clip();rays('#5ce1e6','#1a3fa8',800,900,t);
    toon(lerp(940,790,eo(u/.3)),1170,.95,TEMA,{t,expr:lost?'smirk':'neutral',look:-.7,headset:1,pose:lost?'up':'idle',gk:lost?clamp((t-tLose)/.2):1,blink:blink(t,2)});ctx.restore();
    line([640,-20,440,H+20],O,34);line([640,-20,440,H+20],'#ffde3a',16);
    nameTag(270,420,'ЛЕРА',LERA.col,pop(t,c3+.05));nameTag(830,420,'ДОТА',TEMA.col,pop(t,c3+.12));
    bigText(540,760,'VS',lost?'#ffffff':'#ffde3a',pop(t,c3+.08,.35),-.12,230);
    stamp(300,1000,'ПРОИГРАЛА','#e0141e',lost?clamp((t-tLose)/.18):0,-.2,92);
    if(lost)sticker(820,600,'+25 MMR','#4fd26a','#fff',pop(t,tLose+.25),.08,60)}}];
 window.EVENTS={whoosh:SHOTS.slice(1).map(s=>s.s),pop:[.2,.45,tYa,tDota],vs:[c3+.08],stamp:[tLose],ding:[tLose+.25]};
};
