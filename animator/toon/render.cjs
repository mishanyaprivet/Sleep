// рендер кадров в PAR параллельных вкладках (по умолчанию 3), запись строго по порядку
const {chromium}=require('playwright');const fs=require('fs');const {spawn}=require('child_process');
(async()=>{const PAR=+(process.env.PAR||3);const b=await chromium.launch();
const timing=JSON.parse(fs.readFileSync('timing.json'));const pages=[];let r;
for(let k=0;k<PAR;k++){const p=await b.newPage({viewport:{width:1080,height:1920}});p.on('pageerror',e=>console.log('ERR',e.message));await p.goto('file://'+process.cwd()+'/anim.html');
 await p.evaluate(async()=>{await document.fonts.load('900 50px Rubik');await document.fonts.load('50px "Russo One"');await document.fonts.load('30px "Press Start 2P"','АБВ');await document.fonts.ready});r=await p.evaluate(t=>setup(t),timing);pages.push(p)}
fs.writeFileSync('events.json',JSON.stringify(r));
const fps=30;let N=Math.ceil(r.total*fps);const ST=Math.round(+(process.env.START||0)*fps);if(process.env.LIMIT)N=Math.min(N,ST+Math.ceil(+process.env.LIMIT*fps));
const ff=spawn('ffmpeg',['-v','error','-y','-f','image2pipe','-framerate',String(fps),'-c:v','mjpeg','-i','-','-c:v','libx264','-preset','medium','-tune','animation','-crf','15','-pix_fmt','yuv420p','-t',String(r.total),'-movflags','+faststart','video.mp4'],{stdio:['pipe','inherit','inherit']});
const shot=(p,i)=>p.evaluate(t=>{render(t);let c=document.getElementById('c');if(c.width!==1080){const o=window.__o||(window.__o=Object.assign(document.createElement('canvas'),{width:1080,height:1920}));const g=o.getContext('2d');g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high';g.drawImage(c,0,0,1080,1920);c=o}return c.toDataURL('image/jpeg',.97)},i/fps).then(d=>Buffer.from(d.slice(d.indexOf(',')+1),'base64'));
for(let i=ST;i<N;i+=PAR){const bufs=await Promise.all(pages.map((p,k)=>i+k<N?shot(p,i+k):null));
 for(const buf of bufs){if(!buf)continue;if(!ff.stdin.write(buf))await new Promise(res=>ff.stdin.once('drain',res))}if(i%300<PAR)console.log('frame',i,'/',N)}
ff.stdin.end();await new Promise(res=>ff.on('close',res));await b.close();console.log('done')})();
