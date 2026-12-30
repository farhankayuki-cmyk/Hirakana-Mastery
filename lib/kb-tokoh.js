/* Kayuki Baito: 7 tokoh KAYUKI. Wajah + ekspresi, rambut berhelai, koleksi baju, aksesoris, aksi, dan pemuat GLB.
   Dipakai oleh kb-manusia.js lewat window.KB_TK (muat file ini lebih dulu). */
(()=>{
const T_=THREE,V3=(x,y,z)=>new T_.Vector3(x,y,z),P2=Math.PI/2,NAVY='#16264f',BIRU='#1557d6',MUDA='#8fbdf0',PUTIH='#f6f6f3',EMAS='#f4c95d';

/* ---------- wajah ---------- */
/* mata:[lebar,tinggi,miring,bulu], iris, bentuk:[rahang,hidung,dagu,-], alis:[tebal,miring], bibir, kulit */
const MUKA={
 l:{mata:[.0172,.0098,.0012,.0021],iris:'#4a2c18',bentuk:[.13,.006,.006],alis:[.0021,0],bibir:.25},
 p:{mata:[.0182,.0118,.0014,.0025],iris:'#4a2c18',bentuk:[.17,.007,.009],alis:[.0014,.0006],bibir:.6},
 farhan:{mata:[.0178,.0104,.0014,.0022],iris:'#4b2f1c',bentuk:[.13,.006,.006],alis:[.0024,-.0006],bibir:.28},
 riku:{mata:[.0170,.0096,.0004,.0020],iris:'#2f2a33',bentuk:[.17,.0065,.004],alis:[.0019,.0004],bibir:.25},
 hayato:{mata:[.0174,.0089,.0024,.0022],iris:'#3b2416',bentuk:[.08,.005,.003],alis:[.0028,-.0016],bibir:.25},
 shota:{mata:[.0186,.0116,-.0006,.0021],iris:'#7a4a22',bentuk:[.14,.0075,.008],alis:[.0020,.0014],bibir:.3},
 aika:{mata:[.0192,.0128,.0016,.0027],iris:'#5a3222',bentuk:[.2,.0075,.010],alis:[.0013,.0008],bibir:.7},
 sora:{mata:[.0186,.0120,.0002,.0025],iris:'#33466e',bentuk:[.18,.007,.009],alis:[.0014,.0014],bibir:.6},
 hanami:{mata:[.0188,.0118,.0026,.0028],iris:'#6b3f2a',bentuk:[.19,.0075,.009],alis:[.0014,-.0002],bibir:.85}};
/* mataKiri, mataKanan, bawah, lengkung, alisTinggi, alisMiring, senyum, buka, lebarMulut, rona, lirikX, lirikY */
const EKS={netral:['Netral',1,1,1,0,0,0,.35,0,1,.12,0,0],senang:['Senang',.96,.96,.8,0,.0012,.0004,1,.35,1.1,.3,0,0],tertawa:['Tertawa',0,0,0,.0056,.002,.001,1.1,1,1.15,.42,0,0],serius:['Serius',.82,.82,.9,0,-.002,-.0028,-.15,0,.92,.05,0,0],terkejut:['Terkejut',1.18,1.18,1.12,0,.0052,.001,0,.85,.62,.15,0,0],khawatir:['Khawatir',.92,.92,.95,0,.0016,.0046,-.65,.12,.8,.08,0,-.0008],sedih:['Sedih',.72,.72,.9,0,.0006,.0056,-1.1,0,.8,.12,0,-.0024],marah:['Marah',.86,.86,.8,0,-.0034,-.0060,-1,.2,.95,.2,0,0],pikir:['Berpikir',.9,.9,.9,0,.0018,-.001,-.2,0,.68,.06,.003,.0030],malu:['Malu',.62,.62,.8,0,.001,.0036,.6,0,.72,.85,-.0026,-.0026],wink:['Wink',0,1,.85,.0050,.0014,0,1.1,.3,1.08,.4,0,0],semangat:['Semangat',1.08,1.08,.92,0,.0024,-.0016,1.15,.85,1.15,.32,0,0],bicara:['Bicara',1,1,1,0,.0008,0,.5,.45,.95,.15,0,0]};
const w4=(a=0,b=0,c=0,d=0)=>new T_.Vector4(a,b,c,d);
function wajah(k,S,lm){const m=MUKA[k.muka]||MUKA[S=='f'?'p':'l'],g=k.gaya||{},ey=S=='f'?1.63347:1.64499,my=lm.teeth[1]-.0085;
 return{uE:{value:w4(.0332,ey,my,lm.hc[2]+.035)},uF:{value:w4(...m.bentuk,k.rambut&&k.rambut.startsWith('hijab')||S=='f'&&k.hijab?1:0)},uI:{value:w4(m.mata[0]*1.08,m.mata[1]*1.14,m.mata[2],m.mata[3])},uIris:{value:new T_.Color(m.iris)},uB:{value:w4(0,0,...m.alis)},uX:{value:w4(1,1,1,0)},uMt:{value:w4(.35,0,1,m.bibir)},uY:{value:w4(.12,0,0,0)},uAl:{value:new T_.Color(k.rambut&&k.rambut.startsWith('hijab')||S=='f'&&k.hair&&!k.rambut?'#33231d':k.hair).multiplyScalar(.75)},
  uMan:{value:w4(g.manset?.648:9,g.keliling||-9,g.kaus||-9,g.otot?1:0)},uWM:{value:new T_.Color(g.manset||g.keliling&&g.wKel||'#fff')},uWG:{value:new T_.Color(g.strip||g.manset||'#fff')},uWK:{value:new T_.Color(g.wKaus||'#1b2540')}}}
const VERT=`if(uMan.w>.5&&position.y<1.47&&position.y>.12&&aP.x<2.5){float ax2=abs(position.x);transformed+=normal*(ax2>.24?.0085:position.y>1.12?.013:position.y<.95?.011:.002);}
if(aP.x<.5||(aP.x>4.5&&aP.x<5.5)){float my_=uE.z,t=(1.-smoothstep(my_-.012,uE.y-.012,position.y))*smoothstep(my_-.085,my_-.045,position.y);transformed.x*=1.-uF.x*t;transformed.y+=uF.z*(1.-smoothstep(my_-.05,my_-.018,position.y))*smoothstep(my_-.085,my_-.05,position.y);
 float ax_=abs(position.x),n=exp(-pow(ax_/.015,2.)-pow((position.y-uE.y+.035)/.016,2.))*step(.06,position.z);transformed.z-=uF.y*n;transformed.x*=1.-.22*n;if(uF.w>.5&&position.y>1.5){float k_=smoothstep(.056,.074,ax_);transformed.x*=1.-.16*k_;}}
if(aP.x>5.5){float ax_=abs(position.x),lm=mix(.097,.32,1.-smoothstep(uE.z-.10,uE.z-.015,position.y));if(ax_>lm*.9)transformed.x=sign(position.x)*(lm*.9+lm*.1*(1.-exp(-(ax_-lm*.9)/(lm*.1))));}
`;
const FRAG=`uniform vec4 uE,uF,uI,uB,uX,uMt,uY,uMan;uniform vec3 uIris,uAl,uWM,uWG,uWK;
vec3 mukaKu(vec3 c){float y=vR.y,ax=abs(vR.x),sd=vR.x>0.?1.:-1.;
 if(uF.w>.5&&y>1.44&&(vR.z<uE.w-.02||length(vec2(ax/.0665,(y-uE.y+.022)/(y>uE.y-.022?.078:.083)))>1.)){kulit=0.;kR=.88;return uPal[4]*.62;}
 if(y<1.468&&ax<.25){vec4 d=texture2D(uDek,vec2(vZ>0.?(vR.x+.3)/1.2:.5+(.3-vR.x)/1.2,y-.5));return mix(uPal[1],d.rgb,d.a)*.95;}if(vR.z<uE.w||y<uE.z-.045||y>uE.y+.06)return c;
 float aa=max(fwidth(y)+fwidth(ax),.00014)*.55;kDatar=.42;
 c=mix(c,c*vec3(1.04,.76,.72),uY.x*.8*exp(-pow((ax-.047)/.0155,2.)-pow((y-uE.y+.026)/.0095,2.)));
 c=mix(c,c*vec3(.86,.66,.60),.38*exp(-pow(ax/.0075,2.)-pow((y-uE.y+.0405)/.0026,2.)));
 /* alis */ float t=(ax-.0128)/.0385,by=uE.y+.0222+uB.x+.0040*sin(clamp(t,0.,1.)*2.5)-.0042*clamp(t,0.,1.)*clamp(t,0.,1.)+(uB.y+uB.w)*(1.-1.5*t),th=uB.z*(1.-.72*clamp(t,0.,1.));
 c=mix(c,uAl,.9*(1.-smoothstep(th-aa,th+aa,abs(y-by)))*smoothstep(-.05,.05,t)*(1.-smoothstep(.94,1.02,t)));
 /* mata */ float u=(ax-uE.x)/uI.x,op=sd>0.?uX.x:uX.y,q=max(0.,1.-pow(abs(u),2.4)),kv=(1.-min(op,1.))*uX.w,mr=uE.y+uI.z*u+kv*q;
 float U=mr+uI.y*op*q,L=mr-uI.y*.80*min(op,1.)*uX.z*pow(q,.75);
 float ln=(1.-smoothstep(.98,1.02,abs(u))),da=smoothstep(-aa,aa,y-L)*smoothstep(-aa,aa,U-y)*ln;
 kDatar=mix(kDatar,.94,1.-smoothstep(1.,1.5,length(vec2(u*.85,(y-uE.y)/(uI.y*1.25)))));
 c=mix(c,c*vec3(.80,.60,.56),.45*(1.-smoothstep(.0004,.0004+aa*1.4,abs(y-U-.0036*(.6+.4*op))))*ln*step(.25,op));
 if(da>0.){vec2 ic=vec2(ax-uE.x+.0008-uY.y*sd,y-uE.y-uY.z-uI.y*.06);float rx=uI.y*.80,ry=uI.y*.97,d=length(ic/vec2(rx,ry));vec3 e=vec3(.955,.96,.975);
  vec3 ir=mix(uIris*1.9+.10,uIris*.55,smoothstep(-.75,.55,ic.y/ry));ir=mix(ir,uIris*.28,smoothstep(.74,.95,d));ir=mix(ir,uIris*2.8+.16,.55*exp(-pow(length((ic-vec2(0.,-ry*.55))/vec2(rx*.6,ry*.3)),2.)));ir=mix(vec3(.025,.018,.02),ir,smoothstep(.36,.46,d));
  e=mix(ir,e,smoothstep(.97,1.05,d));e*=mix(.62,1.,smoothstep(0.,uI.y*.55,U-y));
  vec2 h=vec2(ic.x*sd,ic.y);e=mix(vec3(1.),e,smoothstep(.85,1.1,length((h-vec2(rx*.34,ry*.42))/vec2(rx*.30,ry*.27))));e=mix(vec3(1.),e,.35+.65*smoothstep(.8,1.2,length((h+vec2(rx*.36,ry*.46))/vec2(rx*.16,ry*.14))));
  c=mix(c,e*.92,da);kR=mix(kR,.35,da);}
 float tb=uI.w*(.55+.75*smoothstep(-1.,1.,u))*pow(max(0.,1.-pow(abs(u-.04)/1.13,5.)),.6),ex=u>1.?(u-1.)*uI.x*.55:0.;
 c=mix(c,vec3(.055,.035,.04),(smoothstep(-aa,aa,y-U-ex+.0003)*(1.-smoothstep(-aa,aa,y-U-ex-tb)))*step(abs(u-.04),1.13));
 c=mix(c,vec3(.25,.13,.12),.55*(1.-smoothstep(.0003,.0003+aa*1.3,abs(y-L)))*ln*smoothstep(-.7,.6,u)*step(.2,op));
 /* mulut */ float mw=.0175*uMt.z,v=ax/mw,ym=uE.z+.0012+uMt.x*.0056*(min(v*v,1.3)-.38),dp=uMt.y*.0135*pow(max(0.,1.-v*v),.55);
 c=mix(c,c*vec3(1.,.60,.60),uMt.w*.8*(1.-smoothstep(.72,1.02,length(vec2(v*.92,(y-(uE.z-.0022-dp*.9))/(.0046))))));
 c=mix(c,c*vec3(1.,.62,.62),uMt.w*.6*(1.-smoothstep(.6,1.05,length(vec2(v*.95,(y-(ym+.0012))/.0028)))));
 float di=smoothstep(-aa,aa,ym-y)*smoothstep(-aa,aa,y-ym+dp)*step(v,1.);vec3 mt=mix(vec3(.36,.07,.09),vec3(.86,.38,.40),smoothstep(-.1,.35,(ym-dp*.52-y)/max(dp,.0001)));mt=mix(mt,vec3(.97),smoothstep(-aa,aa,y-ym+min(.0036,dp*.42))*step(v,.86));if(dp>.0004)c=mix(c,mt,di);
 c=mix(c,vec3(.36,.13,.13),.85*(1.-smoothstep(.00035,.00035+aa,abs(y-ym)))*(1.-smoothstep(.96,1.06,v)));
 return c;}
vec3 bajuKu(vec3 c,float p,float ax){
 if(p<1.5){if(ax>uMan.x){c=uWM;if(fract((ax-uMan.x)*38.)>.62)c=uWG;c*=.88+.12*step(.45,fract(atan(vR.y-1.4378,vR.z+.05)*9.));}
  if(vR.y<uMan.y&&ax<.24){c=uWM;if(fract((uMan.y-vR.y)*36.)>.62)c=uWG;c*=.88+.12*step(.45,fract(vR.x*85.+vR.z*60.));}}
 else if(vR.y<uMan.z)c=uWK*(.93+.07*step(.5,fract(vR.x*160.)));
 return c;}
`;

/* ---------- rambut: helai demi helai di atas kepala ---------- */
const RT=[[0,.133,.133,.133,.133,.133,.133,.133],[10,.134,.134,.135,.137,.137,.138,.138],[30,.129,.129,.133,.135,.138,.143,.144],[50,.123,.121,.121,.122,.133,.144,.146],[70,.113,.112,.102,.100,.124,.139,.141],[90,.106,.106,.098,.098,.107,.121,.124],[110,.098,.095,.092,.090,.101,.114,.117],[130,.096,.092,.088,.086,.098,.110,.111],[180,.09,.09,.09,.09,.09,.09,.09]];
const jari=(a,e)=>{a=Math.abs(((a+180)%360+360)%360-180)/30;e=Math.max(0,Math.min(179,e));let i=1;while(RT[i][0]<e)i++;const f=(e-RT[i-1][0])/(RT[i][0]-RT[i-1][0]),j=Math.min(5,a|0),g=a-j,L=r=>r[j+1]*(1-g)+r[j+2]*g;return L(RT[i-1])*(1-f)+L(RT[i])*f};
/* helai: [a0,e0,a1,e1,lebar,{l:angkat,d:jatuh,f:kembang,t:tebal,k:ikal}] */
function anyam(H,lod){const P=[],N=[],C=[],I=[],n=lod=='hi'?10:5,m=lod=='hi'?5:3;let sd=7;const rn=()=>(sd=(sd*16807)%2147483647)/2147483647;
 H.forEach(([a0,e0,a1,e1,w,o={}])=>{const pt=[],drop=o.d||0,ter=.86+rn()*.26,D2=Math.PI/180;const te=drop?Math.max(.35,1-drop/(drop+.16)):1;
  const f=s=>{if(s<=te||!drop){const q=s/te,a=a0+(a1-a0)*Math.pow(q,1.25),e=e0+(e1-e0)*q,r=jari(a,e)+.005+(o.b||0)+(o.l||0)*Math.sin(Math.PI*Math.min(1,q*(drop?.6:1)))+(o.f||0)*q*q;return V3(Math.sin(e*D2)*Math.sin(a*D2)*r,Math.cos(e*D2)*r,Math.sin(e*D2)*Math.cos(a*D2)*r)}
   const b=f(te),q=(s-te)/(1-te),h=V3(b.x,0,b.z).normalize();return b.add(h.multiplyScalar((o.k||0)*q*q)).add(V3(0,-drop*q,0))};
  for(let i=0;i<=n;i++)pt.push(f(Math.min(i/n,.9999)));
  for(let i=0;i<=n;i++){const s=i/n,p=pt[i],T=pt[Math.min(n,i+1)].clone().sub(pt[Math.max(0,i-1)]).normalize();let O=V3(p.x,drop&&s>te?0:p.y,p.z).normalize();const S=O.clone().cross(T).normalize();O=T.clone().cross(S).normalize();if(O.dot(p)<0)O.negate();
   const pr=Math.min(1,.55+s*2.2)*Math.pow(Math.max(0,1-Math.pow(s,o.r||2.8)),.75)+.02,ww=w*pr,tt=(o.t||.010)*Math.min(1,pr+.15);
   for(let j=0;j<m;j++){const u=j/(m-1)*2-1,c=1-u*u;P.push(...p.clone().addScaledVector(S,u*ww).addScaledVector(O,c*tt-.002).toArray());N.push(...O.clone().multiplyScalar(.55+c*.6).addScaledVector(S,u*.95).normalize().toArray());const g=(.62+.38*Math.min(1,s*2.4))*ter*(.78+.22*c)*(1+.55*Math.exp(-Math.pow((s-.34)/.11,2))*(.4+.6*c));C.push(g,g,g)}}
  const b=P.length/3-(n+1)*m;for(let i=0;i<n;i++)for(let j=0;j<m-1;j++){const x=b+i*m+j,y=x+m;I.push(x,y,x+1,x+1,y,y+1)}});
 const g=new T_.BufferGeometry();g.setAttribute('position',new T_.Float32BufferAttribute(P,3));g.setAttribute('normal',new T_.Float32BufferAttribute(N,3));g.setAttribute('color',new T_.Float32BufferAttribute(C,3));g.setIndex(I);return g}
const acak=(i,s=1)=>(Math.sin(i*12.9898+4.1)*43758.5453%1)*s;
const bulat=(n,a0,a1,f)=>Array.from({length:n},(_,i)=>f(a0+(a1-a0)*(n>1?i/(n-1):.5),i));
/* atap: helai puncak ke belakang/samping sampai e */
const mahkota=(w=.028,l=.011,e=60)=>bulat(17,-165,180,(a,i)=>[a+acak(i,8),2,a+acak(i+5,10),e+acak(i,7),w,{l}]);
const atap=(n,e,w,o)=>[...mahkota(),...bulat(n,62,298,(a,i)=>[a*.6+72,6+acak(i,6),a+acak(i,9),e+acak(i+3,9),w,{l:.007,...o}]),...bulat(Math.ceil(n*.7),75,285,(a,i)=>[a,12,a+acak(i+9,12),e*.62+acak(i,8),w,{l:.010,...o}])];
const samping=(e,w,o={})=>[-1,1].flatMap(s=>[[s*30,26,s*66,e,w,{l:.010,...o}],[s*48,30,s*82,e+4,w*1.05,{l:.010,...o}],[s*70,28,s*100,e+3,w,{l:.012,...o}]]);
const GAYA={
 sedang:['Sedang (Farhan)',0,()=>[...atap(13,112,.030,{f:.008}),...samping(100,.021,{f:.004}),[14,16,-46,88,.025,{l:.024}],[12,18,-30,85,.024,{l:.026}],[13,20,-14,80,.021,{l:.026}],[15,22,1,84,.016,{l:.024}],[17,18,24,80,.021,{l:.022}],[18,16,40,86,.024,{l:.020}],[20,16,54,92,.022,{l:.016}],[8,14,-60,94,.022,{l:.018}],[14,20,-5,71,.017,{l:.032}]]],
 poni:['Poni tebal (Riku)',0,()=>[...atap(14,114,.031,{f:.010,l:.016}),...samping(101,.023,{f:.006}),...bulat(9,-52,52,(a,i)=>[a*.35+acak(i,6),14,a+acak(i,8),88+acak(i+2,5),.021,{l:.022}]),...bulat(6,-40,40,(a,i)=>[a*.3,12,a-8+acak(i,9),78+acak(i,6),.019,{l:.030}])]],
 sporty:['Pendek sporty (Hayato)',0,()=>[...atap(13,100,.027,{f:.003,l:.012}),...samping(88,.019),...bulat(10,-54,54,(a,i)=>[a*.35+12,16,a+acak(i,9),70+acak(i,8),.019,{l:.028,f:.014,r:2,t:.012}]),...bulat(7,-40,44,(a,i)=>[a*.4+14,10,a+acak(i+4,12),56+acak(i,8),.019,{l:.036,f:.010,r:2,t:.012}])]],
 shaggy:['Shaggy (Shota)',0,()=>[...atap(14,118,.029,{f:.022,l:.014}),...samping(108,.023,{f:.018}),...bulat(8,-56,56,(a,i)=>[a*.5,26,a+acak(i,12),87+acak(i+1,6),.020,{l:.016,f:.008}]),...bulat(7,100,260,(a,i)=>[a,70,a+acak(i,10),136,.022,{l:.012,f:.030}])]],
 lurus:['Panjang lurus (Aika)',1,()=>[...atap(12,86,.032,{l:.010}),...bulat(13,78,282,(a,i)=>[a,20,a*.86+25.2,104,.032,{l:.010,d:.30+acak(i,.04),k:-.012,r:5}]),...[-1,1].flatMap(s=>[[s*20,18,s*68,98,.021,{l:.014,d:.20,k:-.004,r:4}],[s*28,18,s*84,100,.024,{l:.012,d:.29,r:5}]]),...bulat(9,-46,46,(a,i)=>[a*.4,14,a+acak(i,5),86+acak(i+2,3),.019,{l:.018}])]],
 kuncir:['Kuncir kuda',1,()=>[...mahkota(.028,.008,66),...bulat(16,72,288,(a,i)=>[a,Math.abs(a-180)<40?112:98,180+(a-180)*.12,56,.028,{l:.006}]),...bulat(8,166,194,(a,i)=>[180,52,a,92,.026,{l:.050,d:.26+acak(i,.05),k:-.015,r:4,t:.016}]),...[-1,1].map(s=>[s*20,18,s*66,102,.017,{l:.012,d:.06,r:3}]),...bulat(8,-44,44,(a,i)=>[a*.4,14,a+acak(i,5),85+acak(i+2,3),.019,{l:.016}])]],
 bob:['Bob',1,()=>[...atap(12,90,.032,{l:.012}),...bulat(13,72,288,(a,i)=>[a,20,a*.9+18,104,.032,{l:.014,d:.075,k:-.022,r:6}]),...[-1,1].map(s=>[s*22,18,s*68,100,.024,{l:.014,d:.07,k:-.014,r:6}]),...bulat(9,-46,46,(a,i)=>[a*.4,14,a+acak(i,4),85+acak(i+2,3),.019,{l:.018}])]]};
const cR={},cB={};
function rambut(o,S,lod,lm,D){const g=GAYA[o.rambut];if(!g||o.hijab)return null;const k=o.rambut+S+lod+(o.topi=='kcap'?1:0);if(cR[k])return cR[k];let H=g[2]();if(o.topi=='kcap')H=H.map(([a,e,b,f,w,q])=>[b*.75+a*.25,Math.max(e,62),b,f,w,{...q,l:.004,b:.002}]).filter(h=>h[3]>76);const G=anyam(H,lod),y=lm.top-.115-(S=='f'?.004:0);G.translate(0,y,lm.hc[2]);return cR[k]=G}
const bahanRambut=c=>cB[c]||(cB[c]=new T_.MeshStandardMaterial({color:new T_.Color(c).lerp(new T_.Color('#5a4a44'),.10).multiplyScalar(1.25),vertexColors:true,roughness:.42,side:T_.DoubleSide,envMapIntensity:.55}));

/* ---------- baju KAYUKI ---------- */
const B_=(jp,id,h,a,c,g)=>[jp,id,h,a,c,g];
Object.assign(OUTFIT,{
 kvarsity:B_('かゆきスタジャン','varsity KAYUKI navy',7000,NAVY,'#2a3144',{sleeve:PUTIH,panjang:1,manset:NAVY,strip:PUTIH,keliling:1.012,dalam:'#ffffff',kancing:EMAS,punggung:'KAYUKI',emblem:1,saku:PUTIH,leher:NAVY}),
 khoodie:B_('かゆきパーカー こん','hoodie KAYUKI navy',4000,'#1a2645','#23262e',{hood:1,tudung:1,panjang:1,manset:'#1a2645',strip:'#24345e',keliling:1.0,print:'KAYUKI',punggung:'logo'}),
 khoodiep:B_('かゆきパーカー しろ','hoodie KAYUKI putih',4000,PUTIH,'#8a7350',{hood:1,tudung:1,panjang:1,manset:'#e9e8e3',strip:'#dcdbd5',keliling:1.0,print:'KAYUKI',punggung:'logo',cargo:1}),
 kpolo:B_('かゆきポロシャツ','polo KAYUKI',3000,'#fafaf8','#2a3144',{pendek:1,kerah:BIRU,polo:1,emblem:1,sabuk:1,punggung:'logo'}),
 kseragam:B_('かゆきせいふく','varsity & rok lipit',8500,NAVY,'#f0c8a6',{sleeve:PUTIH,panjang:1,manset:NAVY,strip:PUTIH,keliling:1.03,dalam:'#ffffff',kancing:EMAS,pita:'#23386f',punggung:'KAYUKI',emblem:1,leher:NAVY,skirt:NAVY,lipit:[1.05,.60,.165,.30,24,.013],kaus:.44,wKaus:'#1b2540'}),
 krajut:B_('かゆきニット','sweater KAYUKI navy',4500,'#1a2645','#22262f',{panjang:1,manset:'#1a2645',strip:'#2b3d6d',keliling:1.0,print:'KAYUKI',kerut:1,skirt:'#20242e',lipit:[1.04,.12,.165,.25,18,.008]}),
 kmodis:B_('かゆきコーデ','varsity & rok panjang',8000,NAVY,'#efe6d6',{sleeve:PUTIH,panjang:1,manset:NAVY,strip:PUTIH,keliling:1.03,dalam:'#efe9df',kancing:EMAS,punggung:'KAYUKI',emblem:1,leher:NAVY,skirt:'#eadfcb',lipit:[1.05,.12,.165,.31,30,.012]}),
 kblazer:B_('かゆきブレザー','blazer formal KAYUKI',12000,'#1b2a52','#2a3144',{open:'#ffffff',tie:BIRU,panjang:1,emblem:1,kancing2:EMAS}),
 kvest:B_('かゆきベスト','vest & kemeja',5500,'#1a2645','#2a3144',{sleeve:'#fafaf8',panjang:1,keliling:1.0,wKel:'#1a2645',strip:PUTIH,vneck:'#ffffff',tie2:BIRU,emblem:1}),
 kcardi:B_('かゆきカーディガン','cardigan krem',5000,'#d9c9ae','#2a3144',{panjang:1,manset:'#cbb999',strip:'#d9c9ae',keliling:1.0,dalam:'#ffffff',kancing:'#7a5a34',emblem:1}),
 kbomber:B_('かゆきブルゾン','bomber KAYUKI hitam',7500,'#1b1d22','#33384a',{panjang:1,manset:'#1b1d22',strip:EMAS,keliling:1.012,dalam:'#f6f6f3',kancing:EMAS,punggung:'KAYUKI',emblem:1,leher:'#1b1d22'}),
 kwind:B_('かゆきウインドブレーカー','windbreaker biru putih',6000,'#f4f6fa','#23262e',{sleeve:BIRU,panjang:1,manset:NAVY,strip:NAVY,keliling:1.0,blok:BIRU,tudung:1,punggung:'KAYUKI',emblem:1}),
 kkaos:B_('かゆきTシャツ','kaos KAYUKI putih',2000,'#fafaf8','#3d5a86',{pendek:1,print:'KAYUKI',punggung:'logo'}),
 ksquad:B_('カユキスクワッド','jaket KAYUKI SQUAD',7500,'#1746c0','#23262e',{sleeve:PUTIH,panjang:1,manset:'#1746c0',strip:PUTIH,keliling:1.012,dalam:'#ffffff',kancing:PUTIH,punggung:'squad',emblem:1,leher:'#1746c0',badge:1}),
 kbatik:B_('バティック ちゃいろ','batik cokelat',4500,'#b98a52','#2a2c33',{pendek:1,batik:['#c79a62','#7a2f22','#2f5a48','#f0dcb0'],kerah:'#a87a46'}),
 kbatikn:B_('バティック こん','batik navy',4500,'#1d2f5e','#e9e6df',{panjang:1,batik:['#1d2f5e','#e9edf4','#7f9fd0','#c98a92'],manset:'#1d2f5e',strip:'#e9edf4'}),
 kbatikh:B_('バティック くろ','batik hitam',4500,'#241d1d','#22262f',{pendek:1,batik:['#241d1d','#a8372e','#d9c49a','#6d7f52'],kerah:'#241d1d'})});
/* bordir punggung & badge lengan: dari foto jaket KAYUKI SQUAD asli */
const JK=new Image();JK.src='lib/senja/jaket.webp';
HATS.kcap=['かゆきキャップ','topi KAYUKI putih (terbalik)',2000];
LOOK.outfit=Object.keys(OUTFIT);LOOK.hat=Object.keys(HATS);
const SEPATU={kvarsity:'#f0f0ee',khoodie:'#e9e9e7',khoodiep:'#f0f0ee',kpolo:'#f0f0ee',kseragam:'#2a1c18',krajut:'#2b2d33',kmodis:'#f0f0ee',kblazer:'#17181c',kvest:'#2a1c18',kcardi:'#6b4a30',kbomber:'#f0f0ee',kwind:'#f0f0ee',kkaos:'#f0f0ee',ksquad:'#f0f0ee',kbatik:'#17181c',kbatikn:'#e9e6df',kbatikh:'#17181c'};
const DASAR={sedang:0,poni:0,sporty:0,shaggy:0,lurus:1,kuncir:2,bob:0};LOOK.style.push(...Object.keys(GAYA));
LOOK.hair.push('#1c1a1e','#6b4022','#5c86c4','#c98a92','#22365f','#c8b08c','#2b2d33','#c9cfe6');LOOK.shirt.push(NAVY,MUDA);LOOK.skin.push('#f6cfae','#f3c6a2');
LOOK.muka=['','farhan','riku','hayato','shota','aika','sora','hanami'];
const AKS={'':'tanpa',ransel:'ransel',headphone:'headphone',hitam:'kacamata hitam di kepala',selempang:'tas selempang',jam:'jam tangan','ransel jam':'ransel & jam','headphone jam':'headphone & jam','hitam selempang':'kacamata hitam & tas'};LOOK.aks=Object.keys(AKS);
const ix=(k,v)=>LOOK[k].indexOf(v);
/* logo asli Kayuki (LOGO.ky), hanya dipakai apa adanya */
const logoSiap=()=>LOGO.ky.complete&&LOGO.ky.width?1:0;
function hias(q,X,Y,kotak,tulis,s,k){const L=(x,y,w)=>{const i=LOGO.ky;if(!i.width)return;const h=w*i.height/i.width;q.drawImage(i,x-w/2,y-h/2,w,h)},gl=new T_.Color(k.shirt),tinta=gl.r+gl.g+gl.b>2?'#1b3f8f':'#ffffff',garis=(p,w,c)=>{q.strokeStyle=c;q.lineWidth=w;q.lineJoin='round';q.beginPath();p.forEach(([x,y],i)=>i?q.lineTo(X(x),Y(y)):q.moveTo(X(x),Y(y)));q.stroke()};
 if(s.batik){const[b0,...cs]=s.batik;let sd=17;const r=()=>(sd=(sd*16807)%2147483647)/2147483647;[0,512].forEach(o=>{q.save();q.translate(o,0);q.beginPath();q.rect(0,0,512,Y(.93));q.clip();q.fillStyle=b0;q.fillRect(0,0,512,Y(.93));for(let i=0;i<150;i++){const x=(i%10)*54+(((i/10)|0)%2)*27+r()*14-7,y=((i/10)|0)*42+r()*12,c=cs[i%3],a=r()*6.3;q.save();q.translate(x,y);q.rotate(a);q.strokeStyle=c;q.fillStyle=c;q.lineWidth=3.5;q.beginPath();q.moveTo(-18,0);q.bezierCurveTo(-8,-18,14,-14,14,0);q.bezierCurveTo(14,9,2,9,2,1);q.stroke();q.beginPath();q.ellipse(-16,5,9,4,.6,0,7);q.fill();q.beginPath();q.ellipse(-6,-13,8,3.5,-.5,0,7);q.fill();q.fillStyle=cs[(i+1)%3];[0,1,2].forEach(k=>{q.beginPath();q.arc(18+k*6,8-k*5,2.2,0,7);q.fill()});q.restore()}q.restore()});garis([[0,1.5],[0,.95]],4,'rgba(0,0,0,.35)');[1.4,1.3,1.2,1.1,1.0].forEach(y=>{q.fillStyle='#e9e2d0';q.beginPath();q.arc(X(0),Y(y),5,0,7);q.fill()})}
 if(s.blok){q.fillStyle=s.blok;q.beginPath();q.moveTo(X(-.3),Y(1.5));q.lineTo(X(.3),Y(1.5));q.lineTo(X(.3),Y(1.32));q.lineTo(X(0),Y(1.25));q.lineTo(X(-.3),Y(1.32));q.fill();q.save();q.translate(512,0);kotak(-.3,.3,1.3,1.5,s.blok,0);q.restore();garis([[0,1.5],[0,.98]],7,'#22304f')}
 if(s.dalam){q.fillStyle=s.dalam;q.beginPath();q.moveTo(X(-.062),Y(1.5));q.lineTo(X(.062),Y(1.5));q.lineTo(X(.052),Y(1.3));q.lineTo(X(.040),Y(.96));q.lineTo(X(-.040),Y(.96));q.lineTo(X(-.052),Y(1.3));q.fill();q.strokeStyle='rgba(0,0,0,.16)';q.lineWidth=5;q.beginPath();q.arc(X(0),Y(1.5),62,.2,Math.PI-.2);q.stroke();
  [-1,1].forEach(a=>{garis([[a*.064,1.5],[a*.054,1.3],[a*.042,.96]],13,'rgba(0,0,0,.30)');garis([[a*.071,1.5],[a*.061,1.3],[a*.049,.96]],7,s.leher?'#ffffffcc':'rgba(0,0,0,.18)')});[1.36,1.28,1.2,1.12,1.04].forEach(y=>{q.fillStyle='rgba(0,0,0,.35)';q.beginPath();q.arc(X(.070-(1.5-y)*.045)+1,Y(y)+2,8,0,7);q.fill();q.fillStyle=s.kancing;q.beginPath();q.arc(X(.070-(1.5-y)*.045),Y(y),7,0,7);q.fill()})}
 if(s.pita){const c=s.pita;q.fillStyle=c;[-1,1].forEach(a=>{q.beginPath();q.moveTo(X(0),Y(1.415));q.lineTo(X(a*.048),Y(1.445));q.lineTo(X(a*.048),Y(1.385));q.fill();q.beginPath();q.moveTo(X(0),Y(1.41));q.lineTo(X(a*.030),Y(1.325));q.lineTo(X(a*.010),Y(1.33));q.fill()});kotak(-.010,.010,1.402,1.428,'#35508f',5)}
 if(s.saku)[-1,1].forEach(a=>garis([[a*.085,1.13],[a*.105,1.055]],12,s.saku));
 if(s.polo){garis([[0,1.5],[0,1.33]],34,'#ffffff');garis([[.017,1.49],[.017,1.33]],3,'rgba(0,0,0,.25)');garis([[-.017,1.49],[-.017,1.33],[.017,1.33]],3,'rgba(0,0,0,.18)');[1.44,1.38].forEach(y=>{q.fillStyle='#9fb4d8';q.beginPath();q.arc(X(0),Y(y),5,0,7);q.fill()})}
 if(s.sabuk){[0,512].forEach(t=>{q.save();q.translate(t,0);kotak(-.3,.3,.99,1.022,'#15171c',0);if(!t)kotak(-.022,.022,.987,1.025,'#b9bec8',4);q.restore()})}
 if(s.vneck){q.fillStyle=s.vneck;q.beginPath();q.moveTo(X(-.075),Y(1.5));q.lineTo(X(.075),Y(1.5));q.lineTo(X(0),Y(1.27));q.fill();if(s.tie2){q.fillStyle=s.tie2;q.beginPath();q.moveTo(X(-.016),Y(1.47));q.lineTo(X(.016),Y(1.47));q.lineTo(X(.014),Y(1.31));q.lineTo(X(0),Y(1.275));q.lineTo(X(-.014),Y(1.31));q.fill()}[-1,1].forEach(a=>garis([[a*.08,1.5],[0,1.262]],11,'#f6f6f3'))}
 if(s.kancing2)[1.08,1.0].forEach(y=>{q.fillStyle=s.kancing2;q.beginPath();q.arc(X(.02),Y(y),8,0,7);q.fill()});
 if(s.kerut)for(let i=0;i<60;i++)garis([[-.3+i*.01,1.5],[-.3+i*.01,.96]],2,i%2?'rgba(255,255,255,.035)':'rgba(0,0,0,.06)');
 if(s.cargo)[-.1,.1].forEach(x=>{kotak(x-.045,x+.045,.60,.74,'rgba(0,0,0,.16)',6);kotak(x-.047,x+.047,.70,.75,'rgba(0,0,0,.18)',4)});
 if(s.emblem)L(X(s.dalam?.105:.082),Y(1.345),58);
 if(s.punggung){q.save();q.translate(512,0);if(s.punggung=='squad'){if(JK.width)q.drawImage(JK,0,0,355,256,X(0)-120,Y(1.395),240,190)}else if(s.punggung=='logo')L(X(0),Y(1.27),190);else{tulis('KAYUKI',X(0),Y(1.33),74,s.blok?'#ffffff':tinta,235);L(X(0),Y(1.215),125)}q.restore()}
 const a=k.aks||'';if(a.includes('ransel')){[-1,1].forEach(z=>{garis([[z*.115,1.5],[z*.118,1.32],[z*.135,1.13]],32,'#15181f');garis([[z*.115,1.5],[z*.118,1.32],[z*.135,1.13]],3,'#ffffff30');kotak(z*.119-.018,z*.119+.018,1.285,1.305,'#5b6475',3)})}
 if(a.includes('selempang')){garis([[-.13,1.5],[.16,1.02]],15,'#15181f');q.save();q.translate(512,0);garis([[.13,1.5],[-.16,1.02]],15,'#15181f');q.restore()}}

/* ---------- potongan 3D: tudung, kerah, rok lipit, aksesoris ---------- */
const cincin=(f,n=30,m=10,a0=0,a1=6.2832)=>{const P=[],I=[];for(let i=0;i<=n;i++){const a=a0+(a1-a0)*i/n,[R,ry,rz,y,dz,tl=0]=f(a);for(let j=0;j<=m;j++){const b=j/m*6.2832,r=Math.cos(b)*rz,h=Math.sin(b)*ry,rr=R+r*Math.cos(tl)-h*Math.sin(tl);P.push(Math.sin(a)*rr,y+h*Math.cos(tl)+r*Math.sin(tl),Math.cos(a)*rr*.86+dz)}}const w=m+1;for(let i=0;i<n;i++)for(let j=0;j<m;j++){const p=i*w+j,q=p+w;I.push(p,p+1,q,q,p+1,q+1)}const g=new T_.BufferGeometry();g.setAttribute('position',new T_.Float32BufferAttribute(P,3));g.setIndex(I);g.computeVertexNormals();return g};
/* garis leher baju dibaca dari mesh, supaya kerah menempel pas */
const cL={},leher=S=>{if(cL[S])return cL[S];const g=KB_ORANG.GEO[S+'_hair_hi'],p=g.attributes.position,q=g.attributes.aP,n=48,r=Array(n).fill(9),y=Array(n).fill(1.48),z0=-.03;for(let i=0;i<p.count;i++){if(Math.round(q.getX(i))!=1)continue;const x=p.getX(i),Y=p.getY(i),z=p.getZ(i)-z0;if(Y<1.38||Math.abs(x)>.13)continue;const d=Math.hypot(x,z),k=((Math.round(Math.atan2(x,z)/6.2832*n)%n)+n)%n;if(d<r[k]){r[k]=d;y[k]=Y}}for(let k=0;k<n;k++)if(r[k]>8){r[k]=r[(k+n-1)%n];y[k]=y[(k+n-1)%n]}const hal=a=>{for(let t=0;t<4;t++)a=a.map((v,i)=>(a[(i+n-1)%n]+v*2+a[(i+1)%n])/4);return a};const R=hal(r),Y=hal(y);return cL[S]=a=>{let t=((a/6.2832*n)%n+n)%n,i=t|0,f=t-i,j=(i+1)%n;return[(R[i]*(1-f)+R[j]*f),Y[i]*(1-f)+Y[j]*f,z0]}};
/* kerah: pita melingkar [naik, keluar] dari garis leher; potongan = daftar titik [keluar, naik] */
const kerah=(S,pot,a0,a1,n=40)=>{const L=leher(S),P=[],I=[],m=pot.length;for(let i=0;i<=n;i++){const a=a0+(a1-a0)*i/n,[R,y,z0]=L(a),b=Math.sin(Math.PI*i/n),e=.55+.45*Math.min(1,b*4);pot.forEach(([o,u])=>P.push(Math.sin(a)*(R+o*e),y+u*e,z0+Math.cos(a)*(R+o*e)))}for(let i=0;i<n;i++)for(let j=0;j<m-1;j++){const p=i*m+j,q=p+m;I.push(p,p+1,q,q,p+1,q+1)}const g=new T_.BufferGeometry();g.setAttribute('position',new T_.Float32BufferAttribute(P,3));g.setIndex(I);g.computeVertexNormals();return g};
const cG={},gm=(k,f)=>cG[k]||(cG[k]=f()),cM={},mt=(c,r=.8,x={})=>{const k=c+r+JSON.stringify(x);return cM[k]||(cM[k]=new T_.MeshStandardMaterial({color:c,roughness:r,side:T_.DoubleSide,envMapIntensity:.4,...x}))};
const kapsul=(w,h,d,e=4)=>{const g=new T_.SphereGeometry(1,22,16),p=g.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),l=Math.pow(Math.pow(Math.abs(x),e)+Math.pow(Math.abs(y),e)+Math.pow(Math.abs(z),e),1/e);p.setXYZ(i,x/l*w/2,y/l*h/2,z/l*d/2)}g.computeVertexNormals();return g};
let mLogo;const matLogo=()=>{if(!mLogo){const x=new T_.Texture(LOGO.ky);x.needsUpdate=true;if(!LOGO.ky.complete)LOGO.ky.addEventListener('load',()=>x.needsUpdate=true);mLogo=new T_.MeshBasicMaterial({map:x,transparent:true,alphaTest:.3})}return mLogo};
function tambah({h,B,D,tempel,M3,lm,o,s,k,S,lod,bd}){const top=lm.top,hz=lm.hc[2],a=o.aks||'',hi=lod=='hi',T=(b,g,m,x=0,y=0,z=0,r)=>{const q=tempel(b,M3(g,m,x,y,z));if(r)q.rotation.set(...r);return q};
 if(s.badge){const bd_=(k,u0,u1,v1,w,h)=>gm('jk'+k,()=>{const g=new T_.PlaneGeometry(w,h),u=g.attributes.uv;for(let i=0;i<4;i++)u.setXY(i,u.getX(i)?u1/1024:u0/1024,u.getY(i)?1:1-v1/256);g.rotateX(-P2);return g}),mb=gm('jkM',()=>{const x=new T_.Texture(JK);x.needsUpdate=true;if(!JK.complete)JK.addEventListener('load',()=>x.needsUpdate=true);return new T_.MeshStandardMaterial({map:x,transparent:true,alphaTest:.4,roughness:.8})});[['Left',1,'a',540,700],['Right',-1,'b',370,530]].forEach(([n,x,k,a,b])=>{T(n+'Arm',bd_(k,a,b,160,.078,.078),mb,x*.292,1.4985,-.035,[0,x*-P2,0]);T(n+'Arm',bd_('t',710,870,70,.08,.034),mb,x*.36,1.4945,-.035,[0,x*-P2,0])})}
 if(s.tudung&&!o.hijab)T('Spine2',gm('td',()=>cincin(a=>{const b=(1-Math.cos(a))/2;return[.079+.030*b,.016+.034*b,.015+.026*b,1.462+.040*b,-.040-.020*b,-.5*b]})),mt(s.blok||o.shirt,.9));
 if(s.leher&&!o.hijab)T('Spine2',gm('lh'+S,()=>kerah(S,[[.012,-.010],[.013,.004],[.008,.016],[.002,.018],[-.003,.006]],.50,5.78)),mt(s.leher,.85));
 if((s.kerah||s.polo)&&!o.hijab)T('Spine2',gm('kr'+S,()=>kerah(S,[[-.004,.0],[-.002,.016],[.004,.021],[.012,.014],[.022,-.008],[.027,-.022]],.22,6.06)),mt(s.kerah||'#fff',.8));
 if((s.open||s.vneck)&&!o.hijab)T('Spine2',gm('kj'+S,()=>kerah(S,[[-.004,.0],[-.002,.016],[.004,.020],[.010,.010],[.016,-.010]],.20,6.08)),mt('#ffffff',.8));
 if(s.lipit&&s.skirt){const[y0,y1,r0,r1,n,d]=s.lipit,key='rk'+s.lipit+lod,g=gm(key,()=>{const nu=n*(hi?6:3),nv=hi?9:5,P=[],I=[],J=[],W=[],id=x=>D.bones.indexOf(x),pj=y0-y1;for(let v=0;v<=nv;v++)for(let i=0;i<=nu;i++){const t=v/nv,u=i/nu,ph=(u*n)%1,z=(ph<.72?ph/.72:1-(ph-.72)/.28)-.5,A=u*6.2832,r=r0+(r1-r0)*Math.pow(t,.85)+z*d*(.35+t),x=Math.sin(A)*r,zz=Math.cos(A)*r*.86+.004;P.push(x,y0-pj*t,zz);const f=Math.min(1,Math.max(0,(pj*t-.05)*1.75)),l=.5+.5*Math.max(-1,Math.min(1,x/(r*.6)));J.push(id('Hips'),id('LeftUpLeg'),id('RightUpLeg'),0);W.push(1-f,f*l,f*(1-l),0)}for(let v=0;v<nv;v++)for(let i=0;i<nu;i++){const a=v*(nu+1)+i,b=a+nu+1;I.push(a,b,a+1,b,b+1,a+1)}const q=new T_.BufferGeometry();q.setAttribute('position',new T_.Float32BufferAttribute(P,3));q.setAttribute('skinIndex',new T_.Uint16BufferAttribute(J,4));q.setAttribute('skinWeight',new T_.Float32BufferAttribute(W,4));q.setIndex(I);q.computeVertexNormals();q.boundingSphere=new T_.Sphere(V3(0,.9,0),1.5);return q});bd(g,mt(s.skirt,.88,{skinning:true}))}
 if(o.topi=='kcap'&&!o.hijab){const c=mt('#f7f7f5',.85),y=top-.080,d=T('Head',gm('kc',()=>new T_.SphereGeometry(.150,30,16,0,6.3,0,P2*.94)),c,0,y,hz-.012,[-.16,0,0]);d.scale.set(.80,.80,.98);const v=T('Head',gm('kv',()=>{const g=new T_.CylinderGeometry(.115,.125,.009,28,1,false,-1.15,2.3);g.scale(1,1,1.2);return g}),mt(BIRU,.8),0,y+.006,hz-.082,[-.30,Math.PI,0]);v.rotation.order='YXZ';T('Head',gm('kb',()=>new T_.SphereGeometry(.010,10,8)),mt(BIRU),0,y+.119,hz-.030);0&&T('Head',gm('kt',()=>kapsul(.075,.014,.006,4)),mt(BIRU,.7),0,y+.012,hz+.134,[-.12,0,0])}
 if(a.includes('headphone')){const g=mt('#1b1d23',.45),z=o.hijab?.012:0;T('Spine2',gm('hp',()=>cincin(a=>{const b=(1-Math.cos(a))/2;return[.098,.007,.010,1.492+.030*b,-.020]},28,8,.95,5.33)),g);[-1,1].forEach(x=>{T('Spine2',gm('hc',()=>kapsul(.052,.062,.030,3)),g,x*.074,1.468,.050+z,[.5,x*.75,0]);T('Spine2',gm('hr',()=>new T_.TorusGeometry(.018,.003,8,20)),mt('#8d95a6',.3,{metalness:.7}),x*.083,1.473,.064+z,[.5,x*.75,0])})}
 if(a.includes('hitam')){const f=mt('#22181a',.25),L=mt('#3a2528',.08,{metalness:.3,envMapIntensity:1.3}),y=top-(o.hijab?.018:.006),z=hz+(o.hijab?.098:.108);[-1,1].forEach(x=>{T('Head',gm('sl',()=>kapsul(.054,.044,.007,3)),L,x*.034,y,z,[-.72,x*.18,0]);T('Head',gm('sf',()=>{const g=new T_.TorusGeometry(.026,.0032,8,24);g.scale(1.04,.86,1);return g}),f,x*.034,y,z+.002,[-.72,x*.18,0]);T('Head',gm('sg',()=>new T_.BoxGeometry(.004,.006,.11)),f,x*.064,y-.010,z-.060,[.12,x*-.12,0])});T('Head',gm('sj',()=>new T_.BoxGeometry(.018,.004,.005)),f,0,y+.004,z+.004,[-.72,0,0])}
 if(a.includes('ransel')){const c=mt('#1b2132',.85);T('Spine1',gm('rs',()=>kapsul(.29,.38,.135,4.5)),c,0,1.235,-.165);T('Spine1',gm('rk',()=>kapsul(.225,.16,.06,4)),mt('#232b40',.85),0,1.145,-.232);T('Spine1',gm('rh',()=>new T_.TorusGeometry(.026,.006,8,18)),c,0,1.425,-.150);if(hi){const l=T('Spine1',gm('rl',()=>new T_.PlaneGeometry(.125,.077)),matLogo(),0,1.315,-.2335,[0,Math.PI,0]);l.castShadow=false}}
 if(a.includes('selempang')){T('Hips',gm('ts',()=>kapsul(.17,.125,.055,5)),mt('#1c1e25',.5),.185,.965,.055,[0,1.15,0]);T('Hips',gm('tk',()=>kapsul(.022,.03,.012,4)),mt(EMAS,.3,{metalness:.7}),.213,.965,.068,[0,1.15,0])}
 if(a.includes('jam')){T('LeftForeArm',gm('jt',()=>{const g=new T_.TorusGeometry(.031,.0055,8,22);g.scale(1,.86,1.8);return g}),mt('#15171c',.6),.672,1.4378,-.05,[0,P2,0]);T('LeftForeArm',gm('jm',()=>new T_.CylinderGeometry(.018,.018,.008,22)),mt('#2c3340',.15,{metalness:.5}),.672,1.465,-.05)}
 if(o.muka=='aika'&&!o.hijab)[0,1].forEach(i=>T('Head',gm('jp',()=>kapsul(.036,.006,.006,3)),mt(i?EMAS:'#f08fb0',.4),.098-i*.001,top-.083-i*.014,hz+.056,[0,.95,-.35]))}

