/* Teman Pengantin — Aksara Digital
   Satu aplikasi untuk dua edisi: Umum (produk pengantin-umum) dan Islami (pengantin-islami).
   Edisi diambil dari <html data-ed="u|i">. Bila kode hanya berlaku untuk edisi lain, aplikasi pindah ke edisi itu.
   Kode akses & isi topik dari server gabungan produk AI Aksara (produk-ai/server-kode). */
(function(){
'use strict';

/* URL Web App server gabungan (produk-ai/server-kode/PANDUAN-PASANG.md) */
let API_URL='https://script.google.com/macros/s/AKfycbz8sYxiMBdRqykggxPle4VE9pa66n0aGj19ybglmuHviHaE-Ugs_gBb0anXIZnqyL1m/exec';
if(/^(localhost|127\.0\.0\.1)$/.test(location.hostname)&&localStorage.getItem('dev-api')) API_URL=localStorage.getItem('dev-api');

let ED=document.documentElement.dataset.ed==='i'?'i':'u';
const CFG={
 u:{nama:'Teman Pengantin',produk:'pengantin-umum',
   lead:'Asisten AI untuk calon pengantin &amp; pengantin baru. Isi profil kalian sekali saja, pilih topik dari persiapan nikah sampai rumah tangga, lalu salin prompt yang sudah disesuaikan ke ChatGPT, Gemini, atau Claude.',
   tgl:'Tanggal pernikahan',
   intro:'Saya sedang mempersiapkan atau menjalani pernikahan dan butuh saran yang praktis, realistis, dan sesuai kondisi di Indonesia.',
   tips:'<b>Tips:</b> setelah AI menjawab, lanjutkan dengan “buat lebih singkat”, “beri contoh lain”, atau “ubah jadi tabel”. Untuk urusan hukum, kesehatan, dan keuangan, pastikan lagi ke ahlinya.',
   footer:'Prompt ini membantu menyusun pertanyaan ke AI dan tidak menggantikan nasihat dokter, psikolog, konsultan keuangan, petugas pencatatan nikah, atau tokoh agama.'},
 i:{nama:'Teman Pengantin Islami',produk:'pengantin-islami',
   lead:'Asisten AI untuk calon pengantin &amp; pasangan Muslim. Isi profil kalian sekali saja, pilih topik dari persiapan akad sampai rumah tangga, lalu salin prompt yang sudah disesuaikan dengan tuntunan Islam ke ChatGPT, Gemini, atau Claude.',
   tgl:'Tanggal akad nikah',
   intro:'Kami pasangan Muslim yang ingin membangun rumah tangga sakinah, mawaddah, wa rahmah sesuai tuntunan Al-Qur\'an dan Sunnah.',
   tips:'<b>Tips:</b> setelah AI menjawab, lanjutkan dengan “buat lebih singkat”, “beri contoh lain”, atau “ubah jadi tabel”. Periksa kembali dalil yang disebutkan, dan tanyakan kepada ustadz/ustadzah bila ragu.',
   footer:'Prompt ini membantu menyusun pertanyaan ke AI dan tidak menggantikan nasihat dokter, psikolog, konsultan keuangan, petugas KUA, atau ustadz/ustadzah.'}
};

const KARAKTER=[['komunikatif','💬'],['pendiam','🌿'],['romantis','🌹'],['santai','☀️'],['perfeksionis','✨'],['mudah cemas','☁️'],['hemat','🪙'],['suka belanja','🛍️'],['keras kepala','🛡️'],['sabar','🤍'],['mudah tersinggung','🔥'],['humoris','😄']];
const KONDISI=['Keduanya bekerja','Salah satu bekerja','LDR / berjauhan','Tinggal bersama orang tua/mertua','Mengontrak','Sudah punya rumah','Beda suku/budaya','Pernikahan kedua','Sudah punya anak'];
const ADAT={u:['Nasional/modern','Jawa','Sunda','Minang','Batak','Bugis-Makassar','Betawi','Melayu','Bali','Tionghoa','Campuran'],
            i:['Nasional/modern','Jawa','Sunda','Minang','Batak','Bugis-Makassar','Betawi','Melayu','Banjar','Aceh','Campuran']};
const PANGGIL={u:['Sayang','Mas','Dek','Abang','Kakak','Beb','Ayang','nama saja'],i:['Sayang','Mas','Dek','Abang','Kakak','Abi','Umi','Ayang','nama saja']};
const GAYA=[['Hangat & Suportif','hangat dan suportif, seperti sahabat yang peduli'],['Praktis & Ringkas','praktis dan langsung ke inti, dengan poin yang bisa langsung dikerjakan'],['Santai & Akrab','santai dan akrab, boleh sedikit humor, tetap sopan']];
const BULAN=['Januari','Februari','Maret','April','Mei','Juni','Juli','Agustus','September','Oktober','November','Desember'];

const STAGES=[
 {id:'persiapan',name:'Persiapan Nikah',range:'lebih dari 30 hari lagi',ico:'💍',waktu:true,
  note:{u:'<b>Fase merencanakan.</b> Waktu terbaik menyusun anggaran, memilih vendor, dan menyamakan harapan berdua sebelum sibuk menjelang hari H.',
        i:'<b>Fase menyiapkan ilmu &amp; rencana.</b> Selain anggaran dan vendor, saatnya membekali diri dengan ilmu berumah tangga. Inti pernikahan adalah akad yang sah; walimah dianjurkan sederhana.'}},
 {id:'hariH',name:'Menjelang Hari H',range:'H-30 s.d. sepekan setelahnya',ico:'🎉',waktu:true,
  note:{u:'<b>Minggu-minggu terakhir.</b> Fokus pada rundown, sambutan, dan menjaga diri tetap tenang dan sehat.',
        i:'<b>Menjelang akad.</b> Siapkan rundown, lafaz ijab qabul, dan perbanyak doa agar hati tenang.'}},
 {id:'awal',name:'Tahun Pertama',range:'menikah 0–12 bulan',ico:'🏡',waktu:true,
  note:{u:'<b>Tahun adaptasi.</b> Wajar bila ada gesekan kecil. Saatnya membangun kebiasaan, komunikasi, dan sistem keuangan berdua.',
        i:'<b>Tahun membangun pondasi.</b> Saling mengenal lebih dalam, membiasakan ibadah berdua, dan membangun keuangan yang berkah.'}},
 {id:'lanjut',name:'Rumah Tangga',range:'menikah lebih dari 1 tahun',ico:'🤝',waktu:true,
  note:{u:'<b>Merawat yang sudah dibangun.</b> Jaga kedekatan di tengah kesibukan dan rencanakan masa depan bersama.',
        i:'<b>Merawat sakinah, mawaddah, wa rahmah.</b> Menjaga kehangatan, menyelesaikan masalah dengan ishlah, dan merencanakan masa depan bersama.'}},
 {id:'keuangan',name:'Keuangan',range:'kapan saja',ico:'💰',
  note:{u:'<b>Topik keuangan bisa dipakai kapan saja.</b> Anggaran, tabungan, utang, dan investasi untuk pemula.',
        i:'<b>Topik keuangan bisa dipakai kapan saja.</b> Mengatur nafkah, tabungan, dan investasi yang berkah serta menjauhi riba.'}},
 {id:'momongan',name:'Momongan',range:'kapan saja',ico:'👶',
  note:{u:'<b>Persiapan menjadi orang tua.</b> Untuk keluhan medis, tetap konsultasikan ke dokter atau bidan.',
        i:'<b>Ikhtiar menyambut amanah.</b> Persiapan kehamilan, menunda, atau menanti momongan. Untuk keluhan medis, tetap konsultasikan ke dokter atau bidan.'}},
 {id:'umum',name:'Kapan Saja',range:'kapan saja',ico:'💌',
  note:{u:'<b>Bisa dipakai kapan saja.</b> Semua prompt otomatis menyesuaikan profil kalian.',
        i:'<b>Bisa dipakai kapan saja.</b> Semua prompt otomatis menyesuaikan profil kalian.'}}
];

let TOPICS=null;

/* ===== Kerangka halaman ===== */
const STAR='<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l2.4 6.6L21 11l-6.6 2.4L12 20l-2.4-6.6L3 11l6.6-2.4z"/></svg>';
const TICK='<svg fill="none" stroke="currentColor" stroke-width="3" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7"/></svg>';
document.body.insertAdjacentHTML('afterbegin',`
<header>
  <svg class="pattern pat-i" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><defs><pattern id="pt-i" width="80" height="80" patternUnits="userSpaceOnUse"><g fill="none" stroke="#F3E8D2" stroke-width="1"><polygon points="40,6 49,25 69,25 54,39 60,59 40,47 20,59 26,39 11,25 31,25"/><circle cx="40" cy="40" r="10"/><path d="M0,40 L11,25 M80,40 L69,25 M40,0 L40,6 M40,80 L40,68"/><rect width="80" height="80" stroke-opacity=".35"/></g></pattern></defs><rect width="100%" height="100%" fill="url(#pt-i)"/></svg>
  <svg class="pattern pat-u" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><defs><pattern id="pt-u" width="72" height="72" patternUnits="userSpaceOnUse"><g fill="none" stroke="#F4E9DD" stroke-width="1"><circle cx="28" cy="36" r="11"/><circle cx="44" cy="36" r="11"/><path d="M0,0 Q18,18 0,36 M72,36 Q54,54 72,72"/><circle cx="64" cy="8" r="2"/><circle cx="8" cy="64" r="2"/></g></pattern></defs><rect width="100%" height="100%" fill="url(#pt-u)"/></svg>
  <div class="glow a"></div><div class="glow b"></div>
  <div class="hwrap">
    <div class="pill-brand">${STAR}Aksara Digital</div>
    <h1 id="hTitle"></h1>
    <p id="hLead"></p>
    <div class="pill-privacy"><svg fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"/></svg>Privasi terjaga · Data kalian tersimpan di perangkat sendiri</div>
  </div>
  <svg class="arch" viewBox="0 0 1440 74" preserveAspectRatio="none" aria-hidden="true"><path d="M0,32 C360,82 1080,82 1440,32 L1440,74 L0,74 Z" fill="var(--bg)" style="fill:var(--bg)"/></svg>
</header>
<div class="stepper" id="stepper" hidden>
  <nav aria-label="Langkah penggunaan">
    <a href="#step1" data-step="step1" class="on"><b>1</b><span>Profil<i> Kami</i></span></a>
    <a href="#step2" data-step="step2"><b>2</b><span><i>Pilih </i>Topik</span></a>
    <a href="#step3" data-step="step3"><b>3</b><span><i>Salin </i>Prompt</span></a>
  </nav>
</div>
<main>
  <section class="card lock" id="lock" hidden style="margin-top:-40px;position:relative;z-index:5">
    <div class="lock-ic"><svg fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z"/></svg></div>
    <h2>Masukkan kode akses</h2>
    <p class="sub">Kode akses dikirim admin Aksara Digital setelah pesanan dibayar. Satu kode berlaku untuk maksimal 2 HP.</p>
    <form id="lockForm" autocomplete="off">
      <div class="field"><label for="kode">Kode akses</label>
        <input id="kode" placeholder="AKS-XXXX-XXXX" maxlength="13" autocapitalize="characters" spellcheck="false" required></div>
      <div class="status warn" id="lockMsg" hidden></div>
      <button class="btn primary" type="submit">Buka aplikasi</button>
    </form>
    <p class="help">Belum punya kode atau ada kendala? Hubungi admin toko tempat kakak membeli.</p>
  </section>
  <div class="card loading" id="loading" hidden style="margin-top:-40px;position:relative;z-index:5"><div class="status ok" style="margin:0">Memeriksa kode akses…</div></div>

  <div id="unlocked" hidden>
  <section class="sec" id="step1">
    <div class="eyebrow">1 · Profil kami</div>
    <div class="card" id="pCard" hidden>
      <div class="kid">
        <div class="avatar couple-av" id="cAv"></div>
        <div class="kid-info">
          <strong id="cName"></strong>
          <span id="cDate"></span><br>
          <span class="badge" id="cStage"></span>
        </div>
        <div class="kid-actions"><button class="btn ghost sm" id="cEdit" type="button">Ubah profil</button></div>
      </div>
    </div>
    <div class="card" id="pForm" hidden>
      <h2 id="pfTitle">Kenalan dulu dengan kalian</h2>
      <p class="sub">Data ini dipakai untuk menyesuaikan setiap prompt dan hanya tersimpan di perangkat ini.</p>
      <form id="pf" autocomplete="off">
        <div class="grid2">
          <div class="field"><label for="p_saya"><span>Nama panggilan kamu <i>*</i></span></label><input id="p_saya" required placeholder="mis. Sari"></div>
          <div class="field"><label for="p_jk"><span>Kamu adalah <i>*</i></span></label>
            <select id="p_jk" required><option value="">— pilih —</option><option value="wanita">Pengantin wanita (istri)</option><option value="pria">Pengantin pria (suami)</option></select></div>
          <div class="field"><label for="p_pasangan"><span>Nama panggilan pasangan <i>*</i></span></label><input id="p_pasangan" required placeholder="mis. Andi"></div>
          <div class="field"><label for="p_tgl"><span><span id="lblTgl"></span> <i>*</i></span><span class="age-pill" id="p_cd" hidden></span></label><input id="p_tgl" type="date" required>
            <div class="hint">Sudah menikah? Isi tanggal pernikahannya. Topik otomatis menyesuaikan.</div></div>
          <div class="field"><label for="p_panggil"><span>Kamu memanggil pasangan</span></label><select id="p_panggil"></select></div>
          <div class="field"><label for="p_kota"><span>Domisili <small>(kota)</small></span></label><input id="p_kota" placeholder="mis. Bandung"></div>
        </div>
        <div class="field divider"><span class="lbl"><span>Adat / konsep pernikahan <small>(boleh lebih dari satu)</small></span></span><div class="chips" id="p_adat"></div></div>
        <div class="field divider"><span class="lbl"><span>Karakter kamu</span><span class="count" id="p_ks_n"></span></span><div class="chips" id="p_ks"></div></div>
        <div class="field"><span class="lbl"><span>Karakter pasangan</span><span class="count" id="p_kp_n"></span></span><div class="chips" id="p_kp"></div></div>
        <div class="field divider"><span class="lbl"><span>Kondisi kalian <small>(opsional, boleh lebih dari satu)</small></span></span>
          <div class="chips" id="p_kondisi"></div>
          <input id="p_catatan" style="margin-top:14px" placeholder="Catatan tambahan, mis. pasangan bekerja di luar kota">
          <div class="hint">Opsional, tapi membuat saran AI jauh lebih pas.</div></div>
        <div class="field" id="agamaWrap"><label for="p_agama"><span>Agama / nilai keluarga <small>(opsional)</small></span></label><input id="p_agama" placeholder="mis. Katolik; keluarga besar sangat menjunjung adat"></div>
        <div class="actions">
          <button class="btn primary" type="submit">Simpan profil</button>
          <button class="btn ghost" type="button" id="pfCancel">Batal</button>
          <button class="btn ghost" type="button" id="pfDel" hidden>Hapus profil</button>
        </div>
      </form>
    </div>
  </section>

  <div id="app" hidden>
    <section class="sec" id="step2">
      <div class="eyebrow">2 · Pilih topik</div>
      <div class="card em">
        <h2>Apa yang sedang kalian butuhkan?</h2>
        <p class="sub">Topik sudah disesuaikan dengan tahap pernikahan kalian. Pilih satu agar prompt yang dihasilkan tepat sasaran.</p>
        <div class="stages" id="stages"></div>
        <div class="stage-note" id="stageNote"></div>
        <div class="tasks" id="tasks"></div>
      </div>
    </section>
    <section class="sec" id="step3">
      <div class="eyebrow">3 · Lengkapi &amp; salin prompt</div>
      <div class="card" id="pickFirst" style="text-align:center;color:var(--muted)">Pilih satu topik di atas, lalu prompt-nya akan tersusun di sini.</div>
      <div id="workArea" hidden>
        <div class="work">
          <div class="card em">
            <h2 id="tTitle"></h2>
            <p class="sub" id="tDesc"></p>
            <form id="form" autocomplete="off"></form>
            <div class="field divider"><span class="lbl"><span>Gaya jawaban yang diinginkan</span></span><div class="chips" id="o_gaya"></div></div>
            <details class="opt">
              <summary>Pengaturan jawaban</summary>
              <div class="grid2">
                <div class="field"><label for="o_panjang">Panjang jawaban</label>
                  <select id="o_panjang"><option value="sedang">Sedang</option><option value="singkat, langsung ke inti">Singkat</option><option value="detail dan lengkap">Detail</option></select></div>
                <div class="field"><label for="o_bahasa">Bahasa jawaban</label>
                  <select id="o_bahasa"><option>Bahasa Indonesia</option><option>Bahasa Jawa halus</option><option>Bahasa Sunda</option><option>Bahasa Inggris</option></select></div>
              </div>
              <div class="field"><label for="o_catatan">Catatan tambahan</label><input id="o_catatan" placeholder="opsional"></div>
              <label class="check" id="dalilWrap"><input type="checkbox" id="o_dalil" checked> Sertakan dalil Al-Qur'an / hadits beserta sumbernya</label>
              <label class="check"><input type="checkbox" id="o_tanya" checked> Minta AI bertanya dulu bila ada info penting yang kurang</label>
            </details>
          </div>
          <div class="card out">
            <h2>Prompt siap digunakan</h2>
            <p class="sub">Salin, lalu tempel (paste) ke aplikasi AI pilihan kalian.</p>
            <div class="status" id="status"></div>
            <div class="promptbox"><pre id="prompt"></pre></div>
            <div class="actions">
              <button class="btn primary" id="copy" type="button"><svg fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3"/></svg>Salin prompt</button>
              <div class="open-in"><small>Salin &amp; buka:</small>
                <button class="btn ghost sm" data-open="https://chatgpt.com/" type="button">ChatGPT ↗</button>
                <button class="btn ghost sm" data-open="https://gemini.google.com/app" type="button">Gemini ↗</button>
                <button class="btn ghost sm" data-open="https://claude.ai/new" type="button">Claude ↗</button>
              </div>
            </div>
            <div class="meta" id="meta"></div>
            <div class="tips" id="tips"></div>
          </div>
        </div>
      </div>
    </section>
  </div>
  <div class="access">Kode akses: <span id="kodeAktif"></span> · <button type="button" id="keluar">keluar dari perangkat ini</button></div>
  </div>
</main>
<footer><div class="f-brand">${STAR}<span id="fBrand"></span></div><p id="fNote"></p></footer>
<div class="toast" id="toast" role="status" aria-live="polite"><svg fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7"/></svg><span id="toastMsg"></span></div>`);

/* ===== Penyimpanan ===== */
const $=s=>document.querySelector(s);
const $$=s=>[...document.querySelectorAll(s)];
const STORE='aksara-teman-pengantin';
let db={profil:null,inputs:{}};
try{db=Object.assign(db,JSON.parse(localStorage.getItem(STORE))||{})}catch(e){}
const save=()=>{try{localStorage.setItem(STORE,JSON.stringify(db))}catch(e){}};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
let viewStage=null, curTask=null;

/* ===== Edisi ===== */
function chipsHTML(list,withIcon){return list.map(x=>withIcon?`<label><input type="checkbox" value="${esc(x[0])}"><span>${x[1]}</span>${esc(x[0])}</label>`:`<label><input type="checkbox" value="${esc(x)}">${esc(x)}</label>`).join('')}
function applyEdition(){
  const c=CFG[ED];
  document.documentElement.dataset.ed=ED;
  document.title=`${c.nama} — Asisten AI Calon Pengantin & Pengantin Baru`;
  $('#hTitle').textContent=c.nama; $('#hLead').innerHTML=c.lead;
  $('#fBrand').textContent='Aksara Digital — '+c.nama; $('#fNote').textContent=c.footer;
  $('#lblTgl').textContent=c.tgl; $('#tips').innerHTML=c.tips;
  $('#agamaWrap').hidden=ED==='i'; $('#dalilWrap').hidden=ED!=='i';
  $('#p_adat').innerHTML=chipsHTML(ADAT[ED]);
  $('#p_panggil').innerHTML=PANGGIL[ED].map(p=>`<option>${esc(p)}</option>`).join('');
}
$('#p_ks').innerHTML=chipsHTML(KARAKTER,true);
$('#p_kp').innerHTML=chipsHTML(KARAKTER,true);
$('#p_kondisi').innerHTML=chipsHTML(KONDISI);
applyEdition();

/* ===== Tanggal & tahap ===== */
const today=()=>{const n=new Date();return new Date(n.getFullYear(),n.getMonth(),n.getDate())};
const dayDiff=tgl=>Math.round((new Date(tgl+'T00:00:00')-today())/864e5); // positif = hari H masih di depan
const tglText=tgl=>{const d=new Date(tgl+'T00:00:00');return `${d.getDate()} ${BULAN[d.getMonth()]} ${d.getFullYear()}`};
function lamaMenikah(tgl){
  const b=new Date(tgl+'T00:00:00'), n=today();
  let m=(n.getFullYear()-b.getFullYear())*12+(n.getMonth()-b.getMonth()); if(n.getDate()<b.getDate()) m--;
  if(m<1){const d=-dayDiff(tgl);return d+' hari'}
  const y=Math.floor(m/12), r=m%12;
  return y?(r?`${y} tahun ${r} bulan`:`${y} tahun`):`${m} bulan`;
}
function statusText(tgl){
  const d=dayDiff(tgl);
  if(d>0) return `H-${d} menuju hari pernikahan`;
  if(d===0) return 'hari ini adalah hari pernikahan kami';
  return `sudah menikah ${lamaMenikah(tgl)}`;
}
function stageNow(tgl){
  const d=dayDiff(tgl);
  if(d>30) return 'persiapan';
  if(d>=-7) return 'hariH';
  if(d>=-365) return 'awal';
  return 'lanjut';
}
const sudahNikah=p=>dayDiff(p.tgl)<=0;
const peranOf=(p,diri)=>{const pria=(p.jk==='pria')===diri;const s=pria?'suami':'istri';return sudahNikah(p)?s:'calon '+s};

/* ===== Profil ===== */
const cnt=(box,out)=>{const n=$$(box+' input:checked').length;$(out).textContent=n?n+' dipilih':''};
$('#p_ks').addEventListener('change',()=>cnt('#p_ks','#p_ks_n'));
$('#p_kp').addEventListener('change',()=>cnt('#p_kp','#p_kp_n'));
const cdPill=()=>{const v=$('#p_tgl').value,p=$('#p_cd');p.hidden=!v;if(v)p.textContent=dayDiff(v)>0?'H-'+dayDiff(v):(dayDiff(v)===0?'Hari ini':'Menikah '+lamaMenikah(v))};
$('#p_tgl').addEventListener('input',cdPill);
const setChecks=(box,vals)=>$$(box+' input').forEach(i=>i.checked=!!vals&&vals.includes(i.value));
const getChecks=box=>$$(box+' input:checked').map(i=>i.value);

function showForm(){
  const p=db.profil;
  $('#pfTitle').textContent=p?'Ubah profil kami':'Kenalan dulu dengan kalian';
  $('#p_saya').value=p?.saya||''; $('#p_jk').value=p?.jk||''; $('#p_pasangan').value=p?.pasangan||'';
  $('#p_tgl').value=p?.tgl||''; $('#p_kota').value=p?.kota||''; $('#p_catatan').value=p?.catatan||''; $('#p_agama').value=p?.agama||'';
  if(p?.panggil&&PANGGIL[ED].includes(p.panggil)) $('#p_panggil').value=p.panggil;
  setChecks('#p_adat',p?.adat); setChecks('#p_ks',p?.ks); setChecks('#p_kp',p?.kp); setChecks('#p_kondisi',p?.kondisi);
  cnt('#p_ks','#p_ks_n'); cnt('#p_kp','#p_kp_n'); cdPill();
  $('#pfCancel').hidden=!p; $('#pfDel').hidden=!p;
  $('#pForm').hidden=false; $('#pCard').hidden=true; $('#app').hidden=true; $('#stepper').hidden=true;
  $('#p_saya').focus({preventScroll:true});
}
$('#pf').addEventListener('submit',e=>{
  e.preventDefault();
  db.profil={saya:$('#p_saya').value.trim(),jk:$('#p_jk').value,pasangan:$('#p_pasangan').value.trim(),tgl:$('#p_tgl').value,
    panggil:$('#p_panggil').value,kota:$('#p_kota').value.trim(),adat:getChecks('#p_adat'),ks:getChecks('#p_ks'),kp:getChecks('#p_kp'),
    kondisi:getChecks('#p_kondisi'),catatan:$('#p_catatan').value.trim(),agama:$('#p_agama').value.trim()};
  viewStage=null; save(); renderAll();
  toast('Profil tersimpan.');
});
$('#pfCancel').addEventListener('click',renderAll);
$('#pfDel').addEventListener('click',()=>{
  if(!confirm('Hapus profil kalian? Isian topik yang tersimpan ikut terhapus.'))return;
  db.profil=null; db.inputs={}; curTask=null; save(); renderAll();
});
$('#cEdit').addEventListener('click',showForm);

function renderAll(){
  $('#pForm').hidden=true;
  const p=db.profil;
  if(!p){showForm();return}
  $('#cAv').textContent=(p.saya.charAt(0)+p.pasangan.charAt(0)).toUpperCase();
  $('#cName').textContent=`${p.saya} & ${p.pasangan}`;
  const d=dayDiff(p.tgl);
  $('#cDate').textContent=`${CFG[ED].tgl}: ${tglText(p.tgl)} · ${d>0?'H-'+d:(d===0?'hari ini!':'menikah '+lamaMenikah(p.tgl))}`;
  const st=STAGES.find(s=>s.id===stageNow(p.tgl));
  $('#cStage').textContent=`${st.ico} Tahap ${st.name}`;
  $('#pCard').hidden=false; $('#app').hidden=false; $('#stepper').hidden=false;
  if(!viewStage) viewStage=st.id;
  renderStages(); renderTasks();
  if(curTask){const t=TOPICS[curTask.stage]?.find(x=>x.id===curTask.t.id);if(t)openTask(curTask.stage,t,false);else curTask=null}
  if(!curTask){$('#workArea').hidden=true;$('#pickFirst').hidden=false}
}

/* ===== Tahap & topik ===== */
function renderStages(){
  const now=stageNow(db.profil.tgl);
  $('#stages').innerHTML=STAGES.filter(s=>TOPICS[s.id]?.length).map(s=>`<button class="stage" type="button" data-s="${s.id}" aria-pressed="${s.id===viewStage}"><b>${s.ico} ${s.name}${s.id===now?'<span class="now">tahap kalian</span>':''}</b><small>${s.range} · ${TOPICS[s.id].length} topik</small></button>`).join('');
  const on=$('#stages [aria-pressed="true"]'), bar=$('#stages');
  if(on) bar.scrollLeft=on.offsetLeft-bar.offsetLeft-(bar.clientWidth-on.offsetWidth)/2;
  const s=STAGES.find(x=>x.id===viewStage);
  $('#stageNote').innerHTML=s.note[ED]+(s.waktu&&s.id!==now?' <br><i>Catatan: tahap ini berbeda dari tahap pernikahan kalian saat ini. Prompt tetap memakai tanggal sebenarnya.</i>':'');
}
function renderTasks(){
  $('#tasks').innerHTML=TOPICS[viewStage].map(t=>`<button class="task" type="button" data-t="${t.id}" aria-pressed="${curTask?.t.id===t.id}"><span class="ic">${t.ic}</span><div><strong>${esc(t.t)}</strong><span class="d">${esc(t.d)}</span></div><span class="tick">${TICK}</span></button>`).join('');
}
$('#stages').addEventListener('click',e=>{const b=e.target.closest('[data-s]');if(!b)return;viewStage=b.dataset.s;renderStages();renderTasks()});
$('#tasks').addEventListener('click',e=>{const b=e.target.closest('[data-t]');if(!b)return;openTask(viewStage,TOPICS[viewStage].find(t=>t.id===b.dataset.t),true)});

function fieldHTML(f,val){
  const id='f_'+f.k, req=f.r?' <i>*</i>':'';
  let input;
  if(f.type==='a') input=`<textarea id="${id}" placeholder="${esc(f.p||'')}">${esc(val)}</textarea>`;
  else if(f.type==='s') input=`<select id="${id}"><option value="">— pilih —</option>${f.o.map(o=>`<option${o===val?' selected':''}>${esc(o)}</option>`).join('')}</select>`;
  else input=`<input id="${id}" placeholder="${esc(f.p||'')}" value="${esc(val)}">`;
  return `<div class="field"><label for="${id}">${esc(f.l)}${req}</label>${input}</div>`;
}
function openTask(stage,t,scroll){
  curTask={stage,t};
  const v=db.inputs[t.id]||{};
  $('#tTitle').textContent=t.ic+' '+t.t; $('#tDesc').textContent=t.d;
  $('#form').innerHTML=t.f.map(f=>fieldHTML(f,v[f.k]||'')).join('');
  $('#workArea').hidden=false; $('#pickFirst').hidden=true; renderTasks(); build();
  if(scroll) $('#step3').scrollIntoView({behavior:'smooth',block:'start'});
}

/* ===== Penyusun prompt ===== */
const fill=(s,v)=>s.replace(/\{(\w+)\}/g,(m,k)=>v[k]??'');
const has=(s,v)=>(s.match(/\{(\w+)\}/g)||[]).every(m=>v[m.slice(1,-1)]);
function build(){
  if(!curTask) return;
  const t=curTask.t, p=db.profil;
  const inp={}; t.f.forEach(f=>inp[f.k]=($('#f_'+f.k).value||'').trim());
  db.inputs[t.id]=inp; save();
  const adat=(p.adat||[]).join(' & ');
  const v=Object.assign({},inp,{saya:p.saya,pasangan:p.pasangan,peran:peranOf(p,true),peranP:peranOf(p,false),panggil:p.panggil,status:statusText(p.tgl),adat,kota:p.kota});

  const about=[`- Saya: ${p.saya} (${v.peran}). Pasangan saya: ${p.pasangan} (${v.peranP}).`,
    `- ${CFG[ED].tgl}: ${tglText(p.tgl)} (${v.status}).`];
  if(p.kota) about.push(`- Domisili: ${p.kota}.`);
  if(adat) about.push(`- Adat/konsep pernikahan: ${adat}.`);
  if(p.ks?.length) about.push(`- Karakter saya: ${p.ks.join(', ')}.`);
  if(p.kp?.length) about.push(`- Karakter ${p.pasangan}: ${p.kp.join(', ')}.`);
  const kon=[...(p.kondisi||[])]; if(p.catatan) kon.push(p.catatan);
  if(kon.length) about.push(`- Kondisi kami: ${kon.join('; ')}.`);
  if(ED==='u'&&p.agama) about.push(`- Agama/nilai keluarga: ${p.agama}.`);
  about.push(p.panggil==='nama saja'?`- Saya memanggil pasangan dengan namanya, ${p.pasangan}.`:`- Saya memanggil pasangan "${p.panggil}". Bila memberi contoh kalimat untuk diucapkan ke pasangan, gunakan panggilan ini.`);
  if(p.panggil==='nama saja') v.panggil=p.pasangan;

  const ctx=t.ctx.filter(l=>has(l,v)).map(l=>'- '+fill(l,v));
  const task=[].concat(t.task).filter((l,i)=>i===0||has(l,v)).map(l=>fill(l,v)).join(' ');
  const rules=t.rules.filter(l=>has(l,v)).map(l=>'- '+fill(l,v));
  if(ED==='i'){
    rules.push('- Padukan tuntunan Islam (Al-Qur\'an dan Sunnah) dengan ilmu yang relevan (psikologi, kesehatan, keuangan); sampaikan dengan lembut, adil kepada suami dan istri, dan tidak menghakimi.');
    if($('#o_dalil').checked) rules.push('- Bila menyebut ayat atau hadits, cantumkan sumbernya (nama surat & nomor ayat, atau perawi hadits). Gunakan hanya dalil yang shahih dan dikenal luas. Jangan mengarang dalil; bila ragu, katakan terus terang dan sarankan bertanya kepada ustadz/ustadzah.');
    else rules.push('- Tidak perlu mencantumkan dalil panjang; cukup sebutkan nilai Islaminya secara singkat.');
  }else{
    rules.push(p.agama?`- Hormati agama dan nilai yang kami anut (${p.agama}); jangan memaksakan sudut pandang tertentu.`:'- Gunakan sudut pandang yang netral dan bisa diterima berbagai latar belakang agama dan budaya.');
  }
  rules.push('- Bila menyangkut hukum, kesehatan, atau keputusan keuangan yang berisiko, sarankan berkonsultasi dengan ahlinya.');
  const g=GAYA.find(x=>x[0]===db.gaya); if(g) rules.push(`- Gaya jawaban: ${g[1]}.`);
  rules.push(`- Jawab dalam ${$('#o_bahasa').value}. Panjang jawaban: ${$('#o_panjang').value}.`);
  const cat=$('#o_catatan').value.trim(); if(cat) rules.push('- '+cat);
  if($('#o_tanya').checked) rules.push('- Jika ada informasi penting yang kurang, ajukan maksimal 3 pertanyaan singkat terlebih dahulu sebelum menjawab.');

  const parts=['# PERAN','Kamu adalah '+t.role+'. '+CFG[ED].intro,'','# TENTANG KAMI',...about];
  if(ctx.length) parts.push('','# SITUASI',...ctx);
  parts.push('','# TUGAS',task,'','# ATURAN',...rules,'','# FORMAT JAWABAN',t.out);
  const text=parts.join('\n');
  $('#prompt').textContent=text;

  const miss=t.f.filter(f=>f.r&&!inp[f.k]).map(f=>f.l);
  const st=$('#status');
  if(miss.length){st.className='status warn';st.textContent='Lengkapi dulu: '+miss.join(', ')+'.'}
  else{st.className='status ok';st.textContent='Prompt siap disalin.'}
  $('#meta').textContent=`${text.split(/\s+/).length} kata · ${t.t}`;
}
$('#form').addEventListener('input',build);
$$('.opt select,.opt input').forEach(el=>el.addEventListener('input',build));

/* ===== Gaya jawaban ===== */
if(!db.gaya) db.gaya=GAYA[0][0];
function renderGaya(){$('#o_gaya').innerHTML=GAYA.map(([g])=>`<button type="button" class="chip square" aria-pressed="${g===db.gaya}" data-g="${esc(g)}">${esc(g)}</button>`).join('')}
renderGaya();
$('#o_gaya').addEventListener('click',e=>{const b=e.target.closest('[data-g]');if(!b)return;db.gaya=b.dataset.g;save();renderGaya();build()});

/* ===== Stepper ===== */
const stepLinks=$$('#stepper a');
if('IntersectionObserver' in window){
  const io=new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting)stepLinks.forEach(a=>a.classList.toggle('on',a.dataset.step===en.target.id))}),{rootMargin:'-35% 0px -55% 0px'});
  ['step1','step2','step3'].forEach(id=>io.observe(document.getElementById(id)));
}

