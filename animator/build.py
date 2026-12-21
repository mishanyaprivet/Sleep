import re,sys,json
v2=open('vit2/scenes.part').read();a1=open('ang1/scenes.part').read()
def grab(src,name):
    i=src.index('function '+name+'(');m=re.search(r'\n(function |const )',src[i+5:]);j=i+5+m.start() if m else len(src);return src[i:j]+'\n'
extra=grab(v2,'scrawl')+grab(a1,'snowNight')+grab(a1,'nightRoad')+grab(a1,'sirens')
base=open('fs2/anim.html').read()
common=open('common2.part').read()+'\n'+open('details.part').read()+'\n'+extra
cfg=json.load(open(sys.argv[1]))
folder=cfg['folder']
s=base.replace("const MAP3=S2V;","const MAP3=S2V;\n"+common+"\n"+open(folder+'/scenes.part').read())
s=s.replace("const MAPX=MAP3;",f"const MAPX={cfg['map']};")
s=s.replace("rr(48,96,w,70,35);ctx.fill();ctx.strokeStyle='rgba(255,255,255,.25)';ctx.lineWidth=2;rr(48,96,w,70,35)","rr(48,256,w,70,35);ctx.fill();ctx.strokeStyle='rgba(255,255,255,.25)';ctx.lineWidth=2;rr(48,256,w,70,35)")
s=s.replace("ctx.arc(86,131,11,0,7)","ctx.arc(86,291,11,0,7)").replace("ctx.fillText(lab,110,133)","ctx.fillText(lab,110,293)")
s=s.replace("rr(W-48-bw,92,bw,78,12)","rr(W-48-bw,252,bw,78,12)").replace("ctx.fillText(b,W-48-bw/2,133)","ctx.fillText(b,W-48-bw/2,293)")
s=s.replace("ctx.fillStyle='rgba(255,255,255,.15)';ctx.fillRect(0,H-14,W,14);","if(window.METER){const m=window.METER(t);if(m){ctx.font=`800 30px ${MONO}`;ctx.textAlign='right';ctx.textBaseline='middle';const lw=ctx.measureText(m[0]).width;ctx.font=`900 46px ${MONO}`;const nw=ctx.measureText(m[1]).width;const bw2=lw+nw+70;ctx.fillStyle='rgba(0,0,0,.65)';rr(W-48-bw2,350,bw2,70,12);ctx.fill();ctx.strokeStyle='rgba(230,57,70,.9)';ctx.lineWidth=3;rr(W-48-bw2,350,bw2,70,12);ctx.stroke();ctx.font=`800 30px ${MONO}`;ctx.fillStyle='#e9e4d8';ctx.textAlign='left';ctx.fillText(m[0],W-48-bw2+22,387);ctx.font=`900 46px ${MONO}`;ctx.fillStyle='#e63946';ctx.fillText(m[1],W-48-bw2+40+lw,387)}}\n  ctx.fillStyle='rgba(255,255,255,.15)';ctx.fillRect(0,H-14,W,14);",1)
s=s.replace("function sticker(x,y,text,bg,fg='#fff',scale=1,rot=-.05,size=46){if(scale<=0)return;","function sticker(x,y,text,bg,fg='#fff',scale=1,rot=-.05,size=46){if(scale<=0)return;if(y<440)y=440;")
s=s.replace("function stamp(x,y,text,col,k,rot=-.18,size=96){if(k<=0)return;","function stamp(x,y,text,col,k,rot=-.18,size=96){if(k<=0)return;if(y<460)y=460;")
s=s.replace("LI=si;const MAPX=","LI=si;const AUTO=(PUNCH[si]===undefined)&&d>1.6&&u>d*.5;if(AUTO){camZoom(540,860,1.22)}const MAPX=")
s=s.replace("if(si>0&&tin>0){ctx.fillStyle=`rgba(255,238,200,${tin*.45})`;ctx.fillRect(0,0,W,H)}","if(si>0&&tin>0){ctx.fillStyle=`rgba(255,238,200,${tin*.45})`;ctx.fillRect(0,0,W,H)}{const mid=d*.5;if(d>1.6&&Math.abs(u-mid)<.06){ctx.fillStyle='rgba(255,255,255,.18)';ctx.fillRect(0,0,W,H)}}")
s=s.replace("ctx.lineJoin='round';ctx.textAlign='center';ctx.fillStyle='rgba(0,0,0,.9)';ctx.lineWidth=18;ctx.strokeStyle='rgba(0,0,0,.95)';ctx.strokeText(items[j],5,8);ctx.fillText(items[j],5,8);ctx.strokeText(items[j],0,0);",
  "ctx.lineJoin='round';ctx.textAlign='center';if(active&&col===C.red){const bw3=widths[j]+36;ctx.fillStyle='rgba(0,0,0,.45)';rr(-bw3/2+6,-58+8,bw3,116,22);ctx.fill();ctx.fillStyle='#e63946';rr(-bw3/2,-58,bw3,116,22);ctx.fill();col='#ffffff'}else{ctx.fillStyle='rgba(0,0,0,.9)';ctx.lineWidth=18;ctx.strokeStyle='rgba(0,0,0,.95)';ctx.strokeText(items[j],5,8);ctx.fillText(items[j],5,8);ctx.strokeText(items[j],0,0);}")
s=re.sub(r"const CREEPY_SCENES=new Set\(\[.*?\]\);",f"const CREEPY_SCENES=new Set({cfg['creepy']});",s)
s=re.sub(r"const BADGE=\[.*?\];",f"const BADGE={cfg['badge']};",s)
s=re.sub(r"const CAPY=\{.*?\};",f"const CAPY={cfg['capy']};",s)
s=re.sub(r"const PUNCH=\{.*?\};",f"const PUNCH={cfg['punch']};",s)
s=re.sub(r"const lab='.*?';",f"const lab='{cfg['label']}';",s,count=1)
a=s.index("T.glitches=[");b=s.index("return {total")
s=s[:a]+cfg['glitch']+"\n  "+s[b:]
s=re.sub(r"const RED=/\^\((.*?)\)/i;",f"const RED=/^({cfg['red']})/i;",s)
s=re.sub(r"const YEL=/\^\((.*?)\)/i;",f"const YEL=/^({cfg['yel']})/i;",s)
assert "col='#ffffff'" in s and 'window.METER' in s and 'const AUTO=' in s
open(folder+'/anim.html','w').write(s);print('built',folder)
