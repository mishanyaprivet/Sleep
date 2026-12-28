import sys,os
ep=sys.argv[1];here=os.path.dirname(os.path.abspath(__file__))
css=''.join(f"@font-face{{font-family:'{fam}';font-weight:{w};src:url('../fonts/{f}') format('woff2');{rng}}}" for fam,w,f,rng in [
 ('Rubik',900,'rubik-cyrillic-900-normal.woff2','unicode-range:U+0400-045F,U+0490-0491,U+04B0-04B1,U+2116;'),('Rubik',900,'rubik-latin-900-normal.woff2',''),
 ('Rubik',700,'rubik-cyrillic-700-normal.woff2','unicode-range:U+0400-045F,U+0490-0491,U+04B0-04B1,U+2116;'),('Rubik',700,'rubik-latin-700-normal.woff2',''),
 ('Russo One',400,'russo-one-cyrillic-400-normal.woff2','unicode-range:U+0400-045F,U+0490-0491,U+04B0-04B1,U+2116;'),('Montserrat',900,'montserrat-cyrillic-900-normal.woff2','unicode-range:U+0400-045F,U+0490-0491,U+04B0-04B1,U+2116;'),('Montserrat',900,'montserrat-latin-900-normal.woff2',''),
 ('Unbounded',900,'unbounded-cyrillic-900-normal.woff2','unicode-range:U+0400-045F,U+0490-0491,U+04B0-04B1,U+2116;'),('Unbounded',900,'unbounded-latin-900-normal.woff2',''),
 ('Nunito',900,'nunito-cyrillic-900-normal.woff2','unicode-range:U+0400-045F,U+0490-0491,U+04B0-04B1,U+2116;'),('Nunito',900,'nunito-latin-900-normal.woff2',''),
 ('Oswald',700,'oswald-cyrillic-700-normal.woff2','unicode-range:U+0400-045F,U+0490-0491,U+04B0-04B1,U+2116;'),('Oswald',700,'oswald-latin-700-normal.woff2',''),
 ('Comfortaa',700,'comfortaa-cyrillic-700-normal.woff2','unicode-range:U+0400-045F,U+0490-0491,U+04B0-04B1,U+2116;'),('Comfortaa',700,'comfortaa-latin-700-normal.woff2',''),
 ('Exo 2',900,'exo-2-cyrillic-900-normal.woff2','unicode-range:U+0400-045F,U+0490-0491,U+04B0-04B1,U+2116;'),('Exo 2',900,'exo-2-latin-900-normal.woff2',''),
 ('Russo One',400,'russo-one-latin-400-normal.woff2',''),('Press Start 2P',400,'press-start-2p-cyrillic-400-normal.woff2','unicode-range:U+0400-045F,U+0490-0491,U+04B0-04B1,U+2116;'),('Press Start 2P',400,'press-start-2p-latin-400-normal.woff2','')])
STYLE=os.environ.get('STYLE','cel')
FONTREL=os.path.relpath(os.path.join(here,'fonts'),os.path.abspath(ep))
css=css.replace('../fonts/',FONTREL+'/')
parts={'flat':['toon.js','tcstyle.js'],'flatplus':['toon.js','pro.js','flatplus.js'],'soft':['toon.js','pro.js','pro2.js','nooutline.js','tcstyle.js'],'cel':['toon.js','pro.js','pro2.js','pro3.js','tcstyle.js'],'comic':['toon.js','tcstyle.js','comic.js'],'pixel':['toon.js','tcstyle.js','pixel.js']}[STYLE]
BODY='\n'.join(open(os.path.join(here,f)).read() for f in parts)
PROPS=os.path.join(ep,'props.js');PROPS=open(PROPS).read() if os.path.exists(PROPS) else ''
while PROPS.startswith('//include '):PROPS=open(os.path.join(ep,PROPS.split('\n')[0].split()[1])).read()+'\n'+PROPS.split('\n',1)[1]
html=f"""<!doctype html><html><head><meta charset="utf-8"><style>{css}html,body{{margin:0;background:#000}}canvas{{display:block}}</style></head><body>
<div style="font-family:Rubik;font-weight:900;position:absolute;opacity:0">аА</div><div style="font-family:'Russo One';position:absolute;opacity:0">аА</div><div style="font-family:\'Montserrat\';font-weight:900;position:absolute;opacity:0">аАaA</div><div style="font-family:\'Unbounded\';font-weight:900;position:absolute;opacity:0">аАaA</div><div style="font-family:\'Nunito\';font-weight:900;position:absolute;opacity:0">аАaA</div><div style="font-family:\'Oswald\';font-weight:700;position:absolute;opacity:0">аАaA</div><div style="font-family:\'Comfortaa\';font-weight:700;position:absolute;opacity:0">аАaA</div><div style="font-family:\'Exo 2\';font-weight:900;position:absolute;opacity:0">аАaA</div>
<canvas id="c" width="1080" height="1920"></canvas><script>{BODY}
{PROPS}
{open(os.path.join(ep,'scenes.js')).read()}</script></body></html>"""
open(os.path.join(ep,'anim.html'),'w').write(html);print('built',ep)
