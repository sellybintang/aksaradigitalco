/* Tema 82 — Oh Baby! (Baby Shower / Tasyakuran Tujuh Bulanan)
 * Baby shower modern yang ceria & netral untuk semua agama. Palet pastel lembut: kuning mentega, mint, pink bayi,
 * biru bedak & krem, teks arang hangat. Motif: ikatan balon pastel, awan empuk, tali jemuran berisi baju bayi mungil
 * (bodysuit, kaus kaki, topi kupluk, slaber) yang dijepit, botol susu, kereta bayi, bebek karet & tulisan bulat besar
 * "Oh Baby!". Semua ilustrasi digambar orisinal sebagai SVG/CSS di file ini (tanpa karakter / merek komersial).
 * Sampul: langit pastel berawan, dua ikat balon memegang tali jemuran baju bayi, "Oh Baby!", nama calon Ayah & Bunda,
 * label kado "Untuk" bernama tamu.
 * "Buka Undangan": balon pastel melayang naik dari bawah membawa tali jemuran yang terbentang, baju bayi muncul satu per
 * satu di tali, lalu "Oh Baby!" memantul masuk disertai hujan konfeti.
 *
 * Kolom data (tab Tujuh Bulanan):
 *   pria_* = calon Ayah (d.groom) · wanita_* = calon Ibu (d.bride) · anak_panggilan = nama panggilan calon bayi (opsional)
 *   anak_usia = usia kandungan · anak_keterangan = perkiraan lahir · anak_angkatan = "Kehamilan pertama" · anak_arti = harapan
 *   foto_berdua / foto_sampul (opsional) · dress_code · narahubung · susunan_acara ("10.00|Games" per baris) (semua opsional)
 *   akad_* = acara 1 (bawaan "Baby Shower") · resepsi_* = acara 2 (opsional, bawaan "Ramah Tamah")
 *   kutipan · jamuan · cerita · galeri · rekening / alamat_kado = Kado untuk Si Kecil (hanya tampil bila diisi)
 */
