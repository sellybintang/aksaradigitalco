/* Tema 78 — Natal Tropis (Perayaan Natal pemuda / persekutuan / daerah pesisir)
 * Natal yang ceria di tepi pantai Indonesia: langit senja yang berganti malam, laut toska, karang senja (coral),
 * pohon kelapa berlilit lampu kelap-kelip, bintang besar di atas laut dengan pantulannya, perahu kecil berlentera,
 * api unggun di pasir, bunga sepatu (kembang sepatu) & kamboja. Font judul modern & riang (Baloo 2) + Pacifico
 * untuk sapaan + Plus Jakarta Sans untuk teks. Cocok untuk Natal Pemuda / Persekutuan Pemuda, dan daerah pesisir
 * (Manado, Kupang, Ambon, Papua).
 * Semua ilustrasi digambar orisinal sebagai SVG/CSS di file ini (tanpa karakter komersial, logo, atau merek apa pun).
 * Sampul: pemandangan laut malam berbintang, dua pohon kelapa berlampu membingkai bintang besar, kartu pos "Kepada Yth."
 * "Buka Undangan": matahari senja tenggelam di laut & langit berganti malam, lampu-lampu merambat naik di pohon kelapa,
 * bintang besar muncul di atas laut lengkap dengan pantulannya, lalu "Selamat Natal" + nama penyelenggara muncul.
 *
 * Kolom data (tab Natal):
 *   anak_nama = penyelenggara (mis. "Persekutuan Pemuda Jemaat Bukit Moria Manado") · anak_panggilan = nama singkat
 *   anak_angkatan = "Natal 2027" · anak_keterangan = tema Natal (opsional) · subtema (opsional)
 *   anak_arti = sambutan panitia / gembala (opsional) · pengkhotbah = pelayan firman (opsional)
 *   pria_nama = ketua panitia (opsional) · narahubung (opsional) · dress_code (opsional) · foto_sampul / anak_foto (opsional)
 *   akad_* = acara 1 (bawaan "Ibadah & Perayaan Natal") · resepsi_* = acara 2 (opsional, bawaan "Ramah Tamah")
 *   susunan_acara ("jam|acara" per baris) · kutipan (ayat Alkitab) · jamuan · cerita · galeri
 *   rekening / alamat_kado = Kasih & Donasi (hanya tampil bila diisi)
 */
