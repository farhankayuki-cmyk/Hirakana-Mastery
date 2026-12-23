/* Karakter 3D hewan peliharaan Kayuki. Dibuat sendiri dari bentuk dasar dengan corak warna per titik. */
(function(){
THREE.ColorManagement.legacyMode=false;
const T=THREE,V=(x,y,z)=>new T.Vector3(x,y,z),C=h=>new T.Color(h);
const mat=(o)=>new T.MeshPhysicalMaterial(Object.assign({roughness:.62,clearcoat:.15,clearcoatRoughness:.6,sheen:.5,sheenRoughness:.5,sheenColor:C('#ffffff')},o));
const padu=(a,b,t)=>C(a).lerp(C(b),Math.min(1,Math.max(0,t)));
const halus=(a,b,x)=>{const t=Math.min(1,Math.max(0,(x-a)/(b-a)));return t*t*(3-2*t)};
/* bola lonjong dengan corak: f(x,y,z) pada bola satuan mengembalikan warna */
function blob(rx,ry,rz,f,bentuk){
 const g=new T.SphereGeometry(1,72,56),p=g.attributes.position,col=[];
 for(let i=0;i<p.count;i++){
  let x=p.getX(i),y=p.getY(i),z=p.getZ(i);const c=C(typeof f==='function'?f(x,y,z):f);col.push(c.r,c.g,c.b);
  let s=bentuk?bentuk(x,y,z):1;p.setXYZ(i,x*rx*s,y*ry*s,z*rz*s);
 }
 g.setAttribute('color',new T.Float32BufferAttribute(col,3));g.computeVertexNormals();
 const m=new T.Mesh(g,mat({vertexColors:true}));m.castShadow=m.receiveShadow=true;return m;
}
function ekor(titik,rad,warna){
 const k=new T.CatmullRomCurve3(titik.map(a=>V(...a))),N=48,R=24,fr=k.computeFrenetFrames(N,false),pos=[],col=[],idx=[];
 for(let i=0;i<=N;i++){const t=i/N,o=k.getPointAt(t),r=rad(t),c=C(warna(t));
  for(let j=0;j<=R;j++){const a=j/R*Math.PI*2,v=o.clone().addScaledVector(fr.normals[i],Math.cos(a)*r).addScaledVector(fr.binormals[i],Math.sin(a)*r);pos.push(v.x,v.y,v.z);col.push(c.r,c.g,c.b)}}
 for(let i=0;i<N;i++)for(let j=0;j<R;j++){const a=i*(R+1)+j,b=a+R+1;idx.push(a,b,a+1,b,b+1,a+1)}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('color',new T.Float32BufferAttribute(col,3));g.setIndex(idx);g.computeVertexNormals();
 const m=new T.Mesh(g,mat({vertexColors:true,side:T.DoubleSide}));m.castShadow=true;
 const grp=new T.Group();grp.add(m);
 [0,1].forEach(t=>{const s=new T.Mesh(new T.SphereGeometry(rad(t),24,16),mat({color:C(warna(t))}));s.position.copy(k.getPointAt(t));grp.add(s)});
 return grp;
}
function taruh(p,m,x,y,z,rx,ry,rz){m.position.set(x,y,z);if(rx||ry||rz)m.rotation.set(rx||0,ry||0,rz||0);p.add(m);return m}
const bola=(r,warna,o)=>new T.Mesh(new T.SphereGeometry(r,32,24),mat(Object.assign({color:C(warna)},o||{})));
function telinga(luar,dalam,w,h,ujung){
 const g=new T.Group(),lancip=(x,y,z)=>y>0?1-.0*y:1;
 const a=blob(w,h,w*.5,(x,y)=>ujung&&y>.55?ujung:luar);const p=a.geometry.attributes.position;
 for(let i=0;i<p.count;i++){const y=p.getY(i)/h;if(y>-.2){const s=1-halus(-.2,1,y)*.86;p.setX(i,p.getX(i)*s);p.setZ(i,p.getZ(i)*s)}}
 a.geometry.computeVertexNormals();g.add(a);
 const b=blob(w*.55,h*.62,w*.2,dalam);const q=b.geometry.attributes.position;
 for(let i=0;i<q.count;i++){const y=q.getY(i)/(h*.62);if(y>-.2)q.setX(i,q.getX(i)*(1-halus(-.2,1,y)*.86))}
 b.geometry.computeVertexNormals();b.position.set(0,-h*.12,w*.38);g.add(b);return g;
}
function mata(p,x,y,z,iris,sedih){
 [-1,1].forEach(s=>{
  const e=new T.Group();e.position.set(s*x,y,z);e.rotation.y=s*.28;
  const putih=bola(.165,'#101528',{roughness:.08,clearcoat:1,sheen:0});putih.scale.set(1,sedih?.72:1.12,.6);e.add(putih);
  const ir=bola(.11,iris,{roughness:.15,clearcoat:1,sheen:0,emissive:C(iris),emissiveIntensity:.25});ir.scale.set(1,.9,.3);ir.position.set(0,-.045,.085);e.add(ir);
  const k1=new T.Mesh(new T.SphereGeometry(.048,16,12),new T.MeshBasicMaterial({color:0xffffff}));k1.position.set(.045,.06,.11);e.add(k1);
  const k2=k1.clone();k2.scale.setScalar(.45);k2.position.set(-.05,-.05,.115);e.add(k2);
  if(sedih){const al=ekor([[-.13,.2+s*.04,.07],[0,.23,.1],[.13,.2+s*-.04,.07]],()=>.022,()=>'#5a3a22');e.add(al)}
  p.add(e);
 });
}
function mulut(p,y,z,sedih){
 const d=sedih?1:-1;
 [-1,1].forEach(s=>p.add(ekor([[0,y,z],[s*.055,y+d*.04,z-.008],[s*.12,y+d*.005,z-.04]],()=>.016,()=>'#3a2230')));
}
function pipi(p,x,y,z){[-1,1].forEach(s=>{const m=new T.Mesh(new T.CircleGeometry(.11,24),new T.MeshBasicMaterial({color:'#ff6f87',transparent:true,opacity:.38,depthWrite:false}));m.position.set(s*x,y,z);m.rotation.y=s*.55;m.scale.y=.6;p.add(m)})}

const DEF={
 neko:{bulu:'#f6a04d',gelap:'#c96a1e',krem:'#fff3df'},
 inu:{bulu:'#d8883a',gelap:'#b86a22',krem:'#fff5e4'},
 kitsune:{bulu:'#ef5a1f',gelap:'#4a2418',krem:'#ffffff'},
 ryuu:{bulu:'#21a891',gelap:'#0f6b63',krem:'#ffe7a8'}
};

function buat(jenis,tahap,pakai,sedih){
 const d=DEF[jenis],r=new T.Group(),badan=new T.Group(),kepala=new T.Group();r.add(badan);r.add(kepala);
 const naga=jenis==='ryuu';
 /* badan */
 const bw=jenis==='inu'?.74:jenis==='neko'?.6:jenis==='kitsune'?.58:.68;
 taruh(badan,blob(bw,.74,bw*.92,(x,y,z)=>{
  const perut=halus(.3,.62,z)*halus(.85,.35,y)*halus(.85,.45,Math.abs(x));
  if(naga){const sisik=Math.sin(y*19)>.82?'#e8bd5a':d.krem;return padu(d.bulu,sisik,perut)}
  let c=d.bulu;if(jenis==='neko'&&z<.2&&Math.sin(y*11+Math.abs(x)*3)>.55)c=d.gelap;
  return padu(c,d.krem,perut);
 },(x,y)=>1+(y<0?-y*.12:-y*.12)),0,.72,0);
 /* kaki */
 const kaki=jenis==='kitsune'?d.gelap:d.bulu,tapak=jenis==='kitsune'?d.gelap:naga?d.bulu:d.krem;
 [-1,1].forEach(s=>{
  taruh(badan,blob(.27,.27,.34,kaki),s*bw*.72,.3,.14);
  taruh(badan,blob(.2,.13,.27,tapak),s*bw*.66,.12,.46);
  if(naga)[-1,0,1].forEach(j=>taruh(badan,bola(.035,'#fff1c4',{roughness:.3}),s*bw*.66+j*.1,.09,.71));
  const tangan=new T.Mesh(new T.CapsuleGeometry(.12,.36,8,20),mat({color:C(d.bulu)}));tangan.castShadow=true;taruh(badan,tangan,s*bw*.55,.8,bw*.68,-.35,0,s*.22);
  taruh(badan,bola(.135,tapak),s*bw*.5,.55,bw*.78);
 });
 /* ekor */
 if(jenis==='neko')badan.add(ekor([[.2,.35,-.45],[.8,.3,-.45],[1.05,.8,-.25],[.9,1.3,-.2],[1.12,1.55,-.2]],t=>.13-.03*t,t=>t>.86?d.krem:Math.sin(t*26)>.5?d.gelap:d.bulu));
 if(jenis==='inu')badan.add(ekor([[.1,.6,-.55],[.62,.75,-.75],[.85,1.3,-.55],[.5,1.55,-.45],[.32,1.28,-.45]],t=>.2+.07*Math.sin(t*3.14),t=>t>.55?d.krem:d.bulu));
 if(jenis==='kitsune')badan.add(ekor([[.2,.4,-.45],[.85,.32,-.55],[1.25,.85,-.4],[1.22,1.45,-.3],[.95,1.95,-.3]],t=>Math.max(.02,.12+.34*Math.sin(Math.min(1,t*1.02)*3.14)*(1-t*.25)),t=>t>.72?d.krem:d.bulu));
 if(naga){
  badan.add(ekor([[.1,.35,-.5],[.75,.22,-.55],[1.2,.45,-.15],[1.15,.95,.05]],t=>.24*(1-t*.8),()=>d.bulu));
  const h=new T.Shape();h.moveTo(0,0);h.quadraticCurveTo(.14,.1,0,.3);h.quadraticCurveTo(-.14,.1,0,0);
  taruh(badan,new T.Mesh(new T.ExtrudeGeometry(h,{depth:.05,bevelEnabled:true,bevelSize:.02,bevelThickness:.02}),mat({color:C('#ffb02e')})),1.15,.95,.02,0,0,-.2);
  const w=new T.Shape();w.moveTo(0,0);w.bezierCurveTo(.35,.85,.95,1.05,1.35,.8);w.quadraticCurveTo(1.05,.62,1.12,.3);w.quadraticCurveTo(.82,.42,.72,.05);w.quadraticCurveTo(.45,.22,0,0);
  const wg=new T.ExtrudeGeometry(w,{depth:.03,bevelEnabled:true,bevelSize:.03,bevelThickness:.03,curveSegments:24});
  const bsr=[.62,.82,1.05][tahap];
  [-1,1].forEach(s=>{const sayap=new T.Group();const m=new T.Mesh(wg,mat({color:C('#7be0c6'),side:T.DoubleSide,clearcoat:.6}));m.castShadow=true;sayap.add(m);
   sayap.add(ekor([[0,0,.03],[.4,.7,.03],[.85,.93,.03],[1.35,.8,.03]],t=>.05*(1-t*.7),()=>d.gelap));
   sayap.scale.set(s*bsr,bsr,bsr);sayap.position.set(s*.35,1.05,-.52);sayap.rotation.y=s*.3;badan.add(sayap);r.userData['sayap'+s]=sayap});
  [0,1,2,3].forEach(i=>taruh(badan,new T.Mesh(new T.ConeGeometry(.09-i*.01,.2,16),mat({color:C('#ffb02e')})),0,1.3-i*.28,-.55-Math.sin(i)*.08,-1.1-i*.2));
 }
 /* kepala */
 const hw=jenis==='neko'?.93:jenis==='inu'?.9:jenis==='kitsune'?.88:.84;
 const hy=1.84;kepala.position.set(0,hy,.06);
 taruh(kepala,blob(hw,.76,.76,(x,y,z)=>{
  const depan=halus(.1,.45,z);
  if(naga)return padu(d.bulu,'#2fc4a8',halus(.3,1,y));
  if(jenis==='kitsune'){const p=halus(.14,-.08,y+.0-Math.abs(x)*.42)*depan;return padu(d.bulu,d.krem,p)}
  const masker=halus(-.02,-.24,y+Math.abs(x)*.12)*depan;
  if(jenis==='inu'){const alis=halus(.19,.11,Math.hypot(Math.abs(x)-.34,y-.36))*depan,tengah=halus(.16,.05,Math.abs(x))*halus(.2,-.1,y)*depan;return padu(d.bulu,d.krem,Math.max(masker,alis,tengah))}
  let c=d.bulu;if(y>.45&&[0,-.28,.28].some(k=>Math.abs(x-k*(1+(1-y)*.3))<.055))c=d.gelap;if(Math.abs(x)>.72&&y<.2&&y>-.3&&Math.sin(y*26)>.55)c=d.gelap;
  return padu(c,d.krem,masker);
 },(x,y)=>jenis==='inu'?1+.07*halus(-.6,-.2,y)*halus(.3,-.2,y)*Math.abs(x):jenis==='kitsune'?1+.2*Math.max(0,1-Math.abs(y+.3)*3)*halus(.55,.95,Math.abs(x)):jenis==='neko'?1+.08*halus(.1,-.4,y)*halus(.4,.9,Math.abs(x))*halus(-.8,-.45,y):1),0,0,0);
 /* moncong */
 if(jenis==='neko'){
  [-1,1].forEach(s=>taruh(kepala,blob(.17,.13,.13,d.krem),s*.12,-.27,.67));
  taruh(kepala,blob(.075,.05,.05,'#ff7d93'),0,-.19,.8);mulut(kepala,-.29,.805,sedih);
  [-1,1].forEach(s=>[-.04,-.13].forEach((y,i)=>kepala.add(ekor([[s*.42,-.2-i*.09,.66],[s*.75,-.17-i*.11,.62],[s*1.08,-.17-i*.17,.45]],()=>.007,()=>'#ffffff'))));
 }else if(jenis==='inu'){
  taruh(kepala,blob(.3,.22,.27,d.krem),0,-.25,.64);taruh(kepala,blob(.11,.08,.08,'#2a1c22'),0,-.15,.93);mulut(kepala,-.3,.915,sedih);
  if(!sedih)taruh(kepala,blob(.08,.11,.04,'#ff7d93'),0,-.4,.86,.25);
 }else if(jenis==='kitsune'){
  const m=blob(.25,.19,.4,(x,y)=>y>.15?d.bulu:d.krem,(x,y,z)=>1);const p=m.geometry.attributes.position;
  for(let i=0;i<p.count;i++){const z=p.getZ(i)/.4;if(z>0){const s=1-z*.55;p.setX(i,p.getX(i)*s);p.setY(i,p.getY(i)*s)}}m.geometry.computeVertexNormals();
  taruh(kepala,m,0,-.23,.66);taruh(kepala,blob(.08,.065,.06,'#2a1c22'),0,-.2,1.06);mulut(kepala,-.31,.93,sedih);
 }else{
  taruh(kepala,blob(.46,.29,.42,(x,y)=>padu('#3fd0b4',d.krem,halus(.15,-.25,y))),0,-.27,.55);
  [-1,1].forEach(s=>taruh(kepala,bola(.04,'#0b4b45'),s*.14,-.16,.95));mulut(kepala,-.33,.97,sedih);
  if(!sedih)taruh(kepala,new T.Mesh(new T.ConeGeometry(.035,.09,12),mat({color:C('#ffffff')})),.09,-.38,.92,Math.PI);
 }
 mata(kepala,jenis==='neko'?.34:.32,.02,jenis==='inu'?.7:.71,{neko:'#3fae5a',inu:'#7a4a22',kitsune:'#f0a417',ryuu:'#e8a317'}[jenis],sedih);
 pipi(kepala,.53,-.2,naga?.6:.63);
 /* telinga dan tanduk */
 if(jenis==='neko')[-1,1].forEach(s=>taruh(kepala,telinga(d.bulu,'#ffb3a7',.3,.44),s*.52,.66,0,0,0,-s*.36));
 if(jenis==='inu')[-1,1].forEach(s=>taruh(kepala,telinga(d.bulu,d.krem,.27,.36),s*.54,.66,.02,0,0,-s*.42));
 if(jenis==='kitsune')[-1,1].forEach(s=>taruh(kepala,telinga(d.bulu,d.krem,.34,.68,d.gelap),s*.55,.78,-.04,0,0,-s*.4));
 if(naga){
  const pj=[.55,.8,1.05][tahap];
  [-1,1].forEach(s=>{kepala.add(ekor([[s*.35,.58,0],[s*.52,.58+.3*pj,-.1],[s*.5,.6+.62*pj,-.34]],t=>.13*(1-t*.82),t=>'#ffcf5c'));
   [0,1,2].forEach(i=>taruh(kepala,new T.Mesh(new T.ConeGeometry(.11-i*.02,.36-i*.06,14),mat({color:C('#7be0c6')})),s*(.83-i*.03),.12-i*.21,-.05,0,0,-s*(1.45+i*.18)))});
  taruh(kepala,new T.Mesh(new T.ConeGeometry(.1,.24,14),mat({color:C('#ffb02e')})),0,.82,-.05);
 }
 /* aksesori */
 const emas=()=>mat({color:C('#ffc93c'),metalness:.85,roughness:.24,clearcoat:1,sheen:0});
 if(pakai==='hachimaki'){
  const t=new T.Mesh(new T.CylinderGeometry(hw*.875,hw*.955,.17,64,1,true),mat({color:C('#ffffff'),side:T.DoubleSide}));t.scale.z=.82/.9*(hw>.9?.95:1);taruh(kepala,t,0,.36,0);
  taruh(kepala,bola(.1,'#d62839'),0,.36,.73).scale.z=.3;
  [-1,1].forEach(s=>taruh(kepala,new T.Mesh(new T.BoxGeometry(.1,.42,.04),mat({color:C('#ffffff')})),hw*.9+.06,.2+s*.04,-.15,0,0,s*.35+.5));
 }
 if(pakai==='mafura'){
  const s=new T.Mesh(new T.TorusGeometry(bw*.72,.14,20,64),mat({color:C('#d62839'),roughness:.85}));s.castShadow=true;taruh(badan,s,0,1.24,.04,Math.PI/2).scale.set(1,.95,1.1);
  taruh(badan,new T.Mesh(new T.CapsuleGeometry(.12,.34,6,16),mat({color:C('#b51f30'),roughness:.85})),.24,.96,bw*.86,-.2,0,.16).scale.z=.55;
 }
 if(pakai==='megane'){
  const b=mat({color:C('#1d3568'),metalness:.5,roughness:.25,sheen:0});
  [-1,1].forEach(s=>{taruh(kepala,new T.Mesh(new T.TorusGeometry(.23,.027,12,48),b),s*.33,.02,.86,0,s*.2);
   const l=new T.Mesh(new T.CircleGeometry(.22,40),new T.MeshPhysicalMaterial({color:C('#cfe6ff'),transparent:true,opacity:.14,roughness:0,clearcoat:1,depthWrite:false}));taruh(kepala,l,s*.33,.02,.86,0,s*.2)});
  kepala.add(ekor([[-.11,.05,.89],[0,.09,.92],[.11,.05,.89]],()=>.022,()=>'#1d3568'));
 }
 if(pakai==='oukan'){
  const m=new T.Group(),b=new T.Mesh(new T.CylinderGeometry(.34,.3,.17,48,1,true),emas());b.material.side=T.DoubleSide;m.add(b);
  for(let i=0;i<5;i++){const a=i/5*Math.PI*2;taruh(m,new T.Mesh(new T.ConeGeometry(.1,.26,20),emas()),Math.sin(a)*.3,.2,Math.cos(a)*.3);
   taruh(m,bola(.045,'#ffe08a',{metalness:.8,roughness:.2}),Math.sin(a)*.3,.35,Math.cos(a)*.3);
   taruh(m,bola(.05,i%2?'#2a7fff':'#e0294a',{roughness:.05,clearcoat:1}),Math.sin(a)*.325,0,Math.cos(a)*.325)}
  m.scale.setScalar(1.18);taruh(kepala,m,0,.77,.08,-.04);
 }
 /* proporsi per tahap */
 kepala.scale.setScalar([1.08,1,.94][tahap]);
 badan.scale.setScalar([.86,.96,1.04][tahap]);
 kepala.position.y=hy*[.91,.975,1.035][tahap]+(tahap===0?.04:0);
 const luar=new T.Group();luar.add(r);luar.scale.setScalar([.8,.91,1][tahap]);luar.userData={kepala,badan,sayap:r.userData,hy:kepala.position.y};
 return luar;
}

function panggung(){
 const s=new T.Scene();
 s.add(new T.HemisphereLight(0xfff4e8,0x7d86b8,.72));
 const key=new T.DirectionalLight(0xfff0dc,.92);key.position.set(2.6,5,4);key.castShadow=true;key.shadow.mapSize.set(1024,1024);key.shadow.radius=6;key.shadow.bias=-.002;
 Object.assign(key.shadow.camera,{left:-3,right:3,top:4,bottom:-2});s.add(key);
 const rim=new T.DirectionalLight(0x9fd0ff,.8);rim.position.set(-4,3,-3);s.add(rim);
 const rim2=new T.DirectionalLight(0xffc48a,.35);rim2.position.set(4,1.5,-3);s.add(rim2);
 const alas=new T.Group();
 const a=new T.Mesh(new T.CylinderGeometry(1.55,1.7,.24,72),mat({color:C('#f7e9c6'),roughness:.4,clearcoat:.8}));a.position.y=-.13;a.receiveShadow=true;alas.add(a);
 const e=new T.Mesh(new T.TorusGeometry(1.57,.035,12,96),mat({color:C('#f2b134'),metalness:.8,roughness:.25,sheen:0}));e.rotation.x=Math.PI/2;e.position.y=-.01;alas.add(e);
 s.add(alas);return {s,alas};
}
function perender(w,h,dpr){
 const r=new T.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});
 r.setPixelRatio(dpr);r.setSize(w,h,false);r.outputEncoding=T.sRGBEncoding;r.shadowMap.enabled=true;r.shadowMap.type=T.PCFSoftShadowMap;
 return r;
}
function kamera(asp){const k=new T.PerspectiveCamera(30,asp,.1,50);k.position.set(0,2.35,8.4);k.lookAt(0,1.4,0);return k}
function buang(o){o.traverse(m=>{if(m.geometry)m.geometry.dispose();if(m.material)m.material.dispose()})}

