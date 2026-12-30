/* Kayuki Baito: adegan darurat. Pingsan, warga menelepon 119, 救急車 datang, diangkat dengan tandu, dibawa ke rumah sakit. */
(()=>{
const T3=THREE,V=(x=0,y=0,z=0)=>new T3.Vector3(x,y,z),S=Math.sin,P=Math.PI,L=(a,b,u)=>a+(b-a)*u,U=(t,a,b)=>Math.min(1,Math.max(0,(t-a)/(b-a))),halus=u=>u*u*(3-2*u),BY=window.KB_BYOUIN;
const p=places.darurat={g:new T3.Group(),obs:[],hot:[],bounds:[-12,12,-6,6],name:'🚑 きゅうきゅう',spawn:[0,1.2],w:10,d:7};scene.add(p.g);p.g.visible=false;
let jadi=0,fase='',t=0,latih=0,amb,warga=[],petugas=[],korban,tandu,hp,siren=0;
const M_=(c,o={})=>new T3.MeshStandardMaterial({color:c,roughness:.7,...o});
const kotak=(w,h,d,c,x,y,z,g=p.g,o)=>{const m=new T3.Mesh(new T3.BoxGeometry(w,h,d),M_(c,o));m.position.set(x,y,z);g.add(m);return m};
const cvt=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const x=new T3.CanvasTexture(c);x.encoding=R.outputEncoding;return x};
const orang=(lk,kit)=>{const m=makeChar({...DEF,...lk,style:Math.max(0,LOOK.style.indexOf(lk.s||'sedang'))});if(m.kit)Object.assign(m.kit,{aks:'',tag:''},kit);p.g.add(m);return m};
function bangun(){if(jadi)return;jadi=1;
 const langit=new T3.Mesh(new T3.PlaneGeometry(120,45),new T3.MeshBasicMaterial({fog:false,map:cvt(16,256,(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#5aa6e8');g.addColorStop(.7,'#bfe3f5');g.addColorStop(1,'#f4ead8');c.fillStyle=g;c.fillRect(0,0,w,h)})}));langit.position.set(0,14,-22);p.g.add(langit);
 kotak(60,.1,34,'#8f9a80',0,-.12,-4);kotak(60,.1,4.6,'#3b3f46',0,-.05,-2.5);for(let x=-28;x<30;x+=3)kotak(1.5,.02,.12,'#f4f6f8',x,.012,-2.5);[-4.7,-.3].forEach(z=>kotak(60,.02,.1,'#f4f6f8',0,.012,z));
 kotak(60,.12,4.4,'#cbb9a4',0,-.02,2.0);for(let x=-28;x<30;x+=.9)kotak(.03,.005,4.4,'#a99681',x,.042,2.0);kotak(60,.18,.18,'#e6e8ea',0,.04,-.18);kotak(60,.14,2.2,'#c4c6c8',0,-.03,-5.9);
 const jd=['コンビニ','ラーメン','かゆき書店','カフェ','くすり','パン','銀行','花屋'],wr=['#f2e8d8','#dfe8f2','#f4ddd2','#e3efe0','#efe4f4','#f6efd8'],pn=['#1557d6','#c0392b','#2e7d55','#8a5a3b','#6b4a9d','#d9822b'];
 for(let i=0;i<9;i++){const x=-22+i*5.5,h=3.6+(i*37%5)*.8,m=new T3.Mesh(new T3.PlaneGeometry(5.2,h),new T3.MeshLambertMaterial({map:cvt(384,Math.round(384*h/5.2),(c,w,H)=>{c.fillStyle=wr[i%6];c.fillRect(0,0,w,H);for(let y=30;y<H-190;y+=92)for(let k=0;k<4;k++){c.fillStyle='#6f93b5';c.fillRect(24+k*90,y,62,58);c.fillStyle='#ffffffaa';c.fillRect(24+k*90,y,62,8)}c.fillStyle=pn[i%6];c.fillRect(12,H-168,w-24,52);c.fillStyle='#fff';c.font='800 38px sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText(jd[i%8],w/2,H-140);c.fillStyle='#35465a';c.fillRect(30,H-104,w-60,104);c.strokeStyle='#dfe6ee';c.lineWidth=8;for(let k=0;k<4;k++)c.strokeRect(30+k*81,H-104,81,110)})}));m.position.set(x,h/2,-6.9);p.g.add(m)}
 [-7.5,6.8,11].forEach(x=>{kotak(.18,1.6,.18,'#7a5636',x,.8,-5.6);const b=new T3.Mesh(new T3.SphereGeometry(.85,14,10),M_('#4f9d65'));b.position.set(x,2.2,-5.6);p.g.add(b)});
 BY.nyata();amb=BY.amb.clone(true);amb.visible=false;p.g.add(amb);
 petugas=[0,1].map(i=>orang({gender:i,s:i?'kuncir':'pendek',hair:0,skin:1},{shirt:'#dfe3e8',apron:'#c9ced6'}));
 warga=[orang({gender:1,s:'bob',hair:1,skin:0},{shirt:'#f2b8c9'}),orang({gender:0,s:'shaggy',hair:2,skin:1},{shirt:'#5b7a4a'}),orang({gender:0,s:'rapi',hair:0,skin:2},{shirt:'#8fb6e8'})];
 korban=orang({gender:0,s:'sporty',hair:0,skin:1},{shirt:'#d9822b'});
 tandu=new T3.Group();p.g.add(tandu);kotak(2.0,.09,.62,'#f7f9fb',0,.62,0,tandu);kotak(1.9,.07,.54,'#e8771f',0,.70,0,tandu);kotak(.42,.10,.44,'#ffffff',-.72,.77,0,tandu);[-.82,.82].forEach(x=>[-.26,.26].forEach(z=>{kotak(.05,.52,.05,'#9aa5b1',x,.34,z,tandu);const r=new T3.Mesh(new T3.CylinderGeometry(.09,.09,.06,14),M_('#1d2026'));r.rotation.x=P/2;r.position.set(x,.09,z);tandu.add(r)}));[-.28,.28].forEach(z=>kotak(2.3,.04,.04,'#8d949b',0,.62,z,tandu));
 hp=kotak(.07,.14,.02,'#10151c',0,0,0)}
/* ---------- pose ---------- */
const BW=V(0,-1,0);
const lengan=(H,h,s,a,b)=>{const X=V(s,0,0),Q=V(1,0,0),d=v=>V(...v).normalize().applyAxisAngle(Q,-(H.bk||0)),q=h.arah(H,s<0?'RightArm':'LeftArm',X,d(a));h.arah(H,s<0?'RightForeArm':'LeftForeArm',X,d(b),q)};
const bungkuk=(H,a)=>{H.bk=a;H.B.Spine.rotateX(a*.45);H.B.Spine1.rotateX(a*.55);H.B.Head.rotateX(-a*.3)};
const jongkok=(H,h)=>{[['Left',1],['Right',-1]].forEach(([s,x])=>{const a=h.arah(H,s+'UpLeg',BW,V(x*.1,-.55,.82).normalize());h.arah(H,s+'Leg',BW,V(0,-.12,-1).normalize(),a)})};
const P_={tolong:(H,h)=>{jongkok(H,h);bungkuk(H,.5);[-1,1].forEach(s=>lengan(H,h,s,[s*.14,-.7,.68],[-s*.08,-.45+S(t*3+s)*.05,.9]))},
 telepon:(H,h)=>{lengan(H,h,-1,[-.35,-.35,.55],[.5,.82,-.1]);lengan(H,h,1,[.2,-.95,.15],[0,-.6,.8])},
 lambai:(H,h)=>{lengan(H,h,-1,[-.55,.6,.3],[-.2+S(t*7)*.35,.95,.15]);lengan(H,h,1,[.2,-.95,.15],[0,-.6,.8])},
 dorong:(H,h)=>{bungkuk(H,.15);[-1,1].forEach(s=>lengan(H,h,s,[s*.14,-.75,.6],[-s*.06,-.15,1]))}};
const tk=KB_TK.aksi;KB_TK.aksi=(g,H,dt,h)=>{tk(g,H,dt,h);if(cur=='darurat'&&g.peran){H.bk=0;g.peran(H,h)}};
/* taruh orang; turun=1 berarti berlutut */
const di=(g,x,z,hx,hz,peran,turun)=>{g.visible=true;g.position.set(x,turun?-.40:0,z);g.rotation.y=Math.atan2(hx-x,hz-z);g.peran=peran||null};
const baring=(g,x,y,z,u=1)=>{g.rotation.order='YXZ';g.rotation.set(-P/2*u,P/2,0);g.position.set(x,y*u,z)};
const K=()=>latih?korban:me;
/* posisi korban: kaki di x=.7, kepala ke arah -x */
function jalankan(){const k=K(),a=amb;
 let kx=.7,ky=.2,kz=1.15,bu=1,tx=0,tz=9;tandu.visible=false;petugas.forEach(q=>q.visible=false);a.visible=false;
 if(fase=='jatuh'){bu=halus(U(t,.5,1.4));const u=halus(U(t,1.2,2.8));
  di(warga[0],L(2.6,-.35,u),L(2.4,1.9,u),-.45,1.15,u>.95?P_.tolong:null,u>.95);di(warga[1],L(-3.2,-1.55,u),L(2.6,1.55,u),.2,1.6,u>.9?P_.telepon:null);di(warga[2],1.9,.45,.2,1.2,null);if(latih){warga[1].visible=false;di(me,-1.55,1.55,.2,1.4,P_.telepon)}}
 else if(fase){const datang=halus(U(t,0,2.6)),ax=fase=='datang'?L(17,-3.4,datang):-3.4;a.visible=true;a.position.set(fase=='jalan'?-3.4-t*t*1.6:ax,0,-1.45);a.rotation.y=-P/2;
  di(warga[1],-2.6,2.2,0,1,null);di(warga[2],2.3,1.9,0,1,null);if(latih)di(me,1.9,.7,0,1.2,null);
  if(fase=='datang'){const u=halus(U(t,2.6,4.6));di(warga[0],L(-.35,2.0,u),L(1.9,2.3,u),-.3,1.1,t<2.6?P_.tolong:null,t<2.6);
   if(t<2.6){warga[1].visible=true;di(warga[1],-1.55,1.7,-6,-1.4,P_.lambai)}
   if(t>2.5){tx=L(-1.4,-.1,u);tz=L(-.9,.35,u);const tiba=u>.98;tandu.visible=true;
    di(petugas[0],tiba?-.55:tx-1.35,tiba?1.85:tz,tiba?-.5:tx,tiba?1.15:tz,tiba?P_.tolong:P_.dorong,tiba);di(petugas[1],tiba?.45:tx+1.35,tiba?1.8:tz,tiba?.3:tx,tiba?1.15:tz,tiba?P_.tolong:P_.dorong,tiba)}}
  else if(fase=='periksa'){tx=-.1;tz=.35;tandu.visible=true;di(warga[0],2.0,2.3,-.3,1.1,null);di(petugas[0],-.6,1.85,-.55,1.15,P_.tolong,1);di(petugas[1],.45,1.8,.25,1.15,P_.tolong,1)}
  else if(fase=='angkat'){const naik=halus(U(t,.4,1.8)),geser=halus(U(t,2.2,4.6)),masuk=halus(U(t,4.8,6));tandu.visible=masuk<.98;di(warga[0],2.0,2.3,-1.5,0,null);
   tx=L(L(-.1,.1,geser),-2.9,masuk);tz=L(.35,-1.45,geser);kx=tx+.85;ky=L(.2,.82,naik);kz=L(1.15,tz,naik);if(masuk>0)kx=L(.95,-2.05,masuk);
   const hadap=naik<1;di(petugas[0],hadap?-.75:tx-1.3,hadap?L(1.85,1.0,naik):tz+(masuk?.5:0),hadap?-.5:tx-3,hadap?1.15:tz,hadap?P_.tolong:P_.dorong,naik<.4);di(petugas[1],hadap?.6:tx+1.35,hadap?L(1.8,1.0,naik):tz,hadap?.4:tx-3,hadap?1.15:tz,hadap?P_.tolong:P_.dorong,naik<.4);
   if(masuk>.97){k.visible=false;petugas.forEach((q,i)=>di(q,-.9+i*.8,-.35,-3,-1.4,null))}else k.visible=true}
  else if(fase=='jalan'){k.visible=false;di(warga[0],1.2,.5,-8,-1.4,P_.lambai)}}
 tandu.position.set(tx,0,tz);
 if(fase!='jalan'&&!(fase=='angkat'&&t>5.8)){k.visible=true;baring(k,kx,ky,kz,bu)}
 if(hp){const w=latih?me:warga[1],H=w.orang;hp.visible=(fase=='jatuh'&&t>2.8);if(hp.visible&&H){H.h.updateMatrixWorld(true);H.B.RightHand.getWorldPosition(hp.position)}}
 if(a.visible){const nyala=Math.sin(t*14)>0;BY.amb.userData.L&&BY.amb.userData.L.forEach((o,i)=>o.material.color.set((i?nyala:!nyala)?'#ff3030':'#5a0a0a'))}}
/* ---------- kamera ---------- */
const kp=V(),kl=V(),cp=V(),cl=V();let lompat=1;
function kamera(c,dt){let px=.2,py=2.5,pz=5.6,lx=-.2,ly=.65,lz=.6,fov=46;
 if(fase=='datang'&&t<2.8){px=1.6;py=2.6;pz=6.6;lx=-1;ly=.9;lz=-1}else if(fase=='periksa'){px=.3;py=2.2;pz=4.2;ly=.55;lz=1}else if(fase=='angkat'){px=1.2;py=3.0;pz=6.2;lx=-1.2;lz=-.4;fov=48}else if(fase=='jalan'){const x=amb.position.x;px=x+5.5;py=2.3;pz=3.6;lx=x-.5;ly=1.1;lz=-1.45;fov=50}
 cp.set(px,py,pz);cl.set(lx,ly,lz);if(lompat){lompat=0;kp.copy(cp);kl.copy(cl)}const k=1-Math.exp(-3.2*dt);kp.lerp(cp,k);kl.lerp(cl,k);c.fov=fov;c.near=.1;c.position.copy(kp);c.lookAt(kl);
 if(VW>VH)c.setViewOffset(VW,VH,VW*.21,0,VW,VH);else c.setViewOffset(VW,VH,0,VH*.2,VW,VH);c.updateProjectionMatrix();c.updateMatrixWorld()}
const fr=FX.render;FX.render=(r,sc,c,dt)=>{if(cur=='darurat'&&fase){t+=dt;hemi.intensity=.9;sun.position.set(-4,10,8);jalankan();kamera(c,dt)}fr(r,sc,c,dt)};
const setel=f=>{fase=f;t=0};
function selesai(){if(cur!='darurat'&&!fase)return;fase='';me.diam=false;me.peran=null;me.visible=true;me.rotation.order='XYZ';me.rotation.set(0,0,0);me.position.y=0;hemi.intensity=.55;const c=cam;c.clearViewOffset()}
window.KB_DARURAT={mulai(l){latih=l?1:0;bangun();window.KB_SHIFT&&KB_SHIFT.tutup();$('dlg').classList.remove('on');if(cur!='darurat')enter('darurat',cur);state='bus';document.body.classList.add('sisi');me.diam=true;me.peran=null;korban.visible=false;korban.diam=true;lompat=1;setel('jatuh')},
 fase(f){if(fase&&fase!=f){setel(f);if(f=='jalan')lompat=1}},selesai,get f(){return fase},get t(){return t}};
})();
