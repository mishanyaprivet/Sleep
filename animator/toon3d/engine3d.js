// ===== 3D toon: three.js, мультяшные шейдеры, контур, реальный свет и тени =====
const W3=1080,H3=1920;THREE.ColorManagement.legacyMode=false;
const glc=document.createElement('canvas');glc.width=W3;glc.height=H3;
const R3=new THREE.WebGLRenderer({canvas:glc,antialias:true,preserveDrawingBuffer:true});R3.setPixelRatio(1);R3.setSize(W3,H3,false);
R3.shadowMap.enabled=true;R3.shadowMap.type=THREE.PCFSoftShadowMap;R3.outputEncoding=THREE.sRGBEncoding;R3.toneMapping=THREE.NoToneMapping;
const SC=new THREE.Scene();const CAM=new THREE.PerspectiveCamera(32,W3/H3,.05,100);
// 3-ступенчатый градиент для cel-shading
function gradTex(n){const d=new Uint8Array(n*4);for(let i=0;i<n;i++){const v=[70,160,255][Math.min(2,Math.round(i*2/(n-1)))];d.set([v,v,v,255],i*4)}const t=new THREE.DataTexture(d,n,1,THREE.RGBAFormat);t.minFilter=t.magFilter=THREE.NearestFilter;t.needsUpdate=true;return t}
const GRAD=gradTex(3);
const MATS={};function toon(col,opt={}){const k=col+JSON.stringify(opt);if(MATS[k])return MATS[k];const m=new THREE.MeshToonMaterial(Object.assign({color:new THREE.Color(col),gradientMap:GRAD},opt));return MATS[k]=m}
const OUTM=new THREE.MeshBasicMaterial({color:0x1a0c08,side:THREE.BackSide});
function mesh(geo,col,opt={}){const m=new THREE.Mesh(geo,opt.mat||toon(col,opt.m||{}));m.castShadow=opt.cast!==false;m.receiveShadow=true;if(opt.outline!==false){const o=new THREE.Mesh(geo,OUTM);o.scale.setScalar(1+(opt.ow||.045));m.add(o)}return m}
function ctex(w,h,draw){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;t.anisotropy=8;return t}
const G={sph:new THREE.SphereGeometry(1,48,32),box:new THREE.BoxGeometry(1,1,1,1,1,1),cyl:new THREE.CylinderGeometry(1,1,1,40),cone:new THREE.ConeGeometry(1,1,24),cap:new THREE.CapsuleGeometry(1,1,12,24)};
// ---------- персонаж ----------
function makeChar(sp){const root=new THREE.Group();const P={};
  const skin=toon(sp.skin),cloth=sp.cloth;
  // тело
  const torso=mesh(G.cap,cloth);torso.scale.set(.36,.36,.24);torso.position.y=1.05;root.add(torso);P.torso=torso;
  const hips=mesh(G.cap,sp.pants);hips.scale.set(.33,.18,.22);hips.position.y=.72;root.add(hips);
  if(sp.hood){const hd=mesh(new THREE.TorusGeometry(.2,.07,16,40),cloth);hd.rotation.x=Math.PI/2;hd.position.set(0,1.43,-.02);root.add(hd);
    [-1,1].forEach(s=>{const st=mesh(G.cyl,'#f4f4f8',{outline:false});st.scale.set(.012,.22,.012);st.position.set(s*.07,1.25,.235);root.add(st)})}
  const neck=mesh(G.cyl,sp.skin);neck.scale.set(.085,.16,.085);neck.position.y=1.47;root.add(neck);
  // ноги
  P.legs=[-1,1].map(s=>{const g=new THREE.Group();g.position.set(s*.15,.68,0);const th=mesh(G.cap,sp.legCol||sp.pants);th.scale.set(.11,.2,.11);th.position.y=-.2;g.add(th);
    const kn=new THREE.Group();kn.position.y=-.42;g.add(kn);const sh=mesh(G.cap,sp.shinCol||sp.legCol||sp.pants);sh.scale.set(.095,.19,.095);sh.position.y=-.2;kn.add(sh);
    const ft=mesh(G.sph,sp.shoe||'#f2f2f6');ft.scale.set(.1,.07,.16);ft.position.set(0,-.43,.06);kn.add(ft);root.add(g);return {g,kn}});
  // руки
  P.arms=[-1,1].map(s=>{const g=new THREE.Group();g.position.set(s*.4,1.3,0);const ua=mesh(G.cap,sp.sleeve||cloth);ua.scale.set(.09,.16,.09);ua.position.y=-.18;g.add(ua);
    const el=new THREE.Group();el.position.y=-.38;g.add(el);const fa=mesh(G.cap,sp.foreCol||sp.sleeve||cloth);fa.scale.set(.08,.15,.08);fa.position.y=-.17;el.add(fa);
    const hn=mesh(G.sph,sp.skin);hn.scale.set(.085,.1,.07);hn.position.y=-.4;el.add(hn);g.rotation.z=s*.12;root.add(g);return {g,el}});
  // голова
  const head=new THREE.Group();head.position.y=1.82;root.add(head);P.head=head;
  const sk=mesh(G.sph,sp.skin,{ow:.03});sk.scale.set(.34,.38,.33);head.add(sk);
  const jaw=mesh(G.sph,sp.skin,{outline:false});jaw.scale.set(.27,.22,.25);jaw.position.set(0,-.15,.04);head.add(jaw);
  [-1,1].forEach(s=>{const ear=mesh(G.sph,sp.skin);ear.scale.set(.06,.1,.05);ear.position.set(s*.33,-.02,0);head.add(ear)});
  const nose=mesh(G.sph,sp.skin,{ow:.06});nose.scale.set(.055,.06,.06);nose.position.set(0,-.06,.33);head.add(nose);
  // щёки-румянец
  [-1,1].forEach(s=>{const b=new THREE.Mesh(G.sph,new THREE.MeshBasicMaterial({color:0xff7a7a,transparent:true,opacity:.35,depthWrite:false}));b.scale.set(.07,.04,.02);b.position.set(s*.17,-.09,.3);head.add(b)});
  // глаза
  P.eyes=[-1,1].map(s=>{const g=new THREE.Group();g.position.set(s*.12,.04,.27);head.add(g);const wht=mesh(G.sph,'#ffffff',{ow:.05,m:{emissive:new THREE.Color('#222222')}});wht.scale.set(.085,.1,.06);g.add(wht);
    const iris=new THREE.Mesh(G.sph,new THREE.MeshToonMaterial({color:new THREE.Color(sp.iris),gradientMap:GRAD,emissive:new THREE.Color(sp.iris).multiplyScalar(.25)}));iris.scale.set(.05,.058,.02);iris.position.z=.05;g.add(iris);
    const pu=new THREE.Mesh(G.sph,new THREE.MeshBasicMaterial({color:0x0a0505}));pu.scale.set(.025,.03,.01);pu.position.z=.066;g.add(pu);
    const hl=new THREE.Mesh(G.sph,new THREE.MeshBasicMaterial({color:0xffffff}));hl.scale.set(.012,.014,.005);hl.position.set(-.015,.02,.073);g.add(hl);
    const lid=mesh(new THREE.SphereGeometry(1,32,16,0,Math.PI*2,0,Math.PI/2),sp.skin,{outline:false});lid.scale.set(.093,.108,.069);g.add(lid);
    const lash=new THREE.Mesh(new THREE.TorusGeometry(.085,.008,8,24,Math.PI),new THREE.MeshBasicMaterial({color:0x140806}));lash.position.z=.035;lash.scale.y=1.15;g.add(lash);
    return {g,iris,pu,hl,lid,lash}});
  P.brows=[-1,1].map(s=>{const b=mesh(G.cap,sp.brow,{outline:false});b.scale.set(.018,.045,.015);b.rotation.z=Math.PI/2;b.position.set(s*.12,.17,.3);head.add(b);return b});
  // рот: губы-тор (улыбка) + тёмная полость
  const mouth=new THREE.Group();mouth.position.set(0,-.2,.3);head.add(mouth);P.mouth=mouth;
  const cav=new THREE.Mesh(G.sph,new THREE.MeshBasicMaterial({color:0x4a1014}));cav.scale.set(.07,.02,.03);mouth.add(cav);P.cav=cav;
  const tongue=new THREE.Mesh(G.sph,new THREE.MeshBasicMaterial({color:0xe0607a}));tongue.scale.set(.04,.012,.02);tongue.position.set(0,-.008,.012);mouth.add(tongue);P.tongue=tongue;
  const lip=new THREE.Mesh(new THREE.TorusGeometry(.07,.011,8,32,Math.PI),new THREE.MeshBasicMaterial({color:new THREE.Color(sp.lip||'#8a3a2a')}));lip.rotation.z=Math.PI;mouth.add(lip);P.lip=lip;
  // волосы
  const hairM=sp.hair;
  if(sp.hs==='long'){const cap=mesh(new THREE.SphereGeometry(1,48,32,0,Math.PI*2,0,Math.PI*.55),hairM,{ow:.025});cap.scale.set(.37,.42,.37);cap.position.set(0,.06,-.03);cap.rotation.x=-.5;head.add(cap);
    [-1,1].forEach(s=>{const lk=mesh(G.cap,hairM);lk.scale.set(.09,.45,.12);lk.position.set(s*.35,-.38,-.1);lk.rotation.z=s*.06;head.add(lk);P['lock'+s]=lk});
    const back=mesh(G.cap,hairM);back.scale.set(.34,.5,.12);back.position.set(0,-.4,-.2);head.add(back);
    [-1,1].forEach(s=>{const f=mesh(G.sph,hairM);f.scale.set(.16,.07,.1);f.position.set(s*.15,.3,.22);f.rotation.z=s*.55;head.add(f)});
    const clip=mesh(G.box,'#ffd24a');clip.scale.set(.08,.03,.03);clip.position.set(.2,.24,.27);clip.rotation.z=-.4;head.add(clip)}
  if(sp.hs==='spiky'){const cap=mesh(new THREE.SphereGeometry(1,48,32,0,Math.PI*2,0,Math.PI*.5),hairM,{ow:.025});cap.scale.set(.36,.42,.36);cap.position.set(0,.07,-.03);cap.rotation.x=-.5;head.add(cap);
    const r=(s=>()=>{s=(s*16807)%2147483647;return s/2147483647})(7);for(let i=0;i<22;i++){const a=r()*Math.PI*2,el=.3+r()*.9;const c=mesh(G.cone,hairM,{ow:.05});const L=.16+r()*.12;c.scale.set(.07,L,.07);
      const dir=new THREE.Vector3(Math.cos(a)*Math.cos(el),Math.sin(el)+.2,Math.sin(a)*Math.cos(el)*.8+.15).normalize();c.position.copy(dir.clone().multiply(new THREE.Vector3(.33,.36,.33)));c.position.y+=.06;c.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),dir);head.add(c)}
    for(let i=0;i<5;i++){const c=mesh(G.cone,hairM,{ow:.05});c.scale.set(.065,.14,.065);c.position.set(-.2+i*.1,.29,.25);c.rotation.set(2.2,0,(i-2)*.3);head.add(c)}}
  root.userData.P=P;root.userData.sp=sp;return root}
