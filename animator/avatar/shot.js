const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1000,height:1000},deviceScaleFactor:1});
for(const v of ['v1','v2','v3','v4']){await p.setContent('<html><body style="margin:0">'+fs.readFileSync(v+'.svg','utf8')+'</body></html>');await p.evaluate(()=>document.fonts.ready);await p.screenshot({path:'av_'+v+'.png'})}await b.close()})();
