function drawCover(){const t=1.05;ctx.save();ctx.translate(540,1000);ctx.scale(1.08,1.08);ctx.translate(-540,-900);tapedTree(t,{a:{expr:'angry',vein:1,look:.9},b:{expr:'joy',splat:1}});ctx.restore();
 pigeonP(170,1790,1.35,t,{seed:2});bigText(540,170,'МОЙ ДРУГ','#fff',1,-.03,155);bigText(540,340,'ИДИОТ','#ffde3a',1,-.03,205);
 ctx.save();ctx.translate(880,1690);ctx.rotate(.4);tapeRoll(0,0,1.15,0);ctx.restore()}
