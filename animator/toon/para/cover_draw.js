function drawCover(){const t=1.05;rays('#ffe14a','#ff3a1f',540,1000,t,22);speedLines(540,1000,t);
 toon(720,1000,.86,SP.PAL,{t,expr:'angry',vein:1,red:.5,talk:1,soot:1,pose:'fist',blink:0});
 toon(250,1190,.72,SP.TEMA,{t,helmet:1,expr:'joy',pose:'idle',blink:0,look:.6});
 ctx.save();ctx.translate(0,0);screenP(740,1610,.62,()=>{ctx.fillStyle='#1a1440';ctx.fillRect(-450,-360,900,660);bigText(0,-110,'GAME','#ff5a5a',1,-.04,190);bigText(0,80,'OVER','#ff5a5a',1,.03,190)});ctx.restore();
 mouseFly(500,640,.95,-.9);
 bigText(540,170,'ОБЫГРАЛ','#fff',1,-.03,160);bigText(540,345,'ПРЕПОДА!','#ffde3a',1,-.03,175)}
