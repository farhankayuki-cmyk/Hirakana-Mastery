/* Hewan peliharaan Kayuki: pilih hewan, kumpulkan poin dari latihan, beli makanan dan aksesori. Gambar asli dibuat dengan SVG. */
(function(){
const HEWAN={
 neko:{n:'Kucing',jp:'ねこ',c:'#f4a261',c2:'#fff1dc'},
 inu:{n:'Shiba',jp:'いぬ',c:'#d98b45',c2:'#fff6e8'},
 kitsune:{n:'Rubah',jp:'きつね',c:'#e8622c',c2:'#ffffff'},
 ryuu:{n:'Naga',jp:'りゅう',c:'#2f8f83',c2:'#d8f3dc'}
};
const TAHAP=[{n:'Bayi',xp:0,s:.74},{n:'Remaja',xp:100,s:.88},{n:'Dewasa',xp:300,s:1}];
const MAKAN=[
 {id:'onigiri',e:'🍙',jp:'おにぎり',n:'Onigiri',h:10,kenyang:25,xp:10},
 {id:'sakana',e:'🐟',jp:'さかな',n:'Ikan',h:20,kenyang:45,xp:22},
 {id:'niku',e:'🍖',jp:'にく',n:'Daging',h:35,kenyang:80,xp:40}
];
const AKSESORI=[
 {id:'hachimaki',jp:'はちまき',n:'Hachimaki',h:60},
 {id:'mafura',jp:'マフラー',n:'Syal',h:90},
 {id:'megane',jp:'めがね',n:'Kacamata',h:120},
 {id:'oukan',jp:'おうかん',n:'Mahkota',h:250}
];
const BATAS=200; /* poin maksimal per hari dari latihan */
const P=S.pet=Object.assign({jenis:'',nama:'',poin:0,xp:0,kenyang:60,cek:ymd(),punya:[],pakai:'',harian:{d:ymd(),n:0}},S.pet||{});
function lapar(){const t=ymd();if(P.cek!==t){const hari=Math.max(1,Math.round((new Date(t)-new Date(P.cek))/864e5));P.kenyang=Math.max(0,P.kenyang-20*hari);P.cek=t;saveS()}}
const tahap=()=>P.xp>=300?2:P.xp>=100?1:0;
/* muat mesin 3D hanya saat dibutuhkan */
let siap;
function muat3D(){
 return siap||(siap=['vendor/three.min.js','pet3d.js'].reduce((p,src)=>p.then(()=>new Promise((ok,gagal)=>{const el=document.createElement('script');el.src=src;el.onload=ok;el.onerror=()=>{el.remove();gagal()};document.head.appendChild(el)})),Promise.resolve()).catch(e=>{siap=null;throw e}));
}
const pic=(j,t,pakai,sedih)=>`<img class="ppic" alt="${HEWAN[j].n}" data-p="${j}|${t}|${pakai}|${sedih?1:0}">`;
function isiGambar(root){
 const im=root.querySelectorAll('img.ppic:not([src])');if(!im.length)return;
 muat3D().then(()=>im.forEach(x=>{const [j,t,a,s]=x.dataset.p.split('|');x.src=Pet3D.gambar(j,+t,a,+s)})).catch(()=>im.forEach(x=>x.alt='🐾'));
}
const css=document.createElement('style');
css.textContent=`#petBox{display:flex;gap:10px;align-items:center;width:100%;background:linear-gradient(135deg,#fff3dc,#fff);color:#1e2a44;border:2px solid #f2b134;border-radius:16px;padding:8px 10px;margin:8px 0;text-align:left;cursor:pointer}
#petBox[hidden]{display:none}#petBox .ppic{width:76px;height:76px;flex:none}#petBox .mid{flex:1;font-size:.85rem}
#viewPet .panel{text-align:center}
.pstage{position:relative;border-radius:26px;padding:8px 4px;min-height:300px;overflow:hidden;border:2px solid #f2b134;box-shadow:0 18px 40px -18px #0b1a4a99;
background:radial-gradient(circle at 50% 46%,#ffe9b8 0,#f6b9c4 22%,#6c6fc4 52%,#1b2559 100%)}
.pstage::before{content:'';position:absolute;inset:0;pointer-events:none;background-image:radial-gradient(2px 2px at 12% 18%,#fff,transparent),radial-gradient(2px 2px at 84% 12%,#fff,transparent),radial-gradient(1.5px 1.5px at 70% 30%,#fff,transparent),radial-gradient(1.5px 1.5px at 24% 38%,#fff,transparent),radial-gradient(2px 2px at 91% 46%,#fff,transparent),radial-gradient(1.5px 1.5px at 8% 58%,#fff,transparent),radial-gradient(2px 2px at 40% 9%,#fff,transparent)}
.pstage canvas{filter:drop-shadow(0 12px 14px #0b1a4a55)}
.phint{position:absolute;z-index:2;top:8px;left:0;right:0;font-size:.72rem;color:#fff;opacity:.8;pointer-events:none}
.pbar{height:12px;background:#e8eef7;border-radius:9px;overflow:hidden;margin:3px 0 8px}.pbar i{display:block;height:100%;background:#f2b134}
.pgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(130px,1fr));gap:8px;margin:8px 0}
.pgrid button{display:flex;flex-direction:column;align-items:center;gap:2px;padding:10px;font-size:.85rem}
.pgrid button .ppic{width:112px;height:112px}
.pgrid button[data-j]{border:2px solid #f2b13488;border-radius:20px;color:#fff;background:radial-gradient(circle at 50% 38%,#8d86d8,#1f2a63 78%);box-shadow:0 12px 24px -14px #0b1a4a}.pgrid .e{font-size:1.9rem}.pgrid button.on{outline:3px solid #f2b134}
#viewPet input{font:inherit;padding:8px;border:2px solid #9cc4f2;border-radius:10px;max-width:190px;text-align:center}`;
document.head.appendChild(css);
const view=document.createElement('section');view.id='viewPet';view.hidden=true;view.innerHTML='<div class="panel"></div>';
$('viewCards').before(view);VIEWS.push('viewPet');
const box=document.createElement('button');box.id='petBox';box.type='button';$('todayBox').before(box);
box.onclick=()=>{ctx();show('viewPet');paint();view.scrollIntoView()};
function paintBox(){
 lapar();
 box.hidden=$('todayBox').hidden;
 box.innerHTML=P.jenis?`${pic(P.jenis,tahap(),P.pakai,P.kenyang<20)}<span class="mid"><b>${esc(P.nama||HEWAN[P.jenis].n)}</b> · ${TAHAP[tahap()].n}<br>🪙 ${P.poin} poin · ${P.kenyang<20?'lapar, ayo kasih makan':'perut '+P.kenyang+'%'}</span><span>›</span>`
  :`<span style="font-size:2.2rem">🥚</span><span class="mid"><b>Pilih hewan peliharaanmu</b><br>Latihan dapat poin, hewanmu tumbuh</span><span>›</span>`;
 if(!box.hidden)isiGambar(box);
}
function paint(anim){
 lapar();
 const el=view.firstChild,back='<p><button id="pBack">← Kembali belajar</button></p>';
 if(!P.jenis){
  el.innerHTML=`<h2>Pilih temanmu</h2><p class="tipx">Ketuk satu hewan untuk dipelihara.</p><div class="pgrid">${Object.entries(HEWAN).map(([id,h])=>`<button data-j="${id}">${pic(id,0,'',false)}<b>${h.n}</b><span>${h.jp}</span></button>`).join('')}</div>${back}`;
 }else{
  const t=tahap(),h=HEWAN[P.jenis],next=TAHAP[t+1];
  el.innerHTML=`<h2>${h.jp} · 🪙 ${P.poin} poin</h2><div class="pstage"><span class="phint">Geser untuk memutar</span></div>
  <p><input id="pNama" maxlength="14" placeholder="Beri nama" aria-label="Nama hewan" value="${esc(P.nama)}"></p>
  <div class="tipx">Perut ${P.kenyang}%</div><div class="pbar"><i style="width:${P.kenyang}%"></i></div>
  <div class="tipx">${TAHAP[t].n}${next?` · ${P.xp}/${next.xp} XP menuju ${next.n}`:' · sudah dewasa 🎉'}</div><div class="pbar"><i style="width:${next?Math.round((P.xp-TAHAP[t].xp)/(next.xp-TAHAP[t].xp)*100):100}%"></i></div>
  <h3>Makanan</h3><div class="pgrid">${MAKAN.map(m=>`<button data-m="${m.id}"><span class="e">${m.e}</span><b>${m.jp}</b><span>${m.n} · 🪙${m.h}</span></button>`).join('')}</div>
  <h3>Aksesori</h3><div class="pgrid">${AKSESORI.map(a=>`<button data-a="${a.id}" class="${P.pakai===a.id?'on':''}"><b>${a.jp}</b><span>${a.n}</span><span>${P.pakai===a.id?'Dipakai':P.punya.includes(a.id)?'Pakai':'🪙'+a.h}</span></button>`).join('')}</div>
  <p class="tipx">Poin: jawaban benar +2, lulus ujian +10, target harian +20. Maksimal ${BATAS} poin per hari.</p><p><button id="pGanti">Ganti hewan</button></p>${back}`;
  $('pNama').onchange=e=>{P.nama=e.target.value.trim();saveS()};
  $('pGanti').onclick=()=>{P.jenis='';paint()};
 }
 $('pBack').onclick=()=>openCards();
 const st=el.querySelector('.pstage');
 if(st){const arg=[P.jenis,tahap(),P.pakai,P.kenyang<20,anim];muat3D().then(()=>{if(st.isConnected)Pet3D.tampil(st,...arg)}).catch(()=>{st.textContent='Tampilan 3D belum bisa dimuat. Coba buka ulang saat online.'})}
 isiGambar(el);
 el.querySelectorAll('[data-j]').forEach(b=>b.onclick=()=>{P.jenis=b.dataset.j;saveS();paint(true)});
 const bayar=h=>{if(P.poin<h){toast(`Poinmu kurang ${h-P.poin}. Latihan dulu, yuk!`);return false}P.poin-=h;return true};
 el.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>{
  const m=MAKAN.find(x=>x.id===b.dataset.m);
  if(P.kenyang>=100){toast('おなかいっぱい! Sudah kenyang.');return}
  if(!bayar(m.h))return;
  const t0=tahap();P.kenyang=Math.min(100,P.kenyang+m.kenyang);P.xp+=m.xp;saveS();sfx.ok();speak(m.jp);
  if(tahap()>t0){confetti(120);sfx.done();toast(`Hewanmu tumbuh jadi ${TAHAP[tahap()].n}! 🎉`)}
  paint(true);view.scrollIntoView();
 });
 el.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>{
  const a=AKSESORI.find(x=>x.id===b.dataset.a);
  if(!P.punya.includes(a.id)){if(!bayar(a.h))return;P.punya.push(a.id);P.pakai=a.id;sfx.done()}
  else P.pakai=P.pakai===a.id?'':a.id;
  saveS();speak(a.jp);paint(true);view.scrollIntoView();
 });
}
window.petEarn=n=>{
 const t=ymd();if(P.harian.d!==t)P.harian={d:t,n:0};
 const dapat=Math.min(n,BATAS-P.harian.n);
 if(dapat>0){P.poin+=dapat;P.harian.n+=dapat;saveS()}
 return dapat;
};
window.petPaint=paintBox;
paintBox();
})();
