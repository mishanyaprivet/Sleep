from PIL import Image,ImageDraw,ImageFont,ImageFilter
import numpy as np,sys
F='/usr/share/fonts/opentype/inter/InterDisplay-Black.otf'
def make(src,out,tag,lines):
    im=Image.open(src).convert('RGB');W,H=im.size
    a=np.asarray(im,np.float32)/255;y=np.arange(H)[:,None,None];x=np.arange(W)[None,:,None]
    g=np.clip((y-1150)/420,0,1)*.85;vig=1-.3*np.clip(((x-W/2)/(W*.75))**2+((y-H*.45)/(H*.7))**2,0,1)
    a=a*(1-g)*vig;im=Image.fromarray((np.clip(a,0,1)*255).astype(np.uint8))
    # fit size
    d=ImageDraw.Draw(im);size=170
    while True:
        f=ImageFont.truetype(F,size)
        if max(sum(d.textlength(t,font=f) for t,_ in ln) for ln in lines)<=W-90 or size<80:break
        size-=4
    glowL=Image.new('RGBA',im.size,(0,0,0,0));gd=ImageDraw.Draw(glowL)
    y0=1300;pos=[]
    for ln in lines:
        w=sum(d.textlength(t,font=f) for t,_ in ln);xx=(W-w)/2
        for t,red in ln:
            pos.append((xx,y0,t,red))
            if red:gd.text((xx,y0),t,font=f,fill=(255,40,55,255))
            xx+=d.textlength(t,font=f)
        y0+=int(size*1.08)
    im=Image.alpha_composite(im.convert('RGBA'),glowL.filter(ImageFilter.GaussianBlur(28))).convert('RGB');d=ImageDraw.Draw(im)
    for xx,yy,t,red in pos:
        d.text((xx+7,yy+12),t,font=f,fill=(0,0,0),stroke_width=16,stroke_fill=(0,0,0))
    for xx,yy,t,red in pos:
        d.text((xx,yy),t,font=f,fill=(255,70,82) if red else (255,255,255),stroke_width=13,stroke_fill=(12,6,6))
    ft=ImageFont.truetype(F,46);tw=d.textlength(tag,font=ft);bx=(W-tw)/2-30
    d.rounded_rectangle([bx+5,1195,bx+tw+65,1265],radius=14,fill=(0,0,0));d.rounded_rectangle([bx,1188,bx+tw+60,1258],radius=14,fill=(230,57,70))
    d.text((bx+30,1197),tag,font=ft,fill=(255,255,255))
    im.save(out,quality=95)
make('k1.png','cover_lesopolosa1.jpg','ЛЕСОПОЛОСА · ЧАСТЬ 1',[[('ОН СОЗНАЛСЯ',0)],[('И НЕ ',0),('УБИВАЛ',1)]])
make('k2.png','cover_lesopolosa2.jpg','ЛЕСОПОЛОСА · ЧАСТЬ 2',[[('НОЖ В ПОРТФЕЛЕ',0)],[('И ЕГО ',0),('ОТПУСТИЛИ',1)]])
make('k3.png','cover_lesopolosa3.jpg','ЛЕСОПОЛОСА · ЧАСТЬ 3',[[('ЗА НЕГО',0)],[('РАССТРЕЛЯЛИ',1)],[('ДРУГОГО',0)]])
s=Image.new('RGB',(1620,960));[s.paste(Image.open(f'cover_lesopolosa{i}.jpg').resize((540,960)),((i-1)*540,0)) for i in (1,2,3)];s.save('k.jpg')