/* ===== Salin ===== */
function toast(msg){const e=$('#toast');$('#toastMsg').textContent=msg;e.classList.add('show');clearTimeout(e._t);e._t=setTimeout(()=>e.classList.remove('show'),2400)}
async function copy(){
  const text=$('#prompt').textContent;
  try{await navigator.clipboard.writeText(text)}
  catch(e){const ta=document.createElement('textarea');ta.value=text;document.body.appendChild(ta);ta.select();document.execCommand('copy');ta.remove()}
  toast('Prompt tersalin. Tempel di kolom chat AI.');
}
$('#copy').addEventListener('click',copy);
$$('[data-open]').forEach(b=>b.addEventListener('click',async()=>{await copy();window.open(b.dataset.open,'_blank','noopener')}));

/* ===== Kode akses ===== */
// Satu ID per HP untuk semua produk AI Aksara (satu origin), agar bundel tidak cepat kena batas perangkat.
const DEV_KEY='aksara-produk-ai-perangkat', DEV_LAMA=['aksara-teman-parenting-perangkat','aksara-teman-pengantin-perangkat'];
function deviceId(){
  let id=localStorage.getItem(DEV_KEY)||DEV_LAMA.map(k=>localStorage.getItem(k)).find(Boolean);
  if(id) localStorage.setItem(DEV_KEY,id);
  if(!id){id=(crypto.randomUUID?crypto.randomUUID():Date.now().toString(36)+'-'+Math.random().toString(36).slice(2,12));localStorage.setItem(DEV_KEY,id)}
  return id;
}
function showLock(msg,kode){
  $('#unlocked').hidden=true; $('#loading').hidden=true; $('#lock').hidden=false; $('#stepper').hidden=true;
  if(kode) $('#kode').value=kode;
  $('#lockMsg').hidden=!msg; $('#lockMsg').textContent=msg||'';
}
async function cobaKode(kode,auto,sudahPindah){
  $('#lock').hidden=true; $('#loading').hidden=false; $('#stepper').hidden=true;
  try{
    const url=API_URL+'?aksi=masuk&produk='+CFG[ED].produk+'&kode='+encodeURIComponent(kode)+'&perangkat='+encodeURIComponent(deviceId());
    const res=await (await fetch(url)).json();
    const lain=ED==='i'?'u':'i';
    if(res.salahProduk&&!sudahPindah&&(res.akses||[]).includes(CFG[lain].produk)){ED=lain;applyEdition();return cobaKode(kode,auto,true)}
    if(res.ok){
      TOPICS=res.topik; db.kode=kode; save();
      const pindah=!!sudahPindah;
      $('#loading').hidden=true; $('#unlocked').hidden=false; $('#kodeAktif').textContent=kode;
      renderAll();
      if(pindah) toast(`Kode ini untuk edisi ${ED==='i'?'Islami':'Umum'}. Tampilan sudah disesuaikan.`);
      else if(!auto) toast('Kode diterima. Selamat datang!');
      return;
    }
    if(res.tolak&&auto){db.kode=null;save()}
    showLock(res.pesan,kode);
  }catch(e){
    showLock('Gagal terhubung ke server. Periksa koneksi internet lalu coba lagi.',kode);
  }
}
$('#kode').addEventListener('input',e=>{
  const raw=e.target.value.toUpperCase().replace(/[^A-Z0-9]/g,'');
  let pre='AKS', body=raw;
  if(/^(AKS|TPI|PGN|PGI)/.test(raw)){pre=raw.slice(0,3);body=raw.slice(3)}
  else if(/^(A|AK|T|TP|P|PG)$/.test(raw)){e.target.value=raw;return}
  const parts=[pre,body.slice(0,4),body.slice(4,8)].filter(Boolean);
  e.target.value=raw?parts.join('-'):'';
});
$('#lockForm').addEventListener('submit',e=>{
  e.preventDefault();
  const k=$('#kode').value.trim().toUpperCase();
  if(!/^[A-Z]{3}-[A-Z0-9]{4}-[A-Z0-9]{4}$/.test(k)){showLock('Kode terdiri dari 8 huruf/angka, contoh: AKS-AB12-CD34',k);return}
  cobaKode(k,false);
});
$('#keluar').addEventListener('click',()=>{
  if(!confirm('Keluar dari perangkat ini? Profil tetap tersimpan. Untuk masuk lagi, kode akses perlu dimasukkan ulang.'))return;
  db.kode=null; save(); TOPICS=null; curTask=null; showLock('');
});

if(!API_URL) showLock('Aplikasi belum terhubung ke server kode akses.');
else if(db.kode) cobaKode(db.kode,true);
else showLock('');
})();
