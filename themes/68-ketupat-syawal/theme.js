/* Tema 68 — Ketupat Syawal (Halal Bihalal / Syawalan keluarga, kantor, komunitas)
 * Lebaran siang hari yang cerah & hangat: latar krem gading, hijau pandan muda, kuning janur, cokelat bambu anyaman
 * dan sentuhan koral. Motif: untaian ketupat yang bergantungan & berayun, daun janur, pita anyaman bambu, pelita kecil,
 * garis bedug dan bulan sabit. Semua ilustrasi digambar orisinal sebagai SVG/CSS di file ini.
 * Sampul: untaian ketupat bergoyang dari atas, kipas janur di sudut, emblem ketupat besar, salam "Eid Mubarak",
 *   nama keluarga / instansi, kartu Kepada Yth. (?to=), tanggal, tombol Buka Undangan.
 * "Buka Undangan": isi sampul memudar → ketupat besar muncul di tengah → anyamannya terurai belah ketupat demi belah
 *   ketupat (dari puncak ke bawah) memperlihatkan isi nasi putih bersabit → daun janur mengembang seperti kipas →
 *   ketupat-ketupat kecil berayun masuk dari atas → salam "Minal 'Aidin wal Faizin · Mohon Maaf Lahir & Batin" muncul
 *   → undangan terbuka (±4,4 detik).
 *
 * Boleh memuat salam Islami (Assalamu'alaikum, Taqabbalallahu minna wa minkum, Wassalamu'alaikum).
 *
 * Kolom data (reuni / halal bihalal memakai kolom anak_*):
 *   anak_nama = keluarga / instansi penyelenggara (judul utama) · anak_panggilan = nama pendek (besar di sampul)
 *   anak_angkatan = tahun (mis. "1448 H") · anak_keterangan = tema / tagline (opsional)
 *   anak_arti = sambutan panitia (opsional) · pria_nama = ketua panitia (opsional) · narahubung · dress_code
 *   foto_sampul / anak_foto = foto keluarga (opsional → ilustrasi ketupat)
 *   akad_* = acara 1 (bawaan "Halal Bihalal") · resepsi_* = acara 2 (opsional, bawaan "Ramah Tamah")
 *   kutipan · jamuan · cerita · galeri · rekening = Donasi (hanya tampil bila diisi)
 */
