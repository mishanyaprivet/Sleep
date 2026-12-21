const {chromium}=require('playwright');const fs=require('fs');const {spawn}=require('child_process');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
await p.goto('file://'+process.cwd()+'/anim.html');await p.evaluate(()=>document.fonts.ready);
const timing=JSON.parse(fs.readFileSync('timing.json'));const total=(await p.evaluate(t=>setup(t),timing)).total;
const fps=30,N=Math.ceil(total*fps);
const ff=spawn('ffmpeg',['-v','error','-y','-f','image2pipe','-framerate',String(fps),'-c:v','mjpeg','-i','-','-c:v','libx264','-preset','medium','-b:v','14000k','-maxrate','18000k','-bufsize','28000k','-pix_fmt','yuv420p','-vf','unsharp=5:5:0.6','-t',String(total),'-movflags','+faststart','video.mp4'],{stdio:['pipe','inherit','inherit']});
for(let i=0;i<N;i++){const d=await p.evaluate(t=>{render(t);return document.getElementById('c').toDataURL('image/jpeg',.985)},i/fps);
 const buf=Buffer.from(d.slice(d.indexOf(',')+1),'base64');if(!ff.stdin.write(buf))await new Promise(r=>ff.stdin.once('drain',r));if(i%300===0)console.log('frame',i,'/',N)}
ff.stdin.end();await new Promise(r=>ff.on('close',r));await b.close();console.log('done')})();