let foto,fp,fk;const cache={};
function gambar(jenis,tahap,pakai,sedih){
 const id=[jenis,tahap,pakai,sedih?1:0].join('|');if(cache[id])return cache[id];
 if(!foto){foto=perender(360,360,1);fp=panggung();fp.alas.visible=false;fk=kamera(1);fk.position.set(0,2.2,8.8);fk.lookAt(0,1.45,0)}
 const h=buat(jenis,tahap,pakai,sedih);h.rotation.y=-.3;fp.s.add(h);foto.render(fp.s,fk);
 const url=foto.domElement.toDataURL('image/png');fp.s.remove(h);buang(h);return cache[id]=url;
}

let hidup;
function tampil(el,jenis,tahap,pakai,sedih,senang){
 if(!hidup){
  const ren=perender(360,330,Math.min(2,devicePixelRatio||1)),P=panggung(),cam=kamera(360/330),cv=ren.domElement;
  cv.style.cssText='width:100%;max-width:360px;height:auto;display:block;margin:auto;touch-action:pan-y;cursor:grab;position:relative';
  hidup={ren,P,cam,cv,h:null,sudut:-.3,v:0,tarik:null,lompat:0};
  cv.onpointerdown=e=>{hidup.tarik=e.clientX;cv.setPointerCapture(e.pointerId)};
  cv.onpointermove=e=>{if(hidup.tarik!==null){hidup.v=(e.clientX-hidup.tarik)*.012;hidup.sudut+=hidup.v;hidup.tarik=e.clientX}};
  cv.onpointerup=cv.onpointercancel=()=>{hidup.tarik=null};
  const diam=matchMedia('(prefers-reduced-motion:reduce)').matches;
  (function putar(ms){
   requestAnimationFrame(putar);if(!cv.isConnected||!cv.offsetParent)return;
   const t=ms/1000||0,o=hidup;if(!o.h)return;
   if(o.tarik===null){o.sudut+=o.v;o.v*=.93;const tuju=-.3+(diam?0:Math.sin(t*.5)*.28);o.sudut+=(tuju-o.sudut)*.025}
   o.h.rotation.y=o.sudut;
   const u=o.h.userData,l=Math.max(0,o.lompat-t);
   o.h.position.y=l>0?Math.abs(Math.sin(l*7))*.35:0;
   if(!diam){u.badan.scale.y=u.badan.scale.x*(1+Math.sin(t*2.4)*.018);u.kepala.position.y=u.hy+Math.sin(t*2.4)*.018;u.kepala.rotation.z=Math.sin(t*.9)*.05;
    [-1,1].forEach(s=>{const w=u.sayap['sayap'+s];if(w)w.rotation.y=s*(.3+Math.sin(t*(l>0?12:2.2))*.22)})}
   o.ren.render(o.P.s,o.cam);
  })();
 }
 if(hidup.h){hidup.P.s.remove(hidup.h);buang(hidup.h)}
 hidup.h=buat(jenis,tahap,pakai,sedih);hidup.P.s.add(hidup.h);
 if(senang)hidup.lompat=performance.now()/1000+1.4;
 el.appendChild(hidup.cv);hidup.h.rotation.y=hidup.sudut;hidup.ren.render(hidup.P.s,hidup.cam);
}
window.Pet3D={gambar,tampil};
})();
