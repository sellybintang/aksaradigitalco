/* Teman Guru — Aksara Digital
   Asisten penyusun prompt AI untuk guru Kurikulum Merdeka, 4 edisi per jenjang
   (guru-paud, guru-sd, guru-smp, guru-sma). Satu link untuk semua edisi: server mengirim edisi yang dimiliki kode.
   Kode akses & isi topik dari server gabungan produk AI Aksara (produk-ai/server-kode). */
(function(){
'use strict';

/* URL Web App server gabungan (produk-ai/server-kode/PANDUAN-PASANG.md) */
let API_URL='https://script.google.com/macros/s/AKfycbz8sYxiMBdRqykggxPle4VE9pa66n0aGj19ybglmuHviHaE-Ugs_gBb0anXIZnqyL1m/exec';
if(/^(localhost|127\.0\.0\.1)$/.test(location.hostname)&&localStorage.getItem('dev-api')) API_URL=localStorage.getItem('dev-api');

const PRODUK='guru', NAMA='Teman Guru';

// Edisi -> jenjang & kelas. Edisi aktif ditentukan dari jenjang di profil.
const EDISI={
 'guru-paud':{label:'PAUD/TK',jenjang:{'PAUD/TK/RA':['KB / Daycare (2–4 tahun)','Kelompok A (4–5 tahun)','Kelompok B (5–6 tahun)']}},
 'guru-sd':{label:'SD',jenjang:{'SD/MI':['Kelas 1','Kelas 2','Kelas 3','Kelas 4','Kelas 5','Kelas 6']}},
 'guru-smp':{label:'SMP',jenjang:{'SMP/MTs':['Kelas 7','Kelas 8','Kelas 9']}},
 'guru-sma':{label:'SMA/SMK',jenjang:{'SMA/MA':['Kelas 10','Kelas 11','Kelas 12'],'SMK/MAK':['Kelas 10','Kelas 11','Kelas 12']}}
};
let MILIK=[], TOPIK_EDISI={};
const edisiDari=j=>Object.keys(EDISI).find(e=>EDISI[e].jenjang[j]);
const jenjangMilik=()=>Object.assign({},...MILIK.map(e=>EDISI[e].jenjang));
const isPaud=j=>edisiDari(j)==='guru-paud';
const PERAN=['Guru kelas','Guru mapel','Wali kelas','Guru BK','Guru pendamping khusus','Wakasek kurikulum','Kepala sekolah'];
const PERAN_PAUD=['Guru kelas','Guru pendamping','Guru sentra','Kepala sekolah PAUD'];
const KONDISI=['Kelas besar (lebih dari 32 siswa)','Kemampuan siswa sangat beragam','Ada siswa berkebutuhan khusus','Banyak siswa kurang motivasi','Fasilitas terbatas','Ada proyektor/TV','Siswa boleh pakai HP','Internet terbatas','Sekolah di desa / daerah 3T','Sekolah di kota besar'];
const KURIKULUM=['Kurikulum Merdeka (dengan pembelajaran mendalam)','Kurikulum Merdeka','Kurikulum 2013 (masa transisi)'];
const GAYA=[['Praktis & Siap Pakai','praktis dan siap pakai, langsung ke dokumen atau contoh yang bisa saya gunakan'],['Rinci & Lengkap','rinci dan lengkap, dengan penjelasan alasan di balik setiap saran'],['Santai & Akrab','santai dan akrab seperti rekan sesama guru, tetap rapi']];

const STAGES=[
 {id:'perencanaan',name:'Perencanaan',ico:'📘',note:'<b>Merencanakan pembelajaran.</b> Modul ajar, analisis CP–TP–ATP, prota-promes, diferensiasi, kokurikuler, dan LKPD.'},
 {id:'bermain',name:'Main & Sentra',ico:'🧱',note:'<b>Khusus PAUD: belajar lewat bermain.</b> Rencana sentra dengan 4 pijakan, topik dari minat anak, loose parts, lagu dan tepuk, dongeng, motorik, literasi-numerasi awal, rutinitas, dan kegiatan luar kelas.'},
 {id:'dasar',name:'Literasi & Numerasi',ico:'🔤',note:'<b>Khusus SD: fondasi belajar.</b> Membaca permulaan, pemahaman bacaan, numerasi kontekstual, 7 Kebiasaan Anak Indonesia Hebat, dan koding unplugged.'},
 {id:'pembelajaran',name:'Di Kelas',ico:'💡',note:'<b>Membuat kelas hidup.</b> Ide kegiatan aktif, pembuka pelajaran, penjelasan konsep, permainan, media, dan manajemen kelas.'},
 {id:'asesmen',name:'Asesmen',ico:'✍️',note:'<b>Mengukur dan memperbaiki.</b> Asesmen diagnostik, bank soal, kisi-kisi sumatif, rubrik, formatif, remedial, dan pengayaan.'},
 {id:'rapor',name:'Rapor',ico:'📗',note:'<b>Musim rapor jadi lebih ringan.</b> Deskripsi capaian dan catatan wali kelas untuk banyak siswa sekaligus. Tulis inisial siswa saja bila tidak ingin nama lengkap dikirim ke AI.'},
 {id:'siswa',name:'Wali Kelas & Siswa',ico:'🧩',note:'<b>Mendampingi siswa.</b> Perilaku menantang, motivasi, kelas inklusif, perundungan, dan coaching. Gunakan inisial agar privasi siswa terjaga.'},
 {id:'remaja',name:'Remaja & Karakter',ico:'🌗',note:'<b>Khusus SMP: mendampingi remaja.</b> Pubertas, gawai dan keamanan digital (termasuk judi online dan pinjol), pergaulan, dan cara belajar efektif. Gunakan inisial agar privasi siswa terjaga.'},
 {id:'karier',name:'Karier & Kampus',ico:'🎓',note:'<b>Khusus SMA/SMK: menyiapkan masa depan.</b> Bimbingan SNBP/SNBT dan beasiswa, minat-bakat, mapel pilihan, surat rekomendasi, karya tulis, serta PKL, uji kompetensi, dan teaching factory untuk SMK.'},
 {id:'komunikasi',name:'Komunikasi',ico:'📱',note:'<b>Berkomunikasi dengan orang tua dan warga sekolah.</b> Pesan grup, surat edaran, amanat upacara, sambutan, dan pertemuan orang tua.'},
 {id:'administrasi',name:'Administrasi',ico:'📈',note:'<b>Administrasi dan pengembangan diri.</b> Refleksi mengajar, laporan kinerja, praktik baik, dan PTK.'},
 {id:'umum',name:'Kapan Saja',ico:'💭',note:'<b>Bisa dipakai kapan saja.</b> Semua prompt otomatis menyesuaikan profil mengajar Bapak/Ibu.'}
];
// Kelompok yang disorot sesuai musim di kalender sekolah.
function musimNow(){
  const m=new Date().getMonth();
  if(m===10||m===11||m===4||m===5) return {id:'rapor',label:'musim rapor'};
  if(m===6||m===0) return {id:'perencanaan',label:'awal semester'};
  return {id:'pembelajaran',label:'masa pembelajaran'};
}

const NOTE_PAUD={
 perencanaan:'<b>Merencanakan pembelajaran PAUD.</b> Modul ajar berbasis bermain, analisis CP Fase Fondasi, prota-prosem, diferensiasi, dan projek sederhana.',
 pembelajaran:'<b>Membuat hari di kelas menyenangkan.</b> Ide kegiatan main, circle time, permainan, media konkret, dan pengelolaan kelas.',
 asesmen:'<b>Asesmen autentik tanpa tes.</b> Asesmen awal, catatan anekdot, foto berseri, ceklis perkembangan, dan rubrik pengamatan.',
 rapor:'<b>Musim rapor PAUD jadi lebih ringan.</b> Narasi laporan perkembangan per elemen untuk banyak anak sekaligus. Tulis inisial anak saja bila tidak ingin nama lengkap dikirim ke AI.',
 siswa:'<b>Mendampingi anak.</b> Perilaku menantang, adaptasi dan sulit berpisah, kebutuhan khusus, pantauan tumbuh kembang, dan transisi ke SD.'
};
const NAMA_PAUD={rapor:'Laporan Perkembangan',siswa:'Anak & Kelas'};
const stageName=s=>(isPaud(db.profil?.jenjang)&&NAMA_PAUD[s.id])||s.name;
const stageNote=s=>(isPaud(db.profil?.jenjang)&&NOTE_PAUD[s.id])||s.note;

// Perintah lanjutan: disalin untuk dikirim setelah AI menjawab.
const LANJUT={
 _:['Buat versi yang lebih singkat dan padat.','Ubah jawabanmu menjadi tabel yang rapi.','Buat versi untuk kelas/kelompok lain dengan tingkat kesulitan berbeda.','Periksa ulang jawabanmu: adakah fakta, hitungan, atau istilah yang keliru? Perbaiki bila ada.'],
 perencanaan:['Lengkapi dengan LKPD atau lembar kegiatan untuk pertemuan pertama.','Tambahkan versi diferensiasi untuk siswa yang butuh bantuan dan yang sudah mahir.','Ubah menjadi format dokumen siap cetak dengan kop dan identitas yang bisa saya isi.'],
 bermain:['Tambahkan 3 variasi main untuk anak yang sudah mahir.','Buatkan daftar alat dan bahan yang bisa disiapkan orang tua di rumah.','Tuliskan hal yang perlu saya amati untuk asesmen dari kegiatan ini.'],
 dasar:['Buatkan versi yang lebih mudah untuk siswa yang belum lancar.','Tambahkan permainan singkat 5 menit untuk mengulang materi ini.','Buatkan pesan singkat untuk orang tua agar bisa berlatih di rumah.'],
 pembelajaran:['Tambahkan contoh kalimat guru untuk setiap langkah.','Buat versi tanpa proyektor, hanya papan tulis.','Tambahkan 3 pertanyaan cek pemahaman di akhir.'],
 asesmen:['Tambah 5 soal lagi dengan tingkat kesulitan lebih tinggi.','Buatkan versi soal yang setara (paket B) untuk mencegah menyontek.','Buatkan analisis butir soal sederhana yang bisa saya isi setelah ujian.'],
 rapor:['Lanjutkan untuk siswa berikutnya dengan pola kalimat yang sama.','Variasikan kalimatnya agar tidak ada yang mirip satu sama lain.','Buat semua deskripsi lebih singkat, maksimal 2 kalimat.'],
 siswa:['Buatkan contoh percakapan lanjutan bila siswa menolak atau diam saja.','Buatkan catatan dokumentasi kejadian yang rapi untuk arsip guru/BK.','Buatkan pesan untuk orang tua tentang hal ini.'],
 remaja:['Buatkan poster kampanye singkat untuk mading sekolah.','Buatkan kuis refleksi 5 pertanyaan untuk siswa.','Buatkan pesan untuk orang tua agar mendampingi di rumah.'],
 karier:['Buatkan lembar kerja yang bisa langsung diisi siswa.','Buatkan jadwal bimbingan per bulan sampai kelulusan.','Buatkan pesan untuk orang tua tentang hal ini.'],
 komunikasi:['Buat versi yang lebih singkat untuk dikirim di grup.','Buat versi yang lebih formal.','Terjemahkan ke Bahasa Inggris.'],
 administrasi:['Rapikan menjadi format laporan resmi dengan judul dan subjudul.','Tambahkan daftar bukti dukung yang perlu saya lampirkan.']
};

let TOPICS=null;

/* ===== Kerangka halaman ===== */
const STAR='<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l2.4 6.6L21 11l-6.6 2.4L12 20l-2.4-6.6L3 11l6.6-2.4z"/></svg>';
const TICK='<svg fill="none" stroke="currentColor" stroke-width="3" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7"/></svg>';
document.body.insertAdjacentHTML('afterbegin',`
<header>
  <svg class="pattern" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><defs><pattern id="pt-g" width="64" height="64" patternUnits="userSpaceOnUse"><g fill="none" stroke="#FBEFD6" stroke-width="1"><path d="M0,16 H64 M0,32 H64 M0,48 H64" stroke-opacity=".45"/><path d="M12,0 V64" stroke-opacity=".7"/><path d="M38,40 l14,-14 l4,4 l-14,14 l-5,1 z"/><circle cx="24" cy="22" r="3"/></g></pattern></defs><rect width="100%" height="100%" fill="url(#pt-g)"/></svg>
  <div class="glow a"></div><div class="glow b"></div>
  <div class="hwrap">
    <div class="pill-brand">${STAR}Aksara Digital</div>
    <h1>Teman Guru</h1>
    <div class="ed-badges" id="edBadges"></div>
    <p>Asisten AI untuk guru Kurikulum Merdeka, disusun khusus per jenjang. Isi profil mengajar sekali saja, pilih kebutuhan dari modul ajar sampai rapor, lalu salin prompt yang sudah disesuaikan ke ChatGPT, Gemini, atau Claude.</p>
    <div class="pill-privacy"><svg fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"/></svg>Privasi terjaga · Data tersimpan di perangkat sendiri</div>
  </div>
  <svg class="arch" viewBox="0 0 1440 74" preserveAspectRatio="none" aria-hidden="true"><path d="M0,32 C360,82 1080,82 1440,32 L1440,74 L0,74 Z" fill="var(--bg)" style="fill:var(--bg)"/></svg>
</header>
<div class="stepper" id="stepper" hidden>
  <nav aria-label="Langkah penggunaan">
    <a href="#step1" data-step="step1" class="on"><b>1</b><span>Profil<i> Mengajar</i></span></a>
    <a href="#step2" data-step="step2"><b>2</b><span><i>Pilih </i>Kebutuhan</span></a>
    <a href="#step3" data-step="step3"><b>3</b><span><i>Salin </i>Prompt</span></a>
  </nav>
</div>
<main>
  <section class="card lock" id="lock" hidden style="margin-top:-40px;position:relative;z-index:5">
    <div class="lock-ic"><svg fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z"/></svg></div>
    <h2>Masukkan kode akses</h2>
    <p class="sub">Kode akses dikirim admin Aksara Digital setelah pesanan dibayar. Satu kode berlaku untuk maksimal 2 perangkat.</p>
    <form id="lockForm" autocomplete="off">
      <div class="field"><label for="kode">Kode akses</label>
        <input id="kode" placeholder="AKS-XXXX-XXXX" maxlength="13" autocapitalize="characters" spellcheck="false" required></div>
      <div class="status warn" id="lockMsg" hidden></div>
      <button class="btn primary" type="submit">Buka aplikasi</button>
    </form>
    <p class="help">Belum punya kode atau ada kendala? Hubungi admin toko tempat Bapak/Ibu membeli.</p>
  </section>
  <div class="card loading" id="loading" hidden style="margin-top:-40px;position:relative;z-index:5"><div class="status ok" style="margin:0">Memeriksa kode akses…</div></div>

  <div id="unlocked" hidden>
  <section class="sec" id="step1">
    <div class="eyebrow">1 · Profil mengajar</div>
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
      <h2 id="pfTitle">Kenalan dulu, Bapak/Ibu Guru</h2>
      <p class="sub">Data ini dipakai untuk menyesuaikan setiap prompt dan hanya tersimpan di perangkat ini.</p>
      <form id="pf" autocomplete="off">
        <div class="grid2">
          <div class="field"><label for="p_nama"><span>Nama Bapak/Ibu <i>*</i></span></label><input id="p_nama" required placeholder="mis. Bu Rina"></div>
          <div class="field"><label for="p_mapel"><span id="p_mapel_l">Mata pelajaran <i>*</i></span></label><input id="p_mapel" required placeholder="mis. Matematika; atau Guru kelas"></div>
          <div class="field"><label for="p_jenjang"><span>Jenjang <i>*</i></span></label>
            <select id="p_jenjang" required><option value="">— pilih —</option></select></div>
          <div class="field"><label for="p_kelas"><span>Kelas yang diajar <i>*</i></span><span class="age-pill" id="p_fase" hidden></span></label>
            <select id="p_kelas" required><option value="">— pilih jenjang dulu —</option></select>
            <div class="hint">Mengajar beberapa kelas? Pilih yang paling sering. Kelas lain bisa disebut di isian topik.</div></div>
          <div class="field"><label for="p_kurikulum"><span>Kurikulum</span></label><select id="p_kurikulum"></select></div>
          <div class="field"><label for="p_jumlah"><span>Jumlah siswa per kelas</span></label><input id="p_jumlah" inputmode="numeric" placeholder="mis. 28"></div>
          <div class="field"><label for="p_sekolah"><span>Nama sekolah <small>(opsional)</small></span></label><input id="p_sekolah" placeholder="mis. SD Negeri 2 Sukamaju"></div>
          <div class="field"><label for="p_kota"><span>Kota / kabupaten</span></label><input id="p_kota" placeholder="mis. Garut"></div>
        </div>
        <div class="field divider"><span class="lbl"><span>Peran di sekolah <small>(boleh lebih dari satu)</small></span></span><div class="chips" id="p_peran"></div></div>
        <div class="field divider"><span class="lbl"><span>Kondisi kelas &amp; sekolah <small>(opsional)</small></span><span class="count" id="p_kondisi_n"></span></span>
          <div class="chips" id="p_kondisi"></div>
          <input id="p_catatan" style="margin-top:14px" placeholder="Catatan tambahan, mis. sekolah berbasis pesantren; siswa mayoritas anak nelayan">
          <div class="hint">Opsional, tapi membuat saran AI jauh lebih pas dengan kelas Bapak/Ibu.</div></div>
        <div class="field divider"><label for="p_siswa"><span><span id="p_siswa_l">Daftar siswa</span> <small>(opsional, satu nama per baris)</small></span></label>
          <textarea id="p_siswa" rows="4" placeholder="mis.
Ani
Bima
C. R."></textarea>
          <div class="hint">Dipakai untuk mengisi data rapor dan catatan dengan sekali tekan. Cukup inisial atau nama panggilan; daftar ini hanya tersimpan di perangkat ini.</div></div>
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
      <div class="eyebrow">2 · Pilih kebutuhan</div>
      <div class="card em">
        <h2>Apa yang sedang Bapak/Ibu kerjakan?</h2>
        <p class="sub">Pilih kelompok, lalu satu topik. Prompt otomatis menyesuaikan jenjang, kelas, fase, dan mata pelajaran Bapak/Ibu.</p>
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
                  <select id="o_bahasa"><option>Bahasa Indonesia</option><option>Bahasa Inggris</option><option>Bahasa Indonesia dan Inggris (bilingual)</option><option>Bahasa Jawa</option><option>Bahasa Sunda</option></select></div>
              </div>
              <div class="field"><label for="o_catatan">Catatan tambahan</label><input id="o_catatan" placeholder="opsional, mis. buat dalam bentuk tabel"></div>
              <label class="check"><input type="checkbox" id="o_tanya" checked> Minta AI bertanya dulu bila ada info penting yang kurang</label>
            </details>
          </div>
          <div class="card out">
            <h2>Prompt siap digunakan</h2>
            <p class="sub">Salin, lalu tempel (paste) ke aplikasi AI pilihan Bapak/Ibu.</p>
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
            <div class="lanjut"><b>Perintah lanjutan</b><span>Setelah AI menjawab, tekan untuk menyalin perintah berikut lalu kirim di chat yang sama.</span><div class="chips" id="lanjut"></div></div>
            <div class="tips"><b>Penting:</b> selalu periksa kembali fakta, hitungan, dan kunci jawaban dari AI sebelum dipakai di kelas.</div>
          </div>
        </div>
      </div>
    </section>
  </div>
  <div class="access">Kode akses: <span id="kodeAktif"></span> · <button type="button" id="keluar">keluar dari perangkat ini</button></div>
  </div>
</main>
<footer><div class="f-brand">${STAR}<span>Aksara Digital — Teman Guru</span></div><p>Prompt ini membantu menyusun pertanyaan ke AI. Hasil AI tetap perlu diperiksa guru, dan aturan resmi mengikuti ketentuan Kemendikdasmen serta sekolah masing-masing.</p></footer>
<div class="toast" id="toast" role="status" aria-live="polite"><svg fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7"/></svg><span id="toastMsg"></span></div>`);

/* ===== Penyimpanan ===== */
const $=s=>document.querySelector(s);
const $$=s=>[...document.querySelectorAll(s)];
const STORE='aksara-teman-guru';
let db={profil:null,inputs:{}};
try{db=Object.assign(db,JSON.parse(localStorage.getItem(STORE))||{})}catch(e){}
const save=()=>{try{localStorage.setItem(STORE,JSON.stringify(db))}catch(e){}};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
let viewStage=null, curTask=null;

/* ===== Fase Kurikulum Merdeka ===== */
function faseOf(jenjang,kelas){
  if(!jenjang||!kelas) return '';
  if(isPaud(jenjang)) return 'Fase Fondasi';
  const n=parseInt(kelas.replace(/\D/g,''),10);
  if(n<=2) return 'Fase A'; if(n<=4) return 'Fase B'; if(n<=6) return 'Fase C';
  if(n<=9) return 'Fase D'; if(n===10) return 'Fase E'; return 'Fase F';
}
const kelasText=(p)=>isPaud(p.jenjang)?`${p.jenjang} ${p.kelas}`:`${p.kelas} ${p.jenjang}`;

/* ===== Profil ===== */
function chipsHTML(list){return list.map(x=>`<label><input type="checkbox" value="${esc(x)}">${esc(x)}</label>`).join('')}
function isiJenjang(){
  $('#p_jenjang').innerHTML='<option value="">— pilih —</option>'+Object.keys(jenjangMilik()).map(j=>`<option>${esc(j)}</option>`).join('');
}
$('#p_kurikulum').innerHTML=KURIKULUM.map(k=>`<option>${esc(k)}</option>`).join('');
function sesuaikanJenjang(){ // label & pilihan yang berbeda untuk PAUD
  const paud=isPaud($('#p_jenjang').value), cek=getChecks('#p_peran');
  $('#p_mapel_l').innerHTML=paud?'Mengajar sebagai <i>*</i>':'Mata pelajaran <i>*</i>';
  $('#p_mapel').placeholder=paud?'mis. Guru kelas; Guru sentra balok':'mis. Matematika; atau Guru kelas';
  $('#p_siswa_l').textContent=paud?'Daftar anak':'Daftar siswa';
  $('#p_peran').innerHTML=chipsHTML(paud?PERAN_PAUD:PERAN); setChecks('#p_peran',cek);
}
$('#p_kondisi').innerHTML=chipsHTML(KONDISI);
function fillKelas(val){
  const j=$('#p_jenjang').value;
  const JJ=jenjangMilik();
  $('#p_kelas').innerHTML=j&&JJ[j]?'<option value="">— pilih —</option>'+JJ[j].map(k=>`<option${k===val?' selected':''}>${esc(k)}</option>`).join(''):'<option value="">— pilih jenjang dulu —</option>';
  fasePill();
}
function fasePill(){const f=faseOf($('#p_jenjang').value,$('#p_kelas').value),e=$('#p_fase');e.hidden=!f;e.textContent=f}
$('#p_jenjang').addEventListener('change',()=>{fillKelas('');sesuaikanJenjang()});
$('#p_kelas').addEventListener('change',fasePill);
const cnt=(box,out)=>{const n=$$(box+' input:checked').length;$(out).textContent=n?n+' dipilih':''};
$('#p_kondisi').addEventListener('change',()=>cnt('#p_kondisi','#p_kondisi_n'));
function setChecks(box,vals){$$(box+' input').forEach(i=>i.checked=!!vals&&vals.includes(i.value))}
function getChecks(box){return $$(box+' input:checked').map(i=>i.value)}

function showForm(){
  const p=db.profil;
  $('#pfTitle').textContent=p?'Ubah profil mengajar':'Kenalan dulu, Bapak/Ibu Guru';
  isiJenjang();
  const jj=Object.keys(jenjangMilik());
  $('#p_nama').value=p?.nama||''; $('#p_mapel').value=p?.mapel||'';
  $('#p_jenjang').value=p&&jj.includes(p.jenjang)?p.jenjang:(jj.length===1?jj[0]:'');
  sesuaikanJenjang(); fillKelas(p?.kelas||'');
  $('#p_kurikulum').value=p?.kurikulum||KURIKULUM[0]; $('#p_jumlah').value=p?.jumlah||''; $('#p_sekolah').value=p?.sekolah||'';
  $('#p_kota').value=p?.kota||''; $('#p_catatan').value=p?.catatan||''; $('#p_siswa').value=p?.siswa||'';
  setChecks('#p_peran',p?.peran); setChecks('#p_kondisi',p?.kondisi); cnt('#p_kondisi','#p_kondisi_n');
  $('#pfCancel').hidden=!p; $('#pfDel').hidden=!p;
  $('#pForm').hidden=false; $('#pCard').hidden=true; $('#app').hidden=true; $('#stepper').hidden=true;
  $('#p_nama').focus({preventScroll:true});
}
$('#pf').addEventListener('submit',e=>{
  e.preventDefault();
  db.profil={nama:$('#p_nama').value.trim(),mapel:$('#p_mapel').value.trim(),jenjang:$('#p_jenjang').value,kelas:$('#p_kelas').value,
    kurikulum:$('#p_kurikulum').value,jumlah:$('#p_jumlah').value.trim(),sekolah:$('#p_sekolah').value.trim(),kota:$('#p_kota').value.trim(),
    peran:getChecks('#p_peran'),kondisi:getChecks('#p_kondisi'),catatan:$('#p_catatan').value.trim(),siswa:$('#p_siswa').value.trim()};
  viewStage=null; save(); renderAll();
  toast('Profil tersimpan.');
});
$('#pfCancel').addEventListener('click',renderAll);
$('#pfDel').addEventListener('click',()=>{
  if(!confirm('Hapus profil mengajar? Isian topik yang tersimpan ikut terhapus.'))return;
  db.profil=null; db.inputs={}; curTask=null; save(); renderAll();
});
$('#cEdit').addEventListener('click',showForm);

function inisial(n){const w=n.replace(/^(bu|bapak|pak|ibu)\.?\s+/i,'').trim().split(/\s+/);return ((w[0]||'?').charAt(0)+(w[1]||'').charAt(0)).toUpperCase()}
function renderAll(){
  $('#pForm').hidden=true;
  const p=db.profil;
  renderBadges();
  if(!p||!MILIK.includes(edisiDari(p.jenjang))){showForm();return}
  TOPICS=TOPIK_EDISI[edisiDari(p.jenjang)];
  if(viewStage&&!TOPICS[viewStage]) viewStage=null;
  $('#cAv').textContent=inisial(p.nama);
  $('#cName').textContent=p.nama;
  const f=faseOf(p.jenjang,p.kelas);
  $('#cDate').textContent=`${p.mapel} · ${kelasText(p)}${f?' · '+f:''}`;
  const mu=musimNow(), st=STAGES.find(s=>s.id===mu.id);
  $('#cStage').textContent=`Edisi ${EDISI[edisiDari(p.jenjang)].label} · ${st.ico} Sedang ${mu.label}`;
  $('#pCard').hidden=false; $('#app').hidden=false; $('#stepper').hidden=false;
  if(!viewStage) viewStage=TOPICS[mu.id]?mu.id:Object.keys(TOPICS)[0];
  renderStages(); renderTasks();
  if(curTask){const t=TOPICS[curTask.stage]?.find(x=>x.id===curTask.t.id);if(t)openTask(curTask.stage,t,false);else curTask=null}
  if(!curTask){$('#workArea').hidden=true;$('#pickFirst').hidden=false}
}

/* ===== Kelompok & topik ===== */
function renderBadges(){
  $('#edBadges').innerHTML=MILIK.map(e=>`<span>Edisi ${EDISI[e].label}</span>`).join('');
}
function renderStages(){
  const mu=musimNow();
  $('#stages').innerHTML=STAGES.filter(s=>TOPICS[s.id]?.length).map(s=>`<button class="stage" type="button" data-s="${s.id}" aria-pressed="${s.id===viewStage}"><b>${s.ico} ${stageName(s)}${s.id===mu.id?'<span class="now">'+mu.label+'</span>':''}</b><small>${TOPICS[s.id].length} topik</small></button>`).join('');
  const on=$('#stages [aria-pressed="true"]'), bar=$('#stages');
  if(on) bar.scrollLeft=on.offsetLeft-bar.offsetLeft-(bar.clientWidth-on.offsetWidth)/2;
  $('#stageNote').innerHTML=stageNote(STAGES.find(x=>x.id===viewStage));
}
function renderTasks(){
  $('#tasks').innerHTML=TOPICS[viewStage].map(t=>`<button class="task" type="button" data-t="${t.id}" aria-pressed="${curTask?.t.id===t.id}"><span class="ic">${t.ic}</span><div><strong>${esc(t.t)}</strong><span class="d">${esc(t.d)}</span></div><span class="tick">${TICK}</span></button>`).join('');
}
$('#stages').addEventListener('click',e=>{const b=e.target.closest('[data-s]');if(!b)return;viewStage=b.dataset.s;renderStages();renderTasks()});
$('#tasks').addEventListener('click',e=>{const b=e.target.closest('[data-t]');if(!b)return;openTask(viewStage,TOPICS[viewStage].find(t=>t.id===b.dataset.t),true)});

function fieldHTML(f,val){
  const id='f_'+f.k, req=f.r?' <i>*</i>':'';
  let input;
  if(f.type==='a') input=`<textarea id="${id}" placeholder="${esc(f.p||'')}"${/\n/.test(f.p||'')?' rows="5"':''}>${esc(val)}</textarea>`;
  else if(f.type==='s') input=`<select id="${id}"><option value="">— pilih —</option>${f.o.map(o=>`<option${o===val?' selected':''}>${esc(o)}</option>`).join('')}</select>`;
  else input=`<input id="${id}" placeholder="${esc(f.p||'')}" value="${esc(val)}">`;
  const isi=(f.k==='data'||f.k==='amatan')&&db.profil?.siswa?`<button type="button" class="btn ghost sm isi-siswa" data-isi="${id}">Isi dari daftar ${isPaud(db.profil.jenjang)?'anak':'siswa'}</button>`:'';
  return `<div class="field"><label for="${id}">${esc(f.l)}${req}</label>${input}${isi}</div>`;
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
  const fase=faseOf(p.jenjang,p.kelas), kls=kelasText(p);
  const v=Object.assign({},inp,{nama:p.nama,jenjang:p.jenjang,kelas:kls,fase,mapel:p.mapel,kurikulum:p.kurikulum,kota:p.kota,sekolah:p.sekolah,jumlah:p.jumlah?p.jumlah+(isPaud(p.jenjang)?' anak':' siswa'):''});

  const about=[`- Nama: ${p.nama}.`,`- Mengajar: ${p.mapel}, ${kls}${fase?' ('+fase+')':''}.`,`- Kurikulum: ${p.kurikulum}.`];
  if(p.peran?.length) about.push(`- Peran di sekolah: ${p.peran.join(', ')}.`);
  if(p.jumlah) about.push(`- Jumlah ${isPaud(p.jenjang)?"anak":"siswa"} per kelas: ${p.jumlah}.`);
  if(p.sekolah) about.push(`- Sekolah: ${[p.sekolah,p.kota].filter(Boolean).join(', ')}.`); else if(p.kota) about.push(`- Lokasi sekolah: ${p.kota}.`);
  const kon=[...(p.kondisi||[])]; if(p.catatan) kon.push(p.catatan);
  if(kon.length) about.push(`- Kondisi kelas/sekolah: ${kon.join('; ')}.`);

  const ctx=t.ctx.filter(l=>has(l,v)).map(l=>'- '+fill(l,v));
  const task=[].concat(t.task).filter((l,i)=>i===0||has(l,v)).map(l=>fill(l,v)).join(' ');
  const rules=t.rules.filter(l=>has(l,v)).map(l=>'- '+fill(l,v));
  if(/2013/.test(p.kurikulum)) rules.push('- Gunakan istilah dan format Kurikulum 2013 (KI, KD, RPP) karena sekolah saya masih dalam masa transisi; sebutkan padanannya di Kurikulum Merdeka bila membantu.');
  else rules.push('- Gunakan istilah resmi Kurikulum Merdeka (CP, TP, ATP, modul ajar, asesmen formatif dan sumatif)'+(/mendalam/.test(p.kurikulum)?' dan prinsip pembelajaran mendalam (berkesadaran, bermakna, menggembirakan).':'.'));
  rules.push(`- Sesuaikan bahasa, contoh, dan tingkat kesulitan dengan ${isPaud(p.jenjang)?'anak':'siswa'} ${kls}${fase?' ('+fase+')':''} di Indonesia.`);
  rules.push('- Jangan mengarang nomor peraturan, kutipan resmi, atau sumber. Bila aturan terbaru mungkin sudah berubah, katakan terus terang dan sarankan saya mengecek ke sumber resmi Kemendikdasmen atau sekolah.');
  const g=GAYA.find(x=>x[0]===db.gaya); if(g) rules.push(`- Gaya jawaban: ${g[1]}.`);
  rules.push(`- Jawab dalam ${$('#o_bahasa').value}. Panjang jawaban: ${$('#o_panjang').value}.`);
  const cat=$('#o_catatan').value.trim(); if(cat) rules.push('- '+cat);
  if($('#o_tanya').checked) rules.push('- Jika ada informasi penting yang kurang, ajukan maksimal 3 pertanyaan singkat terlebih dahulu sebelum menjawab.');

  const parts=['# PERAN','Kamu adalah '+t.role+'. Saya seorang '+(isPaud(p.jenjang)?'guru PAUD':'guru')+' di Indonesia yang butuh bantuan praktis, akurat, dan siap dipakai di kelas.','','# TENTANG SAYA',...about];
  if(ctx.length) parts.push('','# SITUASI',...ctx);
  parts.push('','# TUGAS',task,'','# ATURAN',...rules,'','# FORMAT JAWABAN',t.out);
  const text=parts.join('\n');
  $('#prompt').textContent=text;

  const miss=t.f.filter(f=>f.r&&!inp[f.k]).map(f=>f.l.replace(/\s*\(.*\)$/,''));
  const st=$('#status');
  if(miss.length){st.className='status warn';st.textContent='Lengkapi dulu: '+miss.join(', ')+'.'}
  else{st.className='status ok';st.textContent='Prompt siap disalin.'}
  $('#meta').textContent=`${text.split(/\s+/).length} kata · ${t.t}`;
  const lj=(t.lj||LANJUT[curTask.stage]||[]).concat(LANJUT._).slice(0,6);
  if(isPaud(p.jenjang)) lj.forEach((x,i)=>lj[i]=x.replace(/\bsiswa\b/g,'anak'));
  $('#lanjut').innerHTML=lj.map(x=>`<button type="button" class="chip" data-lj="${esc(x)}">${esc(x)}</button>`).join('');
}
$('#form').addEventListener('input',build);
$('#form').addEventListener('click',e=>{
  const b=e.target.closest('[data-isi]'); if(!b) return;
  const ta=document.getElementById(b.dataset.isi), nama=db.profil.siswa.split(/\n+/).map(x=>x.trim()).filter(Boolean);
  const ada=ta.value.trim();
  if(ada&&!confirm('Ganti isian ini dengan daftar '+(isPaud(db.profil.jenjang)?'anak':'siswa')+'? Isian yang sudah ada akan terhapus.')) return;
  ta.value=nama.map(n=>n+' – ').join('\n'); ta.focus(); ta.setSelectionRange(nama[0].length+3,nama[0].length+3); build();
  toast('Tinggal lengkapi catatan tiap '+(isPaud(db.profil.jenjang)?'anak':'siswa')+' setelah tanda –');
});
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
$('#lanjut').addEventListener('click',async e=>{
  const b=e.target.closest('[data-lj]'); if(!b) return;
  try{await navigator.clipboard.writeText(b.dataset.lj)}catch(err){const ta=document.createElement('textarea');ta.value=b.dataset.lj;document.body.appendChild(ta);ta.select();document.execCommand('copy');ta.remove()}
  toast('Perintah lanjutan tersalin. Tempel di chat AI yang sama.');
});
$$('[data-open]').forEach(b=>b.addEventListener('click',async()=>{await copy();window.open(b.dataset.open,'_blank','noopener')}));

/* ===== Kode akses ===== */
// Satu ID per perangkat untuk semua produk AI Aksara (satu origin), agar bundel tidak cepat kena batas perangkat.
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
async function cobaKode(kode,auto){
  $('#lock').hidden=true; $('#loading').hidden=false; $('#stepper').hidden=true;
  try{
    const url=API_URL+'?aksi=masuk&produk='+PRODUK+'&kode='+encodeURIComponent(kode)+'&perangkat='+encodeURIComponent(deviceId());
    const res=await (await fetch(url)).json();
    if(res.ok){
      MILIK=res.edisi||[]; TOPIK_EDISI=res.topik||{}; db.kode=kode; save();
      $('#loading').hidden=true; $('#unlocked').hidden=false; $('#kodeAktif').textContent=kode;
      renderAll();
      if(!auto) toast('Kode diterima. Selamat datang!');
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
  db.kode=null; save(); TOPICS=null; MILIK=[]; TOPIK_EDISI={}; curTask=null; showLock('');
});

if(!API_URL) showLock('Aplikasi belum terhubung ke server kode akses.');
else if(db.kode) cobaKode(db.kode,true);
else showLock('');
})();
