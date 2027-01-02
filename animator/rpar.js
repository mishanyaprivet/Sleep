// parallel chunk render: node rpar.js <dir> [workers]
const {chromium}=require('playwright');const fs=require('fs');const {spawn,execFileSync}=require('child_process');
const dir=process.argv[2],K=+(process.argv[3]||4);
(async()=>{const b0=await chromium.launch();const T=JSON.parse(fs.readFileSync(dir+'/timing.json'));let total;
{const p=await b0.newPage();await p.goto('file://'+process.cwd()+'/'+dir+'/anim.html');total=(await p.evaluate(t=>setup(t),T)).total;await b0.close()}
const N=Math.ceil(total*30);const parts=[];await Promise.all([...Array(K).keys()].map(async w=>{const a=Math.floor(N*w/K),z=Math.floor(N*(w+1)/K);const f=`${dir}/part${w}.mp4`;parts[w]=f;const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});const er=[];p.on('pageerror',e=>er.push(e.message));await p.goto('file://'+process.cwd()+'/'+dir+'/anim.html');await p.evaluate(()=>document.fonts.ready);await p.evaluate(t=>setup(t),T);
const ff=spawn('ffmpeg',['-v','error','-y','-f','image2pipe','-framerate','30','-c:v','mjpeg','-i','-','-c:v','libx264','-threads','1','-preset','veryfast','-crf','17','-maxrate','16000k','-bufsize','28000k','-pix_fmt','yuv420p','-vf','unsharp=5:5:0.5',f],{stdio:['pipe','inherit','inherit']});
for(let i=a;i<z;i++){const d=await p.evaluate(t=>{render(t);return cv.toDataURL('image/jpeg',.96)},i/30);if(!ff.stdin.write(Buffer.from(d.slice(23),'base64')))await new Promise(r=>ff.stdin.once('drain',r))}
ff.stdin.end();await new Promise(r=>ff.on('close',r));await b.close();if(er.length)console.log('ERR',er[0])}));
fs.writeFileSync(dir+'/parts.txt',parts.map(f=>`file '${process.cwd()}/${f}'`).join('\n'));execFileSync('ffmpeg',['-v','error','-y','-f','concat','-safe','0','-i',dir+'/parts.txt','-c','copy',dir+'/video.mp4']);console.log('frames',N)})();
