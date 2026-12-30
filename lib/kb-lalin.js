/* Kayuki Baito: lampu lalu lintas yang menyala bergantian, mobil lain berhenti saat merah, dan pelajaran tertib di jalan. */
(()=>{
const T_=THREE,G=KB_ALAT.G,KN=KB_KEN,rp=KB_MEREK.KAS.rp;
/* fase: hijau 7 dtk, kuning 1.6, merah semua 1; persimpangan berselang-seling supaya tidak macet panjang */
const HJ=7,KN_=1.6,MS=1,SET=HJ+KN_+MS,PJ=SET*2;let t=0;
const warna=(p,sb)=>{const u=((t+(p?SET*.5:0))+(sb?SET:0))%PJ;return u<HJ?2:u<HJ+KN_?1:0};/* sb 1 = jalan timur-barat; 2 hijau, 1 kuning, 0 merah */
const sisa=(p,sb)=>{const u=((t+(p?SET*.5:0))+(sb?SET:0))%PJ;return u<HJ?HJ-u:PJ-u};
const near=(A,v)=>A.reduce((b,a)=>Math.abs(a-v)<Math.abs(b-v)?a:b);
/* jarak ke garis henti berikutnya bagi yang bergerak ke arah (dx,dz) */
function garis(x,z,dx,dz){const sb=Math.abs(dx)>Math.abs(dz);if(Math.max(Math.abs(dx),Math.abs(dz))<.86)return null;const A=sb?ROADX:ROADZ,p=sb?x:z,s=Math.sign(sb?dx:dz),q=sb?ROADZ:ROADX,o=sb?z:x,i2=q.findIndex(a=>Math.abs(a-o)<3.4);if(i2<0)return null;let b=null;A.forEach((a,i)=>{const d=(a-p)*s-4.1;if(d>-1.6&&d<16&&(!b||d<b.d))b={d,i}});if(!b)return null;const pr=(b.i+i2)%2;return{d:b.d,w:warna(pr,sb?1:0),s:sisa(pr,sb?1:0),id:(sb?'h':'v')+b.i+','+i2+(s>0?'+':'-')}}
/* kepala lampu gaya Jepang, mendatar: hijau, kuning, merah dari kiri */
const mt={};const M=(p,sb,w)=>mt[`${p}${sb}${w}`]||(mt[`${p}${sb}${w}`]=new T_.MeshBasicMaterial({color:'#222'}));
{const bn={},put=(k,g)=>{(bn[k]=bn[k]||[]).push(g)},m4=new T_.Matrix4(),qt=new T_.Quaternion(),Y=new T_.Vector3(0,1,0),one=new T_.Vector3(1,1,1);const b=KB_ALAT.batch(G);
 const sp=new T_.CylinderGeometry(.155,.155,.05,16);sp.rotateX(Math.PI/2);
 ROADX.forEach((x,i)=>ROADZ.forEach((z,j)=>{const p=(i+j)%2;/* arah datang: [vektor jalan, sb] */[[1,0,1],[-1,0,1],[0,1,0],[0,-1,0]].forEach(([dx,dz,sb])=>{/* tiang di seberang kiri */const lx=dz,lz=-dx,px=x+dx*2.95+lx*2.95,pz=z+dz*2.95+lz*2.95,ry=Math.atan2(-dx,-dz),hx=px-lx*1.15,hz=pz-lz*1.15;b.B(.13,3.75,.13,'#6b7480',px,1.87,pz);b.B(sb?.08:1.7,.08,sb?1.7:.08,'#6b7480',px-lx*.75,3.62,pz-lz*.75);b.B(sb?.24:1.22,.46,sb?1.22:.24,'#e4e8ec',hx,3.32,hz);b.B(sb?.12:1.12,.05,sb?1.12:.12,'#2b2f3a',hx-dx*.17,3.56,hz-dz*.17);
  const rx=-lx,rz=-lz;/* kanan pengemudi */[[2,-.35],[1,0],[0,.35]].forEach(([w,o])=>{const g=sp.clone();qt.setFromAxisAngle(Y,ry);m4.compose(new T_.Vector3(hx-dx*.135+rx*o,3.32,hz-dz*.135+rz*o),qt,one);g.applyMatrix4(m4);put(`${p}${sb}${w}`,g)})})}));b.done();
 Object.entries(bn).forEach(([k,l])=>{const g=new T_.BufferGeometry(),P=[],N=[];l.forEach(q=>{const u=q.toNonIndexed();for(const v of u.attributes.position.array)P.push(v);for(const v of u.attributes.normal.array)N.push(v)});g.setAttribute('position',new T_.Float32BufferAttribute(P,3));g.setAttribute('normal',new T_.Float32BufferAttribute(N,3));const m=new T_.Mesh(g,M(+k[0],+k[1],+k[2]));m.frustumCulled=false;G.add(m)})}
/* beberapa mobil tambahan supaya jalan terasa hidup, tetapi tidak padat */
if(SV.set.hq!==false)['#f4f5f7','#b3261e','#2f6f63','#9aa3ad'].forEach((c,i)=>{const m=new T_.Group();m.userData.mobil=c;G.add(m);m.position.set(-300,0,0);traffic.push({m,axis:'x',sp:6.5+i*.6})});

/* ---------- HUD dan tertib pengemudi ---------- */
const css=document.createElement('style');css.textContent=`#lmp{position:absolute;left:calc(12px + env(safe-area-inset-left));bottom:146px;z-index:7;display:none;align-items:center;gap:7px;background:#0d1b3de6;color:#fff;border-radius:14px;padding:5px 11px 5px 7px;font:800 12px/1.15 sans-serif;box-shadow:0 3px 10px #0005}#lmp i{width:20px;height:20px;border-radius:50%;border:2px solid #fff;flex:none}#lmp small{display:block;font:600 9.5px sans-serif;opacity:.85}body.nyetir #lmp.on{display:flex}body.foto #lmp{display:none!important}`;document.head.append(css);
const el=document.createElement('div');el.id='lmp';el.innerHTML='<i></i><span></span>';$('app').append(el);
const TX=[['あかしんごう','merah, berhenti','#ff3b2e'],['きいろしんごう','kuning, hati-hati','#ffb400'],['あおしんごう','hijau, boleh jalan','#15c98f']];SV.tib=SV.tib||{ok:0,langgar:0};
let lalu=null,henti=0,uc=0,cd=0;
function cek(dt){const k=KN.naik(),on=k&&KB_JALAN.on;if(!on||SV.wil){el.classList.remove('on');lalu=null;return}const y=me.rotation.y,dx=Math.sin(y),dz=Math.cos(y),P=me.position,g=garis(P.x,P.z,dx,dz),v=KN.v;cd-=dt;
 if(g&&g.d<13){const a=TX[g.w];el.classList.add('on');el.firstChild.style.background=a[2];el.lastChild.innerHTML=`${a[0]}<small>${a[1]}${g.w!=1?' · '+Math.ceil(g.s)+' dtk':''}</small>`;if(g.w==0&&v<1&&g.d<7)henti+=dt;if(g.w==0&&g.d<9&&v>5&&uc!=g.id&&cd<0){uc=g.id;cd=5;say('あかしんごうです。とまって ください')}
  if(lalu&&lalu.id==g.id){if(lalu.d>.2&&g.d<=.2&&v>1){if(g.w==0){SV.tib.langgar++;save();sfx.bad();if(SV.tib.langgar%4==0)polisi();else toast('しんごうむし！','Kamu menerobos lampu merah. Tunggu sampai あお ya')}else if(henti>.8){henti=0;SV.tib.ok++;if(SV.tib.ok%5==0){SV.coin+=500;hud();sfx.good();toast('あんぜんうんてん ◎','Tertib di jalan: +¥500')}else toast('あおしんごう！','Bagus, kamu menunggu lampu hijau');save()}}}
  lalu={id:g.id,d:g.d}}else{el.classList.remove('on');lalu=null;if(!g)henti=0}}
function polisi(){KN.v=0;say('すみません、しんごうむしですよ');const q=[['もうしわけありません。きをつけます。','Mohon maaf, saya akan hati-hati.',1],['だいじょうぶ、だいじょうぶ。','Santai saja.',0],['いそいで いますから。','Soalnya saya buru-buru.',0]].sort(()=>Math.random()-.5);dialog('👮 おまわりさん','<span class="q">すみません、しんごうむしですよ。</span>Permisi, kamu menerobos lampu merah. Apa jawabanmu?',q.map(([j,i,b])=>[`${j}<small>${i}</small>`,()=>{say(j);const d=Math.min(SV.coin,b?500:2000);SV.coin-=d;save();hud();b?sfx.good():sfx.bad();dialog(b?'👮 きをつけて くださいね':'👮 はんせいして ください',`${b?'Jawabanmu sopan, dendanya diringankan.':'Jawaban itu kurang sopan ke polisi.'} Denda <b>${rp(d)}</b>.<br><span class="sm">信号無視（しんごうむし） = menerobos lampu merah · 罰金（ばっきん） = denda · 安全運転（あんぜんうんてん） = mengemudi aman</span>`,[],[['わかりました']])}]),[])}
const _f=FX.render;FX.render=(r,s,c,dt)=>{t=(t+Math.min(dt,.1))%(PJ*8);if(cur=='kota'&&G.visible){for(const k in mt){const n=warna(+k[0],+k[1])==+k[2];mt[k].color.set(n?['#ff1a12','#ffb000','#12e8b4'][+k[2]]:['#3a1512','#3a2d10','#10332a'][+k[2]])}cek(dt)}_f(r,s,c,dt)};
window.KB_LAMPU={garis,warna,get t(){return t},polisi};
})();