/* ---------- ekspresi, kedip, aksi ---------- */
const EN=Object.keys(EKS),nl=x=>x.slice(1);
window.KB_EKS=(g,n,dt=2.5)=>{if(g&&EKS[n]){g.eks=n;g.eksT=dt}};
function hidup(g,H,dt){if(!H.mat)return;const u=H.mat.userData.u;H.ek=H.ek||nl(EKS.netral);if(g.eksT>0&&(g.eksT-=dt)<=0)g.eks='';let n=g.eks||g.eks0||'netral';if(!g.eks&&g==me){const lp=(SV.food??SV.lapar??99);if(lp<15)n='khawatir'}
 const b=nl(EKS[n]||EKS.netral),f=Math.min(1,dt*9),e=H.ek;for(let i=0;i<12;i++)e[i]+=(b[i]-e[i])*f;H.kd=(H.kd==null?1+Math.random()*3:H.kd)-dt;let kd=1;if(H.kd<.16)kd=Math.abs(H.kd-.08)/.08;if(H.kd<=0)H.kd=2+Math.random()*3.5;H.wk=(H.wk||0)+dt;
 const bc=n=='bicara'||g.aksi=='bicara'?(.35+.65*Math.abs(Math.sin(H.wk*9)*Math.sin(H.wk*3.7+1))):1;u.uX.value.set(e[0]*kd,e[1]*kd,e[2],e[3]);u.uB.value.x=e[4];u.uB.value.y=e[5];u.uMt.value.x=e[6];u.uMt.value.y=e[7]*bc;u.uMt.value.z=e[8];u.uY.value.set(e[9],e[10],e[11],0)}
