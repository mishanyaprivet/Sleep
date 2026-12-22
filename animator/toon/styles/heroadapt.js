// ===== D: персонажи из тру-крайм движка (chars.part) в своей области видимости =====
{
/*CHARS*/
window.heroTC=hero;window.EXP_TC=EXP;
}
const TC_SP={
 K:{skin:'#efc6a6',hair:'#3a2418',hairStyle:'messy',face:'long',stubble:.55,bags:.6,lid:.15,browT:1.2,browCol:'#2a1a12',nose:'straight',iris:'#5a7a3a',eyeW:1,mouthW:.95,seed:1,build:1.0,outfit:{type:'sweater',col:'#5a46c8'}},
 D:{skin:'#f6d6c2',hair:'#c45a22',hairStyle:'long',face:'heart',fem:1,lips:'#c83a5a',bags:0,lid:.1,browT:.6,browArch:1,browCol:'#8a3a18',nose:'small',iris:'#3a8a5a',eyeW:1.05,mouthW:.85,freckles:1,seed:4,build:.82,outfit:{type:'sweater',col:'#e85a96'}}};
const TC_EX={neutral:'neutral',sleepy:'tired',scared:'scared',smug:'smirk',happy:'smirk',worried:'worried',whisper:'worried'};
function DRAW_D(who,x,y,s,st){window.HS=1.25;const g={face:'chin',point:'point',idle:'idle',shrug:'shrug'}[st.pose||'idle'];
  heroTC(x,y,s,TC_SP[who],{t:st.t,expr:TC_EX[st.expr]||'neutral',gest:g,gk:st.gk==null?1:st.gk,look:st.look||0,talk:st.talk||0,blink:st.blink||0,turn:st.turn||0,tilt:st.tilt||0,light:'rgba(255,200,140,.25)'})}
