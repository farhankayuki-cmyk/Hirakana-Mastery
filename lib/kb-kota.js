/* Kayuki Baito: tata kota, latar Fuji & kota jauh, bus, eki + densha */
(()=>{
const K=places.kota,G=K.g,P2=Math.PI/2;
const grp=(x=0,y=0,z=0,p=G)=>{const g=new THREE.Group();g.position.set(x,y,z);p.add(g);return g};
const cv=(w,h,draw)=>{const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.anisotropy=8;return t};
const txt=(q,s,x,y,px,col,max)=>{q.textAlign='center';q.textBaseline='middle';q.fillStyle=col;do q.font=`900 ${px}px sans-serif`;while(q.measureText(s).width>max&&(px-=2)>8);q.fillText(s,x,y)};
const panel=(w,h,tex,x,y,z,p,ry=0)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:tex,transparent:true}));m.position.set(x,y,z);m.rotation.y=ry;p.add(m);return m};
const still=o=>o.traverse(m=>{m.castShadow=m.receiveShadow=false});

/* ---------- bersihkan area: kerucut lama & lahan stasiun ---------- */
G.children.slice().forEach(o=>{if(o.isMesh&&o.position.z<-50&&o.position.z>-80&&o.geometry.type=='CylinderGeometry')G.remove(o)});

/* ---------- Gunung Fuji (profil cekung, puncak salju bergerigi) ---------- */
const fujiMat=new THREE.MeshBasicMaterial({vertexColors:true,fog:false,color:'#ffffff'});
{const R=88,H=47,seg=96,rows=40,pos=[],col=[],idx=[];const rock=new THREE.Color('#3f5a94'),low=new THREE.Color('#6f8fbf'),snow=new THREE.Color('#f6f8ff'),sh=new THREE.Color('#b9c8ee');
  for(let j=0;j<=rows;j++){const t=j/rows,r=6+(R-6)*Math.pow(1-t,1.75),y=H*t;
    for(let i=0;i<=seg;i++){const a=i/seg*Math.PI*2,rr=r*(1+.025*Math.sin(a*7+t*9)+.02*Math.sin(a*17));pos.push(Math.cos(a)*rr,y,Math.sin(a)*rr*.55);
      const edge=.69+.055*Math.sin(a*11)+.04*Math.sin(a*23+1)+.02*Math.sin(a*47),lit=.5+.5*Math.cos(a-2.4);
      const c=t>edge?snow.clone().lerp(sh,1-lit):low.clone().lerp(rock,Math.min(1,t*1.5)).multiplyScalar(.86+.2*lit+.05*Math.sin(a*31));col.push(c.r,c.g,c.b)}}
  for(let j=0;j<rows;j++)for(let i=0;i<seg;i++){const a=j*(seg+1)+i,b=a+seg+1;idx.push(a,b,a+1,b,b+1,a+1)}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('color',new THREE.Float32BufferAttribute(col,3));g.setIndex(idx);
  const m=new THREE.Mesh(g,fujiMat);m.position.set(12,-.5,-168);m.frustumCulled=false;G.add(m)}
/* perbukitan di kaki gunung */
[[-100,-135,34,10],[-55,-128,26,7],[80,-132,34,11],[135,-122,38,14],[-150,-110,40,16]].forEach(([x,z,r,h])=>{const m=new THREE.Mesh(new THREE.SphereGeometry(1,24,10,0,7,0,P2),M('#5d7f9e'));m.scale.set(r,h,r*.5);m.position.set(x,-.5,z);G.add(m)});

/* ---------- perluasan kota pinggiran ---------- */
{const ground=M('#a7b0b8');[[-112,22,115,146],[155,22,116,146],[21,130,380,72]].forEach(([x,z,w,d])=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,d),ground);m.rotation.x=-P2;m.position.set(x,-.08,z);G.add(m)});
  let s=29;const r=()=>(s=(s*16807)%2147483647)/2147483647,box=new THREE.BoxGeometry(1,1,1),m4=new THREE.Matrix4(),q=new THREE.Quaternion();
  ['#f1e2cc','#d9c4bd','#c5d6cf','#c3cde0'].forEach((c,k)=>{const im=new THREE.InstancedMesh(box,M(c),130);for(let i=0;i<130;i++){const east=(i+k)%2,z=-40+r()*132,x=east?99+r()*44:(z>-36&&z<84?-94:-57)-r()*44,h=1.4+r()*2.2;im.setMatrixAt(i,m4.compose(V(x,h/2,z),q,V(2+r()*2,h,2+r()*1.5).multiplyScalar(x>86&&x<135&&z>4&&z<67?0:1)))}im.frustumCulled=false;G.add(im)})}

