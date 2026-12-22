const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});const p=await b.newPage({viewport:{width:1080,height:1920}});const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
await p.goto('file://'+process.cwd()+'/anim.html');await p.evaluate(async()=>{await document.fonts.load('900 50px "Inter Display"');await document.fonts.ready});
await p.evaluate(t=>setup(t),JSON.parse(fs.readFileSync('timing.json')));
for(const t of process.argv.slice(2).map(Number)){const t0=Date.now();const d=await p.evaluate(t=>{render(t);return document.getElementById('c').toDataURL('image/jpeg',.9)},t);fs.writeFileSync(`prev_${t}.jpg`,Buffer.from(d.split(',')[1],'base64'));console.log('t',t,Date.now()-t0,'ms')}
console.log(errs.join('\n')||'no errors');await b.close()})();
