/* Tema 60 — Siger Sunda (Lamaran / Tunangan, adat Sunda: neundeun omong & narosan)
 * Anggun & berwibawa: siger (mahkota pengantin Sunda) digambar sebagai garis emas, kain songket bermotif belah ketupat
 * & pucuk rebung sebagai pita tepi, awan mega mendung bergaris tipis (bukan blok warna), angklung & batang awi (bambu),
 * serta ronce melati yang menjuntai dari siger. Marun tua, emas & krem, dengan sentuhan hijau tua.
 * Font: Cinzel (judul), Pinyon Script (nama & salam), Lora (teks). Semua ilustrasi SVG orisinal di file ini, tanpa foto pun utuh
 * (medalion inisial di bawah siger). Sapaan "Wilujeng Sumping" & penutup "Hatur Nuhun", selebihnya bahasa Indonesia.
 *
 * Sampul: pita songket + pucuk rebung di atas, mega mendung garis di pojok, "Wilujeng Sumping", siger emas bermahkota
 *         di atas medalion (foto_sampul bila diisi, atau inisial), nama kedua calon, tanggal, nama tamu (?to=), angklung di bawah.
 * "Buka Undangan": tirai kain songket turun menutup layar lalu tergulung ke atas → siger emas tergambar garis demi garis
 *         lalu berkilau → nama kedua calon muncul diiringi kuntum melati yang melayang → isi undangan.
 *
 * Kata-kata tentang lamaran (bukan pernikahan). Tanpa bismillah/ayat bawaan: kutipan hanya tampil bila diisi.
 * Data: pria_* (calon pria) · wanita_* (calon wanita) · akad_* = acara 1 (bawaan "Acara Lamaran") ·
 *       resepsi_* = acara 2 opsional (bawaan "Ramah Tamah") · rekening / alamat_kado = Tanda Kasih (opsional).
 */