/* ---------- teluk, jembatan lengkung merah, kapal ---------- */
const water=new THREE.Mesh(new THREE.PlaneGeometry(340,16),M('#2f7fa8'));water.rotation.x=-P2;water.position.set(20,.02,-59);G.add(water);
const land=new THREE.Mesh(new THREE.PlaneGeometry(340,62),M('#8f9aa6'));land.rotation.x=-P2;land.position.set(20,.01,-98);G.add(land);
const bridge=(bx,len)=>{const b=grp(bx,0,-59);b.rotation.y=P2;const red='#d22f2f';rbox(len,.35,2.6,'#cbd5e1',0,2,0,b,.05);
  [-1.3,1.3].forEach(s=>{const pts=[];for(let i=0;i<=20;i++){const u=i/20*2-1;pts.push(V(u*len*.46,2+4.2*(1-u*u),s))}
    b.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),40,.19,7),M(red)));
    for(let i=2;i<19;i+=2){const p=pts[i];cyl(.05,.05,p.y-2,red,p.x,(p.y+2)/2,s,b)}rbox(len,.12,.1,red,0,2.55,s,b,.02)});
  [-len*.46,len*.46].forEach(x=>rbox(1.2,2,3,'#9aa3ab',x,1,0,b,.1));still(b)};
bridge(-38,20);bridge(66,20);
const boat=grp(-10,.1,-59);rbox(4.6,.7,1.5,'#f4f7fb',0,.35,0,boat,.3);rbox(2,.7,1.1,'#f4f7fb',-.4,1,0,boat,.15);rbox(1.8,.3,1.15,'#3b6ea5',-.4,1.05,0,boat,.04);cyl(.18,.22,.7,'#d22f2f',-.9,1.55,0,boat);
panel(1.8,.4,cv(256,56,q=>txt(q,'KAYUKI MARU',128,30,34,'#12408c',250)),1.1,.42,.77,boat);still(boat);

/* ---------- kota jauh: gedung berjendela, menara ---------- */
const winTex=(wall)=>[false,true].map(night=>cv(64,128,(q,w,h)=>{q.fillStyle=night?'#000':wall;q.fillRect(0,0,w,h);let s=wall.charCodeAt(2)+3;const r=()=>(s=(s*16807)%2147483647)/2147483647;
  for(let y=6;y<h-4;y+=10)for(let x=5;x<w-6;x+=11){const on=r()<.55;q.fillStyle=night?(on?(r()<.6?'#ffd98a':'#cfe8ff'):'#000'):(r()<.5?'#9cc7e8':'#6f98bd');q.fillRect(x,y,7,6)}}));
const winMats=['#c9d3df','#aebfd2','#e3d9cf','#8fa3bd'].map(w=>{const[d,n]=winTex(w);return new THREE.MeshLambertMaterial({map:d,emissive:'#ffffff',emissiveMap:n,emissiveIntensity:0})});
{let s=11;const r=()=>(s=(s*16807)%2147483647)/2147483647,box=new THREE.BoxGeometry(1,1,1),m4=new THREE.Matrix4(),q=new THREE.Quaternion(),L=winMats.map(()=>[]);
  for(let i=0;i<300;i++){const x=-130+r()*300,z=-69-r()*52,mid=Math.abs(x-12)<34,w=2+r()*3,h=(mid?2:3)+r()*r()*(mid?6:13);L[r()*4|0].push([x,h/2,z,w,h,2+r()*3])}
  /* pinggiran timur & barat */
  for(let i=0;i<90;i++){const east=i%2,z=-40+r()*132,x=east?100+r()*45:(z>-36&&z<84?-95:-58)-r()*45,h=3+r()*r()*14;if(x>86&&x<135&&z>4&&z<67){r();r();r();continue}L[r()*4|0].push([x,h/2,z,3+r()*3,h,3+r()*3])}
  L.forEach((list,k)=>{const im=new THREE.InstancedMesh(box,winMats[k],list.length);list.forEach(([x,y,z,w,h,d],i)=>im.setMatrixAt(i,m4.compose(V(x,y,z),q,V(w,h,d))));im.frustumCulled=false;G.add(im)})}
