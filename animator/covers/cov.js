const {chromium}=require('playwright');const fs=require('fs');const path=require('path');
// node cov.js <dir> <draw.js> <out.png>
(async()=>{const [dir,drawf,out]=process.argv.slice(2);const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
p.on('pageerror',e=>console.log('ERR',e.message));
await p.goto('file://'+path.resolve(dir,'anim.html'));await p.evaluate(()=>document.fonts.ready);
const timing=JSON.parse(fs.readFileSync(path.resolve(dir,'timing.json')));await p.evaluate(t=>setup(t),timing);
const code=fs.readFileSync(drawf,'utf8');
await p.evaluate(code=>{const t=3.3;ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,W,H);BGON=true;CURT=t;(new Function('t',code))(t);BGON=false;grade();bloom();},code);
const d=await p.evaluate(()=>document.getElementById('c').toDataURL('image/png'));fs.writeFileSync(out,Buffer.from(d.split(',')[1],'base64'));await b.close()})();
