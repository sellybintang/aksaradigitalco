/* Tema 56 — Seserahan (Lamaran / Tunangan, adat nusantara)
 * Lamaran adat bernuansa Jawa namun tetap umum: baki seserahan berselubung kain batik, kotak hantaran berpita emas,
 * hiasan janur kuning yang menjuntai, untaian (ronce) melati, serta motif kawung & sido mukti yang lembut.
 * Palet: hijau sage + terakota + krem, sentuhan emas. Font: Marcellus (judul), Cormorant Garamond italic (nama), Jost (teks).
 * Semua ilustrasi digambar orisinal sebagai SVG di file ini → undangan tetap utuh tanpa foto sama sekali.
 *
 * Sampul: "Sugeng Rawuh", untaian melati & janur di atas, dua baki berselubung batik mengapit kotak hantaran
 *         (atau foto sampul dalam bingkai gapura bila foto_sampul diisi), nama kedua calon, nama tamu (?to=).
 * "Buka Undangan": isi sampul memudar → dua baki besar berselubung batik meluncur masuk dari kiri & kanan →
 *         kain penutup terangkat & melayang pergi, menyingkap kotak cincin (kiri) dan surat undangan bersegel (kanan)
 *         → kelopak melati berguguran → isi undangan muncul.
 *
 * Kata-kata tema tentang lamaran (bukan pernikahan). Tanpa bismillah/ayat bawaan: kutipan hanya tampil bila diisi.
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
    sage: '#8c9c7a', sageD: '#56654a', sageDD: '#3f4c36', sageL: '#c9d1b8',
    tc: '#b5603e', tcD: '#8a4329', tcL: '#d98b68',
    cream: '#f6efe1', paper: '#fbf7ee', gold: '#c49a48', goldD: '#9c7632', goldL: '#e6c983',
    ink: '#3a2e24', janur: '#ddd38c', janurD: '#a99c4a', melati: '#fffdf6',
  };
  const K = C.ink;
  const uri = (s) => `url("data:image/svg+xml,${encodeURIComponent(s)}")`;
  const pad = (n) => String(n).padStart(2, '0');
  const f1 = (n) => n.toFixed(1);

  /* ---------- motif batik (latar CSS) ---------- */
  // Kawung: empat "buah kolang-kaling" yang bertemu di satu titik
  function kawungTile(c, o) {
    const e = (x, y, r) => `<ellipse cx='${x}' cy='${y}' rx='12.6' ry='5.8' transform='rotate(${r} ${x} ${y})'/><ellipse cx='${x}' cy='${y}' rx='5.5' ry='1.6' transform='rotate(${r} ${x} ${y})'/>`;
    return `<svg xmlns='http://www.w3.org/2000/svg' width='40' height='40'><g fill='none' stroke='${c}' stroke-opacity='${o}' stroke-width='1'>${e(10, 10, 45)}${e(30, 10, -45)}${e(10, 30, -45)}${e(30, 30, 45)}</g>`
      + `<g fill='${c}' fill-opacity='${o}'><circle cx='20' cy='20' r='2'/><circle r='2'/><circle cx='40' r='2'/><circle cy='40' r='2'/><circle cx='40' cy='40' r='2'/></g></svg>`;
  }
  // Sido mukti: kisi belah ketupat berisi bunga kecil & titik
  function sidoTile(bg, line, acc, S = 34) {
    const m = S / 2;
    const fl = [0, 90, 180, 270].map((a) => `<ellipse cx='${m}' cy='${m - 3.6}' rx='1.9' ry='3.4' transform='rotate(${a} ${m} ${m})'/>`).join('');
    return `<svg xmlns='http://www.w3.org/2000/svg' width='${S}' height='${S}'>${bg ? `<rect width='${S}' height='${S}' fill='${bg}'/>` : ''}`
      + `<g fill='none' stroke='${line}' stroke-width='.9'><path d='M${m} 0L${S} ${m}L${m} ${S}L0 ${m}Z'/><path d='M${m} 4L${S - 4} ${m}L${m} ${S - 4}L4 ${m}Z' stroke-dasharray='1.4 2'/></g>`
      + `<g fill='${acc}'>${fl}<circle cx='${m}' cy='${m}' r='1.5'/><circle r='1.6'/><circle cx='${S}' r='1.6'/><circle cy='${S}' r='1.6'/><circle cx='${S}' cy='${S}' r='1.6'/></g></svg>`;
  }

  /* ---------- pola SVG untuk kain penutup baki ---------- */
  const pat = (id, bg, line, acc) => `<pattern id="${id}" width="18" height="18" patternUnits="userSpaceOnUse">
      <rect width="18" height="18" fill="${bg}"/><path d="M9 0L18 9L9 18L0 9Z" fill="none" stroke="${line}" stroke-width=".8" stroke-opacity=".7"/>
      <g fill="${acc}">${[0, 90, 180, 270].map((a) => `<ellipse cx="9" cy="6.6" rx="1.2" ry="2.2" transform="rotate(${a} 9 9)"/>`).join('')}<circle r="1.2"/><circle cx="18" r="1.2"/><circle cy="18" r="1.2"/><circle cx="18" cy="18" r="1.2"/></g></pattern>`;
  const DEFS = `<svg class="ss-defs" width="0" height="0" aria-hidden="true" focusable="false"><defs>
    ${pat('ss-p-tc', C.tc, C.cream, C.goldL)}${pat('ss-p-sage', C.sageD, C.sageL, C.goldL)}${pat('ss-p-gold', C.gold, C.paper, C.tcD)}
    <linearGradient id="ss-g-gold" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="${C.goldL}"/><stop offset="1" stop-color="${C.gold}"/></linearGradient>
    <linearGradient id="ss-g-fold" x1="0" x2="1"><stop offset="0" stop-color="#000" stop-opacity=".22"/><stop offset=".35" stop-color="#000" stop-opacity="0"/><stop offset=".7" stop-color="#fff" stop-opacity=".08"/><stop offset="1" stop-color="#000" stop-opacity=".25"/></linearGradient>
  </defs></svg>`;

  /* ---------- melati ---------- */
  const MELATI = (x, y, r = 4.2, rot = 0) => `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${rot})">${[0, 72, 144, 216, 288].map((a) => `<ellipse cx="0" cy="${-r * 0.62}" rx="${f1(r * 0.42)}" ry="${f1(r * 0.62)}" transform="rotate(${a})" fill="${C.melati}" stroke="#d9ccb0" stroke-width=".6"/>`).join('')}<circle r="${f1(r * 0.26)}" fill="${C.goldL}"/></g>`;
  const BUD = (x, y, r = 2.4, rot = 0) => `<ellipse cx="${f1(x)}" cy="${f1(y)}" rx="${f1(r * 0.6)}" ry="${f1(r)}" transform="rotate(${rot} ${f1(x)} ${f1(y)})" fill="${C.melati}" stroke="#d9ccb0" stroke-width=".6"/>`;
  // ronce melati melengkung dari (x1,y1) ke (x2,y2) dengan lengkung sedalam `sag`
  function strand(x1, y1, x2, y2, sag, n, r = 4) {
    let s = `<path d="M${x1} ${y1}Q${(x1 + x2) / 2} ${(y1 + y2) / 2 + sag * 2} ${x2} ${y2}" fill="none" stroke="${C.sage}" stroke-width=".8"/>`;
    for (let i = 0; i <= n; i++) {
      const t = i / n, u = 1 - t;
      const x = u * u * x1 + 2 * u * t * (x1 + x2) / 2 + t * t * x2;
      const y = u * u * y1 + 2 * u * t * ((y1 + y2) / 2 + sag * 2) + t * t * y2;
      s += i % 2 ? BUD(x, y, r * 0.6, 90 + i * 20) : MELATI(x, y, r, i * 23);
    }
    return s;
  }
  // untaian melati menjuntai lurus ke bawah
  const drop = (x, y, n, gap = 9, r = 3.6) => `<path d="M${x} ${y}v${n * gap}" stroke="${C.sage}" stroke-width=".7"/>` + Array.from({ length: n }, (_, i) => (i % 2 ? BUD(x, y + (i + 1) * gap, r * 0.6) : MELATI(x, y + (i + 1) * gap, r, i * 30))).join('')
    + `<path d="M${x} ${y + n * gap + 4}l-2.4 7M${x} ${y + n * gap + 4}v8M${x} ${y + n * gap + 4}l2.4 7" stroke="${C.gold}" stroke-width="1" stroke-linecap="round"/>`;

  /* ---------- janur (hiasan daun kelapa muda) ---------- */
  function janur(h = 150) {
    let s = `<path d="M30 0V${h - 34}" stroke="${C.janurD}" stroke-width="2"/>`;
    const n = Math.floor((h - 46) / 16);
    for (let i = 0; i < n; i++) {
      const y = 6 + i * 16, w = 22 - i * 0.6;
      s += `<path d="M30 ${y}C24 ${y + 2} ${30 - w + 4} ${y + 8} ${30 - w} ${y + 21}C${30 - w + 7} ${y + 15} 25 ${y + 12} 30 ${y + 10}Z" fill="${C.janur}" stroke="${C.janurD}" stroke-width="1"/>`
        + `<path d="M30 ${y}C36 ${y + 2} ${30 + w - 4} ${y + 8} ${30 + w} ${y + 21}C${30 + w - 7} ${y + 15} 35 ${y + 12} 30 ${y + 10}Z" fill="#e8e0a4" stroke="${C.janurD}" stroke-width="1"/>`;
    }
    const k = h - 40; // ketupat anyaman + rumbai
    s += `<path d="M30 ${k}L44 ${k + 14}L30 ${k + 28}L16 ${k + 14}Z" fill="${C.janur}" stroke="${C.janurD}" stroke-width="1.2"/>`
      + `<path d="M23 ${k + 7}L37 ${k + 21}M37 ${k + 7}L23 ${k + 21}M30 ${k}V${k + 28}" stroke="${C.janurD}" stroke-width=".9"/>`
      + `<path d="M26 ${k + 26}l-6 14M30 ${k + 28}v14M34 ${k + 26}l6 14" stroke="${C.janurD}" stroke-width="2.4" stroke-linecap="round"/>`
      + `<path d="M26 ${k + 26}l-6 14M30 ${k + 28}v14M34 ${k + 26}l6 14" stroke="${C.janur}" stroke-width="1.2" stroke-linecap="round"/>`;
    return s;
  }
  const JANUR = (cls, h = 150) => svg(janur(h), `0 0 60 ${h + 4}`, 'ss-janur ' + cls);

  /* ---------- baki & isinya (viewBox 0 0 180 170) ---------- */
  function trayBase() {
    let rim = '';
    for (let i = 0; i <= 12; i++) {   // ronce melati di bibir baki
      const a = (12 + i * 13) * Math.PI / 180;
      const x = 90 + Math.cos(a) * 80, y = 132 + Math.sin(a) * 16;
      rim += i % 2 ? BUD(x, y + 1, 1.8, 90) : MELATI(x, y + 1, 3.6, i * 17);
    }
    return `<ellipse cx="90" cy="163" rx="58" ry="5" fill="${K}" opacity=".12"/>
      <path d="M62 162H118L108 140H72Z" fill="url(#ss-g-gold)" stroke="${C.goldD}" stroke-width="1.6" stroke-linejoin="round"/>
      <path d="M66 154H114" stroke="${C.goldD}" stroke-width="1"/>
      <ellipse cx="90" cy="136" rx="81" ry="17" fill="${C.goldD}"/>
      <ellipse cx="90" cy="132" rx="81" ry="17" fill="url(#ss-g-gold)" stroke="${C.goldD}" stroke-width="1.6"/>
      <ellipse cx="90" cy="131" rx="69" ry="11.5" fill="${C.goldL}" stroke="${C.goldD}" stroke-width=".8" stroke-dasharray="2 2.4"/>
      <g class="ss-tray__rim">${rim}</g>`;
  }
  // kain batik penutup baki: kubah dengan simpul di atas & pinggiran tumpal emas
  const CLOTH = (fill) => `<g class="ss-cloth">
      <path d="M6 134C6 92 38 54 90 50C142 54 174 92 174 134C150 152 30 152 6 134Z" fill="url(#${fill})" stroke="${K}" stroke-width="1.8"/>
      <path d="M6 134C6 92 38 54 90 50C142 54 174 92 174 134C150 152 30 152 6 134Z" fill="url(#ss-g-fold)"/>
      <path d="M40 140C52 112 62 84 82 58M140 140C128 112 118 84 98 58M90 146V60" fill="none" stroke="${K}" stroke-opacity=".22" stroke-width="1.2"/>
      <path d="M9 132C34 148 146 148 171 132" fill="none" stroke="${C.gold}" stroke-width="6"/>
      <path d="M9 132C34 148 146 148 171 132" fill="none" stroke="${C.paper}" stroke-width="1.4" stroke-dasharray="3 4"/>
      <path d="M90 54C80 38 66 32 60 38C66 46 78 52 90 56Z" fill="url(#${fill})" stroke="${K}" stroke-width="1.6"/>
      <path d="M90 54C100 38 114 32 120 38C114 46 102 52 90 56Z" fill="url(#${fill})" stroke="${K}" stroke-width="1.6"/>
      <circle cx="90" cy="54" r="6.5" fill="${C.gold}" stroke="${C.goldD}" stroke-width="1.4"/>${MELATI(90, 54, 4.4)}
    </g>`;
  const RINGS = `<g class="ss-rings">
      <path d="M58 80L64 104H116L122 80Z" fill="${C.sageDD}" stroke="${K}" stroke-width="1.5"/>
      <rect x="60" y="102" width="60" height="30" rx="4" fill="${C.sageD}" stroke="${K}" stroke-width="1.5"/>
      <path d="M60 110H120" stroke="${C.gold}" stroke-width="1.6"/>
      <ellipse cx="90" cy="104" rx="26" ry="6" fill="${C.sageDD}"/>
      <circle cx="81" cy="96" r="10" fill="none" stroke="${C.goldD}" stroke-width="4.6"/><circle cx="81" cy="96" r="10" fill="none" stroke="${C.goldL}" stroke-width="2.4"/>
      <circle cx="99" cy="98" r="9" fill="none" stroke="${C.goldD}" stroke-width="4"/><circle cx="99" cy="98" r="9" fill="none" stroke="#f1dba4" stroke-width="2"/>
      <path d="M81 80l4.2 4.4-4.2 3.6-4.2-3.6z" fill="#fff" stroke="${C.goldD}" stroke-width="1"/>
      <path class="ss-glint" d="M70 76l1.4 3.6 3.6 1.4-3.6 1.4-1.4 3.6-1.4-3.6-3.6-1.4 3.6-1.4zM110 82l1 2.6 2.6 1-2.6 1-1 2.6-1-2.6-2.6-1 2.6-1z" fill="#fff"/>
    </g>`;
  const LETTER = (ini) => `<g class="ss-letter">
      <g transform="rotate(-7 90 104)">
        <rect x="56" y="78" width="68" height="48" rx="3" fill="${C.paper}" stroke="${K}" stroke-width="1.5"/>
        <path d="M56 80L90 104L124 80" fill="none" stroke="${C.gold}" stroke-width="1.2"/>
        <rect x="56" y="98" width="68" height="9" fill="${C.tc}"/>
        <rect x="56" y="98" width="68" height="9" fill="url(#ss-p-tc)" opacity=".7"/>
        <circle cx="90" cy="102" r="11" fill="${C.tcD}" stroke="${C.gold}" stroke-width="1.6"/>
        <text x="90" y="105.6" text-anchor="middle" class="ss-seal">${ini}</text>
      </g>
      ${MELATI(126, 120, 4)}${BUD(120, 125, 2, 40)}${MELATI(58, 124, 3.6, 20)}
    </g>`;
  const BETEL = `<g>${[[90, 66, 0], [78, 84, -24], [102, 84, 24], [70, 104, -36], [90, 98, 0], [110, 104, 36], [80, 118, -14], [100, 118, 14]].map(([x, y, r]) =>
    `<path d="M${x} ${y + 14}C${x - 13} ${y + 2} ${x - 9} ${y - 12} ${x} ${y - 6}C${x + 9} ${y - 12} ${x + 13} ${y + 2} ${x} ${y + 14}Z" transform="rotate(${r} ${x} ${y})" fill="${C.sage}" stroke="${C.sageDD}" stroke-width="1.2"/><path d="M${x} ${y - 4}V${y + 12}" transform="rotate(${r} ${x} ${y})" stroke="${C.sageL}" stroke-width=".8"/>`).join('')}
      <circle cx="90" cy="58" r="6" fill="${C.tcL}" stroke="${C.tcD}" stroke-width="1.2"/>${MELATI(80, 62, 3.6)}${MELATI(100, 62, 3.6)}</g>`;
  const CLOTHS = `<g>
      <rect x="52" y="108" width="76" height="20" rx="4" fill="url(#ss-p-sage)" stroke="${K}" stroke-width="1.4"/>
      <rect x="56" y="90" width="68" height="20" rx="4" fill="url(#ss-p-tc)" stroke="${K}" stroke-width="1.4"/>
      <rect x="60" y="72" width="60" height="20" rx="4" fill="url(#ss-p-gold)" stroke="${K}" stroke-width="1.4"/>
      <path d="M90 72V128" stroke="${C.paper}" stroke-width="5"/><path d="M90 72V128" stroke="${C.gold}" stroke-width="2"/>
      <path d="M90 74C80 62 72 62 74 70C78 74 86 74 90 74ZM90 74C100 62 108 62 106 70C102 74 94 74 90 74Z" fill="${C.goldL}" stroke="${C.goldD}" stroke-width="1"/></g>`;
  const SWEETS = `<g>
      <path d="M60 128L66 104H114L120 128Z" fill="${C.paper}" stroke="${K}" stroke-width="1.3"/>
      ${[[70, 98, C.sage], [84, 96, '#e9a9a0'], [98, 96, C.sage], [112, 98, '#f3d78a'], [77, 84, '#e9a9a0'], [91, 82, '#f3d78a'], [105, 84, C.sage], [84, 70, C.sage], [98, 70, '#e9a9a0'], [91, 58, '#f3d78a']].map(([x, y, c]) =>
      `<circle cx="${x}" cy="${y}" r="7.4" fill="${c}" stroke="${K}" stroke-width="1.2"/><circle cx="${x - 2.4}" cy="${y - 2.4}" r="1.6" fill="#fff" opacity=".6"/>`).join('')}
      <path d="M66 112H114M64 120H116" stroke="${C.tc}" stroke-width="1.4" stroke-dasharray="3 3"/></g>`;
  const FRUITS = `<g>
      <path d="M72 66C80 54 92 54 96 62" fill="none" stroke="${C.sageDD}" stroke-width="2"/><path d="M90 58c6-8 16-6 18 0c-8 4-14 4-18 0z" fill="${C.sage}" stroke="${C.sageDD}" stroke-width="1"/>
      <circle cx="72" cy="104" r="15" fill="#d9763f" stroke="${K}" stroke-width="1.3"/><circle cx="108" cy="104" r="15" fill="#c84a3a" stroke="${K}" stroke-width="1.3"/>
      <circle cx="90" cy="88" r="15" fill="#e3b341" stroke="${K}" stroke-width="1.3"/>
      ${[[72, 76], [80, 70], [64, 70], [72, 64], [80, 80], [64, 82]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5.4" fill="#8a6a9e" stroke="${K}" stroke-width="1"/>`).join('')}
      <circle cx="90" cy="118" r="13" fill="${C.sage}" stroke="${K}" stroke-width="1.3"/>
      <circle cx="68" cy="99" r="3" fill="#fff" opacity=".35"/><circle cx="86" cy="83" r="3" fill="#fff" opacity=".35"/><circle cx="104" cy="99" r="3" fill="#fff" opacity=".35"/></g>`;
  const TRAY = (inner, cloth, cls = '', sc = 1) => svg(`${trayBase()}<g class="ss-tray__in"${sc !== 1 ? ` transform="translate(90 130) scale(${sc}) translate(-90 -130)"` : ''}>${inner || ''}</g>${cloth ? CLOTH(cloth) : ''}`, '0 0 180 170', 'ss-tray ' + cls);

  /* ---------- kotak hantaran berpita (viewBox 0 0 120 170) ---------- */
  const BOX = (cls = '') => svg(`
      <ellipse cx="60" cy="163" rx="50" ry="5" fill="${K}" opacity=".12"/>
      <rect x="16" y="88" width="88" height="72" rx="3" fill="url(#ss-p-tc)" stroke="${K}" stroke-width="1.8"/>
      <rect x="16" y="88" width="88" height="72" rx="3" fill="url(#ss-g-fold)"/>
      <rect x="16" y="146" width="88" height="14" fill="${C.gold}" stroke="${K}" stroke-width="1.4"/>
      <path d="M10 90H110L96 62H24Z" fill="url(#ss-p-sage)" stroke="${K}" stroke-width="1.8" stroke-linejoin="round"/>
      <rect x="22" y="54" width="76" height="9" rx="2" fill="${C.gold}" stroke="${K}" stroke-width="1.4"/>
      <path d="M60 54V160" stroke="${C.goldL}" stroke-width="9"/><path d="M60 54V160" stroke="${C.goldD}" stroke-width="1" stroke-dasharray="2 3"/>
      <path d="M60 52C44 30 28 32 32 44C38 52 52 52 60 52ZM60 52C76 30 92 32 88 44C82 52 68 52 60 52Z" fill="${C.goldL}" stroke="${C.goldD}" stroke-width="1.4"/>
      <path d="M58 54L48 74M62 54L72 74" stroke="${C.goldD}" stroke-width="3.6" stroke-linecap="round"/>
      <circle cx="60" cy="52" r="5" fill="${C.gold}" stroke="${C.goldD}" stroke-width="1.2"/>
      ${strand(16, 100, 104, 100, 10, 12, 3.6)}
      <g transform="translate(36 126)">${[45, 135, 225, 315].map((a) => `<ellipse cx="${f1(Math.cos(a * Math.PI / 180) * 4)}" cy="${f1(Math.sin(a * Math.PI / 180) * 4)}" rx="6" ry="2.6" transform="rotate(${a} ${f1(Math.cos(a * Math.PI / 180) * 4)} ${f1(Math.sin(a * Math.PI / 180) * 4)})" fill="${C.goldL}" stroke="${C.goldD}" stroke-width=".8"/>`).join('')}</g>
      <g transform="translate(84 126)">${[45, 135, 225, 315].map((a) => `<ellipse cx="${f1(Math.cos(a * Math.PI / 180) * 4)}" cy="${f1(Math.sin(a * Math.PI / 180) * 4)}" rx="6" ry="2.6" transform="rotate(${a} ${f1(Math.cos(a * Math.PI / 180) * 4)} ${f1(Math.sin(a * Math.PI / 180) * 4)})" fill="${C.goldL}" stroke="${C.goldD}" stroke-width=".8"/>`).join('')}</g>
    `, '0 0 120 170', 'ss-box ' + cls);

  // pembatas: garis + tiga melati + bunga kawung kecil
  const DIV = svg(`<path d="M4 10H58M102 10H156" stroke="${C.gold}" stroke-width="1"/><circle cx="62" cy="10" r="1.6" fill="${C.gold}"/><circle cx="98" cy="10" r="1.6" fill="${C.gold}"/>${MELATI(70, 10, 4)}${MELATI(90, 10, 4)}${MELATI(80, 10, 5.4)}`, '0 0 160 20', 'ss-div');
  // untaian melati di atas sampul & penutup
  const GARLAND = (cls) => svg(`${strand(-6, 4, 406, 4, 24, 30, 7)}${drop(112, 30, 5, 12, 5.4)}${drop(288, 30, 5, 12, 5.4)}${drop(200, 52, 3, 12, 5)}`, '0 0 400 150', 'ss-garland ' + cls);

  const SESERAHAN = [
    ['Sirih Ayu', 'Lambang kerukunan & kesungguhan hati untuk melamar', BETEL],
    ['Cincin Pengikat', 'Tanda ikatan dua hati yang dijaga bersama', RINGS],
    ['Kain Batik', 'Harapan hidup yang tertata, indah & bermakna', CLOTHS],
    ['Jajan Pasar', 'Agar hubungan dua keluarga selalu manis & rekat', SWEETS],
    ['Buah-buahan', 'Doa agar kelak berbuah kebaikan & keberkahan', FRUITS],
    ['Kotak Hantaran', 'Wujud kasih & kesiapan untuk melangkah bersama', null],
  ];

  window.UndanganTheme = {
    render(d, h) {
      const g = d.groom, b = d.bride, e0 = d.events[0] || {};
      const gn = g.nick || g.name || 'Calon Pria', bn = b.nick || b.name || 'Calon Wanita';
      const ini = h.initials(gn, bn);
      const iniSeal = h.esc(`${ini[0] || ''}${ini[1] || ''}`);
      const dt = h.parseDate(e0.start);
      const fmt = (o, x = dt) => (x ? new Intl.DateTimeFormat('id-ID', o).format(x) : '');
      const t = (s) => h.time(s).replace(':', '.');
      const title = (e) => (!e.title || e.title === 'Akad Nikah' ? 'Acara Lamaran' : e.title === 'Resepsi' ? 'Ramah Tamah' : e.title);
      const nm = `<span>${h.esc(gn)}</span><i>&amp;</i><span>${h.esc(bn)}</span>`;
      const head = (shot, kicker, title2) => `<header class="ss-head" data-reveal${shot ? ` data-shot="${shot}"` : ''}><small>${kicker}</small><h2>${title2}</h2>${DIV}</header>`;
      const cell = (k, label) => `<div class="ss-cd"><i aria-hidden="true"></i><span data-cd="${k}">00</span><small>${label}</small></div>`;

      const person = (p, role, child, alt) => `
        <article class="ss-person ${alt ? 'ss-person--alt' : ''}" data-reveal>
          <div class="ss-person__arch">
            ${p.photo ? h.img(p.photo, p.name) : `<div class="ss-person__ini" role="img" aria-label="${h.esc(p.name)}"><span>${h.esc((p.nick || p.name || '?').trim()[0] || '')}</span></div>`}
          </div>
          <small class="ss-person__role">${role}</small>
          <h3>${h.esc(p.name || p.nick)}</h3>
          ${p.parents ? `<p>${child} dari<br><b>${h.esc(p.parents)}</b></p>` : ''}
          ${p.ig ? `<a href="https://instagram.com/${h.esc(p.ig)}" target="_blank" rel="noopener">${I.ig}<span>@${h.esc(p.ig)}</span></a>` : ''}
        </article>`;

      const event = (e, i) => {
        const ed = h.parseDate(e.start);
        return `
        <article class="ss-event ${i % 2 ? 'ss-event--alt' : ''}" data-reveal>
          <header class="ss-event__tag"><small>${d.events.length > 1 ? 'Acara ' + (i + 1) : 'Simpan Tanggal'}</small></header>
          <h3>${h.esc(title(e))}</h3>
          <div class="ss-event__date">
            <span>${h.esc(fmt({ weekday: 'long' }, ed))}</span>
            <b>${ed ? pad(ed.getDate()) : ''}</b>
            <span>${h.esc(fmt({ month: 'long', year: 'numeric' }, ed))}</span>
          </div>
          <p class="ss-event__time">${I.clock}<span>Pukul ${h.esc(t(e.start))}${e.end ? ' – ' + h.esc(t(e.end)) : ' – selesai'} ${h.esc(e.tz || 'WIB')}</span></p>
          <p class="ss-event__place">${I.pin}<span><b>${h.esc(e.place)}</b>${e.address ? `<br>${h.esc(e.address)}` : ''}</span></p>
          <div class="ss-event__btns">
            ${e.maps ? `<a class="ss-btn ss-btn--line" href="${h.esc(h.mapsUrl(e))}" target="_blank" rel="noopener">${I.pin}<span>Denah Lokasi</span></a>` : ''}
            <a class="ss-btn ss-btn--line" href="${h.esc(h.calendarUrl({ ...e, title: title(e) }, d))}" target="_blank" rel="noopener">${I.cal}<span>Simpan Tanggal</span></a>
          </div>
        </article>`;
      };

      const patterns = `<style>
        :root{--ss-kawung:${uri(kawungTile(C.sageD, 0.09))};--ss-kawung-lt:${uri(kawungTile(C.cream, 0.1))};
        --ss-sido:${uri(sidoTile(C.sageD, C.sageL, C.goldL))};--ss-sido-tc:${uri(sidoTile(C.tc, C.tcL, C.goldL))};
        --ss-sido-faint:${uri(sidoTile('', 'rgba(86,101,74,.16)', 'rgba(181,96,62,.18)'))};}
      </style>`;

      const petals = Array.from({ length: 22 }, (_, i) => `<i style="--x:${(i * 37) % 100}%;--d:${(i % 7) * 0.13 + 0.05}s;--t:${2.1 + (i % 5) * 0.35}s;--r:${(i % 2 ? 1 : -1) * (120 + i * 17)}deg;--s:${0.7 + (i % 4) * 0.18}"></i>`).join('');

      return `