const glow=[];
const lit=(c)=>{const m=new THREE.MeshLambertMaterial({color:c,emissive:c,emissiveIntensity:0});glow.push(m);return m};
const bar=(a,b,r,m,p)=>{const d=b.clone().sub(a),c=new THREE.Mesh(new THREE.CylinderGeometry(r,r,d.length(),5),m);c.position.copy(a).addScaledVector(d,.5);c.quaternion.setFromUnitVectors(V(0,1,0),d.normalize());p.add(c)};
{const t=grp(-34,0,-82),o=lit('#f0561f'),w=lit('#fdfdfd'),H=30,half=y=>.55+6*Math.pow(1-y/H,2.1);
  for(let i=0;i<10;i++){const y0=i*H/10,y1=(i+1)*H/10,a=half(y0),b=half(y1),m=i==4||i==7?w:o;
    [[1,1],[1,-1],[-1,1],[-1,-1]].forEach(([x,z])=>bar(V(x*a,y0,z*a),V(x*b,y1,z*b),.2,m,t));
    [[V(-a,y0,a),V(b,y1,b)],[V(a,y0,a),V(-b,y1,b)],[V(-b,y1,b),V(b,y1,b)]].forEach(([p,q])=>bar(p,q,.09,m,t))}
  [12,22].forEach(y=>{const c=new THREE.Mesh(new THREE.BoxGeometry(half(y)*2+1.6,1.3,half(y)*2+1.6),w);c.position.y=y;t.add(c)});bar(V(0,H,0),V(0,H+7,0),.16,o,t)}
{const t=grp(58,0,-96),a=lit('#cfe4f5'),b=lit('#7fb3e6'),c=(r0,r1,h,y,m)=>{const x=new THREE.Mesh(new THREE.CylinderGeometry(r0,r1,h,12),m);x.position.y=y;t.add(x)};
  c(1.2,3,20,10,a);c(2.4,1.9,2,21,b);c(.8,1.2,10,27,a);c(1.6,1.3,1.6,32.5,b);c(.2,.5,9,38,a)}

/* ---------- layar & neon ala Shibuya / Shinjuku ---------- */
const screen=(lines,bg,fg,w,h)=>cv(256,Math.round(256*h/w),(q,W,H)=>{q.fillStyle=bg;q.fillRect(0,0,W,H);q.strokeStyle=fg;q.lineWidth=8;q.strokeRect(8,8,W-16,H-16);lines.forEach((s,i)=>txt(q,s,W/2,H*(i+.5)/lines.length,H/lines.length*.7,fg,W-30))});
[[-40,['日本語','がんばれ！'],'#d7263d'],[-29,['かゆき'],'#1557d6'],[-8,['K3','JAPANESE'],'#101a2e'],[4,['勉強','しよう'],'#e8481c'],[25,['カンポン','ジュパン'],'#1f7a45'],[37,['ゆめは','日本！'],'#7a2bb5']].forEach(([x,l,bg],i)=>{const h=5+i%3*2.5,sh=Math.min(3.2,h-1.6);
  panel(4.2,sh,screen(l,bg,'#ffffff',4.2,sh),x,h-sh/2-.3,-47.5,G);rbox(1,h*.8,.2,['#ffd23f','#ff5a7a','#4fd1ff'][i%3],x+2.6,h*.55,-47.5,G,.05);
  panel(.8,h*.75,cv(64,Math.round(64*h*.75/.8),(q,W,H)=>{const s=['ら','ー','め','ん'];s.forEach((c,j)=>txt(q,c,32,H*(j+.5)/4,44,'#1d1416',60))}),x+2.6,h*.55,-47.38,G)});

/* ---------- perempatan scramble depan stasiun ---------- */
{const white=M('#f4f4f4'),x0=16,z0=31;[1,-1].forEach(s=>{for(let i=-5;i<=5;i++){const m=new THREE.Mesh(new THREE.BoxGeometry(.28,.02,1.7),white);m.position.set(x0+i*.55,.075+(s>0?0:.004),z0+i*.55*s);m.rotation.y=s*Math.PI/4;m.receiveShadow=true;G.add(m)}})}

