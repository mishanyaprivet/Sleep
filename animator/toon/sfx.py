# музыка-подложка + звуковые эффекты из events.json (без внешних сэмплов)
import json,numpy as np,wave,sys
SR=44100;ev=json.load(open('events.json'));T=ev['total'];E=ev['events'];N=int(SR*(T+.5))
def wr(fn,x):x=np.clip(x,-1,1);w=wave.open(fn,'wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR);w.writeframes((x*32000).astype(np.int16).tobytes());w.close()
def add(buf,t,x,g=1.):
  i=int(t*SR)
  if i>=len(buf) or i<0:return
  j=min(len(buf),i+len(x));buf[i:j]+=x[:j-i]*g
r=np.random.default_rng(1);tt=lambda d:np.arange(int(d*SR))/SR
def kick():t=tt(.35);f=50+120*np.exp(-t*30);return np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-t*9)
def snare():t=tt(.25);return (r.standard_normal(len(t))*.6+np.sin(2*np.pi*190*t)*.4)*np.exp(-t*18)
def hat():t=tt(.06);x=r.standard_normal(len(t));x=np.diff(x,prepend=0);return x*np.exp(-t*70)*.35
def pluck(f,d=.22):t=tt(d);return (np.sign(np.sin(2*np.pi*f*t))*.3+np.sin(2*np.pi*f*t)*.7)*np.exp(-t*12)
bed=np.zeros(N);bpm=128;b=60/bpm;notes=[0,0,7,5,3,3,5,7];root=110
i=0;t=0.
while t<T+.5:
  if i%4 in(0,):add(bed,t,kick(),.9)
  if i%4==2:add(bed,t,snare(),.5)
  add(bed,t,hat(),.6);add(bed,t+b/2,hat(),.4)
  add(bed,t,pluck(root*2**(notes[i%8]/12)/2,.3),.35)
  if i%2==0:add(bed,t+b/2,pluck(root*2*2**(notes[(i+3)%8]/12),.15),.18)
  t+=b;i+=1
fx=np.zeros(N)
def whoosh():
  t=tt(.35);x=r.standard_normal(len(t));out=np.zeros_like(x);a=0.
  for k in range(len(x)):
    c=.02+.5*np.sin(np.pi*k/len(x))**2;a+=c*(x[k]-a);out[k]=a
  return out*np.sin(np.pi*t/.35)*1.2
def popf():t=tt(.12);f=400+900*np.exp(-t*40);return np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-t*30)*.8
def boom():t=tt(.9);f=40+90*np.exp(-t*8);return (np.sin(2*np.pi*np.cumsum(f)/SR)*1.0+r.standard_normal(len(t))*.25*np.exp(-t*20))*np.exp(-t*3.5)
def ding():t=tt(.6);return (np.sin(2*np.pi*1318*t)+.5*np.sin(2*np.pi*1975*t)+.3*np.sin(2*np.pi*2637*t))*np.exp(-t*6)*.45
W=whoosh()
for x in E.get('whoosh',[]):add(fx,max(0,x-.18),W,.55)
for x in E.get('pop',[]):add(fx,x,popf(),.6)
for x in E.get('vs',[]):add(fx,x,boom(),.9)
for x in E.get('stamp',[]):add(fx,x,boom(),.8);add(fx,x,snare(),.8)
for x in E.get('ding',[]):add(fx,x,ding(),.7)
wr('bed.wav',bed*.5);wr('sfx.wav',fx*.8);print('sfx ok')
