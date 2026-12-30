/* Kayuki Senmon Gakkou 専門学校: jurusan nyata dari 8 bidang resmi Jepang.
   Alur: ujian masuk -> per tahun (SPP, teori, 実習) -> ujian lulus 専門士 -> wawancara -> kerja. */
(()=>{
const SPPS=12000,GEDUNG={x:-68,z:48};
const M={
it:{ic:'💻',bid:'工業',jp:'情報処理科',id:'IT & Pemrograman',th:2,job:'プログラマー',jid:'programmer',gij:1,wage:6500,
 visa:'Jalur umum: 技術・人文知識・国際業務 (技人国) sebagai engineer, kalau pekerjaannya sesuai jurusan.',
 v:['開発（かいはつ）=pengembangan;画面（がめん）=layar;保存（ほぞん）=menyimpan;検索（けんさく）=pencarian;不具合（ふぐあい）=bug;修正（しゅうせい）=perbaikan','設計（せっけい）=perancangan;条件（じょうけん）=kondisi;繰り返し（くりかえし）=perulangan;接続（せつぞく）=koneksi;納期（のうき）=tenggat;仕様書（しようしょ）=dokumen spesifikasi'],
 q:['バグが みつかりました。どうしますか。|Bug ga mitsukarimashita|Ada bug ditemukan. Tindakanmu?','すぐ ほうこくして、げんいんを しらべます。|sugu houkoku shite, gen-in wo shirabemasu|segera lapor lalu cari penyebabnya','だまって かくします。|damatte kakushimasu|diam-diam disembunyikan','パソコンを すてます。|pasokon wo sutemasu|komputernya dibuang','報告（ほうこく）= lapor. Dasar kerja di Jepang.',
 'のうきに まにあいそうに ありません。|Nouki ni maniaisou ni arimasen|Sepertinya tenggat tidak terkejar.','はやめに せんぱいに そうだんします。|hayame ni senpai ni soudan shimasu|konsultasi ke senior lebih awal','まにあわなくなるまで まちます。|maniawanaku naru made machimasu|tunggu sampai benar-benar telat','かいしゃを やすみます。|kaisha wo yasumimasu|bolos kerja','相談（そうだん）lebih awal dihargai.',
 'おきゃくさまの パスワードを しって いますか。|Pasuwaado wo shitte imasu ka|Temanmu minta kata sandi klien.','おしえられません。じょうほうは まもります。|oshieraremasen. jouhou wa mamorimasu|tidak bisa, data harus dijaga','ないしょで おしえます。|naisho de oshiemasu|diberi tahu diam-diam','SNSに のせます。|SNS ni nosemasu|diunggah ke media sosial','情報（じょうほう）を まもる = melindungi data.']},
mobil:{ic:'🔧',bid:'工業',jp:'自動車整備科',id:'Mekanik Otomotif',th:2,job:'自動車整備士',jid:'mekanik mobil',gij:1,wage:6000,
 visa:'Jalur umum: 特定技能 自動車整備; sebagian pekerjaan diagnosis bisa lewat 技人国, tergantung isi pekerjaan.',
 v:['整備（せいび）=servis / perawatan;点検（てんけん）=inspeksi;部品（ぶひん）=suku cadang;交換（こうかん）=penggantian;故障（こしょう）=kerusakan;工具（こうぐ）=perkakas','車検（しゃけん）=uji kelayakan kendaraan;修理（しゅうり）=perbaikan;油（あぶら）=oli / minyak;安全（あんぜん）=keselamatan;確認（かくにん）=pengecekan;説明（せつめい）=penjelasan'],
 q:['ブレーキから へんな おとが します。|Bureeki kara hen na oto ga shimasu|Pelanggan: ada bunyi aneh di rem.','すぐ てんけんいたします。|sugu tenken itashimasu|segera kami periksa','おとは きにしないで ください。|oto wa ki ni shinaide|jangan hiraukan bunyinya','おんがくを おおきく してください。|ongaku wo ookiku|besarkan saja musiknya','点検（てんけん）= inspeksi.',
 'ぶひんの こうかんが ひつようです。どう せつめいしますか。|Koukan ga hitsuyou|Suku cadang harus diganti. Cara menjelaskan?','りゆうと りょうきんを さきに せつめいします。|riyuu to ryoukin wo saki ni setsumei|jelaskan alasan dan biaya dulu','かってに こうかんします。|katte ni koukan shimasu|langsung ganti tanpa izin','なにも いいません。|nani mo iimasen|tidak bilang apa-apa','Persetujuan pelanggan didahulukan.',
 'さぎょうの まえに なにを しますか。|Sagyou no mae ni|Sebelum mulai kerja?','こうぐと あんぜんを かくにんします。|kougu to anzen wo kakunin|cek perkakas dan keselamatan','スマホで あそびます。|sumaho de asobimasu|main HP','すぐ くるまの したで ねます。|kuruma no shita de nemasu|tidur di kolong mobil','安全第一（あんぜんだいいち）.']},
hotel:{ic:'🏨',bid:'商業実務',jp:'ホテル・観光科',id:'Hotel & Pariwisata',th:2,job:'ホテルフロント',jid:'resepsionis hotel',gij:1,wage:5800,
 visa:'Jalur umum: 技人国 (front desk, penerjemahan tamu) atau 特定技能 宿泊.',
 v:['予約（よやく）=reservasi;宿泊（しゅくはく）=menginap;客室（きゃくしつ）=kamar tamu;荷物（にもつ）=barang bawaan;案内（あんない）=pemanduan;朝食（ちょうしょく）=sarapan','満室（まんしつ）=kamar penuh;両替（りょうがえ）=tukar uang;観光（かんこう）=wisata;忘れ物（わすれもの）=barang tertinggal;非常口（ひじょうぐち）=pintu darurat;歓迎（かんげい）=sambutan'],
 q:['よやくした たなかです。|Yoyaku shita Tanaka desu|Tamu: saya Tanaka, sudah reservasi.','たなかさま、おまちしておりました。|Tanaka-sama, omachi shite orimashita|Tuan Tanaka, kami sudah menunggu','だれですか。|dare desu ka|siapa?','きょうは ねむいです。|kyou wa nemui desu|hari ini saya ngantuk','Sapaan khas hotel.',
 'にもつを あずかって もらえますか。|Nimotsu wo azukatte moraemasu ka|Bisa titip barang?','はい、おあずかりいたします。|hai, oazukari itashimasu|baik, kami simpankan','じぶんで もって ください。|jibun de motte kudasai|bawa sendiri saja','すてても いいですか。|sutete mo ii desu ka|boleh dibuang?','預かる（あずかる）= menerima titipan.',
 'へやに わすれものを しました。|Heya ni wasuremono wo shimashita|Barang saya tertinggal di kamar.','すぐ かくにんいたします。|sugu kakunin itashimasu|segera kami cek','もう わたしのです。|mou watashi no desu|sekarang punya saya','しりません。|shirimasen|tidak tahu','確認（かくにん）dulu, baru jawab.']},
kaigo:{ic:'🧓',bid:'教育・社会福祉',jp:'介護福祉科',id:'Perawat Lansia (Kaigo)',th:2,job:'介護福祉士',jid:'care worker bersertifikat',wage:6200,
 visa:'Setelah lulus 国家試験 介護福祉士 bisa memakai visa 介護.',
 v:['介護（かいご）=perawatan lansia;利用者（りようしゃ）=pengguna layanan;食事介助（しょくじかいじょ）=bantuan makan;入浴（にゅうよく）=mandi berendam;車いす（くるまいす）=kursi roda;体温（たいおん）=suhu tubuh','血圧（けつあつ）=tekanan darah;転倒（てんとう）=terjatuh;見守り（みまもり）=pengawasan;記録（きろく）=catatan;移乗（いじょう）=berpindah tempat;声かけ（こえかけ）=menyapa / memberi tahu'],
 q:['くるまいすに うつる まえに、なんと いいますか。|Kurumaisu ni utsuru mae ni|Sebelum memindahkan ke kursi roda?','いまから いどうしますね。よろしいですか。|ima kara idou shimasu ne|sekarang kita pindah ya, boleh?','はやく して ください。|hayaku shite kudasai|cepat dong','だまって もちあげます。|damatte mochiagemasu|diangkat tanpa bicara','声かけ（こえかけ）itu wajib.',
 'きょうは たべたくないです。|Kyou wa tabetakunai desu|Lansia: hari ini tidak mau makan.','どうされましたか。ぐあいは いかがですか。|dou saremashita ka|ada apa? bagaimana kondisinya?','むりやり たべさせます。|muriyari tabesasemasu|dipaksa makan','じゃあ わたしが たべます。|jaa watashi ga tabemasu|kalau begitu saya yang makan','Tanyakan kondisi, lalu catat.',
 'りようしゃさんが ころびました。|Riyousha-san ga korobimashita|Lansia terjatuh.','うごかさず、すぐ かんごしを よびます。|ugokasazu, sugu kangoshi wo yobimasu|jangan digerakkan, segera panggil perawat','ひとりで ひっぱって おこします。|hipparimasu|ditarik sendirian','あとで ほうこくします。|ato de|dilaporkan nanti saja','Cedera bisa tersembunyi.']},
ryouri:{ic:'🍳',bid:'衛生',jp:'調理師科',id:'Memasak (Chef)',th:2,job:'調理師',jid:'juru masak',wage:5500,
 visa:'Jalur umum: 特定技能 外食業. 技人国 umumnya tidak untuk juru masak; skema khusus masakan Jepang terbatas.',
 v:['調理（ちょうり）=memasak;包丁（ほうちょう）=pisau dapur;だし=kaldu;焼く（やく）=memanggang;煮る（にる）=merebus berbumbu;蒸す（むす）=mengukus','衛生（えいせい）=higiene;手洗い（てあらい）=cuci tangan;仕込み（しこみ）=persiapan bahan;味見（あじみ）=mencicipi;食材（しょくざい）=bahan makanan;盛り付け（もりつけ）=plating'],
 q:['ちゅうぼうに はいる まえに?|Chuubou ni hairu mae ni|Sebelum masuk dapur?','しっかり てを あらいます。|shikkari te wo araimasu|cuci tangan dengan benar','そのまま はいります。|sono mama hairimasu|langsung masuk','かみの けを さわります。|kami no ke wo sawarimasu|pegang rambut','手洗い（てあらい）nomor satu.',
 'これ、しこみ おねがい。|Kore, shikomi onegai|Chef: tolong siapkan bahan ini.','はい、わかりました。すぐ やります。|hai, wakarimashita. sugu yarimasu|baik, segera saya kerjakan','いやです。|iya desu|tidak mau','きのうの ゆめを はなします。|yume wo hanashimasu|cerita mimpi semalam','Jawab jelas dan cepat.',
 'たまごが はいって いますか。アレルギーです。|Arerugii desu|Tamu alergi telur bertanya.','かならず かくにんしてから こたえます。|kanarazu kakunin shite kara|pastikan dulu baru jawab','たぶん だいじょうぶです。|tabun daijoubu|mungkin aman','すこしなら へいきです。|sukoshi nara heiki|sedikit tidak apa','Alergi: jangan pernah menebak.']},
kango:{ic:'🩺',bid:'医療',jp:'看護学科',id:'Keperawatan',th:3,job:'看護師',jid:'perawat rumah sakit',wage:7500,
 visa:'Setelah lulus 国家試験 看護師 bisa memakai visa 医療. Ujiannya sulit dan butuh bahasa tingkat tinggi.',
 v:['看護（かんご）=keperawatan;患者（かんじゃ）=pasien;注射（ちゅうしゃ）=suntikan;点滴（てんてき）=infus;脈（みゃく）=denyut nadi;熱（ねつ）=demam','症状（しょうじょう）=gejala;痛み（いたみ）=nyeri;薬（くすり）=obat;手術（しゅじゅつ）=operasi;消毒（しょうどく）=disinfeksi;入院（にゅういん）=rawat inap','呼吸（こきゅう）=pernapasan;意識（いしき）=kesadaran;検査（けんさ）=pemeriksaan;退院（たいいん）=pulang dari RS;感染（かんせん）=infeksi;申し送り（もうしおくり）=serah terima jaga'],
 q:['かんじゃさんが いたいと いって います。|Itai to itte imasu|Pasien bilang sakit.','どこが、どのように いたいですか。|doko ga, dono you ni|di mana dan bagaimana sakitnya?','がまんして ください。|gaman shite kudasai|tahan saja','わたしも いたいです。|watashi mo itai desu|saya juga sakit','Gali lokasi dan jenis nyeri.',
 'くすりを わたす まえに?|Kusuri wo watasu mae ni|Sebelum memberi obat?','なまえと くすりを かくにんします。|namae to kusuri wo kakunin|cek nama pasien dan obat','いろで えらびます。|iro de erabimasu|pilih dari warnanya','ぜんぶ まとめて わたします。|zenbu matomete|serahkan semua sekaligus','Verifikasi identitas mencegah salah obat.',
 'こうたいの じかんです。|Koutai no jikan desu|Waktunya ganti jaga.','もうしおくりを てみじかに つたえます。|moushiokuri wo tsutaemasu|sampaikan serah terima secara ringkas','すぐ かえります。|sugu kaerimasu|langsung pulang','メモを すてます。|memo wo sutemasu|catatan dibuang','申し送り = serah terima.']},
fashion:{ic:'👗',bid:'服飾・家政',jp:'ファッション科',id:'Fashion & Desain Busana',th:2,job:'パタンナー',jid:'pembuat pola busana',gij:1,wage:5600,
 visa:'Pekerjaan desain/pola bisa lewat 技人国 bila sesuai jurusan; pramuniaga biasa umumnya tidak.',
 v:['服（ふく）=pakaian;布（ぬの）=kain;糸（いと）=benang;針（はり）=jarum;型紙（かたがみ）=pola;寸法（すんぽう）=ukuran','流行（りゅうこう）=tren;縫製（ほうせい）=penjahitan;色（いろ）=warna;素材（そざい）=bahan;試着（しちゃく）=coba pakai;展示会（てんじかい）=pameran'],
 q:['この サイズは すこし おおきいです。|Sukoshi ookii desu|Model: ukurannya agak besar.','すんぽうを はかりなおします。|sunpou wo hakarinaoshimasu|saya ukur ulang','きに しないで ください。|ki ni shinaide|abaikan saja','ふとって ください。|futotte kudasai|gemukkan badan saja','Ukur ulang, jangan menyuruh model menyesuaikan.',
 'しめきりは あしたです。|Shimekiri wa ashita|Tenggat besok.','さぎょうの じゅんばんを かくにんします。|junban wo kakunin|atur ulang urutan kerja','わすれた ふりを します。|wasureta furi|pura-pura lupa','はさみを かくします。|hasami wo kakushimasu|sembunyikan gunting','Prioritaskan urutan kerja.',
 'ゆうめいな ブランドの デザインを まねしますか。|Mane shimasu ka|Meniru desain merek terkenal?','いいえ、じぶんの デザインを つくります。|jibun no dezain|tidak, saya buat desain sendiri','そのまま コピーします。|kopii shimasu|salin persis','タグだけ かえます。|tagu dake|cuma ganti label','著作権（ちょさくけん）dan merek dilindungi.']},
anime:{ic:'🎨',bid:'文化・教養',jp:'アニメ・デザイン科',id:'Anime & Desain Grafis',th:2,job:'デザイナー',jid:'desainer / animator',gij:1,wage:5700,
 visa:'Pekerjaan desain bisa lewat 技人国 bila isi pekerjaan sesuai jurusan; portofolio sangat menentukan.',
 v:['絵（え）=gambar;線画（せんが）=line art;色塗り（いろぬり）=pewarnaan;背景（はいけい）=latar;原画（げんが）=gambar kunci;動画（どうが）=gambar gerak','声優（せいゆう）=pengisi suara;監督（かんとく）=sutradara;脚本（きゃくほん）=naskah;作品（さくひん）=karya;締切（しめきり）=tenggat;修正（しゅうせい）=revisi'],
 q:['ここを なおして ください。|Koko wo naoshite kudasai|Direktur: tolong revisi bagian ini.','はい、すぐ しゅうせいします。|hai, sugu shuusei shimasu|baik, segera saya revisi','これで いいです。|kore de ii desu|ini sudah bagus kok','もう かきません。|mou kakimasen|saya tidak mau gambar lagi','Terima revisi dengan positif.',
 'ポートフォリオを みせて ください。|Pootoforio wo misete|Tolong perlihatkan portofolio.','はい、こちらが わたしの さくひんです。|kochira ga watashi no sakuhin|ini karya saya','ともだちの えです。|tomodachi no e|ini gambar teman saya','ありません。いりますか。|arimasen|tidak ada, memang perlu?','作品（さくひん）sendiri, bukan orang lain.',
 'しめきりに おくれそうです。|Okuresou desu|Sepertinya akan telat.','はやめに ほうこくします。|hayame ni houkoku|lapor lebih awal','れんらくを きります。|renraku wo kirimasu|putus kontak','ねてから かんがえます。|nete kara|tidur dulu baru dipikir','Lapor sebelum terlambat.']},
nou:{ic:'🌱',bid:'農業',jp:'農業・園芸科',id:'Pertanian & Hortikultura',th:2,job:'農業技術スタッフ',jid:'staf teknis pertanian',wage:5200,
 visa:'Jalur umum: 特定技能 農業. 技人国 hanya untuk pekerjaan keahlian, misalnya pengelolaan atau riset.',
 v:['種（たね）=benih;苗（なえ）=bibit;土（つち）=tanah;肥料（ひりょう）=pupuk;収穫（しゅうかく）=panen;温室（おんしつ）=rumah kaca','病気（びょうき）=penyakit tanaman;害虫（がいちゅう）=hama;品種（ひんしゅ）=varietas;水やり（みずやり）=penyiraman;天気（てんき）=cuaca;出荷（しゅっか）=pengiriman'],
 q:['はに あなが あいて います。|Ha ni ana ga aite imasu|Daunnya berlubang.','がいちゅうを しらべて、ほうこくします。|gaichuu wo shirabete|periksa hama lalu lapor','はを ぜんぶ きります。|zenbu kirimasu|pangkas semua daun','みなかった ことに します。|minakatta koto ni|pura-pura tidak lihat','害虫（がいちゅう）= hama.',
 'あしたは たいふうです。|Ashita wa taifuu|Besok ada topan.','おんしつを てんけんして、ほきょうします。|onshitsu wo tenken|cek dan perkuat rumah kaca','まどを ぜんぶ あけます。|mado wo akemasu|buka semua jendela','はたけで ひるねします。|hirune shimasu|tidur siang di ladang','台風（たいふう）: amankan sebelum datang.',
 'のうやくを つかう ときは?|Nouyaku wo tsukau toki|Saat memakai pestisida?','きまりを まもって、ほごぐを つけます。|hogogu wo tsukemasu|ikuti aturan dan pakai pelindung','たくさん まけば いいです。|takusan makeba|makin banyak makin bagus','すでで まぜます。|sude de mazemasu|diaduk tangan kosong','保護具（ほごぐ）wajib.']}};
const KEYS=Object.keys(M),sm=()=>SV.smn,kunci=k=>'smn_'+k;
const qs=m=>{const o=[];for(let i=0;i<m.q.length;i+=5)o.push([...m.q[i].split('|'),...m.q.slice(i+1,i+5)]);return o};
KEYS.forEach(k=>{const m=M[k];IV_NAMA[kunci(k)]=m.jp;IV_KERJA[kunci(k)]=qs(m)});
const hal=(k,t,x,a,b)=>dialog(k,t+NOTE,a||[],b||[['Kembali',()=>senmon()]]);

/* 実習: jawab 3 situasi, lulus kalau benar semua */
function jisshu(k,done){const L=mix(qs(M[k]));let i=0,ok=0;const run=()=>{if(i>=L.length){const lulus=ok==L.length;lulus?sfx.good():sfx.bad();if(lulus)done();return dialog(lulus?'実習 ごうかく！':'もう いちど',`Benar ${ok}/${L.length}${lulus?'':'. Praktik harus benar semua, coba lagi.'}`,[],[['OK',()=>senmon()]])}
 const s=L[i],n=`実習 ${i+1}/${L.length}`;ivAsk(n,s,true,b=>{if(b)ok++;ivFb(n,s,b,()=>{i++;run()},i+1<L.length?'つぎ →':'Lihat hasil')})};run()}

function daftar(k){const m=M[k];dialog(`${m.ic} ${m.jp}`,`<b>${m.id}</b> · bidang ${m.bid} · ${m.th} tahun · SPP <b>¥${SPPS}</b>/tahun<br>Setelah lulus: <b>${m.job}</b> (${m.jid}).<br><span class="sm">${m.visa}</span>${NOTE}`,[],[
 ['Ikut ujian masuk',()=>drill('にゅうがくしけん',TR.chu.L.flatMap(l=>l[1]),8,6,(ok,r,n)=>{if(!ok)return dialog('ふごうかく',`Benar ${r}/${n}. Ulangi 中級 lalu coba lagi.`,[],[['📚 Belajar 中級',()=>school('chu')],['Tutup']]);SV.smn={k,y:0,pay:0,ok:0,jis:0,grad:0,job:0,sh:0};save();say('ごうかく おめでとうございます');dialog('🌸 ごうかく！',`Selamat datang di ${m.jp}.`,[],[['Mulai kuliah',()=>senmon()]])},()=>senmon())],['Kembali',()=>senmon()]])}

function pilih(){dialog('🏫 かゆき専門学校',`Sekolah keahlian setelah Nihongo Gakkou. ${KEYS.length} jurusan dari 8 bidang resmi di Jepang.`,KEYS.map(k=>[`${M[k].ic} ${M[k].jp}<small>${M[k].id} · ${M[k].th} tahun</small>`,()=>daftar(k)]),[['Tutup']])}

function kerjaShift(){const s=sm(),m=M[s.k];drill(`${m.ic} シフト`,m.v.flatMap(W_),5,4,(ok,r,n)=>{if(ok){SV.coin+=m.wage;SV.shifts++;s.sh++;save();hud();say('おつかれさまでした')}dialog(ok?'おつかれさまでした':'もう いちど',ok?`Benar ${r}/${n}. Gaji shift <b>¥${m.wage}</b> masuk. Total shift: ${s.sh}.`:`Benar ${r}/${n}, butuh 4.`,[],[[ok?'Shift lagi':'Coba lagi',kerjaShift],['Selesai']])},()=>senmon())}
const lamar=()=>{const s=sm(),k=kunci(s.k),m=M[s.k];ivMode(k,()=>{s.job=1;hud();return[`Kamu diterima sebagai <b>${m.job}</b>. ${m.visa}`,[['Mulai kerja',kerjaShift],['Nanti']]]})};

function senmon(){const s=SV.smn;
 if(!SV.grad)return dialog('🏫 かゆき専門学校',`Pendaftaran untuk lulusan Kayuki Nihongo Gakkou.<br><br>${KEYS.map(k=>M[k].ic+' '+M[k].id).join(', ')}.`,[],[['Tentang senmon',()=>soudan('senmon')],['Ke Gakkou',()=>goSpot('gakkou')],['Tutup']]);
 if(SV.dai&&!SV.dai.grad)return dialog('🏫 かゆき専門学校','Kamu masih kuliah di Daigaku. Selesaikan dulu, baru bisa masuk senmon gakkou.',[],[['OK']]);
 if(!s)return pilih();
 const m=M[s.k];
 if(s.grad)return dialog(`🎓 ${m.ic} ${m.jp}`,`Lulusan ${m.th} tahun · <b>専門士</b><br><span class="sm">${m.visa}</span>${NOTE}`,[
  s.job?[`💼 Kerja shift · ${m.job}<small>¥${m.wage} per shift · sudah ${s.sh} shift</small>`,kerjaShift]:[`🎤 Lamar kerja · ${m.job}<small>wawancara めんせつ</small>`,lamar],
  ...(m.gij?[['🏢 Jalur Gijinkoku<small>butuh kelas ビジネス 6/6</small>',()=>gijin()]]:[])],[['Ganti jurusan baru',()=>dialog('Ganti jurusan?','Ijazah dan pekerjaan jurusan ini akan diganti dari awal.',[],[['Ya, ganti',()=>{delete SV.smn;save();pilih()}],['Batal',()=>senmon()]])],['Tutup']]);
 const y=s.y,kata=W_(m.v[Math.min(y,m.v.length-1)]),c=x=>x?'✅':'⬜',all=s.pay&&s.ok&&s.jis;
 dialog(`${m.ic} ${m.jp} · Tahun ${y+1}/${m.th}`,`${m.id} · Tabungan ¥${SV.coin}`,[
  [`${c(s.pay)} SPP tahun ini<small>¥${SPPS}${s.pay?' · lunas':SV.coin<SPPS?' · uang belum cukup, Arubaito dulu':' · ketuk untuk bayar'}</small>`,s.pay||SV.coin<SPPS?null:()=>{SV.coin-=SPPS;s.pay=1;save();hud();sfx.good();senmon()}],
  [`${c(s.ok)} Teori: kosakata jurusan<small>${s.pay?'kartu + kuis, lulus 5 dari 6':'🔒 bayar SPP dulu'}</small>`,s.pay?()=>kartu(`${m.jp} · kosakata`,'Ketuk untuk mendengar, lalu ikut kuis.',kata,['Mulai kuis',()=>drill(m.jp,kata,6,5,(ok,r)=>{if(ok){s.ok=1;save()}dialog(ok?'ごうかく！':'もう いちど',`Benar ${r}/6`,[],[['OK',()=>senmon()]])},()=>senmon())],()=>senmon()):null],
  [`${c(s.jis)} Praktik 実習<small>${s.pay?'3 situasi kerja nyata, harus benar semua':'🔒 bayar SPP dulu'}</small>`,s.pay?()=>jisshu(s.k,()=>{s.jis=1;save()}):null]],
  [...(all?[[y<m.th-1?`Naik ke tahun ${y+2}`:'🎓 Ujian kelulusan',()=>{if(y<m.th-1){s.y++;s.pay=s.ok=s.jis=0;save();sfx.good();return senmon()}
   drill('そつぎょうしけん',m.v.flatMap(W_),10,8,(ok,r,n)=>{if(!ok)return dialog('もう いちど',`Benar ${r}/${n}, minimal 8.`,[],[['OK',()=>senmon()]]);s.grad=1;save();hud();say('そつぎょう おめでとうございます');dialog('🎓 そつぎょう おめでとう！',`<span class="q">${m.jp} 卒業 · 専門士</span>Sekarang kamu bisa melamar sebagai <b>${m.job}</b>.`,[],[['Lanjut',()=>senmon()]])},()=>senmon())}]]:[]),['Tutup']])}

SOUDAN.senmon=['🏫 Tentang 専門学校','せんもんがっこうは、しごとに すぐ つながる がっこうです。',['Ada 8 bidang: 工業, 農業, 医療, 衛生, 教育・社会福祉, 商業実務, 服飾・家政, 文化・教養.','Umumnya 2 tahun (lulus mendapat gelar 専門士). Keperawatan biasanya 3 tahun.','Untuk visa kerja 技人国, jurusan harus berkaitan dengan pekerjaan. Tidak semua jurusan membuka visa kerja.','Perawat lansia dan perawat rumah sakit perlu lulus ujian negara.','Cek biaya, syarat bahasa Jepang, dan tingkat kelulusan sekolah sebelum mendaftar.']];

/* gedung di kota */
{const{x:X,z:Z}=GEDUNG,A=KB_ALAT,g=A.grp(X,0,Z,A.G),b=A.batch(g);
 b.B(18,.06,11,'#cfc7b8',0,.03,.6);
 b.B(12,5.2,4.6,'#f3efe6',0,2.6,-1.6);b.B(12.4,.4,5,'#0f5f73',0,5.4,-1.6);b.B(3.6,7,4.2,'#e8e1d2',-7,3.5,-1.6);b.B(4,.4,4.6,'#0f5f73',-7,7.2,-1.6);
 for(let f=0;f<2;f++)for(let i=0;i<6;i++){if(!f&&(i==2||i==3))continue;b.B(1.35,1.25,.08,'#7fc4e4',-5+i*2,1.4+f*2.3,.74);b.B(.08,1.25,.1,'#f3efe6',-5+i*2,1.4+f*2.3,.76)}
 for(let f=0;f<3;f++)b.B(2.2,1.2,.08,'#7fc4e4',-7,1.3+f*2.1,.54);
 b.B(3.6,2.5,.1,'#35606e',0,1.25,.75);b.B(4.6,.18,1.6,'#f2b600',0,2.75,1.4);[-2.1,2.1].forEach(x=>b.C(.09,2.7,'#8b8f96',x,1.35,2.1));
 [-8,-4.6,4.6,8].forEach(x=>{b.C(.14,1.2,'#8a5a3b',x,.6,3.6);b.O(.7,'#f3a9c4',x,1.7,3.6)});
 const t=A.cv(1024,128,(q,W,H)=>{q.fillStyle='#0f5f73';q.fillRect(0,0,W,H);q.fillStyle='#fff';q.textAlign='center';q.textBaseline='middle';q.font='800 70px sans-serif';q.fillText('かゆき専門学校',W/2,H/2+4)});
 const p=new THREE.Mesh(new THREE.PlaneGeometry(8,1),new THREE.MeshBasicMaterial({map:t.isTexture?t:new THREE.CanvasTexture(t)}));p.position.set(0,4.95,.76);g.add(p);
 b.done();A.pakai(X-10,X+10,Z-6,Z+7);const K=places.kota;solid(K,X-.9,Z-1.6,15.8,4.6);
 hot(K,X,2.6,Z+.6,16,5.4,3,{go:'senmon',fn:senmon,x:X,z:Z+4.4});SPOTS.senmon=['せんもんがっこう','Senmon Gakkou',X,Z,'#f3efe6','#0f5f73',.1]}
STEMPEL.push(['🏫','Lulus Senmon Gakkou',()=>!!(SV.smn&&SV.smn.grad)]);
window.senmon=senmon;window.KB_SENMON={M,senmon,jisshu,daftar,pilih,kerjaShift,lamar};
})();