(function () {
  const svg = (p, vb = '0 0 24 24') => `<svg viewBox="${vb}" aria-hidden="true">${p}</svg>`;
  const I = {
    pin: svg('<path d="M12 21s-6.5-6.2-6.5-11a6.5 6.5 0 0 1 13 0c0 4.8-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.3"/>'),
    cal: svg('<rect x="3.5" y="5" width="17" height="15" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/>'),
    clock: svg('<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>'),
    send: svg('<path d="M4 12l16-8-6 16-3-6z"/><path d="M11 14l9-10"/>'),
    chat: svg('<path d="M20 12.5a7.5 7.5 0 0 1-11 6.6L4 20l1.1-4.5A7.5 7.5 0 1 1 20 12.5z"/><path d="M9 10.5c.3 1.8 2 3.6 4 4"/>'),
    user: svg('<circle cx="12" cy="8" r="3.6"/><path d="M5 20c.8-4 3.6-6 7-6s6.2 2 7 6"/>'),
    shirt: svg('<path d="M8 3.5 3.5 6.5l2 4 2-1V20.5h9V9.5l2 1 2-4L16 3.5c-.6 1.6-2.2 2.6-4 2.6S8.6 5.1 8 3.5z"/>'),
    note: svg('<path fill="currentColor" stroke="none" d="M12 3v10.55A4 4 0 1 0 14 17V7h4V3z"/>'),
    book: svg('<path d="M4 5.5C6.5 4 9.5 4 12 6c2.5-2 5.5-2 8-.5V19c-2.5-1.5-5.5-1.5-8 .5-2.5-2-5.5-2-8-.5z"/><path d="M12 6v13.5"/>'),
    gift: svg('<rect x="3.5" y="9" width="17" height="11" rx="1.5"/><path d="M2.5 9h19M12 9v11M12 9S10.5 4 7.8 4.6C5.4 5.2 7 9 12 9zm0 0s1.5-5 4.2-4.4C18.6 5.2 17 9 12 9z"/>'),
    star: svg('<path d="M12 2.5c.6 4.6 2.6 7.6 9.5 9.5-6.9 1.9-8.9 4.9-9.5 9.5-.6-4.6-2.6-7.6-9.5-9.5 6.9-1.9 8.9-4.9 9.5-9.5z"/>'),
    wave: svg('<path d="M2.5 9c2.4 0 2.4-2 4.75-2S9.6 9 12 9s2.4-2 4.75-2S19.1 9 21.5 9M2.5 15c2.4 0 2.4-2 4.75-2S9.6 15 12 15s2.4-2 4.75-2 2.35 2 4.75 2"/>'),
  };
  const C = { navy: '#0b1d3f', night: '#13285a', sea: '#0e4a63', teal: '#1fb8b0', tealL: '#7fe3d8', coral: '#ff7a59', coralD: '#e85a3a', pink: '#ff4f7b',
    gold: '#ffd36b', goldD: '#f2b53a', cream: '#fff6e6', sand: '#f3d39b', sandD: '#d9ad6c', palm: '#0b2a33', frond: '#0f3c3a', frondL: '#1e6656', bark: '#3a2a2a' };
  const BULB = [C.gold, C.coral, C.tealL, C.pink, '#fff3c4'];

  // ---------- ilustrasi ----------
  const pt = (n) => n.toFixed(1);
  const bez = (a, b, c, e, t) => { const u = 1 - t; return [u * u * u * a[0] + 3 * u * u * t * b[0] + 3 * u * t * t * c[0] + t * t * t * e[0], u * u * u * a[1] + 3 * u * u * t * b[1] + 3 * u * t * t * c[1] + t * t * t * e[1]]; };
  // satu pelepah daun kelapa (menghadap kanan dari titik 0,0, ujung melengkung turun)
  const LEAF = (a, s, fill) => `<g transform="rotate(${a}) scale(${s})">
      <path d="M0 0C16-15 44-19 70-8C80-3 87 6 90 16C80 7 70 3 60 3L64 10 54 4 56 12 46 5 47 13 37 6 37 13 28 6 26 12 18 5C12 6 6 6 0 4Z" fill="${fill}"/>
      <path d="M0 2C24-10 56-12 86 12" stroke="${C.frondL}" stroke-width="1.6" fill="none" opacity=".8"/></g>`;
  // pohon kelapa berlilit lampu: alas di (x,y), tinggi H, condong lean; k0 = indeks lampu awal (urutan menyala)
  const PALM = (x, y, H, lean, k0 = 0, s = 1) => {
    const P0 = [0, 0], P1 = [lean * 0.08, -H * 0.36], P2 = [lean * 0.42, -H * 0.72], P3 = [lean, -H];
    const L = [], R = [];
    for (let i = 0; i <= 12; i++) { const t = i / 12, [cx, cy] = bez(P0, P1, P2, P3, t), w = 9 - t * 4; L.push(`${pt(cx - w)} ${pt(cy)}`); R.unshift(`${pt(cx + w)} ${pt(cy)}`); }
    let rings = '';
    for (let i = 1; i < 16; i++) { const t = i / 16, [cx, cy] = bez(P0, P1, P2, P3, t), w = 9 - t * 4; rings += `M${pt(cx - w)} ${pt(cy)}q${pt(w)} 3 ${pt(w * 2)} 0`; }
    // lampu melilit batang
    const pts = [];
    for (let i = 0; i < 10; i++) { const t = 0.07 + i * 0.094, [cx, cy] = bez(P0, P1, P2, P3, t), w = 10 - t * 4; pts.push([cx + (i % 2 ? w : -w), cy]); }
    const [kx, ky] = P3;
    // untaian lampu melengkung di bawah tajuk
    for (let i = 0; i < 5; i++) { const t = i / 4, u = 1 - t; pts.push([u * u * (kx - 46) + 2 * u * t * kx + t * t * (kx + 46), u * u * (ky + 10) + 2 * u * t * (ky + 44) + t * t * (ky + 10)]); }
    const wire = 'M' + pts.slice(0, 10).map((p) => `${pt(p[0])} ${pt(p[1])}`).join('L') + ' M' + pts.slice(10).map((p) => `${pt(p[0])} ${pt(p[1])}`).join('L');
    const bulbs = pts.map((p, i) => `<g class="nt-bulb" style="--i:${k0 + i}" transform="translate(${pt(p[0])} ${pt(p[1])})"><circle class="nt-bulb__glow" r="7" fill="${BULB[(k0 + i) % 5]}" opacity=".32"/><circle r="2.8" fill="${BULB[(k0 + i) % 5]}"/><circle r="1.1" fill="#fff" opacity=".85"/></g>`).join('');
    const leaves = [[-62, 0.78], [-30, 1], [2, 1.02], [32, 0.86]];
    const crown = leaves.map(([a, sc]) => LEAF(a, sc, C.frond)).join('') + `<g transform="scale(-1 1)">${leaves.map(([a, sc]) => LEAF(a, sc * 0.96, C.frond)).join('')}</g>` + LEAF(-90, 0.6, C.frond);
    return `<g transform="translate(${x} ${y}) scale(${s})">
      <path d="M${L.join('L')}L${R.join('L')}Z" fill="${C.palm}"/><path d="${rings}" stroke="#1b3d44" stroke-width="1.3" fill="none"/>
      <g transform="translate(${pt(kx)} ${pt(ky)})">${crown}<circle cx="-5" cy="6" r="5.5" fill="#2d3b22"/><circle cx="5" cy="7" r="5.5" fill="#26331d"/><circle cx="0" cy="11" r="5" fill="#2d3b22"/></g>
      <path d="${wire}" stroke="#091a20" stroke-width="1.1" fill="none" opacity=".9"/>${bulbs}</g>`;
  };
  // bintang besar bersinar
  const STAR = (x, y, R, id, cls = '') => `<g class="${cls}"><g class="nt-star" transform="translate(${x} ${y})">
      <circle class="nt-star__glow" r="${R * 2.6}" fill="url(#${id})"/>
      <path class="nt-star__ray" d="M0 ${-R * 2.2}L${R * .07} 0 0 ${R * 2.2} ${-R * .07} 0ZM${-R * 2.2} 0L0 ${R * .07} ${R * 2.2} 0 0 ${-R * .07}Z" fill="#fff6d6" opacity=".55"/>
      <path d="M0 ${-R}C${R * .14} ${-R * .3} ${R * .3} ${-R * .14} ${R} 0C${R * .3} ${R * .14} ${R * .14} ${R * .3} 0 ${R}C${-R * .14} ${R * .3} ${-R * .3} ${R * .14} ${-R} 0C${-R * .3} ${-R * .14} ${-R * .14} ${-R * .3} 0 ${-R}Z" fill="#fff4c8"/>
      <path transform="rotate(45) scale(.55)" d="M0 ${-R}C${R * .14} ${-R * .3} ${R * .3} ${-R * .14} ${R} 0C${R * .3} ${R * .14} ${R * .14} ${R * .3} 0 ${R}C${-R * .14} ${R * .3} ${-R * .3} ${R * .14} ${-R} 0C${-R * .3} ${-R * .14} ${-R * .14} ${-R * .3} 0 ${-R}Z" fill="${C.gold}"/>
      <circle r="${R * .16}" fill="#fff"/></g></g>`;
  const GLOW = (id, c = '#ffe9a8') => `<radialGradient id="${id}"><stop offset="0" stop-color="${c}" stop-opacity=".75"/><stop offset=".35" stop-color="${c}" stop-opacity=".25"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient>`;
  // pantulan cahaya di air (garis-garis berkilau)
  const REFL = (x, y0, y1, w, c = C.gold, cls = 'nt-refl') => {
    let s = '';
    const n = 11;
    for (let i = 0; i < n; i++) { const t = i / (n - 1), yy = y0 + (y1 - y0) * t, ww = w * (1 - t * 0.55) * (i % 2 ? 0.7 : 1); s += `<rect class="nt-refl__l" style="--i:${i}" x="${pt(x - ww / 2)}" y="${pt(yy)}" width="${pt(ww)}" height="${pt(2.6 - t)}" rx="1.3" fill="${c}" opacity="${pt(0.95 - t * 0.6)}"/>`; }
    return `<g class="${cls}">${s}</g>`;
  };
  const WAVES = (y0, n, gap, c = '#9fe9e1') => Array.from({ length: n }, (_, i) => `<path class="nt-wave" style="--i:${i}" d="M-40 ${y0 + i * gap}${'q10 -3 20 0t20 0'.repeat(13)}" stroke="${c}" stroke-width="${1.4 - i * 0.12}" fill="none" opacity="${pt(0.32 - i * 0.03)}"/>`).join('');
  // perahu kecil bercadik dengan lentera
  const BOAT = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><g class="nt-boat">
      <circle cx="2" cy="-36" r="9" fill="${C.gold}" opacity=".25"/><path d="M0-4V-38" stroke="#0a1a2a" stroke-width="1.6"/><path d="M1-36L22-8H1Z" fill="#f6efe0" opacity=".9"/><path d="M-1-30L-14-8H-1Z" fill="${C.coral}" opacity=".9"/>
      <circle cx="0" cy="-38" r="2.4" fill="${C.gold}"/><path d="M-30-2Q0 10 30-2L25-6H-25Z" fill="#0a1a2a"/><path d="M-18 1V8M18 1V8M-26 8H26" stroke="#0a1a2a" stroke-width="1.6"/></g></g>`;
  const ISLAND = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0Q20-16 44-10Q60-22 84-8Q96-6 104 0Z" fill="#0d2440"/><path d="M58-14q2-12 6-18M64-32q-8 0-12 4M64-32q8-2 12 3M64-32q-4-6-10-6M64-32q6-5 11-3" stroke="#0d2440" stroke-width="2" fill="none" stroke-linecap="round"/></g>`;
  // bunga sepatu & kamboja
  const HIBISCUS = (x, y, s, c = C.pink, r = 0) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})">${[0, 72, 144, 216, 288].map((a) => `<path transform="rotate(${a})" d="M0 0C-9-4-12-16-6-21C-3-24 3-24 6-21C12-16 9-4 0 0Z" fill="${c}"/>`).join('')}
      <circle r="4" fill="#9c1f3f"/><path d="M0 0L10-14" stroke="#ffe08a" stroke-width="1.6"/><circle cx="10" cy="-14" r="1.8" fill="${C.gold}"/><circle cx="7" cy="-15" r="1.3" fill="${C.gold}"/><circle cx="12" cy="-11" r="1.3" fill="${C.gold}"/></g>`;
  const FRANGI = (x, y, s, r = 0) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})">${[0, 72, 144, 216, 288].map((a) => `<path transform="rotate(${a})" d="M0 0C-2-6 0-15 6-17C10-18 12-13 9-8C7-4 4-1 0 0Z" fill="#fffaf0" stroke="#e9b872" stroke-width=".9"/>`).join('')}<circle r="3.4" fill="${C.gold}"/></g>`;
  // api unggun
  const FIRE = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="2" rx="40" ry="9" fill="${C.gold}" opacity=".18"/>
      <g class="nt-fire"><path d="M0 0C-16-2-18-20-8-32C-8-24-2-22-2-30C4-40 2-48 0-52C12-44 18-30 14-18C20-20 20-26 18-30C26-18 18-2 0 0Z" fill="${C.coral}"/>
      <path d="M0 0C-9-1-11-12-5-19C-4-14 0-14 0-19C5-24 4-30 3-33C10-26 12-16 8-9C11-10 12-13 11-15C15-8 10 0 0 0Z" fill="${C.gold}"/>
      <path d="M0 0C-4 0-5-6-2-9C0-6 2-8 1-11C5-8 6-3 4-1Z" fill="#fff6d6"/></g>
      <rect x="-24" y="-3" width="48" height="7" rx="3.5" fill="#5a3a26" transform="rotate(14)"/><rect x="-24" y="-3" width="48" height="7" rx="3.5" fill="#6d4630" transform="rotate(-14)"/>
      ${[[-8, -40], [6, -50], [-2, -62], [10, -34]].map(([a, b], i) => `<circle class="nt-spark" style="--i:${i}" cx="${a}" cy="${b}" r="1.6" fill="${C.gold}"/>`).join('')}</g>`;
  const STARS = (seed, n, w, h) => { let s = seed, out = ''; const r = () => ((s = (s * 9301 + 49297) % 233280) / 233280); for (let i = 0; i < n; i++) out += `<circle class="nt-tw" style="--i:${i % 7}" cx="${pt(r() * w)}" cy="${pt(r() * h)}" r="${pt(0.5 + r() * 1.3)}" fill="#fff" opacity="${pt(0.4 + r() * 0.6)}"/>`; return out; };

  // pemandangan sampul (kotak 0 0 400 290): laut malam, bintang & dua pohon kelapa berlampu
  const SCENE = `<svg class="nt-scene" viewBox="0 0 400 290" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
    <defs><linearGradient id="nt-sk1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0a1534"/><stop offset=".55" stop-color="#1c2f69"/><stop offset=".9" stop-color="#5a4b8c"/><stop offset="1" stop-color="#b8687f"/></linearGradient>
      <linearGradient id="nt-se1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1d5b80"/><stop offset=".5" stop-color="#114764"/><stop offset="1" stop-color="#0b3150"/></linearGradient>${GLOW('nt-g1')}</defs>
    <rect width="400" height="176" fill="url(#nt-sk1)"/><g>${STARS(7, 46, 400, 150)}</g>
    ${ISLAND(276, 176, 0.9)}
    <rect y="174" width="400" height="116" fill="url(#nt-se1)"/>${WAVES(186, 8, 13)}
    ${REFL(200, 180, 282, 64)}
    ${STAR(200, 84, 26, 'nt-g1')}
    ${BOAT(112, 214, 0.78)}
    ${PALM(30, 318, 250, 44, 0, 1)}${PALM(370, 318, 250, -44, 15, 1)}
  </svg>`;
  // pemandangan animasi buka (kotak 0 0 400 800)
  const OPSCENE = `<svg class="nt-o-scene" viewBox="0 0 400 800" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <defs><linearGradient id="nt-sk2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#081230"/><stop offset=".45" stop-color="#162a62"/><stop offset=".62" stop-color="#3c3f80"/></linearGradient>
      <linearGradient id="nt-sun2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a3a8a"/><stop offset=".3" stop-color="#9a4f8f"/><stop offset=".48" stop-color="#ff6f72"/><stop offset=".62" stop-color="#ffb35c"/></linearGradient>
      <linearGradient id="nt-se2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1f6086"/><stop offset="1" stop-color="#082a45"/></linearGradient>
      <linearGradient id="nt-ss2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff9a6a" stop-opacity=".55"/><stop offset="1" stop-color="#ff9a6a" stop-opacity="0"/></linearGradient>
      ${GLOW('nt-g2')}${GLOW('nt-gs2', '#ffc27a')}</defs>
    <rect width="400" height="500" fill="url(#nt-sk2)"/>
    <g class="nt-o-stars">${STARS(31, 80, 400, 420)}</g>
    <rect class="nt-o-sunset" width="400" height="500" fill="url(#nt-sun2)"/>
    <g class="nt-o-sun"><circle cx="200" cy="470" r="120" fill="url(#nt-gs2)"/><circle cx="200" cy="470" r="44" fill="#ffd27a"/><circle cx="200" cy="470" r="36" fill="#ffe3a0"/></g>
    ${ISLAND(40, 500, 1.1)}
    <rect y="498" width="400" height="302" fill="url(#nt-se2)"/>
    <rect class="nt-o-seaglow" y="498" width="400" height="160" fill="url(#nt-ss2)"/>
    ${REFL(200, 506, 640, 120, '#ffc27a', 'nt-o-sunrefl')}
    ${WAVES(516, 10, 24)}
    ${REFL(200, 508, 730, 86, C.gold, 'nt-refl nt-o-refl')}
    ${STAR(200, 360, 38, 'nt-g2', 'nt-o-star')}
    ${BOAT(290, 560, 1.1)}
    <path d="M0 752Q110 730 200 746T400 738V800H0Z" fill="#c99560"/><path d="M0 768Q120 752 210 764T400 760V800H0Z" fill="${C.sandD}"/>
    ${FIRE(300, 760, 0.9)}${HIBISCUS(60, 770, 1.1, C.pink, -10)}${FRANGI(96, 782, 0.9, 20)}
    ${PALM(22, 830, 470, 70, 0, 1)}${PALM(378, 830, 470, -70, 0, 1)}
  </svg>`;
  // pemandangan penutup (kotak 0 0 400 230): pantai malam, api unggun & kelapa
  const FOOT = `<svg class="nt-scene nt-scene--foot" viewBox="0 0 400 230" aria-hidden="true">
    <defs><linearGradient id="nt-se3" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#14527a"/><stop offset="1" stop-color="#0c3854"/></linearGradient>${GLOW('nt-g3')}</defs>
    <rect y="96" width="400" height="140" fill="url(#nt-se3)"/>${WAVES(108, 5, 12)}${REFL(200, 100, 168, 50)}
    ${STAR(200, 52, 18, 'nt-g3')}${BOAT(300, 132, 0.6)}
    <path d="M0 170Q100 150 200 164T400 158V230H0Z" fill="#c99560"/><path d="M0 190Q120 176 210 188T400 184V230H0Z" fill="${C.sandD}"/>
    ${FIRE(200, 194, 0.8)}${HIBISCUS(118, 206, 0.8, C.coral, 20)}${FRANGI(282, 208, 0.75, -10)}${HIBISCUS(300, 220, 0.6, C.pink, 50)}
    ${PALM(24, 250, 220, 38, 0, 0.95)}${PALM(376, 250, 220, -38, 15, 0.95)}
  </svg>`;
  // perangko kartu pos (bingkai bergerigi) dengan kelapa & bintang mini
  const STAMP = (cls = '') => `<span class="nt-stamp ${cls}" aria-hidden="true"><svg viewBox="0 0 60 70"><rect width="60" height="70" fill="#123a64"/>
      <rect y="44" width="60" height="26" fill="#1c7fa0"/><path d="M0 50q7-3 15 0t15 0 15 0 15 0" stroke="#9fe9e1" stroke-width="1.2" fill="none"/>
      <g transform="translate(30 18)"><path d="M0-9C1-3 3-1 9 0 3 1 1 3 0 9-1 3-3 1-9 0-3-1-1-3 0-9Z" fill="${C.gold}"/></g>
      <path d="M12 70C12 56 16 44 22 34" stroke="#071c2c" stroke-width="3" fill="none"/><g transform="translate(22 34)" fill="#0d3a33"><path d="M0 0C6-6 14-6 20-1C13-3 6-2 0 0ZM0 0C-4-7-12-9-18-6C-11-5-5-3 0 0ZM0 0C2-8 0-14-4-18C-1-12-1-6 0 0ZM0 0C8-2 14 2 16 8C10 3 5 1 0 0Z"/></g>
      <text x="56" y="66" text-anchor="end" font-size="8" font-weight="800" fill="#fff" font-family="sans-serif">25</text></svg></span>`;
  const POSTMARK = (txt) => `<span class="nt-postmark" aria-hidden="true"><svg viewBox="0 0 120 60"><circle cx="30" cy="30" r="24" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="30" cy="30" r="17" fill="none" stroke="currentColor" stroke-width="1"/>
      <text x="30" y="27" text-anchor="middle" font-size="7" font-weight="800" fill="currentColor" font-family="sans-serif">NATAL</text><text x="30" y="37" text-anchor="middle" font-size="7.5" font-weight="800" fill="currentColor" font-family="sans-serif">${txt}</text>
      <path d="M58 18q8-5 16 0t16 0 16 0M58 30q8-5 16 0t16 0 16 0M58 42q8-5 16 0t16 0 16 0" stroke="currentColor" stroke-width="2" fill="none"/></svg></span>`;
  const LIGHTS = (n = 7) => `<span class="nt-lights" aria-hidden="true">${Array.from({ length: n }, (_, i) => `<i style="--c:${BULB[i % 5]};--i:${i}"></i>`).join('')}</span>`;

  window.UndanganTheme = {
    render(d, h) {
      const c = d.child, g = d.groom, e0 = d.events[0] || {};
      const nick = c.nick || (c.name || '').split(' ').slice(0, 2).join(' ') || 'Natal';
      const name = c.name || nick;
      const yearTxt = String(c.year || '').trim();
      const yearNum = (yearTxt.match(/\d{4}/) || [''])[0];
      const tagline = c.info || 'Sukacita Natal';
      const sub = String(d.subtheme || '').trim();
      const speaker = String(d.speaker || '').trim();
      const program = d.program || [];
      const title = (e) => (!e.title || e.title === 'Akad Nikah' ? 'Ibadah & Perayaan Natal' : e.title === 'Resepsi' ? 'Ramah Tamah' : e.title);
      const t = (s) => h.time(s).replace(':', '.');
      const photo = d.noPhoto ? '' : d.cover || c.photo;
      const dt0 = h.parseDate(e0.start);
      const head = (shot, tag, text) => `<header class="nt-head"><span class="nt-kick"${shot ? ` data-shot="${shot}"` : ''}>${tag}</span><h2>${text}</h2>${LIGHTS()}</header>`;
      const digits = String(d.contact || '').replace(/\D/g, '');
      const wa = digits.length >= 9 ? 'https://wa.me/' + (digits.startsWith('0') ? '62' + digits.slice(1) : digits) : '';

      const event = (e, i) => {
        const dt = h.parseDate(e.start);
        const full = h.date(e.start);
        const month = full.replace(/^\S+,?\s*\d+\s*/, '');
        return `
        <article class="nt-pc nt-ev ${i % 2 ? 'nt-ev--b' : ''}" data-reveal>
          ${STAMP()}${POSTMARK(yearNum || '')}
          <p class="nt-ev__no">Acara ${i + 1}</p>
          <h3 class="nt-ev__title">${h.esc(title(e))}</h3>
          <div class="nt-ev__date"><b>${dt ? dt.getDate() : ''}</b><div><span>${h.esc(full.split(',')[0])}</span><em>${h.esc(month)}</em></div></div>
          <p class="nt-ev__line">${I.clock}<span>Pukul ${h.esc(t(e.start))}${e.end ? '–' + h.esc(t(e.end)) : ' – selesai'} ${h.esc(e.tz || 'WIB')}</span></p>
          ${e.place || e.address ? `<div class="nt-ev__place">${I.pin}<div>${e.place ? `<b>${h.esc(e.place)}</b>` : ''}${e.address ? `<span>${h.esc(e.address)}</span>` : ''}</div></div>` : ''}
          ${i === 0 && speaker ? `<div class="nt-ev__speaker">${I.book}<div><small>Pelayan Firman</small><b>${h.esc(speaker)}</b></div></div>` : ''}
          <div class="nt-ev__btns">
            <a class="nt-btn nt-btn--sm" href="${h.esc(h.mapsUrl(e))}" target="_blank" rel="noopener">${I.pin}<span>Lihat Lokasi</span></a>
            <a class="nt-btn nt-btn--sm nt-btn--line" href="${h.esc(h.calendarUrl({ ...e, title: title(e) }, d))}" target="_blank" rel="noopener">${I.cal}<span>Simpan Tanggal</span></a>
          </div>
        </article>`;
      };
      const bulb = (k, label, i) => `<div class="nt-cb" style="--c:${[C.gold, C.coral, C.tealL, C.pink][i]};--i:${i}"><span class="nt-cb__cap"></span><span class="nt-cb__b"><b data-cd="${k}">00</b></span><small>${label}</small></div>`;
      const gift = (label, main, subt, copy) => `
        <article class="nt-pc nt-kas" data-reveal>
          <span class="nt-kas__ico">${I.gift}</span>
          <div><small>${label}</small>${main}${subt ? `<span>${subt}</span>` : ''}</div>
          <button type="button" class="nt-btn nt-btn--sm nt-btn--copy" data-copy="${h.esc(copy)}" data-copied="Tersalin">Salin</button>
        </article>`;

      return `