${patterns}
${DEFS}

<!-- Sampul: baki seserahan berselubung batik mengapit kotak hantaran -->
<section class="ss-cover" id="cover" data-shot="cover">
  <div class="ss-cover__bg" aria-hidden="true"></div>
  ${GARLAND('ss-cover__garland')}
  ${JANUR('ss-janur--l', 150)}${JANUR('ss-janur--r', 150)}
  <div class="ss-c-top">
    <p class="ss-c-hello">Sugeng Rawuh</p>
    <small class="ss-c-kicker">Undangan Lamaran</small>
  </div>
  <div class="ss-scene${d.cover ? ' has-photo' : ''}" aria-hidden="${d.cover ? 'false' : 'true'}">
    <div class="ss-scene__l">${TRAY(BETEL, 'ss-p-sage')}</div>
    ${d.cover ? `<div class="ss-scene__photo">${h.img(d.cover, `${gn} & ${bn}`)}</div>` : `<div class="ss-scene__c">${BOX()}</div>`}
    <div class="ss-scene__r">${TRAY(SWEETS, 'ss-p-tc')}</div>
  </div>
  <h1 class="ss-c-names">${nm}</h1>
  ${dt ? `<p class="ss-c-date"><span>${h.esc(fmt({ weekday: 'long' }))}</span><b>${h.esc(fmt({ day: 'numeric', month: 'long', year: 'numeric' }))}</b></p>` : ''}
  <div class="ss-c-guest">
    <small>Kepada Yth. Bapak/Ibu/Saudara/i</small>
    <b class="${(h.guest || '').length > 24 ? 'is-long' : ''}">${h.esc(h.guest || 'Tamu Undangan')}</b>
  </div>
  <div class="ss-c-actions"><button type="button" class="ss-btn ss-btn--tc ss-btn--big" data-open>${I.open}<span>Buka Undangan</span></button></div>

  <div class="ss-open" aria-hidden="true">
    <p class="ss-open__cap">Dengan penuh hormat</p>
    <div class="ss-open__stage">
      <div class="ss-open__tray ss-open__tray--l">${TRAY(RINGS, 'ss-p-sage')}</div>
      <div class="ss-open__tray ss-open__tray--r">${TRAY(LETTER(iniSeal), 'ss-p-tc')}</div>
    </div>
    <p class="ss-open__names">${nm}</p>
    <div class="ss-petals">${petals}</div>
  </div>
