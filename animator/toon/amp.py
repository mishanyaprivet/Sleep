# добавляет в timing.json огибающую громкости голоса (60 знач/сек) для синхрона губ
import json,wave,numpy as np,sys
w=wave.open('voice_fast.wav');sr=w.getframerate();x=np.frombuffer(w.readframes(w.getnframes()),dtype=np.int16).astype(float)/32768
if w.getnchannels()>1:x=x.reshape(-1,w.getnchannels()).mean(1)
hop=sr//60;n=len(x)//hop;r=np.array([np.sqrt((x[i*hop:(i+1)*hop]**2).mean()) for i in range(n)]);r=r/(np.percentile(r,95)+1e-9);r=np.clip(r,0,1)
r=np.convolve(r,np.ones(3)/3,mode='same');T=json.load(open('timing.json'));T['amp']=[round(float(v),3) for v in r];json.dump(T,open('timing.json','w'),ensure_ascii=False);print('amp',n)