/* ---------- Eki: stasiun layang di belakang apaato ---------- */
const flat=(w,d,c,x,y,z)=>{const m=mesh(new THREE.BoxGeometry(w,.02,d),c,x,y,z,G);m.castShadow=false};
const EX=-36,DY=4.5,R1=-40.2,R2=-45.6; /* pusat stasiun, tinggi dek, dua jalur */
/* jembatan layang: dek, pagar, tiang */
rbox(210,.5,8.8,'#b9bec6',21,DY-.25,-42.9,G,.05);
[-38.6,-47.2].forEach(z=>{rbox(210,.75,.2,'#d5dade',21,DY+.3,z,G,.03);rbox(210,.12,.34,'#8d99a6',21,DY+.72,z,G,.03)});
{const cap=new THREE.InstancedMesh(new THREE.BoxGeometry(1.1,.7,8.2),M('#a7adb5'),24),leg=new THREE.InstancedMesh(new THREE.CylinderGeometry(.5,.6,DY-.9,14),M('#b9bec6'),48),m4=new THREE.Matrix4();let n=0,l=0;
 for(let i=0;i<24;i++){const x=-78+i*8.6;if(ROADX.some(a=>Math.abs(a-x)<3)||Math.abs(x-EX)<12)continue;cap.setMatrixAt(n++,m4.makeTranslation(x,DY-.75,-42.9));[-39.9,-45.9].forEach(z=>leg.setMatrixAt(l++,m4.makeTranslation(x,(DY-.9)/2,z)))}
 cap.count=n;leg.count=l;[cap,leg].forEach(o=>{o.castShadow=o.receiveShadow=true;o.frustumCulled=false;G.add(o)})}
[R1,R2].forEach(z=>{flat(208,2.7,'#8d8178',21,DY+.02,z);const t=new THREE.InstancedMesh(new THREE.BoxGeometry(.3,.08,2.2),M('#5b4636'),188),m=new THREE.Matrix4();for(let i=0;i<188;i++)t.setMatrixAt(i,m.makeTranslation(-82+i*1.1,DY+.08,z));t.frustumCulled=false;G.add(t);
 [-.7,.7].forEach(o=>rbox(208,.12,.12,'#4b5563',21,DY+.18,z+o,G,.02));rbox(208,.03,.03,'#2b2f3a',21,DY+4,z,G,.01)});
for(let x=-75;x<=117;x+=12){if(Math.abs(x-EX)<11)continue;[-38.75,-47.05].forEach(z=>cyl(.08,.1,4.7,'#7d8894',x,DY+2.3,z,G));rbox(.13,.13,8.3,'#7d8894',x,DY+4.5,-42.9,G,.02)}
/* gedung stasiun di bawah dek */
const glass='#8fd0ee';
flat(27,7,'#d9d4c9',EX,.02,-31.2);flat(24,.7,'#f2c94c',EX,.035,-32.9);
[[EX-7.6,7.6],[EX+7.6,7.6]].forEach(([x,w])=>{rbox(w,3.95,5,'#eee7d8',x,1.98,-36.2,G,.08);rbox(w+.1,.5,5.1,'#a8552f',x,.25,-36.2,G,.04);
  for(let i=-2;i<=2;i++){rbox(1.12,1.5,.08,'#4b5563',x+i*1.38,1.62,-33.68,G,.02);rbox(1,1.36,.1,glass,x+i*1.38,1.62,-33.66,G,.02)}});
rbox(7.8,1,5,'#eee7d8',EX,3.45,-36.2,G,.05);rbox(7.7,2.9,.2,'#cfd6de',EX,1.45,-38.5,G,.03);
rbox(23.4,.28,2.2,'#3fae49',EX,3.05,-32.9,G,.05);[-10.8,-4,4,10.8].forEach(o=>cyl(.1,.12,2.9,'#e5e9ee',EX+o,1.45,-32.1,G));
const ekiSign=cv(1024,128,(q,W,H)=>{q.fillStyle='#fff';q.fillRect(0,0,W,H);q.fillStyle='#3fae49';q.fillRect(0,0,W,16);q.fillRect(0,H-16,W,16);txt(q,'KR  かゆき駅  KAYUKI STATION',W/2,H/2+2,76,'#1f7a34',W-40)});
rbox(13,1.75,.22,'#2b2f3a',EX,5.35,-38.35,G,.05);panel(12.7,1.55,ekiSign,EX,5.35,-38.22,G);
panel(4.6,1.1,cv(512,128,q=>{q.fillStyle='#1557d6';q.fillRect(0,0,512,128);txt(q,'KAYUKI で日本語',256,44,46,'#fff',490);txt(q,'kayukiindonesia.com',256,96,34,'#ffe27a',490)}),EX-7.6,3.45,-33.64,G);
{const f=new THREE.Mesh(new THREE.CircleGeometry(.62,28),new THREE.MeshBasicMaterial({map:cv(128,128,q=>{q.fillStyle='#fff';q.beginPath();q.arc(64,64,62,0,7);q.fill();q.strokeStyle='#222';q.lineWidth=7;q.stroke();q.beginPath();q.moveTo(64,20);q.lineTo(64,64);q.lineTo(96,76);q.stroke()}),transparent:true}));f.position.set(EX+7.6,3.45,-33.62);G.add(f)}
[-2.4,-.8,.8,2.4].forEach(o=>{rbox(.3,.95,1.5,'#cfd6de',EX+o,.48,-35.6,G,.08);rbox(.34,.12,1.55,'#3fae49',EX+o,1,-35.6,G,.03)});
solid(K,EX,-36.2,23.2,5.2);
/* peron tengah di atas dek */
rbox(38,.75,2.6,'#c6cbd2',EX+1,DY+.38,-42.9,G,.03);[-41.75,-44.05].forEach(z=>flat(38,.2,'#f2c94c',EX+1,DY+.77,z));
for(let x=EX-15;x<=EX+18;x+=5.5)cyl(.09,.1,2.7,'#5b6673',x,DY+2,-42.9,G);rbox(37,.16,3.4,'#e9eef2',EX+1,DY+3.45,-42.9,G,.05);rbox(37.2,.3,.1,'#3fae49',EX+1,DY+3.4,-41.18,G,.02);
const eki2=cv(512,200,(q,W,H)=>{q.fillStyle='#fff';q.fillRect(0,0,W,H);txt(q,'かゆき',W/2,70,90,'#111',W-20);txt(q,'Kayuki',W/2,126,34,'#333',W-20);q.fillStyle='#3fae49';q.fillRect(0,150,W,50);txt(q,'しんおおくぼ ◀ ▶ しんじゅく',W/2,176,28,'#fff',W-20)});
[EX-9.5,EX+1.5,EX+12.5].forEach(x=>panel(2.8,1.1,eki2,x,DY+2.2,-42.7,G));
hot(K,EX,2.4,-33.4,22,4.6,1.4,{eki:1,go:'eki',x:EX,z:-31.6});
SPOTS.eki=['かゆきえき','Stasiun Kayuki',EX,-36,'#eee7d8','#3fae49',23];