const q1=new T_.Quaternion(),q2=new T_.Quaternion(),BW=V3(0,-1,0);
function aksi(g,H,dt,{arah,CLIP,ambil,pose}){if(g.aksiT>0&&(g.aksiT-=dt)<=0)g.aksi='';const n=(H.wj||0)>.4?'':g.aksi||'';H.ak=H.ak||{};['sapa','bicara','duduk','jempol','silang'].forEach(k=>H.ak[k]=(H.ak[k]||0)+((k==n?1:0)-(H.ak[k]||0))*Math.min(1,dt*7));const A=H.ak,t=H.t2=(H.t2||0)+dt;
 const campur=(w,l,f)=>{if(w<.02)return;const a=l.map(b=>H.B[b].quaternion.clone());f();l.forEach((b,i)=>{const q=H.B[b].quaternion.clone();H.B[b].quaternion.copy(a[i]).slerp(q,w)})};
 campur(A.bicara,['Spine','Spine1','Neck','Head'],()=>{['Spine','Spine1','Neck','Head'].forEach(b=>ambil(CLIP.agree,H.bones.indexOf(H.B[b]),t/CLIP.agree.T,H.B[b].quaternion))});
 campur(A.bicara,['RightArm','RightForeArm'],()=>{const L=V3(-1,0,0),s=Math.sin(t*2.6);const a=arah(H,'RightArm',L,V3(-.35,-.92,.12).normalize());arah(H,'RightForeArm',L,V3(-.15,.10+s*.16,.9).normalize(),a)});
 campur(A.sapa,['RightArm','RightForeArm','RightHand'],()=>{const L=V3(-1,0,0),s=Math.sin(t*8.5);const a=arah(H,'RightArm',L,V3(-.80,-.42,.36).normalize());arah(H,'RightForeArm',L,V3(-.24-s*.24,.95,.20).normalize(),a);H.B.RightHand.quaternion.setFromAxisAngle(V3(1,0,0),1.35)});
 campur(A.jempol,['RightArm','RightForeArm'],()=>{const L=V3(-1,0,0),a=arah(H,'RightArm',L,V3(-.42,-.86,.28).normalize());arah(H,'RightForeArm',L,V3(.02,.72,.69).normalize(),a)});
 campur(A.silang,['LeftArm','LeftForeArm','RightArm','RightForeArm'],()=>{[['Left',1],['Right',-1]].forEach(([s,x])=>{const L=V3(x,0,0),a=arah(H,s+'Arm',L,V3(x*.24,-.86,.46).normalize());arah(H,s+'ForeArm',L,V3(-x*.93,x>0?.26:.12,x>0?.30:.42).normalize(),a)})});
 if(A.duduk>.02){campur(A.duduk,['LeftUpLeg','RightUpLeg','LeftLeg','RightLeg','LeftFoot','RightFoot','LeftArm','RightArm','LeftForeArm','RightForeArm'],()=>[['Left',1],['Right',-1]].forEach(([s,x])=>{const a=arah(H,s+'UpLeg',BW,V3(x*.08,-.06,1).normalize());arah(H,s+'Leg',BW,V3(0,-1,.06).normalize(),a);H.B[s+'Foot'].quaternion.identity();const L=V3(x,0,0),b=arah(H,s+'Arm',L,V3(x*.2,-.9,.36).normalize());arah(H,s+'ForeArm',L,V3(-x*.25,-.3,.92).normalize(),b)}));H.h.position.y=-A.duduk*.52}
 H.h.userData.glb&&0}

