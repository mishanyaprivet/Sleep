import sys,subprocess,json
d=sys.argv[1]
P=['les1/scenes.part','les1/decor.part','les23.part','yan.part','yan2.part','chars3.part','yan3.part','yan4.part','yan5.part','yan6.part','yan7.part','dor.part','dor2.part','dor3.part','surv.part','surv2.part','surv3.part','dof.part',d+'/new.part']
open(d+'/scenes.part','w').write('\n'.join(open(p).read() for p in P))
subprocess.run(['python3','build.py',d+'/cfg.json'],check=True)
U=['upgrade.part','upgrade2b.part','captions3.part','style_cine.part','cine2.part','yanpost2.part']
s=open(d+'/anim.html').read();i=s.rindex('</script>')
open(d+'/anim.html','w').write(s[:i]+'\nwindow.NOENV=1;\n'+'\n'.join(open(p).read() for p in U)+'\n'+s[i:])