/* ---------- Densha ---------- */
const carW=7.2,glassD='#1c2736',silver=new THREE.MeshStandardMaterial({color:'#dfe5ea',roughness:.3,metalness:.45});
const densha=(col,label,num)=>{const t=new THREE.Group();G.add(t);const doors=[];
  for(let i=0;i<5;i++){const c=grp(i*(carW+.35),0,0,t);rbox(carW,1.9,2.3,'#d7dde3',0,1.62,0,c,.22).material=silver;rbox(carW-.5,.22,1.7,'#9aa4ae',0,2.66,0,c,.08);rbox(1.8,.22,1.1,'#c3cbd3',0,2.86,0,c,.08);
    rbox(carW-.05,.18,2.34,col,0,.86,0,c,.03);rbox(carW-.05,.1,2.34,col,0,2.42,0,c,.02);
    [-2.2,0,2.2].forEach(x=>{[-1,1].forEach(s=>{const d=grp(x,0,s*1.17,c);[-.27,.27].forEach(o=>{const l=grp(o,0,0,d);rbox(.52,1.55,.05,'#c3cbd3',0,1.5,0,l,.02);rbox(.34,.66,.07,glassD,0,1.86,0,l,.02);if(o<0)rbox(.08,1.55,.06,col,-.24,1.5,0,l,.01);doors.push({l,o,s})})})});
    [-1.1,1.1].forEach(x=>rbox(1.25,.72,2.36,glassD,x,1.9,0,c,.04));
    [-2.6,2.6].forEach(x=>{rbox(1.5,.34,1.7,'#3a414b',x,.56,0,c,.08);[-.45,.45].forEach(o=>[-.72,.72].forEach(z=>{const w=cyl(.27,.27,.16,'#22232a',x+o,.42,z,c,14);w.rotation.x=P2}))})}
  const face=(x,ry,head)=>{const f=grp(x,0,0,t);f.rotation.y=ry;rbox(2.34,2.3,.3,col,0,1.55,0,f,.3);
    panel(2.02,1.95,cv(256,248,(q,W,H)=>{q.fillStyle='#10151d';q.fillRect(0,0,W,150);q.fillStyle='#27384d';q.fillRect(14,44,W-28,98);q.fillStyle='#10151d';q.fillRect(W/2-3,44,6,98);
      txt(q,label,W/2,24,26,'#eaffd8',W-70);[26,W-26].forEach(a=>{q.fillStyle=head?'#fffbe0':'#e5383b';q.beginPath();q.arc(a,24,10,0,7);q.fill()});txt(q,num,50,60,18,'#bfe3ff',80);
      q.fillStyle=col;q.fillRect(0,150,W,H-150);q.fillStyle='#10151d';for(let j=0;j<7;j++)for(let i=0;i<30;i++){q.beginPath();q.arc(i*9+(j%2)*4.5,154+j*9,4.2-j*.55,0,7);q.fill()}
      txt(q,'KAYUKI LINE',W/2,H-18,24,'#fff',W-20)}),0,1.6,.17,f)};
  const len=5*carW+4*.35;face(-carW/2-.1,-P2,false);face(len-carW/2+.1,P2,true);t.userData={len,doors};return t};
