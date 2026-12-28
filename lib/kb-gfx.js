/* Kayuki Baito: grafis realistis (three r128). 12 teknik: texture, normal, roughness, AO, HDRI sky,
   soft shadow, translucency, screen space reflection, particles, bloom, motion blur, color grading. */
(()=>{
const T=THREE,R=(a,b)=>a+Math.random()*(b-a),FX=window.FX={};
const cnv=(w,h=w)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return[c,c.getContext('2d')]};
const wrap=c=>{const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=4;return t};

/* ---------- 1-3: texture, normal map, roughness map ---------- */
const SETS={};
function surface(kind){if(SETS[kind])return SETS[kind];const N=256,[c,x]=cnv(N),[hc,h]=cnv(N),[rc,r]=cnv(N);
 x.fillStyle=kind=='plaster'?'#f4f4f4':'#e4e4e4';x.fillRect(0,0,N,N);h.fillStyle='#808080';h.fillRect(0,0,N,N);r.fillStyle='#e6e6e6';r.fillRect(0,0,N,N);
 const dots=(g,cols,n,a,b)=>{for(let i=0;i<n;i++){g.fillStyle=cols[i%cols.length];g.beginPath();g.arc(R(0,N),R(0,N),R(a,b),0,7);g.fill()}};
 if(kind=='asphalt'){dots(x,['#c4c4c4','#f2f2f2','#d0d0d0','#b0b0b0'],3200,.6,2.2);dots(h,['#404040','#c8c8c8','#909090'],2600,.8,2.6);dots(r,['#b0b0b0','#ffffff'],500,2,9)}
 else if(kind=='grass'){for(let i=0;i<1900;i++){const px=R(0,N),py=R(0,N),dx=R(-4,4),v=['#bdbdbd','#ffffff','#d2d2d2','#a8a8a8'][i%4];for(const[g,col]of[[x,v],[h,i%2?'#d0d0d0':'#505050']]){g.strokeStyle=col;g.lineWidth=R(1,2.4);g.beginPath();g.moveTo(px,py);g.lineTo(px+dx,py-R(5,11));g.stroke()}}}
 else if(kind=='paver'){dots(x,['#d6d6d6','#f0f0f0'],900,.6,2);for(let j=0;j<4;j++)for(let i=-1;i<4;i++){const X=i*64+(j%2)*32,Y=j*64;x.fillStyle=`rgba(0,0,0,${R(0,.09)})`;x.fillRect(X,Y,64,64);for(const[g,col]of[[x,'#a9a9a9'],[h,'#202020'],[r,'#ffffff']]){g.strokeStyle=col;g.lineWidth=3;g.strokeRect(X,Y,64,64)}}}
 else if(kind=='wood'){for(let i=0;i<170;i++){const px=R(0,N),py=R(0,N),l=R(30,110);for(const[g,col]of[[x,i%3?'#bcbcbc':'#fbfbfb'],[h,i%3?'#555':'#aaa']]){g.strokeStyle=col;g.lineWidth=R(1,3);g.beginPath();g.moveTo(px,py);g.lineTo(px+R(-3,3),py+l);g.stroke()}}}
 else if(kind=='leaf'){for(let i=0;i<420;i++){const px=R(0,N),py=R(0,N),a=R(0,6.3);for(const[g,col]of[[x,['#ffffff','#c6c6c6','#e2e2e2','#aaaaaa'][i%4]],[h,i%2?'#ddd':'#333']]){g.fillStyle=col;g.beginPath();g.ellipse(px,py,11,6,a,0,7);g.fill()}}}
 else{dots(x,['#ececec','#ffffff','#e2e2e2'],1500,.6,2);dots(h,['#6a6a6a','#969696'],1800,.6,2.4)}
 const d=h.getImageData(0,0,N,N).data,[nc,n]=cnv(N),im=n.createImageData(N,N),H=(i,j)=>d[(((j+N)%N)*N+(i+N)%N)*4]/255;
 for(let j=0;j<N;j++)for(let i=0;i<N;i++){const nx=(H(i-1,j)-H(i+1,j))*2,ny=(H(i,j+1)-H(i,j-1))*2,l=Math.hypot(nx,ny,1),p=(j*N+i)*4;im.data.set([(nx/l*.5+.5)*255,(ny/l*.5+.5)*255,(1/l*.5+.5)*255,255],p)}
 n.putImageData(im,0,0);return SETS[kind]={map:wrap(c),normalMap:wrap(nc),roughnessMap:wrap(rc)}}

const KIND={'#565a66':['asphalt',.42,.92,.9],'#d8d2c4':['paver',.55,.9,.7],'#a9d67f':['grass',.3,1,.9],'#86c465':['grass',.3,1,.9],
 '#4f9d65':['leaf',.8,.85,.9],'#f7a8c4':['leaf',.8,.85,.9],'#8a5a3b':['wood',.9,.8,.7],'#c98b45':['wood',.9,.7,.6],'#c9a06a':['wood',.9,.7,.6],
 '#8fd0ee':['glass',.5,.08,0],'#9fd3ee':['glass',.5,.08,0],'#a9dcf2':['glass',.5,.08,0]};
/* ---------- 7: translucency (daun tembus cahaya) ---------- */
const uBack={value:0},uSunV={value:new T.Vector3(0,1,0)};
FX.mat=col=>{const[kind,scale,rough,ns]=KIND[col]||['plaster',.45,.82,.35],glass=kind=='glass',s=glass?{}:surface(kind);
 const m=new T.MeshStandardMaterial({color:col,...s,roughness:rough,metalness:glass?.55:0,envMapIntensity:glass?1.1:.22});
 if(!glass)m.normalScale.set(ns,ns);
 const leaf=kind=='leaf'||kind=='grass',uS={value:scale};
 m.onBeforeCompile=sh=>{sh.uniforms.uS=uS;sh.uniforms.uBack=uBack;sh.uniforms.uSunV=uSunV;
  /* UV dari ukuran asli benda, jadi tekstur tidak melar */
  if(!glass)sh.vertexShader='uniform float uS;\n'+sh.vertexShader.replace('#include <worldpos_vertex>',`#include <worldpos_vertex>
  { vec3 an=abs(objectNormal); vUv=(an.y>.55?transformed.xz:an.x>.55?transformed.zy:transformed.xy)*uS; }`);
  if(leaf)sh.fragmentShader='uniform float uBack;uniform vec3 uSunV;\n'+sh.fragmentShader.replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
  totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.1,1.05,.55)*uBack*(.2+.8*max(-dot(normal,uSunV),0.));`)};
 m.customProgramCacheKey=()=>'kb'+(glass?'g':leaf?'l':'s');
 return m};

/* ---------- post: AO, SSR, bloom, motion blur, color grade ---------- */
const VS='varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}';
const sm=(u,f)=>new T.ShaderMaterial({uniforms:u,vertexShader:VS,fragmentShader:f,depthTest:false,depthWrite:false});
const U=o=>Object.fromEntries(Object.entries(o).map(([k,v])=>[k,{value:v}]));
const bright=sm(U({c:null,d:null,th:.9}),`uniform sampler2D c,d;uniform float th;varying vec2 v;void main(){vec3 s=texture2D(c,v).rgb;float l=max(s.r,max(s.g,s.b))*.6+dot(s,vec3(.3,.6,.1))*.4;
 float k=smoothstep(th,th+.14,l)*step(texture2D(d,v).x,.99999);gl_FragColor=vec4(s*k,1.);}`);
const blur=sm(U({c:null,dir:new T.Vector2()}),`uniform sampler2D c;uniform vec2 dir;varying vec2 v;void main(){vec3 s=texture2D(c,v).rgb*.227;
 s+=(texture2D(c,v+dir*1.385).rgb+texture2D(c,v-dir*1.385).rgb)*.316;s+=(texture2D(c,v+dir*3.23).rgb+texture2D(c,v-dir*3.23).rgb)*.07;gl_FragColor=vec4(s,1.);}`);
const final=sm(U({c:null,d:null,b:null,px:new T.Vector2(),near:.1,far:300,vp:new T.Matrix4(),ivp:new T.Matrix4(),pvp:new T.Matrix4(),eye:new T.Vector3(),
  wet:0,mb:0,q:2,expo:1,glow:.6,warm:0,night:0,time:0,out:1}),`
uniform sampler2D c,d,b;uniform vec2 px;uniform float expo,near,far,wet,mb,q,glow,warm,night,time,out_;uniform mat4 vp,ivp,pvp;uniform vec3 eye;varying vec2 v;
float lin(float z){z=z*2.-1.;return 2.*near*far/(far+near-z*(far-near));}
float hash(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5453);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}
vec3 world(vec2 u,float z){vec4 w=ivp*vec4(u*2.-1.,z*2.-1.,1.);return w.xyz/w.w;}
vec3 fxaa(vec2 u){vec3 m=texture2D(c,u).rgb,a=texture2D(c,u+px*vec2(-.6,-.6)).rgb,bb=texture2D(c,u+px*vec2(.6,-.6)).rgb,cc=texture2D(c,u+px*vec2(-.6,.6)).rgb,e=texture2D(c,u+px*vec2(.6,.6)).rgb;
 vec3 avg=(a+bb+cc+e)*.25;return mix(m,avg,smoothstep(.04,.2,length(avg-m))*.7);}
void main(){float z=texture2D(d,v).x;vec3 col=fxaa(v);vec3 w=world(v,z);float dist=lin(z);
 /* motion blur dari gerak kamera */
 if(mb>.01){vec4 p=pvp*vec4(w,1.);vec2 vel=(v-(p.xy/p.w*.5+.5))*.9+(v-.5)*.022*smoothstep(.12,.6,length(v-.5));vel*=mb;float l=length(vel);if(l>.04)vel*=.04/l;
  vec3 s=col;for(int i=1;i<8;i++)s+=texture2D(c,v+vel*(float(i)/7.-.5)).rgb;col=s/8.;}
 /* ambient occlusion */
 if(q>0.5&&z<.99999){float occ=0.,a0=hash(v*997.)*6.283,rad=.55/dist/px.y*px.y*1.3;
  for(int i=0;i<10;i++){float f=float(i),a=a0+f*2.39996;vec2 o=vec2(cos(a)*px.x/px.y,sin(a))*rad*sqrt((f+1.)/10.);
   float za=lin(texture2D(d,v+o).x),zb=lin(texture2D(d,v-o).x);float k=dist-(za+zb)*.5;occ+=smoothstep(.03,.18,k)*(1.-smoothstep(.7,1.6,k));}
  col*=1.-min(occ/10.*1.15,.55);}
 /* jalan basah + screen space reflection */
 if(wet>.01&&out_>.5&&w.y<.075&&w.y>.004&&z<.99999){float pud=smoothstep(.46,.62,noise(w.xz*.33)+noise(w.xz*1.3)*.18);
  col*=1.-wet*(.16+.12*pud);float k=wet*(.28+.62*pud)*(1.+night*.2);k=min(k,.95);
  if(q>1.5){vec3 I=normalize(w-eye);vec2 rip=vec2(noise(w.xz*5.+time*2.3),noise(w.zx*5.-time*2.1))-.5;vec3 n=normalize(vec3(rip.x*.09*wet,1.,rip.y*.09*wet));vec3 rd=reflect(I,n);
   float t=.12,hit=0.;vec3 rc=vec3(0.);for(int i=0;i<30;i++){vec3 p=w+rd*t;vec4 s=vp*vec4(p,1.);vec2 u=s.xy/s.w*.5+.5;if(u.x<0.||u.x>1.||u.y<0.||u.y>1.)break;
    float sz=texture2D(d,u).x,dd=lin(s.z/s.w*.5+.5)-lin(sz);if(dd>.02&&dd<.9&&sz<.99999){float lo=t/1.16,hi=t;for(int j=0;j<5;j++){float m=(lo+hi)*.5;vec4 sm_=vp*vec4(w+rd*m,1.);vec2 um=sm_.xy/sm_.w*.5+.5;if(lin(sm_.z/sm_.w*.5+.5)>lin(texture2D(d,um).x)){hi=m;u=um;}else lo=m;}
      rc=(texture2D(c,u).rgb*2.+texture2D(c,u+px*vec2(0.,3.)).rgb+texture2D(c,u-px*vec2(0.,3.)).rgb)*.25;hit=smoothstep(0.,.08,min(u.x,1.-u.x))*smoothstep(0.,.08,1.-u.y);break;}t*=1.16;}
   vec3 sky=mix(vec3(.62,.72,.84),vec3(.09,.1,.2),night);col=mix(col,mix(sky,rc*1.05,hit),k*mix(.6,.95,hit));}
  else col=mix(col,vec3(.55,.65,.8)*(1.-night*.7),k*.4);}
 /* bloom */
 col*=expo;col-=max(col-.82,0.)*.45;col+=texture2D(b,v).rgb*glow*(1.-smoothstep(.12,.55,dot(col,vec3(.3,.6,.1))));
 /* color grading */
 float l=dot(col,vec3(.299,.587,.114));col=mix(vec3(l),col,1.12);
 col*=mix(vec3(1.),mix(vec3(.93,.97,1.1),vec3(1.1,1.02,.9),smoothstep(.2,.75,l)),.35+warm*.65);
 col=mix(col,col*col*(3.-2.*col),.22);col*=mix(.82,1.03,smoothstep(.95,.3,length((v-.5)*vec2(1.,.85))));
 col+=(hash(v*vec2(913.,771.)+fract(time))-.5)*.022;gl_FragColor=vec4(col,1.);}`.replace(/out_/g,'isOut').replace('uniform float near,far,wet,mb,q,glow,warm,night,time,isOut','uniform float near,far,wet,mb,q,glow,warm,night,time,isOut'));
final.uniforms.isOut=final.uniforms.out;
const qs=new T.Scene(),qc=new T.OrthographicCamera(-1,1,1,-1,0,1),quad=new T.Mesh(new T.PlaneGeometry(2,2),final);quad.frustumCulled=false;qs.add(quad);
let rt,b1,b2;
function targets(r){const s=r.getDrawingBufferSize(new T.Vector2());if(rt&&rt.width==s.x&&rt.height==s.y)return s;
 [rt,b1,b2].forEach(t=>t&&t.dispose());rt=new T.WebGLRenderTarget(s.x,s.y);rt.depthTexture=new T.DepthTexture(s.x,s.y,T.UnsignedIntType);
 const w=Math.max(2,s.x>>2),h=Math.max(2,s.y>>2);b1=new T.WebGLRenderTarget(w,h);b2=new T.WebGLRenderTarget(w,h);return s}
const pass=(r,mat,to)=>{quad.material=mat;r.setRenderTarget(to);r.render(qs,qc)};

/* ---------- dunia: lampu jalan, rumput, asap, cipratan, debu ---------- */
let W=null;
const dot=(inner,outer)=>{const[c,x]=cnv(64),g=x.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,inner);g.addColorStop(1,outer);x.fillStyle=g;x.fillRect(0,0,64,64);return new T.CanvasTexture(c)};
function build(){const g=places.kota.g;W={heads:new T.MeshBasicMaterial({color:'#9aa3ad'}),pool:new T.MeshBasicMaterial({map:dot('rgba(255,205,120,1)','rgba(255,190,90,0)'),transparent:true,blending:T.AdditiveBlending,depthWrite:false,opacity:0}),puffs:[],drops:[]};
 /* lampu jalan */
 const pole=new T.CylinderGeometry(.06,.08,3,8),arm=new T.BoxGeometry(.5,.08,.1),head=new T.SphereGeometry(.17,12,10),disc=new T.PlaneGeometry(5,5),pm=FX.mat('#3a4250');
 const at=[];ROADZ.forEach(z=>{for(let x=-40;x<=88;x+=13)if(!ROADX.some(a=>Math.abs(a-x)<5))at.push([x,z-3.2,0,1])});ROADX.forEach(x=>{for(let z=-33;z<=50;z+=13)if(!ROADZ.some(a=>Math.abs(a-z)<5))at.push([x-3.2,z,1,0])});
 for(const[x,z,ax,az]of at){const add=(geo,m,px,py,pz)=>{const o=new T.Mesh(geo,m);o.position.set(px,py,pz);g.add(o);return o};add(pole,pm,x,1.5,z).castShadow=true;const a=add(arm,pm,x+ax*.25,3,z+az*.25);a.rotation.y=ax?0:Math.PI/2;add(head,W.heads,x+ax*.5,2.95,z+az*.5);const d=add(disc,W.pool,x+ax*1.3,.085,z+az*1.3);d.rotation.x=-Math.PI/2}
 /* semak rumput: alpha cutout */
 const[c,x]=cnv(128);x.lineCap='round';for(let i=0;i<44;i++){const px=R(24,104);x.strokeStyle=['#4d8a32','#69a640','#8cc24f','#a6d35f'][i%4];x.lineWidth=R(2,5);x.beginPath();x.moveTo(px,128);x.quadraticCurveTo(px+R(-8,8),90,px+R(-26,26),R(30,80));x.stroke()}
 const geo=new T.PlaneGeometry(1,1);geo.translate(0,.5,0);const N=1100,inst=new T.InstancedMesh(geo,new T.MeshLambertMaterial({map:new T.CanvasTexture(c),alphaTest:.5,side:T.DoubleSide,emissive:'#1b2a10'}),N*2),o=new T.Object3D();
 const built=Object.values(SPOTS).map(([,,x,z,,,w])=>[x,z,(w||6)/2+1.2]);let n=0;
 for(let k=0;k<8000&&n<N;k++){const px=R(-46,90),pz=R(-33,50);if(ROADZ.some(z=>Math.abs(pz-z)<4)||ROADX.some(a=>Math.abs(px-a)<4)||built.some(([bx,bz,bw])=>Math.abs(px-bx)<bw&&Math.abs(pz-bz)<3.6))continue;
  const s=R(.22,.42);for(let j=0;j<2;j++){o.position.set(px,0,pz);o.scale.set(s*1.3,s,s);o.rotation.y=j*1.57+k;o.updateMatrix();inst.setMatrixAt(n*2+j,o.matrix)}n++}
 inst.count=n*2;inst.receiveShadow=true;inst.frustumCulled=false;g.add(inst);W.grass=inst;
 /* asap / uap dapur */
 const smoke=dot('rgba(255,255,255,.55)','rgba(255,255,255,0)');
 Object.entries(SPOTS).filter(([k])=>/ramen|sushi|italia|udon|yakiniku|curry/.test(k)).forEach(([,[,,x,z]])=>{for(let i=0;i<9;i++){const s=new T.Sprite(new T.SpriteMaterial({map:smoke,transparent:true,depthWrite:false}));s.userData={x:x+1.2,z:z+.5,t:i/9};g.add(s);W.puffs.push(s)}});
 /* debu saat jalan & naik kendaraan */
 for(let i=0;i<26;i++){const s=new T.Sprite(new T.SpriteMaterial({map:dot('rgba(225,210,185,.6)','rgba(225,210,185,0)'),transparent:true,depthWrite:false,opacity:0}));s.userData.t=1;g.add(s);W.drops.push(s)}
 /* cipratan hujan */
 const P=new Float32Array(260*3),sg=new T.BufferGeometry();sg.setAttribute('position',new T.BufferAttribute(P,3));
 W.splash=new T.Points(sg,new T.PointsMaterial({map:dot('rgba(255,255,255,.95)','rgba(200,225,255,0)'),size:.22,transparent:true,depthWrite:false,opacity:.7}));W.splash.frustumCulled=false;g.add(W.splash)}

/* ---------- 5: HDRI sky untuk cahaya pantulan ---------- */
let envKey='',pmrem,envRT;
function skyEnv(r,h,gray,out){const key=out?Math.round(h*2)+'_'+Math.round(gray*5):'in';if(key==envKey)return;envKey=key;
 const[c,x]=cnv(512,256),g=x.createLinearGradient(0,0,0,256),night=h<5.5||h>19,gold=h>15.5&&h<=19;
 const P=!out?['#fff6ea','#f3e6da','#8a6f5c']:night?['#0b1030','#2a3160','#14131c']:gold?['#46589a','#ffb06e','#6a5446']:gray>.2?['#8d9aab','#c4ccd6','#6d6a66']:['#3f86d6','#dff0fb','#7d8a5c'];
 g.addColorStop(0,P[0]);g.addColorStop(.49,P[1]);g.addColorStop(.52,P[2]);g.addColorStop(1,P[2]);x.fillStyle=g;x.fillRect(0,0,512,256);
 if(out&&!night&&gray<.3){const sx=((h-5.5)/13)*512,sy=110-Math.sin((h-5.5)/13*Math.PI)*70,q=x.createRadialGradient(sx,sy,0,sx,sy,46);q.addColorStop(0,'#fff');q.addColorStop(.2,gold?'#ffd59a':'#fff6dc');q.addColorStop(1,'rgba(255,230,190,0)');x.fillStyle=q;x.fillRect(0,0,512,256)}
 const t=new T.CanvasTexture(c);t.mapping=T.EquirectangularReflectionMapping;pmrem=pmrem||new T.PMREMGenerator(r);const next=pmrem.fromEquirectangular(t);t.dispose();envRT&&envRT.dispose();envRT=next;scene.environment=next.texture}

/* ---------- 6: soft shadow mengikuti jam ---------- */
let shadowSet=false;
function shadows(h,out){if(!shadowSet){shadowSet=true;sun.shadow.mapSize.set(2048,2048);sun.shadow.bias=-.0004;sun.shadow.normalBias=.035;Object.assign(sun.shadow.camera,{left:-30,right:30,top:30,bottom:-30,far:90});sun.shadow.camera.updateProjectionMatrix();sun.shadow.map&&(sun.shadow.map.dispose(),sun.shadow.map=null)}
 if(!out)return sun.position.set(camX+6,14,camZ+8);
 const k=Math.max(0,Math.min(1,(h-6)/12)),y=9+Math.sin(k*Math.PI)*13;sun.position.set(camX-14+28*k,y,camZ+9)}

let T0=0,fps=60,slow=0,level=2,mbv=0,wet=0,lx=0,lz=0,di=0,emit=0,hidden=true;
const prev=new T.Matrix4(),cur_=new T.Matrix4(),sv=new T.Vector3();
FX.stats=()=>({fps:Math.round(fps),level,wet:+wet.toFixed(2)});
FX.render=(r,sc,cm,dt)=>{T0+=dt;const hq=SV.set.hq!==false,out=cur=='kota',h=hour(),wx_=weather(),night=out&&(h>=18||h<5.8),gray=wx_=='ame'?.55:wx_=='kumori'?.4:wx_=='yuki'?.3:0;
 /* turunkan kualitas otomatis di HP lambat */
 if(dt>0&&dt<.049||dt>=.049&&!document.hidden){fps+=(1/dt-fps)*.03;slow=fps<24&&T0>6?slow+dt:0;if(slow>4&&level>0){level--;slow=0;fps=40}}
 if(!W)build();
 shadows(h,out);skyEnv(r,h,gray,out);
 wet=out&&wx_=='ame'?Math.min(1,wet+dt*.45):Math.max(0,wet-dt*(out?.03:1));
 uBack.value=out&&!night?(.3+(h>15.5?.22:0))*(1-gray):0;sv.copy(sun.position).sub(sun.target.position).normalize().transformDirection(cm.matrixWorldInverse);uSunV.value.copy(sv);
 /* lampu menyala saat gelap */
 const lamp=out?(night?1:h>17.3?(h-17.3)/.7:wx_=='ame'?.45:0):0;W.heads.color.set('#9aa3ad').lerp(new T.Color('#fff1c4'),lamp);W.pool.opacity=lamp;
 const mx=me.position.x,mz=me.position.z,sp=dt?Math.hypot(mx-lx,mz-lz)/dt:0;lx=mx;lz=mz;const fast=out&&sp<60&&(SV.ride||ride);
 mbv+=((fast&&sp>2?Math.min(1,sp/9):0)-mbv)*Math.min(1,dt*5);
 if(out){W.puffs.forEach(s=>{const u=s.userData;u.t=(u.t+dt*.28)%1;s.position.set(u.x+Math.sin(u.t*5+u.x)*.25+u.t*.7,3.4+u.t*2.6,u.z);s.scale.setScalar(.45+u.t*1.3);s.material.opacity=(1-u.t)*.75*Math.min(1,u.t*5)});
  emit+=dt;if(sp>1.5&&sp<60&&wet<.3&&emit>(fast?.05:.16)){emit=0;const s=W.drops[di++%W.drops.length];s.userData.t=0;s.position.set(mx+R(-.25,.25),.18,mz+R(-.25,.25))}
  W.drops.forEach(s=>{const u=s.userData;if(u.t>=1)return void(s.visible=false);s.visible=true;u.t+=dt*1.7;s.position.y+=dt*.35;s.scale.setScalar(.25+u.t*(fast?1.2:.6));s.material.opacity=Math.max(0,1-u.t)*.6});
  W.splash.visible=wx_=='ame';if(W.splash.visible){const a=W.splash.geometry.attributes.position.array;for(let i=0;i<260;i++){if(a[i*3+1]<=0||Math.random()<dt*9){a[i*3]=camX+R(-17,17);a[i*3+2]=camZ+R(-14,14);a[i*3+1]=R(.09,.24)}else a[i*3+1]-=dt*.9}W.splash.geometry.attributes.position.needsUpdate=true}}
 if(!hq||level==0||!r.capabilities.isWebGL2){r.setRenderTarget(null);return r.render(sc,cm)}
 if(hidden){hidden=false;r.setPixelRatio(Math.min(devicePixelRatio,1.5));r.setSize(VW,VH)}
 const s=targets(r);r.setRenderTarget(rt);r.render(sc,cm);
 bright.uniforms.c.value=rt.texture;bright.uniforms.d.value=rt.depthTexture;bright.uniforms.th.value=night?.86:h>16.5?.9:.96;pass(r,bright,b1);
 for(let i=1;i<=2;i++){blur.uniforms.c.value=b1.texture;blur.uniforms.dir.value.set(i*4/s.x,0);pass(r,blur,b2);blur.uniforms.c.value=b2.texture;blur.uniforms.dir.value.set(0,i*4/s.y);pass(r,blur,b1)}
 const u=final.uniforms;cur_.multiplyMatrices(cm.projectionMatrix,cm.matrixWorldInverse);u.vp.value.copy(cur_);u.ivp.value.copy(cur_).invert();u.pvp.value.copy(prev.elements[15]?prev:cur_);prev.copy(cur_);
 u.c.value=rt.texture;u.d.value=rt.depthTexture;u.b.value=b1.texture;u.px.value.set(1/s.x,1/s.y);u.near.value=cm.near;u.far.value=cm.far;u.eye.value.copy(cm.position);
 u.wet.value=wet;u.mb.value=mbv;u.q.value=level;u.glow.value=night?.7:.35;u.expo.value=!out?.9:night?1:h>15.5?.92:.82;u.warm.value=out&&h>15.5&&h<19&&!gray?.8:0;u.night.value=night?1:0;u.time.value=T0;u.out.value=out?1:0;
 pass(r,final,null)};
})();