/* ---------- 7 tokoh ---------- */
const TOKOH=[
 {id:'farhan',nm:'Farhan',jp:'ファルハン',sf:'Visioner, peduli, tenang',g:0,style:'sedang',hair:'#1c1a1e',outfit:'kvarsity',aks:'ransel',skin:'#f6cfae',at:[-22,-15.6,.3],aksi:'sapa',kt:['いっしょに がんばりましょう！','Ayo berjuang bersama!',[['がんばる','berusaha'],['いっしょに','bersama-sama'],['ゆめ','impian']]]},
 {id:'riku',nm:'Riku',jp:'リク',sf:'Cerdas, analitis, logis',g:0,style:'poni',hair:'#1c1a1e',outfit:'khoodie',aks:'headphone',glasses:1,skin:'#ffd9bd',at:[2,23.62,0],aksi:'duduk',kt:['この もんだいは むずかしいですね。','Soal ini sulit, ya.',[['もんだい','soal'],['むずかしい','sulit'],['こたえ','jawaban']]]},
 {id:'hayato',nm:'Hayato',jp:'ハヤト',sf:'Disiplin, sportif, tanggung jawab',g:0,style:'sporty',hair:'#1c1a1e',outfit:'kpolo',aks:'jam',skin:'#f3c6a2',at:[15.6,-6.2,-1.2],aksi:'silang',kt:['まいあさ はしっています。','Saya lari setiap pagi.',[['はしる','berlari'],['まいあさ','setiap pagi'],['うんどう','olahraga']]]},
 {id:'shota',nm:'Shota',jp:'ショウタ',sf:'Ramah, ceria, penuh energi',g:0,style:'shaggy',hair:'#6b4022',outfit:'khoodiep',hat:'kcap',aks:'ransel',skin:'#f6cfae',at:[-9,-15.6,.2],aksi:'jempol',kt:['きょうも いい てんきですね！','Hari ini cuacanya bagus juga, ya!',[['てんき','cuaca'],['げんき','bersemangat'],['たのしい','menyenangkan']]]},
 {id:'aika',nm:'Aika',jp:'アイカ',sf:'Optimis, ceria, pekerja keras',g:1,style:'lurus',hair:'#1c1a1e',outfit:'kseragam',aks:'',skin:'#ffd9bd',at:[-3.6,-15.6,-.2],aksi:'sapa',kt:['アルバイトは たのしいですよ。','Arubaito itu menyenangkan, lho.',[['アルバイト','kerja paruh waktu'],['てんちょう','manajer toko'],['きゅうりょう','gaji']]]},
 {id:'sora',nm:'Sora',jp:'ソラ',sf:'Tenang, religius, empati tinggi',g:1,style:'hijab',hair:'#5c86c4',outfit:'krajut',aks:'',skin:'#ffd9bd',at:[-6.4,13.4,2.9],aksi:'bicara',kt:['ゆっくりで だいじょうぶですよ。','Pelan-pelan saja, tidak apa-apa.',[['ゆっくり','pelan-pelan'],['だいじょうぶ','tidak apa-apa'],['おいのり','doa']]]},
 {id:'hanami',nm:'Hanami',jp:'ハナミ',sf:'Kreatif, modis, komunikatif',g:1,style:'hijab',hair:'#c98a92',outfit:'kmodis',aks:'hitam selempang',skin:'#ffd9bd',at:[-24.4,-15.6,-.2],aksi:'sapa',kt:['その ふく、とても にあいますね！','Baju itu cocok sekali untukmu!',[['ふく','baju'],['にあう','cocok (dipakai)'],['おしゃれ','modis']]]}];
