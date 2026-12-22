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
function svg(jenis,t,pakai,sedih){
 const h=HEWAN[jenis],c=h.c,w=h.c2,O='#2b2d42',k=t===2;
 let b='';
 if(jenis==='ryuu')b+=`<path d="M62 118Q20 ${k?50:80} 14 ${k?112:118}Q32 104 40 122Q50 112 62 134Z" fill="#1d6f66"/><path d="M138 118Q180 ${k?50:80} 186 ${k?112:118}Q168 104 160 122Q150 112 138 134Z" fill="#1d6f66"/>`;
 b+=jenis==='kitsune'?`<path d="M135 165Q198 172 180 ${k?96:118}Q170 140 138 142Z" fill="${c}"/><path d="M180 ${k?96:118}Q189 120 183 136Q174 126 172 116Z" fill="${w}"/>`
  :`<path d="M138 160Q178 162 170 ${k?112:128}" stroke="${c}" stroke-width="${jenis==='neko'?12:18}" fill="none" stroke-linecap="round"/>`;
 b+=`<ellipse cx="100" cy="148" rx="46" ry="38" fill="${c}"/><ellipse cx="100" cy="156" rx="27" ry="26" fill="${w}"/><ellipse cx="74" cy="183" rx="17" ry="10" fill="${c}"/><ellipse cx="126" cy="183" rx="17" ry="10" fill="${c}"/>`;
 if(jenis==='ryuu')b+=`<path d="M70 48L56 ${t?12:28}L90 40Z M130 48L144 ${t?12:28}L110 40Z" fill="#f2c14e"/>${k?'<path d="M90 37L100 14L110 37Z" fill="#f2c14e"/>':''}`;
 else if(jenis==='inu')b+=`<path d="M52 76L54 28L92 46Z M148 76L146 28L108 46Z" fill="${c}"/><path d="M62 62L62 42L80 50Z M138 62L138 42L120 50Z" fill="${w}"/>`;
 else b+=`<path d="M50 80L${jenis==='kitsune'?44:52} ${jenis==='kitsune'?16:28}L94 46Z M150 80L${jenis==='kitsune'?156:148} ${jenis==='kitsune'?16:28}L106 46Z" fill="${c}"/><path d="M62 62L60 40L80 50Z M138 62L140 40L120 50Z" fill="#ffb4a2"/>`;
 b+=`<ellipse cx="100" cy="88" rx="58" ry="52" fill="${c}"/>`;
 b+=jenis==='ryuu'?`<ellipse cx="100" cy="112" rx="30" ry="21" fill="${w}"/><circle cx="92" cy="105" r="2.5" fill="${O}"/><circle cx="108" cy="105" r="2.5" fill="${O}"/>`
  :`<path d="M46 98Q70 84 100 108Q130 84 154 98Q142 138 100 140Q58 138 46 98Z" fill="${w}"/><ellipse cx="100" cy="106" rx="7" ry="5" fill="${O}"/>`;
 b+=sedih?`<path d="M68 90Q78 82 88 90 M112 90Q122 82 132 90" stroke="${O}" stroke-width="4" fill="none" stroke-linecap="round"/>`
  :`<circle cx="78" cy="87" r="9" fill="${O}"/><circle cx="122" cy="87" r="9" fill="${O}"/><circle cx="81" cy="83" r="3.2" fill="#fff"/><circle cx="125" cy="83" r="3.2" fill="#fff"/>`;
 b+=`<path d="${sedih?'M89 125Q100 117 111 125':'M88 118Q94 127 100 118Q106 127 112 118'}" stroke="${O}" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="58" cy="107" r="7" fill="#ff7b89" opacity=".5"/><circle cx="142" cy="107" r="7" fill="#ff7b89" opacity=".5"/>`;
 if(pakai==='hachimaki')b+=`<path d="M46 66Q100 44 154 66L151 77Q100 57 49 77Z" fill="#fff" stroke="#c9ccd5"/><circle cx="100" cy="60" r="8" fill="#d62828"/><path d="M152 68L176 58L170 72L180 84L152 76Z" fill="#fff" stroke="#c9ccd5"/>`;
 if(pakai==='mafura')b+=`<path d="M62 128Q100 150 138 128L142 142Q100 166 58 142Z" fill="#d62828"/><path d="M118 148L134 180L150 172L136 140Z" fill="#b71f27"/>`;
 if(pakai==='megane')b+=`<g stroke="#1e3a6e" stroke-width="4" fill="#ffffff33"><circle cx="78" cy="87" r="16"/><circle cx="122" cy="87" r="16"/><path d="M94 87H106"/></g>`;
 if(pakai==='oukan')b+=`<path d="M72 48L68 16L85 31L100 8L115 31L132 16L128 48Z" fill="#ffd60a" stroke="#c99a00" stroke-width="3"/>`;
 const s=TAHAP[t].s;
 return `<svg viewBox="0 -10 200 210" role="img" aria-label="${h.n}"><g class="pbody" transform="translate(${100-100*s} ${194-194*s}) scale(${s})">${b}</g></svg>`;
}
const css=document.createElement('style');
css.textContent=`#petBox{display:flex;gap:10px;align-items:center;width:100%;background:linear-gradient(135deg,#fff3dc,#fff);color:#1e2a44;border:2px solid #f2b134;border-radius:16px;padding:8px 10px;margin:8px 0;text-align:left;cursor:pointer}
#petBox[hidden]{display:none}#petBox svg{width:64px;height:64px;flex:none}#petBox .mid{flex:1;font-size:.85rem}
#viewPet .panel{text-align:center}
.pstage{background:linear-gradient(#bfe3ff 0 68%,#a7d88a 68%);border-radius:20px;padding:6px}
.pstage svg{width:min(250px,80%);height:auto}
.pstage .pbody{transform-box:view-box}
.pstage svg{animation:pNapas 2.6s ease-in-out infinite;transform-origin:50% 100%}
.pstage.senang svg{animation:pLompat .45s ease 3}
@keyframes pNapas{50%{transform:scale(1.025)}}@keyframes pLompat{50%{transform:translateY(-20px)}}
@media (prefers-reduced-motion:reduce){.pstage svg{animation:none!important}}
.pbar{height:12px;background:#e8eef7;border-radius:9px;overflow:hidden;margin:3px 0 8px}.pbar i{display:block;height:100%;background:#f2b134}
.pgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(130px,1fr));gap:8px;margin:8px 0}
.pgrid button{display:flex;flex-direction:column;align-items:center;gap:2px;padding:10px;font-size:.85rem}
.pgrid button svg{width:88px;height:88px}.pgrid .e{font-size:1.9rem}.pgrid button.on{outline:3px solid #f2b134}
#viewPet input{font:inherit;padding:8px;border:2px solid #9cc4f2;border-radius:10px;max-width:190px;text-align:center}`;
document.head.appendChild(css);
const view=document.createElement('section');view.id='viewPet';view.hidden=true;view.innerHTML='<div class="panel"></div>';
$('viewCards').before(view);VIEWS.push('viewPet');
const box=document.createElement('button');box.id='petBox';box.type='button';$('todayBox').before(box);
box.onclick=()=>{ctx();show('viewPet');paint();view.scrollIntoView()};
function paintBox(){
 lapar();
 box.hidden=$('todayBox').hidden;
 box.innerHTML=P.jenis?`${svg(P.jenis,tahap(),P.pakai,P.kenyang<20)}<span class="mid"><b>${esc(P.nama||HEWAN[P.jenis].n)}</b> · ${TAHAP[tahap()].n}<br>🪙 ${P.poin} poin · ${P.kenyang<20?'lapar, ayo kasih makan':'perut '+P.kenyang+'%'}</span><span>›</span>`
  :`<span style="font-size:2.2rem">🥚</span><span class="mid"><b>Pilih hewan peliharaanmu</b><br>Latihan dapat poin, hewanmu tumbuh</span><span>›</span>`;
}
function paint(anim){
 lapar();
 const el=view.firstChild,back='<p><button id="pBack">← Kembali belajar</button></p>';
 if(!P.jenis){
  el.innerHTML=`<h2>Pilih temanmu</h2><p class="tipx">Ketuk satu hewan untuk dipelihara.</p><div class="pgrid">${Object.entries(HEWAN).map(([id,h])=>`<button data-j="${id}">${svg(id,0,'',false)}<b>${h.n}</b><span>${h.jp}</span></button>`).join('')}</div>${back}`;
 }else{
  const t=tahap(),h=HEWAN[P.jenis],next=TAHAP[t+1];
  el.innerHTML=`<h2>${h.jp} · 🪙 ${P.poin} poin</h2><div class="pstage${anim?' senang':''}">${svg(P.jenis,t,P.pakai,P.kenyang<20)}</div>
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
