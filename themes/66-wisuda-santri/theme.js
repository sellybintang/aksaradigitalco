/* Tema 66 — Wisuda Santri (Wisuda Tahfidz / Pesantren / Madrasah)
 * Wisuda islami yang khidmat & hangat: mushaf terbuka di atas rehal kayu berukir, lentera (fanous) yang melayang dengan
 * cahaya keemasan, bulan sabit & bintang, pita arabesk berjalin emas, dan medali "syamsah" (roset matahari khas iluminasi
 * mushaf) sebagai bingkai nama. Semua ilustrasi orisinal (SVG/CSS) di file ini — tanpa wajah, tanpa logo pesantren.
 * PENGECUALIAN aturan netral agama: tema ini memang islami → selalu menampilkan Bismillah (teks Arab + latin), salam
 * pembuka "Assalamu'alaikum Warahmatullahi Wabarakatuh", penutup "Jazakumullahu khairan · Wassalamu'alaikum …".
 * Kutipan kosong → QS. Al-Mujadilah: 11 (teks Arab + terjemahan). Kutipan diisi → kutipan klien (tanpa teks Arab).
 * Sampul: rehal setengah terlipat dengan mushaf setengah terbuka bercahaya, lentera kecil melayang pelan, nama + gelar.
 * "Buka Undangan": isi sampul memudar & rehal ke tengah → rehal terbuka lebar dan mushaf terhampar → tiga lembar halaman
 * berbalik pelan (kiri → kanan) → cahaya emas naik dari bawah bersama lentera yang melayang → nama muncul di dalam
 * medali syamsah emas yang mekar kelopak demi kelopak → cahaya gading memenuhi layar → undangan.
 * Palet: hijau zamrud tua & teal, krem hangat, emas. Font: El Messiri (judul, nama, angka), Amiri (teks Arab & aksen
 * miring), Mulish (teks & label).
 *
 * Kolom Sheets (tab Wisuda):
 *   anak_nama (tanpa gelar) · anak_panggilan · anak_gelar (boleh kosong untuk santri) · anak_jurusan (mis. "Program Tahfidz")
 *   anak_kampus (mis. "Pondok Pesantren Darul Ilmi") · anak_angkatan (tahun wisuda)
 *   anak_keterangan (prestasi, mis. "Hafidzah 30 Juz · Mumtaz" → medali emas, opsional) · anak_arti (pesan, opsional)
 *   anak_foto / foto_sampul (opsional, kosong → ilustrasi mushaf & syamsah) · pria_nama = Ayah · wanita_nama = Ibu (opsional)
 *   akad_* = acara 1 (bawaan "Haflah Akhirussanah & Wisuda Tahfidz") · resepsi_* = acara 2 opsional (bawaan "Tasyakuran Keluarga")
 *   kutipan (opsional) · jamuan · cerita · galeri · foto_berdua = foto keluarga · rekening / alamat_kado = Kado Wisuda
 */
