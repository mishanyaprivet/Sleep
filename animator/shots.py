import json,sys
t=json.load(open(sys.argv[1]+'/timing.json'));o=[.12]
for x in t['scenes']:
    a,b=x['start'],x['end'];o+=[a+.35*(b-a),b-.12] if b-a>2.4 else [b-.12]
print(' '.join(str(round(v,2)) for v in o))
