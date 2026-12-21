const {chromium}=require('playwright');const fs=require('fs');const path=require('path');
(async()=>{const [dir,drawf,out,style,hs]=process.argv.slice(2);const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
p.on('pageerror',e=>console.log('ERR',e.message));await p.goto('file://'+path.resolve(dir,'anim.html'));await p.evaluate(()=>document.fonts.ready);
const timing=JSON.parse(fs.readFileSync(path.resolve(dir,'timing.json')));await p.evaluate(t=>setup(t),timing);const code=fs.readFileSync(drawf,'utf8');
await p.evaluate(([code,style,hs])=>{window.HS=parseFloat(hs||'1.2');const t=3.3;CURT=t;ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,W,H);BGON=true;(new Function('t',code))(t);BGON=false;grade();bloom();post(t,.6);if(style&&style!=='none')STYLEFX(style)},[code,style,hs]);
const d=await p.evaluate(()=>document.getElementById('c').toDataURL('image/jpeg',.92));fs.writeFileSync(out,Buffer.from(d.split(',')[1],'base64'));await b.close()})();
