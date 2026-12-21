function drawCover(){const t=1.3;
 ctx.save();ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(660,0);ctx.lineTo(420,H);ctx.lineTo(0,H);ctx.closePath();ctx.clip();rays('#ff7ab0','#c7235e',280,1100,t);
 toon(290,1300,1.0,LERA,{t,expr:'angry',vein:1,pose:'hips',look:.9,blink:0});ctx.restore();
 ctx.save();ctx.beginPath();ctx.moveTo(660,0);ctx.lineTo(W,0);ctx.lineTo(W,H);ctx.lineTo(420,H);ctx.closePath();ctx.clip();rays('#5ce1e6','#1a3fa8',820,1100,t);
 ctx.save();ctx.translate(820,560);ctx.rotate(.08);fillStroke(P('M-230 -150 H230 V150 H-230 Z'),'#2b2b35',12);mobaScreen(-210,-130,420,260,t);ctx.restore();
 toon(800,1300,1.0,TEAM,{t,expr:'smirk',headset:1,look:-.8,pose:'up',blink:0});ctx.restore();
 line([660,-20,420,H+20],O,40);line([660,-20,420,H+20],'#ffde3a',18);
 bigText(540,1230,'VS','#ffde3a',1,-.12,230);
 ctx.fillStyle='rgba(0,0,0,.0)';
 bigText(540,290,'ЛИБО Я,','#ffffff',1,-.05,150);bigText(540,450,'ЛИБО ДОТА?!','#ffde3a',1,-.05,140);
 stamp(300,1560,'ПРОИГРАЛА','#e0141e',1,-.18,96);sticker(800,1560,'+25 MMR','#4fd26a','#fff',1,.08,66);
 sticker(540,1780,'НУ КОРОЧЕ','#e0141e','#fff',1,-.03,70)}