<!-- Sampul: laut malam, bintang besar di atas laut, kelapa berlampu, kartu pos untuk tamu -->
<section class="nt-cover" id="cover" data-shot="cover">
  <div class="nt-c-scene">${SCENE}</div>
  <p class="nt-c-top"><span>Perayaan Natal</span>${yearTxt ? `<i></i><span>${h.esc(yearTxt)}</span>` : ''}</p>
  <div class="nt-c-name">
    <p class="nt-c-script">Selamat Natal</p>
    <h1>${h.esc(nick)}</h1>
    ${name !== nick ? `<p class="nt-c-full">${h.esc(name)}</p>` : ''}
    <p class="nt-c-tag">${I.star}<span>${h.esc(tagline)}</span>${I.star}</p>
    ${sub ? `<p class="nt-c-sub">${h.esc(sub)}</p>` : ''}
  </div>
  <div class="nt-pc nt-c-guest">
    ${STAMP('nt-stamp--sm')}
    <small>Kepada Yth.</small>
    <b>${h.esc(h.guest || 'Bapak/Ibu/Saudara/i')}</b>
    <span>beserta keluarga &amp; teman-teman</span>
  </div>
  ${dt0 ? `<p class="nt-c-date">${I.cal}<span>${h.esc(h.date(e0.start))}</span></p>` : ''}
  <div class="nt-c-actions"><button type="button" class="nt-btn nt-btn--big" data-open>${I.star}<span>Buka Undangan</span></button></div>
  <div class="nt-c-sand" aria-hidden="true"><svg viewBox="0 0 400 60" preserveAspectRatio="none"><path d="M0 24Q100 4 200 18T400 12V60H0Z" fill="#c99560" opacity=".55"/><path d="M0 40Q120 24 210 36T400 32V60H0Z" fill="${C.sandD}" opacity=".7"/></svg>
    <svg class="nt-c-flw nt-c-flw--l" viewBox="-30 -30 60 60">${HIBISCUS(0, 0, 1.1, C.pink, -15)}</svg><svg class="nt-c-flw nt-c-flw--r" viewBox="-30 -30 60 60">${FRANGI(-6, 4, 1.1, 10)}${FRANGI(12, -8, .8, 40)}</svg></div>

  <!-- animasi buka: senja → malam, lampu merambat di kelapa, bintang di atas laut + pantulan -->
  <div class="nt-op" aria-hidden="true">
    ${OPSCENE}
    <div class="nt-op__txt">
      <p class="nt-op__kick">Selamat Natal</p>
      <p class="nt-op__name">${h.esc(name)}</p>
      <p class="nt-op__tag">${h.esc(tagline)}</p>
    </div>
  </div>
