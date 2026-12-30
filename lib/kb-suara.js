/* Suara Jepang tertanam (VOICEVOX:四国めたん). Semua ucapan game dimainkan dari berkas sendiri, tidak bergantung mesin suara HP. */
window.KB_SUARA=(()=>{const muat=n=>new Promise((ok,no)=>{const s=document.createElement('script');s.src='lib/kb-suara'+n+'.js';s.async=true;s.onload=ok;s.onerror=()=>{s.remove();no()};document.head.append(s)}),coba=(n,k=3)=>muat(n).catch(()=>k?new Promise(r=>setTimeout(r,2500)).then(()=>coba(n,k-1)):0);
 const o={siap:false,hilang:new Set()};o.p=Promise.all([coba(1),coba(2),coba(3)]).then(()=>{o.siap=true});return o})();
