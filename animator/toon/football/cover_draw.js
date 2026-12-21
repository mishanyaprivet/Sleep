function drawCover(){const t=1.3;rays('#ffe066','#ff6a00',700,900,t);speedLines(700,900,t,'rgba(255,255,255,.55)');
 ctx.save();ctx.translate(430,1230);ctx.rotate(-1.25);toon(0,0,.62,GOAL,{t,legs:1,expr:'shock',pose:'cheer',blink:0});ctx.restore();
 for(let i=0;i<4;i++)line([980-i*30,700+i*40,1080,640+i*40],'rgba(255,255,255,.8)',10);ball(830,790,1.5,.4);
 bigText(540,280,'ЛЕГЕНДА','#ffffff',1,-.05,160);bigText(540,450,'ДВОРА...','#ffde3a',1,-.05,150);
 stamp(560,1600,'НА 5 МИНУТ','#e0141e',1,-.12,100);sticker(540,1800,'НУ КОРОЧЕ','#e0141e','#fff',1,-.03,66)}
