const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const b=await chromium.launch();const p=await b.newPage();await p.goto('file://'+process.cwd()+'/anim.html');
const timing=JSON.parse(fs.readFileSync('timing.json'));const r=await p.evaluate(t=>setup(t),timing);
const w=(li,re)=>{const x=timing.words.find(w=>w.l===li&&re.test(w.w));return x?x.s:null};const sc=timing.scenes;
const ev={total:r.total,bell:-10,booms:[w(0,/нет/i),w(6,/рука/i),w(8,/девятый/i),w(10,/стоп/i),w(13,/розыск/i)].filter(x=>x!=null),
 stingers:[w(9,/моргал/i),w(11,/знал/i)].filter(x=>x!=null),glitch:r.glitches.map(g=>g.t),shutter:[],heart:[[sc[5].start,5],[sc[9].start,4]],
 riser:sc[14].start-1.5,choice:[sc[14].start+1.5,sc[14].start+3],silence:[[sc[10].start-.4,sc[10].start-.02]],creepy:[0,1,5,6,9,12],rain:[2,3,4,13],horn:[]};
fs.writeFileSync('events.json',JSON.stringify(ev));await b.close()})();