const lines=[{m:densha('#6fc43a','山手線 Yamanote','1513G'),z:R1,dir:1,stop:14},{m:densha('#e3262b','かゆき線 Kayuki','106K'),z:R2,dir:-1,stop:13}];
lines[0].x=-110;lines[0].st='run';lines[0].w=0;lines[1].x=95;lines[1].st='run';lines[1].w=0;
lines.forEach(L=>{if(L.dir<0)L.m.rotation.y=Math.PI});
const near=()=>Math.abs(me.position.x-EX)<13&&me.position.z<-27&&cur=='kota';
function moveTrain(L,dt){if(L.tahan){if(lines[0].st!='stop')return;L.tahan=0}const len=L.m.userData.len,mid=L.x+L.dir*(len/2-carW/2),to=(EX+2-mid)*L.dir;
  if(L.st=='stop'){L.w+=dt;const open=Math.min(1,L.w/.7)*Math.min(1,Math.max(0,(L.stop-10.2-L.w)/.7));
    L.m.userData.doors.forEach(d=>d.l.position.x=d.o*(1+open*.85));
    if(L.w>L.stop-9.5){L.st='go';L.v=0;if(near())toast('ドアが閉まります','Pintu akan ditutup')}}
  else{if(L.st=='run'&&to>0&&to<.25){L.st='stop';L.w=0;L.x+=L.dir*to;if(near()){toast('かゆき、かゆきです','Stasiun Kayuki');sfx.bell&&sfx.bell()}}
    else{L.v=L.st=='run'?(to>0?Math.max(1.6,Math.min(16,to*.55)):16):Math.min(16,(L.v||0)+dt*5);L.x+=L.dir*L.v*dt}
    if(L.dir>0&&L.x>118){L.x=-150;L.st='run'}if(L.dir<0&&L.x<-125){L.x=140;L.st='run';L.tahan=1}}
  L.m.position.set(L.x,DY,L.z)}
lines.forEach(L=>moveTrain(L,0));

