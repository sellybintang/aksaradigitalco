/* Tema 64 — Wisuda Cilik (Wisuda TK / SD · Pelepasan Siswa)
 * Gaya gambar krayon anak yang hangat: kertas gambar krem bertekstur, goresan krayon & pensil warna, pelangi,
 * awan, anak kecil bertoga mini memegang ijazah gulung (gambar orisinal, bukan tokoh mana pun), stiker bintang
 * emas "Bintang Prestasi", balok huruf ABC, tas sekolah & pensil. Semua ilustrasi digambar orisinal sebagai SVG/CSS
 * di file ini (tanpa logo / lambang sekolah mana pun).
 * Sampul: kertas gambar dengan pelangi krayon, anak bertoga (atau foto dalam bingkai krayon bertoga), bintang
 * prestasi, nama panggilan besar, label nama tamu bergaya kertas bergaris berselotip.
 * "Buka Undangan": isi sampul memudar → lima batang krayon menggambar pelangi melengkung melintasi layar
 * (goresan tergambar mengikuti ujung krayon) → si kecil muncul memantul di bawah pelangi → topi toga mini jatuh
 * dari atas tepat ke kepalanya → bintang-bintang emas meletup keluar → tulisan "Selamat Lulus!" → undangan terbuka.
 *
 * Netral untuk semua agama: tanpa bismillah / ayat. Bagian kutipan hanya tampil bila kolom `kutipan` diisi.
 * Sudut pandang orang tua ("Ananda", "buah hati kami").
 *
 * Kolom Sheets (tab Wisuda):
 *   anak_nama (tanpa gelar) · anak_panggilan · anak_gelar (umumnya kosong untuk TK/SD)
 *   anak_jurusan (kelas, mis. "TK B" / "Kelas 6") · anak_kampus (sekolah) · anak_angkatan (tahun lulus)
 *   anak_keterangan (prestasi, opsional) · anak_arti (pesan / harapan, opsional) · anak_foto · foto_sampul (opsional)
 *   pria_nama = Ayah · wanita_nama = Ibu (opsional) · foto_berdua = foto keluarga (opsional)
 *   akad_* = acara 1 (bawaan "Syukuran Wisuda") · resepsi_* = acara 2 (opsional, bawaan "Ramah Tamah")
 *   kutipan · jamuan · cerita · galeri · rekening / alamat_kado = Kado Wisuda (hanya tampil bila diisi)
 */