const lihat=t=>({gender:t.g,style:ix('style',t.style),hair:ix('hair',t.hair),outfit:ix('outfit',t.outfit),hat:ix('hat',t.hat||'none'),skin:ix('skin',t.skin),glasses:t.glasses?1:0,shirt:0,muka:ix('muka',t.id),aks:ix('aks',t.aks)});
DEF.muka=0;DEF.aks=0;
const _mc=makeChar;makeChar=function(l){l={...DEF,...l};const st=LOOK.style[l.style],b=DASAR[st];const t=_mc(b==null?l:{...l,style:b});Object.assign(t.kit,{rambut:st,muka:LOOK.muka[l.muka]||'',aks:LOOK.aks[l.aks]||'',sepatu:SEPATU[LOOK.outfit[l.outfit]]});if(b!=null){t.kit.long=t.kit.bun=false}if(st=='hijab')t.kit.rambut='hijab';return t};
/* warga biasa ikut memakai model rambut baru */
const _ps=person;person=function(shirt,hair,opt={}){const t=_ps(shirt,hair,opt);if(t.kit&&!opt.hijab&&!t.kit.rambut){const n=Math.abs([...String(shirt+hair)].reduce((a,c)=>a*33+c.charCodeAt(0)|0,5));t.kit.rambut=opt.long?'lurus':opt.bun?'kuncir':['sedang','poni','sporty','shaggy'][n%4]}return t};
ORANG.forEach(g=>{const k=g.kit;if(k&&!k.rambut&&!k.hijab){const n=Math.abs([...String(k.shirt+k.hair)].reduce((a,c)=>a*33+c.charCodeAt(0)|0,5));k.rambut=k.long?'lurus':k.bun?'kuncir':k.p?'bob':['sedang','poni','sporty','shaggy'][n%4]}});

