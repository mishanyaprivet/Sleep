const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
await p.goto('file://'+process.cwd()+'/anim.html');await p.evaluate(async()=>{await document.fonts.load('900 50px Rubik');await document.fonts.load('50px "Russo One"');await document.fonts.load('30px "Press Start 2P"','АБВ');await document.fonts.ready});
const timing=JSON.parse(fs.readFileSync('timing.json'));await p.evaluate(t=>setup(t),timing);
for(const t of process.argv.slice(2).map(Number)){await p.evaluate(t=>render(t),t);const d=await p.evaluate(()=>document.getElementById('c').toDataURL('image/jpeg',.85));fs.writeFileSync(`prev_${t}.jpg`,Buffer.from(d.split(',')[1],'base64'))}
console.log(errs.join('\n')||'no errors');await b.close()})();
