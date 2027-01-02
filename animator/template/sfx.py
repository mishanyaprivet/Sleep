import numpy as np, json, wave, sys
SR=44100
T=json.load(open('timing.json')); ev=json.load(open('events.json'))
total=ev['total']; N=int(total*SR)+SR
rng=np.random.default_rng(1)
def bp(x,lo,hi):
    X=np.fft.rfft(x); f=np.fft.rfftfreq(len(x),1/SR); m=((f>=lo)&(f<=hi)).astype(float)
    return np.fft.irfft(X*m,len(x))
def env(n,a,d):
    t=np.arange(n)/SR; e=np.minimum(1,t/max(a,1e-4))*np.exp(-np.maximum(0,t-a)/d); return e
def norm(x,peak=1):
    m=np.max(np.abs(x))+1e-9; return x/m*peak
out=np.zeros(N); bed=np.zeros(N)
def add(buf,sig,t,g=1.0):
    i=int(t*SR); j=min(N,i+len(sig)); 
    if i<0 or i>=N: return
    buf[i:j]+=sig[:j-i]*g
tt=np.arange(N)/SR
def smooth(x,k):
    c=np.cumsum(np.concatenate([[0],x]));h=k//2;i=np.arange(len(x));a=np.clip(i-h,0,len(x));b=np.clip(i+h,0,len(x));return (c[b]-c[a])/np.maximum(b-a,1)
# drone bed: low detuned sines + filtered noise, swelling in creepy scenes
creepy=np.zeros(N)
sc=T['scenes']
def scene_span(i):
    s=sc[i]['start']; e=sc[i+1]['start'] if i+1<len(sc) else total; return s,e
for i in ev['creepy']:
    s,e=scene_span(i); a=int(s*SR); b=int(e*SR); creepy[a:b]=1
creepy=smooth(creepy,int(.6*SR))
drone=(np.sin(2*np.pi*55*tt)+.7*np.sin(2*np.pi*55.6*tt)+.5*np.sin(2*np.pi*82.4*tt+np.sin(tt*.3)*2)+.25*np.sin(2*np.pi*116.5*tt))
drone*= (0.55+0.45*np.sin(2*np.pi*.08*tt))
dn=bp(rng.standard_normal(N),60,400)*3
bed+=norm(drone+dn,1)*(0.35+0.65*creepy)
# high dissonant shimmer in creepy parts
sh=np.sin(2*np.pi*1244*tt)*np.sin(2*np.pi*1318*tt)*(0.5+0.5*np.sin(2*np.pi*5*tt))
bed+=sh*0.08*creepy
# rain everywhere, louder in outdoor scenes
rain=bp(rng.standard_normal(N),1500,9000); rain=norm(rain,1)
rmask=np.full(N,.18)
for i in ev['rain']:
    s,e=scene_span(i); rmask[int(s*SR):int(e*SR)]=.55
rmask=smooth(rmask,int(.4*SR))
bed+=rain*rmask*.25
# sfx builders
def whoosh(dur=.45):
    n=int(dur*SR); x=rng.standard_normal(n); e=np.sin(np.pi*np.linspace(0,1,n))**2
    lo=bp(x,300,1500); hi=bp(x,1500,6000); m=np.linspace(0,1,n)
    return norm((lo*(1-m)+hi*m)*e,.8)
def boom(dur=1.6,f0=60):
    n=int(dur*SR); t=np.arange(n)/SR; f=f0*np.exp(-t*1.5)+28; ph=2*np.pi*np.cumsum(f)/SR
    s=np.sin(ph)*env(n,.005,.5); c=bp(rng.standard_normal(n),80,3000)*env(n,.001,.05)
    return norm(s+c*.6,1)
def stinger(dur=1.8):
    n=int(dur*SR); t=np.arange(n)/SR
    fr=[880,932,1245,1319,1760]; s=sum(np.sin(2*np.pi*f*t+rng.random()*6) for f in fr)
    s*=env(n,.01,.6)*(0.6+0.4*np.sin(2*np.pi*14*t))
    sc_=bp(rng.standard_normal(n),2000,8000)*env(n,.003,.25)
    return norm(s+sc_*1.5,1)*.8+boom(dur,70)*.9
