/* Teman Jualan — Aksara Digital
   Asisten penyusun prompt AI untuk penjual online (produk jualan-umum).
   Kode akses & isi topik dari server gabungan produk AI Aksara (produk-ai/server-kode). */
(function(){
'use strict';

/* URL Web App server gabungan (produk-ai/server-kode/PANDUAN-PASANG.md) */
let API_URL='https://script.google.com/macros/s/AKfycbz8sYxiMBdRqykggxPle4VE9pa66n0aGj19ybglmuHviHaE-Ugs_gBb0anXIZnqyL1m/exec';
if(/^(localhost|127\.0\.0\.1)$/.test(location.hostname)&&localStorage.getItem('dev-api')) API_URL=localStorage.getItem('dev-api');

const PRODUK='jualan-umum';

const KATEGORI=['Fashion muslim','Fashion pria/wanita','Fashion anak & bayi','Hijab & aksesoris','Kecantikan & skincare','Makanan & minuman','Frozen food & bumbu','Kesehatan & herbal','Perlengkapan rumah','Dapur & peralatan masak','Elektronik & gadget','Aksesoris HP','Hobi & mainan','Kerajinan & handmade','Buku & alat tulis','Produk digital & jasa','Otomotif','Lainnya'];
const PLATFORM=['Shopee','TikTok Shop','Tokopedia','Lazada','Instagram','Facebook','WhatsApp Business','Website sendiri'];
const MARKETPLACE=['Shopee','TikTok Shop','Tokopedia','Lazada'];
const TAHAP=['Baru mulai (belum ada penjualan rutin)','Sudah berjalan (ada penjualan rutin)','Berkembang (punya tim/admin)','Produsen / punya merek sendiri','Reseller / dropshipper'];
const SAPAAN=['Kak','Kakak','Sis','Gan','Bapak/Ibu','Bunda','Mas/Mbak'];
const NADA=[['Ramah & santai','ramah dan santai seperti teman, tetap sopan'],['Sopan & profesional','sopan dan profesional, rapi seperti toko resmi'],['Ceria & penuh semangat','ceria dan bersemangat, cocok untuk produk anak muda'],['Hangat & keibuan','hangat dan penuh perhatian, cocok untuk produk keluarga']];
const GAYA=[['Praktis & Siap Pakai','praktis dan siap pakai, langsung ke teks atau contoh yang bisa saya gunakan'],['Rinci & Lengkap','rinci dan lengkap, dengan alasan di balik setiap saran'],['Banyak Pilihan','berikan beberapa variasi agar saya bisa memilih']];

const STAGES=[
 {id:'listing',name:'Listing Produk',ico:'🏷️',note:'<b>Produk mudah dicari dan meyakinkan.</b> Judul, deskripsi, teks foto, variasi & bundling, kata kunci, konsep foto, dan cek listing yang sepi.'},
 {id:'chat',name:'Chat & Pelanggan',ico:'💬',note:'<b>Membalas cepat dan menutup penjualan.</b> Template balasan, jawab pertanyaan, tawar-menawar, komplain, ulasan, dan follow-up.'},
 {id:'konten',name:'Konten',ico:'✍️',note:'<b>Konten yang menjual tanpa terasa jualan.</b> Caption, rencana 30 hari, naskah video pendek, hook, edukasi, dan cerita brand.'},
 {id:'live',name:'Live & Video',ico:'🔴',note:'<b>Live dan video yang membuat penonton checkout.</b> Naskah live, jawaban komentar, jadwal live, brief affiliate, dan review.'},
 {id:'promo',name:'Promo & Kampanye',ico:'🎁',note:'<b>Promo yang menaikkan penjualan tanpa merusak harga.</b> Kalender promo, ide promo, broadcast, reseller, flash sale, dan kampanye musiman.'},
 {id:'bisnis',name:'Hitung & Kembangkan',ico:'🧮',note:'<b>Mengelola toko seperti bisnis.</b> HPP & harga jual, analisis pesaing, ide produk, SOP, evaluasi bulanan, iklan, dan legalitas.'},
 {id:'umum',name:'Kapan Saja',ico:'💭',note:'<b>Bisa dipakai kapan saja.</b> Semua prompt otomatis menyesuaikan profil toko Kakak.'}
];
// Kelompok yang disorot sesuai musim belanja.
function musimNow(){
  const d=new Date(), m=d.getMonth(), t=d.getDate();
  if(m===10||m===11) return {id:'promo',label:'musim Harbolnas'};
  if(m===1||m===2) return {id:'promo',label:'musim Ramadan'};
  if(t>=25||t<=3) return {id:'promo',label:'musim gajian'};
  return {id:'konten',label:'waktunya konten'};
}

// Perintah lanjutan: disalin untuk dikirim setelah AI menjawab.
const LANJUT={
 _:['Buat versi yang lebih singkat dan padat.','Buatkan 3 variasi lain dengan gaya berbeda.','Sesuaikan untuk platform lain (Instagram/TikTok/marketplace).','Periksa ulang: adakah klaim berlebihan atau kata yang berisiko melanggar aturan platform? Perbaiki bila ada.'],
 listing:['Buatkan versi untuk produk lain di katalog saya dengan pola yang sama.','Tambahkan bagian FAQ 5 pertanyaan yang paling sering ditanyakan pembeli.','Buat versi bahasa Inggris untuk pembeli luar negeri.'],
 chat:['Buatkan balasan jika pembeli masih ragu setelah dijawab.','Ubah semua menjadi lebih singkat untuk balasan cepat.','Tambahkan versi untuk di luar jam kerja.'],
 konten:['Buatkan 5 ide lanjutan dengan topik serupa.','Ubah menjadi naskah video pendek 30 detik.','Buatkan versi carousel 6 slide.'],
 live:['Buatkan versi untuk live 30 menit yang lebih padat.','Tambahkan 10 kalimat untuk menyapa penonton yang baru masuk.','Buatkan teks pengumuman jadwal live untuk story.'],
 promo:['Buatkan teks banner dan caption untuk promo ini.','Hitung dampaknya ke keuntungan bila 50 pesanan masuk.','Buatkan pesan pengingat H-1 dan hari H.'],
 bisnis:['Ubah menjadi tabel yang bisa saya salin ke spreadsheet.','Buatkan rumus spreadsheet untuk perhitungan ini.','Ringkas menjadi 3 tindakan yang harus saya lakukan minggu ini.']
};

let TOPICS=null;

/* ===== Kerangka halaman ===== */
const STAR='<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l2.4 6.6L21 11l-6.6 2.4L12 20l-2.4-6.6L3 11l6.6-2.4z"/></svg>';
const TICK='<svg fill="none" stroke="currentColor" stroke-width="3" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7"/></svg>';
document.body.insertAdjacentHTML('afterbegin',`
<header>
  <svg class="pattern" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><defs><pattern id="pt-j" width="72" height="72" patternUnits="userSpaceOnUse"><g fill="none" stroke="#FCEFD7" stroke-width="1"><path d="M14,26 h22 l-3,20 h-16 z"/><path d="M19,26 v-4 a6,6 0 0 1 12,0 v4"/><path d="M48,10 l10,0 l0,10 l-12,12 l-10,-10 z"/><circle cx="54" cy="14" r="1.6"/><path d="M44,54 l6,6 l12,-14" stroke-opacity=".7"/></g></pattern></defs><rect width="100%" height="100%" fill="url(#pt-j)"/></svg>
  <div class="glow a"></div><div class="glow b"></div>
  <div class="hwrap">
    <div class="pill-brand">${STAR}Aksara Digital</div>
    <h1>Teman Jualan</h1>
    <p>Asisten AI untuk penjual online. Isi profil toko sekali saja, pilih kebutuhan dari judul produk sampai naskah live, lalu salin prompt yang sudah disesuaikan ke ChatGPT, Gemini, atau Claude.</p>
    <div class="pill-privacy"><svg fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"/></svg>Privasi terjaga · Data tersimpan di perangkat sendiri</div>
  </div>
  <svg class="arch" viewBox="0 0 1440 74" preserveAspectRatio="none" aria-hidden="true"><path d="M0,32 C360,82 1080,82 1440,32 L1440,74 L0,74 Z" fill="var(--bg)" style="fill:var(--bg)"/></svg>
</header>
<div class="stepper" id="stepper" hidden>
  <nav aria-label="Langkah penggunaan">
    <a href="#step1" data-step="step1" class="on"><b>1</b><span>Profil<i> Toko</i></span></a>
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
    <p class="help">Belum punya kode atau ada kendala? Hubungi admin toko tempat Kakak membeli.</p>
  </section>
  <div class="card loading" id="loading" hidden style="margin-top:-40px;position:relative;z-index:5"><div class="status ok" style="margin:0">Memeriksa kode akses…</div></div>

  <div id="unlocked" hidden>
  <section class="sec" id="step1">
    <div class="eyebrow">1 · Profil toko</div>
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
      <h2 id="pfTitle">Kenalan dulu dengan toko Kakak</h2>
      <p class="sub">Data ini dipakai untuk menyesuaikan setiap prompt dan hanya tersimpan di perangkat ini.</p>
      <form id="pf" autocomplete="off">
        <div class="grid2">
          <div class="field"><label for="p_toko"><span>Nama toko / brand <i>*</i></span></label><input id="p_toko" required placeholder="mis. Rumah Gamis Aira"></div>
          <div class="field"><label for="p_nama"><span>Nama Kakak</span></label><input id="p_nama" placeholder="mis. Aira"></div>
          <div class="field"><label for="p_kategori"><span>Kategori produk <i>*</i></span></label>
            <select id="p_kategori" required><option value="">— pilih —</option></select></div>
          <div class="field"><label for="p_produk"><span>Produk utama <i>*</i></span></label><input id="p_produk" required placeholder="mis. Gamis busui bahan rayon"></div>
          <div class="field"><label for="p_harga"><span>Kisaran harga</span></label><input id="p_harga" placeholder="mis. Rp79.000–Rp129.000"></div>
          <div class="field"><label for="p_target"><span>Target pembeli</span></label><input id="p_target" placeholder="mis. ibu menyusui usia 25–35"></div>
          <div class="field"><label for="p_kota"><span>Kota asal pengiriman</span></label><input id="p_kota" placeholder="mis. Bandung"></div>
          <div class="field"><label for="p_tahap"><span>Tahap usaha</span></label><select id="p_tahap"></select></div>
        </div>
        <div class="field"><label for="p_unggul"><span>Keunggulan toko <small>(opsional)</small></span></label><input id="p_unggul" placeholder="mis. jahitan rapi, bisa COD, kirim hari yang sama sebelum jam 3"></div>
        <div class="field divider"><span class="lbl"><span>Jualan di mana? <small>(boleh lebih dari satu)</small></span></span><div class="chips" id="p_platform"></div></div>
        <div class="field divider"><span class="lbl"><span>Gaya bahasa toko</span></span>
          <div class="grid2">
            <div class="field"><label for="p_sapaan">Sapaan untuk pembeli</label><select id="p_sapaan"></select></div>
            <div class="field"><label for="p_nada">Nada bicara</label><select id="p_nada"></select></div>
          </div>
          <label class="check"><input type="checkbox" id="p_emoji" checked> Boleh memakai emoji di chat dan caption</label>
          <div class="hint">Gaya ini dipakai di semua balasan chat, caption, dan naskah, jadi suara toko Kakak tetap konsisten.</div></div>
        <div class="field divider"><label for="p_katalog"><span>Katalog produk <small>(opsional, satu produk per baris)</small></span></label>
          <textarea id="p_katalog" rows="4" placeholder="mis.
Gamis busui Aira – Rp99.000
Khimar instan Nisa – Rp45.000
Mukena travel – Rp119.000"></textarea>
          <div class="hint">Produk di sini muncul sebagai tombol pilihan di setiap topik, jadi tidak perlu mengetik ulang.</div></div>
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
        <h2>Apa yang sedang Kakak kerjakan?</h2>
        <p class="sub">Pilih kelompok, lalu satu topik. Prompt otomatis menyesuaikan toko, produk, platform, dan gaya bahasa Kakak.</p>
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
                  <select id="o_bahasa"><option>Bahasa Indonesia</option><option>Bahasa Indonesia gaul/kekinian</option><option>Bahasa Inggris</option><option>Bahasa Indonesia dan Inggris (bilingual)</option><option>Bahasa Jawa</option><option>Bahasa Sunda</option></select></div>
              </div>
              <div class="field"><label for="o_catatan">Catatan tambahan</label><input id="o_catatan" placeholder="opsional, mis. buat dalam bentuk tabel"></div>
              <label class="check"><input type="checkbox" id="o_tanya" checked> Minta AI bertanya dulu bila ada info penting yang kurang</label>
            </details>
          </div>
          <div class="card out">
            <h2>Prompt siap digunakan</h2>
            <p class="sub">Salin, lalu tempel (paste) ke aplikasi AI pilihan Kakak.</p>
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
            <div class="tips"><b>Penting:</b> periksa kembali harga, klaim produk, dan aturan platform sebelum memasang hasil AI di toko.</div>
          </div>
        </div>
      </div>
    </section>
  </div>
  <div class="access">Kode akses: <span id="kodeAktif"></span> · <button type="button" id="keluar">keluar dari perangkat ini</button></div>
  </div>
</main>
<footer><div class="f-brand">${STAR}<span>Aksara Digital — Teman Jualan</span></div><p>Prompt ini membantu menyusun pertanyaan ke AI. Hasil AI tetap perlu diperiksa penjual, dan aturan toko mengikuti ketentuan masing-masing platform.</p></footer>
<div class="toast" id="toast" role="status" aria-live="polite"><svg fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7"/></svg><span id="toastMsg"></span></div>`);

/* ===== Penyimpanan ===== */
const $=s=>document.querySelector(s);
const $$=s=>[...document.querySelectorAll(s)];
const STORE='aksara-teman-jualan';
let db={profil:null,inputs:{}};
try{db=Object.assign(db,JSON.parse(localStorage.getItem(STORE))||{})}catch(e){}
const save=()=>{try{localStorage.setItem(STORE,JSON.stringify(db))}catch(e){}};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
let viewStage=null, curTask=null;

/* ===== Profil ===== */
const opts=list=>list.map(x=>`<option>${esc(x)}</option>`).join('');
const chipsHTML=list=>list.map(x=>`<label><input type="checkbox" value="${esc(x)}">${esc(x)}</label>`).join('');
$('#p_kategori').insertAdjacentHTML('beforeend',opts(KATEGORI));
$('#p_tahap').innerHTML=opts(TAHAP);
$('#p_sapaan').innerHTML=opts(SAPAAN);
$('#p_nada').innerHTML=opts(NADA.map(x=>x[0]));
$('#p_platform').innerHTML=chipsHTML(PLATFORM);
function setChecks(box,vals){$$(box+' input').forEach(i=>i.checked=!!vals&&vals.includes(i.value))}
function getChecks(box){return $$(box+' input:checked').map(i=>i.value)}
const katalog=()=>(db.profil?.katalog||'').split(/\n+/).map(x=>x.trim()).filter(Boolean);

function showForm(){
  const p=db.profil;
  $('#pfTitle').textContent=p?'Ubah profil toko':'Kenalan dulu dengan toko Kakak';
  $('#p_toko').value=p?.toko||''; $('#p_nama').value=p?.nama||''; $('#p_kategori').value=p?.kategori||'';
  $('#p_produk').value=p?.produk||''; $('#p_harga').value=p?.harga||''; $('#p_target').value=p?.target||'';
  $('#p_kota').value=p?.kota||''; $('#p_tahap').value=p?.tahap||TAHAP[1]; $('#p_unggul').value=p?.unggul||'';
  $('#p_sapaan').value=p?.sapaan||SAPAAN[0]; $('#p_nada').value=p?.nada||NADA[0][0];
  $('#p_emoji').checked=p?p.emoji!==false:true; $('#p_katalog').value=p?.katalog||'';
  setChecks('#p_platform',p?.platform||['Shopee']);
  $('#pfCancel').hidden=!p; $('#pfDel').hidden=!p;
  $('#pForm').hidden=false; $('#pCard').hidden=true; $('#app').hidden=true; $('#stepper').hidden=true;
  $('#p_toko').focus({preventScroll:true});
}
$('#pf').addEventListener('submit',e=>{
  e.preventDefault();
  db.profil={toko:$('#p_toko').value.trim(),nama:$('#p_nama').value.trim(),kategori:$('#p_kategori').value,produk:$('#p_produk').value.trim(),
    harga:$('#p_harga').value.trim(),target:$('#p_target').value.trim(),kota:$('#p_kota').value.trim(),tahap:$('#p_tahap').value,
    unggul:$('#p_unggul').value.trim(),platform:getChecks('#p_platform'),sapaan:$('#p_sapaan').value,nada:$('#p_nada').value,
    emoji:$('#p_emoji').checked,katalog:$('#p_katalog').value.trim()};
  viewStage=null; save(); renderAll();
  toast('Profil tersimpan.');
});
$('#pfCancel').addEventListener('click',renderAll);
$('#pfDel').addEventListener('click',()=>{
  if(!confirm('Hapus profil toko? Isian topik yang tersimpan ikut terhapus.'))return;
  db.profil=null; db.inputs={}; curTask=null; save(); renderAll();
});
$('#cEdit').addEventListener('click',showForm);

function inisial(n){const w=n.trim().split(/\s+/);return ((w[0]||'?').charAt(0)+(w[1]||'').charAt(0)).toUpperCase()}
function renderAll(){
  $('#pForm').hidden=true;
  const p=db.profil;
  if(!p){showForm();return}
  $('#cAv').textContent=inisial(p.toko);
  $('#cName').textContent=p.toko;
  $('#cDate').textContent=[p.produk,(p.platform||[]).join(' · ')].filter(Boolean).join(' · ');
  const mu=musimNow(), st=STAGES.find(s=>s.id===mu.id);
  $('#cStage').textContent=`${st.ico} Sedang ${mu.label}`;
  $('#pCard').hidden=false; $('#app').hidden=false; $('#stepper').hidden=false;
  if(!viewStage) viewStage=mu.id;
  renderStages(); renderTasks();
  if(curTask){const t=TOPICS[curTask.stage]?.find(x=>x.id===curTask.t.id);if(t)openTask(curTask.stage,t,false);else curTask=null}
  if(!curTask){$('#workArea').hidden=true;$('#pickFirst').hidden=false}
}

/* ===== Kelompok & topik ===== */
function renderStages(){
  const mu=musimNow();
  $('#stages').innerHTML=STAGES.filter(s=>TOPICS[s.id]?.length).map(s=>`<button class="stage" type="button" data-s="${s.id}" aria-pressed="${s.id===viewStage}"><b>${s.ico} ${s.name}${s.id===mu.id?'<span class="now">'+mu.label+'</span>':''}</b><small>${TOPICS[s.id].length} topik</small></button>`).join('');
  const on=$('#stages [aria-pressed="true"]'), bar=$('#stages');
  if(on) bar.scrollLeft=on.offsetLeft-bar.offsetLeft-(bar.clientWidth-on.offsetWidth)/2;
  $('#stageNote').innerHTML=STAGES.find(x=>x.id===viewStage).note;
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
  else if(f.type==='s'){
    // Pilihan platform diurutkan: platform di profil toko lebih dulu.
    let o=f.o;
    if(f.k==='plat'&&db.profil?.platform?.length) o=db.profil.platform.filter(x=>f.o.includes(x)).concat(f.o.filter(x=>!db.profil.platform.includes(x)));
    const ph=f.k==='plat'&&db.profil?.platform?.length?`— ${db.profil.platform[0]} (dari profil) —`:'— pilih —';
    input=`<select id="${id}"><option value="">${esc(ph)}</option>${o.map(x=>`<option${x===val?' selected':''}>${esc(x)}</option>`).join('')}</select>`;
  }
  else input=`<input id="${id}" placeholder="${esc(f.p||'')}" value="${esc(val)}">`;
  let pick='';
  if(f.k==='produk'&&katalog().length) pick=`<div class="kat-pick">${katalog().slice(0,12).map(x=>`<button type="button" data-kat="${esc(x)}" data-for="${id}">${esc(x.split(/\s+[–-]\s+/)[0])}</button>`).join('')}</div>`;
  return `<div class="field"><label for="${id}">${esc(f.l)}${req}</label>${input}${pick}</div>`;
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
  const plats=p.platform||[];
  const v=Object.assign({},inp,{nama:p.nama,toko:p.toko,kategori:p.kategori,target:p.target,harga:p.harga,kota:p.kota,keunggulan:p.unggul,platform:plats.join(', ')});
  v.produk=inp.produk||p.produk;
  if('plat' in inp) v.plat=inp.plat||plats[0]||'';
  const plat=v.plat||'';

  const about=[`- Nama toko/brand: ${p.toko}${p.nama?' (pemilik: '+p.nama+')':''}.`,`- Kategori: ${p.kategori}. Produk utama: ${p.produk}.`];
  if(plats.length) about.push(`- Jualan di: ${plats.join(', ')}.`);
  if(p.harga) about.push(`- Kisaran harga: ${p.harga}.`);
  if(p.target) about.push(`- Target pembeli: ${p.target}.`);
  if(p.kota) about.push(`- Dikirim dari: ${p.kota}.`);
  if(p.tahap) about.push(`- Tahap usaha: ${p.tahap}.`);
  if(p.unggul) about.push(`- Keunggulan toko: ${p.unggul}.`);
  const kat=katalog(); if(kat.length>1) about.push(`- Produk lain di katalog: ${kat.slice(0,15).join('; ')}.`);

  const ctx=t.ctx.filter(l=>has(l,v)).map(l=>'- '+fill(l,v));
  const task=[].concat(t.task).find(l=>has(l,v))||[].concat(t.task).slice(-1)[0];
  const rules=t.rules.filter(l=>has(l,v)).map(l=>'- '+fill(l,v));
  const nada=NADA.find(x=>x[0]===p.nada);
  rules.push(`- Gaya bahasa toko: sapa pembeli dengan "${p.sapaan||'Kak'}", nada ${nada?nada[1]:'ramah'}${p.emoji===false?', tanpa emoji':', emoji secukupnya'}. Pakai gaya ini untuk semua teks yang akan dibaca pembeli.`);
  if(MARKETPLACE.includes(plat)) rules.push(`- Patuhi aturan ${plat}: jangan mencantumkan nomor HP, link luar, atau ajakan bertransaksi di luar platform, dan hindari klaim yang bisa membuat produk diturunkan.`);
  rules.push('- Jangan membuat klaim berlebihan atau tidak bisa dibuktikan (mis. "100% ampuh", "terbaik se-Indonesia"), dan jangan mengarang data, angka penjualan, atau aturan platform. Bila aturan mungkin sudah berubah, katakan terus terang dan sarankan saya mengeceknya.');
  const g=GAYA.find(x=>x[0]===db.gaya); if(g) rules.push(`- Gaya jawaban: ${g[1]}.`);
  rules.push(`- Jawab dalam ${$('#o_bahasa').value}. Panjang jawaban: ${$('#o_panjang').value}.`);
  const cat=$('#o_catatan').value.trim(); if(cat) rules.push('- '+cat);
  if($('#o_tanya').checked) rules.push('- Jika ada informasi penting yang kurang, ajukan maksimal 3 pertanyaan singkat terlebih dahulu sebelum menjawab.');

  const parts=['# PERAN','Kamu adalah '+t.role+'. Saya penjual online di Indonesia yang butuh bantuan praktis, jujur, dan siap dipakai hari ini.','','# TENTANG TOKO SAYA',...about];
  if(ctx.length) parts.push('','# SITUASI',...ctx);
  parts.push('','# TUGAS',fill(task,v),'','# ATURAN',...rules,'','# FORMAT JAWABAN',t.out);
  const text=parts.join('\n');
  $('#prompt').textContent=text;

  const miss=t.f.filter(f=>f.r&&!inp[f.k]).map(f=>f.l.replace(/\s*\(.*\)$/,''));
  const st=$('#status');
  if(miss.length){st.className='status warn';st.textContent='Lengkapi dulu: '+miss.join(', ')+'.'}
  else{st.className='status ok';st.textContent='Prompt siap disalin.'}
  $('#meta').textContent=`${text.split(/\s+/).length} kata · ${t.t}`;
  const lj=(t.lj||LANJUT[curTask.stage]||[]).concat(LANJUT._).slice(0,6);
  $('#lanjut').innerHTML=lj.map(x=>`<button type="button" class="chip" data-lj="${esc(x)}">${esc(x)}</button>`).join('');
}
$('#form').addEventListener('input',build);
$('#form').addEventListener('change',build);
$('#form').addEventListener('click',e=>{
  const b=e.target.closest('[data-kat]'); if(!b) return;
  const el=document.getElementById(b.dataset.for); el.value=b.dataset.kat; build();
  toast('Produk dipilih dari katalog.');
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
async function salinTeks(text){
  try{await navigator.clipboard.writeText(text)}
  catch(e){const ta=document.createElement('textarea');ta.value=text;document.body.appendChild(ta);ta.select();document.execCommand('copy');ta.remove()}
}
async function copy(){await salinTeks($('#prompt').textContent);toast('Prompt tersalin. Tempel di kolom chat AI.')}
$('#copy').addEventListener('click',copy);
$('#lanjut').addEventListener('click',async e=>{
  const b=e.target.closest('[data-lj]'); if(!b) return;
  await salinTeks(b.dataset.lj); toast('Perintah lanjutan tersalin. Tempel di chat AI yang sama.');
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
      TOPICS=res.topik; db.kode=kode; save();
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
  db.kode=null; save(); TOPICS=null; curTask=null; showLock('');
});

if(!API_URL) showLock('Aplikasi belum terhubung ke server kode akses.');
else if(db.kode) cobaKode(db.kode,true);
else showLock('');
})();
