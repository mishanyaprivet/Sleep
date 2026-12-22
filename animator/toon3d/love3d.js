{//W
// ===== «Любовь» в 3D — хук 5 сек =====
const LERA3={skin:'#ffcfae',cloth:'#ff6aa8',pants:'#ff8fbf',legCol:'#ffcfae',shinCol:'#ffcfae',sleeve:'#ffcfae',foreCol:'#ffcfae',hair:'#d4561e',iris:'#3a9a4a',brow:'#8a3a14',lip:'#e04a6a',hs:'long',shoe:'#ff9ac0'};
const TEMA3={skin:'#f7c08e',cloth:'#7c5cff',pants:'#5a3ad0',hair:'#5a3018',iris:'#4a9a2e',brow:'#3a1e10',lip:'#b86a50',hs:'spiky',hood:1};
// --- комната ---
const wallT=ctex(512,512,(g,w,h)=>{g.fillStyle='#5a46b8';g.fillRect(0,0,w,h);g.fillStyle='rgba(255,255,255,.12)';for(let y=0;y<h;y+=64)for(let x=(y/64%2)*32;x<w;x+=64){g.save();g.translate(x,y);g.rotate(Math.PI/4);g.fillRect(-7,-7,14,14);g.restore()}});wallT.wrapS=wallT.wrapT=THREE.RepeatWrapping;wallT.repeat.set(4,3);
const floorT=ctex(512,512,(g,w,h)=>{g.fillStyle='#8a5a36';g.fillRect(0,0,w,h);for(let i=0;i<8;i++){g.fillStyle=i%2?'#7e5030':'#94623c';g.fillRect(0,i*64,w,62);g.fillStyle='rgba(0,0,0,.25)';g.fillRect(0,i*64+62,w,2);g.fillRect((i*137)%w,i*64,2,64)}});floorT.wrapS=floorT.wrapT=THREE.RepeatWrapping;floorT.repeat.set(3,3);
const blanketT=ctex(512,512,(g,w,h)=>{const gr=g.createLinearGradient(0,0,w,0);gr.addColorStop(0,'#7fe8ff');gr.addColorStop(1,'#3ab8e0');g.fillStyle=gr;g.fillRect(0,0,w,h);g.fillStyle='rgba(255,255,255,.75)';for(let y=40;y<h;y+=100)for(let x=(y/100%2)*50+30;x<w;x+=100){g.save();g.translate(x,y);g.beginPath();g.moveTo(0,10);g.bezierCurveTo(-22,-6,-12,-22,0,-10);g.bezierCurveTo(12,-22,22,-6,0,10);g.fill();g.restore()}});
const skyN=ctex(256,320,(g,w,h)=>{const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#0a0a30');gr.addColorStop(1,'#3a2a7a');g.fillStyle=gr;g.fillRect(0,0,w,h);for(let i=0;i<60;i++){g.fillStyle=`rgba(255,255,230,${Math.random()})`;g.fillRect(Math.random()*w,Math.random()*h*.7,2,2)}g.fillStyle='#fff6d0';g.beginPath();g.arc(180,70,34,0,7);g.fill();g.fillStyle='#14123a';for(let x=0;x<w;x+=36){const bh=40+((x*37)%80);g.fillRect(x,h-bh,32,bh)}g.fillStyle='#ffd86a';for(let i=0;i<30;i++)g.fillRect((i*53)%w,h-20-((i*31)%90),5,6)});
const skyD=ctex(256,320,(g,w,h)=>{const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#5ab8ff');gr.addColorStop(1,'#ffe6b0');g.fillStyle=gr;g.fillRect(0,0,w,h);g.fillStyle='#fff6b0';g.beginPath();g.arc(60,80,30,0,7);g.fill();g.fillStyle='rgba(255,255,255,.9)';[[150,60],[190,100]].forEach(([x,y])=>{g.beginPath();g.arc(x,y,22,0,7);g.arc(x+24,y+4,18,0,7);g.arc(x-22,y+6,16,0,7);g.fill()});g.fillStyle='#e8d8b0';for(let x=0;x<w;x+=36){const bh=40+((x*37)%80);g.fillRect(x,h-bh,32,bh)}});
const ROOM3=new THREE.Group();SC.add(ROOM3);
const floor=new THREE.Mesh(new THREE.PlaneGeometry(10,10),new THREE.MeshToonMaterial({map:floorT,gradientMap:GRAD}));floor.rotation.x=-Math.PI/2;floor.receiveShadow=true;ROOM3.add(floor);
const wallM=new THREE.MeshToonMaterial({map:wallT,gradientMap:GRAD});const backW=new THREE.Mesh(new THREE.PlaneGeometry(10,5),wallM);backW.position.set(0,2.5,-2);backW.receiveShadow=true;ROOM3.add(backW);
const sideW=new THREE.Mesh(new THREE.PlaneGeometry(10,5),wallM);sideW.position.set(-3,2.5,0);sideW.rotation.y=Math.PI/2;sideW.receiveShadow=true;ROOM3.add(sideW);
const winMat=new THREE.MeshBasicMaterial({map:skyN});const win=new THREE.Mesh(new THREE.PlaneGeometry(1.4,1.7),winMat);win.position.set(1.2,2.3,-1.99);ROOM3.add(win);
[[0,1.15],[0,-1.15]].forEach(()=>{});const frameM=toon('#f0eaff');[[1.2,3.17,1.6,.08],[1.2,1.43,1.6,.08],[.42,2.3,.08,1.8],[1.98,2.3,.08,1.8],[1.2,2.3,.06,1.7]].forEach(([x,y,w,h])=>{const f=mesh(G.box,'#f0eaff',{outline:false});f.scale.set(w,h,.06);f.position.set(x,y,-1.96);ROOM3.add(f)});
[[.25,1],[2.15,-1]].forEach(([x,s])=>{const c=mesh(G.box,'#ff6aa8');c.scale.set(.32,2.1,.06);c.position.set(x,2.25,-1.9);ROOM3.add(c);for(let i=0;i<3;i++){const fo=mesh(G.cyl,'#e04a8a',{outline:false});fo.scale.set(.03,2.05,.03);fo.position.set(x-.1+i*.1,2.25,-1.86);ROOM3.add(fo)}});
const poster=new THREE.Mesh(new THREE.PlaneGeometry(.8,1.05),new THREE.MeshToonMaterial({gradientMap:GRAD,map:ctex(256,336,(g,w,h)=>{const gr=g.createLinearGradient(0,0,w,h);gr.addColorStop(0,'#ff4fb8');gr.addColorStop(1,'#5a6cff');g.fillStyle='#1a1a3a';g.fillRect(0,0,w,h);g.fillStyle=gr;g.fillRect(10,10,w-20,h-20);g.fillStyle='#fff';g.beginPath();g.moveTo(128,200);g.bezierCurveTo(40,130,80,70,128,110);g.bezierCurveTo(176,70,216,130,128,200);g.fill();g.font='900 40px sans-serif';g.textAlign='center';g.fillText('LOVE',128,280)})}));poster.position.set(-1.6,2.4,-1.98);ROOM3.add(poster);
// кровать
const bed=new THREE.Group();ROOM3.add(bed);const frm=mesh(G.box,'#a8683a');frm.scale.set(2.1,.4,2.5);frm.position.set(0,.2,-.7);bed.add(frm);
const hb=mesh(G.box,'#8a5030');hb.scale.set(2.2,1.3,.14);hb.position.set(0,.85,-1.95);bed.add(hb);for(let i=0;i<4;i++)for(let j=0;j<2;j++){const b=mesh(G.sph,'#6a3a20',{outline:false});b.scale.setScalar(.04);b.position.set(-.75+i*.5,.75+j*.35,-1.87);bed.add(b)}
const matt=mesh(G.box,'#fff6ee');matt.scale.set(2,.22,2.4);matt.position.set(0,.5,-.7);bed.add(matt);
[-.5,.5].forEach(x=>{const pl=mesh(G.sph,'#ffffff');pl.scale.set(.42,.1,.22);pl.position.set(x,.66,-1.6);bed.add(pl)});
const blanket=mesh(G.box,'#ffffff',{mat:new THREE.MeshToonMaterial({map:blanketT,gradientMap:GRAD})});blanket.scale.set(2.06,.12,1.5);blanket.position.set(0,.66,-.1);bed.add(blanket);
// тумбочка + лампа
const ns=mesh(G.box,'#a8743a');ns.scale.set(.55,.6,.45);ns.position.set(-1.55,.3,-1.5);ROOM3.add(ns);
const lampBase=mesh(G.cyl,'#c9a26a');lampBase.scale.set(.05,.35,.05);lampBase.position.set(-1.55,.78,-1.5);ROOM3.add(lampBase);
const shade=mesh(new THREE.CylinderGeometry(.14,.24,.28,32,1,true),'#ffd890',{m:{emissive:new THREE.Color('#ffb040'),emissiveIntensity:.9,side:THREE.DoubleSide}});shade.position.set(-1.55,1.05,-1.5);ROOM3.add(shade);
const clock=mesh(G.box,'#ff4d6d');clock.scale.set(.22,.14,.1);clock.position.set(-1.35,.67,-1.35);ROOM3.add(clock);
const rug=mesh(G.cyl,'#ff9ac8',{outline:false});rug.scale.set(1.3,.01,.7);rug.position.set(0,.01,1.1);ROOM3.add(rug);
// свет
const hemi=new THREE.HemisphereLight(0x9a8cff,0x302040,.55);SC.add(hemi);
const moon=new THREE.DirectionalLight(0x8ab0ff,.9);moon.position.set(2,4,-3);moon.castShadow=true;moon.shadow.mapSize.set(1024,1024);Object.assign(moon.shadow.camera,{left:-4,right:4,top:4,bottom:-4});SC.add(moon);
const LAMP3=new THREE.SpotLight(0xffb060,3.2,8,1.1,.6,1.2);LAMP3.position.set(-1.5,1.6,-1.2);LAMP3.target.position.set(0,.6,-.6);LAMP3.castShadow=true;LAMP3.shadow.mapSize.set(1024,1024);SC.add(LAMP3);SC.add(LAMP3.target);
const lampFill=new THREE.PointLight(0xffa040,1.2,3.5);lampFill.position.set(-1.55,1.05,-1.3);SC.add(lampFill);
const key=new THREE.DirectionalLight(0xffe2c0,1.15);key.position.set(-1.5,2.6,5);SC.add(key);const rim=new THREE.DirectionalLight(0x5ce1ff,.7);rim.position.set(3,2.5,-3);SC.add(rim);
const sun=new THREE.DirectionalLight(0xffd08a,0);sun.position.set(3,5,-4);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);Object.assign(sun.shadow.camera,{left:-4,right:4,top:4,bottom:-4});SC.add(sun);
SC.fog=new THREE.Fog(0x2a1a5a,6,14);
function setNight(n){moon.intensity=n?.9:0;LAMP3.intensity=n?3.2:0;lampFill.intensity=n?1.2:0;shade.material.emissiveIntensity=n?.9:.1;sun.intensity=n?0:2.2;hemi.intensity=n?.55:1.1;key.intensity=n?1.0:1.35;hemi.color.set(n?0x9a8cff:0xfff0d0);winMat.map=n?skyN:skyD;rim.color.set(n?0x5ce1ff:0xffe0a0);SC.fog.color.set(n?0x2a1a5a:0xffe6c0);0}
// персонажи
const lera=makeChar(LERA3),tema=makeChar(TEMA3);SC.add(lera);SC.add(tema);
function lie(ch,x,z,rotY,lift=.72){ch.position.set(x,lift,z);ch.rotation.set(-Math.PI/2,0,rotY,'YXZ')}
function stand(ch,x,z,rotY=0){ch.position.set(x,.24,z);ch.rotation.set(0,rotY,0)}
function sit(ch,x,z,rotY=0){ch.position.set(x,.38,z);ch.rotation.set(0,rotY,0)}
function camLook(px,py,pz,tx,ty,tz,fov=32){CAM.position.set(px,py,pz);CAM.fov=fov;CAM.updateProjectionMatrix();CAM.lookAt(tx,ty,tz)}
// ---------- кадр ----------
let SH3=[];
window.init=()=>{const L=(i,re)=>{const w=T.words.find(w=>w.l===i&&re.test(w.w));return w?w.s:T.scenes[i].start};const tO=L(0,/^одеяло/i),tK=L(0,/^кровать/i),tR=L(0,/^руку/i),tS=L(1,/^Спойлер/i),tP=L(1,/^парк/i);window.TOTAL=T.dur+.5;
 window.HLW=/^(ОДЕЯЛО|КРОВАТЬ|РУКУ|ПАРК|СПОЙЛЕР)/i;
 SH3=[
  {s:0,e:1.35,draw:(t,u)=>{setNight(1);blanket.position.set(-.35,.66,-.1);blanket.scale.set(1.4,.12,1.5);
    lie(lera,-.15,-1.3,.55);pose(lera,{expr:'sleep',arms:{l:[1.9,.2],r:[2.2,-.3]},legs:{l:[0,0,-.4],r:[0,0,.5]}},t);
    lie(tema,.88,-1.25,-.05);pose(tema,{expr:'shock',arms:{l:[.2,0],r:[.3,.2]},look:-.6},t);
    const k=eo(u/1.35);camLook(lerp(.1,.15,k),lerp(8.2,7.2,k),-.65,0,.5,-.75,36)},
   over:(t)=>{header('ДЕВУШКА ОТЖАЛА У МЕНЯ',null,null,250);}},
  {s:1.35,e:tS-.1,draw:(t,u)=>{setNight(1);blanket.position.set(-.35,.66,-.1);blanket.scale.set(1.4,.12,1.5);
    lie(lera,-.15,-1.3,.55);pose(lera,{expr:'sleep',arms:{l:[1.9,.2],r:[2.2,-.3]}},t);
    sit(tema,.95,.35,-.35);pose(tema,{expr:'shock',talk:talkA3(t),look:-.4,hy:-.3,arms:{l:[.3,1.2,.4],r:[.5,2.1,-1.2]},legs:{l:[-1.5,1.5],r:[-1.5,1.5]}},t);
    const k=eo(u/1.6);camLook(lerp(1.4,1.25,k),lerp(2.1,2.0,k),lerp(4.6,4.0,k),.85,1.75,.3,34)},
   over:(t)=>{[['ОДЕЯЛО',tO,280,1480,'#1a2a5a'],['КРОВАТЬ',tK,540,1580,'#7a1a1a'],['РУКУ',tR,810,1480,'#1b1b1b']].forEach(([s,ti,x,y,c],i)=>{if(t>=ti)sticker(x,y,s,c,'#fff',eob(clamp((t-ti)/.25)),[-.06,.02,.06][i],64)})}},
  {s:tS-.1,e:99,draw:(t,u)=>{setNight(0);blanket.position.set(.4,.66,-.2);blanket.scale.set(1.3,.12,1.6);
    lie(tema,.45,-1.3,0);pose(tema,{expr:'sleep',arms:{l:[.1,0],r:[.1,0]}},t);
    stand(lera,-.55,.1,.5);pose(lera,{expr:'happy',talk:0,look:.6,hy:.3,arms:{l:[.15,0],r:[1.4,.4,-.3]}},t);
    const k=eo(u/2);camLook(lerp(-1.0,-.8,k),lerp(2.1,2.0,k),lerp(5.2,4.6,k),-.1,1.3,-.6,40)},
   over:(t)=>{if(t>=tP-.1)sticker(540,1500,'8:00 — В ПАРК',  '#1f5a2a','#fff',eob(clamp((t-tP+.1)/.25)),-.04,60)}}];
 window.EVENTS={};
};
function talkA3(t){if(!T.amp)return 0;const i=Math.round(t*60);return clamp((T.amp[Math.min(T.amp.length-1,i)]||0)*1.6)}
window.render=function(t){const i=SH3.findIndex(s=>t>=s.s&&t<s.e);const sh=SH3[i<0?SH3.length-1:i];const u=t-sh.s;sh.draw(t,u);R3.render(SC,CAM);
  ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,W,H);ctx.drawImage(glc,0,0);
  const v=ctx.createRadialGradient(540,900,500,540,900,1300);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(10,0,30,.45)');ctx.fillStyle=v;ctx.fillRect(0,0,W,H);
  if(sh.over)sh.over(t,u);captions(t)};

}
