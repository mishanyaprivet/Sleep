import json,urllib.request,base64,re,subprocess,sys,os
os.chdir(sys.argv[1]);lines=json.load(open('script.json'))
VOICE={"N":("d1YGmoZ35cLrWzsQ4MUR","eleven_v3",{"stability":0.5,"similarity_boost":0.85}),"S":("pM78bgjPVk0JXtaEnFoj","eleven_v3",{"stability":0.5,"similarity_boost":0.85}),"K":("kwajW3Xh5svCeKU5ky2S","eleven_v3",{"stability":0.5,"similarity_boost":0.85}),"V":("hU3rD0Yk7DoiYULTX1pD","eleven_v3",{"stability":0.5,"similarity_boost":0.85}),"L":("nkvv6waLzFah2jTNUZGT","eleven_v3",{"stability":0.5,"similarity_boost":0.85}),"M":("kwajW3Xh5svCeKU5ky2S","eleven_v3",{"stability":0.5,"similarity_boost":0.85}),"R":("pM78bgjPVk0JXtaEnFoj","eleven_v3",{"stability":0.5,"similarity_boost":0.85}),"G":("26NxJyRo8NCmbvY1KNWp","eleven_v3",{"stability":0.5,"similarity_boost":0.85}),"Z":("6A9D8WSMm4rFsg2DWFeE","eleven_v3",{"stability":0.5,"similarity_boost":0.85}),"B":("ZgfahluxUmUzBjjL81NN","eleven_v3",{"stability":0.5,"similarity_boost":0.85}),"O":("ogi2DyUAKJb7CEdqqvlU","eleven_v3",{"stability":0.5,"similarity_boost":0.85}),"P":("q5RNAd4899271dg9W2K8","eleven_v3",{"stability":0.5,"similarity_boost":0.85}),"F":("q22qntNqQAvTaBoqE089","eleven_v3",{"stability":0.5,"similarity_boost":0.85}),"Q":("XuEV9VY3VUASYgJVNBh0","eleven_v3",{"stability":0.5,"similarity_boost":0.85}),"H":("EDpEYNf6XIeKYRzYcx4I","eleven_v3",{"stability":0.5,"similarity_boost":0.85}),"Y":("RvcToHi9ENVDatbeYNJe","eleven_v3",{"stability":0.5,"similarity_boost":0.85}),"D":("sk83Bye6Z8drwXh0KBFz","eleven_v3",{"stability":0.5,"similarity_boost":0.85}),"X":("TUQNWEvVPBLzMBSVDPUA","eleven_v3",{"stability":0.5,"similarity_boost":0.85})}
segs=[]
for i,(sp,l,tag) in enumerate(lines):
    if segs and segs[-1]['sp']==sp and not tag and not lines[segs[-1]['idx'][-1]][2]: segs[-1]['idx'].append(i)
    else: segs.append({'sp':sp,'idx':[i]})
words=[];scenes=[None]*len(lines);offset=0.0;GAP=float(os.environ.get("GAP","0.2"));files=[]
for k,sg in enumerate(segs):
    vid,model,vs=VOICE[sg['sp']];vs=dict(vs,stability=float(os.environ['STAB'])) if os.environ.get('STAB') else vs;text="\n".join(lines[i][2]+lines[i][1] for i in sg['idx'])
    fn=f"seg{k}.mp3";cj=f"seg{k}.json"
    if os.path.exists(cj) and json.load(open(cj)).get('text')==text and os.path.exists(fn):
        d=json.load(open(cj))
    else:
        body=json.dumps({"text":text,"model_id":model,"voice_settings":vs}).encode()
        req=urllib.request.Request(f"https://api.elevenlabs.io/v1/text-to-speech/{vid}/with-timestamps?output_format=mp3_44100_128",data=body,headers={"Content-Type":"application/json","xi-api-key":"proxy-injected"})
        d=json.load(urllib.request.urlopen(req,timeout=300))
        open(fn,'wb').write(base64.b64decode(d['audio_base64']));d['text']=text;json.dump({'text':text,'alignment':d['alignment']},open(cj,'w'),ensure_ascii=False)
    dur=float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',fn]))
    al=d['alignment'];ch=''.join(al['characters']);st=al['character_start_times_seconds'];en=al['character_end_times_seconds']
    lead=max(0,st[ch.index(lines[sg['idx'][0]][1])]-0.08) if os.environ.get('TRIM')=='1' else 0.0;base=offset-lead
    pos=0
    for i in sg['idx']:
        l=lines[i][1];idx=ch.index(l,pos);pos=idx+len(l)
        scenes[i]={"i":i,"sp":lines[i][0],"start":base+st[idx],"end":base+en[idx+len(l)-1]}
        for m in re.finditer(r"\S+",l):
            w=m.group()
            if re.fullmatch(r"[—–-]",w):continue
            words.append({"w":w,"s":round(base+st[idx+m.start()],3),"e":round(base+en[idx+m.end()-1],3),"l":i,"sp":lines[i][0]})
    if os.environ.get('TRIM')=='1':li=max(i for i,c in enumerate(ch) if c.isalpha());dur=min(dur,en[li]+0.2)-lead
    files.append((fn,offset,dur,lead));offset+=dur+GAP
inputs=[];flt=[]
for j,(fn,off,dd,ld) in enumerate(files):
    inputs+=['-i',fn];ms=int(off*1000)
    fx="highpass=f=60,lowpass=f=9000,aecho=0.85:0.6:55|110:0.16|0.08" if os.environ.get("ECHO","1")=="1" else "highpass=f=70,acompressor=threshold=0.06:ratio=4:attack=5:release=80:makeup=2,volume=1.5"
    flt.append(f"[{j}:a]atrim={ld:.3f}:{ld+dd:.3f},asetpts=PTS-STARTPTS,aresample=44100,{fx},adelay={ms}|{ms}[a{j}]")
k=float(os.environ.get("K","1.27"))
flt.append("".join(f"[a{j}]" for j in range(len(files)))+f"amix=inputs={len(files)}:normalize=0,atempo={k}[out]")
subprocess.check_call(['ffmpeg','-v','error','-y',*inputs,'-filter_complex',";".join(flt),'-map','[out]','-ac','1','voice_fast.wav'])
for s in scenes: s['start']/=k; s['end']/=k
for w in words: w['s']=round(w['s']/k,3); w['e']=round(w['e']/k,3)
json.dump({"scenes":scenes,"words":words,"dur":(offset-GAP)/k},open('timing.json','w'),ensure_ascii=False)
print(sys.argv[1]);[print(s['i'],round(s['start'],2),round(s['end'],2)) for s in scenes]
