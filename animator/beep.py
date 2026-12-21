import json,sys,re,numpy as np,subprocess,os
d=sys.argv[1];t=json.load(open(f'{d}/timing.json'));pat=re.compile(sys.argv[2],re.I)
import wave
subprocess.check_call(['ffmpeg','-v','error','-y','-i',f'{d}/voice_fast.wav','-ar','44100','-ac','1','-f','s16le',f'{d}/v.raw'])
a=np.fromfile(f'{d}/v.raw',np.int16).astype(np.float32)
for w in t['words']:
    if pat.search(w['w']):
        s=int((w['s']-.02)*44100);e=int((w['e']+.04)*44100);n=e-s;tt=np.arange(n)/44100
        env=np.minimum(1,np.minimum(tt,tt[::-1])*200);a[s:e]=np.sin(2*np.pi*1000*tt)*9000*env;print('beep',w['w'],w['s'])
a.clip(-32768,32767).astype(np.int16).tofile(f'{d}/v.raw')
subprocess.check_call(['ffmpeg','-v','error','-y','-f','s16le','-ar','44100','-ac','1','-i',f'{d}/v.raw',f'{d}/voice_fast.wav']);os.remove(f'{d}/v.raw')
