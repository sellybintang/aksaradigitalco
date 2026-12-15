/* Pembuat gambar katalog: menyusun layar undangan asli (iframe mode foto) ke dalam
 * komposisi 1080×1080.
 *  - Per tema   : ?theme=<tema>&layout=utama|nama-tamu|fitur|tampilan|cara-order
 *                 (warna & font dari themes/<tema>/meta.json)
 *  - Gabungan   : ?layout=koleksi-kipas|koleksi-grid|koleksi-deret
 *                 (tema diambil dari config.js → katalog.koleksi)
 *  - Bundel     : ?bundel=syukuran&layout=koleksi-kipas|koleksi-grid|nama-tamu|fitur|cara-order|fasilitas
 *                 (config.js → katalog.bundel; satu produk Shopee berisi beberapa tema/SKU)
 *  - Variasi    : ?theme=<tema>&layout=varian (foto variasi Shopee: nama tema + kode SKU) */
(async function () {
  const qs = new URLSearchParams(location.search);
  const layout = qs.get('layout') || 'utama';
  const CFG = window.UNDANGAN_CONFIG || {};
  const KAT = Object.assign({ koleksi: [], proses: '1×24 jam', revisi: '2× revisi', aktif: '6 bulan', fasilitas: [] }, CFG.katalog || {});
  const stage = document.getElementById('stage');
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const loadFont = (url) => { const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = url; document.head.appendChild(l); };
  const BUN = qs.get('bundel') ? ((KAT.bundel || {})[qs.get('bundel')] || null) : null;
  const skuOf = (id) => (Object.entries(CFG.sku || {}).find(([, v]) => v === id) || [''])[0];
  const brand = CFG.brand ? `<span class="brand">${esc(CFG.brand)}</span>` : '';
  const domain = CFG.domain || 'tokoanda.com';
  // varian tema: "19-nusantara~tanpa-foto" → meta.json ditimpa meta.tanpa-foto.json (demo/nama berbeda)
  const getMeta = async (t) => {
    const [id, v] = t.split('~');
    const base = await (await fetch(`/themes/${id}/meta.json`)).json();
    const extra = v ? await (await fetch(`/themes/${id}/meta.${v}.json`)).json() : {};
    const m = Object.assign(base, extra, { id, layar: Object.assign({}, base.layar, extra.layar) });
    // contoh link mengikuti nama panggilan mempelai di data demo
    try { const d = await (await fetch(`/demo-data/${m.demo}.json`)).json(); const k = (x) => String(x || '').toLowerCase().replace(/[^a-z0-9]+/g, '');
      if (d.anak_panggilan && !m.pasangan) m.slugContoh = (m.slugAwal || 'aqiqah') + '-' + k(d.anak_panggilan);   // aqiqah/khitan/ultah: link memakai nama si kecil (meta.slugAwal)
      else if (d.pria_panggilan && d.wanita_panggilan) m.slugContoh = (m.slugAwal ? m.slugAwal + '-' : '') + k(d.pria_panggilan) + '-' + k(d.wanita_panggilan); } catch (e) { /* pakai bawaan */ }   // lamaran: meta.slugAwal = 'lamaran'
    return m;
  };

  // satu layar undangan (iframe) — sebagai kartu atau ponsel berbingkai
  const screen = (meta, shot, s, opt = {}) => {
    const src = `/${meta.demo}?theme=${meta.id}&shot=${shot}&to=${encodeURIComponent(opt.guest || 'Budi Santoso')}`;
    return `
    <div class="${opt.phone ? 'ph' : 'card'} ${opt.cls || ''}" style="--s:${s};${opt.style || ''}">
      <div class="scr"><iframe src="${src}" width="390" height="844" scrolling="no" tabindex="-1"></iframe></div>
    </div>`;
  };

  const FITUR_DEF = ['Nama tamu otomatis di setiap link', 'Hitung mundur hari H', 'RSVP & buku ucapan', 'Amplop digital — salin rekening sekali ketuk', 'Galeri foto & kisah cinta', 'Peta lokasi & simpan ke kalender', 'Musik latar', 'Masa aktif sesuai paket'];
  const PILL_DEF = ['Nama Tamu Otomatis', 'RSVP', 'Amplop Digital', 'Galeri', 'Musik', 'Maps'];
  const LANGKAH_DEF = [
    ['Pilih tema & checkout', 'Pilih tema favorit lalu selesaikan pesanan di Shopee.'],
    ['Kirim data', 'Kirim nama mempelai, jadwal acara, dan foto lewat chat Shopee.'],
    [`Jadi maks. ${KAT.proses}`, `Kami kirimkan link untuk dicek. ${KAT.revisi}.`],
    ['Bagikan ke tamu', `Satu link per tamu dengan namanya sendiri. Aktif ${KAT.aktif}.`],
  ];

  // ikon garis sederhana untuk kartu fasilitas
  const IKON = {
    'Request Musik': '<path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/>',
    'Bebas Revisi': '<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M14 6l4 4"/>',
    'Maks. 1×24 Jam Jadi': '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    'Nama Tamu Tanpa Batas': '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.8-3.5 3.5-5.5 6.5-5.5s5.7 2 6.5 5.5"/><path d="M16 4.5a3.5 3.5 0 0 1 0 7M18 14.5c2 .7 3.2 2.6 3.5 5.5"/>',
    'Link Custom': '<path d="M10 14a4.5 4.5 0 0 0 6.4 0l3-3a4.5 4.5 0 0 0-6.4-6.4l-1 1"/><path d="M14 10a4.5 4.5 0 0 0-6.4 0l-3 3a4.5 4.5 0 0 0 6.4 6.4l1-1"/>',
    'Aktif 1 Tahun': '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
    'Rekap RSVP & Ucapan': '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 8h6M9 12h6M9 16h4"/>',
    'Template Pesan WA': '<path d="M4 20l1.3-4A8 8 0 1 1 8 18.7z"/><path d="M9 10h6M9 13h4"/>',
  };
  const ikon = (t) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${IKON[t] || '<path d="M5 12l4 4 10-10"/>'}</svg>`;

  // ikon keunggulan (gambar utama)
  const IKON_U = {
    jam: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    revisi: '<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M14 6l4 4"/>',
    bintang: '<path d="M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8-4.3-4.1 5.9-.9z"/>',
    kilat: '<path d="M13 3L5 13.5h6L10 21l8-10.5h-6z"/>',
    maps: '<path d="M12 21s-6.5-6.2-6.5-11a6.5 6.5 0 0 1 13 0c0 4.8-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.3"/>',
    tamu: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.8-3.5 3.5-5.5 6.5-5.5s5.7 2 6.5 5.5"/>',
    musik: '<path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/>',
    demo: '<rect x="6" y="2.5" width="12" height="19" rx="2.5"/><path d="M10.5 9.5v5l4-2.5z"/>',
  };
  const ikonU = (k) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${IKON_U[k] || IKON_U.bintang}</svg>`;

  /* ---------------- layout per tema ---------------- */
  // meta.json "katalog" boleh mengganti teks bawaan (bernuansa pernikahan) untuk acara lain, mis. syukuran:
  // { fitur: [...], pill: [...], label: [...], kirimData: '...', keunggulan: [[ikon, teks]], fasilitas: [[judul, ket]] }
  const perTema = (meta, pick = () => meta) => {
    const K = meta.katalog || {};
    const FITUR = K.fitur || FITUR_DEF, PILL = K.pill || PILL_DEF;
    const kode = BUN ? BUN.themes.map(skuOf).filter(Boolean).sort() : [];
    const LANGKAH = LANGKAH_DEF.map((x, i) => (i === 1 && K.kirimData ? [x[0], K.kirimData] : i === 0 && kode.length ? [x[0], `Pilih variasi tema (kode ${kode[0]}–${kode[kode.length - 1]}) lalu selesaikan pesanan di Shopee.`] : x));
    const FASILITAS = K.fasilitas || KAT.fasilitas;
    return {
    utama: () => {
      const cols = [0, 1, 2, 3].map((c) => `<div class="col" style="--y:${[-150, 40, -70, 120][c]}px">${screen(meta, meta.layar.kolase[c * 2], .46)}${screen(meta, meta.layar.kolase[c * 2 + 1], .46)}</div>`).join('');
      const UNG0 = K.keunggulan || KAT.keunggulan || [['jam', 'Aktif ' + KAT.aktif], ['revisi', KAT.revisi], ['kilat', 'Proses Cepat']];
      // chip "Cek Demo Gratis" selalu ada di foto utama per tema (disisipkan sebelum "Proses Cepat" / di akhir)
      const UNG = UNG0.some(([k]) => k === 'demo') ? UNG0 : ((i) => (i < 0 ? [...UNG0, ['demo', 'Cek Demo Gratis']] : [...UNG0.slice(0, i), ['demo', 'Cek Demo Gratis'], ...UNG0.slice(i)]))(UNG0.findIndex(([k]) => k === 'kilat'));
      const LBL = K.label || KAT.label || PILL;
      const panjang = meta.nama.length > 11;
      return `
        <div class="bg-grain"></div>
        <div class="u-kolase"><div class="collage">${cols}</div></div>
        <section class="u-kiri">
          <small>Undangan Digital · Website</small>
          <h1 class="${panjang ? 'is-panjang' : ''}">${esc(meta.nama)}</h1>
          <p class="u-tagline">${esc(meta.tagline)}</p>
          <ul class="u-ung">${UNG.map(([k, t]) => `<li><i>${ikonU(k)}</i><span>${esc(t)}</span></li>`).join('')}</ul>
        </section>
        ${screen(meta, meta.layar.utama, .7, { phone: true, cls: 'u-phone' })}
        <div class="u-seal"><span>PREMIUM</span><b>EDITION</b></div>
        <footer class="bar u-bar"><div class="pills">${LBL.map((p) => `<span>${esc(p)}</span>`).join('')}</div>${brand}</footer>`;
    },
    fitur: () => `
      <div class="bg-grain"></div>
      <section class="fitur">
        <small>${esc(meta.nama)} · Undangan Digital</small>
        <h1>Fitur<br>Lengkap</h1>
        <ul>${FITUR.map((f) => (f.startsWith('Galeri') && meta.fiturGaleri ? meta.fiturGaleri : f)).map((f) => `<li>${esc(f)}</li>`).join('')}</ul>
        ${brand}
      </section>
      <div class="trio">
        ${screen(pick('fitur0'), pick.shot ? pick.shot(0) : meta.layar.fitur[0], .58, { phone: true, cls: 'p1' })}
        ${screen(pick('fitur1'), pick.shot ? pick.shot(1) : meta.layar.fitur[1], .58, { phone: true, cls: 'p2' })}
        ${screen(pick('fitur2'), pick.shot ? pick.shot(2) : meta.layar.fitur[2], .58, { phone: true, cls: 'p3' })}
      </div>`,
    'nama-tamu': () => `
      <div class="bg-grain"></div>
      <header class="nt-head">
        <small>${esc(meta.nama)} · Undangan Digital</small>
        <h1>Nama Tamu Otomatis</h1>
        <p>Satu undangan, setiap tamu mendapat link dengan namanya sendiri.</p>
      </header>
      <div class="nt-pair">
        <figure class="nt-back">${screen(pick('tamu0'), 'cover', .56, { phone: true, guest: 'Keluarga Bpk. Ahmad' })}<figcaption>${esc(domain)}/${esc(meta.slugContoh || 'raka-nadia')}?to=<b>Keluarga+Bpk.+Ahmad</b></figcaption></figure>
        <figure class="nt-front">${screen(pick('tamu1'), 'cover', .66, { phone: true, guest: 'Budi Santoso' })}<figcaption>${esc(domain)}/${esc(meta.slugContoh || 'raka-nadia')}?to=<b>Budi+Santoso</b></figcaption></figure>
      </div>
      <footer class="nt-foot">Tinggal salin &amp; kirim lewat WhatsApp ${brand ? '· ' + brand : ''}</footer>`,
    tampilan: () => {
      const items = meta.layar.tampilan || [['hero', 'Pembuka'], ['countdown', 'Hitung Mundur'], ['events', 'Acara'], ['gallery', 'Galeri']];
      return `
      <div class="bg-grain"></div>
      <header class="tp-head">
        <small>${esc(meta.nama)} · Undangan Digital</small>
        <h1>Tampilan Lengkap</h1>
        <p>Satu halaman berisi semua informasi untuk tamu Anda.</p>
      </header>
      <div class="tp-row">${items.map(([shot, label], i) => `
        <figure style="--y:${[30, 0, 40, 10][i % 4]}px">${screen(meta, shot, .54, { phone: true })}<figcaption>${esc(label)}</figcaption></figure>`).join('')}
      </div>
      <footer class="tp-foot">${PILL.map((p) => `<span>${esc(p)}</span>`).join('')}</footer>`;
    },
    fasilitas: () => `
      <div class="bg-grain"></div>
      <header class="fs-head">
        <small>${esc(meta.nama)} · Undangan Digital</small>
        <h1>Fasilitas &amp; Bonus</h1>
        <p>Semua sudah termasuk dalam satu harga.</p>
      </header>
      <div class="fs-grid">${FASILITAS.map(([t, d]) => `<div class="fs-card"><i>${ikon(t)}</i><div><h3>${esc(t)}</h3><p>${esc(d)}</p></div></div>`).join('')}</div>
      <footer class="fs-foot">${brand}</footer>`,
    varian: () => {
      const side = (meta.layar.tampilan || [])[1] ? meta.layar.tampilan[1][0] : 'couple';
      return `
      <div class="bg-grain"></div>
      <header class="vr-head">
        <small>Undangan Digital ${esc(meta.acara || '')}</small>
        <h1>${esc(meta.nama)}</h1>
        ${skuOf(meta.id) ? `<span class="vr-sku">Kode ${esc(skuOf(meta.id))}</span>` : ''}
      </header>
      <div class="vr-row">
        ${screen(meta, side, .5, { phone: true, cls: 'vr-l' })}
        ${screen(meta, 'cover', .66, { phone: true, cls: 'vr-m' })}
        ${screen(meta, 'events', .5, { phone: true, cls: 'vr-r' })}
      </div>
      <footer class="vr-foot">${esc(meta.tagline)}</footer>`;
    },
    'cara-order': () => `
      <div class="bg-grain"></div>
      <section class="co-list">
        <small>${esc(meta.nama)} · Undangan Digital</small>
        <h1>Cara Order</h1>
        <ol>${LANGKAH.map(([t, d], i) => `<li><b>${i + 1}</b><div><h3>${esc(t)}</h3><p>${esc(d)}</p></div></li>`).join('')}</ol>
        ${brand}
      </section>
      <div class="co-phone">${screen(pick('order'), 'cover', .92, { phone: true })}<span class="co-badge">Maks.<br><b>${esc(KAT.proses)}</b></span></div>`,
    };
  };

  /* ---------------- layout gabungan (bundel) ---------------- */
  const UNG0 = KAT.keunggulan || [];
  const LBL0 = KAT.label || PILL_DEF;
  const koleksi = (metas, basis) => {
    const n = metas.length;
    const judul = BUN ? `${n} Pilihan Tema` : `${n} Tema Premium`;
    const label = (m) => `<span class="kl-name">${esc(m.nama)}${BUN && skuOf(m.id) ? `<em>${esc(skuOf(m.id))}</em>` : ''}</span>`;
    const UNG = BUN ? (BUN.keunggulan || (basis && (basis.katalog || {}).keunggulan) || UNG0) : UNG0;
    const LBL = BUN && basis ? ((basis.katalog || {}).label || LBL0) : LBL0;
    const ungChips = (cls) => `<ul class="kl-ung ${cls || ''}">${UNG.map(([k, t]) => `<li><i>${ikonU(k)}</i>${esc(t)}</li>`).join('')}</ul>`;
    const kecil = BUN ? `Undangan Digital · ${esc(BUN.nama)}` : 'Undangan Digital · Website';
    return {
      'koleksi-kipas': () => {
        const mid = (n - 1) / 2;
        return `
        <div class="bg-grain"></div>
        <header class="kl-head${BUN ? ' kl-head--bundel' : ''}">
          <small>${BUN ? 'Undangan Digital' : kecil}</small>
          <h1>${BUN ? esc(BUN.nama) : judul}</h1>
          <p>${BUN ? 'Satu harga, pilih satu tema. Nama tamu otomatis di setiap link.' : 'Pilih satu tema, nama tamu otomatis di setiap link.'}</p>
          ${ungChips()}
        </header>
        <div class="kl-fan">${metas.map((m, i) => {
          const a = (i - mid) * 7, z = 10 - Math.round(Math.abs(i - mid) * 2);
          return `<figure style="--a:${a}deg;z-index:${z}">${screen(m, 'cover', .48, { phone: true })}${label(m)}</figure>`;
        }).join('')}</div>
        <div class="kl-fan-names">${metas.map((m) => `<span>${esc(m.nama)}${BUN && skuOf(m.id) ? ` <em>${esc(skuOf(m.id))}</em>` : ''}</span>`).join('')}</div>
        <footer class="kl-bar"><div class="pills">${LBL.map((p) => `<span>${esc(p)}</span>`).join('')}</div>${brand}</footer>`;
      },
      'koleksi-grid': () => `
        <div class="bg-grain"></div>
        <header class="kl-grid-head">
          <div><small>${kecil}</small><h1>Pilih Tema<br>Favoritmu</h1></div>
          <div class="kl-seal"><b>${n}</b><span>Tema<br>${BUN ? 'Pilihan' : 'Premium'}</span></div>
        </header>
        <div class="kl-grid${n <= 3 ? ' kl-grid--few' : n === 6 ? ' kl-grid--six' : n === 7 ? ' kl-grid--seven' : ''}">${metas.map((m, i) => `
          <figure class="${i >= 4 && n !== 6 ? 'kl-r2' : ''}">${screen(m, 'cover', n <= 3 ? .56 : n === 6 ? .27 : n === 7 ? .255 : .3, { phone: true })}${label(m)}</figure>`).join('')}
        </div>
        ${ungChips('kl-ung--grid')}
        <footer class="kl-grid-foot">${LBL.map(esc).join(' · ')} ${brand ? '· ' + brand : ''}</footer>`,
      // sampul toko Shopee 1200×518: latar suasana (bagian atas & bawah tertutup UI Shopee)
      // sampul toko Shopee 1200×518 — versi ramai: dinding layar semua tema + 3 ponsel + chip fitur + kilau emas
      'toko-sampul': () => {
        const shots = ['cover', 'hero', 'events', 'gallery', 'couple'];
        const cols = Array.from({ length: 9 }, (_, c) => {
          const items = Array.from({ length: 3 }, (_, r) => { const m = metas[(c * 3 + r) % n]; return screen(m, shots[(c + r * 2) % shots.length], .3); }).join('');
          return `<div class="ts-col" style="--y:${[-120, 30, -60, 60, -100, 10, -40, 70, -20][c]}px">${items}</div>`;
        }).join('');
        const depan = [metas[3], metas[5], metas[1]].filter(Boolean);
        const chip = (t, k, x, y, r) => `<span class="ts-chip" style="left:${x}px;top:${y}px;--r:${r}deg"><i>${ikonU(k)}</i>${esc(t)}</span>`;
        const kilau = Array.from({ length: 34 }, (_, i) => { const x = (i * 137) % 1200, y = (i * 89) % 518, z = 3 + (i % 4) * 2; return `<i class="ts-spark" style="left:${x}px;top:${y}px;--z:${z}px;--d:${(i % 7) * .3}"></i>`; }).join('');
        return `
        <div class="ts-wall">${cols}</div>
        <div class="ts-veil2"></div>
        <div class="ts-front">${depan.map((m, i) => `<figure class="ts-f${i}">${screen(m, 'cover', .42, { phone: true })}</figure>`).join('')}</div>
        ${kilau}
        ${chip('Nama Tamu Otomatis', 'tamu', 40, 232, -3)}
        ${chip('Bebas Revisi', 'revisi', 345, 240, 3)}
        ${chip('Musik & Maps', 'musik', 975, 175, 4)}
        ${chip('Proses Cepat', 'kilat', 975, 56, -3)}
        <div class="ts-line ts-line--t"></div><div class="ts-line ts-line--b"></div>`;
      },
      'koleksi-deret': () => `
        <div class="bg-grain"></div>
        <div class="kl-cascade">${metas.map((m, i) => `
          <figure style="--x:${30 + i * 122}px;--y:${560 - i * 50}px;z-index:${i + 1}">${screen(m, 'cover', .46, { phone: true })}${label(m)}</figure>`).join('')}
        </div>
        <header class="kl-deret-head">
          <small>Undangan Digital · Website</small>
          <h1>Undangan<br>Premium</h1>
          <p>${n} pilihan tema eksklusif</p>
          ${ungChips('kl-ung--kolom')}
        </header>
        <div class="kl-deret-seal"><span>Nama Tamu</span><b>Otomatis</b></div>
        <footer class="kl-deret-foot"><span class="kl-deret-lbl">${LBL.map(esc).join(' · ')}</span>${brand}</footer>`,
    };
  };

  /* ---------------- jalankan ---------------- */
  let html;
  if (layout.startsWith('koleksi') || layout === 'toko-sampul') {
    const list = (qs.get('themes') ? qs.get('themes').split(',') : BUN ? BUN.themes : KAT.koleksi).map((t) => t.replace(/[^a-z0-9-]/gi, ''));
    const metas = await Promise.all(list.map(getMeta));
    const basis = BUN ? await getMeta(BUN.basis) : null;
    loadFont('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,600;0,800;1,500&family=Inter:wght@400;500;600&display=swap');
    stage.className = 'l-' + layout + (layout === 'koleksi-grid' ? '' : ' is-koleksi-light');
    if (layout === 'toko-sampul') { document.body.style.width = '1200px'; document.body.style.height = '518px'; }
    const L = koleksi(metas, basis);
    html = (L[layout] || L['koleksi-kipas'])();
  } else {
    const meta = await getMeta((BUN ? BUN.basis : qs.get('theme') || '01-boarding-pass').replace(/[^a-z0-9~-]/gi, ''));
    let pick;
    if (BUN) {
      // gambar gabungan: judul kecil = nama bundel, ponsel memakai tema yang berbeda-beda
      meta.nama = BUN.nama;
      if (BUN.slug) meta.slugContoh = BUN.slug;
      if (BUN.daftarFitur) meta.katalog = Object.assign({}, meta.katalog, { fitur: BUN.daftarFitur });   // daftar fitur umum bundel (bukan khas tema basis)
      const ids = { tamu0: BUN.tamu[0], tamu1: BUN.tamu[1], fitur0: BUN.fitur[0][0], fitur1: BUN.fitur[1][0], fitur2: BUN.fitur[2][0], order: BUN.order };
      const cache = {};
      for (const id of new Set(Object.values(ids))) cache[id] = await getMeta(id);
      pick = (k) => cache[ids[k]] || meta;
      pick.shot = (i) => BUN.fitur[i][1];
    }
    const st = stage.style;
    Object.entries(meta.warna).forEach(([k, v]) => st.setProperty('--' + k, v));
    st.setProperty('--f-judul', meta.font.judul);
    st.setProperty('--f-label', meta.font.label);
    if (meta.font.serif) st.setProperty('--f-seal', meta.font.serif);   // judul berupa huruf sambung → stiker pakai serif
    loadFont(meta.font.url);
    stage.className = 'l-' + layout + (meta.terang ? ' is-light' : '');
    const L = perTema(meta, pick);
    html = (L[layout] || L.utama)();
  }
  stage.innerHTML = html;

  // tanda siap (dipakai skrip render)
  const frames = [...stage.querySelectorAll('iframe')];
  await document.fonts.ready;
  const allReady = () => frames.every((f) => { try { return f.contentDocument.body.dataset.shotReady === '1'; } catch (e) { return false; } });
  const t0 = Date.now();
  while (!allReady() && Date.now() - t0 < 40000) await new Promise((r) => setTimeout(r, 200));
  setTimeout(() => (document.body.dataset.ready = '1'), 400);
})();
