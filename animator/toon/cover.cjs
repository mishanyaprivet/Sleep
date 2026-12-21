// node ../cover.cjs cover_draw.js out.png  (из папки эпизода)
const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+process.cwd()+'/anim.html');await p.evaluate(async()=>{await document.fonts.load('900 50px Rubik');await document.fonts.load('50px "Russo One"');await document.fonts.ready});
await p.evaluate(t=>setup(t),JSON.parse(fs.readFileSync('timing.json')));await p.addScriptTag({content:fs.readFileSync(process.argv[2],'utf8')});
const d=await p.evaluate(()=>{ctx.setTransform(1,0,0,1,0,0);drawCover();return cv.toDataURL('image/png')});fs.writeFileSync(process.argv[3],Buffer.from(d.split(',')[1],'base64'));console.log(errs.join('\n')||'ok');await b.close()})();