/* ---------- Bus (3 jenis, promo Kayuki) ---------- */
const ad=(a,b,c,bg,fg)=>cv(768,128,(q,W,H)=>{q.fillStyle=bg;q.fillRect(0,0,W,H);txt(q,a,W/2,44,50,fg,W-24);txt(q,b+'  •  '+c,W/2,98,32,fg,W-24)});
const ADB=[ad('KAYUKI NIHONGO GAKKOU','日本語を学ぼう！','kayukiindonesia.com','#1557d6','#ffffff'),ad('KAMPUNG JEPANG CIANJUR','@kampungjepangcianjur','カンポン・ジュパン','#ffffff','#c4161c'),ad('K3 JAPANESE by Kayuki','こつこつ・かつ・かがやく','@k3japanese','#111418','#ffffff')];
const dest=(t)=>cv(256,56,(q,W,H)=>{q.fillStyle='#0b0d10';q.fillRect(0,0,W,H);txt(q,t,W/2,H/2+1,36,'#ffb02e',W-10)});
const paints={},paint=c=>paints[c]||(paints[c]=new THREE.MeshStandardMaterial({color:c,roughness:.32,metalness:.12}));
function busModel(type){const g=new THREE.Group();g.userData.bus=type;const dd=type=='hato',L=dd?6.2:5.4,H=dd?2.75:1.95,y0=.5,
  body={hato:'#ffd21a',city:'#f3ead4',toei:'#f7f8f6'}[type];
  rbox(1.936,H-.264,L,body,0,y0+H/2,0,g,.22).material=paint(body);
  const win=(y,h)=>{rbox(2.23,h,L-.9,glassD,0,y,-.05,g,.04);for(let z=-L/2+1.2;z<L/2-.6;z+=.95)rbox(2.31,h+.02,.1,body,0,y,z,g,.01);rbox(1.96,h+.08,.06,glassD,0,y,L/2+.005,g,.04);rbox(1.7,h*.7,.06,glassD,0,y,-L/2-.005,g,.03)};
  if(dd){win(1.55,.62);win(2.68,.55);rbox(2.24,.16,L+.02,'#e3262b',0,.82,0,g,.02);rbox(2.24,.08,L+.02,'#1f7fd1',0,.66,0,g,.02)}
  else{win(1.72,.82);if(type=='city'){rbox(2.24,.26,L+.02,'#1d3c96',0,1.14,0,g,.02);rbox(2.24,.3,L+.02,'#c9a24b',0,.68,0,g,.03)}else{rbox(2.24,.34,L+.02,'#72c24a',0,.82,0,g,.02);rbox(2.25,.62,1.1,'#72c24a',0,1.1,-L/2+.6,g,.02);const s=rbox(2.25,1.5,.34,'#f39223',0,1.35,-.5,g,.02);s.rotation.x=.5}}
  const top=y0+H;panel(1.7,.32,dest({hato:'はとバス・東京観光',city:'渋64　かゆき駅',toei:'都02　新宿駅'}[type]),0,top-.2,L/2+.05,g);
  [-1,1].forEach(s=>{panel(L*.74,dd?.62:.42,ADB[{hato:0,city:1,toei:2}[type]],s*1.14,dd?2.12:.93,dd?-.1:-.25,g,s*P2);
    rbox(.12,.3,.2,'#22232a',s*1.2,1.75,L/2+.05,g,.03);ball(.11,'#fff6c8',s*.75,.82,L/2+.02,g);rbox(.3,.16,.06,'#d22f2f',s*.78,.82,-L/2-.02,g,.02)});
  rbox(.62,1.45,.05,'#22303f',1.13,1.3,L/2-.75,g,.02).rotation.y=P2;
  panel(1.5,.3,cv(256,52,q=>{if(dd){q.fillStyle='#ffd21a';q.fillRect(0,0,256,52)}txt(q,'KAYUKI BUS',128,28,38,dd?'#e3262b':'#1d3c96',250)}),0,.95,L/2+.04,g);
  rbox(1.5,.14,L*.5,'#c8ced6',0,top+.07,-.4,g,.05);
  [-1.04,1.04].forEach(x=>[-L*.31,L*.31].forEach(z=>{const w=cyl(.42,.42,.3,'#1d1e24',x,.45,z,g,18);w.rotation.z=P2;const h=cyl(.2,.2,.32,'#b9c0c8',x,.45,z,g,12);h.rotation.z=P2}));
  return g}
/* bus yang bisa dinaiki */
bus.children.slice().forEach(c=>bus.remove(c));bus.add(busModel('city'));
[['hato','x',10,1,7,-30],['toei','x',-14,-1,8,40],['city','z',48,1,6.5,5]].forEach(([type,axis,line,dir,sp,off])=>{const m=busModel(type);G.add(m);traffic.push({m,axis,sp:sp*dir});
  if(axis=='x'){m.position.set(off,0,line+dir);m.rotation.y=dir*P2}else{m.position.set(line-dir,0,off);m.rotation.y=dir>0?0:Math.PI}});
/* bus wisata parkir di depan stasiun */
{const m=busModel('hato');m.position.set(-23.4,0,-30.4);G.add(m);solid(K,-23.4,-30.4,2.4,6.4)}

/* ---------- menu stasiun (siap untuk pindah kota) ---------- */
const TUJUAN=[['shinjuku','新宿','しんじゅく','Shinjuku',200],['shibuya','渋谷','しぶや','Shibuya',200],['osaka','大阪','おおさか','Osaka',8500],['kyoto','京都','きょうと','Kyoto',8000]];
const EKI=window.KB_EKI={tujuan:TUJUAN,kota:{}}; /* nanti: EKI.kota.shinjuku=()=>enter('shinjuku') */
function ekiMenu(){dialog('🚉 かゆき駅 · Stasiun Kayuki','<b>どこへ 行きますか。</b><br>Mau pergi ke mana?',TUJUAN.map(([id,k,kana,n,h])=>[`${k}<small>${kana} · ${n} · ¥${h}</small>`,()=>{audio();say(kana);
  if(EKI.kota[id]){$('dlg').classList.remove('on');return EKI.kota[id](h)}toast('じゅんびちゅう',`Kereta ke ${n} segera dibuka`)}]),[['📖 Kata di stasiun',ekiKata],['Tutup']])}
function ekiKata(){dialog('駅のことば · Kata di stasiun','Ketuk untuk mendengar.',[['えき','stasiun'],['でんしゃ','kereta listrik'],['きっぷ','tiket'],['かいさつ','gerbang tiket'],['のりば','peron'],['つぎ','berikutnya'],['のりかえ','ganti kereta'],['でぐち','pintu keluar']].map(([j,i])=>[`${j}<small>${i}</small>`,()=>{audio();say(j)}]),[['← Kembali',ekiMenu],['Tutup']])}
const _act=act;act=function(d){if(!d.eki)return _act(d);audio();walkTo(d.x,d.z,ekiMenu)};