def heartbeat(beats,bpm=90):
    per=60/bpm; n=int(beats*per*SR)+SR; x=np.zeros(n)
    th=lambda: np.sin(2*np.pi*48*np.arange(int(.18*SR))/SR)*env(int(.18*SR),.004,.06)
    for b in range(beats):
        i=int(b*per*SR); s=th(); x[i:i+len(s)]+=s; j=i+int(.22*SR); x[j:j+len(s)]+=s*.7
    return norm(x,1)
def shutter():
    n=int(.25*SR); x=bp(rng.standard_normal(n),1000,8000)
    e=np.zeros(n); e[:int(.03*SR)]=1; e[int(.09*SR):int(.12*SR)]=.8
    return norm(x*e,.9)
def tick():
    n=int(.06*SR); x=bp(rng.standard_normal(n),2000,7000)*env(n,.0005,.01); return norm(x,.7)
def riser(dur=2.0):
    n=int(dur*SR); t=np.arange(n)/SR; f=200+1400*(t/dur)**2; s=np.sin(2*np.pi*np.cumsum(f)/SR)
    nz=bp(rng.standard_normal(n),2000,9000); e=(t/dur)**2
    return norm((s*.5+nz*.6)*e,.8)
def glitchs(dur=.3):
    n=int(dur*SR); x=np.sign(np.sin(2*np.pi*np.repeat(rng.random(n//400+1)*900+100,400)[:n]*np.arange(n)/SR))
    return norm(x*env(n,.002,.12),.6)
for i in range(1,len(sc)): add(out,whoosh(),sc[i]['start']-.25,.5)
def bell():
    n=int(1.2*SR);t=np.arange(n)/SR;a=np.sin(2*np.pi*988*t)*env(n,.003,.35);b=np.sin(2*np.pi*784*t)*env(n,.003,.45)
    x=np.zeros(int(1.8*SR));x[:n]+=a;x[int(.45*SR):int(.45*SR)+n]+=b;return norm(x,.9)
(add(out,bell(),ev['bell'],1.0) if ev.get('bell',-1)>=0 else None)
def horn():
    n=int(2.2*SR);t=np.arange(n)/SR;x=(np.sign(np.sin(2*np.pi*233*t))*.5+np.sin(2*np.pi*277*t))*env(n,.15,1.2);return norm(bp(x,100,2500),.7)
for h_ in ev.get('horn',[]): add(out,horn(),h_,.6)
def keyclick():
    n=int(.035*SR);x=bp(rng.standard_normal(n),1500,7000)*env(n,.0005,.008);return norm(x,.5)
for e in ev.get('typing',[]): add(out,keyclick(),e,.35)
for e in ev['booms']: add(out,boom(),e,.9)
for e in ev['stingers']: add(out,stinger(),e,.85)
for e in ev['glitch']: add(out,glitchs(),e,.5)
for e in ev['shutter']: add(out,shutter(),e,.8)
for s,b in ev['heart']: add(out,heartbeat(b,96),s,.9)
add(out,riser(1.8),ev['riser'],.6)
for k in [q for q in np.arange(ev['choice'][0],ev['choice'][1],.5) if q>=0]: add(out,tick(),k,.6)
for a_,b_ in ev.get('silence',[]):
    i,j=int(a_*SR),int(b_*SR);ramp=np.ones(j-i);n=min(2000,(j-i)//4);ramp[:n]=np.linspace(1,0,n);ramp[n:]=0
    bed[i:j]*=ramp;out[i:j]*=ramp
# mix: bed ducked by voice handled in ffmpeg; write two stems
def wr(name,x):
    x=np.clip(x,-1,1); y=(x*32767).astype(np.int16)
    with wave.open(name,'wb') as w: w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR);w.writeframes(y.tobytes())
wr('bed.wav',norm(bed,.9)); wr('sfx.wav',norm(out,.95))
print('ok')