/* foto profil = potret 3D karakternya */
const cF={};let siapD=false;
function potret(l,eks,N=224,jauh=1){const key=JSON.stringify([l,eks,N,jauh]);if(cF[key])return cF[key];const g=makeChar(l),H=KB_ORANG.rakit(g,'hi');scene.remove(g);const i=ORANG.indexOf(g);if(i>=0)ORANG.splice(i,1);const s=new T_.Scene();s.background=new T_.Color(l.gender?'#ffe3ec':'#dcebff');s.add(H.h);s.add(new T_.HemisphereLight('#ffffff','#e6d2c8',.78));const d=new T_.DirectionalLight('#fff3e2',.42);d.position.set(1.5,2.6,3);s.add(d);[['LeftArm',-1.25],['RightArm',1.25]].forEach(([b,r])=>H.B[b].rotation.z=r);
 if(eks){const g2={eks0:eks};for(let i=0;i<40;i++){hidup(g2,H,.05);H.kd=2}}
 const c=new T_.PerspectiveCamera(20,1,.1,20),y=l.gender?1.945:1.965;c.position.set(.22,y+.02,1.72*jauh);c.lookAt(0,y-.035*jauh,0);const rt=new T_.WebGLRenderTarget(N*2,N*2);rt.texture.encoding=R.outputEncoding;const u8=new Uint8Array(N*N*16),pr=R.getRenderTarget(),sh=R.shadowMap.enabled,ac=R.autoClear;R.autoClear=true;R.shadowMap.autoUpdate=false;R.setRenderTarget(rt);R.clear();R.render(s,c);R.readRenderTargetPixels(rt,0,0,N*2,N*2,u8);R.setRenderTarget(pr);R.shadowMap.autoUpdate=true;R.autoClear=ac;rt.dispose();H.mat.dispose();
 const cv=document.createElement('canvas');cv.width=cv.height=N*2;const q=cv.getContext('2d'),im=q.createImageData(N*2,N*2);for(let y=0;y<N*2;y++)im.data.set(u8.subarray((N*2-1-y)*N*8,(N*2-y)*N*8),y*N*8);q.putImageData(im,0,0);const o=document.createElement('canvas');o.width=o.height=N;const p=o.getContext('2d');p.imageSmoothingQuality='high';p.drawImage(cv,0,0,N,N);return cF[key]=o.toDataURL('image/jpeg',.9)}