</section>

<main id="main">
  <!-- 1. Salam + penyelenggara -->
  <section class="nt-sec nt-sec--sand nt-fam" data-shot="couple">
    <svg class="nt-deco nt-deco--l" viewBox="-30 -30 60 60" aria-hidden="true">${HIBISCUS(0, 0, 1.2, C.pink, 10)}</svg>
    <svg class="nt-deco nt-deco--r" viewBox="-30 -30 60 60" aria-hidden="true">${FRANGI(0, 0, 1.3, 0)}</svg>
    <p class="nt-hello" data-reveal>Salam damai Natal!</p>
    <p class="nt-lead" data-reveal>Dengan penuh sukacita, kami mengundang Bapak/Ibu/Saudara/i, keluarga terkasih, serta teman-teman pemuda untuk hadir dan merayakan kelahiran Tuhan Yesus bersama kami dalam Ibadah &amp; Perayaan Natal:</p>
    <article class="nt-pc nt-host" data-reveal>
      ${STAMP()}
      <div class="nt-host__pic">
        ${photo ? `<figure class="nt-photo">${h.img(photo, 'Foto ' + name)}</figure>`
          : `<div class="nt-medal"><svg viewBox="0 0 160 160" aria-hidden="true"><defs>${GLOW('nt-g4')}</defs><rect width="160" height="160" fill="#13285a"/><g>${STARS(3, 18, 160, 80)}</g><rect y="96" width="160" height="64" fill="#145378"/>${WAVES(104, 4, 11)}${REFL(80, 100, 150, 30)}${STAR(80, 52, 15, 'nt-g4')}${PALM(14, 176, 132, 22, 0, .9)}${PALM(146, 176, 132, -22, 15, .9)}</svg></div>`}
      </div>
      <p class="nt-host__kick">Penyelenggara</p>
      <h3 class="nt-host__name">${h.esc(name)}</h3>
      ${yearTxt ? `<span class="nt-badge">${I.star}<span>${h.esc(yearTxt)}</span></span>` : ''}
      <p class="nt-host__tag">“${h.esc(tagline)}”</p>
      ${sub ? `<p class="nt-host__sub">${h.esc(sub)}</p>` : ''}
      ${g.name || d.contact ? `<ul class="nt-host__facts">
        ${g.name ? `<li>${I.user}<span><small>Ketua Panitia</small>${h.esc(g.name)}</span></li>` : ''}
        ${d.contact ? `<li>${I.chat}<span><small>Narahubung</small>${h.esc(d.contact)}</span></li>` : ''}
      </ul>` : ''}
    </article>
    ${c.meaning ? `<figure class="nt-letter" data-reveal><svg class="nt-letter__flw" viewBox="-30 -30 60 60" aria-hidden="true">${HIBISCUS(0, 0, 1.1, C.coral, 0)}</svg><small>Sepatah kata dari panitia</small><p>${h.esc(c.meaning)}</p>${g.name ? `<figcaption>— ${h.esc(g.name)}, Ketua Panitia</figcaption>` : ''}</figure>` : ''}
  </section>

  ${d.quote ? `
  <section class="nt-sec nt-sec--dusk nt-word">
    ${head('', 'Firman Tuhan', 'Terang bagi Dunia')}
    <figure class="nt-quote" data-reveal><span class="nt-quote__star">${I.star}</span><blockquote>${h.esc(d.quote)}</blockquote>${d.quoteSource ? `<figcaption>${h.esc(d.quoteSource)}</figcaption>` : ''}</figure>
  </section>` : ''}

  <!-- 2. Acara (kartu pos) + hitung mundur lampu bohlam -->
  <section class="nt-sec nt-sec--sea nt-events">
    ${head('events', 'Waktu &amp; Tempat', 'Rangkaian Acara')}
    <div class="nt-events__list">${d.events.map(event).join('')}</div>
    ${d.dress || d.contact ? `<div class="nt-notes" data-reveal>
      ${d.dress ? `<p>${I.shirt}<span><small>Dress Code</small>${h.esc(d.dress)}</span></p>` : ''}
      ${d.contact ? `<p>${I.chat}<span><small>Narahubung</small>${h.esc(d.contact)}</span></p>` : ''}
      ${wa ? `<a class="nt-btn nt-btn--sm nt-btn--wa" href="${h.esc(wa)}" target="_blank" rel="noopener">${I.chat}<span>Chat Narahubung</span></a>` : ''}
    </div>` : ''}
    ${e0.start ? `<div class="nt-count" data-countdown="${h.esc(e0.start)}" data-shot="countdown" data-reveal>
      <p class="nt-count__cap">Menghitung hari menuju Natal</p>
      <div class="nt-count__string">
        <svg class="nt-count__wire" viewBox="0 0 360 60" preserveAspectRatio="none" aria-hidden="true"><path d="M-4 4C90 50 270 50 364 4" stroke="#c9d6dc" stroke-opacity=".7" stroke-width="2" fill="none"/></svg>
        <div class="nt-count__row">${bulb('d', 'Hari', 0)}${bulb('h', 'Jam', 1)}${bulb('m', 'Menit', 2)}${bulb('s', 'Detik', 3)}</div>
      </div>
    </div>` : ''}
  </section>

  ${program.length ? `
  <section class="nt-sec nt-sec--night nt-prog-sec">
    ${head('', 'Tata Ibadah', 'Susunan Ibadah')}
    <ol class="nt-prog" data-reveal>${program.map((p, i) => `
      <li style="--c:${BULB[i % 5]}"><span class="nt-prog__dot"></span>${p.time ? `<time>${h.esc(p.time)}</time>` : ''}<b>${h.esc(p.title)}</b></li>`).join('')}
    </ol>
  </section>` : ''}

  ${d.dishes.length ? `
  <section class="nt-sec nt-sec--sand nt-menu">
    ${head('', 'Makan Bersama', 'Hidangan Natal')}
    <article class="nt-pc nt-dish" data-reveal>
      ${STAMP()}
      <ul>${d.dishes.map((x, i) => `<li><svg viewBox="-30 -30 60 60" aria-hidden="true">${i % 2 ? FRANGI(0, 0, 1.3, i * 20) : HIBISCUS(0, 0, 1.1, i % 4 ? C.coral : C.pink, i * 15)}</svg><b>${h.esc(x)}</b></li>`).join('')}</ul>
      <p class="nt-dish__f">Disiapkan dengan sukacita untuk dinikmati bersama.</p>
    </article>
  </section>` : ''}

  ${d.story.length ? `
  <section class="nt-sec nt-sec--sea nt-story-sec">
    ${head('story', 'Cerita Persiapan', 'Menuju Malam Natal')}
    <ol class="nt-story">${d.story.map((s, i) => `
      <li data-reveal style="--c:${[C.gold, C.coral, C.tealL][i % 3]}">
        <span class="nt-story__b"><b>${h.esc(s.date)}</b></span>
        <div class="nt-pc nt-story__card"><h3>${h.esc(s.title)}</h3>${s.text ? `<p>${h.esc(s.text)}</p>` : ''}</div>
      </li>`).join('')}
    </ol>
  </section>` : ''}

  ${d.gallery.length && !d.noPhoto ? `
  <section class="nt-sec nt-sec--sand">
    ${head('gallery', 'Momen Sukacita', 'Galeri Foto')}
    <div class="nt-gallery">${d.gallery.map((u, i) => `
      <button class="nt-shot" data-reveal data-zoom="${h.esc(u)}" aria-label="Perbesar foto ${i + 1}">${h.img(u, 'Foto ' + (i + 1))}</button>`).join('')}
    </div>
  </section>` : ''}

  <!-- RSVP -->
  <section class="nt-sec nt-sec--night nt-rsvp">
    ${head('rsvp', 'Konfirmasi Kehadiran', 'Ikut Merayakan?')}
    <form class="nt-pc nt-form" data-rsvp data-reveal>
      <p class="nt-form__h">${I.star}<span>Kami tunggu, ya!</span></p>
      <label>Nama<input name="nama" maxlength="60" required autocomplete="name" placeholder="mis. Keluarga Bapak Daniel"></label>
      <fieldset class="nt-choice"><legend>Kehadiran</legend>
        <label><input type="radio" name="hadir" value="Hadir" checked><span>Hadir</span></label>
        <label><input type="radio" name="hadir" value="Tidak Hadir"><span>Berhalangan</span></label>
        <label><input type="radio" name="hadir" value="Masih Ragu"><span>Ragu</span></label>
      </fieldset>
      <label>Jumlah yang datang<select name="jumlah">${[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => `<option value="${n}">${n} orang</option>`).join('')}</select></label>
      <label>Ucapan Natal<textarea name="ucapan" rows="3" maxlength="500" placeholder="Tulis ucapan Natal untuk ${h.esc(nick)}"></textarea></label>
      <button type="submit" class="nt-btn">${I.send}<span>Kirim Konfirmasi</span></button>
      <p class="nt-form__done" data-rsvp-done hidden>Terima kasih! Sampai jumpa di Perayaan Natal. Tuhan Yesus memberkati.</p>
    </form>
  </section>

  ${d.gifts.length || d.giftAddress ? `
  <section class="nt-sec nt-sec--sand nt-gifts" data-shot="gift">
    ${head('', 'Berbagi Kasih', 'Kasih &amp; Donasi')}
    <p class="nt-lead" data-reveal>Bagi Bapak/Ibu/Saudara/i yang terbeban untuk berbagi, persembahan kasih untuk kegiatan Natal &amp; aksi kasih dapat disalurkan melalui:</p>
    ${d.gifts.map((x) => gift(h.esc(x.bank), `<b class="nt-num">${h.esc(x.number)}</b>`, x.name ? 'a.n. ' + h.esc(x.name) : '', x.number)).join('')}
    ${d.giftAddress ? gift('Kirim ke', '', h.esc(d.giftAddress), d.giftAddress) : ''}
  </section>` : ''}

  <!-- Ucapan -->
  <section class="nt-sec nt-sec--sea nt-wishes-sec">
    ${head('wishes', 'Kartu Pos Natal', 'Ucapan Natal')}
    <div class="nt-wishes" data-wishes data-reveal></div>
  </section>

  <footer class="nt-footer">
    <p class="nt-footer__big">Selamat Natal</p>
    <p class="nt-closing" data-reveal>Kehadiran Bapak/Ibu/Saudara/i dan teman-teman akan menambah sukacita Natal kami. Terima kasih, Tuhan Yesus memberkati. Imanuel!</p>
    <small class="nt-footer__cap">Salam damai Natal dari kami</small>
    <p class="nt-footer__host">${h.esc(name)}</p>
    ${yearTxt || g.name ? `<p class="nt-footer__nick">${[yearTxt ? h.esc(yearTxt) : '', g.name ? 'Ketua Panitia: ' + h.esc(g.name) : ''].filter(Boolean).join(' · ')}</p>` : ''}
    <div class="nt-footer__ground">
      <div class="nt-footer__scene">${FOOT}</div>
      ${d.photoCredit ? `<small class="nt-footer__fine">Foto: ${h.esc(d.photoCredit)}</small>` : ''}
      ${h.brand ? `<small class="nt-footer__fine">Undangan digital oleh ${h.esc(h.brand)}</small>` : ''}
    </div>
  </footer>