</section>

<main id="main">
  <!-- 1. Kedua Calon -->
  <section class="ss-sec ss-sec--cream ss-couple" data-shot="couple">
    ${JANUR('ss-sec__janur ss-sec__janur--l', 120)}${JANUR('ss-sec__janur ss-sec__janur--r', 120)}
    ${head('', 'Mohon Doa Restu', 'Kedua <em>Calon</em>')}
    <p class="ss-lead" data-reveal>Dengan memohon rahmat dan ridho Tuhan Yang Maha Esa, kami bermaksud menyelenggarakan acara lamaran putra-putri kami:</p>
    <div class="ss-people">
      ${person(g, 'Calon Pria', 'Putra', false)}
      <div class="ss-people__amp" aria-hidden="true">${svg(`<circle cx="22" cy="26" r="11" fill="none" stroke="${C.gold}" stroke-width="3"/><circle cx="36" cy="26" r="11" fill="none" stroke="${C.goldD}" stroke-width="3"/><path d="M22 12l3 3-3 2.6-3-2.6z" fill="#fff" stroke="${C.goldD}"/>`, '0 0 58 44')}</div>
      ${person(b, 'Calon Wanita', 'Putri', true)}
    </div>
  </section>

  ${d.quote ? `
  <!-- Kutipan (hanya bila diisi) -->
  <section class="ss-sec ss-sec--sage ss-quote">
    <figure data-reveal>
      ${svg(`${strand(4, 8, 156, 8, 8, 14, 4)}`, '0 0 160 34', 'ss-quote__strand')}
      <blockquote>${h.esc(d.quote)}</blockquote>
      ${d.quoteSource ? `<figcaption>${h.esc(d.quoteSource)}</figcaption>` : ''}
    </figure>
  </section>` : ''}

  ${d.events.length ? `
  <!-- 2. Acara & hitung mundur -->
  <section class="ss-sec ss-sec--paper ss-events" data-shot="events">
    ${head('', 'Waktu &amp; Tempat', 'Rangkaian <em>Acara</em>')}
    <div class="ss-events__list">${d.events.map(event).join('')}</div>
    ${e0.start ? `
    <div class="ss-count" data-shot="countdown" data-reveal>
      <small>Menuju Hari Lamaran</small>
      <div class="ss-count__row" data-countdown="${h.esc(e0.start)}">${cell('d', 'Hari')}${cell('h', 'Jam')}${cell('m', 'Menit')}${cell('s', 'Detik')}</div>
      <p>Merupakan suatu kehormatan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir dan memberikan doa restu.</p>
    </div>` : ''}
  </section>` : ''}

  <!-- 3. Baki seserahan (dekoratif) -->
  <section class="ss-sec ss-sec--sage ss-hantaran" data-shot="hantaran">
    ${head('', 'Tanda Kesungguhan', 'Baki <em>Seserahan</em>')}
    <p class="ss-lead" data-reveal>Setiap hantaran membawa doa & harapan baik bagi kedua calon dan kedua keluarga.</p>
    <div class="ss-trays">${SESERAHAN.map(([nmx, mean, inner], i) => `
      <figure class="ss-item" data-reveal style="--i:${i}">
        ${inner ? TRAY(inner, '', '', 1.45) : BOX('ss-box--item')}
        <figcaption><b>${nmx}</b><span>${mean}</span></figcaption>
      </figure>`).join('')}
    </div>
    <p class="ss-note" data-reveal>Isi seserahan menyesuaikan adat & kesepakatan kedua keluarga.</p>
  </section>

  ${d.story.length ? `
  <!-- Kisah -->
  <section class="ss-sec ss-sec--cream ss-story-sec" data-shot="story">
    ${head('', 'Perjalanan Kami', 'Kisah <em>Kami</em>')}
    <ol class="ss-story">${d.story.map((s) => `
      <li data-reveal><i aria-hidden="true">${svg(MELATI(12, 12, 9), '0 0 24 24')}</i><div><small>${h.esc(s.date)}</small><h3>${h.esc(s.title)}</h3>${s.text ? `<p>${h.esc(s.text)}</p>` : ''}</div></li>`).join('')}
    </ol>
  </section>` : ''}

  ${d.couplephoto || (d.gallery.length && !d.noPhoto) ? `
  <!-- Galeri -->
  <section class="ss-sec ss-sec--paper ss-gallery-sec" data-shot="gallery">
    ${head('', 'Momen Kami', 'Galeri <em>Foto</em>')}
    ${d.couplephoto ? `<div class="ss-feature" data-reveal><div class="ss-feature__arch">${h.img(d.couplephoto, `${gn} & ${bn}`)}</div></div>` : ''}
    ${d.gallery.length && !d.noPhoto ? `<div class="ss-gallery">${d.gallery.map((u, i) => `
      <button type="button" class="ss-shot" data-reveal data-zoom="${h.esc(u)}" aria-label="Perbesar foto ${i + 1}">${h.img(u, 'Foto ' + (i + 1))}</button>`).join('')}
    </div>` : ''}
  </section>` : ''}

  <!-- RSVP -->
  <section class="ss-sec ss-sec--tc ss-rsvp" data-shot="rsvp">
    ${head('', 'Buku Tamu', 'Konfirmasi <em>Kehadiran</em>')}
    <form class="ss-form" data-rsvp data-reveal>
      <label>Nama<input name="nama" maxlength="60" required autocomplete="name" placeholder="Nama Anda"></label>
      <fieldset class="ss-choice"><legend>Kehadiran</legend>
        <label><input type="radio" name="hadir" value="Hadir" checked><span>Hadir</span></label>
        <label><input type="radio" name="hadir" value="Tidak Hadir"><span>Tidak Hadir</span></label>
        <label><input type="radio" name="hadir" value="Masih Ragu"><span>Ragu</span></label>
      </fieldset>
      <label>Jumlah Tamu<select name="jumlah"><option>1</option><option>2</option><option>3</option><option>4</option><option>5</option></select></label>
      <label>Ucapan &amp; Doa<textarea name="ucapan" rows="3" maxlength="500" placeholder="Tuliskan doa restu untuk ${h.esc(gn)} &amp; ${h.esc(bn)}"></textarea></label>
      <button type="submit" class="ss-btn ss-btn--tc">${I.send}<span>Kirim Konfirmasi</span></button>
      <p class="ss-form__done" data-rsvp-done hidden>Matur nuwun, konfirmasi Anda telah kami terima.</p>
    </form>
  </section>

  ${d.gifts.length || d.giftAddress ? `
  <!-- Tanda kasih (hanya bila diisi) -->
  <section class="ss-sec ss-sec--cream ss-gift-sec" data-shot="gift">
    ${head('', 'Tanda Kasih', 'Tanda <em>Kasih</em>')}
    <p class="ss-lead" data-reveal>Doa restu Anda adalah hadiah terindah bagi kami. Bila berkenan memberikan tanda kasih, dapat melalui:</p>
    <div class="ss-gifts">
      ${d.gifts.map((x) => `
      <article class="ss-card" data-reveal>
        <header><small>${h.esc(x.bank)}</small>${svg(MELATI(12, 12, 9), '0 0 24 24', 'ss-card__fl')}</header>
        <b>${h.esc(x.number)}</b>
        <footer><span>a.n. ${h.esc(x.name)}</span><button type="button" class="ss-copy" data-copy="${h.esc(x.number)}" data-copied="Tersalin">Salin</button></footer>
      </article>`).join('')}
      ${d.giftAddress ? `
      <article class="ss-addr" data-reveal>
        <i aria-hidden="true">${I.gift}</i>
        <div><small>Kirim Kado</small><p>${h.esc(d.giftAddress)}</p></div>
        <button type="button" class="ss-copy" data-copy="${h.esc(d.giftAddress)}" data-copied="Tersalin">Salin</button>
      </article>` : ''}
    </div>
  </section>` : ''}

  <!-- Ucapan -->
  <section class="ss-sec ss-sec--sage ss-wishes-sec" data-shot="wishes">
    ${head('', 'Untaian Doa', 'Ucapan &amp; <em>Doa</em>')}
    <div class="ss-wishes" data-wishes data-reveal></div>
  </section>

  <!-- Penutup -->
  <footer class="ss-sec ss-end" data-shot="end">
    ${GARLAND('ss-end__garland')}
    ${JANUR('ss-sec__janur ss-sec__janur--l', 120)}${JANUR('ss-sec__janur ss-sec__janur--r', 120)}
    <small class="ss-kicker">Matur Nuwun</small>
    <h2>Terima <em>Kasih</em></h2>
    <p class="ss-closing" data-reveal>Merupakan suatu kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir dan memberikan doa restu, semoga niat baik ini dilancarkan hingga hari yang dinanti.</p>
    <small class="ss-kicker">Kami yang berbahagia</small>
    <p class="ss-end__names">${nm}</p>
    ${g.parents || b.parents ? `<p class="ss-end__fam">Keluarga Besar<br>${[g.parents, b.parents].filter(Boolean).map(h.esc).join('<br>')}</p>` : ''}
    <div class="ss-end__trays" aria-hidden="true">${TRAY(RINGS, '', '', 1.3)}${BOX()}${TRAY(LETTER(iniSeal), '', '', 1.3)}</div>
    ${d.photoCredit ? `<small class="ss-fine">Foto: ${h.esc(d.photoCredit)}</small>` : ''}
    ${h.brand ? `<small class="ss-fine">Undangan digital oleh ${h.esc(h.brand)}</small>` : ''}
  </footer>
