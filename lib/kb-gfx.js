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
 else if(kind=='tile'){for(let j=0;j<8;j++)for(let i=0;i<8;i++){const X=i*32,Y=j*32,g1=x.createLinearGradient(X,0,X+32,0);g1.addColorStop(0,'#a8a8a8');g1.addColorStop(.45,'#ffffff');g1.addColorStop(1,'#b2b2b2');x.fillStyle=g1;x.fillRect(X,Y,32,32);x.fillStyle=`rgba(0,0,0,${R(0,.14)})`;x.fillRect(X,Y,32,32);x.fillStyle='rgba(0,0,0,.45)';x.fillRect(X,Y+28,32,4);
   const g2=h.createLinearGradient(X,0,X+32,0);g2.addColorStop(0,'#303030');g2.addColorStop(.5,'#e8e8e8');g2.addColorStop(1,'#303030');h.fillStyle=g2;h.fillRect(X,Y,32,32);h.fillStyle='#101010';h.fillRect(X,Y+28,32,4)}}
 else if(kind=='siding'){dots(x,['#ececec','#ffffff'],700,.6,1.8);for(let j=0;j<8;j++){x.fillStyle='rgba(0,0,0,.2)';x.fillRect(0,j*32+29,N,3);const g2=h.createLinearGradient(0,j*32,0,j*32+32);g2.addColorStop(0,'#9a9a9a');g2.addColorStop(.88,'#c8c8c8');g2.addColorStop(.92,'#202020');h.fillStyle=g2;h.fillRect(0,j*32,N,32)}}
 else if(kind=='water'){x.fillStyle='#f0f0f0';x.fillRect(0,0,N,N);for(let i=0;i<90;i++){const px=R(0,N),py=R(0,N),r0=R(14,40);for(const ox of[-N,0,N])for(const oy of[-N,0,N]){const q=h.createRadialGradient(px+ox,py+oy,0,px+ox,py+oy,r0);q.addColorStop(0,i%2?'rgba(230,230,230,.5)':'rgba(30,30,30,.5)');q.addColorStop(1,'rgba(128,128,128,0)');h.fillStyle=q;h.fillRect(px+ox-r0,py+oy-r0,r0*2,r0*2)}}r.fillStyle='#fff';r.fillRect(0,0,N,N)}
 else{dots(x,['#ececec','#ffffff','#e2e2e2'],1500,.6,2);dots(h,['#6a6a6a','#969696'],1800,.6,2.4)}
 const d=h.getImageData(0,0,N,N).data,[nc,n]=cnv(N),im=n.createImageData(N,N),H=(i,j)=>d[(((j+N)%N)*N+(i+N)%N)*4]/255;
 for(let j=0;j<N;j++)for(let i=0;i<N;i++){const nx=(H(i-1,j)-H(i+1,j))*2,ny=(H(i,j+1)-H(i,j-1))*2,l=Math.hypot(nx,ny,1),p=(j*N+i)*4;im.data.set([(nx/l*.5+.5)*255,(ny/l*.5+.5)*255,(1/l*.5+.5)*255,255],p)}
 n.putImageData(im,0,0);return SETS[kind]={map:wrap(c),normalMap:wrap(nc),roughnessMap:wrap(rc)}}

const KIND={'#565a66':['asphalt',.42,.92,.9],'#d8d2c4':['paver',.55,.9,.7],'#a9d67f':['grass',.3,1,.9],'#86c465':['grass',.3,1,.9],
 '#4f9d65':['leaf',.8,.85,.9],'#e9b824':['leaf',.8,.85,.9],'#ffd3df':['leaf',.8,.85,.9],'#f7a8c4':['leaf',.8,.85,.9],'#8a5a3b':['wood',.9,.8,.7],'#c98b45':['wood',.9,.7,.6],'#c9a06a':['wood',.9,.7,.6],
 '#33476b':['tile',.9,.62,1],'#8c2f3c':['tile',.9,.62,1],'#2f6f63':['tile',.9,.62,1],'#a8552f':['tile',.9,.7,1],'#6e4038':['tile',.9,.7,1],'#47424f':['tile',.9,.62,1],'#5a6b86':['tile',.9,.62,1],
 '#f4f1ea':['siding',.42,.85,.6],'#cfe0d6':['siding',.42,.85,.6],'#c9d8e8':['siding',.42,.85,.6],'#e9c3b0':['siding',.42,.85,.6],'#2f7fa8':['water',.085,.16,.7],'#7cc9e8':['water',.2,.14,.5],'#3a86ad':['water',.07,.1,.45],'#35bfc9':['water',.075,.14,.6],'#2a6f9e':['water',.06,.16,.7],
 '#8fd0ee':['glass',.5,.08,0],'#9fd3ee':['glass',.5,.08,0],'#a9dcf2':['glass',.5,.08,0]};
