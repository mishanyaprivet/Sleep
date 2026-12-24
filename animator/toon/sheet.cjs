// контактный лист: по кадру на 75% каждого шота -> sheet_N.jpg (по 12)
const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});p.on('pageerror',e=>console.log('ERR',e.message));p.on('console',m=>{if(m.type()==='error')console.log(m.text())});
await p.goto('file://'+process.cwd()+'/anim.html');await p.evaluate(async()=>{await document.fonts.load('900 50px Rubik');await document.fonts.load('50px "Russo One"');await document.fonts.ready});
const T=JSON.parse(fs.readFileSync('timing.json'));const F=+(process.env.F||.8);
const n=await p.evaluate(([t,F])=>{setup(t);window.__ts=SHOTS.map(s=>s.s+(Math.min(s.e,TOTAL)-s.s)*F);return SHOTS.map((s,i)=>[i,+s.s.toFixed(2),+(Math.min(s.e,TOTAL)-s.s).toFixed(2)])},[T,F]);console.log(JSON.stringify(n));
const PER=10;for(let k=0;k*PER<n.length;k++){const d=await p.evaluate(([k,PER])=>{const c=document.createElement('canvas');c.width=5*390;c.height=2*694;const g=c.getContext('2d');for(let j=0;j<PER;j++){const i=k*PER+j;if(i>=__ts.length)break;render(__ts[i]);g.drawImage(document.getElementById('c'),(j%5)*390,(j/5|0)*694,386,690);g.fillStyle='#000';g.fillRect((j%5)*390,(j/5|0)*694,50,30);g.fillStyle='#fff';g.font='24px sans-serif';g.fillText(i,(j%5)*390+6,(j/5|0)*694+24)}return c.toDataURL('image/jpeg',.88)},[k,PER]);fs.writeFileSync(`sheet_${k}.jpg`,Buffer.from(d.split(',')[1],'base64'))}
await b.close()})();