const _fc=face;face=function(l){l={...DEF,...l};if(siapD&&SV.set.orang!='imut')try{return potret(l)}catch(e){console.warn(e)}const b=DASAR[LOOK.style[l.style]];return _fc(b==null?l:{...l,style:b})};
function siap(){const t=()=>{if(!Object.values(KB_ORANG.MUKA).every(m=>m.image.complete)||!logoSiap())return setTimeout(t,120);siapD=true;try{paintAva()}catch(e){}};setTimeout(t,30)}

/* pilih tokoh */
function pilih(){dialog('かゆきの なかま · 7 Tokoh KAYUKI','Pilih tokohmu. Tabungan, pekerjaan, dan pelajaranmu tidak berubah. Bajunya langsung masuk lemari.',TOKOH.map(t=>[`<img class="pf" src="${face(lihat(t))}" alt="${t.nm}"><br>${t.nm}<small>${t.jp} · ${t.sf}</small>`,()=>{SV.look=lihat(t);SV.photo='';if(!SV.wear.outfits.includes(t.outfit))SV.wear.outfits.push(t.outfit);if(t.hat&&!SV.wear.hats.includes(t.hat))SV.wear.hats.push(t.hat);save();applyLook();paintAva();KB_EKS(me,'semangat',4);me.aksi='sapa';me.aksiT=3;say(t.kt[0]);profile()}]),[['Ubah avatar bebas',()=>editor()],['Kembali',()=>profile()]])}
const _pf=profile;profile=function(){_pf();const b=document.createElement('button');b.innerHTML='⭐ 7 Tokoh KAYUKI<small>Farhan, Riku, Hayato, Shota, Aika, Sora, Hanami</small>';b.onclick=()=>{audio();pilih()};$('dg').prepend(b)};
const _ed=editor;editor=function(){_ed();const l=myLook(),G=$('dg'),tb=(n,v,f)=>{const b=document.createElement('button');b.innerHTML=`${n}<small>${v}</small>`;b.onclick=()=>{f();SV.photo='';save();applyLook();paintAva();editor()};G.append(b)};const mk=LOOK.muka[l.muka||0];tb('🙂 Bentuk wajah',mk?'seperti '+mk[0].toUpperCase()+mk.slice(1):'biasa',()=>l.muka=((l.muka||0)+1)%LOOK.muka.length);tb('🎒 Aksesoris',AKS[LOOK.aks[l.aks||0]],()=>l.aks=((l.aks||0)+1)%LOOK.aks.length);tb('😄 Ekspresi foto',EKS[me.eks0||'netral'][0],()=>{const i=EN.indexOf(me.eks0||'netral');me.eks0=EN[(i+1)%12];SV.eks0=me.eks0});[...G.children].forEach(b=>{if(b.textContent.startsWith('✂️')){const s=b.querySelector('small');s.textContent=(GAYA[LOOK.style[l.style]]||[LOOK.style[l.style]])[0]}})};
if(SV.eks0)me.eks0=SV.eks0;
/* ekspresi mengikuti hasil: benar, salah */
const _gd=sfx.good,_bd=sfx.bad;sfx.good=()=>{KB_EKS(me,'senang',2.4);_gd()};sfx.bad=()=>{KB_EKS(me,'khawatir',2.4);_bd()};

