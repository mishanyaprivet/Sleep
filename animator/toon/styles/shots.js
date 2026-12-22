// ===== общий сценарий окна 6–11.5 с для стилей D/E/F; стиль задаёт DRAW и фон =====
const blinkS=(t,s=0)=>{const p=(t+s)%3.1;return p<.12?Math.sin(p/.12*Math.PI):0};
function talkS(t,a,b){if(t<a||t>=b||!T.amp)return 0;const i=Math.round(t*60);return clamp((T.amp[Math.min(T.amp.length-1,i)]||0)*1.6)}
function grain(t){const r=rng((t*30|0)+1);ctx.fillStyle='rgba(255,255,255,.035)';for(let i=0;i<500;i++)ctx.fillRect(r()*W,r()*H,2,2);ctx.fillStyle='rgba(0,0,0,.05)';for(let i=0;i<500;i++)ctx.fillRect(r()*W,r()*H,2,2)}
const BG={
 D:(t,kind)=>{bedroomD(t,kind==='dark'?.55:.15);ctx.fillStyle='rgba(255,150,60,.10)';ctx.globalCompositeOperation='soft-light';ctx.fillRect(0,0,W,H);ctx.globalCompositeOperation='source-over'},
 E:(t,kind)=>{const g=ctx.createLinearGradient(0,0,0,H);g.addColorStop(0,kind==='dark'?'#5a5aa8':'#c8b8ff');g.addColorStop(1,kind==='dark'?'#2a2a60':'#ffc8e0');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);const r=rng(6);for(let i=0;i<30;i++){const x=r()*W,y=r()*H,k=.5+.5*Math.sin(t*3+i);ctx.globalAlpha=.5*k;heartP(x,y,.4+r()*.5,i%2?'#fff':'#ffe0f0')}ctx.globalAlpha=1;
   ell(860,330,90,90,'#fff6c8');fillStroke(P('M120 1640 Q540 1560 960 1640 V1920 H120 Z'),'#ffffff',0)},
 F:(t,kind)=>{blurScene(()=>bedroomD(t,kind==='dark'?.5:0),5);if(kind==='shock'){ctx.fillStyle='rgba(255,255,255,.25)';ctx.fillRect(0,0,W,H);speedLines(540,800,t,'rgba(255,255,255,.85)')}}};
const FINISH={D:(t)=>{const v=ctx.createRadialGradient(540,900,420,540,900,1250);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(10,0,20,.6)');ctx.fillStyle=v;ctx.fillRect(0,0,W,H);grain(t)},E:()=>{},F:(t,sh)=>{if(sh&&sh.spark)sparkles(t)}};
window.init=()=>{const S=i=>T.scenes[i].start,L=(i,re)=>{const w=T.words.find(w=>w.l===i&&re.test(w.w));return w?w.s:S(i)};const lE=i=>T.scenes[i].end;const E=i=>S(i)-.05;window.TOTAL=T.dur+1;
 const D=window.DRAW,ST=window.STYLE_ID;const pop=(t,t0)=>ST==='E'?eob(clamp((t-t0)/.35)):1;
 const bust=(who,st,x=540,y=ST==='D'?1330:ST==='E'?980:900,s=ST==='D'?4.4:ST==='E'?1.25:1.35)=>D(who,x,y,s,st);
 SHOTS=[
  {s:0,e:L(2,/^Лера/i)-.05,zoom:[1.0,1.06],draw:(t,u)=>{BG[ST](t,'night');bust('K',{t,expr:'sleepy',pop:pop(t,E(2)),blink:0})}},
  {s:L(2,/^Лера/i)-.05,e:L(2,/^А$/)-.05,zoom:ST==='F'?[1.25,1.0]:[1.0,1.1],draw:(t,u)=>{BG[ST](t,'dark');bust('D',{t,expr:'scared',pose:'face',gk:clamp(u/.25),pop:pop(t,L(2,/^Лера/i)),sweat:1,blush:0})}},
  {s:L(2,/^А$/)-.05,e:E(3),zoom:ST==='F'?[1.3,1.05]:[1.04,1.14],draw:(t,u)=>{BG[ST](t,ST==='F'?'shock':'night');bust('K',{t,expr:'scared',sweat:1,look:-.8,pop:pop(t,L(2,/^А$/))})}},
  {s:E(3),e:E(4),zoom:[1.0,1.06],draw:(t,u)=>{const tb=L(3,/^будит/i);BG[ST](t,'night');const sc=ST==='D'?3.0:ST==='E'?.85:.95,yy=ST==='D'?1400:ST==='E'?1080:1000;
    D('D',300,yy,sc,{t,expr:t>=tb?'smug':'sleepy',pose:t>=tb?'point':'idle',look:1,pop:pop(t,E(3))});D('K',790,yy,sc,{t,expr:t>=tb?'scared':'sleepy',look:-.6,sweat:t>=tb?1:0,pop:pop(t,E(3)+.1)})}},
  {s:E(4),e:99,spark:1,zoom:[1.0,1.1],draw:(t,u)=>{BG[ST](t,'night');bust('D',{t,expr:'whisper',look:.4,talk:talkS(t,S(4),lE(4)),blink:blinkS(t),blush:1,pop:pop(t,E(4))})}}];
 const _o=window.render;};
const _rS=render;render=function(t){const cap=captions;captions=()=>{};_rS(t);captions=cap;const sh=SHOTS.find(s=>t>=s.s&&t<s.e);FINISH[window.STYLE_ID](t,sh);captions(t)};