(function () {
  const svg = (p, vb = '0 0 24 24', cls = '') => `<svg${cls ? ` class="${cls}"` : ''} viewBox="${vb}" aria-hidden="true">${p}</svg>`;
  const I = {
    pin: svg('<path d="M12 21s-6.5-6.2-6.5-11a6.5 6.5 0 0 1 13 0c0 4.8-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.3"/>'),
    cal: svg('<rect x="3.5" y="5" width="17" height="15" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/>'),
    clock: svg('<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>'),
    send: svg('<path d="M4 12l16-8-6 16-3-6z"/><path d="M11 14l9-10"/>'),
    book: svg('<path d="M12 7.2C9.6 5.4 6.6 5 3.5 5.6v12.2c3.1-.6 6.1-.2 8.5 1.6 2.4-1.8 5.4-2.2 8.5-1.6V5.6C17.4 5 14.4 5.4 12 7.2z"/><path d="M12 7.2v12.2"/>'),
    gift: svg('<rect x="3.5" y="9" width="17" height="11" rx="1.5"/><path d="M2.5 9h19M12 9v11M12 9S10.5 4 7.8 4.6C5.4 5.2 7 9 12 9zm0 0s1.5-5 4.2-4.4C18.6 5.2 17 9 12 9z"/>'),
    moon: svg('<path d="M15.5 3.6a8.6 8.6 0 1 0 4.9 13.7A7 7 0 0 1 15.5 3.6z"/>'),
    note: svg('<path fill="currentColor" stroke="none" d="M12 3v10.55A4 4 0 1 0 14 17V7h4V3z"/>'),
  };
  const pad = (n) => String(n).padStart(2, '0');
  const rnd = (i, k) => { const x = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453; return x - Math.floor(x); };
  const f1 = (n) => n.toFixed(1);

  // teks Arab (diperiksa: Bismillah, QS. Al-Mujadilah: 11 potongan, Jazakumullahu khairan)
  const AR_BISMILLAH = 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ';
  const AR_AYAT = 'يَرْفَعِ اللَّهُ الَّذِينَ آمَنُوا مِنكُمْ وَالَّذِينَ أُوتُوا الْعِلْمَ دَرَجَاتٍ';
  const AR_JAZAK = 'جَزَاكُمُ اللَّهُ خَيْرًا';

  // gradasi & simbol bersama — dipakai semua SVG di halaman
  const DEFS = `<svg class="ws-defs" width="0" height="0" aria-hidden="true" focusable="false"><defs>
    <linearGradient id="ws-gold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#8d6a26"/><stop offset=".3" stop-color="#d3ad5c"/><stop offset=".52" stop-color="#f8e8b6"/><stop offset=".74" stop-color="#c39b4a"/><stop offset="1" stop-color="#e7cc8a"/></linearGradient>
    <linearGradient id="ws-gold-v" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f6e4ab"/><stop offset=".55" stop-color="#c9a24f"/><stop offset="1" stop-color="#8d6a26"/></linearGradient>
    <linearGradient id="ws-wood" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#b47a45"/><stop offset=".5" stop-color="#8a5429"/><stop offset="1" stop-color="#5c3417"/></linearGradient>
    <linearGradient id="ws-wood-d" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#7b4a25"/><stop offset="1" stop-color="#43250f"/></linearGradient>
    <linearGradient id="ws-page" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fffaf0"/><stop offset=".7" stop-color="#f3e6c6"/><stop offset="1" stop-color="#dcc79c"/></linearGradient>
    <linearGradient id="ws-leather" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#0a3a2d"/><stop offset=".5" stop-color="#14614c"/><stop offset="1" stop-color="#0a3a2d"/></linearGradient>
    <radialGradient id="ws-glow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fbe7a8" stop-opacity=".7"/><stop offset=".5" stop-color="#d9b257" stop-opacity=".2"/><stop offset="1" stop-color="#d9b257" stop-opacity="0"/></radialGradient>
    <radialGradient id="ws-flame" cx=".5" cy=".55" r=".55"><stop offset="0" stop-color="#fffbe6"/><stop offset=".45" stop-color="#ffe08a"/><stop offset="1" stop-color="#e3a53a"/></radialGradient>
    <symbol id="ws-lamp" viewBox="0 0 40 84">
      <circle cx="20" cy="44" r="19" fill="url(#ws-glow)"/>
      <path d="M20 2v6" stroke="url(#ws-gold)" stroke-width="1.4" fill="none"/>
      <circle cx="20" cy="3.5" r="2.2" fill="none" stroke="url(#ws-gold)" stroke-width="1.2"/>
      <path d="M13 18Q13 9 20 7.5Q27 9 27 18Z" fill="url(#ws-gold)"/>
      <path d="M10.5 18h19l-2 3h-15z" fill="url(#ws-gold-v)"/>
      <path d="M12.5 21h15l1.6 30h-18.2z" fill="url(#ws-flame)" opacity=".95"/>
      <path d="M12.5 21h15l1.6 30h-18.2zM16.6 21l-.6 30M23.4 21l.6 30" fill="none" stroke="#9a7430" stroke-width=".9"/>
      <path d="M16 30q4-5 8 0q-4 5-8 0zM16 42q4-5 8 0q-4 5-8 0z" fill="none" stroke="#a87d2f" stroke-width=".7" opacity=".8"/>
      <path d="M9.6 51h20.8l-2.4 4h-16z" fill="url(#ws-gold-v)"/>
      <path d="M12 55h16l-8 10z" fill="url(#ws-gold)"/>
      <path d="M20 65v8" stroke="url(#ws-gold)" stroke-width="1.2"/>
      <circle cx="20" cy="76" r="2.4" fill="url(#ws-gold)"/>
    </symbol>
  </defs></svg>`;
  const LAMP = (cls = '') => `<svg class="ws-lamp ${cls}" viewBox="0 0 40 84" aria-hidden="true"><use href="#ws-lamp"/></svg>`;

  // bulan sabit + bintang
  const STAR5 = (cx, cy, r) => Array.from({ length: 10 }, (_, i) => { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * .45 : r; return `${f1(cx + rr * Math.cos(a))} ${f1(cy + rr * Math.sin(a))}`; }).join('L');
  const CRESCENT = (cls = '') => svg(`<path d="M27 6a17 17 0 1 0 0 32A13.5 13.5 0 1 1 27 6z" fill="url(#ws-gold)"/><path d="M${STAR5(34, 15, 5)}Z" fill="url(#ws-gold)"/>`, '0 0 44 44', 'ws-crescent ' + cls);

  // pembatas: garis – titik – bulan sabit & bintang – titik – garis
  const DIV = svg(`<path d="M2 11H56M104 11h54"/><circle cx="62" cy="11" r="1.6" class="f"/><circle cx="98" cy="11" r="1.6" class="f"/>
    <path class="f" d="M84 3.5a8 8 0 1 0 0 15A6.3 6.3 0 1 1 84 3.5z"/><path class="f" d="M${STAR5(87.5, 8, 2.6)}Z"/>`, '0 0 160 22', 'ws-div');

  // Syamsah (roset matahari khas iluminasi mushaf): kelopak runcing + cincin ganda + cincin titik.
  // Kelopak memakai --i agar bisa mekar berurutan; cincin memakai pathLength=100 agar bisa "tergambar".
  const SHAMSA = (cls = '', n = 16, o = {}) => {
    const R0 = o.r0 || 66, R1 = o.r1 || 94, c = 100, w = Math.PI / n;
    const P = (a, r) => `${f1(c + r * Math.cos(a))} ${f1(c + r * Math.sin(a))}`;
    let pet = '', mini = '';
    for (let i = 0; i < n; i++) {
      const a = -Math.PI / 2 + i * 2 * w;
      pet += `<path class="ws-petal" style="--i:${i}" d="M${P(a - w, R0)}Q${P(a - w * .35, R0 + (R1 - R0) * .62)} ${P(a, R1)}Q${P(a + w * .35, R0 + (R1 - R0) * .62)} ${P(a + w, R0)}Z"/>`;
      mini += `<circle class="ws-petal__dot" cx="${f1(c + (R0 + (R1 - R0) * .42) * Math.cos(a))}" cy="${f1(c + (R0 + (R1 - R0) * .42) * Math.sin(a))}" r="1.6"/>`;
      mini += `<circle class="ws-petal__dot" cx="${f1(c + (R1 + 4) * Math.cos(a))}" cy="${f1(c + (R1 + 4) * Math.sin(a))}" r="1.3"/>`;
    }
    return svg(`<g class="ws-shamsa__pets">${pet}${mini}</g>
      <circle class="ws-ring" pathLength="100" cx="100" cy="100" r="${R0}"/>
      <circle class="ws-ring ws-ring--thin" pathLength="100" cx="100" cy="100" r="${R0 - 5}"/>
      <circle class="ws-ring ws-ring--dot" cx="100" cy="100" r="${R0 - 10}"/>`, '0 0 200 200', 'ws-shamsa ' + cls);
  };

  // Rehal kayu (papan bersilang) + mushaf terbuka dilihat dari samping, halaman seperti sayap melengkung.
  // .ws-board--a/--b berputar pada engsel (120,126); .ws-wing--l/--r berputar pada punggung buku (120,114);
  // .ws-leaf = lembar halaman yang berbalik (scaleX 1 → -1 pada punggung buku).
  const WING = 'M120 108C108 80 82 60 44 52L48 60C82 68 106 88 120 116Z';
  const COVER = 'M120 121C106 93 82 72 46 64L43 68C80 77 104 97 120 125Z';
  const LEAF = 'M120 110C108 80 82 58 44 50C82 60 106 82 120 114Z';
  const LINES = [2.2, 4.4, 6.4].map((k) => `<path d="M120 ${108 + k}C${f1(108 - k * .3)} ${f1(80 + k)} ${f1(82 + k * .1)} ${f1(60 + k)} ${f1(44 + k * .55)} ${f1(52 + k)}"/>`).join('');
  const wing = (side) => `<g class="ws-wing ws-wing--${side}"${side === 'r' ? '' : ''}><g${side === 'r' ? ' transform="translate(240 0) scale(-1 1)"' : ''}>
      <path d="${COVER}" fill="url(#ws-leather)" stroke="url(#ws-gold)" stroke-width=".8"/>
      <path d="${WING}" fill="url(#ws-page)" stroke="#b8924a" stroke-width=".7"/>
      <g class="ws-wing__lines">${LINES}</g>
      <path d="M118 104C106 78 82 58 46 51" fill="none" stroke="url(#ws-gold)" stroke-width="1.6" stroke-linecap="round"/>
    </g></g>`;
  const BOARD = (cls, x0, x1) => {
    // papan dari (x0,70) ke (x1,174), tebal ±5
    const dx = x1 - x0, dy = 104, L = Math.hypot(dx, dy), nx = -dy / L * 5, ny = dx / L * 5;
    const p = (x, y, s) => `${f1(x + nx * s)} ${f1(y + ny * s)}`;
    return `<g class="ws-board ${cls}">
      <path d="M${p(x0, 70, -1)}L${p(x1, 174, -1)}L${p(x1, 174, 1)}L${p(x0, 70, 1)}Z" fill="url(#${cls === 'ws-board--b' ? 'ws-wood-d' : 'ws-wood'})"/>
      <path d="M${p(x0 + dx * .06, 70 + dy * .06, 0)}L${p(x0 + dx * .4, 70 + dy * .4, 0)}M${p(x0 + dx * .62, 70 + dy * .62, 0)}L${p(x0 + dx * .94, 70 + dy * .94, 0)}" stroke="url(#ws-gold)" stroke-width=".9" stroke-dasharray="5 2 1 2" fill="none" opacity=".85"/>
      <path d="M${p(x1, 174, -1.6)}L${p(x1, 174, 1.6)}" stroke="#3a1f0b" stroke-width="5" stroke-linecap="round"/>
    </g>`;
  };
  const REHAL = (cls = '') => svg(`
    <ellipse class="ws-rehal__glow" cx="120" cy="74" rx="118" ry="78" fill="url(#ws-glow)"/>
    <ellipse cx="120" cy="181" rx="78" ry="5" fill="#000" opacity=".28"/>
    ${BOARD('ws-board--b', 190, 60)}
    ${BOARD('ws-board--a', 50, 180)}
    <circle cx="120" cy="126" r="4.6" fill="url(#ws-gold)"/><circle cx="120" cy="126" r="1.6" fill="#5c3417"/>
    <g class="ws-book">
      ${wing('l')}${wing('r')}
      <path d="M120 106V124" stroke="#7a5a22" stroke-width="1.2"/>
      <path class="ws-leaf" style="--i:0" d="${LEAF}"/>
      <path class="ws-leaf" style="--i:1" d="${LEAF}"/>
      <path class="ws-leaf" style="--i:2" d="${LEAF}"/>
      <path d="M119 112q-2 14 -6 22M121 112q2 13 7 20" fill="none" stroke="#a3262f" stroke-width="1.4" stroke-linecap="round"/>
    </g>`, '0 0 240 190', 'ws-rehal ' + cls);

  // segel prestasi: syamsah kecil + pita
  const SEAL = (info, h) => `<div class="ws-seal" data-reveal><span class="ws-seal__art">${SHAMSA('ws-seal__shamsa', 12, { r0: 60, r1: 92 })}<i>${I.book}</i></span><span class="ws-seal__band"><small>Prestasi</small><b>${h.esc(info)}</b></span></div>`;

  // lentera kecil yang melayang pelan (latar)
  const FLOAT = (n, seed, cls = '') => `<div class="ws-float ${cls}" aria-hidden="true">${Array.from({ length: n }, (_, i) => {
    const x = (6 + rnd(i, seed) * 88).toFixed(1), s = (14 + rnd(i, seed + 1) * 16).toFixed(0), d = (-rnd(i, seed + 2) * 16).toFixed(2), t = (14 + rnd(i, seed + 3) * 10).toFixed(2), sw = ((rnd(i, seed + 4) - .5) * 40).toFixed(0);
    return `<span style="left:${x}%;--s:${s}px;--d:${d}s;--t:${t}s;--sw:${sw}px">${LAMP()}</span>`;
  }).join('')}</div>`;

  // lentera pembukaan: naik dari bawah layar bersama cahaya emas
  const FLY = (n) => `<div class="ws-fly" aria-hidden="true">${Array.from({ length: n }, (_, i) => {
    const x = (4 + rnd(i, 71) * 92).toFixed(1), s = (18 + rnd(i, 72) * 26).toFixed(0), d = (rnd(i, 73) * 1.3).toFixed(2), t = (2.6 + rnd(i, 74) * 1.4).toFixed(2), sw = ((rnd(i, 75) - .5) * 70).toFixed(0);
    return `<span style="left:${x}%;--s:${s}px;--d:${d}s;--t:${t}s;--sw:${sw}px">${LAMP()}</span>`;
  }).join('')}</div>`;

  // titik cahaya berkelip
  const DUST = (n, seed) => `<div class="ws-dust" aria-hidden="true">${Array.from({ length: n }, (_, i) => {
    const x = (rnd(i, seed) * 100).toFixed(1), y = (rnd(i, seed + 1) * 100).toFixed(1), s = (1.5 + rnd(i, seed + 2) * 3.5).toFixed(1), d = (rnd(i, seed + 3) * 6).toFixed(2), t = (3 + rnd(i, seed + 4) * 4).toFixed(2);
    return `<i style="left:${x}%;top:${y}%;--s:${s}px;--d:${d}s;--t:${t}s"></i>`;
  }).join('')}</div>`;

  // pita arabesk berjalin (atas & bawah kartu / bingkai)
  const BAND = (cls = '') => `<i class="ws-band ${cls}" aria-hidden="true"></i>`;

  window.UndanganTheme = {
    render(d, h) {
      const c = d.child, g = d.groom, b = d.bride, e0 = d.events[0] || {};
      const name = c.name || c.nick || 'Wisudawan';
      const nick = c.nick || name.split(' ')[0];
      const deg = String(c.degree || '').trim();
      const nameDeg = `${h.esc(name)}${deg ? `<span class="ws-deg">, ${h.esc(deg)}</span>` : ''}`;
      const year = String(c.year || '').trim();
      const dt = h.parseDate(e0.start);
      const fmt = (o, s) => { const x = h.parseDate(s || e0.start); return x ? new Intl.DateTimeFormat('id-ID', o).format(x) : ''; };
      const t = (s) => h.time(s).replace(':', '.');
      const title = (e) => (!e.title || e.title === 'Akad Nikah' ? 'Haflah Akhirussanah & Wisuda Tahfidz' : e.title === 'Resepsi' ? 'Tasyakuran Keluarga' : e.title);
      const ini = (nick.trim()[0] || '?').toUpperCase();
      const parents = [g.name ? `Bapak ${h.esc(g.name)}` : '', b.name ? `Ibu ${h.esc(b.name)}` : ''].filter(Boolean);
      const heroPhoto = d.noPhoto ? '' : d.cover || c.photo;
      const gradPhoto = d.noPhoto ? '' : c.photo || d.cover;
      const prog = [c.major, c.school].filter(Boolean).map(h.esc);
      const head = (kicker, text) => `<header class="ws-head" data-reveal><small>${kicker}</small><h2>${text}</h2>${DIV}</header>`;
      const medal = (cls, inner) => `<div class="ws-medal ${cls}">${SHAMSA('ws-medal__shamsa')}<div class="ws-medal__disc">${inner}</div></div>`;
      const emblem = `<span class="ws-emblem">${I.book}<b>${h.esc(ini)}</b></span>`;

      const event = (e, i) => {
        const ed = h.parseDate(e.start);
        const ev = { ...e, title: title(e) };
        return `
        <article class="ws-event" data-reveal>
          ${BAND('ws-band--top')}
          <span class="ws-event__no" aria-hidden="true">${I.moon}<b>${i + 1}</b></span>
          <h3>${h.esc(ev.title)}</h3>
          <div class="ws-event__date">
            <span>${h.esc(fmt({ weekday: 'long' }, e.start))}</span>
            <b>${ed ? pad(ed.getDate()) : ''}</b>
            <span>${h.esc(fmt({ month: 'long', year: 'numeric' }, e.start))}</span>
          </div>
          <p class="ws-event__time">${I.clock}<span>Pukul ${h.esc(t(e.start))}${e.end ? ' – ' + h.esc(t(e.end)) : ' – selesai'} ${h.esc(e.tz || 'WIB')}</span></p>
          <p class="ws-event__place"><b>${h.esc(e.place)}</b>${e.address ? `<span>${h.esc(e.address)}</span>` : ''}</p>
          <div class="ws-event__btns">
            ${e.maps ? `<a class="ws-btn ws-btn--line" href="${h.esc(h.mapsUrl(e))}" target="_blank" rel="noopener">${I.pin}<span>Lihat Lokasi</span></a>` : ''}
            <a class="ws-btn ws-btn--line" href="${h.esc(h.calendarUrl(ev, d))}" target="_blank" rel="noopener">${I.cal}<span>Simpan Tanggal</span></a>
          </div>
          ${BAND('ws-band--bottom')}
        </article>`;
      };
      const OCT = svg('<path d="M30 3h40l27 27v40L70 97H30L3 70V30z"/><path class="t" d="M32 8h36l24 24v36L68 92H32L8 68V32z"/>', '0 0 100 100', 'ws-cd__oct');
      const cell = (k, label) => `<div class="ws-cd">${OCT}<span data-cd="${k}">00</span><small>${label}</small></div>`;

      return `
${DEFS}

<!-- Sampul: rehal & mushaf bercahaya -->
<section class="ws-cover" id="cover" data-shot="cover">
  <div class="ws-cover__bg" aria-hidden="true"></div>
  ${FLOAT(7, 5, 'ws-float--cover')}
  ${DUST(26, 3)}
  <div class="ws-frame" aria-hidden="true">${BAND('ws-band--top')}${BAND('ws-band--bottom')}<i class="ws-frame__rose ws-frame__rose--tl"></i><i class="ws-frame__rose ws-frame__rose--tr"></i><i class="ws-frame__rose ws-frame__rose--bl"></i><i class="ws-frame__rose ws-frame__rose--br"></i></div>
  <div class="ws-cover__in">
    <div class="ws-cover__top">
      <p class="ws-arab ws-cover__bis" lang="ar" dir="rtl">${AR_BISMILLAH}</p>
      <small class="ws-cover__kicker">Undangan Syukuran Wisuda</small>
      <span class="ws-cover__sub">${year ? `Wisuda Santri ${h.esc(year)}` : 'Haflah Akhirussanah'}</span>
    </div>
    <div class="ws-cover__stage">${REHAL('ws-rehal--cover')}</div>
    <h1 class="ws-cover__name">${nameDeg}</h1>
    ${prog.length ? `<p class="ws-cover__prog">${prog.join('<i aria-hidden="true">✦</i>')}</p>` : ''}
    ${dt ? `<p class="ws-cover__date"><span>${h.esc(fmt({ weekday: 'long' }))}</span><b>${h.esc(fmt({ day: 'numeric', month: 'long', year: 'numeric' }))}</b></p>` : ''}
    <div class="ws-cover__to">
      <small>Kepada Yth. Bapak/Ibu/Saudara/i</small>
      <b class="${(h.guest || '').length > 24 ? 'is-long' : ''}">${h.esc(h.guest || 'Tamu Undangan')}</b>
    </div>
    <button type="button" class="ws-btn ws-btn--gold ws-cover__btn" data-open>${I.book}<span>Buka Undangan</span></button>
  </div>
  <div class="ws-dawn" aria-hidden="true"></div>
  ${FLY(16)}
  <div class="ws-open" aria-hidden="true">
    <div class="ws-open__medal">${SHAMSA('ws-open__shamsa')}
      <div class="ws-open__txt"><small>Barakallah · Selamat Wisuda</small><b>${h.esc(nick)}</b>${c.info || c.major ? `<span>${h.esc(c.info || c.major)}</span>` : ''}</div>
    </div>
  </div>
  <div class="ws-cover__flash" aria-hidden="true"></div>
</section>

<main id="main">
  <!-- Pembuka: Bismillah & salam -->
  <section class="ws-sec ws-green ws-hero" data-shot="hero">
    ${DUST(16, 11)}
    <div class="ws-hero__bis" data-reveal>
      <p class="ws-arab" lang="ar" dir="rtl">${AR_BISMILLAH}</p>
      <small>Bismillahirrahmanirrahim</small>
    </div>
    ${heroPhoto ? medal('ws-medal--hero ws-medal--photo', h.img(heroPhoto, 'Foto ' + name)) : medal('ws-medal--hero', emblem)}
    <p class="ws-hero__salam" data-reveal>Assalamu'alaikum Warahmatullahi Wabarakatuh</p>
    <h1 class="ws-hero__name" data-reveal>${nameDeg}</h1>
    ${prog.length ? `<p class="ws-hero__prog" data-reveal>${prog.join('<br>')}</p>` : ''}
    ${year ? `<p class="ws-hero__year" data-reveal><i aria-hidden="true"></i>Wisuda ${h.esc(year)}<i aria-hidden="true"></i></p>` : ''}
  </section>

  <!-- Wisudawan -->
  <section class="ws-sec ws-cream ws-grad-sec" data-shot="couple">
    ${head('Sang Wisudawan', 'Dengan Penuh <em>Syukur</em>')}
    <p class="ws-lead" data-reveal>Dengan penuh rasa syukur ke hadirat Allah SWT, kami mengundang Bapak/Ibu/Saudara/i untuk hadir dalam syukuran wisuda${parents.length ? ' buah hati kami' : ''}:</p>
    <article class="ws-grad" data-reveal>
      ${BAND('ws-band--top')}
      <div class="ws-grad__frame">${gradPhoto ? h.img(gradPhoto, 'Foto ' + name) : `<div class="ws-grad__ini" role="img" aria-label="${h.esc(name)}">${REHAL('ws-grad__rehal')}<span>${h.esc(ini)}</span></div>`}</div>
      <h3 class="ws-grad__name">${nameDeg}</h3>
      ${c.major ? `<p class="ws-grad__major">${h.esc(c.major)}</p>` : ''}
      ${c.school ? `<p class="ws-grad__school">${h.esc(c.school)}</p>` : ''}
      ${year ? `<p class="ws-grad__year"><i aria-hidden="true"></i><span>Wisuda ${h.esc(year)}</span><i aria-hidden="true"></i></p>` : ''}
      ${parents.length ? `<div class="ws-grad__parents"><small>Buah hati dari</small><p>${parents.join(' <i>&amp;</i> ')}</p></div>` : ''}
      ${BAND('ws-band--bottom')}
    </article>
    ${c.info ? SEAL(c.info, h) : ''}
  </section>

  ${c.meaning ? `
  <!-- Pesan wisudawan -->
  <section class="ws-sec ws-green ws-msg">
    ${FLOAT(4, 17)}
    ${head('Pesan Wisudawan', 'Syukur &amp; <em>Harapan</em>')}
    <figure class="ws-msg__fig" data-reveal>
      ${LAMP('ws-msg__lamp')}
      <blockquote>${h.esc(c.meaning)}</blockquote>
      <figcaption>— ${h.esc(nick)}</figcaption>
    </figure>
  </section>` : ''}

  <!-- Kutipan: kutipan klien, atau QS. Al-Mujadilah: 11 -->
  <section class="ws-sec ws-sand ws-quote">
    ${SHAMSA('ws-quote__shamsa')}
    <figure data-reveal>
      ${CRESCENT('ws-quote__moon')}
      ${d.quote ? `<blockquote>${h.esc(d.quote)}</blockquote>${d.quoteSource ? `<figcaption>${h.esc(d.quoteSource)}</figcaption>` : ''}` : `
      <p class="ws-arab ws-quote__ar" lang="ar" dir="rtl">${AR_AYAT}</p>
      <blockquote>“…Allah akan mengangkat (derajat) orang-orang yang beriman di antara kamu dan orang-orang yang diberi ilmu beberapa derajat.”</blockquote>
      <figcaption>QS. Al-Mujadilah: 11</figcaption>`}
    </figure>
  </section>

  ${d.couplephoto && !d.noPhoto && d.couplephoto !== heroPhoto && d.couplephoto !== gradPhoto ? `
  <!-- Foto keluarga (opsional) -->
  <section class="ws-sec ws-cream ws-family">
    ${head('Bersama Keluarga', 'Keluarga <em>Tercinta</em>')}
    <div class="ws-family__photo" data-reveal>${h.img(d.couplephoto, 'Foto keluarga')}</div>
    ${parents.length ? `<p class="ws-family__names" data-reveal>${parents.join(' <i>&amp;</i> ')}</p>` : ''}
  </section>` : ''}

  ${dt ? `
  <!-- Hitung mundur -->
  <section class="ws-sec ws-green ws-count-sec" data-shot="countdown">
    ${FLOAT(5, 31)}
    ${head('Menuju Hari Bahagia', 'Menghitung <em>Hari</em>')}
    <div class="ws-bigdate" data-reveal>
      <span>${h.esc(fmt({ weekday: 'long' }))}</span>
      <b>${pad(dt.getDate())}</b>
      <span>${h.esc(fmt({ month: 'long', year: 'numeric' }))}</span>
    </div>
    <div class="ws-count" data-countdown="${h.esc(e0.start)}" data-reveal>${cell('d', 'Hari')}${cell('h', 'Jam')}${cell('m', 'Menit')}${cell('s', 'Detik')}</div>
    <p class="ws-note" data-reveal>Terima kasih atas doa &amp; dukungannya. Semoga ilmu dan hafalan ${h.esc(nick)} menjadi cahaya, berkah, dan bermanfaat bagi umat.</p>
    <a class="ws-btn ws-btn--gold" href="${h.esc(h.calendarUrl({ ...e0, title: title(e0) }, d))}" target="_blank" rel="noopener" data-reveal>${I.cal}<span>Simpan ke Kalender</span></a>
  </section>` : ''}

  ${d.events.length ? `
  <!-- Acara -->
  <section class="ws-sec ws-cream" data-shot="events">
    ${head('Waktu &amp; Tempat', 'Rangkaian <em>Acara</em>')}
    <div class="ws-events">${d.events.map(event).join('')}</div>
  </section>` : ''}

  ${d.dishes.length ? `
  <!-- Jamuan -->
  <section class="ws-sec ws-sand">
    ${head('Jamuan', 'Hidangan <em>Syukuran</em>')}
    <article class="ws-dishes" data-reveal>
      ${BAND('ws-band--top')}
      <ul>${d.dishes.map((x) => `<li><i aria-hidden="true"></i><span>${h.esc(x)}</span></li>`).join('')}</ul>
      ${BAND('ws-band--bottom')}
    </article>
  </section>` : ''}

  ${d.story.length ? `
  <!-- Perjalanan menuntut ilmu -->
  <section class="ws-sec ws-green" data-shot="story">
    ${DUST(12, 41)}
    ${head('Jejak Langkah', 'Perjalanan <em>Menuntut Ilmu</em>')}
    <ol class="ws-story">${d.story.map((s) => `
      <li data-reveal>${LAMP('ws-story__lamp')}<div><small>${h.esc(s.date)}</small><h3>${h.esc(s.title)}</h3>${s.text ? `<p>${h.esc(s.text)}</p>` : ''}</div></li>`).join('')}
    </ol>
  </section>` : ''}

  ${d.gallery.length && !d.noPhoto ? `
  <!-- Galeri -->
  <section class="ws-sec ws-cream" data-shot="gallery">
    ${head('Momen Berharga', 'Galeri <em>Foto</em>')}
    <div class="ws-gallery">${d.gallery.map((u, i) => `
      <button type="button" class="ws-shot" data-reveal data-zoom="${h.esc(u)}" aria-label="Perbesar foto ${i + 1}">${h.img(u, 'Foto ' + (i + 1))}</button>`).join('')}
    </div>
  </section>` : ''}

  <!-- RSVP -->
  <section class="ws-sec ws-sand" data-shot="rsvp">
    ${head('Buku Tamu', 'Konfirmasi <em>Kehadiran</em>')}
    <form class="ws-form" data-rsvp data-reveal>
      ${BAND('ws-band--top')}
      <label>Nama<input name="nama" maxlength="60" required autocomplete="name" placeholder="Nama Anda"></label>
      <fieldset class="ws-choice"><legend>Kehadiran</legend>
        <label><input type="radio" name="hadir" value="Hadir" checked><span>Hadir</span></label>
        <label><input type="radio" name="hadir" value="Tidak Hadir"><span>Tidak Hadir</span></label>
        <label><input type="radio" name="hadir" value="Masih Ragu"><span>Ragu</span></label>
      </fieldset>
      <label>Jumlah Tamu<select name="jumlah"><option>1</option><option>2</option><option>3</option><option>4</option><option>5</option></select></label>
      <label>Ucapan &amp; Doa<textarea name="ucapan" rows="3" maxlength="500" placeholder="Tuliskan ucapan selamat & doa untuk ${h.esc(nick)}"></textarea></label>
      <button type="submit" class="ws-btn ws-btn--green">${I.send}<span>Kirim Konfirmasi</span></button>
      <p class="ws-form__done" data-rsvp-done hidden>Jazakumullahu khairan, konfirmasi Anda telah kami terima.</p>
    </form>
  </section>

  ${d.gifts.length || d.giftAddress ? `
  <!-- Kado wisuda -->
  <section class="ws-sec ws-cream" data-shot="gift">
    ${head('Tanda Kasih', 'Kado <em>Wisuda</em>')}
    <p class="ws-lead" data-reveal>Doa dan kehadiran Anda adalah kado terindah bagi ${h.esc(nick)}. Bila berkenan memberikan tanda kasih, dapat melalui:</p>
    <div class="ws-gifts">
      ${d.gifts.map((x) => `
      <article class="ws-card" data-reveal>
        <header><small>${h.esc(x.bank)}</small>${CRESCENT('ws-card__moon')}</header>
        <b>${h.esc(x.number)}</b>
        <footer><span>${x.name ? 'a.n. ' + h.esc(x.name) : ''}</span><button type="button" class="ws-copy" data-copy="${h.esc(x.number)}" data-copied="Tersalin">Salin</button></footer>
      </article>`).join('')}
      ${d.giftAddress ? `
      <article class="ws-addr" data-reveal>
        <i aria-hidden="true">${I.gift}</i>
        <div><small>Kirim Kado</small><p>${h.esc(d.giftAddress)}</p></div>
        <button type="button" class="ws-copy ws-copy--line" data-copy="${h.esc(d.giftAddress)}" data-copied="Tersalin">Salin</button>
      </article>` : ''}
    </div>
  </section>` : ''}

  <!-- Ucapan -->
  <section class="ws-sec ws-green" data-shot="wishes">
    ${DUST(12, 51)}
    ${head('Untaian Selamat', 'Ucapan &amp; <em>Doa</em>')}
    <div class="ws-wishes" data-wishes data-reveal></div>
  </section>

  <!-- Penutup -->
  <footer class="ws-sec ws-sand ws-end">
    <div class="ws-end__art" data-reveal>${LAMP('ws-end__lamp ws-end__lamp--l')}${REHAL('ws-end__rehal')}${LAMP('ws-end__lamp ws-end__lamp--r')}</div>
    <p class="ws-arab ws-end__ar" lang="ar" dir="rtl" data-reveal>${AR_JAZAK}</p>
    <h2 class="ws-end__title" data-reveal>Jazakumullahu <em>Khairan</em></h2>
    <p class="ws-end__sub" data-reveal>Terima kasih atas doa &amp; dukungannya</p>
    ${DIV}
    <p class="ws-closing" data-reveal>Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir dan memberikan doa restu dalam syukuran wisuda ini.</p>
    <p class="ws-end__salam" data-reveal>Wassalamu'alaikum Warahmatullahi Wabarakatuh</p>
    <small class="ws-kicker">Kami yang berbahagia</small>
    ${parents.length ? `<p class="ws-end__host">${parents.join(' <i>&amp;</i> ')}</p><p class="ws-end__with">beserta ${nameDeg}</p>` : `<p class="ws-end__host">${nameDeg}</p>`}
    ${d.photoCredit ? `<small class="ws-fine">Foto: ${h.esc(d.photoCredit)}</small>` : ''}
    ${h.brand ? `<small class="ws-fine">Undangan digital oleh ${h.esc(h.brand)}</small>` : ''}
  </footer>
</main>

<div class="ws-lightbox" hidden><button type="button" class="ws-lightbox__close" aria-label="Tutup">×</button><img alt=""></div>
<button type="button" class="ws-music" data-music aria-label="Putar/hentikan musik">${I.note}</button>`;
    },

    renderWish(w, h) {
      const k = String(w.kehadiran || '').toLowerCase();
      const cls = k.startsWith('hadir') ? 'is-yes' : k.startsWith('tidak') ? 'is-no' : 'is-maybe';
      const a = (String(w.nama || '?').trim()[0] || '?').toUpperCase();
      return `<article class="ws-wish"><i aria-hidden="true">${h.esc(a)}</i><div><header><b>${h.esc(w.nama)}</b>${w.kehadiran ? `<span class="${cls}">${h.esc(w.kehadiran)}</span>` : ''}</header><p>${h.esc(w.ucapan)}</p></div></article>`;
    },

    mount(root) {
      const lb = root.querySelector('.ws-lightbox'), img = lb.querySelector('img');
      const close = () => { lb.hidden = true; img.src = ''; };
      root.querySelectorAll('[data-zoom]').forEach((b) => b.addEventListener('click', () => { if (!b.dataset.zoom) return; img.src = b.dataset.zoom; lb.hidden = false; }));
      lb.addEventListener('click', close);
      document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
    },

    onOpen(root) {
      // isi sampul memudar & rehal ke tengah → rehal terbuka & mushaf terhampar → tiga lembar halaman berbalik
      // → cahaya emas naik + lentera melayang → nama dalam syamsah emas → cahaya gading → undangan
      const cover = root.querySelector('#cover');
      const slide = () => document.body.classList.contains('u-slide');
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) { if (!slide()) cover.classList.add('is-gone'); return Promise.resolve(); }
      const stage = cover.querySelector('.ws-cover__stage');
      const r = stage.getBoundingClientRect(), cr = cover.getBoundingClientRect();
      stage.style.setProperty('--dy', (cr.top + cr.height * .46 - (r.top + r.height / 2)).toFixed(0) + 'px');
      cover.classList.add('is-opening');
      return new Promise((ok) => {
        setTimeout(() => cover.classList.add('is-turn'), 1500);
        setTimeout(() => cover.classList.add('is-light'), 2100);
        setTimeout(() => cover.classList.add('is-name'), 3300);
        setTimeout(() => cover.classList.add('is-flash'), 5200);
        setTimeout(() => { if (!slide()) cover.classList.add('is-gone'); ok(); }, 5750);
      });
    },
  };
})();