/* tokoh lain ada di kota */
const K=places.kota,KG=K.g;
TOKOH.forEach(t=>{const o=makeChar(lihat(t));KG.add(o);const[x,z,r]=t.at;o.position.set(x,0,z);o.rotation.y=r;o.aksi=t.aksi;o.eks0={shota:'semangat',hayato:'serius',riku:'pikir'}[t.id]||'senang';t.o=o;hot(K,x,1.1,z,1.3,2.4,1.3,{tokoh:t.id,fn:()=>temui(t),x:x+(t.aksi=='duduk'?0:Math.sin(r)*1.5),z:z+(t.aksi=='duduk'?1.5:Math.cos(r)*1.5)})});
function temui(t){me.rotation.y=Math.atan2(t.o.position.x-me.position.x,t.o.position.z-me.position.z);if(t.aksi!='duduk'){t.o.rotation.y=me.rotation.y+Math.PI;t.o.aksi='bicara'}t.o.eks='bicara';t.o.eksT=4;KB_EKS(me,'senang',4);say(t.kt[0]);const w=t.kt[2];dialog(`${t.nm} · ${t.jp}`,`<img class="pf" src="${face(lihat(t))}" alt=""><b>${t.kt[0]}</b><br><small>${t.kt[1]}</small>`,w.map(([a,b])=>[`${a}<small>${b}</small>`,()=>say(a)]),[['Sampai jumpa · またね',()=>{t.o.aksi=t.aksi;KB_EKS(t.o,'senang',2);me.aksi='sapa';me.aksiT=1.8;say('またね')}]])}
const segar=()=>{const m=LOOK.muka[myLook().muka||0];TOKOH.forEach(t=>t.o.visible=t.id!=m)};const _al=applyLook;applyLook=function(){_al();segar()};applyLook();
const _ac=act;act=function(d){if(!d.tokoh)return _ac(d);const t=TOKOH.find(q=>q.id==d.tokoh);if(!t.o.visible)return;audio();walkTo(d.x,d.z,()=>d.fn())};

/* ---------- pemuat GLB (opsional) ----------
   Taruh model ber-rig Mixamo di lib/tokoh/<id>.glb lalu daftarkan di KB_GLB, mis. KB_GLB.farhan='lib/tokoh/farhan.glb'.
   Tubuh bawaan tetap tampil sampai model selesai dimuat; geraknya mengikuti rangka yang sama. */
window.KB_GLB=window.KB_GLB||{};const glb={};let pem;
const ambilGLB=id=>glb[id]||(glb[id]=(pem||(pem=T_.GLTFLoader?Promise.resolve():new Promise((a,b)=>{const s=document.createElement('script');s.src='lib/GLTFLoader.r128.js';s.onload=a;s.onerror=b;document.body.append(s)}))).then(()=>new Promise((a,b)=>new T_.GLTFLoader().load(KB_GLB[id],a,undefined,b))));
const tulangGLB=n=>n.replace(/^mixamorig[:_]?/,'');
function pasangGLB(g,H){const id=g.kit&&g.kit.muka;if(!id||!KB_GLB[id]||H.glb)return;H.glb=1;ambilGLB(id).then(m=>{if(g.orang!=H)return;const r=m.scene,bn={};r.updateMatrixWorld(true);r.traverse(o=>{if(o.isBone)bn[tulangGLB(o.name)]=o;if(o.isMesh){o.castShadow=o.receiveShadow=true;o.frustumCulled=false}});const sk=1.596/(bn.Head?bn.Head.getWorldPosition(V3(0,0,0)).y:1.6);const w=new T_.Group();w.add(r);w.scale.setScalar(sk);const dasar={};for(const k in bn)dasar[k]=bn[k].getWorldQuaternion(new T_.Quaternion());H.h.traverse(o=>{if(o.isMesh)o.visible=false});H.h.add(w);H.glb={bn,dasar,w,hy:bn.Hips&&bn.Hips.position.clone(),akar:r}}).catch(e=>{H.glb=2;console.warn('GLB',id,e)})}
function gerakGLB(H){const G=H.glb;if(!G||!G.bn)return;const D=KB_ORANG.D(),W=[];H.bones.forEach((b,i)=>{W[i]=D.par[i]<0?b.quaternion.clone():W[D.par[i]].clone().multiply(b.quaternion)});const dunia={};const jalan=o=>{const k=o.isBone&&tulangGLB(o.name),i=k?D.bones.indexOf(k):-1;let p=dunia[o.parent&&o.parent.uuid];if(!p){p=new T_.Quaternion()}if(i>=0&&G.dasar[k]){const w=W[i].clone().multiply(G.dasar[k]);o.quaternion.copy(p.clone().invert().multiply(w));dunia[o.uuid]=w}else dunia[o.uuid]=p.clone().multiply(o.quaternion);o.children.forEach(jalan)};jalan(G.akar)}
const _hd=hidup;
window.KB_TK={wajah,VERT,FRAG,rambut,bahanRambut,hias,logoSiap,tambah,siap,aksi,hidup:(g,H,dt)=>{_hd(g,H,dt);pasangGLB(g,H);gerakGLB(H)},EKS,GAYA,TOKOH,lihat,pilih,potret};
})();