/* ---------- 7: translucency (daun tembus cahaya) ---------- */
const uT={value:0},uRim={value:.2},uBack={value:0},uSunV={value:new T.Vector3(0,1,0)};
FX.mat=col=>{const[kind,scale,rough,ns]=KIND[col]||['plaster',.45,.82,.35],glass=kind=='glass',s=glass?{}:surface(kind);
 const m=new T.MeshStandardMaterial({color:col,...s,roughness:rough,metalness:glass?.55:0,envMapIntensity:glass?1.1:.22});
 if(!glass)m.normalScale.set(ns,ns);
 const leaf=kind=='leaf'||kind=='grass',water=kind=='water',uS={value:scale};if(water){m.metalness=.25;m.envMapIntensity=1.25}
 if(!glass){const o={kind,col,m,s,skala:v=>uS.value=v};if(FX.catat)FX.catat(o);else(FX.antre=FX.antre||[]).push(o)}
 m.onBeforeCompile=sh=>{sh.uniforms.uS=uS;sh.uniforms.uT=uT;sh.uniforms.uRim=uRim;sh.uniforms.uBack=uBack;sh.uniforms.uSunV=uSunV;
  /* UV dari ukuran asli benda, jadi tekstur tidak melar */
  if(!glass)sh.vertexShader='uniform float uS,uT;\n'+sh.vertexShader.replace('#include <worldpos_vertex>',`#include <worldpos_vertex>
  { vec3 an=abs(objectNormal); vUv=(an.y>.55?transformed.xz:an.x>.55?transformed.zy:transformed.xy)*uS;${water?' vUv=worldPosition.xz*uS+vec2(uT*.018,uT*.011);':''} }`);
  /* noda besar, debu kaki tembok, supaya tidak rata seperti plastik */
  if(!glass&&!water){sh.vertexShader='varying vec3 vWp;\n'+sh.vertexShader.replace('#include <worldpos_vertex>','#include <worldpos_vertex>\nvWp=worldPosition.xyz;');
   sh.fragmentShader='varying vec3 vWp;float hN(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5453);}float nN(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hN(i),hN(i+vec2(1,0)),f.x),mix(hN(i+vec2(0,1)),hN(i+1.),f.x),f.y);}\n'+sh.fragmentShader.replace('#include <map_fragment>','#include <map_fragment>\n{ '+(kind=='grass'||kind=='asphalt'||kind=='paver'?'float a_=nN(vWp.xz*.11)*.6+nN(vWp.xz*.43)*.4;diffuseColor.rgb*='+(kind=='grass'?'mix(vec3(.70,.74,.60),vec3(1.16,1.10,.98),a_)':'.80+.34*a_')+';':'float a_=nN(vec2(vWp.x+vWp.z,vWp.y)*.55);diffuseColor.rgb*=mix(.74,1.,smoothstep(-.1,.95,vWp.y+a_*.5))*(.93+.10*a_);')+' }');}
  /* angin: daun bergoyang */
  if(kind=='leaf')sh.vertexShader=sh.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
  { vec4 wq=modelMatrix*vec4(position,1.); float k=smoothstep(.6,2.2,wq.y)*.07; transformed.x+=sin(uT*1.7+wq.x*.9+wq.z*.7)*k; transformed.z+=cos(uT*1.3+wq.x*.6)*k*.6; }`);
  /* rim fresnel: tepi benda menangkap cahaya langit */
  sh.fragmentShader='uniform float uRim;\n'+sh.fragmentShader.replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
  totalEmissiveRadiance+=diffuseColor.rgb*vec3(.8,.92,1.1)*uRim*pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),3.);`);
  if(leaf)sh.fragmentShader='uniform float uBack;uniform vec3 uSunV;\n'+sh.fragmentShader.replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
  totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.1,1.05,.55)*uBack*(.2+.8*max(-dot(normal,uSunV),0.));`)};
 m.customProgramCacheKey=()=>'kb'+(glass?'g':water?'w':kind=='leaf'?'f':leaf?'l':'s');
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
  wet:0,mb:0,mbn:0,ss:new T.Vector3(),q:2,aok:1,aoj:150,cs:0,df:null,fk:30,ap:0,lan:0,expo:1,glow:.6,warm:0,night:0,time:0,out:1}),`
uniform sampler2D c,d,b,df;uniform float fk,ap,aok,aoj,mbn,lan;uniform vec3 ss;uniform vec2 px;uniform float expo,near,far,wet,mb,q,cs,glow,warm,night,time,out_;uniform mat4 vp,ivp,pvp;uniform vec3 eye;varying vec2 v;
float lin(float z){z=z*2.-1.;return 2.*near*far/(far+near-z*(far-near));}
float hash(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5453);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}
vec3 world(vec2 u,float z){vec4 w=ivp*vec4(u*2.-1.,z*2.-1.,1.);return w.xyz/w.w;}
vec3 fxaa(vec2 u){vec3 m=texture2D(c,u).rgb,a=texture2D(c,u+px*vec2(-.6,-.6)).rgb,bb=texture2D(c,u+px*vec2(.6,-.6)).rgb,cc=texture2D(c,u+px*vec2(-.6,.6)).rgb,e=texture2D(c,u+px*vec2(.6,.6)).rgb;
 vec3 avg=(a+bb+cc+e)*.25;return mix(m,avg,smoothstep(.04,.2,length(avg-m))*.7);}
