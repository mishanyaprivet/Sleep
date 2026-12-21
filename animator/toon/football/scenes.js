// ===== «Короче говоря, я решил сыграть в футбол» =====
const GOAL=SP.GOAL,KOLYA=SP.KOLYA,SERGA=SP.SERGA,TEMA=SP.TEMA;
const blink=(t,seed=0)=>{const p=(t+seed)%3.1;return p<.12?Math.sin(p/.12*Math.PI):0};
const talkW=(t,from,to)=>t>=from&&t<to-.1?.45+.55*Math.abs(Math.sin(t*17)):0;
window.init=()=>{
 const S=i=>T.scenes[i].start,L=(i,re)=>{const w=T.words.find(w=>w.l===i&&re.test(w.w));return w?w.s:S(i)};const lineEnd=i=>T.scenes[i].end;
 window.TOTAL=T.dur+.8;const tNa=L(1,/^на$/i);
 SHOTS=[
  {s:0,e:S(1)-.05,zoom:[1.0,1.1],fx:540,fy:1100,draw:(t,u)=>{yard(t,{goal:[540,1150,.9]});
    const bx=540+Math.sin(u*3)*40,by=1640-Math.abs(Math.sin(u*7))*260;ctx.fillStyle='rgba(0,0,0,.2)';ell(bx,1770,60,16,'rgba(0,0,0,.2)');ball(bx,by,.75,t);
    toon(290,1000,.48,KOLYA,{t,legs:1,expr:'happy',pose:'wave',gk:clamp(u/.2)+.0,look:.4,blink:blink(t)});toon(790,990,.5,SERGA,{t,legs:1,expr:'smirk',pose:'wave',look:-.4,blink:blink(t,1)});
    nameTag(290,610,'КОЛЯ',KOLYA.col,pop(t,.25));nameTag(790,590,'СЕРЁГА',SERGA.col,pop(t,.45))}},
  {s:S(1)-.05,e:tNa-.05,zoom:[1.0,1.12],draw:(t,u)=>{rays('#ffe066','#ff9a1f',540,800,t);speedLines(540,800,t,'rgba(255,255,255,.5)');
    toon(540,1220,1.15,GOAL,{t,expr:'smirk',pose:'fist',gk:clamp(u/.25),look:0,blink:blink(t)});
    sticker(540,420,'ЛЕГЕНДА ДВОРА','#e8262c','#ffde3a',pop(t,L(1,/^легендой/i)),-.05,80)}},
  {s:tNa-.05,e:99,zoom:[1.04,1.1],draw:(t,u)=>{rays('#b8c0d8','#5a6688',540,800,t);toon(540,1220,1.15,GOAL,{t,expr:'sad',bandage:1,sweat:1,look:.2,lookY:.5,blink:blink(t,1)});
    stamp(540,520,'5 МИНУТ','#e0141e',clamp((t-L(1,/^пять/i))/.18),-.12,110)}}];
 window.EVENTS={stamp:[L(1,/^пять/i)]};
};
