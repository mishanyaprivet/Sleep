import sys,os,re
here=os.path.dirname(os.path.abspath(__file__));toon=os.path.join(here,'..','toon');ep=sys.argv[1];scene=sys.argv[2]
b=open(os.path.join(toon,'build.py')).read()
css=re.search(r"css=''\.join\(.*?\]\)",b,re.S).group(0)
ns={};exec(css.replace("css=","CSS="),ns);CSS=ns['CSS'].replace("../fonts/","../../toon/fonts/")
js=[open(os.path.join(here,'node_modules/three/build/three.min.js')).read(),open(os.path.join(toon,'toon.js')).read(),open(os.path.join(toon,'tcstyle.js')).read().replace('window.PILLSKIP=null;',''),open(os.path.join(here,'engine3d.js')).read(),open(os.path.join(here,scene)).read()]
html=f"""<!doctype html><html><head><meta charset="utf-8"><style>{CSS}html,body{{margin:0;background:#000}}</style></head><body><div style="font-family:'Inter Display';font-weight:900;position:absolute;opacity:0">аА</div><canvas id="c" width="1080" height="1920"></canvas><script>{'</script><script>'.join(js)}</script></body></html>"""
open(os.path.join(ep,'anim.html'),'w').write(html);print('built')
