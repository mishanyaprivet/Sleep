import sys
def svg(bg1,bg2,expr,hood='#2f5fd8',hoodD='#1f3fa0',text=None):
    O='#1a0f0a'
    rays=''.join(f'<path d="M500 470 L{500+1400*__import__("math").cos(a*0.349):.0f} {470+1400*__import__("math").sin(a*0.349):.0f} L{500+1400*__import__("math").cos(a*0.349+0.17):.0f} {470+1400*__import__("math").sin(a*0.349+0.17):.0f} Z" fill="#fff" opacity=".13"/>' for a in range(18))
    dots=''.join(f'<circle cx="{x}" cy="{y}" r="{3+((x*7+y*3)%5)}" fill="#000" opacity=".08"/>' for x in range(20,1000,40) for y in range(20,1000,40) if (x-500)**2+(y-470)**2>420**2)
    if expr=='shock':
        brows=f'<path d="M372 318 C398 282 446 278 474 292" stroke="{O}" stroke-width="20" fill="none" stroke-linecap="round"/><path d="M532 290 C560 276 608 282 634 316" stroke="{O}" stroke-width="20" fill="none" stroke-linecap="round"/>'
        eyes=lambda cx:f'<ellipse cx="{cx}" cy="398" rx="50" ry="60" fill="#fff" stroke="{O}" stroke-width="8"/><circle cx="{cx+4}" cy="404" r="25" fill="#7a9a3a"/><circle cx="{cx+4}" cy="404" r="25" fill="none" stroke="#3e5418" stroke-width="5"/><circle cx="{cx+4}" cy="404" r="11" fill="#111"/><circle cx="{cx+14}" cy="392" r="8" fill="#fff"/><circle cx="{cx-6}" cy="414" r="4" fill="#fff"/>'
        mouth=f'<path d="M448 540 C472 524 540 524 566 540 C574 600 544 632 507 632 C470 632 440 602 448 540 Z" fill="#5a1a1e" stroke="{O}" stroke-width="8"/><path d="M456 544 C480 534 536 534 558 545 L556 566 C530 559 484 559 460 566 Z" fill="#fff"/><ellipse cx="508" cy="608" rx="34" ry="15" fill="#e2626e"/>'
    else:
        brows=f'<path d="M372 340 C398 322 446 322 474 330" stroke="{O}" stroke-width="20" fill="none" stroke-linecap="round"/><path d="M532 300 C560 280 608 284 636 300" stroke="{O}" stroke-width="20" fill="none" stroke-linecap="round"/>'
        eyes=lambda cx:f'<ellipse cx="{cx}" cy="405" rx="46" ry="{40 if cx<500 else 52}" fill="#fff" stroke="{O}" stroke-width="8"/><circle cx="{cx-10}" cy="410" r="24" fill="#7a9a3a"/><circle cx="{cx-10}" cy="410" r="24" fill="none" stroke="#3e5418" stroke-width="5"/><circle cx="{cx-10}" cy="410" r="12" fill="#111"/><circle cx="{cx}" cy="398" r="8" fill="#fff"/>'+(f'<path d="M{cx-48} 386 C{cx-20} 372 {cx+20} 372 {cx+48} 386 L{cx+48} 360 L{cx-48} 360 Z" fill="#f2c9a5"/><path d="M{cx-48} 388 C{cx-20} 372 {cx+20} 372 {cx+48} 388" stroke="{O}" stroke-width="8" fill="none"/>' if cx<500 else '')
        mouth=f'<path d="M452 556 C490 572 540 566 572 532" stroke="{O}" stroke-width="10" fill="none" stroke-linecap="round"/><path d="M470 562 C500 590 545 580 568 540" fill="#5a1a1e" stroke="{O}" stroke-width="6"/><path d="M478 566 C505 580 540 574 560 548 L556 560 C535 578 505 582 480 572 Z" fill="#fff"/>'
    head='M330 380 C330 250 420 190 505 190 C600 190 680 250 680 380 C680 470 660 540 620 590 C580 640 540 660 500 660 C455 660 420 640 385 595 C345 545 330 475 330 380 Z'
    t=f'<g><rect x="230" y="770" width="540" height="110" rx="24" fill="#e0141e" stroke="{O}" stroke-width="8"/><text x="500" y="852" font-family="Inter Display, Inter, Arial" font-weight="900" font-size="84" text-anchor="middle" fill="#fff" stroke="#5a0000" stroke-width="4" paint-order="stroke">{text}</text></g>' if text else ''
    return f'''<svg xmlns="http://www.w3.org/2000/svg" width="1000" height="1000" viewBox="0 0 1000 1000">
<defs><radialGradient id="bg" cx="50%" cy="45%" r="70%"><stop offset="0" stop-color="{bg1}"/><stop offset="1" stop-color="{bg2}"/></radialGradient>
<clipPath id="hc"><path d="{head}"/></clipPath><linearGradient id="hl" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".25"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/></linearGradient></defs>
<rect width="1000" height="1000" fill="url(#bg)"/>{rays}{dots}
<g stroke="{O}" stroke-width="10" stroke-linecap="round"><path d="M770 200 L835 150"/><path d="M790 270 L870 260"/><path d="M745 140 L770 70"/><path d="M230 200 L165 150"/><path d="M210 270 L130 262"/></g>
<path d="M120 1000 C135 830 260 750 400 735 L600 735 C740 750 865 830 880 1000 Z" fill="{hood}" stroke="{O}" stroke-width="10"/>
<path d="M600 735 C740 750 865 830 880 1000 L700 1000 C700 880 660 800 600 760 Z" fill="{hoodD}" opacity=".85"/>
<path d="M300 760 C330 690 670 690 700 760 C720 840 620 880 500 880 C380 880 280 840 300 760 Z" fill="{hoodD}" stroke="{O}" stroke-width="10"/>
<rect x="442" y="600" width="120" height="190" fill="#d9a07d" stroke="{O}" stroke-width="9"/><path d="M442 640 C480 690 530 690 562 640 L562 600 L442 600 Z" fill="#b97f5c" opacity=".7"/>
<path d="M370 755 C420 820 580 820 630 755 C670 790 650 840 600 852 C550 866 450 866 400 852 C350 840 330 790 370 755 Z" fill="{hood}" stroke="{O}" stroke-width="10"/>
<path d="M455 830 L445 950" stroke="#eee" stroke-width="12" stroke-linecap="round"/><path d="M545 830 L555 950" stroke="#eee" stroke-width="12" stroke-linecap="round"/><rect x="436" y="940" width="18" height="34" rx="6" fill="#bbb" stroke="{O}" stroke-width="4"/><rect x="546" y="940" width="18" height="34" rx="6" fill="#bbb" stroke="{O}" stroke-width="4"/>
<ellipse cx="333" cy="425" rx="34" ry="50" fill="#f2c9a5" stroke="{O}" stroke-width="9"/><path d="M325 405 C315 425 320 445 332 455" stroke="#c88a66" stroke-width="7" fill="none"/>
<ellipse cx="677" cy="425" rx="34" ry="50" fill="#e0b08c" stroke="{O}" stroke-width="9"/><path d="M685 405 C695 425 690 445 678 455" stroke="#b97f5c" stroke-width="7" fill="none"/>
<path d="{head}" fill="#f2c9a5"/>
<g clip-path="url(#hc)"><path d="M610 250 C700 360 690 560 540 680 L760 680 L760 250 Z" fill="#d9a07d" opacity=".75"/><path d="M380 600 C430 670 580 670 630 600 L640 700 L360 700 Z" fill="#d9a07d" opacity=".6"/><ellipse cx="400" cy="500" rx="45" ry="26" fill="#f08a80" opacity=".45"/><ellipse cx="610" cy="500" rx="45" ry="26" fill="#f08a80" opacity=".4"/><ellipse cx="420" cy="300" rx="80" ry="40" fill="url(#hl)"/></g>
<path d="{head}" fill="none" stroke="{O}" stroke-width="10"/>
{brows}{eyes(425)}{eyes(582)}
<path d="M506 425 C494 462 488 486 504 496 C516 503 532 496 534 484" stroke="{O}" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M518 440 C530 470 540 480 534 486 C548 470 538 450 518 440 Z" fill="#c88a66" opacity=".7"/>
{mouth}
<path d="M312 405 C285 300 325 175 430 145 C470 115 565 108 615 140 C700 168 732 262 703 380 C692 335 672 305 652 290 C644 326 612 308 600 272 C570 306 520 306 500 268 C480 306 428 312 418 272 C398 316 360 326 344 302 C334 334 328 366 312 405 Z" fill="#3b2418" stroke="{O}" stroke-width="10" stroke-linejoin="round"/>
<path d="M455 150 L438 80 L515 132 Z" fill="#3b2418" stroke="{O}" stroke-width="9" stroke-linejoin="round"/><path d="M535 136 L570 70 L592 148 Z" fill="#3b2418" stroke="{O}" stroke-width="9" stroke-linejoin="round"/><path d="M605 150 L668 112 L650 182 Z" fill="#3b2418" stroke="{O}" stroke-width="9" stroke-linejoin="round"/><path d="M380 180 L330 150 L360 220 Z" fill="#3b2418" stroke="{O}" stroke-width="9" stroke-linejoin="round"/>
<g stroke="#6b4128" stroke-width="8" fill="none" stroke-linecap="round"><path d="M400 200 C430 175 470 165 500 168"/><path d="M540 170 C580 172 620 190 640 215"/><path d="M380 250 C395 230 410 222 430 216"/><path d="M560 230 C590 236 615 252 630 275"/></g>
<g stroke="#8a5a3a" stroke-width="5" fill="none" stroke-linecap="round" opacity=".8"><path d="M470 200 C500 190 530 192 555 200"/></g>
<path d="M705 330 C720 345 725 360 718 372 C706 374 698 360 705 330 Z" fill="#8fd0ff" stroke="{O}" stroke-width="5"/>
{t}
<circle cx="500" cy="500" r="498" fill="none" stroke="rgba(0,0,0,.25)" stroke-width="6"/>
</svg>'''
V={'v1':('#ff5a46','#a50d12','shock',None),'v2':('#ffd23a','#e8650c','smirk',None),'v3':('#ff5a46','#a50d12','shock','НУ КОРОЧЕ'),'v4':('#3fc4ff','#1a3fa8','smirk','НУ КОРОЧЕ')}
for k,(a,b,e,tx) in V.items():open(f'{k}.svg','w').write(svg(a,b,e,text=tx))