(function () {
  const svg = (p, vb = '0 0 24 24') => `<svg viewBox="${vb}" aria-hidden="true">${p}</svg>`;
  const I = {
    pin: svg('<path d="M12 21s-6.5-6.2-6.5-11a6.5 6.5 0 0 1 13 0c0 4.8-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.3"/>'),
    cal: svg('<rect x="3.5" y="5" width="17" height="15" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/>'),
    clock: svg('<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>'),
    send: svg('<path d="M4 12l16-8-6 16-3-6z"/><path d="M11 14l9-10"/>'),
    shirt: svg('<path d="M8.5 3.5L4 6l1.8 4.2L8 9.3V20.5h8V9.3l2.2.9L20 6l-4.5-2.5c-.6 1.6-2 2.5-3.5 2.5s-2.9-.9-3.5-2.5z"/>'),
    phone: svg('<path d="M6.5 3.5h3l1.5 4.2-2 1.3a11 11 0 0 0 6 6l1.3-2 4.2 1.5v3a2 2 0 0 1-2.2 2A17 17 0 0 1 4.5 5.7a2 2 0 0 1 2-2.2z"/>'),
    moon: svg('<path d="M15.5 3.2a8.8 8.8 0 1 0 5.3 14.6A7.4 7.4 0 1 1 15.5 3.2z"/>'),
    note: svg('<path fill="currentColor" stroke="none" d="M12 3v10.55A4 4 0 1 0 14 17V7h4V3z"/>'),
  };
  const C = { pandan: '#5f9e3f', pandanL: '#93c45e', pandanD: '#2f6b2e', janur: '#f2c94c', janurL: '#f8e08a', janurD: '#d9a521', bamboo: '#b07a3e', bambooD: '#7a4b22', coral: '#e4674e', ink: '#4a3320', rice: '#fffdf5' };
  const rnd = (i, k) => { const x = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453; return x - Math.floor(x); };
  const f1 = (n) => Number(n).toFixed(1);
  // pasangan warna anyaman ketupat [terang, gelap]
  const KP = [[C.pandanL, C.pandan], [C.janurL, C.janur], [C.pandanL, C.janurD], [C.janur, C.pandan]];

  // Ketupat anyaman, kotak 0 0 100 140: tali gantung, belah ketupat 4×4 anyaman, dua ekor janur.
  // cells = true → setiap belah ketupat diberi kelas & arah lepas (untuk animasi anyaman terurai).
  const KTP = (pair = KP[0], cls = 'ks-ktp', opt = {}) => {
    const [a, b] = pair, n = 4, cs = 13, half = 26;
    const cells = [];
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
      const x = -half + i * cs, y = -half + j * cs, even = (i + j) % 2 === 0;
      const cx = x + cs / 2, cy = y + cs / 2;
      const st = opt.cells ? ` class="ks-cell" style="--tx:${f1(cx * 2.6 + (rnd(i, j) - .5) * 30)}px;--ty:${f1(cy * 2.6 + (rnd(j, i) - .5) * 30)}px;--r:${Math.round((rnd(i + 3, j) - .5) * 260)}deg;--del:${f1(.75 + (i + j) * .13 + rnd(i, j + 5) * .08)}s"` : '';
      const line = even
        ? `<path d="M${f1(x + 2)} ${f1(cy - 2.6)}h${cs - 4}M${f1(x + 2)} ${f1(cy + 2.6)}h${cs - 4}" stroke="#fff" stroke-width="1" opacity=".38"/>`
        : `<path d="M${f1(cx - 2.6)} ${f1(y + 2)}v${cs - 4}M${f1(cx + 2.6)} ${f1(y + 2)}v${cs - 4}" stroke="${C.pandanD}" stroke-width="1" opacity=".22"/>`;
      cells.push(`<g${st}><rect x="${x + .5}" y="${y + .5}" width="${cs - 1}" height="${cs - 1}" rx="2.4" fill="${even ? a : b}" stroke="${C.pandanD}" stroke-width="1.1"/>${line}</g>`);
    }
    const inner = opt.cells ? `<g class="ks-rice"><path d="M50 26L86 62 50 98 14 62z" fill="${C.rice}" stroke="${C.janurD}" stroke-width="1.6"/>
        <path d="M50 30L82 62 50 94 18 62z" fill="none" stroke="${C.janurL}" stroke-width="1.2" stroke-dasharray="2 3"/>
        <path d="M55 48a14 14 0 1 0 8.6 23.4A11.6 11.6 0 1 1 55 48z" fill="${C.janur}" stroke="${C.janurD}" stroke-width="1.2"/>
        <path d="M64 52l1.4 3 3.2.4-2.4 2.2.6 3.2-2.8-1.6-2.8 1.6.6-3.2-2.4-2.2 3.2-.4z" fill="${C.coral}"/></g>` : '';
    return `<svg class="${cls}" viewBox="0 0 100 140" aria-hidden="true">
      ${opt.noString ? '' : `<path d="M50 0V24" stroke="${C.bambooD}" stroke-width="1.6"/>`}
      <path d="M45 27c-2-7 12-7 10 0" fill="none" stroke="${b}" stroke-width="3.4" stroke-linecap="round"/>
      <path class="ks-tail" d="M48 97c-3 11-9 20-15 32" fill="none" stroke="${a}" stroke-width="5" stroke-linecap="round"/>
      <path d="M48 97c-3 11-9 20-15 32" fill="none" stroke="${C.pandanD}" stroke-width="1" stroke-linecap="round" opacity=".35"/>
      <path class="ks-tail" d="M52 97c4 12 9 22 12 36" fill="none" stroke="${b}" stroke-width="5" stroke-linecap="round"/>
      <path d="M52 97c4 12 9 22 12 36" fill="none" stroke="${C.pandanD}" stroke-width="1" stroke-linecap="round" opacity=".35"/>
      ${inner}
      <g transform="translate(50 62) rotate(45)">${cells.join('')}<rect class="ks-cellframe" x="-26" y="-26" width="52" height="52" rx="3" fill="none" stroke="${C.pandanD}" stroke-width="1.8"/></g>
    </svg>`;
  };

  // daun janur melengkung (tegak, pangkal di bawah), kotak 0 0 24 140
  const JANUR = (cls = 'ks-janur', id = 'jn') => `<svg class="${cls}" viewBox="0 0 24 140" preserveAspectRatio="none" aria-hidden="true">
    <defs><linearGradient id="${id}" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="${C.pandanL}"/><stop offset=".55" stop-color="#d9d860"/><stop offset="1" stop-color="${C.janurL}"/></linearGradient></defs>
    <path d="M12 140C4 100 3 52 14 0c7 46 7 94-2 140z" fill="url(#${id})" stroke="${C.pandan}" stroke-width="1" stroke-opacity=".55"/>
    <path d="M12 138C9 96 10 50 14 4" fill="none" stroke="${C.pandan}" stroke-width=".9" opacity=".6"/>
  </svg>`;
  // kipas janur: beberapa daun berputar dari satu pangkal
  const JFAN = (cls, angles, id) => `<div class="ks-jfan ${cls}" aria-hidden="true">${angles.map((a, i) => `<span style="--a:${a}deg;--s:${f1(.78 + rnd(i, a) * .3)}">${JANUR('ks-janur', id + i)}</span>`).join('')}</div>`;

  // pelita / lentera kecil, kotak 0 0 40 72
  const PELITA = (cls = 'ks-pelita') => `<svg class="${cls}" viewBox="0 0 40 72" aria-hidden="true">
    <path d="M20 0v10" stroke="${C.bambooD}" stroke-width="1.5"/><circle cx="20" cy="12" r="3" fill="none" stroke="${C.bambooD}" stroke-width="1.6"/>
    <path d="M10 22l10-7 10 7z" fill="${C.coral}" stroke="${C.bambooD}" stroke-width="1.4" stroke-linejoin="round"/>
    <rect x="11" y="22" width="18" height="30" rx="5" fill="${C.janurL}" fill-opacity=".55" stroke="${C.bambooD}" stroke-width="1.5"/>
    <ellipse class="ks-flame" cx="20" cy="38" rx="4" ry="7" fill="${C.janur}"/><ellipse cx="20" cy="40" rx="2" ry="3.6" fill="#fff6c8"/>
    <path d="M15 22v30M25 22v30" stroke="${C.bambooD}" stroke-width=".9" opacity=".5"/>
    <path d="M9 52h22l-3 7H12z" fill="${C.bamboo}" stroke="${C.bambooD}" stroke-width="1.4" stroke-linejoin="round"/>
    <path d="M20 59v6" stroke="${C.coral}" stroke-width="2" stroke-linecap="round"/>
  </svg>`;

  // bedug di atas penyangga bambu, kotak 0 0 160 112
  const BEDUG = (cls = 'ks-bedug') => `<svg class="${cls}" viewBox="0 0 160 112" aria-hidden="true">
    <g fill="none" stroke="${C.bambooD}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
      <path d="M30 108l14-38M130 108l-14-38M38 92h84"/>
      <path d="M36 22h88c6 0 10 11 10 25s-4 25-10 25H36c-6 0-10-11-10-25s4-25 10-25z" fill="${C.bamboo}"/>
      <path d="M46 26l10 42M58 26l10 42M70 26l10 42M82 26l10 42M94 26l10 42M106 26l10 42" stroke="${C.janurL}" stroke-width="1.6" opacity=".85"/>
      <ellipse cx="36" cy="47" rx="10" ry="25" fill="${C.rice}"/>
      <ellipse cx="36" cy="47" rx="6" ry="17" stroke-width="1.2" opacity=".5"/>
      <path d="M8 6c8 4 14 12 18 22" stroke-width="3.4"/><circle cx="7" cy="5" r="4.5" fill="${C.coral}"/>
    </g>
  </svg>`;

  // bulan sabit + bintang
  const MOON = (cls = 'ks-moon') => `<svg class="${cls}" viewBox="0 0 48 48" aria-hidden="true"><path d="M28 5a19 19 0 1 0 15 30A16 16 0 1 1 28 5z" fill="${C.janur}" stroke="${C.janurD}" stroke-width="1.4"/><path d="M38 9l1.6 3.4 3.6.5-2.6 2.5.6 3.6-3.2-1.7-3.2 1.7.6-3.6-2.6-2.5 3.6-.5z" fill="${C.coral}"/></svg>`;

  // untaian ketupat bergantung dari atas: [x%, panjang tali (×1% tinggi), lebar %, warna]
  const HANG = (list, cls = '') => `<div class="ks-hang ${cls}" aria-hidden="true">${list.map(([x, len, w, k], i) => `<span class="ks-hang__i" style="left:${x}%;width:${w}%;--len:${len};--d:${f1(i * -.7)}s"><i class="ks-hang__str"></i>${KTP(KP[k % KP.length], 'ks-ktp', { noString: true })}</span>`).join('')}</div>`;

  // ornamen pemisah: garis janur + ketupat kecil
  const ORN = `<span class="ks-orn" aria-hidden="true"><i></i>${svg(`<g transform="translate(12 12) rotate(45)"><rect x="-6" y="-6" width="12" height="12" rx="1.5" fill="${C.pandan}"/><path d="M-6 0H6M0-6V6" stroke="${C.janurL}" stroke-width="1.6"/></g>`)}<i></i></span>`;

  // lapisan animasi buka undangan
  const OPEN = (greet) => {
    const fan = [-80, -56, -32, -10, 10, 32, 56, 80].map((a, i) => `<span class="ks-o-leaf" style="--a:${a}deg;--del:${f1(1.55 + Math.abs(a) / 200 + i * .02)}s;--s:${f1(.85 + (i % 3) * .1)}">${JANUR('ks-janur', 'jo' + i)}</span>`).join('');
    const minis = [[4, 10, 0], [20, 20, 1], [38, 6, 3], [58, 18, 2], [76, 8, 1], [90, 22, 0]].map(([x, len, k], i) => `<span class="ks-o-mini" style="left:${x}%;--len:${len};--del:${f1(2.0 + i * .1)}s"><i class="ks-hang__str"></i>${KTP(KP[k], 'ks-ktp', { noString: true })}</span>`).join('');
    const sparks = Array.from({ length: 14 }, (_, i) => { const a = (i / 14) * Math.PI * 2; return `<i class="ks-o-spark" style="--tx:${Math.round(Math.cos(a) * 150)}px;--ty:${Math.round(Math.sin(a) * 150)}px;--del:${f1(1.5 + rnd(i, 2) * .4)}s"></i>`; }).join('');
    return `<div class="ks-open" aria-hidden="true">
      <div class="ks-o-glow"></div>
      <div class="ks-o-center"><div class="ks-o-fan">${fan}</div>${sparks}${KTP(KP[0], 'ks-ktp ks-o-ktp', { cells: true })}</div>
      ${minis}
      <div class="ks-o-greet"><small>Minal 'Aidin wal Faizin</small><b>${greet}</b><span>Taqabbalallahu minna wa minkum</span></div>
    </div>`;
  };

  // narahubung "Nama · 0812-…" → nama, nomor & link WhatsApp
  const contactOf = (s) => {
    const raw = String(s || '').trim(); if (!raw) return null;
    const m = raw.match(/\+?\d[\d\s.-]{7,}\d/);
    const num = m ? m[0].trim() : '';
    const name = (m ? raw.replace(m[0], '') : raw).replace(/[·|,:\-–\s]+$/g, '').replace(/^[·|,:\-–\s]+/g, '').trim();
    let wa = num.replace(/\D/g, ''); if (wa.startsWith('0')) wa = '62' + wa.slice(1);
    return { name, num, wa: wa.length >= 9 ? 'https://wa.me/' + wa : '' };
  };

  window.UndanganTheme = {
    render(d, h) {
      const c = d.child, g = d.groom, e0 = d.events[0] || {};
      const fam = c.name || c.nick || 'Keluarga Besar';
      const nick = c.nick || fam;
      const year = String(c.year || '').trim();
      const title = (e) => (!e.title || e.title === 'Akad Nikah' ? 'Halal Bihalal' : e.title === 'Resepsi' ? 'Ramah Tamah' : e.title);
      const t = (s) => h.time(s).replace(':', '.');
      const dt0 = h.parseDate(e0.start);
      const ct = contactOf(d.contact);
      const photo = d.noPhoto ? '' : d.cover || c.photo;
      const head = (shot, tag, text, cls = '') => `<header class="ks-head ${cls}"><span class="ks-tag"${shot ? ` data-shot="${shot}"` : ''}>${tag}</span><h2>${text}</h2>${ORN}</header>`;
      const yearChip = year ? `Syawal ${h.esc(year.replace(/^syawal\s*/i, ''))}` : 'Idulfitri';

      const event = (e, i) => {
        const dt = h.parseDate(e.start);
        const full = h.date(e.start);
        const month = full.replace(/^\S+,?\s*\d+\s*/, '');
        return `
        <article class="ks-event ks-card ${i % 2 ? 'ks-event--alt' : ''}" data-reveal>
          <div class="ks-event__dia"><span><small>${h.esc(full.split(',')[0])}</small><b>${dt ? dt.getDate() : ''}</b></span></div>
          <p class="ks-event__month">${h.esc(month)}</p>
          <h3 class="ks-event__title">${h.esc(title(e))}</h3>
          <p class="ks-event__time">${I.clock}<span>Pukul ${h.esc(t(e.start))}${e.end ? '–' + h.esc(t(e.end)) : ' – selesai'} ${h.esc(e.tz || 'WIB')}</span></p>
          ${e.place || e.address ? `<div class="ks-event__place">${I.pin}<div>${e.place ? `<b>${h.esc(e.place)}</b>` : ''}${e.address ? `<span>${h.esc(e.address)}</span>` : ''}</div></div>` : ''}
          <div class="ks-event__btns">
            ${e.maps ? `<a class="ks-btn ks-btn--sm" href="${h.esc(h.mapsUrl(e))}" target="_blank" rel="noopener">${I.pin}<span>Lihat Lokasi</span></a>` : ''}
            <a class="ks-btn ks-btn--sm ks-btn--line" href="${h.esc(h.calendarUrl({ ...e, title: title(e) }, d))}" target="_blank" rel="noopener">${I.cal}<span>Simpan Tanggal</span></a>
          </div>
        </article>`;
      };

      const cell = (k, label) => `<div class="ks-cd__cell"><span data-cd="${k}">00</span><small>${label}</small></div>`;
      const gift = (label, main, sub, copy) => `
        <article class="ks-gift ks-card" data-reveal>
          <div><small>${label}</small>${main}${sub ? `<span>${sub}</span>` : ''}</div>
          <button type="button" class="ks-btn ks-btn--copy" data-copy="${h.esc(copy)}" data-copied="Tersalin">Salin</button>
        </article>`;
      const emblem = (cls, id) => photo
        ? `<div class="ks-photo ${cls}">${h.img(photo, 'Foto ' + fam)}</div>`
        : `<div class="ks-emblem ${cls}" aria-hidden="true">${JFAN('ks-jfan--emb', [-64, -40, -18, 18, 40, 64], id)}${MOON('ks-moon ks-emblem__moon')}<span class="ks-emblem__k1">${KTP(KP[0])}</span><span class="ks-emblem__k2">${KTP(KP[1])}</span></div>`;

      return `
<!-- Sampul: untaian ketupat, kipas janur, pita anyaman & salam Lebaran -->
<section class="ks-cover" id="cover" data-shot="cover">
  <div class="ks-c-bg" aria-hidden="true">
    <i class="ks-weave ks-weave--top"></i>
    ${HANG([[2, 3, 13, 0], [16, 9, 11, 1], [73, 8, 11, 3], [85, 2, 13, 2]], 'ks-hang--cover')}
    ${JFAN('ks-jfan--bl', [8, 26, 44, 62, 80], 'jbl')}
    ${JFAN('ks-jfan--br', [-8, -26, -44, -62, -80], 'jbr')}
    <i class="ks-weave ks-weave--bot"></i>
  </div>
  <div class="ks-c-top"><span class="ks-chip">${I.moon}<span>Halal Bihalal${year ? ' · ' + h.esc(year) : ''}</span></span></div>
  <div class="ks-c-emb">${emblem('ks-emb--cover', 'jec')}</div>
  <p class="ks-c-ar" lang="ar" dir="rtl">عِيدٌ مُبَارَكٌ</p>
  <div class="ks-c-name">
    <p class="ks-c-kicker">Undangan Silaturahmi</p>
    <h1>${h.esc(nick)}</h1>
    ${c.name && c.name !== nick ? `<p class="ks-c-full">${h.esc(c.name)}</p>` : ''}
  </div>
  <div class="ks-guest">
    <small>Kepada Yth.</small><b>${h.esc(h.guest || 'Bapak/Ibu/Saudara/i')}</b>
  </div>
  ${dt0 ? `<p class="ks-c-date">${I.cal}<span>${h.esc(h.date(e0.start))}</span></p>` : ''}
  <div class="ks-c-actions">
    <button type="button" class="ks-btn ks-btn--big" data-open>${MOON('ks-btn__moon')}<span>Buka Undangan</span></button>
  </div>
  ${OPEN('Mohon Maaf Lahir &amp; Batin')}
</section>

<main id="main">
  <!-- 1. Salam & keluarga penyelenggara -->
  <section class="ks-sec ks-sec--cream ks-intro" data-shot="couple">
    ${HANG([[3, 1, 11, 1], [86, 4, 11, 0]], 'ks-hang--sec')}
    <p class="ks-salam" data-reveal>Assalamu'alaikum Warahmatullahi Wabarakatuh</p>
    <p class="ks-ar" lang="ar" dir="rtl" data-reveal>تَقَبَّلَ اللهُ مِنَّا وَمِنْكُمْ</p>
    <p class="ks-ar-tr" data-reveal>Taqabbalallahu minna wa minkum</p>
    <p class="ks-lead" data-reveal>Dalam suasana Idulfitri yang penuh berkah, dengan segala kerendahan hati kami mengundang Bapak/Ibu/Saudara/i untuk hadir dalam acara Halal Bihalal:</p>
    <article class="ks-fam ks-card" data-reveal>
      ${emblem('ks-emb--card', 'jek')}
      <span class="ks-fam__chip">${yearChip}</span>
      <h3 class="ks-fam__name">${h.esc(fam)}</h3>
      ${c.info ? `<p class="ks-fam__info">“${h.esc(c.info)}”</p>` : ''}
      ${g.name ? `<div class="ks-fam__lead"><small>Ketua Panitia</small><p>${h.esc(g.name)}</p></div>` : ''}
    </article>
    ${c.meaning ? `<figure class="ks-letter" data-reveal><small>Sambutan Panitia</small><p>${h.esc(c.meaning)}</p></figure>` : ''}
  </section>

  ${d.couplephoto && d.couplephoto !== photo && !d.noPhoto ? `
  <section class="ks-sec ks-sec--janur ks-family">
    ${head('', 'Kebersamaan', 'Potret Keluarga')}
    <div class="ks-photo ks-photo--wide" data-reveal>${h.img(d.couplephoto, 'Foto bersama')}</div>
  </section>` : ''}

  ${d.quote ? `
  <section class="ks-sec ks-sec--janur ks-quote-sec">
    ${head('', 'Pesan Silaturahmi', 'Sambung Kasih')}
    <figure class="ks-quote ks-card" data-reveal>
      ${MOON('ks-moon ks-quote__moon')}
      <blockquote>${h.esc(d.quote)}</blockquote>${d.quoteSource ? `<figcaption>${h.esc(d.quoteSource)}</figcaption>` : ''}
    </figure>
  </section>` : ''}

  <!-- 2. Acara -->
  <section class="ks-sec ks-sec--pandan ks-events">
    ${head('events', 'Waktu &amp; Tempat', 'Rangkaian Acara')}
    <div class="ks-events__list">${d.events.map(event).join('')}</div>
  </section>

  ${e0.start || d.dress || ct ? `
  <!-- 3. Hitung mundur, dress code & narahubung -->
  <section class="ks-sec ks-sec--cream ks-count">
    ${head('', 'Hitung Hari', 'Menuju Hari Bersua')}
    ${e0.start ? `<div class="ks-cd" data-countdown="${h.esc(e0.start)}" data-shot="countdown" data-reveal>
      <div class="ks-cd__grid">${cell('d', 'Hari')}${cell('h', 'Jam')}${cell('m', 'Menit')}${cell('s', 'Detik')}</div>
    </div>` : ''}
    ${d.dress || ct ? `<div class="ks-info" data-reveal>
      ${d.dress ? `<div class="ks-info__i ks-card">${I.shirt}<div><small>Dress Code</small><b>${h.esc(d.dress)}</b></div></div>` : ''}
      ${ct ? `<div class="ks-info__i ks-card">${I.phone}<div><small>Narahubung</small><b>${h.esc(ct.name || ct.num)}</b>${ct.name && ct.num ? `<span>${h.esc(ct.num)}</span>` : ''}</div>${ct.wa ? `<a class="ks-btn ks-btn--sm ks-btn--wa" href="${h.esc(ct.wa)}" target="_blank" rel="noopener">Chat</a>` : ''}</div>` : ''}
    </div>` : ''}
    ${PELITA('ks-pelita ks-count__pel ks-count__pel--l')}${PELITA('ks-pelita ks-count__pel ks-count__pel--r')}
  </section>` : ''}

  ${d.dishes.length ? `
  <section class="ks-sec ks-sec--janur ks-menu">
    ${head('', 'Hidangan Lebaran', 'Jamuan Silaturahmi')}
    <article class="ks-tampah" data-reveal>
      <span class="ks-tampah__k">${KTP(KP[0], 'ks-ktp', { noString: true })}</span><span class="ks-tampah__k ks-tampah__k--2">${KTP(KP[1], 'ks-ktp', { noString: true })}</span>
      <ul>${d.dishes.map((x) => `<li><i aria-hidden="true"></i><span>${h.esc(x)}</span></li>`).join('')}</ul>
      <p>Mari bersantap bersama sambil saling bermaafan.</p>
    </article>
  </section>` : ''}

  ${d.story.length ? `
  <section class="ks-sec ks-sec--cream ks-story-sec">
    ${head('story', 'Jejak Keluarga', 'Kisah ' + h.esc(nick))}
    <ol class="ks-story">${d.story.map((s, i) => `
      <li data-reveal><span class="ks-story__dot" aria-hidden="true">${KTP(KP[i % KP.length], 'ks-ktp', { noString: true })}</span><div class="ks-card"><small>${h.esc(s.date)}</small><h3>${h.esc(s.title)}</h3><p>${h.esc(s.text)}</p></div></li>`).join('')}
    </ol>
  </section>` : ''}

  ${d.gallery.length && !d.noPhoto ? `
  <section class="ks-sec ks-sec--janur">
    ${head('gallery', 'Kenangan', 'Galeri Keluarga')}
    <div class="ks-gallery">${d.gallery.map((u, i) => `
      <button class="ks-shot" data-reveal data-zoom="${h.esc(u)}" aria-label="Perbesar foto ${i + 1}">${h.img(u, 'Foto ' + (i + 1))}</button>`).join('')}
    </div>
  </section>` : ''}

  <section class="ks-sec ks-sec--pandan ks-rsvp">
    ${head('rsvp', 'RSVP', 'Konfirmasi Kehadiran')}
    <form class="ks-form ks-card" data-rsvp data-reveal>
      <label>Nama<input name="nama" maxlength="60" required autocomplete="name"></label>
      <fieldset class="ks-choice"><legend>Kehadiran</legend>
        <label><input type="radio" name="hadir" value="Hadir" checked><span>Hadir</span></label>
        <label><input type="radio" name="hadir" value="Tidak Hadir"><span>Tidak Hadir</span></label>
        <label><input type="radio" name="hadir" value="Masih Ragu"><span>Ragu</span></label>
      </fieldset>
      <label>Jumlah Tamu<select name="jumlah"><option>1</option><option>2</option><option>3</option><option>4</option><option>5</option><option>6</option></select></label>
      <label>Ucapan &amp; Doa<textarea name="ucapan" rows="3" maxlength="500" placeholder="Tulis ucapan Lebaran &amp; doa terbaik"></textarea></label>
      <button type="submit" class="ks-btn">${I.send}<span>Kirim</span></button>
      <p class="ks-form__done" data-rsvp-done hidden>Terima kasih! Sampai bersua di acara Halal Bihalal.</p>
    </form>
  </section>

  ${d.gifts.length || d.giftAddress ? `
  <section class="ks-sec ks-sec--janur ks-gifts">
    ${head('gift', 'Tanda Kasih', 'Donasi Keluarga')}
    <p class="ks-lead" data-reveal>Kehadiran Bapak/Ibu/Saudara/i adalah anugerah bagi kami. Bagi yang ingin turut berbagi untuk kas keluarga &amp; santunan, dapat melalui:</p>
    ${d.gifts.map((x) => gift(h.esc(x.bank), `<b class="ks-num">${h.esc(x.number)}</b>`, x.name ? 'a.n. ' + h.esc(x.name) : '', x.number)).join('')}
    ${d.giftAddress ? gift('Alamat Kirim', '', h.esc(d.giftAddress), d.giftAddress) : ''}
  </section>` : ''}

  <section class="ks-sec ks-sec--cream ks-wishes-sec">
    ${head('wishes', 'Kartu Lebaran', 'Ucapan &amp; Doa')}
    <div class="ks-wishes" data-wishes></div>
  </section>

  <footer class="ks-footer">
    ${HANG([[3, 2, 12, 0], [17, 8, 10, 1], [75, 7, 10, 3], [86, 1, 12, 2]], 'ks-hang--foot')}
    ${BEDUG()}
    <p class="ks-ar ks-footer__ar" lang="ar" dir="rtl" data-reveal>مِنَ الْعَائِدِينَ وَالْفَائِزِينَ</p>
    <p class="ks-footer__mmlb" data-reveal><span>Minal 'Aidin wal Faizin</span><b>Mohon Maaf Lahir &amp; Batin</b></p>
    <p class="ks-closing" data-reveal>Merupakan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir untuk saling memaafkan dan mempererat tali silaturahmi.</p>
    <p class="ks-salam ks-salam--end">Wassalamu'alaikum Warahmatullahi Wabarakatuh</p>
    <small class="ks-footer__cap">Kami yang bersilaturahmi</small>
    <p class="ks-footer__host">${h.esc(fam)}</p>
    ${g.name ? `<p class="ks-footer__sub">Ketua Panitia: ${h.esc(g.name)}</p>` : ''}
    ${d.photoCredit ? `<small class="ks-footer__fine">Foto: ${h.esc(d.photoCredit)}</small>` : ''}
    ${h.brand ? `<small class="ks-footer__fine">Undangan digital oleh ${h.esc(h.brand)}</small>` : ''}
    <i class="ks-weave ks-weave--foot" aria-hidden="true"></i>
  </footer>
</main>

<div class="ks-lightbox" hidden><button class="ks-lightbox__close" aria-label="Tutup">×</button><img alt=""></div>
<button class="ks-music" data-music aria-label="Putar/hentikan musik">${I.note}</button>`;
    },

    renderWish(w, h) {
      return `<article class="ks-wish"><i class="ks-wish__k" aria-hidden="true"></i><header><b>${h.esc(w.nama)}</b>${w.kehadiran ? `<span>${h.esc(w.kehadiran)}</span>` : ''}</header><p>${h.esc(w.ucapan)}</p></article>`;
    },

    mount(root) {
      const lb = root.querySelector('.ks-lightbox'), img = lb.querySelector('img');
      const close = () => { lb.hidden = true; img.src = ''; };
      root.querySelectorAll('[data-zoom]').forEach((b) => b.addEventListener('click', () => { if (!b.dataset.zoom) return; img.src = b.dataset.zoom; lb.hidden = false; }));
      lb.addEventListener('click', close);
      document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
    },

    onOpen(root) {
      // isi sampul memudar → ketupat besar muncul → anyaman terurai belah demi belah → janur mengembang →
      // ketupat kecil berayun masuk → "Mohon Maaf Lahir & Batin" → undangan terbuka
      const cover = root.querySelector('#cover');
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) { cover.classList.add('is-gone'); return Promise.resolve(); }
      cover.classList.add('is-opening');
      return new Promise((ok) => {
        setTimeout(() => cover.classList.add('is-leaving'), 3700);
        setTimeout(() => cover.classList.add('is-reveal'), 4000);
        setTimeout(() => { if (!document.body.classList.contains('u-slide')) cover.classList.add('is-gone'); ok(); }, 4400);
      });
    },
  };
})();
