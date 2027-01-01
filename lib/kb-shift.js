/* Kayuki Baito: adegan kerja 3D untuk 10 bidang SSW. Muncul selama shift: karakter benar-benar bekerja. */
(()=>{
const T=THREE,V3=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),S=Math.sin,C=Math.cos,P=Math.PI;
const K=places.kerja=(()=>{const g=new T.Group();scene.add(g);g.visible=false;return places.kerja={g,obs:[],hot:[],bounds:[-4,4,-3,3],name:'しごと',w:10,d:8,spawn:[0,0]}})();
let cur2='',t=0,isi=null,upd=null,cast=[];
const G=(x=0,y=0,z=0,p=isi)=>{const g=new T.Group();g.position.set(x,y,z);p.add(g);return g};
const B=(w,h,d,c,x,y,z,p=isi,r=.04)=>rbox(w,h,d,c,x,y,z,p,r),Y=(a,b,h,c,x,y,z,p=isi)=>cyl(a,b,h,c,x,y,z,p,18),O=(r,c,x,y,z,p=isi)=>ball(r,c,x,y,z,p);
const ruang=(lantai,lantai2,papan,dinding,band,judul)=>{const f=floorTex(lantai,lantai2,papan);f.repeat.set(9,7);const m=mesh(new T.PlaneGeometry(18,14),new T.MeshLambertMaterial({map:f}),0,0,0,isi);m.rotation.x=-P/2;m.castShadow=false;
 if(dinding){B(18,5.2,.3,dinding,0,2.6,-3.6);B(18,.24,.34,band,0,3.5,-3.55);sign(judul,5,.8,band,'#fff',0,4.1,-3.4,isi)}};
const jendela=x=>{B(2,1.5,.1,'#fff',x,2.2,-3.43);B(1.8,1.3,.1,'#9fd3f5',x,2.2,-3.38);B(.07,1.3,.04,'#fff',x,2.2,-3.31)};
const orang=(baju,rambut,opt,x,z,ry,aksi)=>{const o=person(baju,rambut,opt);isi.add(o);o.position.set(x,0,z);o.rotation.y=ry;o.aksi=aksi||'';cast.push(o);return o};
/* arah lengan: x<0 = sisi kanan badan, +z = depan */
const lengan=(H,h,sisi,a,b)=>{const L=V3(sisi,0,0),X=V3(1,0,0),d=v=>V3(...v).normalize().applyAxisAngle(X,-(H.bk||0)),q=h.arah(H,sisi<0?'RightArm':'LeftArm',L,d(a));h.arah(H,sisi<0?'RightForeArm':'LeftForeArm',L,d(b),q)};
const badan=(H,a)=>{H.bk=a;H.B.Spine.rotateX(a*.45);H.B.Spine1.rotateX(a*.55);H.B.Head.rotateX(-a*.3)};
const tangan=(s,out=V3())=>{const H=me.orang;if(!H)return out.set(me.position.x,1,me.position.z+.4);H.h.updateMatrixWorld(true);return H.B[s<0?'RightHand':'LeftHand'].getWorldPosition(out)};
const tengah=()=>tangan(-1).add(tangan(1)).multiplyScalar(.5);
const helm=c=>{const g=G();const s=mesh(new T.SphereGeometry(.17,20,10,0,P*2,0,P*.5),M(c),0,0,0,g);Y(.2,.2,.025,c,0,0,0,g);return()=>{const H=me.orang;if(!H)return;H.h.updateMatrixWorld(true);H.B.Head.getWorldPosition(g.position);g.position.y+=.17}};
const tongkat=(c,r,len)=>{const g=G();Y(r,r,len,c,0,0,0,g);return g};
const antara=(g,a,b)=>{g.position.copy(a).add(b).multiplyScalar(.5);g.quaternion.setFromUnitVectors(V3(0,1,0),b.clone().sub(a).normalize())};
/* tiap adegan: kembalikan fungsi per bingkai */
const ADEGAN={
kaigo(){ruang('#e8cfa8','#c9a878',true,'#efe4f7','#6b5b95','かいご · Panti lansia');jendela(-3);jendela(3);B(1.3,.5,2.2,'#d8c7ee',-3.4,.35,-2);B(1.3,.18,.6,'#fff',-3.4,.68,-2.7);
 const kursi=G(0,0,.4);B(.7,.1,.6,'#3b4a63',0,.62,0,kursi);B(.7,.72,.1,'#3b4a63',0,1,-.3,kursi);[-.42,.42].forEach(x=>{const r=mesh(new T.TorusGeometry(.34,.045,10,26),M('#222'),x,.34,-.05,kursi);r.rotation.y=P/2;B(.08,.08,.5,'#8a93a5',x,.82,0,kursi);Y(.1,.1,.06,'#222',x*.8,.1,.5,kursi).rotation.z=P/2;B(.07,.07,.3,'#111',x*.62,1.34,-.42,kursi)});B(.6,.1,.42,'#c9574f',0,.76,.2,kursi);
 const nenek=orang('#f2c4cf','#d9d9de',{bun:true,pants:'#6b7280',glasses:true},0,.42,0,'duduk');nenek.position.y=.06;nenek.diam=1;/* duduk tetap: kursi bergerak, kakinya tidak ikut melangkah */
 [-.2,.2].forEach(x=>{B(.24,.04,.24,'#8a93a5',x,.05,.68,kursi);B(.04,.54,.04,'#8a93a5',x*1.5,.33,.56,kursi)});
 me.pose=(H,h)=>{[-1,1].forEach(s=>lengan(H,h,s,[s*.14,-.72,.68],[-s*.05,-.12,1]))};
 return t=>{const z=-.9+(t*.55)%2.4;me.position.set(0,0,z-.62);me.rotation.y=0;kursi.position.z=z+.3;nenek.position.z=z+.32}},
gaishoku(){ruang('#e9c58f','#b98a54',true,'#f7e6c9','#a8322d','しょくどう · Restoran');jendela(-3);[-2.8,-1.4,1.4,2.8].forEach(x=>Y(.22,.22,.45,'#d63a2f',x,3,-3.2));
 const meja=(x,z)=>{Y(.62,.62,.08,'#8a5a3b',x,.88,z);Y(.08,.08,.86,'#5b3a2a',x,.43,z)};meja(1.45,.7);meja(-2.5,-1.4);
 orang('#3f7fbf','#1d1416',{pants:'#26303f'},2.25,.7,-P/2,'duduk');orang('#e0a100','#4a2c1a',{long:true},-2.5,-2.1,0,'duduk');
 const nampan=G();B(.66,.04,.44,'#3b2a20',0,0,0,nampan);const mk=Y(.17,.11,.13,'#c01f34',-.14,.09,0,nampan);Y(.14,.14,.02,'#f4d58d',-.14,.16,0,nampan);Y(.08,.07,.14,'#e8f4ff',.18,.09,0,nampan);const uap=[0,1,2].map(i=>O(.035,'#ffffff',0,0,0));
 me.pose=(H,h)=>{[-1,1].forEach(s=>lengan(H,h,s,[s*.16,-.92,.3],[-s*.12,.02,1]))};
 return t=>{const x=-.25+Math.min(1,t/2.2)*.75;me.position.set(x,0,.75);me.rotation.y=P/2-.55;const p=tengah();nampan.position.set(p.x,p.y+.04,p.z);nampan.rotation.y=me.rotation.y;uap.forEach((u,i)=>{const k=(t*.8+i/3)%1;u.position.set(p.x-.1+S(k*6+i)*.04,p.y+.25+k*.35,p.z);u.scale.setScalar(1-k)})}},
shokuhin(){ruang('#dfe7ea','#c3cfd4',false,'#eef5f0','#1f7a45','しょくひん · Pabrik makanan');jendela(-3);jendela(3);
 B(7,.14,.8,'#3a3f46',0,.86,1);B(7,.1,.9,'#9aa4ad',0,.74,1);[-3,-1.5,0,1.5,3].forEach(x=>B(.12,.7,.7,'#7b858e',x,.35,1));
 const box=Array.from({length:7},()=>{const g=G(0,.95,1);B(.55,.08,.4,'#2b2b33',0,0,0,g);B(.24,.07,.3,'#fff',-.13,.07,0,g);O(.07,'#c01f34',-.13,.12,0,g);const l=G(.13,.08,0,g);[[0,0,'#e58a2b'],[.07,.08,'#3f9b46'],[-.06,-.08,'#f4d03f']].forEach(([x,z,c])=>O(.07,c,x,0,z,l));g.lauk=l;return g});
 const ayam=O(.085,'#b5651d',0,0,0);const topi=helm('#ffffff');
 me.pose=(H,h)=>{const k=(S(t*5.2)+1)/2;badan(H,.22);lengan(H,h,-1,[-.15,-.82+k*.2,.55],[.04,-.5+k*.55,.86]);lengan(H,h,1,[.2,-.85,.45],[-.08,-.2,.97])};
 return t=>{me.position.set(0,0,.28);me.rotation.y=0;box.forEach((g,i)=>{const x=((i*1.02+t*1.15)%7.14)-3.57;g.position.x=x;g.lauk.visible=x>-.1});const p=tangan(-1);ayam.position.set(p.x,p.y-.06,p.z+.04);topi()}},
nougyou(){ruang('#7a5a38','#6b4d2e',false);const air=B(7.4,.04,4.6,'#4f7f86',0,.03,.2);
 const bibit=[];for(let i=-5;i<=5;i++)for(let j=-3;j<=4;j++){const g=G(i*.62,0,j*.55);[-.25,0,.25].forEach(a=>{const m=Y(.008,.028,.42,'#7cc24a',a*.2,.22,0,g);m.rotation.z=-a});bibit.push([g,i,j])}
 [-4.2,4.2].forEach(x=>B(.7,.25,5,'#5f9a3c',x,.12,.2));B(3,1.2,1.6,'#b5483b',-3,.6,-3.6);Y(0,2.1,.8,'#3b3b44',-3,1.6,-3.6);[[2.5,-4],[4,-3.6],[1,-4.4]].forEach(([x,z])=>{Y(.12,.16,1,'#6b4a2e',x,.5,z);O(.75,'#4f8f3a',x,1.4,z)});
 bibit.forEach(([g,i,j])=>{if(Math.abs(i)<=1&&j>=0&&j<=2)g.visible=false});
 const baru=[-.45,0,.45].map(x=>{const g=G(x,0,1.1);[-.25,0,.25].forEach(a=>{const m=Y(.008,.028,.42,'#8fd655',a*.2,.22,0,g);m.rotation.z=-a});return g});
 const pegang=G();Y(.012,.04,.3,'#8fd655',0,0,0,pegang);const caping=G();Y(.02,.42,.2,'#d9b466',0,0,0,caping);
 me.pose=(H,h)=>{const k=(S(t*4.4)+1)/2;badan(H,.95+k*.2);lengan(H,h,-1,[-.2,-.9,.4],[.1,-.95+k*.3,.35]);lengan(H,h,1,[.25,-.8,.55],[-.2,-.7,.7])};
 return t=>{me.position.set(0,0,.55);me.rotation.y=.35;const n=(t*4.4+P/2)/(P*2)|0;baru.forEach((g,i)=>g.visible=i<n);const p=tangan(-1);pegang.position.set(p.x,p.y-.08,p.z);const H=me.orang;if(H){H.B.Head.getWorldPosition(caping.position);caping.position.y+=.2}}},
chikusan(){ruang('#c9a15e','#b08a4a',true,'#b5483b','#7a2a22','ちくさん · Peternakan');[-4,-2.4,2.4,4].forEach(x=>B(.14,1,.14,'#fff',x,.5,-2.2));B(9,.1,.1,'#fff',0,.85,-2.2);B(9,.1,.1,'#fff',0,.5,-2.2);[[-3.4,-2.9],[3.3,-2.9]].forEach(([x,z])=>B(1.2,.7,.9,'#e0b84c',x,.35,z));
 B(2.6,.26,.62,'#6b4a2e',.1,.17,1.55);B(2.4,.1,.46,'#d9a94a',.1,.32,1.55);
 const babi=(x,z,ry)=>{const g=G(x,0,z);g.rotation.y=ry;const bd=O(.42,'#f2b3ae',0,.52,0,g);bd.scale.set(.95,.9,1.3);const k=G(0,.62,.55,g);O(.27,'#f4bdb8',0,0,0,k);Y(.12,.13,.14,'#e99a95',0,-.05,.26,k).rotation.x=P/2;[-.14,.14].forEach(a=>{Y(0,.1,.18,'#e99a95',a,.25,0,k);O(.035,'#222',a*.8,.07,.23,k)});[-.22,.22].forEach(a=>[-.3,.3].forEach(b=>Y(.08,.08,.28,'#e8a29d',a,.14,b,g)));g.k=k;return g};
 const b1=babi(-.85,2.35,P+.35),b2=babi(.15,2.4,P),b3=babi(1.15,2.35,P-.35);const ember=G();Y(.2,.15,.3,'#7b858e',0,0,0,ember);Y(.18,.18,.03,'#d9a94a',0,.15,0,ember);const pakan=Array.from({length:14},()=>O(.035,'#e0b84c',0,0,0));
 me.pose=(H,h)=>{badan(H,.3);[-1,1].forEach(s=>lengan(H,h,s,[s*.15,-.8,.6],[-s*.06,-.25+S(t*5)*.12,.96]))};
 return t=>{me.position.set(.1,0,.62);me.rotation.y=0;const p=tengah();ember.position.set(p.x,p.y,p.z+.1);ember.rotation.x=.75+S(t*5)*.15;pakan.forEach((o,i)=>{const k=(t*1.6+i/14)%1;o.position.set(p.x+S(i*7)*.12,p.y-k*(p.y-.38),p.z+.22+k*(1.55-p.z-.22))});[b1,b2,b3].forEach((b,i)=>b.k.position.y=.56+Math.abs(S(t*4+i*2))*.1)}},
koujou(){ruang('#c9ced4','#b6bcc3',false,'#dfe5ea','#4b5563','こうじょう · Manufaktur');jendela(-3);jendela(3);
 B(3.2,.12,.9,'#8a5a3b',0,.92,1);[-1.4,1.4].forEach(x=>B(.14,.9,.7,'#4b5563',x,.45,1));B(.6,.22,.45,'#2f6fb0',0,1.09,1);Y(.1,.1,.06,'#d0d5db',-.12,1.23,1);Y(.1,.1,.06,'#d0d5db',.14,1.23,1);
 const roda=(x,y,z,r,c)=>{const g=G(x,y,z);const m=mesh(new T.TorusGeometry(r,r*.28,8,20),M(c),0,0,0,g);for(let i=0;i<8;i++){const a=i*P/4;B(r*.34,r*.34,r*.5,c,C(a)*r*1.3,S(a)*r*1.3,0,g,.01)}return g};const r1=roda(-2.6,2.3,-3.3,.5,'#e0a100'),r2=roda(-1.55,1.85,-3.3,.34,'#8a93a5'),r3=roda(2.5,2.2,-3.3,.45,'#c01f34');
 B(1.4,.1,.6,'#3a3f46',-1.05,1.03,1);B(1.4,.1,.6,'#3a3f46',1.15,1.03,1);const part=Array.from({length:4},()=>B(.2,.14,.2,'#c8ced6',0,1.15,1));
 const bor=G();Y(.06,.06,.26,'#ff9d2e',0,0,0,bor).rotation.x=P/2;Y(.014,.014,.18,'#555',0,-.11,.1,bor);const percik=Array.from({length:10},()=>O(.014,'#ffd24a',0,0,0));const topi=helm('#2f6fb0');
 me.pose=(H,h)=>{badan(H,.25);lengan(H,h,-1,[-.14,-.8,.6],[.08,-.35+Math.max(0,S(t*3.4))*-.2,.93]);lengan(H,h,1,[.14,-.82,.56],[-.08,-.35,.93])};
 return t=>{me.position.set(0,0,.32);me.rotation.y=0;const p=tangan(-1);bor.position.set(p.x,p.y+.02,p.z+.06);percik.forEach((o,i)=>{const k=(t*3+i/10)%1;o.visible=S(t*3.4)>0;o.position.set(.02+C(i*2.4)*k*.35,1.27+S(i*1.7)*k*.25-k*k*.2,1)});[r1,r3].forEach(r=>r.rotation.z=t*1.6);r2.rotation.z=-t*2.3;part.forEach((o,i)=>o.position.x=((i*.55+t*.6)%2.2)-1.1+ (i%2?1.3:-1.3));topi()}},
kensetsu(){ruang('#b9925f','#a47f50',false);[-3,-1,1,3].forEach(x=>{B(.14,4,.14,'#b5483b',x,2,-2.6)});[1.3,2.6,3.9].forEach(y=>B(6.4,.14,.5,'#d98a2b',0,y,-2.6));B(.3,5,.3,'#e0b000',4,2.5,-3);B(3.6,.2,.2,'#e0b000',2.4,4.9,-3);
 const beban=G(1.2,3.4,-3);Y(.012,.012,1.4,'#333',0,.75,0,beban);B(1.1,.2,.2,'#8a93a5',0,0,0,beban);[[-2.8,1],[-2.5,1.5],[2.8,1.2]].forEach(([x,z])=>Y(.22,.26,.5,'#ff7a1a',x,.25,z));B(.9,.35,.6,'#a8a29a',-2,.18,-.8);
 B(1.5,.14,.5,'#c79a62',0,.84,1);[-.6,.6].forEach(x=>B(.12,.8,.4,'#8a5a3b',x,.4,1));const paku=Y(.02,.02,.2,'#555',-.06,1,1);const palu=G();Y(.025,.025,.36,'#8a5a3b',0,0,0,palu);B(.2,.1,.1,'#555a62',0,.19,0,palu);const debu=Array.from({length:8},()=>O(.025,'#ffd24a',0,0,0));const topi=helm('#ffd21f');
 me.pose=(H,h)=>{const k=Math.abs(S(t*4.6));badan(H,.3+(1-k)*.15);lengan(H,h,-1,[-.3,-.75+k*.7,.55],[.05,-.6+k*1.5,.8-k*.35]);lengan(H,h,1,[.18,-.82,.52],[-.08,-.35,.93])};
 return t=>{me.position.set(0,0,.36);me.rotation.y=.12;const p=tangan(-1),k=Math.abs(S(t*4.6));palu.position.set(p.x,p.y+.02,p.z+.14);palu.rotation.x=1.5-k*1.4;paku.position.y=1-Math.min(.08,t*.025);debu.forEach((o,i)=>{o.visible=k<.3;o.position.set(-.06+C(i*.8)*(.3-k)*.9,1.05+S(i*.8)*(.3-k)*.5,1.1)});beban.position.x=1.2+S(t*.9)*.5;topi()}},
koukuu(){ruang('#6b7078','#646972',false);B(.22,.02,9,'#ffd21f',0,.02,-1);[-2,2].forEach(x=>B(.1,.02,9,'#fff',x,.02,-1));
 const pes=G(0,0,-6);const bd=Y(.75,.75,5,'#f4f7fb',0,1.5,0,pes);bd.rotation.x=P/2;O(.75,'#f4f7fb',0,1.5,2.5,pes).scale.z=1.2;B(.9,.28,.1,'#1c2b45',0,1.78,3.3,pes);B(7,.14,1.2,'#d5dde8',0,1.25,-.3,pes);[-2,2].forEach(x=>Y(.34,.34,.9,'#1557d6',x,.95,0,pes).rotation.x=P/2);B(.14,1.6,1,'#1557d6',0,2.6,-2.2,pes);[-.5,.5].forEach(x=>Y(.2,.2,.18,'#222',x,.25,.8,pes).rotation.z=P/2);
 B(10,1.6,.3,'#cfd6df',0,.8,-12);sign('かゆき空港 KAYUKI AIRPORT',6,.8,'#1557d6','#fff',0,3.9,-9,isi);
 const w=[tongkat('#ff7a1a',.035,.5),tongkat('#ff7a1a',.035,.5)];B(.5,.4,.02,'#ffd21f',0,0,0,G(0,-5,0));
 me.pose=(H,h)=>{const k=(S(t*4.2)+1)/2;[-1,1].forEach(s=>lengan(H,h,s,[s*.85,-.1+k*.25,.3],[s*(.5-k*.8),.55+k*.45,.35]))};
 return t=>{me.position.set(0,0,1.3);me.rotation.y=0;pes.position.z=-6.2+Math.min(2.2,t*.7);[-1,1].forEach((s,i)=>{const p=tangan(s),H=me.orang;if(!H)return;const e=H.B[s<0?'RightForeArm':'LeftForeArm'].getWorldPosition(V3()),d=p.clone().sub(e).normalize();antara(w[i],p,p.clone().addScaledVector(d,.5))})}},
building(){ruang('#cfd8df','#bcc7cf',false,'#e6eef5','#2b6cb0','ビルクリーニング · Gedung');[-3.4,-1.15,1.15,3.4].forEach(x=>jendela(x));B(.5,.7,.4,'#ffd21f',2.1,.35,.4);Y(.03,.03,.5,'#555',2.1,.9,.4);Y(0,.22,.5,'#ffd21f',-2.3,.25,1.3);
 const gagang=tongkat('#8a93a5',.025,1),kep=G();B(.56,.08,.22,'#2f6fb0',0,0,0,kep);B(.6,.04,.26,'#fff',0,-.05,0,kep);const kilau=Array.from({length:9},(_,i)=>O(.035,'#ffffff',0,0,0));
 me.pose=(H,h)=>{const s=S(t*3.6)*.28;badan(H,.32);lengan(H,h,-1,[-.1+s*.6,-.85,.5],[.08+s,-.55,.83]);lengan(H,h,1,[.1+s*.6,-.7,.7],[-.08+s,-.12,.98])};
 return t=>{me.position.set(0,0,.5);me.rotation.y=.2;const x=S(t*3.6)*.85,uj=V3(x,.09,1.7);const a=tengah();antara(gagang,a.clone().add(a.clone().sub(uj).multiplyScalar(.18)),uj);gagang.scale.y=gagang.position.distanceTo(uj)*2;kep.position.set(x,.09,1.7);kilau.forEach((o,i)=>{const k=(t*.9+i/9)%1;o.position.set(S(i*5.3)*1.3,.08,1.2+C(i*3.1)*.6);o.scale.setScalar(S(k*P))})}},
gyogyou(){ruang('#8a6a45','#765838',true);const laut=B(18,.5,4,'#2f7fb5',0,-.05,-4.6);B(8,.6,.2,'#1f5f8b',0,.3,-2.2);B(8,.12,.34,'#e8c9a4',0,.64,-2.2);Y(.06,.06,2.4,'#e8e8e8',-3,1.2,-2.1);B(.9,.5,.02,'#c01f34',-2.55,2.2,-2.1);
 const omb=Array.from({length:12},(_,i)=>B(.8,.08,.2,'#bfe6ff',-5.5+i,.23,-3.4-(i%3)*.8));[[2.2,.6],[2.7,1.2],[-2.4,1]].forEach(([x,z])=>{B(.6,.4,.5,'#2f6fb0',x,.2,z);[0,1,2].forEach(i=>O(.09,'#c9d6e2',x-.15+i*.15,.45,z).scale.set(1.7,.7,.7))});
 const tali=[tongkat('#e8d9a0',.03,1),tongkat('#e8d9a0',.03,1)];const jaring=G();for(let i=0;i<9;i++){const r=mesh(new T.TorusGeometry(.5-Math.abs(i-4)*.07,.012,6,20),M('#e8d9a0'),0,(i-4)*.09,0,jaring);r.rotation.x=P/2}
 const ikan=Array.from({length:7},(_,i)=>{const g=G();O(.11,['#8fb8d8','#e9a23b','#c9d6e2'][i%3],0,0,0,g).scale.set(1.8,.8,.6);const e=Y(0,.09,.14,'#8fb8d8',-.24,0,0,g);e.rotation.z=-P/2;return g});const topi=helm('#ffd21f');
 me.pose=(H,h)=>{const k=(S(t*3.8)+1)/2;badan(H,.32-k*.4);[-1,1].forEach(s=>lengan(H,h,s,[s*.14,-.65+k*-.15,.75-k*.45],[-s*.2,.05-k*.3,1-k*.6]))};
 return t=>{me.position.set(-.1,0,.6);me.rotation.y=P/2+.15;const k=(S(t*3.8)+1)/2,j=V3(1.4-k*.25,.75+Math.min(.5,t*.2),.45);jaring.position.copy(j);[-1,1].forEach((s,i)=>{const p=tangan(s),e=j.clone();e.y+=.3;antara(tali[i],p,e);tali[i].scale.y=p.distanceTo(e)});ikan.forEach((g,i)=>{const a=t*6+i*2.1;g.position.set(j.x+C(i*2.4)*.28,j.y-.15+Math.abs(S(a))*.22,j.z+S(i*1.9)*.22);g.rotation.set(0,i,S(a)*.8)});omb.forEach((o,i)=>o.position.x=((i+t*.6)%12)-6);topi()}}
};
const tk=KB_TK.aksi;KB_TK.aksi=(g,H,dt,h)=>{tk(g,H,dt,h);if(g===me&&cur2&&me.pose)H.bk=0,me.pose(H,h)};
function buka(k){if(!ADEGAN[k])return false;tutup(true);enter('kerja');cur2=k;t=0;isi=new T.Group();K.g.add(isi);me.pose=null;upd=ADEGAN[k]();upd(0);$('outb').style.display='none';return true}
function tutup(diam){if(!cur2&&!isi)return;cur2='';me.pose=null;upd=null;cast.forEach(o=>o.parent&&o.parent.remove(o));cast=[];if(isi){K.g.remove(isi);isi=null}document.body.classList.remove('kbkerja');cam.clearViewOffset();if(!diam&&cur=='kerja')enter('kota')}
const st=step;step=function(dt){if(cur=='kerja'&&upd){t+=dt;upd(t)}else if(cur2&&cur!='kerja')tutup(true);st(dt)};
/* kamera adegan kerja dipasang tepat sebelum gambar dibuat */
const fr=FX.render;FX.render=(r,sc,c,dt)=>{if(cur=='kerja'&&cur2){c.fov=42;c.position.set(1.9,2.5,5.2);c.lookAt(0,1.05,.4);if(document.body.classList.contains('kbkerja')&&VW>VH)c.setViewOffset(VW,VH,-VW*.29,0,VW,VH);else c.clearViewOffset();c.updateProjectionMatrix();c.updateMatrixWorld()}fr(r,sc,c,dt)};
/* selama shift, tampilkan adeganmu bekerja */
const sh=shift;shift=function(nm,pool,wage){const k=Object.keys(SSW).find(k=>SSW[k].jp==nm);if(!k||!ADEGAN[k])return sh(nm,pool,wage);
 const asal=[me.position.x,me.position.z],balik=()=>{tutup();me.position.set(asal[0],0,asal[1])};buka(k);document.body.classList.add('kbkerja');sh(nm,pool,wage);
 const cek=setInterval(()=>{if(!cur2)return clearInterval(cek);if(!$('dlg').classList.contains('on')){clearInterval(cek);balik()}},600)};
/* soal di kiri, karaktermu yang sedang bekerja tetap terlihat di kanan */
const css=document.createElement('style');css.textContent='@media (orientation:landscape){body.kbkerja #dlg{justify-content:flex-start!important;place-items:center start!important;background:transparent!important;backdrop-filter:none!important;-webkit-backdrop-filter:none!important}body.kbkerja #dlg .panel{width:56vw!important;max-width:56vw!important;margin:0 0 0 8px!important;max-height:96vh;overflow:auto}body.kbkerja #dlg .grid{grid-template-columns:1fr!important;gap:6px}}';document.head.append(css);
window.KB_SHIFT={buka,tutup,keys:Object.keys(ADEGAN),get t(){return t}};
})();