</main>

<div class="nt-lightbox" hidden><button class="nt-lightbox__close" aria-label="Tutup">×</button><img alt=""></div>
<button class="nt-music" data-music aria-label="Putar/hentikan musik">${I.note}</button>`;
    },

    renderWish(w, h) {
      const k = (String(w.nama || '').length % 3);
      return `<article class="nt-wish nt-wish--${k}"><span class="nt-wish__ico">${I.star}</span><div><header><b>${h.esc(w.nama)}</b>${w.kehadiran ? `<span>${h.esc(w.kehadiran)}</span>` : ''}</header><p>${h.esc(w.ucapan)}</p></div></article>`;
    },

    mount(root) {
      const lb = root.querySelector('.nt-lightbox'), img = lb.querySelector('img');
      const close = () => { lb.hidden = true; img.src = ''; };
      root.querySelectorAll('[data-zoom]').forEach((b) => b.addEventListener('click', () => { if (!b.dataset.zoom) return; img.src = b.dataset.zoom; lb.hidden = false; }));
      lb.addEventListener('click', close);
      document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
    },

    onOpen(root) {
      // isi sampul memudar → matahari senja tenggelam & langit berganti malam → bintang-bintang kecil muncul →
      // lampu merambat naik di dua pohon kelapa → bintang besar muncul di atas laut + pantulannya → "Selamat Natal"
      const cover = root.querySelector('#cover');
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) { cover.classList.add('is-gone'); return Promise.resolve(); }
      cover.classList.add('is-opening');
      return new Promise((ok) => {
        setTimeout(() => cover.classList.add('is-leaving'), 5300);
        setTimeout(() => cover.classList.add('is-reveal'), 5600);
        setTimeout(() => { if (!document.body.classList.contains('u-slide')) cover.classList.add('is-gone'); ok(); }, 6000);
      });
    },
  };
})();