(function () {
  const svg = (p, vb = '0 0 24 24') => `<svg viewBox="${vb}" aria-hidden="true">${p}</svg>`;
  const I = {
    pin: svg('<path d="M12 21s-6.5-6.2-6.5-11a6.5 6.5 0 0 1 13 0c0 4.8-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.3"/>'),
    cal: svg('<rect x="3.5" y="5" width="17" height="15" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/>'),
    clock: svg('<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>'),
    send: svg('<path d="M4 12l16-8-6 16-3-6z"/><path d="M11 14l9-10"/>'),
    chat: svg('<path d="M20 12.5a7.5 7.5 0 0 1-11 6.6L4 20l1.1-4.5A7.5 7.5 0 1 1 20 12.5z"/><path d="M9 10.5c.3 1.8 2 3.6 4 4"/>'),
    heart: svg('<path d="M12 20s-7-4.4-9.2-8.9A5 5 0 0 1 12 6a5 5 0 0 1 9.2 5.1C19 15.6 12 20 12 20z"/>'),
    gift: svg('<rect x="3.5" y="9" width="17" height="11" rx="1.5"/><path d="M2.5 9h19M12 9v11M12 9S10.5 4 7.8 4.6C5.4 5.2 7 9 12 9zm0 0s1.5-5 4.2-4.4C18.6 5.2 17 9 12 9z"/>'),
    cake: svg('<path d="M4 20h16v-7a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2z"/><path d="M4 15.5c1.3 1 2.7 1 4 0s2.7-1 4 0 2.7 1 4 0 2.7-1 4 0"/><path d="M12 11V7.5M12 4.5c.8.9.8 1.8 0 2.4-.8-.6-.8-1.5 0-2.4z"/>'),
    cam: svg('<path d="M4 8h3.2L9 5.5h6L16.8 8H20v11H4z"/><circle cx="12" cy="13.2" r="3.4"/>'),
    duck: svg('<path d="M5 13.5c0 3.8 3 6 7.5 6 4.6 0 7-2.4 7-5.6 0-1.2-.8-1.6-2-1.2-1.4.5-2.6.3-3.2-.9 1.6-1 2.2-2.8 1.4-4.4-1-2-3.8-2.4-5.4-.8-1 1-1.2 2.6-.4 3.8C7 11 5 11.6 5 13.5z"/><path d="M8.6 7.6 6.4 8.4l2 .9"/>'),
    spoon: svg('<path d="M8 3v7a2 2 0 0 0 4 0V3M10 3v18"/><path d="M17 21V3c-2 1.5-3 4-3 7 0 1.6 1.2 2.6 3 2.6"/>'),
    balloon: svg('<path d="M12 3.5c3.6 0 6 2.8 6 6.2 0 4-3.2 6.8-6 7.3-2.8-.5-6-3.3-6-7.3 0-3.4 2.4-6.2 6-6.2z"/><path d="M11 17l1 1.6 1-1.6M12 18.6c-.8 1.2.8 1.8 0 2.9"/>'),
    star: svg('<path d="m12 3.5 2.5 5.3 5.8.7-4.3 4 1.1 5.7L12 16.4l-5.1 2.8L8 13.5l-4.3-4 5.8-.7z"/>'),
    shirt: svg('<path d="M9 3.5c.6 1.4 1.7 2 3 2s2.4-.6 3-2l4.5 2.5-1.6 3.6-2.4-.8V14c0 3.4-1.6 6-3.5 6.5-1.9-.5-3.5-3.1-3.5-6.5V8.8l-2.4.8L4.5 6z"/>'),
    note: svg('<path fill="currentColor" stroke="none" d="M12 3v10.55A4 4 0 1 0 14 17V7h4V3z"/>'),
  };
  const C = { pink: '#f6b8c8', pinkD: '#e8869f', butter: '#ffe08a', butterD: '#f0bd3c', mint: '#b6e6d2', mintD: '#62bf98', blue: '#bcd8f2', blueD: '#79abdc', cream: '#fff8ec', ink: '#3d3633', peg: '#d8a46a', white: '#ffffff' };

  // PRNG kecil berbiji agar konfeti selalu di posisi yang sama
  const rng = (seed) => () => { seed |= 0; seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };

  /* ---------- ilustrasi ---------- */
  const BAL_PATH = 'M0 -27C15 -27 23 -15 23 -2C23 14 11 26 0 28C-11 26 -23 14 -23 -2C-23 -15 -15 -27 0 -27Z';
  const balloon = (x, y, fill, dark, s = 1, k = 0) => `<g class="ob-bal" style="--k:${k}" transform="translate(${x} ${y}) scale(${s})">
      <path d="${BAL_PATH}" fill="${fill}" stroke="${dark}" stroke-width="1.6"/>
      <path d="M-3.5 31.5H3.5L0 27Z" fill="${dark}"/>
      <ellipse cx="-9" cy="-12" rx="4.2" ry="8" fill="#fff" opacity=".55" transform="rotate(24 -9 -12)"/>
    </g>`;
  // ikatan balon: tali dari tiap simpul menuju titik ikat (tx, ty); bergoyang di titik ikat
  const bunch = (list, tx, ty, k0 = 0) => `<g class="ob-bunch" style="transform-origin:${tx}px ${ty}px;--k:${k0}">
      <g fill="none" stroke="${C.ink}" stroke-width="1.1" opacity=".55">${list.map(([x, y, , , s = 1]) => `<path d="M${x} ${y + 31 * s}Q${((x + tx) / 2 + (x < tx ? 8 : -8)).toFixed(1)} ${((y + 31 * s + ty) / 2).toFixed(1)} ${tx} ${ty}"/>`).join('')}</g>
      ${list.map(([x, y, f, dk, s = 1], i) => balloon(x, y, f, dk, s, k0 + i)).join('')}
      <path d="M${tx - 5} ${ty - 3}l5 3 5-3-1 6h-8z" fill="${C.pinkD}"/>
    </g>`;

  // baju bayi (titik gantung di 0,0 = tali jemuran)
  const PEG = `<rect x="-2.6" y="-6" width="5.2" height="12" rx="1.6" fill="${C.peg}" stroke="#a87a4a" stroke-width=".8"/>`;
  const CLOTH = {
    body: (f, d) => `<path d="M-12 1C-8 6 8 6 12 1L22 6.5L27 18L17 21L16 36C16 45 8 49 4 51H-4C-8 49 -16 45 -16 36L-17 21L-27 18L-22 6.5Z" fill="${f}" stroke="${d}" stroke-width="1.5" stroke-linejoin="round"/>
      <path d="M-12 1C-8 6 8 6 12 1" fill="none" stroke="${d}" stroke-width="2.4"/>
      <path d="M0 22c-2.6-3-6.4-.6-4.6 2.4L0 28.6l4.6-4.2C6.4 21.4 2.6 19 0 22z" fill="#fff" opacity=".85"/>
      <circle cx="-3" cy="47" r="1.4" fill="${d}"/><circle cx="3" cy="47" r="1.4" fill="${d}"/>${PEG.replace('x="-2.6"', 'x="-14.6"')}${PEG.replace('x="-2.6"', 'x="9.4"')}`,
    sock: (f, d) => `<path d="M-7 1H7V27C7 31 10 33 15 35C20 37 20 46 12 46H-1C-8 46 -9 40 -7 34Z" fill="${f}" stroke="${d}" stroke-width="1.5" stroke-linejoin="round"/>
      <path d="M-7 8H7" stroke="${d}" stroke-width="2.4"/><path d="M-7 13H7" stroke="#fff" stroke-width="2" opacity=".7"/>
      <path d="M9 36c3 1 6 3 6.5 6" fill="none" stroke="#fff" stroke-width="2" opacity=".6"/>${PEG}`,
    hat: (f, d) => `<path d="M-17 30C-17 14 -9 6 0 6C9 6 17 14 17 30Z" fill="${f}" stroke="${d}" stroke-width="1.5"/>
      <rect x="-19" y="26" width="38" height="10" rx="5" fill="${C.cream}" stroke="${d}" stroke-width="1.5"/>
      <path d="M-11 26V31M-5 26V31M1 26V31M7 26V31M13 26V31" stroke="${d}" stroke-width="1" opacity=".5"/>
      <circle cx="0" cy="3" r="6" fill="${C.cream}" stroke="${d}" stroke-width="1.5"/>
      <path d="M-8 18c3-5 13-5 16 0" fill="none" stroke="#fff" stroke-width="2" opacity=".55"/>${PEG.replace('y="-6"', 'y="-3"')}`,
    bib: (f, d) => `<path d="M-8 1C-8 7 8 7 8 1L14 3C23 11 23 31 0 37C-23 31 -23 11 -14 3Z" fill="${f}" stroke="${d}" stroke-width="1.5" stroke-linejoin="round"/>
      <path d="M-8 1C-8 7 8 7 8 1" fill="none" stroke="${d}" stroke-width="2.6"/>
      <path d="M-15 8C-21 16 -19 28 0 33C19 28 21 16 15 8" fill="none" stroke="#fff" stroke-width="1.6" stroke-dasharray="2.5 3" opacity=".9"/>
      <path d="M0 19c-2.4-2.8-6-.6-4.4 2.2L0 25.2l4.4-4C6 18.4 2.4 16.2 0 19z" fill="${d}"/>${PEG.replace('x="-2.6"', 'x="-12.6"')}${PEG.replace('x="-2.6"', 'x="7.4"')}`,
  };
  const HANG = [[0.12, 'sock', C.pink, C.pinkD, .9], [0.26, 'body', C.blue, C.blueD, .82], [0.415, 'hat', C.butter, C.butterD, .9], [0.585, 'body', C.mint, C.mintD, .82], [0.74, 'bib', C.pink, C.pinkD, .88], [0.885, 'sock', C.blue, C.blueD, .9]];

  // tali jemuran + baju + dua ikat balon. Kotak 0 0 400 250.
  const ART = (cls = '') => {
    const P0 = [40, 150], CP = [200, 196], P2 = [360, 150];
    const pt = (t) => [0, 1].map((j) => (1 - t) ** 2 * P0[j] + 2 * (1 - t) * t * CP[j] + t * t * P2[j]);
    const ang = (t) => { const dx = 2 * (1 - t) * (CP[0] - P0[0]) + 2 * t * (P2[0] - CP[0]); const dy = 2 * (1 - t) * (CP[1] - P0[1]) + 2 * t * (P2[1] - CP[1]); return (Math.atan2(dy, dx) * 180) / Math.PI; };
    const clothes = HANG.map(([t, kind, f, dk, s], i) => { const [x, y] = pt(t); return `<g transform="translate(${x.toFixed(1)} ${(y - 1).toFixed(1)}) rotate(${(ang(t) * 0.6).toFixed(1)}) scale(${s})"><g class="ob-cloth" style="--k:${i}">${CLOTH[kind](f, dk)}</g></g>`; }).join('');
    return `<svg class="ob-art ${cls}" viewBox="0 0 400 250" aria-hidden="true">
      ${bunch([[30, 66, C.pink, C.pinkD], [66, 38, C.butter, C.butterD, .95], [98, 74, C.mint, C.mintD, .9]], P0[0], P0[1], 0)}
      ${bunch([[370, 66, C.blue, C.blueD], [334, 38, C.pink, C.pinkD, .95], [302, 74, C.butter, C.butterD, .9]], P2[0], P2[1], 3)}
      <path class="ob-line" d="M${P0}Q${CP} ${P2}" pathLength="1" fill="none" stroke="${C.ink}" stroke-width="1.8" stroke-linecap="round" opacity=".75"/>
      ${clothes}
    </svg>`;
  };

  const CLOUD = (cls, style = '') => `<svg class="ob-cloud ${cls}" style="${style}" viewBox="0 0 120 60" aria-hidden="true"><path d="M22 52C8 52 3 40 12 33C9 21 23 13 33 19C37 6 58 2 66 15C74 7 92 9 94 23C108 21 118 34 109 44C112 51 105 53 100 53Z" fill="#fff"/><path d="M22 52C8 52 3 40 12 33" fill="none" stroke="#dbe9f6" stroke-width="2"/></svg>`;
  const PRAM = `<svg class="ob-pram" viewBox="0 0 110 86" aria-hidden="true">
    <path d="M14 38H88C88 55 74 64 57 64H45C28 64 14 55 14 38Z" fill="${C.blue}" stroke="${C.blueD}" stroke-width="2"/>
    <path d="M14 38C14 20 28 7 47 7V38Z" fill="${C.pink}" stroke="${C.pinkD}" stroke-width="2"/>
    <path d="M22 30C24 22 30 16 38 13M30 36C31 28 36 22 42 20" fill="none" stroke="#fff" stroke-width="2" opacity=".6"/>
    <path d="M88 38L96 22H104" fill="none" stroke="${C.ink}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M24 46H80" stroke="#fff" stroke-width="2" stroke-dasharray="3 4" opacity=".8"/>
    <path d="M34 64L30 72M68 64L72 72" stroke="${C.ink}" stroke-width="2.4"/>
    <circle cx="30" cy="76" r="8" fill="${C.cream}" stroke="${C.ink}" stroke-width="2.6"/><circle cx="72" cy="76" r="8" fill="${C.cream}" stroke="${C.ink}" stroke-width="2.6"/>
    <circle cx="30" cy="76" r="2" fill="${C.ink}"/><circle cx="72" cy="76" r="2" fill="${C.ink}"/>
  </svg>`;
  const DUCK = `<svg class="ob-duck" viewBox="0 0 64 52" aria-hidden="true">
    <path d="M58 30L63 22L60 34Z" fill="${C.butterD}"/>
    <ellipse cx="34" cy="35" rx="24" ry="13" fill="${C.butter}" stroke="${C.butterD}" stroke-width="2"/>
    <circle cx="22" cy="18" r="11" fill="${C.butter}" stroke="${C.butterD}" stroke-width="2"/>
    <path d="M12 17L2 20L12 24Z" fill="#f59a5b" stroke="#e07f3d" stroke-width="1.2" stroke-linejoin="round"/>
    <circle cx="19" cy="15" r="1.9" fill="${C.ink}"/><circle cx="25" cy="20" r="2.4" fill="${C.pink}" opacity=".8"/>
    <path d="M30 33C37 27 46 29 49 36C42 39 35 39 30 33Z" fill="${C.butterD}" opacity=".75"/>
  </svg>`;
  const BOTTLE = `<svg class="ob-bottle" viewBox="0 0 40 84" aria-hidden="true">
    <path d="M15 13C15 4 17 1 20 1S25 4 25 13Z" fill="${C.pink}" stroke="${C.pinkD}" stroke-width="1.6"/>
    <rect x="10" y="12" width="20" height="9" rx="2.5" fill="${C.mint}" stroke="${C.mintD}" stroke-width="1.6"/>
    <rect x="8" y="21" width="24" height="60" rx="9" fill="#fff" stroke="${C.blueD}" stroke-width="1.8"/>
    <rect x="10.5" y="44" width="19" height="34.5" rx="7" fill="${C.cream}"/>
    <path d="M8 32H14M8 42H14M8 52H14M8 62H14" stroke="${C.blueD}" stroke-width="1.6"/>
    <path d="M24 26V40" stroke="${C.blue}" stroke-width="2.4" stroke-linecap="round"/>
  </svg>`;
  // siluet calon ibu (menyamping, tangan di perut), tanpa wajah
  const MOM = `<svg class="ob-mom" viewBox="0 0 200 200" aria-hidden="true">
    <circle cx="100" cy="100" r="96" fill="${C.cream}" stroke="${C.pink}" stroke-width="4"/>
    <circle cx="100" cy="100" r="86" fill="none" stroke="${C.pink}" stroke-width="1.5" stroke-dasharray="3 6"/>
    <g fill="${C.pinkD}">
      <circle cx="86" cy="46" r="8"/>
      <path d="M100 32C111 32 116 41 115 51C115 56 118 58 117 61C116 63 113 62 113 64C113 68 109 70 104 69L103 77C110 80 113 86 112 95C111 103 108 108 109 112C126 118 138 132 136 148C134 162 122 170 108 170L111 186H74L79 164C70 146 70 122 74 106C77 94 76 84 82 77L86 72C83 62 86 46 92 38C94 34 97 32 100 32Z"/>
    </g>
    <path d="M100 86C104 100 112 116 122 128C126 133 124 140 116 140" fill="none" stroke="${C.cream}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M122 142c-3-3.6-8-1-6 2.8l6 5.2 6-5.2c2-3.8-3-6.4-6-2.8z" fill="#fff"/>
    ${[[34, 60, C.butter], [166, 70, C.mint], [44, 150, C.blue], [160, 150, C.butter]].map(([x, y, f]) => `<circle cx="${x}" cy="${y}" r="5" fill="${f}"/>`).join('')}
  </svg>`;
  const FOOT = svg('<ellipse cx="12" cy="15" rx="5" ry="6.5"/><circle cx="7.6" cy="6.6" r="1.6"/><circle cx="10.6" cy="5" r="1.7"/><circle cx="13.8" cy="5" r="1.6"/><circle cx="16.4" cy="6.6" r="1.4"/><circle cx="18" cy="9" r="1.2"/>');

  const CONFETTI = (() => {
    const r = rng(11), cols = [C.pinkD, C.butterD, C.mintD, C.blueD, C.pink, C.butter];
    let s = '';
    for (let i = 0; i < 40; i++) {
      const a = r() * Math.PI * 2, dist = 90 + r() * 170;
      s += `<i style="--dx:${(Math.cos(a) * dist).toFixed(0)}px;--dy:${(Math.sin(a) * dist * 0.8 - 60).toFixed(0)}px;--r:${Math.round(r() * 540 - 270)}deg;--d:${(r() * 0.25).toFixed(2)}s;background:${cols[i % cols.length]};${i % 3 === 0 ? 'border-radius:50%;width:9px;height:9px' : ''}"></i>`;
    }
    return s;
  })();

  const WORD = (cls) => `<p class="ob-word ${cls}" aria-label="Oh Baby!">${[...'Oh Baby!'].map((ch, i) => ch === ' ' ? '<span class="ob-word__sp"> </span>' : `<span style="--i:${i}">${ch}</span>`).join('')}</p>`;

  const progIcon = (t) => {
    const s = String(t).toLowerCase();
    if (/welcome|sambut|registrasi|kedatangan/.test(s)) return I.star;
    if (/game|permainan|tebak|kuis|lomba/.test(s)) return I.duck;
    if (/reveal|gender|balon/.test(s)) return I.balloon;
    if (/doa|pengajian|tahlil|ibadah|syukur|tausiyah/.test(s)) return I.heart;
    if (/kue|cake|tiup/.test(s)) return I.cake;
    if (/foto|photo|dokumentasi/.test(s)) return I.cam;
    if (/makan|hidang|lunch|santap|snack|minum/.test(s)) return I.spoon;
    if (/kado|hadiah|souvenir/.test(s)) return I.gift;
    return I.star;
  };

  window.UndanganTheme = {
    render(d, h) {
      const c = d.child, g = d.groom, b = d.bride, e0 = d.events[0] || {};
      const names = [g.nick, b.nick].filter(Boolean).join(' & ') || 'Ayah & Bunda';
      const baby = c.nick || 'Si Kecil';
      const title = (e) => (!e.title || e.title === 'Akad Nikah' ? 'Baby Shower' : e.title === 'Resepsi' ? 'Ramah Tamah' : e.title);
      const t = (s) => h.time(s).replace(':', '.');
      const photo = d.noPhoto ? '' : d.couplephoto || d.cover;
      const dt0 = h.parseDate(e0.start);
      const head = (shot, tag, text) => `<header class="ob-head"><span class="ob-kick"${shot ? ` data-shot="${shot}"` : ''}>${tag}</span><h2>${text}</h2><i class="ob-head__dots" aria-hidden="true"><b></b><b></b><b></b><b></b></i></header>`;
      const digits = String(d.contact || '').replace(/\D/g, '');
      const wa = digits.length >= 9 ? 'https://wa.me/' + (digits.startsWith('0') ? '62' + digits.slice(1) : digits) : '';
      const facts = [c.age ? ['Usia kandungan', c.age] : null, c.info ? ['Perkiraan lahir', c.info] : null, c.year ? ['Kabar bahagia', c.year] : null].filter(Boolean);
      const TAGC = ['pink', 'mint', 'blue', 'butter'];

      const parent = (p, role, cls) => p.name ? `
        <article class="ob-parent ob-parent--${cls}" data-reveal>
          <span class="ob-parent__bal" aria-hidden="true"><b>${h.esc(h.initials(p.nick || p.name))}</b></span>
          <small>${role}</small>
          <h3>${h.esc(p.name)}</h3>
          ${p.parents ? `<p>${h.esc(p.parents)}</p>` : ''}
          ${p.ig ? `<a class="ob-ig" href="https://instagram.com/${h.esc(p.ig)}" target="_blank" rel="noopener">@${h.esc(p.ig)}</a>` : ''}
        </article>` : '';

      const event = (e, i) => {
        const dt = h.parseDate(e.start);
        const full = h.date(e.start);
        const month = full.replace(/^\S+,?\s*\d+\s*/, '');
        return `
        <article class="ob-tag ob-tag--${TAGC[i % 4]}" data-reveal>
          <i class="ob-tag__hole" aria-hidden="true"></i><i class="ob-tag__string" aria-hidden="true"></i>
          <p class="ob-tag__no">Acara ${i + 1}</p>
          <h3 class="ob-tag__title">${h.esc(title(e))}</h3>
          <div class="ob-tag__date"><b>${dt ? dt.getDate() : ''}</b><div><span>${h.esc(full.split(',')[0])}</span><em>${h.esc(month)}</em></div></div>
          <p class="ob-tag__line">${I.clock}<span>Pukul ${h.esc(t(e.start))}${e.end ? '–' + h.esc(t(e.end)) : ' – selesai'} ${h.esc(e.tz || 'WIB')}</span></p>
          ${e.place || e.address ? `<div class="ob-tag__place">${I.pin}<div>${e.place ? `<b>${h.esc(e.place)}</b>` : ''}${e.address ? `<span>${h.esc(e.address)}</span>` : ''}</div></div>` : ''}
          <div class="ob-tag__btns">
            <a class="ob-btn ob-btn--sm" href="${h.esc(h.mapsUrl(e))}" target="_blank" rel="noopener">${I.pin}<span>Lihat Lokasi</span></a>
            <a class="ob-btn ob-btn--sm ob-btn--line" href="${h.esc(h.calendarUrl({ ...e, title: title(e) }, d))}" target="_blank" rel="noopener">${I.cal}<span>Simpan Tanggal</span></a>
          </div>
        </article>`;
      };
      const cell = (k, label, i) => `<div class="ob-cd__bal ob-cd__bal--${TAGC[i]}" style="--k:${i}"><div class="ob-cd__in"><span data-cd="${k}">00</span><small>${label}</small></div><svg class="ob-cd__str" viewBox="0 0 20 50" aria-hidden="true"><path d="M10 0C4 12 16 22 10 34S6 46 10 50" fill="none" stroke="${C.ink}" stroke-width="1.4" opacity=".5"/></svg></div>`;
      const gift = (label, main, sub, copy, i) => `
        <article class="ob-wish-tag ob-wish-tag--${TAGC[(i + 1) % 4]}" data-reveal>
          <i class="ob-wish-tag__bow" aria-hidden="true">${I.gift}</i>
          <div><small>${label}</small>${main}${sub ? `<span>${sub}</span>` : ''}</div>
          <button type="button" class="ob-btn ob-btn--sm ob-btn--copy" data-copy="${h.esc(copy)}" data-copied="Tersalin!">Salin</button>
        </article>`;

      return `
<!-- Sampul: langit pastel, balon memegang tali jemuran baju bayi, "Oh Baby!" -->
<section class="ob-cover" id="cover" data-shot="cover">
  <div class="ob-sky" aria-hidden="true">
    ${CLOUD('ob-cloud--a')}${CLOUD('ob-cloud--b')}${CLOUD('ob-cloud--c')}
    <i class="ob-dot" style="left:12%;top:62%;--c:${C.butter}"></i><i class="ob-dot" style="left:86%;top:58%;--c:${C.mint}"></i><i class="ob-dot" style="left:8%;top:88%;--c:${C.blue}"></i><i class="ob-dot" style="left:90%;top:84%;--c:${C.pink}"></i>
  </div>
  <p class="ob-c-kick"><span>${h.esc(title(e0))}</span>${c.age ? `<i></i><span>${h.esc(c.age)}</span>` : ''}</p>
  <div class="ob-c-art">${ART()}</div>
  ${WORD('ob-c-word')}
  <div class="ob-c-names">
    <h1>${h.esc(names)}</h1>
    <p>sedang menanti kehadiran <b>${h.esc(baby)}</b></p>
  </div>
  <div class="ob-c-guest">
    <i class="ob-tag__hole" aria-hidden="true"></i>
    <small>Untuk</small>
    <b>${h.esc(h.guest || 'Bapak/Ibu/Saudara/i')}</b>
    <span>dengan penuh sayang</span>
  </div>
  ${dt0 ? `<p class="ob-c-date">${I.cal}<span>${h.esc(h.date(e0.start))}</span></p>` : ''}
  <div class="ob-c-actions"><button type="button" class="ob-btn ob-btn--big" data-open>${I.balloon}<span>Buka Undangan</span></button></div>

  <!-- animasi buka: balon naik membawa tali jemuran → baju bayi muncul → "Oh Baby!" + konfeti -->
  <div class="ob-op" aria-hidden="true">
    ${CLOUD('ob-cloud--a')}${CLOUD('ob-cloud--c')}
    <div class="ob-op__lift">${ART('ob-art--op')}</div>
    ${WORD('ob-op__word')}
    <div class="ob-op__conf">${CONFETTI}</div>
    <p class="ob-op__names">${h.esc(names)}</p>
    <p class="ob-op__sub">menanti ${h.esc(baby)}</p>
  </div>
</section>

<main id="main">
  <!-- 1. Salam + calon bayi + calon Ayah & Bunda -->
  <section class="ob-sec ob-sec--cream ob-hello" data-shot="couple">
    ${CLOUD('ob-deco ob-deco--cl')}${CLOUD('ob-deco ob-deco--cr')}
    <p class="ob-hi" data-reveal>Halo, Bapak/Ibu/Saudara/i!</p>
    <p class="ob-lead" data-reveal>Dengan penuh rasa syukur, kami ingin berbagi kabar bahagia: buah hati kami sedang tumbuh sehat di dalam kandungan${c.age ? ` dan kini memasuki usia <b>${h.esc(c.age)}</b>` : ''}. Kami mengundang Anda untuk ikut merayakannya bersama kami.</p>
    <article class="ob-baby" data-reveal>
      <div class="ob-baby__pic">
        ${photo ? `<figure class="ob-polaroid"><span class="ob-polaroid__peg" aria-hidden="true"></span>${h.img(photo, 'Foto ' + names)}<figcaption>${h.esc(names)}</figcaption></figure>` : MOM}
      </div>
      <p class="ob-baby__kick">Sedang dinanti dengan penuh cinta</p>
      <h2 class="ob-baby__name">${h.esc(baby)}</h2>
      ${facts.length ? `<ul class="ob-facts">${facts.map(([k, v], i) => `<li class="ob-facts--${TAGC[i + 1]}"><small>${k}</small><b>${h.esc(v)}</b></li>`).join('')}</ul>` : ''}
    </article>
  </section>

  ${g.name || b.name ? `
  <section class="ob-sec ob-sec--blue ob-parents-sec">
    ${head('', 'Dengan penuh syukur', 'Calon Ayah &amp; Bunda')}
    <div class="ob-parents">
      ${parent(g, 'Calon Ayah', 'blue')}
      ${g.name && b.name ? `<span class="ob-parents__amp" aria-hidden="true">${I.heart}</span>` : ''}
      ${parent(b, 'Calon Bunda', 'pink')}
    </div>
    ${c.meaning ? `<figure class="ob-hope" data-reveal><span class="ob-hope__tape" aria-hidden="true"></span><small>Harapan kami untukmu, ${h.esc(baby)}</small><p>${h.esc(c.meaning)}</p><figcaption>— ${h.esc(names)}</figcaption></figure>` : ''}
    <p class="ob-pray" data-reveal>Mohon doa restu agar ibu dan calon buah hati diberi kesehatan dan kelancaran hingga persalinan.</p>
  </section>` : ''}

  ${d.quote ? `
  <section class="ob-sec ob-sec--butter ob-quote-sec">
    ${DUCK}
    <figure class="ob-quote" data-reveal><blockquote>${h.esc(d.quote)}</blockquote>${d.quoteSource ? `<figcaption>${h.esc(d.quoteSource)}</figcaption>` : ''}</figure>
  </section>` : ''}

  <!-- 2. Acara: label kado pastel + dress code + hitung mundur di balon -->
  <section class="ob-sec ob-sec--mint ob-events">
    ${head('events', 'Catat tanggalnya, ya!', 'Waktu &amp; Tempat')}
    <div class="ob-events__list">${d.events.map(event).join('')}</div>
    ${d.dress ? `<div class="ob-dress" data-reveal>
      <span class="ob-dress__ico">${I.shirt}</span>
      <div><small>Dress code</small><b>${h.esc(d.dress)}</b><span class="ob-dress__sw" aria-hidden="true"><i style="--c:${C.butter}"></i><i style="--c:${C.mint}"></i><i style="--c:${C.pink}"></i><i style="--c:${C.blue}"></i></span></div>
    </div>` : ''}
    ${d.contact ? `<div class="ob-contact" data-reveal>
      <p>${I.chat}<span><small>Narahubung</small>${h.esc(d.contact)}</span></p>
      ${wa ? `<a class="ob-btn ob-btn--sm ob-btn--wa" href="${h.esc(wa)}" target="_blank" rel="noopener">${I.chat}<span>Chat Narahubung</span></a>` : ''}
    </div>` : ''}
    ${e0.start ? `<div class="ob-cd" data-countdown="${h.esc(e0.start)}" data-shot="countdown" data-reveal>
      <p class="ob-cd__cap">Menghitung hari bersama ${h.esc(baby)}</p>
      <div class="ob-cd__row">${cell('d', 'Hari', 0)}${cell('h', 'Jam', 1)}${cell('m', 'Menit', 2)}${cell('s', 'Detik', 3)}</div>
    </div>` : ''}
  </section>

  ${d.program.length ? `
  <section class="ob-sec ob-sec--cream ob-prog-sec">
    ${BOTTLE}
    ${head('', 'Seru-seruan bersama', 'Rangkaian Acara')}
    <ol class="ob-prog">${d.program.map((p, i) => `
      <li class="ob-prog--${TAGC[i % 4]}" data-reveal>
        <span class="ob-prog__ico">${progIcon(p.title)}</span>
        <div>${p.time ? `<small>${h.esc(p.time)}</small>` : `<small>${i + 1}</small>`}<b>${h.esc(p.title)}</b></div>
      </li>`).join('')}
    </ol>
  </section>` : ''}

  ${d.dishes.length ? `
  <section class="ob-sec ob-sec--pink ob-menu-sec">
    ${head('', 'Sambil bercengkerama', 'Camilan &amp; Hidangan')}
    <article class="ob-menu" data-reveal>
      <ul>${d.dishes.map((x, i) => `<li><i style="--c:${[C.pinkD, C.mintD, C.butterD, C.blueD][i % 4]}"></i><b>${h.esc(x)}</b></li>`).join('')}</ul>
    </article>
  </section>` : ''}

  ${d.story.length ? `
  <section class="ob-sec ob-sec--blue ob-story-sec">
    ${head('story', 'Langkah kecil yang kami nanti', 'Cerita Menanti')}
    <ol class="ob-story">${d.story.map((s, i) => `
      <li data-reveal>
        <span class="ob-story__foot ob-story__foot--${TAGC[i % 4]}">${FOOT}</span>
        <div class="ob-story__card">${s.date ? `<small>${h.esc(s.date)}</small>` : ''}<h3>${h.esc(s.title)}</h3>${s.text ? `<p>${h.esc(s.text)}</p>` : ''}</div>
      </li>`).join('')}
    </ol>
  </section>` : ''}

  ${d.gallery.length && !d.noPhoto ? `
  <section class="ob-sec ob-sec--cream">
    ${head('gallery', 'Momen manis', 'Galeri')}
    <div class="ob-gallery">${d.gallery.map((u, i) => `
      <button class="ob-shot" data-reveal data-zoom="${h.esc(u)}" aria-label="Perbesar foto ${i + 1}"><span class="ob-polaroid__peg" aria-hidden="true"></span>${h.img(u, 'Foto ' + (i + 1))}</button>`).join('')}
    </div>
  </section>` : ''}

  <!-- RSVP -->
  <section class="ob-sec ob-sec--butter ob-rsvp">
    ${head('rsvp', 'Konfirmasi kehadiran', 'Ikut Merayakan?')}
    <form class="ob-form" data-rsvp data-reveal>
      <p class="ob-form__h">${PRAM}<span>Kabari kami, ya! Kehadiranmu bikin ${h.esc(baby)} makin bahagia.</span></p>
      <label>Nama<input name="nama" maxlength="60" required autocomplete="name" placeholder="Nama kamu"></label>
      <fieldset class="ob-choice"><legend>Kehadiran</legend>
        <label><input type="radio" name="hadir" value="Hadir" checked><span>Hadir</span></label>
        <label><input type="radio" name="hadir" value="Tidak Hadir"><span>Berhalangan</span></label>
        <label><input type="radio" name="hadir" value="Masih Ragu"><span>Ragu</span></label>
      </fieldset>
      <label>Jumlah tamu<select name="jumlah">${[1, 2, 3, 4, 5, 6].map((n) => `<option value="${n}">${n} orang</option>`).join('')}</select></label>
      <label>Doa untuk Bunda &amp; ${h.esc(baby)}<textarea name="ucapan" rows="3" maxlength="500" placeholder="Tulis doa & harapan terbaikmu"></textarea></label>
      <button type="submit" class="ob-btn">${I.send}<span>Kirim Konfirmasi</span></button>
      <p class="ob-form__done" data-rsvp-done hidden>Yay, terima kasih! Konfirmasimu sudah kami terima.</p>
    </form>
  </section>

  ${d.gifts.length || d.giftAddress ? `
  <section class="ob-sec ob-sec--pink ob-gifts">
    ${head('gift', 'Wishlist &amp; tanda kasih', 'Kado untuk Si Kecil')}
    <p class="ob-lead" data-reveal>Doa dan kehadiranmu sudah jadi kado terindah. Bila ingin mengirim tanda kasih untuk ${h.esc(baby)}, bisa melalui:</p>
    ${d.gifts.map((x, i) => gift(h.esc(x.bank), `<b class="ob-num">${h.esc(x.number)}</b>`, x.name ? 'a.n. ' + h.esc(x.name) : '', x.number, i)).join('')}
    ${d.giftAddress ? gift('Kirim kado ke', '', h.esc(d.giftAddress), d.giftAddress, d.gifts.length) : ''}
  </section>` : ''}

  <!-- Ucapan -->
  <section class="ob-sec ob-sec--mint ob-wishes-sec">
    ${head('wishes', 'Pesan untuk Bunda &amp; Baby', 'Doa &amp; Ucapan')}
    <div class="ob-wishes" data-wishes data-reveal></div>
  </section>

  <footer class="ob-footer">
    ${CLOUD('ob-deco ob-deco--fl')}${CLOUD('ob-deco ob-deco--fr')}
    <div class="ob-footer__art">${ART('ob-art--foot')}</div>
    <p class="ob-footer__big">Sampai jumpa, ya!</p>
    <p class="ob-closing" data-reveal>Terima kasih atas doa dan kasih sayang untuk Bunda dan ${h.esc(baby)}. Semoga persalinan nanti lancar dan si kecil lahir sehat, membawa banyak kebahagiaan.</p>
    <small class="ob-footer__cap">Dengan sayang, kami yang menanti</small>
    <p class="ob-footer__names">${h.esc(names)}</p>
    ${d.photoCredit ? `<small class="ob-footer__fine">Foto: ${h.esc(d.photoCredit)}</small>` : ''}
    ${h.brand ? `<small class="ob-footer__fine">Undangan digital oleh ${h.esc(h.brand)}</small>` : ''}
  </footer>
</main>

<div class="ob-lightbox" hidden><button class="ob-lightbox__close" aria-label="Tutup">×</button><img alt=""></div>
<button class="ob-music" data-music aria-label="Putar/hentikan musik">${I.note}</button>`;
    },

    renderWish(w, h) {
      return `<article class="ob-wish"><span class="ob-wish__ico">${I.balloon}</span><div><header><b>${h.esc(w.nama)}</b>${w.kehadiran ? `<span>${h.esc(w.kehadiran)}</span>` : ''}</header><p>${h.esc(w.ucapan)}</p></div></article>`;
    },

    mount(root) {
      const lb = root.querySelector('.ob-lightbox'), img = lb.querySelector('img');
      const close = () => { lb.hidden = true; img.src = ''; };
      root.querySelectorAll('[data-zoom]').forEach((b) => b.addEventListener('click', () => { if (!b.dataset.zoom) return; img.src = b.dataset.zoom; lb.hidden = false; }));
      lb.addEventListener('click', close);
      document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
    },

    onOpen(root) {
      // isi sampul memudar → balon naik dari bawah membawa tali jemuran → tali terbentang → baju bayi muncul satu per satu
      // → "Oh Baby!" memantul masuk + konfeti → nama calon Ayah & Bunda → undangan terbuka
      const cover = root.querySelector('#cover');
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) { cover.classList.add('is-gone'); return Promise.resolve(); }
      cover.classList.add('is-opening');
      return new Promise((ok) => {
        setTimeout(() => cover.classList.add('is-leaving'), 5000);
        setTimeout(() => cover.classList.add('is-reveal'), 5300);
        setTimeout(() => { if (!document.body.classList.contains('u-slide')) cover.classList.add('is-gone'); ok(); }, 5700);
      });
    },
  };
})();
