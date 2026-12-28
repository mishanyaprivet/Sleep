function drawCover(){const t=1.05;rays('#ff9ac0','#c7235e',540,900,t,22);
 toon(870,900,.72,SP.SERGA,{t,expr:'shock',talk:1,tears:1,sweat:1,look:-.7,pose:'face',blink:0});
 ctx.save();ctx.translate(390,1150);ctx.rotate(-.05);chatPhone(0,0,1.32,t,'СОСЕДКА','#e0141e',()=>{photoBath(0,20,400,560,0,0,t);ticks(120,370)});ctx.restore();
 bigText(540,170,'НЕ ТОМУ','#fff',1,-.03,150);bigText(540,340,'ОТПРАВИЛ!','#ffde3a',1,-.03,165);sticker(830,1560,'УПС...','#ffde3a','#1b1b1b',1,.08,110)}