(function () {
  const svg = (p, vb = '0 0 24 24', cls = '') => `<svg${cls ? ` class="${cls}"` : ''} viewBox="${vb}" aria-hidden="true">${p}</svg>`;
  const I = {
    pin: svg('<path d="M12 21s-6.5-6.2-6.5-11a6.5 6.5 0 0 1 13 0c0 4.8-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.3"/>'),
    cal: svg('<rect x="3.5" y="5" width="17" height="15" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/>'),
    clock: svg('<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>'),
    send: svg('<path d="M4 12l16-8-6 16-3-6z"/><path d="M11 14l9-10"/>'),
    open: svg('<path d="M3.5 9.5L12 4l8.5 5.5V19a1 1 0 0 1-1 1h-15a1 1 0 0 1-1-1z"/><path d="M3.8 9.8L12 15l8.2-5.2"/>'),
    gift: svg('<rect x="3.5" y="9" width="17" height="11" rx="1.5"/><path d="M2.5 9h19M12 9v11M12 9S10.5 4 7.8 4.6C5.4 5.2 7 9 12 9zm0 0s1.5-5 4.2-4.4C18.6 5.2 17 9 12 9z"/>'),
    ig: svg('<rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r=".6" fill="currentColor"/>'),
    note: svg('<path fill="currentColor" stroke="none" d="M12 3v10.55A4 4 0 1 0 14 17V7h4V3z"/>'),
  };
  const C = {
    mr: '#5b1325', mrD: '#3d0b18', mrDD: '#2a0710', mrL: '#8a2a3e',
    gr: '#244a3a', grD: '#16302a', grL: '#4f7a62',
    gold: '#c9a14a', goldD: '#9a7630', goldL: '#ecd08a',
    cream: '#f7efdf', paper: '#fcf7ec', ink: '#3a1a20', melati: '#fffdf5',
  };
  const uri = (s) => `url("data:image/svg+xml,${encodeURIComponent(s)}")`;
  const pad = (n) => String(n).padStart(2, '0');
  const f1 = (n) => (Math.round(n * 10) / 10).toString();

  /* ---------- kain songket (latar CSS) ---------- */
  // Pita songket: belah ketupat bertumpuk benang emas di atas dasar marun, garis lungsin di tepi.
  function songketBand(bg, gold, acc) {
    return `<svg xmlns='http://www.w3.org/2000/svg' width='32' height='24'><rect width='32' height='24' fill='${bg}'/>`
      + `<path d='M0 2.2H32M0 21.8H32' stroke='${gold}' stroke-width='1.1'/><path d='M0 4.4H32M0 19.6H32' stroke='${gold}' stroke-width='.5' stroke-dasharray='1.4 1.2'/>`
      + `<path d='M16 6L24 12L16 18L8 12Z' fill='none' stroke='${gold}' stroke-width='1.2'/><path d='M16 8.6L20.4 12L16 15.4L11.6 12Z' fill='${gold}'/>`
      + `<circle cx='16' cy='12' r='1.2' fill='${acc}'/><path d='M0 6L8 12L0 18M32 6L24 12L32 18' fill='none' stroke='${gold}' stroke-width='1.2'/>`
      + `<circle cx='0' cy='12' r='1.4' fill='${gold}'/><circle cx='32' cy='12' r='1.4' fill='${gold}'/></svg>`;
  }
  // Pucuk rebung (tumpal): segitiga bersusun yang menjuntai dari pita songket.
  function rebungTile(bg, gold) {
    return `<svg xmlns='http://www.w3.org/2000/svg' width='24' height='22'>`
      + `<path d='M0 0H24L12 20Z' fill='${bg}'/><path d='M1.5 0L12 18L22.5 0' fill='none' stroke='${gold}' stroke-width='1.1'/>`
      + `<path d='M6 0L12 10L18 0' fill='none' stroke='${gold}' stroke-width='.8'/><path d='M12 11.5V15.5' stroke='${gold}' stroke-width='1.2' stroke-linecap='round'/>`
      + `<circle cx='12' cy='4' r='1.3' fill='${gold}'/></svg>`;
  }
  // Kisi songket halus untuk latar bagian
  function latticeTile(c, o, S = 36) {
    const m = S / 2;
    return `<svg xmlns='http://www.w3.org/2000/svg' width='${S}' height='${S}'><g fill='none' stroke='${c}' stroke-opacity='${o}' stroke-width='.9'>`
      + `<path d='M${m} 0L${S} ${m}L${m} ${S}L0 ${m}Z'/><path d='M${m} ${m - 5}L${m + 5} ${m}L${m} ${m + 5}L${m - 5} ${m}Z'/></g>`
      + `<g fill='${c}' fill-opacity='${o * 1.4}'><circle cx='${m}' cy='${m}' r='1.3'/><circle r='1.6'/><circle cx='${S}' r='1.6'/><circle cy='${S}' r='1.6'/><circle cx='${S}' cy='${S}' r='1.6'/></g></svg>`;
  }

  /* ---------- melati ---------- */
  const MELATI = (x, y, r = 4, rot = 0) => `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${rot})">${[0, 72, 144, 216, 288].map((a) => `<ellipse cy="${f1(-r * 0.6)}" rx="${f1(r * 0.4)}" ry="${f1(r * 0.62)}" transform="rotate(${a})" fill="${C.melati}" stroke="#e0d2b2" stroke-width=".5"/>`).join('')}<circle r="${f1(r * 0.24)}" fill="${C.goldL}"/></g>`;
  const BUD = (x, y, r = 2.2) => `<ellipse cx="${f1(x)}" cy="${f1(y)}" rx="${f1(r * 0.62)}" ry="${f1(r)}" fill="${C.melati}" stroke="#e0d2b2" stroke-width=".5"/>`;
  // ronce melati menjuntai lurus (dipakai di sisi siger)
  const RONCE = (x, y, n, gap = 7, r = 3.2) => `<path d="M${x} ${y}v${n * gap}" stroke="${C.goldD}" stroke-width=".6"/>`
    + Array.from({ length: n }, (_, i) => (i % 2 ? BUD(x, y + (i + 1) * gap, r * 0.7) : MELATI(x, y + (i + 1) * gap, r, i * 24))).join('');

  /* ---------- siger (mahkota pengantin Sunda), viewBox 0 0 240 190 ----------
   * Digambar sebagai garis (pathLength=1) supaya bisa "tergambar sendiri" garis demi garis lewat CSS. */
  const bez = (p0, p1, p2, p3, t) => { const u = 1 - t; return p0 * u * u * u + 3 * p1 * u * u * t + 3 * p2 * u * t * t + p3 * t * t * t; };
  function sigerPaths() {
    const P = [];
    const add = (d, w = 1.6, k = 0, extra = '') => P.push(`<path class="sg-ln" pathLength="1" style="--k:${k}" d="${d}" stroke-width="${w}"${extra}/>`);
    // kembang goyang: tangkai melengkung dari mahkota + bunga lima kelopak di ujungnya
    const pins = [[120, 58, 120, 10, 0], [104, 64, 86, 18, -1], [136, 64, 154, 18, 1], [88, 74, 60, 36, -1], [152, 74, 180, 36, 1]];
    pins.forEach(([x1, y1, x2, y2, s], i) => {
      add(`M${x1} ${y1}Q${(x1 + x2) / 2 + s * 8} ${(y1 + y2) / 2} ${x2} ${y2}`, 1.1, 6 + i * 0.5);
      const fl = [0, 72, 144, 216, 288].map((a) => { const r = a * Math.PI / 180; const cx = x2 + Math.sin(r) * 4.6, cy = y2 - Math.cos(r) * 4.6; return `M${f1(cx)} ${f1(cy)}m-2.6 0a2.6 2.6 0 1 0 5.2 0a2.6 2.6 0 1 0 -5.2 0`; }).join('');
      add(fl, 1, 7 + i * 0.5);
    });
    // garis luar mahkota: menjulang lancip di tengah, melebar melengkung ke kedua sisi
    const L = [[34, 150], [40, 120, 70, 100, 96, 90], [108, 78, 114, 62, 120, 42]];
    add(`M34 150C40 120 70 100 96 90C108 78 114 62 120 42C126 62 132 78 144 90C170 100 200 120 206 150`, 2.2, 0);
    add(`M52 146C60 124 82 110 102 104C112 94 116 82 120 68C124 82 128 94 138 104C158 110 180 124 188 146`, 1.3, 1);
    // gerigi (rerenda) di sepanjang garis luar
    let dots = '';
    for (let i = 1; i < 12; i++) {
      const t = i / 12;
      const segL = t < 0.55 ? [L[0][0], L[1][0], L[1][2], L[1][4], L[0][1], L[1][1], L[1][3], L[1][5], t / 0.55] : [L[1][4], L[2][0], L[2][2], L[2][4], L[1][5], L[2][1], L[2][3], L[2][5], (t - 0.55) / 0.45];
      const x = bez(segL[0], segL[1], segL[2], segL[3], segL[8]), y = bez(segL[4], segL[5], segL[6], segL[7], segL[8]);
      dots += `<circle cx="${f1(x - 2)}" cy="${f1(y - 3)}" r="1.7"/><circle cx="${f1(240 - x + 2)}" cy="${f1(y - 3)}" r="1.7"/>`;
    }
    // ukiran: sulur melingkar di kiri-kanan
    add('M66 138C66 124 80 116 92 120C100 123 100 133 92 134C86 135 84 128 89 127', 1.3, 2);
    add('M174 138C174 124 160 116 148 120C140 123 140 133 148 134C154 135 156 128 151 127', 1.3, 2);
    add('M96 112C100 104 110 100 116 104M144 112C140 104 130 100 124 104', 1.1, 2.5);
    // permata tengah: belah ketupat bertingkat + bunga
    add('M120 92L134 112L120 132L106 112Z', 1.6, 3);
    add('M120 100L128 112L120 124L112 112Z', 1, 3.5);
    add('M120 106v12M114 112h12', 1, 4);
    // ikat kepala (bando) melengkung
    add('M28 152Q120 128 212 152', 2.4, 4.5);
    add('M30 162Q120 138 210 162', 2.4, 4.8);
    add('M28 152L30 162M212 152L210 162', 2, 5);
    // hiasan sumping di kedua ujung
    add('M30 157c-10-4-16 4-12 12c4 6 12 4 12-2', 1.4, 5.3);
    add('M210 157c10-4 16 4 12 12c-4 6-12 4-12-2', 1.4, 5.3);
    return { lines: P.join(''), dots };
  }
  const SG = sigerPaths();
  // bandul kecil di bawah bando
  const SIGER_TASSELS = Array.from({ length: 9 }, (_, i) => {
    const x = 56 + i * 16, t = (x - 30) / 180, y = (1 - t) * (1 - t) * 162 + 2 * (1 - t) * t * 138 + t * t * 162;
    return `<path d="M${x} ${f1(y - 1)}v6" stroke="${C.gold}" stroke-width="1"/><path d="M${x} ${f1(y + 5)}l2.4 3.4-2.4 3.4-2.4-3.4z" fill="${C.gold}"/>`;
  }).join('');
  // siger lengkap. withRonce = untaian melati di kedua sisi (khas pengantin Sunda)
  const SIGER = (cls = '', withRonce = true) => svg(`
      <g class="sg-siger__fill"><path d="M34 150C40 120 70 100 96 90C108 78 114 62 120 42C126 62 132 78 144 90C170 100 200 120 206 150Q120 128 34 150Z" fill="url(#sg-g-siger)"/></g>
      <g class="sg-siger__lines" fill="none" stroke="url(#sg-g-gold)" stroke-linecap="round" stroke-linejoin="round">${SG.lines}</g>
      <g class="sg-siger__dots" fill="${C.goldL}">${SG.dots}</g>
      <g class="sg-siger__tassels">${SIGER_TASSELS}</g>
      ${withRonce ? `<g class="sg-siger__ronce">${RONCE(22, 166, 5, 7, 3)}${RONCE(218, 166, 5, 7, 3)}${RONCE(14, 160, 3, 7, 2.6)}${RONCE(226, 160, 3, 7, 2.6)}</g>` : ''}
      <g class="sg-siger__glint" fill="#fff"><path d="M120 30l2 5 5 2-5 2-2 5-2-5-5-2 5-2z"/><path d="M60 98l1.4 3.6 3.6 1.4-3.6 1.4-1.4 3.6-1.4-3.6-3.6-1.4 3.6-1.4z"/><path d="M180 98l1.4 3.6 3.6 1.4-3.6 1.4-1.4 3.6-1.4-3.6-3.6-1.4 3.6-1.4z"/><path d="M120 108l1.6 4 4 1.6-4 1.6-1.6 4-1.6-4-4-1.6 4-1.6z"/></g>
    `, '0 0 240 212', 'sg-siger ' + cls);

  /* ---------- mega mendung bergaris (bukan blok warna) ---------- */
  const CLOUD_D = 'M10 52C2 52 0 40 8 36C4 26 16 18 26 24C28 12 44 8 52 18C58 8 76 10 78 24C90 20 100 30 94 40C104 42 104 54 94 54Z';
  const CLOUD = (cls = '') => svg(`<g fill="none" stroke="currentColor" stroke-linejoin="round">
      <path d="${CLOUD_D}" stroke-width="1.6"/>
      <path d="${CLOUD_D}" transform="translate(52 36) scale(.78) translate(-52 -36)" stroke-width="1" opacity=".8"/>
      <path d="${CLOUD_D}" transform="translate(52 38) scale(.56) translate(-52 -38)" stroke-width=".9" opacity=".6"/>
      <path d="M26 24c4 6 2 12-4 14M52 18c-2 6 2 12 8 12M78 24c-4 5-2 11 4 13" stroke-width="1" opacity=".7"/></g>`, '0 0 106 60', 'sg-cloud ' + cls);

  /* ---------- angklung (bambu), viewBox 0 0 64 120 ---------- */
  const ANGKLUNG = (cls = '') => svg(`<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
      <path d="M8 6V112M56 6V112" stroke-width="3"/><path d="M8 34h.01M8 72h.01M56 34h.01M56 72h.01" stroke-width="5"/>
      <path d="M4 8H60M4 62H60" stroke-width="2.4"/><path d="M2 108H62" stroke-width="5"/><path d="M2 114H62" stroke-width="1.4"/>
      <path d="M16 16V100Q22 104 28 100V30L22 22L16 16" stroke-width="1.6"/><path d="M16 52H28M16 80H28" stroke-width="1"/>
      <path d="M34 36V100Q40 104 46 100V48L40 42L34 36" stroke-width="1.6"/><path d="M34 70H46" stroke-width="1"/>
      <path d="M22 100V108M40 100V108" stroke-width="1.6"/>
    </g>`, '0 0 64 120', 'sg-angklung ' + cls);

  // batang awi (bambu) tegak dengan daun
  const AWI = (cls = '') => svg(`<g fill="none" stroke="currentColor" stroke-linecap="round">
      <path d="M14 200V8" stroke-width="5"/><path d="M10 46h8M10 94h8M10 142h8" stroke-width="2"/>
      <path d="M14 46C24 36 34 34 44 36C36 44 26 48 14 46Z" fill="currentColor" fill-opacity=".2" stroke-width="1.2"/>
      <path d="M14 94C4 84-4 82-12 84C-4 92 4 96 14 94Z" fill="currentColor" fill-opacity=".2" stroke-width="1.2"/>
      <path d="M14 142C24 134 34 132 42 134C34 142 24 144 14 142Z" fill="currentColor" fill-opacity=".2" stroke-width="1.2"/></g>`, '-14 0 60 200', 'sg-awi ' + cls);

  // pembatas: garis + belah ketupat songket + dua melati
  const DIV = svg(`<path d="M2 10H56M104 10H158" stroke="${C.gold}" stroke-width="1"/><path d="M60 10l4-4 4 4-4 4zM92 10l4-4 4 4-4 4z" fill="${C.gold}"/>
      <path d="M80 1L89 10L80 19L71 10Z" fill="none" stroke="${C.gold}" stroke-width="1.2"/><path d="M80 5L85 10L80 15L75 10Z" fill="${C.gold}"/>${MELATI(80, 10, 2.6)}`, '0 0 160 20', 'sg-div');
  const MINISIGER = svg(`<path d="M6 30C8 22 18 17 26 15C29 11 30 7 32 2C34 7 35 11 38 15C46 17 56 22 58 30Q32 24 6 30Z" fill="${C.gold}" stroke="${C.goldD}" stroke-width="1"/>
      <path d="M32 18l4 5-4 5-4-5z" fill="${C.mr}" stroke="${C.goldL}" stroke-width=".8"/><circle cx="32" cy="2" r="2" fill="${C.goldL}"/>
      <circle cx="16" cy="9" r="1.8" fill="${C.goldL}"/><circle cx="48" cy="9" r="1.8" fill="${C.goldL}"/><path d="M32 15V4M24 16L17 10M40 16L47 10" stroke="${C.goldD}" stroke-width=".8"/>`, '0 0 64 32', 'sg-minisiger');

  const DEFS = `<svg class="sg-defs" width="0" height="0" aria-hidden="true" focusable="false"><defs>
    <linearGradient id="sg-g-gold" gradientUnits="userSpaceOnUse" x1="20" y1="0" x2="220" y2="200"><stop offset="0" stop-color="${C.goldL}"/><stop offset=".5" stop-color="${C.gold}"/><stop offset="1" stop-color="${C.goldL}"/></linearGradient>
    <radialGradient id="sg-g-siger" cx=".5" cy=".75" r=".7"><stop offset="0" stop-color="${C.gold}" stop-opacity=".28"/><stop offset="1" stop-color="${C.gold}" stop-opacity=".04"/></radialGradient>
  </defs></svg>`;

  // rangkaian adat lamaran Sunda (dekoratif, bukan dari data)
  const ADAT = [
    ['Neundeun Omong', 'Menitipkan ucapan: keluarga calon pria datang bersilaturahmi menyampaikan niat baik.', 'cloud'],
    ['Narosan', 'Lamaran resmi: menanyakan kesediaan calon wanita beserta keluarganya.', 'siger'],
    ['Paningset', 'Tanda pengikat berupa cincin, kain & sirih pinang sebagai lambang kesungguhan.', 'ring'],
    ['Silaturahmi', 'Ramah tamah & doa bersama, mempererat dua keluarga besar.', 'angklung'],
  ];
  const ADAT_ICON = {
    cloud: CLOUD('sg-step__cloud'),
    siger: MINISIGER,
    ring: svg(`<g fill="none" stroke="${C.goldL}"><circle cx="18" cy="26" r="10" stroke-width="3"/><circle cx="32" cy="26" r="10" stroke-width="3" stroke="${C.gold}"/></g><path d="M18 11l3 3.4-3 2.8-3-2.8z" fill="#fff" stroke="${C.goldD}"/>`, '0 0 50 40'),
    angklung: ANGKLUNG(),
  };

  window.UndanganTheme = {
    render(d, h) {
      const g = d.groom, b = d.bride, e0 = d.events[0] || {};
      const gn = g.nick || g.name || 'Calon Pria', bn = b.nick || b.name || 'Calon Wanita';
      const ini = h.initials(gn, bn);
      const dt = h.parseDate(e0.start);
      const fmt = (o, x = dt) => (x ? new Intl.DateTimeFormat('id-ID', o).format(x) : '');
      const t = (s) => h.time(s).replace(':', '.');
      const title = (e) => (!e.title || e.title === 'Akad Nikah' ? 'Acara Lamaran' : e.title === 'Resepsi' ? 'Ramah Tamah' : e.title);
      const nm = `<span>${h.esc(gn)}</span><i>&amp;</i><span>${h.esc(bn)}</span>`;
      const head = (kicker, title2) => `<header class="sg-head" data-reveal><small>${kicker}</small><h2>${title2}</h2>${DIV}</header>`;
      const cell = (k, label) => `<div class="sg-cd"><div><span data-cd="${k}">00</span></div><small>${label}</small></div>`;
      const monogram = `<div class="sg-mono" role="img" aria-label="${h.esc(gn)} &amp; ${h.esc(bn)}"><b>${h.esc(ini[0] || '')}</b><i></i><b>${h.esc(ini[1] || '')}</b></div>`;

      const person = (p, role, child, alt) => `
        <article class="sg-person ${alt ? 'sg-person--alt' : ''}" data-reveal>
          <div class="sg-person__crown">${MINISIGER}</div>
          <div class="sg-person__frame">
            ${p.photo ? h.img(p.photo, p.name) : `<div class="sg-person__ini" role="img" aria-label="${h.esc(p.name)}"><span><b>${h.esc((p.nick || p.name || '?').trim()[0] || '')}</b></span></div>`}
          </div>
          <small class="sg-person__role">${role}</small>
          <h3>${h.esc(p.name || p.nick)}</h3>
          ${p.parents ? `<p>${child} dari<br><b>${h.esc(p.parents)}</b></p>` : ''}
          ${p.ig ? `<a href="https://instagram.com/${h.esc(p.ig)}" target="_blank" rel="noopener">${I.ig}<span>@${h.esc(p.ig)}</span></a>` : ''}
        </article>`;

      const event = (e, i) => {
        const ed = h.parseDate(e.start);
        return `
        <article class="sg-event ${i % 2 ? 'sg-event--alt' : ''}" data-reveal>
          <header class="sg-event__band"><small>${d.events.length > 1 ? 'Acara ' + (i + 1) : 'Simpan Tanggal'}</small></header>
          <h3>${h.esc(title(e))}</h3>
          <div class="sg-event__date">
            <span>${h.esc(fmt({ weekday: 'long' }, ed))}</span>
            <b><i>${ed ? pad(ed.getDate()) : ''}</i></b>
            <span>${h.esc(fmt({ month: 'long', year: 'numeric' }, ed))}</span>
          </div>
          <p class="sg-event__row">${I.clock}<span>Pukul ${h.esc(t(e.start))}${e.end ? ' – ' + h.esc(t(e.end)) : ' – selesai'} ${h.esc(e.tz || 'WIB')}</span></p>
          <p class="sg-event__row">${I.pin}<span><b>${h.esc(e.place)}</b>${e.address ? `<br>${h.esc(e.address)}` : ''}</span></p>
          <div class="sg-event__btns">
            ${e.maps ? `<a class="sg-btn sg-btn--line" href="${h.esc(h.mapsUrl(e))}" target="_blank" rel="noopener">${I.pin}<span>Denah Lokasi</span></a>` : ''}
            <a class="sg-btn sg-btn--line" href="${h.esc(h.calendarUrl({ ...e, title: title(e) }, d))}" target="_blank" rel="noopener">${I.cal}<span>Simpan Tanggal</span></a>
          </div>
        </article>`;
      };

      const patterns = `<style>
        :root{--sg-band:${uri(songketBand(C.mr, C.gold, C.grL))};--sg-band-gr:${uri(songketBand(C.gr, C.gold, C.mrL))};
        --sg-rebung:${uri(rebungTile(C.mr, C.gold))};--sg-rebung-gr:${uri(rebungTile(C.gr, C.gold))};
        --sg-lat-gold:${uri(latticeTile(C.goldL, 0.09))};--sg-lat-mr:${uri(latticeTile(C.mr, 0.08))};
        --sg-weave:${uri(songketBand(C.mrD, C.gold, C.grL))};}
      </style>`;

      // kuntum melati yang melayang saat pembukaan
      const buds = Array.from({ length: 18 }, (_, i) => `<i style="--x:${(i * 41 + 7) % 96}%;--y:${58 + (i * 23) % 40}%;--d:${(i % 6) * 0.16}s;--t:${2.4 + (i % 4) * 0.4}s;--dx:${(i % 2 ? 1 : -1) * (30 + (i * 13) % 50)}px;--r:${(i % 2 ? 1 : -1) * (90 + i * 20)}deg;--s:${0.7 + (i % 3) * 0.22}"></i>`).join('');

      return `
${patterns}
${DEFS}

<!-- Sampul: pita songket, mega mendung, siger emas di atas medalion -->
<section class="sg-cover" id="cover" data-shot="cover">
  <div class="sg-cover__bg" aria-hidden="true">
    <div class="sg-cover__rebung"></div>
    ${CLOUD('sg-cover__cloud sg-cover__cloud--l')}${CLOUD('sg-cover__cloud sg-cover__cloud--r')}
    ${ANGKLUNG('sg-cover__ak sg-cover__ak--l')}${ANGKLUNG('sg-cover__ak sg-cover__ak--r')}
  </div>
  <div class="sg-c-top">
    <p class="sg-c-hello">Wilujeng Sumping</p>
    <small class="sg-c-kicker">Undangan Lamaran</small>
  </div>
  <div class="sg-crest${d.cover ? ' has-photo' : ''}">
    ${SIGER('sg-crest__siger')}
    <div class="sg-crest__oval">${d.cover ? h.img(d.cover, `${gn} & ${bn}`) : monogram}</div>
  </div>
  <h1 class="sg-c-names${(gn + bn).length > 17 ? ' is-long' : ''}">${nm}</h1>
  ${dt ? `<p class="sg-c-date"><span>${h.esc(fmt({ weekday: 'long' }))}</span><b>${h.esc(fmt({ day: 'numeric', month: 'long', year: 'numeric' }))}</b></p>` : ''}
  <div class="sg-c-guest">
    <small>Kepada Yth. Bapak/Ibu/Saudara/i</small>
    <b class="${(h.guest || '').length > 24 ? 'is-long' : ''}">${h.esc(h.guest || 'Tamu Undangan')}</b>
  </div>
  <div class="sg-c-actions"><button type="button" class="sg-btn sg-btn--gold sg-btn--big" data-open>${I.open}<span>Buka Undangan</span></button></div>

  <div class="sg-open" aria-hidden="true">
    <div class="sg-open__stage">
      ${CLOUD('sg-open__cloud sg-open__cloud--l')}${CLOUD('sg-open__cloud sg-open__cloud--r')}
      <p class="sg-open__cap">Wilujeng Sumping</p>
      ${SIGER('sg-open__siger')}
      <p class="sg-open__kick">Lamaran</p>
      <p class="sg-open__names">${nm}</p>
      <div class="sg-buds">${buds}</div>
    </div>
    <div class="sg-curtain"><div class="sg-curtain__cloth"></div><div class="sg-curtain__roll"></div></div>
  </div>
</section>

<main id="main">
  <!-- 1. Kedua Calon -->
  <section class="sg-sec sg-sec--cream sg-couple" data-shot="couple">
    ${head('Mohon Doa Restu', 'Kedua <em>Calon</em>')}
    <p class="sg-lead" data-reveal>Dengan memohon rahmat dan ridho Tuhan Yang Maha Esa, kami bermaksud menyelenggarakan acara lamaran putra-putri kami:</p>
    <div class="sg-people">
      ${person(g, 'Calon Pria', 'Putra', false)}
      <div class="sg-people__amp" aria-hidden="true"><span>&amp;</span></div>
      ${person(b, 'Calon Wanita', 'Putri', true)}
    </div>
  </section>

  ${d.quote ? `
  <!-- Kutipan (hanya bila diisi) -->
  <section class="sg-sec sg-sec--green sg-quote">
    ${CLOUD('sg-sec__cloud sg-sec__cloud--l')}${CLOUD('sg-sec__cloud sg-sec__cloud--r')}
    <figure data-reveal>
      ${MINISIGER}
      <blockquote>${h.esc(d.quote)}</blockquote>
      ${d.quoteSource ? `<figcaption>${h.esc(d.quoteSource)}</figcaption>` : ''}
    </figure>
  </section>` : ''}

  ${d.events.length ? `
  <!-- 2. Acara & hitung mundur -->
  <section class="sg-sec sg-sec--paper sg-events" data-shot="events">
    ${head('Waktu &amp; Tempat', 'Rangkaian <em>Acara</em>')}
    <div class="sg-events__list">${d.events.map(event).join('')}</div>
    ${e0.start ? `
    <div class="sg-count" data-shot="countdown" data-reveal>
      ${ANGKLUNG('sg-count__ak sg-count__ak--l')}${ANGKLUNG('sg-count__ak sg-count__ak--r')}
      <small>Menuju Hari Lamaran</small>
      <div class="sg-count__row" data-countdown="${h.esc(e0.start)}">${cell('d', 'Hari')}${cell('h', 'Jam')}${cell('m', 'Menit')}${cell('s', 'Detik')}</div>
      <p>Merupakan suatu kehormatan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir dan memberikan doa restu.</p>
    </div>` : ''}
  </section>` : ''}

  <!-- 3. Adat lamaran Sunda (dekoratif) -->
  <section class="sg-sec sg-sec--maroon sg-adat" data-shot="adat">
    ${CLOUD('sg-sec__cloud sg-sec__cloud--l')}${CLOUD('sg-sec__cloud sg-sec__cloud--r')}
    ${head('Tata Krama Adat Sunda', 'Neundeun <em>Omong</em>')}
    <p class="sg-lead" data-reveal>Lamaran adalah langkah awal menyatukan dua keluarga, dijalani dengan tata krama, kesungguhan & doa.</p>
    <ol class="sg-steps">${ADAT.map(([n, mean, ic], i) => `
      <li class="sg-step" data-reveal style="--i:${i}">
        <i class="sg-step__ic" aria-hidden="true">${ADAT_ICON[ic]}</i>
        <div><small>Tahap ${i + 1}</small><b>${n}</b><span>${mean}</span></div>
      </li>`).join('')}
    </ol>
    <p class="sg-note" data-reveal>Rangkaian adat menyesuaikan kesepakatan kedua keluarga.</p>
  </section>

  ${d.story.length ? `
  <!-- Kisah -->
  <section class="sg-sec sg-sec--cream sg-story-sec" data-shot="story">
    ${head('Perjalanan Kami', 'Kisah <em>Kami</em>')}
    <ol class="sg-story">${d.story.map((s) => `
      <li data-reveal><i aria-hidden="true">${svg(MELATI(12, 12, 8), '0 0 24 24')}</i><div><small>${h.esc(s.date)}</small><h3>${h.esc(s.title)}</h3>${s.text ? `<p>${h.esc(s.text)}</p>` : ''}</div></li>`).join('')}
    </ol>
  </section>` : ''}

  ${d.couplephoto || (d.gallery.length && !d.noPhoto) ? `
  <!-- Galeri -->
  <section class="sg-sec sg-sec--paper sg-gallery-sec" data-shot="gallery">
    ${head('Momen Kami', 'Galeri <em>Foto</em>')}
    ${d.couplephoto ? `<div class="sg-feature" data-reveal>${MINISIGER}<div class="sg-feature__frame">${h.img(d.couplephoto, `${gn} & ${bn}`)}</div></div>` : ''}
    ${d.gallery.length && !d.noPhoto ? `<div class="sg-gallery">${d.gallery.map((u, i) => `
      <button type="button" class="sg-shot" data-reveal data-zoom="${h.esc(u)}" aria-label="Perbesar foto ${i + 1}">${h.img(u, 'Foto ' + (i + 1))}</button>`).join('')}
    </div>` : ''}
  </section>` : ''}

  <!-- RSVP -->
  <section class="sg-sec sg-sec--maroon sg-rsvp" data-shot="rsvp">
    ${head('Buku Tamu', 'Konfirmasi <em>Kehadiran</em>')}
    <form class="sg-form" data-rsvp data-reveal>
      <label>Nama<input name="nama" maxlength="60" required autocomplete="name" placeholder="Nama Anda"></label>
      <fieldset class="sg-choice"><legend>Kehadiran</legend>
        <label><input type="radio" name="hadir" value="Hadir" checked><span>Hadir</span></label>
        <label><input type="radio" name="hadir" value="Tidak Hadir"><span>Tidak Hadir</span></label>
        <label><input type="radio" name="hadir" value="Masih Ragu"><span>Ragu</span></label>
      </fieldset>
      <label>Jumlah Tamu<select name="jumlah"><option>1</option><option>2</option><option>3</option><option>4</option><option>5</option></select></label>
      <label>Ucapan &amp; Doa<textarea name="ucapan" rows="3" maxlength="500" placeholder="Tuliskan doa restu untuk ${h.esc(gn)} &amp; ${h.esc(bn)}"></textarea></label>
      <button type="submit" class="sg-btn sg-btn--maroon">${I.send}<span>Kirim Konfirmasi</span></button>
      <p class="sg-form__done" data-rsvp-done hidden>Hatur nuhun, konfirmasi Anda telah kami terima.</p>
    </form>
  </section>

  ${d.gifts.length || d.giftAddress ? `
  <!-- Tanda kasih (hanya bila diisi) -->
  <section class="sg-sec sg-sec--cream sg-gift-sec" data-shot="gift">
    ${head('Tanda Kasih', 'Tanda <em>Kasih</em>')}
    <p class="sg-lead" data-reveal>Doa restu Anda adalah hadiah terindah bagi kami. Bila berkenan memberikan tanda kasih, dapat melalui:</p>
    <div class="sg-gifts">
      ${d.gifts.map((x) => `
      <article class="sg-card" data-reveal>
        <header><small>${h.esc(x.bank)}</small>${MINISIGER}</header>
        <b>${h.esc(x.number)}</b>
        <footer><span>a.n. ${h.esc(x.name)}</span><button type="button" class="sg-copy" data-copy="${h.esc(x.number)}" data-copied="Tersalin">Salin</button></footer>
      </article>`).join('')}
      ${d.giftAddress ? `
      <article class="sg-addr" data-reveal>
        <i aria-hidden="true">${I.gift}</i>
        <div><small>Kirim Kado</small><p>${h.esc(d.giftAddress)}</p></div>
        <button type="button" class="sg-copy" data-copy="${h.esc(d.giftAddress)}" data-copied="Tersalin">Salin</button>
      </article>` : ''}
    </div>
  </section>` : ''}

  <!-- Ucapan -->
  <section class="sg-sec sg-sec--green sg-wishes-sec" data-shot="wishes">
    ${CLOUD('sg-sec__cloud sg-sec__cloud--l')}${CLOUD('sg-sec__cloud sg-sec__cloud--r')}
    ${head('Untaian Doa', 'Ucapan &amp; <em>Doa</em>')}
    <div class="sg-wishes" data-wishes data-reveal></div>
  </section>

  <!-- Penutup -->
  <footer class="sg-sec sg-sec--maroon sg-end" data-shot="end">
    ${AWI('sg-end__awi sg-end__awi--l')}${AWI('sg-end__awi sg-end__awi--r')}
    ${SIGER('sg-end__siger', false)}
    <p class="sg-end__hello">Hatur Nuhun</p>
    <h2>Terima <em>Kasih</em></h2>
    <p class="sg-closing" data-reveal>Merupakan suatu kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir dan memberikan doa restu, semoga niat baik ini dilancarkan hingga hari yang dinanti.</p>
    <small class="sg-kicker">Kami yang berbahagia</small>
    <p class="sg-end__names">${nm}</p>
    ${g.parents || b.parents ? `<p class="sg-end__fam">Keluarga Besar<br>${[g.parents, b.parents].filter(Boolean).map(h.esc).join('<br>')}</p>` : ''}
    <div class="sg-end__ak" aria-hidden="true">${ANGKLUNG()}${ANGKLUNG()}${ANGKLUNG()}</div>
    ${d.photoCredit ? `<small class="sg-fine">Foto: ${h.esc(d.photoCredit)}</small>` : ''}
    ${h.brand ? `<small class="sg-fine">Undangan digital oleh ${h.esc(h.brand)}</small>` : ''}
  </footer>
</main>

<div class="sg-lightbox" hidden><button type="button" class="sg-lightbox__close" aria-label="Tutup">×</button><img alt=""></div>
<button type="button" class="sg-music" data-music aria-label="Putar/hentikan musik">${I.note}</button>`;
    },

    renderWish(w, h) {
      const k = String(w.kehadiran || '').toLowerCase();
      const cls = k.startsWith('hadir') ? 'is-yes' : k.startsWith('tidak') ? 'is-no' : 'is-maybe';
      const a = (String(w.nama || '?').trim()[0] || '?').toUpperCase();
      return `<article class="sg-wish"><i aria-hidden="true">${h.esc(a)}</i><div><header><b>${h.esc(w.nama)}</b>${w.kehadiran ? `<span class="${cls}">${h.esc(w.kehadiran)}</span>` : ''}</header><p>${h.esc(w.ucapan)}</p></div></article>`;
    },

    mount(root) {
      const lb = root.querySelector('.sg-lightbox'), img = lb.querySelector('img');
      const close = () => { lb.hidden = true; img.src = ''; };
      root.querySelectorAll('[data-zoom]').forEach((b) => b.addEventListener('click', () => { if (!b.dataset.zoom) return; img.src = b.dataset.zoom; lb.hidden = false; }));
      lb.addEventListener('click', close);
      document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
    },

    onOpen(root) {
      // tirai songket turun lalu tergulung ke atas → siger emas tergambar garis demi garis & berkilau →
      // nama kedua calon muncul diiringi kuntum melati yang melayang → isi undangan
      const cover = root.querySelector('#cover');
      const slide = () => document.body.classList.contains('u-slide');
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) { if (!slide()) cover.classList.add('is-gone'); return Promise.resolve(); }
      cover.classList.add('is-opening');
      return new Promise((ok) => {
        setTimeout(() => { if (!slide()) cover.classList.add('is-gone'); ok(); }, 4600);
      });
    },
  };
})();