void main(){float z=texture2D(d,v).x;vec3 col=fxaa(v);vec3 w=world(v,z);float dist=lin(z);
 /* motion blur dari gerak kamera */
 if(mb>.01){vec4 p=pvp*vec4(w,1.);vec2 vel=(v-(p.xy/p.w*.5+.5))*.9+(v-.5)*.022*smoothstep(.12,.6,length(v-.5));vel*=mb*(mbn>0.?smoothstep(mbn,mbn*1.8,distance(w,eye)):1.);float l=length(vel);if(l>.04)vel*=.04/l;
  vec3 s=col;for(int i=1;i<8;i++)s+=texture2D(c,v+vel*(float(i)/7.-.5)).rgb;col=s/8.;}
 /* depth of field tipis: titik fokus di pemain, papan dekat tetap tajam */
 if(ap>.01){float far_=smoothstep(fk*1.7,fk*5.5,dist),near_=smoothstep(fk*.42,fk*.16,dist);float k=max(far_*.6,near_)*ap;if(z>.99999)k=0.;col=mix(col,texture2D(df,v).rgb,k);}
 /* ambient occlusion */
 if(q>0.5&&z<.99999){float occ=0.,a0=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))*6.283,rad=min(.55/dist*1.3,.035);
  for(int i=0;i<14;i++){float f=float(i),a=a0+f*2.39996;vec2 o=vec2(cos(a)*px.x/px.y,sin(a))*rad*sqrt((f+1.)/14.);
   float za=lin(texture2D(d,v+o).x),zb=lin(texture2D(d,v-o).x);float k=dist-(za+zb)*.5;float tb=1.+dist*.035;occ+=smoothstep(.03*tb,.22*tb,k)*(1.-smoothstep(.45,1.1,k));}
  col*=1.-min(occ/14.*.95,.42)*smoothstep(aoj,aoj*.4,dist)*aok;}
 /* mutu tertinggi: bayangan sudut skala besar dan pantulan warna dari sekitar */
 if(q>2.5&&z<.99999){float oc=0.;vec3 bn=vec3(0.);float a1=fract(52.9829189*fract(dot(gl_FragCoord.yx,vec2(.06711056,.00583715))))*6.283,r2=min(2.4/dist*1.1,.09);for(int i=0;i<12;i++){float f=float(i),a=a1+f*2.39996;vec2 o=vec2(cos(a)*px.x/px.y,sin(a))*r2*sqrt((f+1.)/12.);float zs=lin(texture2D(d,v+o).x),k=dist-zs;float g=smoothstep(.08,.7,k)*(1.-smoothstep(1.6,3.6,k));oc+=g;bn+=texture2D(c,v+o).rgb*g;}
  float s=min(oc/12.*.62,.30)*smoothstep(aoj*.8,aoj*.25,dist);col=col*(1.-s)+bn/max(oc,1.)*s*.34;}
 /* bayangan awan bergerak di atas kota */
 if(cs>.01&&z<.99999&&w.y<26.)col*=1.-cs*smoothstep(.5,.72,noise(w.xz*.035+vec2(time*.05,time*.02))*.7+noise(w.xz*.09+vec2(time*.05,0.))*.3);
 /* jalan basah + screen space reflection */
 if(wet>.01&&out_>.5&&w.y<.075&&w.y>.004&&z<.99999){float pud=smoothstep(.46,.62,noise(w.xz*.33)+noise(w.xz*1.3)*.18);
  col*=1.-wet*(.16+.12*pud);float k=wet*(.28+.62*pud)*(1.+night*.2);k=min(k,.95);
  if(q>1.5){vec3 I=normalize(w-eye);vec2 rip=vec2(noise(w.xz*5.+time*2.3),noise(w.zx*5.-time*2.1))-.5;vec3 n=normalize(vec3(rip.x*.09*wet,1.,rip.y*.09*wet));vec3 rd=reflect(I,n);
   float t=.12,hit=0.;vec3 rc=vec3(0.);for(int i=0;i<30;i++){vec3 p=w+rd*t;vec4 s=vp*vec4(p,1.);vec2 u=s.xy/s.w*.5+.5;if(u.x<0.||u.x>1.||u.y<0.||u.y>1.)break;
    float sz=texture2D(d,u).x,dd=lin(s.z/s.w*.5+.5)-lin(sz);if(dd>.02&&dd<.9&&sz<.99999){float lo=t/1.16,hi=t;for(int j=0;j<5;j++){float m=(lo+hi)*.5;vec4 sm_=vp*vec4(w+rd*m,1.);vec2 um=sm_.xy/sm_.w*.5+.5;if(lin(sm_.z/sm_.w*.5+.5)>lin(texture2D(d,um).x)){hi=m;u=um;}else lo=m;}
      rc=(texture2D(c,u).rgb*2.+texture2D(c,u+px*vec2(0.,3.)).rgb+texture2D(c,u-px*vec2(0.,3.)).rgb)*.25;hit=smoothstep(0.,.08,min(u.x,1.-u.x))*smoothstep(0.,.08,1.-u.y);break;}t*=1.16;}
   vec3 sky=mix(vec3(.62,.72,.84),vec3(.09,.1,.2),night);col=mix(col,mix(sky,rc*1.05,hit),k*mix(.6,.95,hit));}
  else col=mix(col,vec3(.55,.65,.8)*(1.-night*.7),k*.4);}
 /* danau & laut: pantulan langit, gunung, pohon (planar reflection lewat layar) */
 if(q>.5&&out_>.5&&abs(w.y-.12)<.016&&z<.99999&&dist<170.){vec3 I=normalize(w-eye);vec2 rp=vec2(noise(w.xz*.9+time*.5),noise(w.zx*.9-time*.42))-.5;vec3 n=normalize(vec3(rp.x*.05,1.,rp.y*.09));vec3 rd=reflect(I,n);float fr=.22+.6*pow(1.-max(-I.y,0.),3.);vec3 rc=vec3(0.);float hit=0.,t=.4;
  for(int i=0;i<26;i++){vec3 p=w+rd*t;vec4 s=vp*vec4(p,1.);vec2 u=s.xy/s.w*.5+.5;if(u.x<0.||u.x>1.||u.y<0.||u.y>1.)break;float sz=texture2D(d,u).x,dd=lin(s.z/s.w*.5+.5)-lin(sz);if(dd>.05&&dd<t*.35+.6&&sz<.99999){rc=texture2D(c,u).rgb;hit=1.;break;}t*=1.24;}
  if(hit<.5){vec4 s=vp*vec4(w+rd*190.,1.);vec2 u=s.xy/s.w*.5+.5;float e=smoothstep(0.,.06,min(u.x,1.-u.x))*smoothstep(1.,.93,u.y);vec3 sky=mix(vec3(.66,.8,.93),vec3(.1,.12,.24),night);rc=mix(sky,texture2D(c,clamp(u,0.,1.)).rgb,s.w>0.?e:0.);}
  col=mix(col,rc*vec3(.9,.97,1.),fr);}
 /* lantai mengilap di dalam ruangan */
 if(lan>.01&&q>.5&&abs(w.y)<.014&&z<.99999){vec3 I=normalize(w-eye);vec2 rp=vec2(noise(w.xz*22.),noise(w.zx*22.+7.))-.5;vec3 rd=reflect(I,normalize(vec3(rp.x*.035,1.,rp.y*.035)));float t=.10;for(int i=0;i<24;i++){vec3 p=w+rd*t;vec4 s=vp*vec4(p,1.);vec2 u=s.xy/s.w*.5+.5;if(u.x<0.||u.x>1.||u.y<0.||u.y>1.)break;float sz=texture2D(d,u).x,dd=lin(s.z/s.w*.5+.5)-lin(sz);if(dd>.02&&dd<.35+t*.2&&sz<.99999){vec3 rc=(texture2D(c,u).rgb+texture2D(c,u+px*vec2(2.,3.)).rgb+texture2D(c,u-px*vec2(2.,-3.)).rgb)/3.;float e=smoothstep(0.,.07,min(u.x,1.-u.x))*smoothstep(1.,.9,u.y);col=mix(col,rc,lan*e*(.10+.55*pow(1.-max(-I.y,0.),3.))*(1.-smoothstep(1.5,6.,t)*.6));break;}t*=1.2;}}
 /* cahaya volumetrik: sinar matahari menembus celah pohon dan gedung */
 if(ss.z>.01){vec2 d2=(ss.xy-v)/13.,u=v+d2*hash(v*vec2(517.,331.)+fract(time));float g=0.,k=1.;for(int i=0;i<12;i++){if(u.x>0.&&u.x<1.&&u.y>0.&&u.y<1.){vec2 e=(u-ss.xy)*vec2(1.9,1.);g+=step(.99999,texture2D(d,u).x)*exp(-dot(e,e)*5.)*k;}k*=.90;u+=d2;}col+=g*ss.z*.075*vec3(1.,.86,.62);}
 /* bloom */
 col*=expo;col-=max(col-.82,0.)*.45;col+=texture2D(b,v).rgb*glow*(1.-smoothstep(.12,.55,dot(col,vec3(.3,.6,.1))));
 if(q>2.5){vec3 n1=texture2D(c,v+px*vec2(0.,1.)).rgb,n2=texture2D(c,v-px*vec2(0.,1.)).rgb,n3=texture2D(c,v+px*vec2(1.,0.)).rgb,n4=texture2D(c,v-px*vec2(1.,0.)).rgb;vec3 m0=texture2D(c,v).rgb;vec3 df_=m0-(n1+n2+n3+n4)*.25;col+=clamp(df_,-.09,.09)*.55*(1.-mb*.7)*(1.-smoothstep(20.,90.,dist)*.7);}
 /* color grading */
 float l=dot(col,vec3(.299,.587,.114));col=mix(vec3(l),col,1.12);
 col*=mix(vec3(1.),mix(vec3(.93,.97,1.1),vec3(1.1,1.02,.9),smoothstep(.2,.75,l)),.35+warm*.65);
 col=mix(col,col*col*(3.-2.*col),.22);col*=mix(.82,1.03,smoothstep(.95,.3,length((v-.5)*vec2(1.,.85))));
 col+=(hash(v*vec2(913.,771.)+fract(time))-.5)*.022;gl_FragColor=vec4(col,1.);}`.replace(/out_/g,'isOut').replace('uniform float near,far,wet,mb,q,glow,warm,night,time,isOut','uniform float near,far,wet,mb,q,glow,warm,night,time,isOut'));
final.uniforms.isOut=final.uniforms.out;
const qs=new T.Scene(),qc=new T.OrthographicCamera(-1,1,1,-1,0,1),quad=new T.Mesh(new T.PlaneGeometry(2,2),final);quad.frustumCulled=false;qs.add(quad);
let rt,b1,b2,f1,f2;
function targets(r){const s=r.getDrawingBufferSize(new T.Vector2());if(rt&&rt.width==s.x&&rt.height==s.y)return s;
 [rt,b1,b2,f1,f2].forEach(t=>t&&t.dispose());rt=new T.WebGLRenderTarget(s.x,s.y);rt.depthTexture=new T.DepthTexture(s.x,s.y,T.UnsignedIntType);
 const w=Math.max(2,s.x>>2),h=Math.max(2,s.y>>2);b1=new T.WebGLRenderTarget(w,h);b2=new T.WebGLRenderTarget(w,h);const W2=Math.max(2,s.x>>1),H2=Math.max(2,s.y>>1);f1=new T.WebGLRenderTarget(W2,H2);f2=new T.WebGLRenderTarget(W2,H2);return s}
const pass=(r,mat,to)=>{quad.material=mat;r.setRenderTarget(to);r.render(qs,qc)};

/* ---------- dunia: lampu jalan, rumput, asap, cipratan, debu ---------- */
let W=null;
const dot=(inner,outer)=>{const[c,x]=cnv(64),g=x.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,inner);g.addColorStop(1,outer);x.fillStyle=g;x.fillRect(0,0,64,64);return new T.CanvasTexture(c)};
function build(){const g=FX.induk||places.kota.g;W={heads:new T.MeshBasicMaterial({color:'#9aa3ad'}),pool:new T.MeshBasicMaterial({map:dot('rgba(255,205,120,1)','rgba(255,190,90,0)'),transparent:true,blending:T.AdditiveBlending,depthWrite:false,opacity:0}),puffs:[],drops:[]};
 /* lampu jalan */
 const pole=new T.CylinderGeometry(.06,.08,3,8),arm=new T.BoxGeometry(.5,.08,.1),head=new T.SphereGeometry(.17,12,10),disc=new T.PlaneGeometry(5,5),pm=FX.mat('#3a4250');
 const at=[];ROADZ.forEach(z=>{for(let x=-40;x<=88;x+=13)if(!ROADX.some(a=>Math.abs(a-x)<5))at.push([x,z-3.2,0,1])});ROADX.forEach(x=>{for(let z=-33;z<=88;z+=13)if(!ROADZ.some(a=>Math.abs(a-z)<5))at.push([x-3.2,z,1,0])});
 for(const[x,z,ax,az]of at){const add=(geo,m,px,py,pz)=>{const o=new T.Mesh(geo,m);o.position.set(px,py,pz);g.add(o);return o};add(pole,pm,x,1.5,z).castShadow=true;const a=add(arm,pm,x+ax*.25,3,z+az*.25);a.rotation.y=ax?0:Math.PI/2;add(head,W.heads,x+ax*.5,2.95,z+az*.5);const d=add(disc,W.pool,x+ax*1.3,.085,z+az*1.3);d.rotation.x=-Math.PI/2}
 /* berkas cahaya volumetrik di bawah lampu */
 {const[bc,bx]=cnv(8,64),bg=bx.createLinearGradient(0,0,0,64);bg.addColorStop(0,'rgba(255,214,140,.85)');bg.addColorStop(.5,'rgba(255,205,125,.28)');bg.addColorStop(1,'rgba(255,200,110,0)');bx.fillStyle=bg;bx.fillRect(0,0,8,64);
  const cone=new T.CylinderGeometry(.12,1.5,2.8,18,1,true);W.beam=new T.MeshBasicMaterial({map:new T.CanvasTexture(bc),transparent:true,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide,opacity:0,fog:false});
  const im=new T.InstancedMesh(cone,W.beam,at.length),m4=new T.Matrix4();at.forEach(([x,z,ax,az],i)=>im.setMatrixAt(i,m4.makeTranslation(x+ax*.5,1.5,z+az*.5)));im.frustumCulled=false;W.beams=im;g.add(im)}
 /* semak rumput: alpha cutout */
 const[c,x]=cnv(128);x.lineCap='round';for(let i=0;i<44;i++){const px=R(24,104);x.strokeStyle=['#4d8a32','#69a640','#8cc24f','#a6d35f'][i%4];x.lineWidth=R(2,5);x.beginPath();x.moveTo(px,128);x.quadraticCurveTo(px+R(-8,8),90,px+R(-26,26),R(30,80));x.stroke()}
 const geo=new T.PlaneGeometry(1,1);geo.translate(0,.5,0);const N=1500,gm=new T.MeshLambertMaterial({map:new T.CanvasTexture(c),alphaTest:.5,side:T.DoubleSide,emissive:'#1b2a10'}),inst=new T.InstancedMesh(geo,gm,N*2),o=new T.Object3D();
 const built=Object.values(SPOTS).map(([,,x,z,,,w])=>[x,z,(w||6)/2+1.2]);let n=0;
 for(let k=0;k<11000&&n<N;k++){const px=R(-46,90),pz=R(-29,78);if(ROADZ.some(z=>Math.abs(pz-z)<4)||ROADX.some(a=>Math.abs(px-a)<4)||(FX.kosong||[]).some(o=>px>o[0]&&px<o[1]&&pz>o[2]&&pz<o[3])||built.some(([bx,bz,bw])=>Math.abs(px-bx)<bw&&Math.abs(pz-bz)<3.6))continue;
  const s=R(.22,.42);for(let j=0;j<2;j++){o.position.set(px,0,pz);o.scale.set(s*1.3,s,s);o.rotation.y=j*1.57+k;o.updateMatrix();inst.setMatrixAt(n*2+j,o.matrix)}n++}
 gm.onBeforeCompile=sh=>{sh.uniforms.uT=uT;sh.vertexShader='uniform float uT;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n transformed.x+=sin(uT*2.1+instanceMatrix[3][0]*.7+instanceMatrix[3][2]*.5)*.16*position.y;')};inst.count=n*2;inst.receiveShadow=true;inst.frustumCulled=false;g.add(inst);W.grass=inst;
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
function skyEnv(r,h,gray,out){const key=(FX.lukisLangit?'f':'')+(out?Math.round(h*2)+'_'+Math.round(gray*5):'in');if(key==envKey)return;envKey=key;
 const[c,x]=cnv(512,256),g=x.createLinearGradient(0,0,0,256),night=h<5.5||h>19,gold=h>15.5&&h<=19;
 const P=!out?['#fff6ea','#f3e6da','#8a6f5c']:night?['#0b1030','#2a3160','#14131c']:gold?['#46589a','#ffb06e','#6a5446']:gray>.2?['#8d9aab','#c4ccd6','#6d6a66']:['#3f86d6','#dff0fb','#7d8a5c'];
 g.addColorStop(0,P[0]);g.addColorStop(.49,P[1]);g.addColorStop(.52,P[2]);g.addColorStop(1,P[2]);x.fillStyle=g;x.fillRect(0,0,512,256);
 if(out&&!night&&gray<.3){const sx=((h-5.5)/13)*512,sy=110-Math.sin((h-5.5)/13*Math.PI)*70,q=x.createRadialGradient(sx,sy,0,sx,sy,46);q.addColorStop(0,'#fff');q.addColorStop(.2,gold?'#ffd59a':'#fff6dc');q.addColorStop(1,'rgba(255,230,190,0)');x.fillStyle=q;x.fillRect(0,0,512,256)}
 if(out&&FX.lukisLangit)FX.lukisLangit(x,512,256,h,gray,P[2]);
 const t=new T.CanvasTexture(c);t.mapping=T.EquirectangularReflectionMapping;pmrem=pmrem||new T.PMREMGenerator(r);const next=pmrem.fromEquirectangular(t);t.dispose();envRT&&envRT.dispose();envRT=next;scene.environment=next.texture}

/* ---------- 6: soft shadow mengikuti jam ---------- */
let shadowSet=false;
function shadows(h,out){if(!shadowSet){shadowSet=true;sun.shadow.mapSize.set(2048,2048);sun.shadow.bias=-.0004;sun.shadow.normalBias=.035;Object.assign(sun.shadow.camera,{left:-30,right:30,top:30,bottom:-30,far:90});sun.shadow.camera.updateProjectionMatrix();sun.shadow.map&&(sun.shadow.map.dispose(),sun.shadow.map=null)}
 if(!out)return sun.position.set(camX+6,14,camZ+8);if(FX.mth)return FX.mth(camX,camZ);
 const k=Math.max(0,Math.min(1,(h-6)/12)),y=9+Math.sin(k*Math.PI)*13;sun.position.set(camX-14+28*k,y,camZ+9)}

let T0=0,fps=60,slow=0,level=2,mbv=0,wet=0,lx=0,lz=0,di=0,emit=0,hidden=true;
const ultra=()=>!!(SV.set.ultra&&SV.set.hq!==false);let ulD=null;const prev=new T.Matrix4(),cur_=new T.Matrix4(),sv=new T.Vector3();
/* perlengkapan grafis yang sama untuk daerah lain: kolam cahaya, berkas lampu, kepala lampu, rumput */
FX.lengkapi=(g,lampu,hindar,n=700,luas=[-46,46,-23,40])=>{if(!W)build();const m4=new T.Matrix4(),q=new T.Quaternion(),v=new T.Vector3(),s=new T.Vector3(),B=W.beams,cone=new T.InstancedMesh(B.geometry,W.beam,lampu.length),pg=new T.PlaneGeometry(5,5);pg.rotateX(-Math.PI/2);const pool=new T.InstancedMesh(pg,W.pool,lampu.length);
 lampu.forEach(([x,z],i)=>{cone.setMatrixAt(i,m4.makeTranslation(x,1.5,z));pool.setMatrixAt(i,m4.makeTranslation(x,.085,z+.7))});[cone,pool].forEach(o=>{o.frustumCulled=false;g.add(o)});
 const im=new T.InstancedMesh(W.grass.geometry,W.grass.material,n*2);let k=0;for(let i=0;i<n*8&&k<n;i++){const x=R(luas[0],luas[1]),z=R(luas[2],luas[3]);if(hindar(x,z))continue;const a=R(.22,.42);for(let j=0;j<2;j++)im.setMatrixAt(k*2+j,m4.compose(v.set(x,0,z),q.setFromAxisAngle(new T.Vector3(0,1,0),j*1.57+i),s.set(a*1.3,a,a)));k++}im.count=k*2;im.receiveShadow=true;im.frustumCulled=false;g.add(im);return im};
FX.lamp=()=>W?W.beam.opacity/.42:0;FX.stats=()=>({fps:Math.round(fps),level,wet:+wet.toFixed(2)});
FX.render=(r,sc,cm,dt)=>{T0+=dt;uT.value=T0;const hq=SV.set.hq!==false,out=cur=='kota',h=hour(),wx_=weather(),night=out&&(h>=18||h<5.8),gray=wx_=='ame'?.55:wx_=='kumori'?.4:wx_=='yuki'?.3:0;
 /* turunkan kualitas otomatis di HP lambat */
 if(dt>0&&dt<.049||dt>=.049&&!document.hidden){fps+=(1/dt-fps)*.03;slow=fps<24&&T0>6?slow+dt:0;if(slow>(ultra()?25:4)&&level>0){level--;slow=0;fps=40}}
 if(!W)build();
 shadows(h,out);skyEnv(r,h,gray,out);
 wet=out&&wx_=='ame'?Math.min(1,wet+dt*.45):Math.max(0,wet-dt*(out?.03:1));
 uRim.value=!out?.1:night?.5:.22;uBack.value=out&&!night?(.3+(h>15.5?.22:0))*(1-gray):0;sv.copy(sun.position).sub(sun.target.position).normalize().transformDirection(cm.matrixWorldInverse);uSunV.value.copy(sv);
 /* lampu menyala saat gelap */
 const lamp=out?(night?1:h>17.3?(h-17.3)/.7:wx_=='ame'?.45:0):0;W.heads.color.set('#9aa3ad').lerp(new T.Color('#fff1c4'),lamp);W.pool.opacity=lamp;W.beam.opacity=lamp*.42;W.beams.visible=lamp>.02;
 const mx=me.position.x,mz=me.position.z,sp=dt?Math.hypot(mx-lx,mz-lz)/dt:0;lx=mx;lz=mz;const fast=out&&sp<60&&(SV.ride||ride);
 mbv+=((FX.laju||(fast&&sp>2?Math.min(1,sp/9):0))-mbv)*Math.min(1,dt*5);
 if(out){W.puffs.forEach(s=>{const u=s.userData;u.t=(u.t+dt*.28)%1;s.position.set(u.x+Math.sin(u.t*5+u.x)*.25+u.t*.7,3.4+u.t*2.6,u.z);s.scale.setScalar(.45+u.t*1.3);s.material.opacity=(1-u.t)*.75*Math.min(1,u.t*5)});
  emit+=dt;if(sp>1.5&&sp<60&&wet<.3&&emit>(fast?.05:.16)){emit=0;const s=W.drops[di++%W.drops.length];s.userData.t=0;s.position.set(mx+R(-.25,.25),.18,mz+R(-.25,.25))}
  W.drops.forEach(s=>{const u=s.userData;if(u.t>=1)return void(s.visible=false);s.visible=true;u.t+=dt*1.7;s.position.y+=dt*.35;s.scale.setScalar(.25+u.t*(fast?1.2:.6));s.material.opacity=Math.max(0,1-u.t)*.6});
  W.splash.visible=wx_=='ame';if(W.splash.visible){const a=W.splash.geometry.attributes.position.array;for(let i=0;i<260;i++){if(a[i*3+1]<=0||Math.random()<dt*9){a[i*3]=camX+R(-17,17);a[i*3+2]=camZ+R(-14,14);a[i*3+1]=R(.09,.24)}else a[i*3+1]-=dt*.9}W.splash.geometry.attributes.position.needsUpdate=true}}
 if(ulD!==ultra()){ulD=ultra();hidden=true;level=ulD?2:level;slow=0;const n=ulD?4096:2048;if(sun.shadow.mapSize.x!=n){sun.shadow.mapSize.set(n,n);if(sun.shadow.map){sun.shadow.map.dispose();sun.shadow.map=null}}sun.shadow.radius=ulD?1.6:1;const mx=ulD?r.capabilities.getMaxAnisotropy():4;sc.traverse(o=>{const m=o.material;m&&[].concat(m).forEach(q=>{if(q.map&&q.map.anisotropy<mx){q.map.anisotropy=mx;q.map.needsUpdate=!!q.map.image}})})}
 if(!hq||level==0||!r.capabilities.isWebGL2){r.setRenderTarget(null);return r.render(sc,cm)}
 if(hidden){hidden=false;r.setPixelRatio(ultra()?Math.max(1.5,Math.min(devicePixelRatio,2.25)):Math.min(devicePixelRatio,1.5));r.setSize(VW,VH)}
 const s=targets(r);r.setRenderTarget(rt);r.render(sc,cm);
 bright.uniforms.c.value=rt.texture;bright.uniforms.d.value=rt.depthTexture;bright.uniforms.th.value=night?.86:h>16.5?.9:.96;pass(r,bright,b1);
 for(let i=1;i<=2;i++){blur.uniforms.c.value=b1.texture;blur.uniforms.dir.value.set(i*4/s.x,0);pass(r,blur,b2);blur.uniforms.c.value=b2.texture;blur.uniforms.dir.value.set(0,i*4/s.y);pass(r,blur,b1)}
 const ap=level==2&&SV.set.blur!==false&&!FX.tanpaDof?(out?1:.55):0;if(ap){blur.uniforms.c.value=rt.texture;blur.uniforms.dir.value.set(1.6/s.x,0);pass(r,blur,f1);blur.uniforms.c.value=f1.texture;blur.uniforms.dir.value.set(0,1.6/s.y);pass(r,blur,f2)}
 const u=final.uniforms;u.ap.value=ap;u.df.value=f2.texture;u.fk.value=cm.position.distanceTo(me.position);cur_.multiplyMatrices(cm.projectionMatrix,cm.matrixWorldInverse);u.vp.value.copy(cur_);u.ivp.value.copy(cur_).invert();u.pvp.value.copy(prev.elements[15]?prev:cur_);prev.copy(cur_);
 {const q=u.ss.value;sv.copy(sun.position).sub(sun.target.position).normalize().multiplyScalar(260).add(cm.position).applyMatrix4(cur_);const dp=sv.z<1&&sv.z>-1,kx=Math.max(0,1-Math.max(0,Math.max(Math.abs(sv.x),Math.abs(sv.y))-1)/.9);q.set(sv.x*.5+.5,sv.y*.5+.5,out&&dp&&!night&&level==2?kx*(1-gray*1.6)*(FX.sinar||(h>15.5?.8:.42)):0)}u.c.value=rt.texture;u.d.value=rt.depthTexture;u.b.value=b1.texture;u.px.value.set(1/s.x,1/s.y);u.near.value=cm.near;u.far.value=cm.far;u.eye.value.copy(cm.position);
 u.aok.value=FX.aok||1;u.lan.value=out?0:.75;u.aoj.value=FX.aoj||150;u.wet.value=wet;u.cs.value=FX.aoj?0:out&&!night&&gray<.3?.24:0;u.mb.value=mbv;u.mbn.value=FX.mbn||0;u.q.value=level==2&&ultra()?3:level;u.glow.value=night?.7:.35;u.expo.value=!out?.9:night?1:h>15.5?1.02:1;u.warm.value=out&&h>15.5&&h<19&&!gray?.8:0;u.night.value=night?1:0;u.time.value=T0;u.out.value=out?1:0;
 pass(r,final,null)};
/* efek film untuk adegan terpisah (penerbangan): bloom, motion blur, color grade */
FX.pasca=(r,cm,dt,o,gambar)=>{T0+=dt;if(SV.set.hq===false||level==0||!r.capabilities.isWebGL2){r.setRenderTarget(null);return gambar()}
 if(hidden){hidden=false;r.setPixelRatio(ultra()?Math.max(1.5,Math.min(devicePixelRatio,2.25)):Math.min(devicePixelRatio,1.5));r.setSize(VW,VH)}const s=targets(r);r.setRenderTarget(rt);gambar();
 bright.uniforms.c.value=rt.texture;bright.uniforms.d.value=o.terang||(o.terang=putih());bright.uniforms.th.value=o.th||.93;pass(r,bright,b1);for(let i=1;i<=2;i++){blur.uniforms.c.value=b1.texture;blur.uniforms.dir.value.set(i*4/s.x,0);pass(r,blur,b2);blur.uniforms.c.value=b2.texture;blur.uniforms.dir.value.set(0,i*4/s.y);pass(r,blur,b1)}
 const u=final.uniforms;cur_.multiplyMatrices(cm.projectionMatrix,cm.matrixWorldInverse);u.vp.value.copy(cur_);u.ivp.value.copy(cur_).invert();u.pvp.value.copy(cur_);prev.elements[15]=0;u.c.value=rt.texture;u.d.value=rt.depthTexture;u.b.value=b1.texture;u.px.value.set(1/s.x,1/s.y);u.near.value=cm.near;u.far.value=cm.far;u.eye.value.copy(cm.position);
 u.ap.value=0;u.wet.value=0;u.cs.value=0;u.q.value=0;u.mb.value=o.mb||0;u.glow.value=o.glow||.4;u.expo.value=o.expo||.95;u.warm.value=o.warm||0;u.night.value=o.malam?1:0;u.time.value=T0;u.out.value=0;pass(r,final,null)};
let pt;const putih=()=>{if(!pt){pt=new T.DataTexture(new Uint8Array([0,0,0,255]),1,1,T.RGBAFormat);pt.needsUpdate=true}return pt};
Object.assign(FX,{surface,u:{uT,uBack,uSunV,uRim},env:()=>envRT&&envRT.texture,segarEnv:()=>{envKey=''},tingkat:()=>level});
})();