(function () {
  const svg = (p, vb = '0 0 24 24') => `<svg viewBox="${vb}" aria-hidden="true">${p}</svg>`;
  const I = {
    pin: svg('<path d="M12 21s-6.5-6.2-6.5-11a6.5 6.5 0 0 1 13 0c0 4.8-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.3"/>'),
    cal: svg('<rect x="3.5" y="5" width="17" height="15" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/>'),
    clock: svg('<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>'),
    send: svg('<path d="M4 12l16-8-6 16-3-6z"/><path d="M11 14l9-10"/>'),
    cap: svg('<path d="M12 4.5L22 9l-10 4.5L2 9z"/><path d="M6.5 11.2v4.3c3.3 2.3 7.7 2.3 11 0v-4.3M20 9.6v5.6"/>'),
    abc: svg('<rect x="3.5" y="3.5" width="17" height="17" rx="3"/><path d="M8 16l2.4-8h.2L13 16M8.8 13.5h3.4M15 8v8"/>'),
    school: svg('<path d="M4 10.5L12 5l8 5.5"/><path d="M6 9.5V20h12V9.5M10 20v-5h4v5"/><path d="M12 5V2.5h3"/>'),
    star: svg('<path d="M12 2.8l2.8 5.8 6.3.9-4.6 4.4 1.1 6.3L12 17.2l-5.6 3 1.1-6.3-4.6-4.4 6.3-.9z"/>'),
    heart: svg('<path d="M12 20s-7-4.4-9.3-9A5.2 5.2 0 0 1 12 6.2 5.2 5.2 0 0 1 21.3 11C19 15.6 12 20 12 20z"/>'),
    note: svg('<path fill="currentColor" stroke="none" d="M12 3v10.55A4 4 0 1 0 14 17V7h4V3z"/>'),
  };
  const C = { ink: '#4a3428', sky: '#8ccbf0', skyD: '#3f8fd2', yel: '#ffd966', yelD: '#f2b632', grass: '#7cc56f', grassD: '#4b9a45', red: '#ef5b4c', redD: '#cf3f31', orange: '#f7a541', lilac: '#b79ce6', skin: '#ffdcbf', cheek: '#ff9a8a', hair: '#5a3a28', paper: '#fff8e8', gold: '#ffc93c' };
  const K = C.ink;
  const RB = [C.red, C.orange, C.yel, C.grass, C.sky];
  const rnd = (i, k) => { const x = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453; return x - Math.floor(x); };
  const f1 = (n) => Number(n).toFixed(1);
  const inner = (s) => s.replace(/^<svg[^>]*>|<\/svg>\s*$/g, '');

  // filter krayon (tekstur berbintik + tepi bergetar) & garis tangan bergetar — dipakai semua SVG di halaman
  const DEFS = `<svg class="wc-defs" width="0" height="0" aria-hidden="true" focusable="false"><defs>
    <filter id="wc-crayon" x="-8%" y="-8%" width="116%" height="116%">
      <feTurbulence type="fractalNoise" baseFrequency="1.4" numOctaves="2" seed="4" result="n"/>
      <feColorMatrix in="n" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -2.4 2.05" result="a"/>
      <feComposite in="SourceGraphic" in2="a" operator="in" result="g"/>
      <feDisplacementMap in="g" in2="n" scale="2.6" xChannelSelector="R" yChannelSelector="G"/>
    </filter>
    <filter id="wc-rough" x="-5%" y="-5%" width="110%" height="110%">
      <feTurbulence type="fractalNoise" baseFrequency=".05" numOctaves="2" seed="9" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="2.4" xChannelSelector="R" yChannelSelector="G"/>
    </filter>
  </defs></svg>`;

  // bintang 5 sudut berpusat di 0,0
  const starPath = (r = 10, k = .48) => 'M' + Array.from({ length: 10 }, (_, i) => { const a = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? r * k : r; return `${f1(q * Math.cos(a))} ${f1(q * Math.sin(a))}`; }).join('L') + 'Z';
  const STAR = starPath(10);
  const STARG = (x, y, s = 1, fill = C.gold, cls = '', rot = 0) => `<g class="${cls}"><g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})"><path d="${STAR}" fill="${fill}" stroke="${K}" stroke-width="${f1(2.2 / s)}" stroke-linejoin="round"/><path d="M-3.5 -2.5l1.6-3" stroke="#fff" stroke-width="${f1(1.8 / s)}" stroke-linecap="round" opacity=".8"/></g></g>`;
  const STARSVG = (fill = C.gold, cls = 'wc-starsvg') => `<svg class="${cls}" viewBox="-12 -12 24 24" aria-hidden="true">${STARG(0, 0, 1, fill)}</svg>`;

  // topi toga mini di kepala si kecil (koordinat gambar anak 160×200)
  const CAPG = (cls = '') => `<g class="${cls}" filter="url(#wc-rough)">
      <path d="M57 41v11c0 6 46 6 46 0V41" fill="#2f3f6e" stroke="${K}" stroke-width="2.6" stroke-linejoin="round"/>
      <path d="M80 25L121 39 80 53 39 39z" fill="#34477c" stroke="${K}" stroke-width="2.6" stroke-linejoin="round"/>
      <path d="M80 29.5L108 39" stroke="#fff" stroke-width="2.4" stroke-linecap="round" opacity=".3"/>
      <path d="M80 39c13 2 25 4 33 6v15" fill="none" stroke="${C.yel}" stroke-width="3" stroke-linecap="round"/>
      <path d="M109 58h8l1.5 12c-2.5 1.6-8.5 1.6-11 0z" fill="${C.yel}" stroke="${K}" stroke-width="2" stroke-linejoin="round"/>
      <ellipse cx="80" cy="39" rx="4.5" ry="2.8" fill="${C.yel}" stroke="${K}" stroke-width="1.8"/>
    </g>`;

  // si kecil bertoga: rambut bob, pipi merona, toga biru langit dengan selempang kuning, memegang ijazah gulung
  const KID = (cls = '') => `<g class="${cls}" filter="url(#wc-rough)" stroke="${K}" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round">
      <ellipse cx="66" cy="191" rx="11" ry="6" fill="${C.red}"/><ellipse cx="94" cy="191" rx="11" ry="6" fill="${C.red}"/>
      <path d="M52 106c12-6 44-6 56 0l14 76c-22 9-62 9-84 0z" fill="${C.sky}"/>
      <path d="M58 120l-8 58M102 120l8 58" fill="none" stroke="#fff" stroke-width="2" opacity=".45"/>
      <path d="M70 104l-4 74" fill="none" stroke="${C.yel}" stroke-width="7"/><path d="M90 104l4 74" fill="none" stroke="${C.yel}" stroke-width="7"/>
      <path d="M70 104l-4 74M90 104l4 74" fill="none" stroke="${K}" stroke-width="1" opacity=".3"/>
      <path d="M71 101l9 14 9-14" fill="#fff"/>
      <rect x="56" y="135" width="48" height="13" rx="6.5" fill="#fffaf0"/>
      <ellipse cx="104" cy="141.5" rx="3.5" ry="6.5" fill="#f3e6c8"/>
      <rect x="76" y="134" width="8" height="15" fill="${C.red}"/>
      <path d="M78 149l-4 9M82 149l4 9" fill="none" stroke="${C.red}" stroke-width="3"/>
      <circle cx="57" cy="141.5" r="7" fill="${C.skin}"/><circle cx="103" cy="141.5" r="7" fill="${C.skin}"/>
      <rect x="73" y="96" width="14" height="10" rx="4" fill="${C.skin}" stroke="none"/>
      <circle cx="46" cy="76" r="6.5" fill="${C.skin}"/><circle cx="114" cy="76" r="6.5" fill="${C.skin}"/>
      <circle cx="80" cy="72" r="32" fill="${C.skin}"/>
      <path d="M47 78C42 45 60 35 80 35s38 10 33 43c-3-11-7-16-13-19-8 5-26 5-38-1-6 4-12 9-15 20z" fill="${C.hair}"/>
      <ellipse cx="68" cy="77" rx="3.6" ry="4.6" fill="${K}" stroke="none"/><ellipse cx="92" cy="77" rx="3.6" ry="4.6" fill="${K}" stroke="none"/>
      <circle cx="69.3" cy="75.4" r="1.3" fill="#fff" stroke="none"/><circle cx="93.3" cy="75.4" r="1.3" fill="#fff" stroke="none"/>
      <ellipse cx="59" cy="87" rx="6" ry="4" fill="${C.cheek}" stroke="none" opacity=".7"/><ellipse cx="101" cy="87" rx="6" ry="4" fill="${C.cheek}" stroke="none" opacity=".7"/>
      <path d="M71 89c5 6 13 6 18 0" fill="#fff" stroke-width="2.4"/>
    </g>`;

  // foto si kecil dalam bingkai bulat krayon (pengganti gambar anak bila ada foto), pusat 80,108
  const PHOTOG = (url, id, h) => `<g>
      <clipPath id="${id}-clip"><circle cx="80" cy="112" r="58"/></clipPath>
      <circle cx="80" cy="112" r="64" fill="${C.yel}" stroke="${K}" stroke-width="2.6" filter="url(#wc-rough)"/>
      <image href="${h.esc(url)}" x="22" y="54" width="116" height="116" preserveAspectRatio="xMidYMid slice" clip-path="url(#${id}-clip)"/>
      <circle cx="80" cy="112" r="58" fill="none" stroke="${K}" stroke-width="2.6" filter="url(#wc-rough)"/>
      <circle cx="80" cy="112" r="61.5" fill="none" stroke="${C.red}" stroke-width="3" stroke-dasharray="7 6" filter="url(#wc-crayon)"/>
    </g>`;

  // awan krayon
  const CLOUD = (x, y, s = 1, cls = '') => `<g class="${cls}"><g transform="translate(${x} ${y}) scale(${s})" filter="url(#wc-rough)"><path d="M-34 10c-12 0-14-16-2-18 0-12 16-16 22-6 4-12 24-12 26 2 12-2 18 12 8 18 8 4 4 14-6 14h-46c-10 0-12-10-2-10z" fill="#fff" stroke="${K}" stroke-width="2.4" stroke-linejoin="round" transform="translate(0 -6)"/></g></g>`;

  // pelangi: 5 pita krayon setengah lingkaran, digambar kiri → kanan
  const arcD = (cx, cy, r) => `M${f1(cx - r)} ${cy}A${r} ${r} 0 0 1 ${f1(cx + r)} ${cy}`;
  const RAINBOW = (cx, cy, r0, w, cls = 'wc-rb') => `<g filter="url(#wc-crayon)" fill="none" stroke-linecap="round">${RB.map((c, i) => `<path class="${cls} ${cls}--${i}" d="${arcD(cx, cy, r0 - i * w)}" stroke="${c}" stroke-width="${w + 1}" pathLength="100"/>`).join('')}</g>`;

  // batang krayon tampak samping, ujung runcing di titik 0,0 menghadap +x (untuk animateMotion rotate="auto")
  const CRAYON = (c) => `<g filter="url(#wc-rough)"><path d="M0 0l-14-7h-58c-4 0-5 3-5 7s1 7 5 7h58z" fill="${c}" stroke="${K}" stroke-width="2.2" stroke-linejoin="round"/><rect x="-62" y="-7" width="36" height="14" fill="#fff" opacity=".55"/><path d="M-58 -7v14M-30 -7v14" stroke="${K}" stroke-width="1.6" opacity=".55"/><path d="M-14 -7c2 4 2 10 0 14" fill="none" stroke="${K}" stroke-width="1.6" opacity=".6"/></g>`;

  // pensil warna horizontal (viewBox 0 0 120 24), ujung di kiri
  const PENCIL = (c, cls) => `<svg class="${cls}" viewBox="0 0 120 24" aria-hidden="true"><g filter="url(#wc-rough)" stroke="${K}" stroke-width="2" stroke-linejoin="round">
      <path d="M18 4h82v16H18z" fill="${c}"/><path d="M18 9.3h82M18 14.7h82" stroke-width="1" opacity=".35"/>
      <path d="M100 4h8v16h-8z" fill="#cfcfd6"/><path d="M108 4h7c3 0 4 3 4 8s-1 8-4 8h-7z" fill="#ff9fb2"/>
      <path d="M18 4L2 12l16 8z" fill="#f3d2a2"/><path d="M7.5 9.4L2 12l5.5 2.6z" fill="${c}"/></g></svg>`;

  // tumpukan balok huruf A B C
  const BLOCK = (x, y, s, letter, c) => `<g transform="translate(${x} ${y})">
      <path d="M0 8l8-8h${s}l-8 8z" fill="#fff" opacity=".85" stroke="${K}" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M${s} 8l8-8v${s}l-8 8z" fill="${K}" opacity=".18" stroke="${K}" stroke-width="2.2" stroke-linejoin="round"/>
      <rect x="0" y="8" width="${s}" height="${s}" rx="3" fill="${c}" stroke="${K}" stroke-width="2.4"/>
      <rect x="5" y="13" width="${s - 10}" height="${s - 10}" rx="2" fill="none" stroke="#fff" stroke-width="1.6" opacity=".7"/>
      <text x="${s / 2}" y="${8 + s * .72}" text-anchor="middle" font-family="'Baloo 2', sans-serif" font-weight="800" font-size="${s * .62}" fill="#fff" stroke="${K}" stroke-width="1.4" paint-order="stroke">${letter}</text>
    </g>`;
  const BLOCKS = (cls) => `<svg class="${cls}" viewBox="0 0 104 92" aria-hidden="true"><g filter="url(#wc-rough)">${BLOCK(2, 46, 38, 'A', C.red)}${BLOCK(46, 46, 38, 'B', C.skyD)}${BLOCK(24, 6, 38, 'C', C.grass)}</g></svg>`;

  // tas sekolah
  const BAG = (cls) => `<svg class="${cls}" viewBox="0 0 90 100" aria-hidden="true"><g filter="url(#wc-rough)" stroke="${K}" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round">
      <path d="M30 18c0-14 30-14 30 0" fill="none" stroke-width="5"/><path d="M30 18c0-14 30-14 30 0" fill="none" stroke="${C.redD}" stroke-width="2"/>
      <rect x="10" y="16" width="70" height="80" rx="16" fill="${C.red}"/>
      <path d="M10 44c0-18 6-28 35-28s35 10 35 28c-10 6-60 6-70 0z" fill="${C.redD}"/>
      <rect x="22" y="58" width="46" height="30" rx="8" fill="${C.yel}"/><path d="M22 70h46" stroke-width="1.6" opacity=".5"/>
      <rect x="27" y="40" width="9" height="14" rx="2" fill="${C.yel}"/><rect x="54" y="40" width="9" height="14" rx="2" fill="${C.yel}"/>
      <g transform="translate(45 74) scale(.62)"><path d="${STAR}" fill="${C.gold}" stroke-width="3"/></g></g></svg>`;

  // goresan arsir krayon (latar dekorasi)
  const SCRIBBLE = (c, cls, seed = 1) => `<svg class="${cls}" viewBox="0 0 120 40" aria-hidden="true"><path d="M4 30C14 10 18 34 28 14s14 18 24 0 14 18 24 0 14 18 24 0 10 14 16 6" fill="none" stroke="${c}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" filter="url(#wc-crayon)" transform="rotate(${seed * 3 - 4} 60 20)"/></svg>`;

  // pemandangan sampul: pelangi, awan, rumput, si kecil (atau foto) bertoga, bintang
  const COVER_ART = (photo, h) => `<svg class="wc-art" viewBox="0 0 320 236" aria-hidden="true">
      ${RAINBOW(160, 204, 150, 15, 'wc-arc')}
      ${CLOUD(22, 200, .82)}${CLOUD(298, 200, .82)}
      <path d="M14 226c40-8 80-8 146-6s110 4 146-4" fill="none" stroke="${C.grass}" stroke-width="12" stroke-linecap="round" filter="url(#wc-crayon)"/>
      ${Array.from({ length: 14 }, (_, i) => { const x = 26 + i * 20 + rnd(i, 3) * 6; return `<path d="M${f1(x)} 224l-3-10M${f1(x + 4)} 224l2-12" stroke="${C.grassD}" stroke-width="2.4" stroke-linecap="round" filter="url(#wc-rough)"/>`; }).join('')}
      <g transform="translate(100 82) scale(.75)">${photo ? PHOTOG(photo, 'wcc', h) + `<g transform="translate(0 -6) rotate(-8 80 40)">${CAPG()}</g>` : KID() + CAPG()}</g>
      ${STARG(70, 70, .9, C.gold, 'wc-tw', -10)}${STARG(254, 84, .75, C.gold, 'wc-tw wc-tw--2', 14)}${STARG(86, 132, .55, '#fff', 'wc-tw wc-tw--3')}${STARG(236, 142, .6, C.gold, 'wc-tw wc-tw--4', 8)}
    </svg>`;

  // lapisan animasi buka undangan
  const OPEN = (photo, h) => {
    const cx = 200, cy = 380, r0 = 176, w = 19;
    const crayons = RB.map((c, i) => `<g class="wc-o-crayon" opacity="0">${CRAYON(c)}
        <animateMotion id="wcm${i}" begin="indefinite" dur="1.15s" fill="freeze" rotate="auto" path="${arcD(cx, cy, r0 - i * w)}"/>
        <animate attributeName="opacity" to="1" dur=".01s" begin="wcm${i}.begin" fill="freeze"/>
        <animate attributeName="opacity" to="0" dur=".3s" begin="wcm${i}.end" fill="freeze"/>
      </g>`).join('');
    const pops = Array.from({ length: 10 }, (_, i) => {
      const a = -Math.PI / 2 + (i - 4.5) * .33 + (i % 2 ? .08 : -.08), dist = 92 + rnd(i, 31) * 50;
      return `<g transform="translate(${cx} ${cy + 6})"><g class="wc-o-pop" style="--tx:${Math.round(Math.cos(a) * dist)}px;--ty:${Math.round(Math.sin(a) * dist)}px;--r:${Math.round((rnd(i, 32) - .5) * 160)}deg;--del:${f1(2.42 + rnd(i, 33) * .14)}s">${STARG(0, 0, .9 + rnd(i, 34) * .7, i % 3 === 2 ? '#fff' : C.gold)}</g></g>`;
    }).join('');
    return `<div class="wc-open" aria-hidden="true">
      <svg class="wc-open__svg" viewBox="0 0 400 760" preserveAspectRatio="xMidYMid meet">
        ${RAINBOW(cx, cy, r0, w, 'wc-o-arc')}
        ${CLOUD(cx - r0 + 8, cy + 4, 1.25, 'wc-o-cloud')}${CLOUD(cx + r0 - 8, cy + 4, 1.25, 'wc-o-cloud wc-o-cloud--r')}
        <g transform="translate(${cx - 88} ${cy - 92}) scale(1.1)"><g class="wc-o-kid">${photo ? PHOTOG(photo, 'wco', h) : KID()}</g><g class="wc-o-cap">${photo ? `<g transform="translate(0 -6) rotate(-8 80 40)">${CAPG()}</g>` : CAPG()}</g></g>
        ${pops}
        ${crayons}
      </svg>
      <p class="wc-open__txt"><span>Selamat</span><b>Lulus!</b></p>
    </div>`;
  };

  // judul bagian: label tulisan tangan + judul dengan coretan krayon
  const head = (shot, tag, text, cls = '') => `<header class="wc-head ${cls}"><span class="wc-tag"${shot ? ` data-shot="${shot}"` : ''}>${tag}</span><h2>${text}</h2></header>`;

  window.UndanganTheme = {
    render(d, h) {
      const c = d.child, g = d.groom, b = d.bride, e0 = d.events[0] || {};
      const nick = c.nick || (c.name || '').split(' ')[0] || 'Ananda';
      const degree = String(c.degree || '').trim();
      const fullName = (c.name || nick) + (degree ? ', ' + degree : '');
      const year = String(c.year || h.year(e0.start) || '').trim();
      const title = (e) => (!e.title || e.title === 'Akad Nikah' ? 'Syukuran Wisuda' : e.title === 'Resepsi' ? 'Ramah Tamah' : e.title);
      const t = (s) => h.time(s).replace(':', '.');
      const dt0 = h.parseDate(e0.start);
      const parents = [g.name ? `Bapak ${h.esc(g.name)}` : '', b.name ? `Ibu ${h.esc(b.name)}` : ''].filter(Boolean);
      const coverPhoto = d.noPhoto ? '' : d.cover || c.photo;
      const mainPhoto = d.noPhoto ? '' : c.photo || d.cover;
      const classLine = [c.major, c.school].filter(Boolean).map(h.esc).join(' · ');

      const event = (e, i) => {
        const dt = h.parseDate(e.start);
        const full = h.date(e.start);
        const month = full.replace(/^\S+,?\s*\d+\s*/, '');
        return `
        <article class="wc-event wc-card ${i % 2 ? 'wc-event--alt' : ''}" data-reveal>
          <i class="wc-tape wc-tape--c" aria-hidden="true"></i>
          <div class="wc-event__date"><svg class="wc-event__sun" viewBox="-30 -30 60 60" aria-hidden="true"><g filter="url(#wc-rough)">${Array.from({ length: 12 }, (_, k) => { const a = (k / 12) * Math.PI * 2; return `<path d="M${f1(25 * Math.cos(a))} ${f1(25 * Math.sin(a))}L${f1(29 * Math.cos(a))} ${f1(29 * Math.sin(a))}" stroke="${i % 2 ? C.grass : C.orange}" stroke-width="3" stroke-linecap="round"/>`; }).join('')}<circle r="22" fill="${i % 2 ? '#d9f1c9' : C.yel}" stroke="${K}" stroke-width="2"/></g></svg><span><b>${dt ? dt.getDate() : ''}</b><small>${h.esc(full.split(',')[0])}</small></span></div>
          <p class="wc-event__month">${h.esc(month)}</p>
          <h3 class="wc-event__title">${h.esc(title(e))}</h3>
          <p class="wc-event__time">${I.clock}<span>Pukul ${h.esc(t(e.start))}${e.end ? '–' + h.esc(t(e.end)) : ' – selesai'} ${h.esc(e.tz || 'WIB')}</span></p>
          ${e.place || e.address ? `<div class="wc-event__place">${I.pin}<div>${e.place ? `<b>${h.esc(e.place)}</b>` : ''}${e.address ? `<span>${h.esc(e.address)}</span>` : ''}</div></div>` : ''}
          <div class="wc-event__btns">
            ${e.maps ? `<a class="wc-btn wc-btn--sm" href="${h.esc(h.mapsUrl(e))}" target="_blank" rel="noopener">${I.pin}<span>Lihat Lokasi</span></a>` : ''}
            <a class="wc-btn wc-btn--sm wc-btn--white" href="${h.esc(h.calendarUrl({ ...e, title: title(e) }, d))}" target="_blank" rel="noopener">${I.cal}<span>Simpan Tanggal</span></a>
          </div>
        </article>`;
      };

      const cell = (k, label, ch) => `<div class="wc-cd__cell"><i class="wc-cd__top" aria-hidden="true"></i><em aria-hidden="true">${ch}</em><span data-cd="${k}">00</span><small>${label}</small></div>`;
      const gift = (label, main, sub, copy) => `
        <article class="wc-gift wc-card" data-reveal>
          <div><small>${label}</small>${main}${sub ? `<span>${sub}</span>` : ''}</div>
          <button type="button" class="wc-btn wc-btn--copy" data-copy="${h.esc(copy)}" data-copied="Tersalin!">Salin</button>
        </article>`;
      const frame = (photo, id) => `<div class="wc-frame">${photo ? h.img(photo, 'Foto ' + nick) : `<svg class="wc-frame__art" viewBox="0 0 160 205" aria-hidden="true"><rect x="-20" y="-20" width="200" height="245" fill="#e3f3fd"/>${RAINBOW(80, 150, 92, 10, 'wc-farc')}${CLOUD(-4, 150, .6)}${CLOUD(164, 150, .6)}<g transform="translate(14 10) scale(.82)">${KID()}${CAPG()}</g>${STARG(26, 40, .8)}${STARG(136, 54, .6)}</svg>`}</div>`;

      return `${DEFS}
<!-- Sampul: kertas gambar krayon, pelangi, si kecil bertoga, bintang prestasi -->
<section class="wc-cover" id="cover" data-shot="cover">
  <div class="wc-c-bg" aria-hidden="true">
    ${PENCIL(C.skyD, 'wc-deco wc-deco--p1')}${PENCIL(C.red, 'wc-deco wc-deco--p2')}
    ${SCRIBBLE(C.yel, 'wc-deco wc-deco--s1', 1)}${SCRIBBLE(C.sky, 'wc-deco wc-deco--s2', 2)}${SCRIBBLE(C.grass, 'wc-deco wc-deco--s3', 3)}
    ${BLOCKS('wc-deco wc-deco--abc')}${BAG('wc-deco wc-deco--bag')}
    <span class="wc-deco wc-deco--st1">${STARSVG(C.gold)}</span><span class="wc-deco wc-deco--st2">${STARSVG(C.red)}</span><span class="wc-deco wc-deco--st3">${STARSVG(C.sky)}</span>
  </div>
  <div class="wc-c-top"><span class="wc-chip">${I.cap}<span>Syukuran Wisuda</span></span></div>
  <div class="wc-c-art">
    ${COVER_ART(coverPhoto, h)}
    <span class="wc-badge wc-badge--cover" aria-hidden="true">${STARSVG(C.gold, 'wc-badge__star')}<span><small>Bintang</small><b>Prestasi</b></span></span>
  </div>
  <div class="wc-c-name">
    <p class="wc-c-kicker">Hore, Ananda lulus!</p>
    <h1><span>${h.esc(nick)}</span></h1>
    <p class="wc-c-full">${h.esc(fullName)}</p>
    ${classLine ? `<p class="wc-c-class">${classLine}${year ? ` · ${h.esc(year)}` : ''}</p>` : ''}
  </div>
  <div class="wc-guest">
    <i class="wc-tape wc-tape--c" aria-hidden="true"></i>
    <small>Kepada Yth.</small><b>${h.esc(h.guest || 'Bapak/Ibu/Saudara/i')}</b>
  </div>
  ${dt0 ? `<p class="wc-c-date">${I.cal}<span>${h.esc(h.date(e0.start))}</span></p>` : ''}
  <div class="wc-c-actions">
    <button type="button" class="wc-btn wc-btn--big" data-open>${I.star}<span>Buka Undangan</span></button>
  </div>
  ${OPEN(coverPhoto, h)}
</section>

<main id="main">
  <!-- 1. Sapaan + si kecil -->
  <section class="wc-sec wc-sec--paper wc-kid-sec" data-shot="couple">
    ${head('', 'Pelepasan Siswa', 'Buah Hati Kami Lulus!')}
    <p class="wc-lead" data-reveal>Dengan penuh rasa syukur, kami mengundang Bapak/Ibu/Saudara/i untuk hadir dalam syukuran wisuda buah hati kami:</p>
    <article class="wc-piagam" data-reveal>
      <span class="wc-piagam__corner wc-piagam__corner--tl" aria-hidden="true">${STARSVG(C.gold)}</span><span class="wc-piagam__corner wc-piagam__corner--br" aria-hidden="true">${STARSVG(C.red)}</span>
      ${frame(mainPhoto, 'wcm')}
      <small class="wc-piagam__label">Ananda</small>
      <h3 class="wc-piagam__name">${h.esc(c.name || nick)}${degree ? `<span>, ${h.esc(degree)}</span>` : ''}</h3>
      ${c.nick && c.name && c.nick !== c.name ? `<p class="wc-piagam__nick">biasa dipanggil <b>${h.esc(c.nick)}</b></p>` : ''}
      ${c.major || c.school || year ? `<ul class="wc-piagam__facts">
        ${c.major ? `<li class="wc-fact--a">${I.abc}<span>${h.esc(c.major)}</span></li>` : ''}
        ${c.school ? `<li class="wc-fact--b">${I.school}<span>${h.esc(c.school)}</span></li>` : ''}
        ${year ? `<li class="wc-fact--c">${I.cap}<span>Lulus ${h.esc(year)}</span></li>` : ''}
      </ul>` : ''}
      ${c.info ? `<div class="wc-badge wc-badge--info">${STARSVG(C.gold, 'wc-badge__star')}<span><small>Bintang Prestasi</small><b>${h.esc(c.info)}</b></span></div>` : ''}
      ${parents.length ? `<div class="wc-piagam__parents"><small>Buah hati dari</small><p>${parents.join(' <i>&amp;</i> ')}</p></div>` : ''}
    </article>
    ${c.meaning ? `<figure class="wc-letter" data-reveal><i class="wc-tape wc-tape--c" aria-hidden="true"></i><small>${I.heart}<span>Sepucuk Pesan</span></small><p>${h.esc(c.meaning)}</p></figure>` : ''}
  </section>

  ${d.couplephoto && d.couplephoto !== mainPhoto && !d.noPhoto ? `
  <!-- 2. Foto keluarga (opsional) -->
  <section class="wc-sec wc-sec--sun wc-family">
    ${head('', 'Keluarga Kecil Kami', 'Selalu Bersama')}
    <figure class="wc-photo" data-reveal><i class="wc-tape wc-tape--l" aria-hidden="true"></i><i class="wc-tape wc-tape--r" aria-hidden="true"></i>${h.img(d.couplephoto, 'Foto keluarga')}</figure>
    ${parents.length ? `<p class="wc-family__names" data-reveal>${parents.join(' <i>&amp;</i> ')}</p>` : ''}
  </section>` : ''}

  ${d.quote ? `
  <!-- 3. Kutipan (hanya bila diisi) -->
  <section class="wc-sec wc-sec--grass wc-quote-sec">
    ${head('', 'Sepatah Kata', 'Pegangan Kami')}
    <figure class="wc-quote wc-card" data-reveal>
      <blockquote>${h.esc(d.quote)}</blockquote>${d.quoteSource ? `<figcaption>${h.esc(d.quoteSource)}</figcaption>` : ''}
    </figure>
  </section>` : ''}

  <!-- 4. Acara & hitung mundur -->
  <section class="wc-sec wc-sec--sky wc-events">
    <div class="wc-sky-deco" aria-hidden="true"><svg viewBox="0 0 400 80" preserveAspectRatio="xMidYMin slice">${CLOUD(46, 34, .9)}${CLOUD(352, 22, .7)}${STARG(200, 22, .7)}</svg></div>
    ${head('events', 'Catat Tanggalnya', 'Rangkaian Acara')}
    <div class="wc-events__list">${d.events.map(event).join('')}</div>
    ${e0.start ? `<div class="wc-cd" data-countdown="${h.esc(e0.start)}" data-shot="countdown" data-reveal>
      <p class="wc-cd__cap">Menuju hari bahagia ${h.esc(nick)}</p>
      <div class="wc-cd__grid">${cell('d', 'Hari', 'A')}${cell('h', 'Jam', 'B')}${cell('m', 'Menit', 'C')}${cell('s', 'Detik', 'D')}</div>
    </div>` : ''}
  </section>

  ${d.dishes.length ? `
  <section class="wc-sec wc-sec--paper wc-menu">
    ${head('', 'Bekal Syukuran', 'Menu Hari Ini')}
    <article class="wc-dishes wc-card" data-reveal>
      <ul>${d.dishes.map((x, i) => `<li><span class="wc-dot" style="--c:${RB[i % RB.length]}" aria-hidden="true"></span><span>${h.esc(x)}</span></li>`).join('')}</ul>
      <p>Mari bersantap bersama dan ikut bergembira, semuanya sudah kami siapkan untuk Anda!</p>
    </article>
  </section>` : ''}

  ${d.story.length ? `
  <section class="wc-sec wc-sec--grass wc-story-sec">
    ${head('story', 'Cerita Sekolah', 'Langkah Kecil ' + h.esc(nick))}
    <ol class="wc-story">${d.story.map((s, i) => `
      <li data-reveal><span class="wc-story__dot" style="--c:${RB[(i * 2) % RB.length]}" aria-hidden="true">${i + 1}</span><div class="wc-card"><small>${h.esc(s.date)}</small><h3>${h.esc(s.title)}</h3><p>${h.esc(s.text)}</p></div></li>`).join('')}
    </ol>
  </section>` : ''}

  ${d.gallery.length && !d.noPhoto ? `
  <section class="wc-sec wc-sec--paper">
    ${head('gallery', 'Album Kenangan', 'Galeri Foto')}
    <div class="wc-gallery">${d.gallery.map((u, i) => `
      <button class="wc-shot" data-reveal data-zoom="${h.esc(u)}" aria-label="Perbesar foto ${i + 1}">${h.img(u, 'Foto ' + (i + 1))}</button>`).join('')}
    </div>
  </section>` : ''}

  <section class="wc-sec wc-sec--sun wc-rsvp" id="wc-rsvp">
    ${head('rsvp', 'Datang, ya!', 'Konfirmasi Kehadiran')}
    <form class="wc-form wc-card" data-rsvp data-reveal>
      <label>Nama<input name="nama" maxlength="60" required autocomplete="name"></label>
      <fieldset class="wc-choice"><legend>Kehadiran</legend>
        <label><input type="radio" name="hadir" value="Hadir" checked><span>Hadir</span></label>
        <label><input type="radio" name="hadir" value="Tidak Hadir"><span>Tidak Hadir</span></label>
        <label><input type="radio" name="hadir" value="Masih Ragu"><span>Ragu</span></label>
      </fieldset>
      <label>Jumlah Tamu<select name="jumlah"><option>1</option><option>2</option><option>3</option><option>4</option><option>5</option></select></label>
      <label>Ucapan Selamat<textarea name="ucapan" rows="3" maxlength="500" placeholder="Tulis ucapan selamat untuk ${h.esc(nick)}"></textarea></label>
      <button type="submit" class="wc-btn wc-btn--blue">${I.send}<span>Kirim</span></button>
      <p class="wc-form__done" data-rsvp-done hidden>Terima kasih! Sampai jumpa di syukuran ${h.esc(nick)}!</p>
    </form>
  </section>

  ${d.gifts.length || d.giftAddress ? `
  <section class="wc-sec wc-sec--paper wc-gifts">
    ${head('gift', 'Tanda Kasih', 'Kado Wisuda')}
    <p class="wc-lead" data-reveal>Doa dan kehadiran Anda adalah hadiah terindah untuk ${h.esc(nick)}. Bila ingin memberikan tanda kasih, dapat melalui:</p>
    ${d.gifts.map((x) => gift(h.esc(x.bank), `<b class="wc-num">${h.esc(x.number)}</b>`, x.name ? 'a.n. ' + h.esc(x.name) : '', x.number)).join('')}
    ${d.giftAddress ? gift('Kirim Kado', '', h.esc(d.giftAddress), d.giftAddress) : ''}
  </section>` : ''}

  <section class="wc-sec wc-sec--sky wc-wishes-sec">
    ${head('wishes', 'Kata Mereka', 'Ucapan &amp; Doa')}
    <div class="wc-wishes" data-wishes></div>
  </section>

  <footer class="wc-footer">
    <svg class="wc-footer__art" viewBox="0 0 320 190" aria-hidden="true">
      ${RAINBOW(160, 170, 140, 13, 'wc-farc')}${CLOUD(26, 166, .8)}${CLOUD(294, 166, .8)}
      <path d="M0 186c60-12 110-12 160-8s110 6 160-6v20H0z" fill="${C.grass}" filter="url(#wc-crayon)"/>
      <g transform="translate(112 66) scale(.6)">${KID()}${CAPG()}</g>
      ${STARG(84, 76, .8)}${STARG(236, 70, .7, C.gold, '', 12)}${STARG(220, 120, .5, '#fff')}
    </svg>
    <p class="wc-footer__big">Terima Kasih!</p>
    <p class="wc-closing" data-reveal>Terima kasih atas doa &amp; dukungannya untuk ${h.esc(nick)}. Kehadiran Bapak/Ibu/Saudara/i akan membuat syukuran wisuda buah hati kami semakin ceria dan bermakna.</p>
    <small class="wc-footer__cap">Kami yang berbahagia</small>
    ${parents.length ? `<p class="wc-footer__host">${parents.join(' &amp; ')}</p><p class="wc-footer__nick">beserta Ananda ${h.esc(fullName)}</p>` : `<p class="wc-footer__host">Keluarga Ananda ${h.esc(fullName)}</p>`}
    ${d.photoCredit ? `<small class="wc-footer__fine">Foto: ${h.esc(d.photoCredit)}</small>` : ''}
    ${h.brand ? `<small class="wc-footer__fine">Undangan digital oleh ${h.esc(h.brand)}</small>` : ''}
  </footer>
</main>

<div class="wc-lightbox" hidden><button class="wc-lightbox__close" aria-label="Tutup">×</button><img alt=""></div>
<button class="wc-music" data-music aria-label="Putar/hentikan musik">${I.note}</button>`;
    },

    renderWish(w, h) {
      return `<article class="wc-wish"><header><b>${h.esc(w.nama)}</b>${w.kehadiran ? `<span>${h.esc(w.kehadiran)}</span>` : ''}</header><p>${h.esc(w.ucapan)}</p></article>`;
    },

    mount(root) {
      const lb = root.querySelector('.wc-lightbox'), img = lb.querySelector('img');
      const close = () => { lb.hidden = true; img.src = ''; };
      root.querySelectorAll('[data-zoom]').forEach((b) => b.addEventListener('click', () => { if (!b.dataset.zoom) return; img.src = b.dataset.zoom; lb.hidden = false; }));
      lb.addEventListener('click', close);
      document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
    },

    onOpen(root) {
      // isi sampul memudar → 5 krayon menggambar pelangi → si kecil muncul → toga jatuh ke kepala → bintang meletup → "Selamat Lulus!"
      const cover = root.querySelector('#cover');
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) { cover.classList.add('is-gone'); return Promise.resolve(); }
      cover.classList.add('is-opening');
      root.querySelectorAll('.wc-open animateMotion').forEach((m, i) => { try { m.beginElementAt(.35 + i * .14); } catch (e) { /* SMIL tidak didukung: krayon tetap tersembunyi */ } });
      return new Promise((ok) => {
        setTimeout(() => cover.classList.add('is-leaving'), 3700);
        setTimeout(() => cover.classList.add('is-reveal'), 3950);
        setTimeout(() => { if (!document.body.classList.contains('u-slide')) cover.classList.add('is-gone'); ok(); }, 4400);
      });
    },
  };
})();
