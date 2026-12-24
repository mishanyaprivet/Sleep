function drawCover(){const t=1.05;rays('#ffe14a','#ff3a1f',540,900,t,22);speedLines(540,980,t);
 toon(330,1130,1.0,SER,{t,expr:'shock',talk:1,pose:'point',look:.7,tears:1,blink:0});
 ctx.save();ctx.translate(800,1330);ctx.rotate(-.12);ctx.scale(1.18,1.18);dogBust(0,330,1,{t,mood:'bite',legs:1,paws:0,crown:0,look:-.4});ctx.restore();
 carP(540,1800,.62,t);priceTag(905,1590,.95,.12,'= ТАЧКА');
 bigText(540,190,'ПЁС ПО ЦЕНЕ','#fff',1,-.03,128);bigText(540,345,'МАШИНЫ','#ffde3a',1,-.03,190);sticker(262,1600,'И УКУСИЛ!','#e0141e','#fff',1,-.08,74)}