</main>

<div class="ss-lightbox" hidden><button type="button" class="ss-lightbox__close" aria-label="Tutup">×</button><img alt=""></div>
<button type="button" class="ss-music" data-music aria-label="Putar/hentikan musik">${I.note}</button>`;
    },

    renderWish(w, h) {
      const k = String(w.kehadiran || '').toLowerCase();
      const cls = k.startsWith('hadir') ? 'is-yes' : k.startsWith('tidak') ? 'is-no' : 'is-maybe';
      const a = (String(w.nama || '?').trim()[0] || '?').toUpperCase();
      return `<article class="ss-wish"><i aria-hidden="true">${h.esc(a)}</i><div><header><b>${h.esc(w.nama)}</b>${w.kehadiran ? `<span class="${cls}">${h.esc(w.kehadiran)}</span>` : ''}</header><p>${h.esc(w.ucapan)}</p></div></article>`;
    },

    mount(root) {
      const lb = root.querySelector('.ss-lightbox'), img = lb.querySelector('img');
      const close = () => { lb.hidden = true; img.src = ''; };
      root.querySelectorAll('[data-zoom]').forEach((b) => b.addEventListener('click', () => { if (!b.dataset.zoom) return; img.src = b.dataset.zoom; lb.hidden = false; }));
      lb.addEventListener('click', close);
      document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
    },

    onOpen(root) {
      // isi sampul memudar → dua baki berselubung batik meluncur masuk → kain terangkat (cincin & surat undangan
      // tersingkap) → kelopak melati berguguran → isi undangan muncul
      const cover = root.querySelector('#cover');
      const slide = () => document.body.classList.contains('u-slide');
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) { if (!slide()) cover.classList.add('is-gone'); return Promise.resolve(); }
      cover.classList.add('is-opening');
      return new Promise((ok) => {
        setTimeout(() => { if (!slide()) cover.classList.add('is-gone'); ok(); }, 3900);
      });
    },
  };
})();