// выражения: open (раскрытие век), brow (подъём), browTilt (злость), smile, mouthOpen
const EX3={neutral:{open:1,brow:0,tilt:0,smile:.3,mo:0},shock:{open:1.25,brow:.06,tilt:-.25,smile:0,mo:.9},sleep:{open:0,brow:0,tilt:.05,smile:.6,mo:.1},smug:{open:.6,brow:.02,tilt:.25,smile:.8,mo:0},happy:{open:.85,brow:.03,tilt:-.1,smile:1,mo:.4},angry:{open:.7,brow:-.02,tilt:.5,smile:-.4,mo:0}};
function pose(ch,o,t){const P=ch.userData.P;const e=Object.assign({},EX3[o.expr||'neutral']||EX3.neutral);const bl=(t+(o.seed||0))%3.2<.12?1:0;const open=Math.max(0,e.open*(1-bl));
  P.eyes.forEach((E,i)=>{const s=i?1:-1;E.lid.rotation.x=lerp(.25,-1.35,Math.min(1,open));E.lid.visible=open<.95;E.g.scale.setScalar(open>1?1.1:1);const lx=(o.look||0)*.02,ly=(o.lookY||0)*.02;[E.iris,E.pu,E.hl].forEach(m=>{m.position.x=lx+(m===E.hl?-.015:0);m.position.y=ly+(m===E.hl?.02:0)});E.iris.visible=E.pu.visible=E.hl.visible=open>.08});
  P.brows.forEach((b,i)=>{const s=i?1:-1;b.position.y=.17+e.brow+(o.browUp||0);b.rotation.z=Math.PI/2+s*e.tilt*.6});
  const mo=Math.max(e.mo,o.talk||0);P.cav.scale.set(.06+.01*mo,.008+.05*mo,.03);P.tongue.visible=mo>.3;P.lip.scale.set(1,Math.max(.2,1-e.smile*1.8)*(e.smile<0?-1:1),1);P.lip.position.y=.012-mo*.02;P.lip.visible=mo<.25;
  P.head.rotation.set((o.hx||0)+Math.sin(t*1.3)*.02,(o.hy||0)+Math.sin(t*.9)*.03,(o.hz||0));P.torso.scale.y=.36+Math.sin(t*2.2)*.006;
  const A=o.arms||{};P.arms.forEach((a,i)=>{const s=i?1:-1;const q=A[i?'r':'l']||[.12,0,0];a.g.rotation.set(q[2]||0,0,s*q[0]);a.el.rotation.set(q[1]||0,0,0)});
  const L=o.legs||{};P.legs.forEach((l,i)=>{const q=L[i?'r':'l']||[0,0,0];l.g.rotation.set(q[0],0,q[2]||0);l.kn.rotation.set(q[1],0,0)})}