/* ---------- kamera pemandangan ---------- */
VIEW.pano={el:.3,ly:7.2,d:1};
{const dock=$('dock'),b=document.createElement('button');b.id='panob';b.innerHTML='🗻<span>Panorama</span>';b.className='glass free';dock.parentElement.append(b);
  const st=document.createElement('style');st.textContent=`#panob{position:absolute;left:calc(10px + env(safe-area-inset-left));bottom:calc(10px + env(safe-area-inset-bottom));width:58px;height:58px;padding:3px 0;border-radius:50%;font-size:19px;line-height:1.15}#panob span{display:block;font-size:8.5px}
.touch #dock button{width:auto;min-width:46px;flex:0 0 auto;padding:5px 3px;white-space:nowrap}.touch #dock button span{font-size:9px}.touch #dock.mini{display:grid;grid-template-columns:1fr 1fr;border-radius:18px;padding:4px 6px}.touch #dock.mini button{min-width:52px;font-size:16px;padding:2px}.touch #dock.mini span{font-size:8px}`;document.head.append(st);
  const fit=()=>{if(!dock.offsetParent)return;dock.classList.remove('mini');const room=dock.parentElement.clientWidth-(parseFloat(getComputedStyle(dock).left)||0)-228;if(document.querySelector('.touch')&&dock.scrollWidth>room)dock.classList.add('mini')};
  addEventListener('resize',()=>setTimeout(fit,250));setInterval(fit,1500);let prev='sedang';
  b.onclick=()=>{if(cur!='kota')return toast('そと で みよう','Keluar ruangan dulu');audio();if(SV.set.view=='pano')SV.set.view=prev;else{prev=SV.set.view;SV.set.view='pano';toast('富士山が 見えます','Gunung Fuji terlihat')}}}
if(SV.set.view=='pano')SV.set.view='dekat';

/* ---------- tiap frame ---------- */
/* kamera dekat: maju bila ada bangunan di belakang pemain */
let lk=9.4;const bebas=(a,L)=>{let m=L;for(const o of K.obs){if(a.x>o[0]-.5&&a.x<o[1]+.5&&o[3]-o[2]>1.8&&o[1]-o[0]>1.8&&o[2]>a.z&&o[2]-a.z<L)m=Math.min(m,Math.max(3.4,o[2]-a.z-.3))}lk+=(m-lk)*(m<lk?.25:.04);return lk};
const _town=townLife,tint=new THREE.Color();let T=0,pk=0;
townLife=function(dt){_town(dt);T+=dt;lines.forEach(L=>moveTrain(L,dt));
  /* di peron, kamera mundur & turun agar densha terlihat utuh */
  
  if(SV.set.view!='pano'){const C={atas:[.72,.42,58],sedang:[.56,.31,52],langit:[.34,.2,50],dekat:[.3,.2,46]}[SV.set.view]||[.56,.31,52],[el,pitch,fov]=C;
    const dkt=SV.set.view=='dekat',base=dkt?me.position.z:Math.max(camZ,me.position.z-1),aim=V(dkt?me.position.x*.7+camX*.3:camX,1.2,base+(me.position.z+2.2-base)*pk),len=dkt?bebas(aim,9.4):cam.position.distanceTo(V(camX,1.2,camZ))*.74,e=el+(.82-el)*pk,pt=pitch+(.62-pitch)*pk;
    cam.position.set(aim.x,aim.y+Math.sin(e)*len,aim.z+Math.cos(e)*len);cam.fov=fov-14*pk;cam.lookAt(aim.x,cam.position.y-Math.tan(pt)*10,cam.position.z-10);cam.updateProjectionMatrix()}
  boat.position.x+=dt*1.1;if(boat.position.x>60)boat.position.x=-60;
  const h=hour(),night=h<5.5||h>=18.5,dusk=(h>=16&&h<18.5)||(h>=5.5&&h<7);
  tint.set(night?'#48558f':dusk?'#ffc4b0':weather()=='ame'?'#aab4c4':'#ffffff');fujiMat.color.lerp(tint,Math.min(1,dt*3+.02));
  const on=night?1:h>=17?.5:0;winMats.forEach(m=>m.emissiveIntensity=on*.9);glow.forEach(m=>m.emissiveIntensity=on*.75)};
window.KB_KOTA={lines,ekiMenu};
})();
