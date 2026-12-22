// node ../capsheet.cjs t out_prefix  — кадр с 10 стилями субтитров
const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+process.cwd()+'/anim.html');await p.evaluate(async()=>{for(const f of ['900 50px Rubik','50px "Russo One"','900 50px Montserrat','900 50px Unbounded','900 50px Nunito','700 50px Oswald','700 50px Comfortaa','900 50px "Exo 2"'])await document.fonts.load(f,'аА');await document.fonts.ready});
await p.evaluate(t=>setup(t),JSON.parse(fs.readFileSync('timing.json')));const t=+process.argv[2];
for(let k=1;k<=10;k++){const d=await p.evaluate(([k,t])=>{window.CAPSTYLE=k;render(t);ctx.setTransform(1,0,0,1,0,0);ctx.save();ctx.fillStyle='rgba(0,0,0,.75)';ctx.beginPath();ctx.roundRect(30,1620,300,130,30);ctx.fill();ctx.fillStyle='#fff';ctx.font='900 110px Rubik';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(k,180,1690);ctx.restore();return cv.toDataURL('image/jpeg',.9)},[k,t]);fs.writeFileSync(`${process.argv[3]}_${String(k).padStart(2,'0')}.jpg`,Buffer.from(d.split(',')[1],'base64'))}
console.log(errs.join('\n')||'ok');await b.close()})();
