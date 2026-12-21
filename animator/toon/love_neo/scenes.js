// ===== тест детального стиля на хуке «Любовь» =====
const TP=PSP.TEMA,LP=PSP.LERA;
const blink=(t,seed=0)=>{const p=(t+seed)%3.1;return p<.12?Math.sin(p/.12*Math.PI):0};
window.init=()=>{
 const S=i=>T.scenes[i].start,L=(i,re)=>{const w=T.words.find(w=>w.l===i&&re.test(w.w));return w?w.s:S(i)};
 const tO=L(0,/^отжала/i),t1=L(0,/^одеяло/i),t2=L(0,/^кровать/i),t3=L(0,/^руку/i),tS=L(1,/^Спойлер/i),tP=L(1,/^парк/i);window.TOTAL=T.dur+.6;
 const top=()=>header('ДЕВУШКА ОТЖАЛА У МЕНЯ','ВСЁ ЗА ОДНУ НОЧЬ');
 SHOTS=[
  {s:0,e:tO+.35,zoom:[1.0,1.06],fx:540,fy:800,draw:(t,u)=>{softBg(t,'#ff6ac0','#3a0a40','#ffd0f0');litChar(()=>proChar(540,760,1.18,LP,{t,expr:'smirk',look:.25,blink:blink(t),rim:'#ffd6f2'}),'#ffc8ec');top()}},
  {s:tO+.35,e:tS-.05,zoom:[1.02,1.1],fx:540,fy:800,draw:(t,u)=>{const k=clamp((t-tO-.35)/.3);softBg(t,'#ff5040','#3a0508','#ffb070');
    litChar(()=>proChar(540,790,1.18,TP,{t,expr:'shock',blink:0,sweat:1,rim:'#7fe8ff',hands:[[lerp(380,240,eo(k)),lerp(500,-170,eo(k)),-.55,1,'open']]}),'#7fe8ff');top();
    pill(230,430,'ОДЕЯЛО',pop(t,t1),'#1d2450','#7fe8ff',48);pill(540,430,'КРОВАТЬ',pop(t,t2),'#1d2450','#ffde3a',48);pill(850,430,'РУКУ',pop(t,t3),'#1d2450','#ff8ab5',48)}},
  {s:tS-.05,e:99,zoom:[1.0,1.05],fx:540,fy:900,draw:(t,u)=>{softBg(t,'#5a6cff','#08082a','#9ab0ff');
    handPhone(t,'Лера',[['тём, вставай 🙂',(t-tS-.05)/.25],['ты обещал в парк!!',(t-tP)/.25]],{time:'08:00',sleeve:'#2f5fd8',skin:'#f3c49e'})}}];
 window.EVENTS={};
};
