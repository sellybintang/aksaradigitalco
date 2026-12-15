/* Tema 80 — Mitoni Kencana (Tasyakuran Tujuh Bulanan adat Jawa: mitoni / tingkeban)
 * Elegan & hangat: gading, cokelat soga, hijau tua & emas. Motif: tujuh kain jarik bermotif batik sederhana
 * (garis miring ala parang, bulatan ala kawung, bintang ala truntum, ceplok, udan liris, sisik, nitik — semua digambar
 * orisinal sebagai ubin SVG di file ini), kendi tanah liat & bokor berisi kembang setaman, untaian janur,
 * serta kelapa gading berukir emas. Tanpa tokoh wayang, logo, atau merek apa pun.
 * Sampul: untaian janur, kelapa gading berukir emas diapit kendi & bokor kembang, tumpukan tujuh jarik, "Sugeng Rawuh".
 * "Buka Undangan": tujuh kain jarik meluncur masuk & berganti satu per satu (bertumpuk, seperti ganti busana 7 kali),
 * tumpukan turun menjadi alas, kendi miring menuangkan air bertabur kelopak bunga ke bokor, lalu nama calon ayah & ibu muncul.
 *
 * Kolom data (Tujuh Bulanan):
 *   pria_* = calon Ayah · wanita_* = calon Ibu (judul utama "Bagus & Laksmi")
 *   anak_usia = usia kandungan · anak_keterangan = perkiraan lahir · anak_angkatan = kehamilan ke- · anak_panggilan = panggilan sayang si kecil
 *   anak_arti = doa / harapan orang tua (semua opsional) · foto_berdua / foto_sampul (opsional → ilustrasi siluet ibu)
 *   akad_* = acara 1 · resepsi_* = acara 2 (opsional) · dress_code · narahubung · susunan_acara (opsional)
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
    shirt: svg('<path d="M8 3.5 3.5 6.5l2 4 2-1V20.5h9V9.5l2 1 2-4L16 3.5c-.6 1.6-2.2 2.6-4 2.6S8.6 5.1 8 3.5z"/>'),
    note: svg('<path fill="currentColor" stroke="none" d="M12 3v10.55A4 4 0 1 0 14 17V7h4V3z"/>'),
    flower: svg('<circle cx="12" cy="12" r="2.4"/><path d="M12 9.6C10 6 10.8 3.5 12 3c1.2.5 2 3 0 6.6zM14.4 12c3.6-2 6.1-1.2 6.6 0-.5 1.2-3 2-6.6 0zM12 14.4c2 3.6 1.2 6.1 0 6.6-1.2-.5-2-3 0-6.6zM9.6 12C6 14 3.5 13.2 3 12c.5-1.2 3-2 6.6 0z"/>'),
    gift: svg('<rect x="3.5" y="9" width="17" height="11" rx="1.5"/><path d="M2.5 9h19M12 9v11M12 9S10.5 4 7.8 4.6C5.4 5.2 7 9 12 9zm0 0s1.5-5 4.2-4.4C18.6 5.2 17 9 12 9z"/>'),
    heart: svg('<path d="M12 20s-7-4.4-9.3-9A5.2 5.2 0 0 1 12 6.2 5.2 5.2 0 0 1 21.3 11C19 15.6 12 20 12 20z"/>'),
  };
  const C = { iv: '#f8f1e1', gd: '#efe2c4', soga: '#7a4a26', sogaD: '#4a2c17', sogaL: '#a8703f', gr: '#1f4a3a', grD: '#143529', gold: '#c9a24a', goldL: '#e6cb85', goldD: '#8f6d24',
    clay: '#a8562e', clayD: '#7a3a1e', janur: '#e3d27c', janurD: '#a8963f', red: '#b8322a', pink: '#eaa3a6', white: '#fffaf0', yellow: '#f2d16b' };

  /* ---------- tujuh motif jarik (ubin SVG orisinal) ---------- */
  const tile = (w, h, bg, inner) => `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' width='${w}' height='${h}' viewBox='0 0 ${w} ${h}'><rect width='${w}' height='${h}' fill='${bg}'/>${inner}</svg>`)}")`;
  const bloom = (cx, cy, r, c, rr = 1.5) => Array.from({ length: 8 }, (_, k) => { const a = (k / 8) * Math.PI * 2; return `<circle cx='${(cx + Math.cos(a) * r).toFixed(2)}' cy='${(cy + Math.sin(a) * r).toFixed(2)}' r='${rr}' fill='${c}'/>`; }).join('') + `<circle cx='${cx}' cy='${cy}' r='${rr + .5}' fill='${c}'/>`;
  const JARIK = [
    ['Parang', tile(32, 32, C.soga, `<path d='M-8 8L8-8M-8 40L40-8M24 40L40 24' stroke='${C.gd}' stroke-width='8'/><path d='M-8 8L8-8M-8 40L40-8M24 40L40 24' stroke='${C.sogaD}' stroke-width='1.4'/><path d='M8 4l4 4-4 4-4-4zM24 20l4 4-4 4-4-4z' fill='${C.goldL}'/>`)],
    ['Kawung', tile(32, 32, C.gr, `<g fill='${C.gd}'><ellipse cx='16' cy='7.5' rx='5' ry='7'/><ellipse cx='16' cy='24.5' rx='5' ry='7'/><ellipse cx='7.5' cy='16' rx='7' ry='5'/><ellipse cx='24.5' cy='16' rx='7' ry='5'/></g><g fill='${C.gr}'><circle cx='16' cy='7.5' r='1.6'/><circle cx='16' cy='24.5' r='1.6'/><circle cx='7.5' cy='16' r='1.6'/><circle cx='24.5' cy='16' r='1.6'/></g><g fill='${C.gold}'><circle cx='16' cy='16' r='1.8'/><circle cx='0' cy='0' r='2.4'/><circle cx='32' cy='0' r='2.4'/><circle cx='0' cy='32' r='2.4'/><circle cx='32' cy='32' r='2.4'/></g>`)],
    ['Truntum', tile(36, 36, C.sogaD, bloom(9, 9, 4.5, C.gd) + bloom(27, 27, 4.5, C.gd) + `<circle cx='27' cy='9' r='1.6' fill='${C.gold}'/><circle cx='9' cy='27' r='1.6' fill='${C.gold}'/>`)],
    ['Ceplok', tile(30, 30, C.iv, `<path d='M15 3L27 15L15 27L3 15Z' fill='none' stroke='${C.soga}' stroke-width='2'/><path d='M15 10l5 5-5 5-5-5z' fill='${C.soga}'/><circle cx='15' cy='15' r='1.4' fill='${C.goldL}'/><path d='M0 0h5L0 5zM30 0v5L25 0zM0 30v-5L5 30zM30 30h-5L30 25z' fill='${C.gr}'/>`)],
    ['Udan Liris', tile(24, 24, C.gd, `<path d='M-6 6L6-6M-6 30L30-6M18 30L30 18' stroke='${C.soga}' stroke-width='3.4'/><path d='M-6 18L18-6M6 30L30 6' stroke='${C.gr}' stroke-width='1.4' stroke-dasharray='2 2'/>`)],
    ['Sekar Sisik', tile(32, 16, C.gr, `<g fill='none' stroke='${C.goldL}' stroke-width='1.3'><path d='M0 16a16 12 0 0 1 32 0'/><path d='M-16 8a16 12 0 0 1 32 0M16 8a16 12 0 0 1 32 0'/></g><circle cx='16' cy='11' r='1.5' fill='${C.gold}'/><circle cx='0' cy='3' r='1.2' fill='${C.gd}'/><circle cx='32' cy='3' r='1.2' fill='${C.gd}'/>`)],
    ['Nitik', tile(28, 28, C.soga, `<g fill='${C.gd}'><rect x='12.5' y='12.5' width='3' height='3'/><rect x='12.5' y='6' width='3' height='3'/><rect x='12.5' y='19' width='3' height='3'/><rect x='6' y='12.5' width='3' height='3'/><rect x='19' y='12.5' width='3' height='3'/></g><g fill='${C.goldL}'><rect x='9' y='9' width='2' height='2'/><rect x='17' y='9' width='2' height='2'/><rect x='9' y='17' width='2' height='2'/><rect x='17' y='17' width='2' height='2'/><rect x='0' y='0' width='2.4' height='2.4'/><rect x='25.6' y='0' width='2.4' height='2.4'/><rect x='0' y='25.6' width='2.4' height='2.4'/><rect x='25.6' y='25.6' width='2.4' height='2.4'/></g>`)],
  ];
  const STYLE = `<style>:root{${JARIK.map(([, t], i) => `--mk-j${i + 1}:${t};`).join('')}}</style>`;

  /* ---------- ilustrasi ---------- */
  // untaian janur bergantung pada tali (kotak 400×110)
  const JANUR = (cls = '') => {
    const xs = [22, 62, 104, 148, 200, 252, 296, 338, 378];
    const piece = (x, k) => {
      const t = x / 400, y = 8 + 76 * t * (1 - t), n = k % 2 ? 2 : 3;
      let p = '';
      for (let j = 0; j < n; j++) { const yy = y + j * 17; p += `<path d="M${x} ${yy}l7 9-7 9-7-9z" fill="${j % 2 ? C.janurD : C.janur}" stroke="${C.janurD}" stroke-width=".8"/><path d="M${x} ${yy}v18" stroke="${C.janurD}" stroke-width=".7"/>`; }
      const e = y + n * 17;
      return `<g class="mk-janur__p" style="--k:${k}">${p}<path d="M${x - 3} ${e}l-3 ${16 + (k % 3) * 4}M${x + 3} ${e}l3 ${16 + (k % 3) * 4}M${x} ${e + 1}v${20 + (k % 3) * 4}" stroke="${C.janur}" stroke-width="2.4" stroke-linecap="round"/></g>`;
    };
    return `<svg class="mk-janur ${cls}" viewBox="0 0 400 110" preserveAspectRatio="xMidYMin meet" aria-hidden="true">
      <path d="M-4 8Q200 46 404 8" fill="none" stroke="${C.janurD}" stroke-width="2.4"/>
      <path d="M-4 4Q200 40 404 4" fill="none" stroke="${C.gold}" stroke-width="1" stroke-dasharray="2 5"/>
      ${xs.map(piece).join('')}
    </svg>`;
  };

  // kendi tanah liat (kotak 136×140), cucuk di kanan atas (±125, 35)
  const KENDI = (id, cls = '') => `<svg class="mk-kendi ${cls}" viewBox="0 0 136 140" aria-hidden="true">
    <defs><radialGradient id="${id}-k" cx=".38" cy=".4" r=".75"><stop offset="0" stop-color="#c97a4c"/><stop offset=".6" stop-color="${C.clay}"/><stop offset="1" stop-color="${C.clayD}"/></radialGradient></defs>
    <path d="M100 72C112 62 118 48 121 34L129 37C126 52 118 72 104 84Z" fill="${C.clay}" stroke="${C.clayD}" stroke-width="1.4"/>
    <ellipse cx="125" cy="35.5" rx="4.6" ry="2.4" transform="rotate(20 125 35.5)" fill="${C.clayD}"/>
    <path d="M48 44C48 32 46 24 42 15H78C74 24 72 32 72 44Z" fill="#9e5230" stroke="${C.clayD}" stroke-width="1.4"/>
    <path d="M60 40C98 40 112 70 108 92C104 118 84 132 60 132C36 132 16 118 12 92C8 70 22 40 60 40Z" fill="url(#${id}-k)" stroke="${C.clayD}" stroke-width="1.6"/>
    <ellipse cx="60" cy="15" rx="21" ry="5.5" fill="#b0603a" stroke="${C.clayD}" stroke-width="1.4"/>
    <ellipse cx="60" cy="15" rx="13" ry="2.8" fill="${C.clayD}"/>
    <path d="M17 74C38 84 82 84 103 74M14 98C36 110 84 110 106 98" fill="none" stroke="${C.goldL}" stroke-width="2"/>
    <g fill="${C.goldL}">${[24, 36, 48, 60, 72, 84, 96].map((x, i) => `<path d="M${x} ${86 + (i === 0 || i === 6 ? -2 : 1)}l3 4-3 4-3-4z"/>`).join('')}</g>
    <ellipse cx="38" cy="70" rx="7" ry="16" fill="#fff" opacity=".14" transform="rotate(18 38 70)"/>
    <ellipse cx="60" cy="132" rx="22" ry="5" fill="${C.clayD}"/>
  </svg>`;

  // bokor kuningan berisi air & kembang setaman (kotak 160×84)
  const PETALS_IN = [[38, 26, C.red], [52, 31, C.white], [66, 24, C.pink], [80, 30, C.red], [94, 25, C.yellow], [108, 31, C.white], [122, 26, C.red], [46, 21, C.yellow], [74, 20, C.white], [100, 20, C.pink], [116, 21, C.white], [60, 33, C.yellow], [88, 34, C.pink], [130, 30, C.pink], [30, 31, C.white]];
  const BOKOR = (id, cls = '') => `<svg class="mk-bokor ${cls}" viewBox="0 0 160 84" aria-hidden="true">
    <defs><linearGradient id="${id}-b" x1="0" x2="1"><stop offset="0" stop-color="${C.goldD}"/><stop offset=".35" stop-color="${C.goldL}"/><stop offset=".7" stop-color="${C.gold}"/><stop offset="1" stop-color="${C.goldD}"/></linearGradient></defs>
    <path d="M60 72H100L108 82H52Z" fill="url(#${id}-b)" stroke="${C.goldD}" stroke-width="1.2"/>
    <path d="M10 28H150C146 56 120 72 80 72C40 72 14 56 10 28Z" fill="url(#${id}-b)" stroke="${C.goldD}" stroke-width="1.4"/>
    <path d="M22 44C46 56 114 56 138 44" fill="none" stroke="${C.goldD}" stroke-width="1.2" stroke-dasharray="1 4" stroke-linecap="round"/>
    <path d="M30 52c10 6 22 8 30 8M130 52c-10 6-22 8-30 8" fill="none" stroke="${C.goldD}" stroke-width="1"/>
    <ellipse cx="80" cy="28" rx="70" ry="10" fill="${C.gold}" stroke="${C.goldD}" stroke-width="1.4"/>
    <ellipse cx="80" cy="28" rx="63" ry="7" fill="#cfe0d4"/>
    <g class="mk-bokor__fl">${PETALS_IN.map(([x, y, c], i) => `<ellipse cx="${x}" cy="${y}" rx="${c === C.white ? 3.2 : 4.2}" ry="${c === C.white ? 3.2 : 2.6}" transform="rotate(${(i * 37) % 180} ${x} ${y})" fill="${c}" stroke="rgba(74,44,23,.35)" stroke-width=".5"/>`).join('')}</g>
  </svg>`;

  // kelapa gading berukir emas dengan mahkota janur (kotak 140×170)
  const KELAPA = (id, cls = '') => `<svg class="mk-kelapa ${cls}" viewBox="0 0 140 170" aria-hidden="true">
    <defs>
      <radialGradient id="${id}-c" cx=".4" cy=".38" r=".7"><stop offset="0" stop-color="#fbe58a"/><stop offset=".6" stop-color="#ecc54e"/><stop offset="1" stop-color="#c9952a"/></radialGradient>
      <linearGradient id="${id}-g" x1="0" x2="1"><stop offset="0" stop-color="${C.goldD}"/><stop offset=".4" stop-color="${C.goldL}"/><stop offset="1" stop-color="${C.goldD}"/></linearGradient>
    </defs>
    <g stroke="${C.janurD}" stroke-linecap="round" fill="none">
      <path d="M70 36Q54 18 38 10" stroke-width="5" stroke="${C.janur}"/><path d="M70 36Q86 18 102 10" stroke-width="5" stroke="${C.janur}"/>
      <path d="M70 36Q62 14 58 0" stroke-width="5" stroke="${C.janur}"/><path d="M70 36Q78 14 82 0" stroke-width="5" stroke="${C.janur}"/>
      <path d="M70 36Q46 26 28 26" stroke-width="4" stroke="${C.janurD}"/><path d="M70 36Q94 26 112 26" stroke-width="4" stroke="${C.janurD}"/>
    </g>
    <path d="M70 34C112 34 128 76 124 108C120 140 98 160 70 160C42 160 20 140 16 108C12 76 28 34 70 34Z" fill="url(#${id}-c)" stroke="#a8781e" stroke-width="1.6"/>
    <ellipse cx="70" cy="37" rx="14" ry="5.5" fill="${C.goldD}"/>
    <g fill="none" stroke="${C.goldD}" stroke-width="1.6" stroke-linecap="round" opacity=".85">
      <path d="M70 50C62 58 62 70 70 76C78 70 78 58 70 50Z"/><path d="M70 76V88"/>
      <path d="M62 66C52 62 44 66 42 76C48 78 56 76 62 70"/><path d="M78 66C88 62 96 66 98 76C92 78 84 76 78 70"/>
      <path d="M42 76c-4 4-4 10 0 12M98 76c4 4 4 10 0 12"/>
    </g>
    <path d="M18 94C40 106 100 106 122 94L123 114C100 126 40 126 17 114Z" fill="url(#${id}-g)" stroke="${C.goldD}" stroke-width="1.2"/>
    <g fill="${C.sogaD}" opacity=".55">${[28, 42, 56, 70, 84, 98, 112].map((x, i) => `<circle cx="${x}" cy="${108 + (i === 0 || i === 6 ? -3 : i === 1 || i === 5 ? 0 : 1.5)}" r="2.2"/>`).join('')}</g>
    <g fill="${C.goldL}" stroke="${C.goldD}" stroke-width=".8">${[34, 52, 70, 88, 106].map((x, i) => `<path d="M${x} ${120 + (i === 2 ? 2 : i === 1 || i === 3 ? 1.4 : 0)}c-3 5-3 9 0 12c3-3 3-7 0-12z"/>`).join('')}</g>
    <ellipse cx="48" cy="72" rx="8" ry="20" fill="#fff" opacity=".22" transform="rotate(20 48 72)"/>
  </svg>`;

  // siluet calon ibu berkebaya & berjarik, tangan di perut, sanggul dengan ronce melati (kotak 200×240)
  const SIL = (id, cls = '') => `<svg class="mk-sil ${cls}" viewBox="0 0 200 240" aria-hidden="true">
    <defs><clipPath id="${id}-sk"><path d="M80 170C96 184 120 190 136 184L150 238H62Z"/></clipPath></defs>
    <ellipse cx="84" cy="50" rx="14" ry="12" fill="${C.sogaD}"/>
    <circle cx="104" cy="48" r="19" fill="${C.sogaD}"/>
    <path d="M96 62L112 62L110 80L98 80Z" fill="${C.sogaD}"/>
    <path d="M110 79C120 84 132 92 134 102C135 110 130 115 126 117C140 124 156 140 156 160C156 174 148 184 136 186L150 238H62L76 184C80 168 82 156 81 144C80 128 76 108 80 94C82 84 90 80 98 78Z" fill="${C.sogaD}"/>
    <g clip-path="url(#${id}-sk)">
      <rect x="60" y="160" width="100" height="80" fill="${C.soga}"/>
      <g stroke="${C.goldL}" stroke-width="5" opacity=".75">${[40, 58, 76, 94, 112, 130, 148, 166].map((x) => `<path d="M${x} 160l40 80"/>`).join('')}</g>
      <g stroke="${C.sogaD}" stroke-width="1.2">${[40, 58, 76, 94, 112, 130, 148, 166].map((x) => `<path d="M${x} 160l40 80"/>`).join('')}</g>
    </g>
    <path d="M80 170C96 184 120 190 136 184" fill="none" stroke="${C.gold}" stroke-width="2.2"/>
    <path d="M90 92C88 112 92 132 100 144C108 152 124 154 142 146" fill="none" stroke="${C.gold}" stroke-width="2" stroke-linecap="round" opacity=".9"/>
    <path d="M106 80C110 96 114 104 124 116" fill="none" stroke="${C.gold}" stroke-width="1.3" opacity=".7"/>
    <g fill="${C.white}">${[[76, 44], [80, 40], [86, 39], [91, 42], [74, 50]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.4"/>`).join('')}${[0, 1, 2, 3, 4, 5, 6, 7].map((k) => `<circle cx="${76 - k * .6}" cy="${60 + k * 7}" r="2"/>`).join('')}</g>
  </svg>`;

  // ornamen pemisah: garis emas + kawung kecil
  const ORN = `<svg class="mk-orn" viewBox="0 0 160 20" aria-hidden="true"><path d="M4 10H58M102 10H156" stroke="${C.gold}" stroke-width="1.2"/><circle cx="52" cy="10" r="1.8" fill="${C.gold}"/><circle cx="108" cy="10" r="1.8" fill="${C.gold}"/>
    <g fill="${C.gold}"><ellipse cx="80" cy="4.6" rx="3.4" ry="4.6"/><ellipse cx="80" cy="15.4" rx="3.4" ry="4.6"/><ellipse cx="74.6" cy="10" rx="4.6" ry="3.4"/><ellipse cx="85.4" cy="10" rx="4.6" ry="3.4"/></g><circle cx="80" cy="10" r="1.6" fill="${C.iv}"/></svg>`;

  // ikon tata upacara mitoni (garis emas)
  const ADAT_IC = {
    siraman: svg(`<g fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 22c0-4 4-7 9-7s9 3 9 7c0 7-4 12-9 12s-9-5-9-12z" transform="rotate(-25 23 24)"/><path d="M30 16c3-2 6-6 7-9"/><path d="M38 12c1 5 2 9 1 13M41 18v6M35 24v4"/></g><g fill="currentColor"><circle cx="38" cy="32" r="1.6"/><circle cx="34" cy="36" r="1.4"/><circle cx="40" cy="38" r="1.4"/></g>`, '0 0 50 46'),
    brojolan: svg(`<g fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><ellipse cx="17" cy="28" rx="10" ry="12"/><ellipse cx="33" cy="28" rx="10" ry="12"/><path d="M8 27c6 3 12 3 18 0M24 27c6 3 12 3 18 0" stroke-width="1.4"/><path d="M17 16c-2-5-5-8-8-9M33 16c2-5 5-8 8-9M17 16c1-5 2-8 5-10M33 16c-1-5-2-8-5-10" stroke-linecap="round"/></g>`, '0 0 50 46'),
    busana: svg(`<g fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M8 30h34v8H8z"/><path d="M10 22h30v8H10z"/><path d="M12 14h26v8H12z"/><path d="M14 33l4 5M22 33l4 5M30 33l4 5M15 25l4 5M23 25l4 5M31 25l4 5M17 17l4 5M25 17l4 5" stroke-width="1.2"/></g><g fill="currentColor"><circle cx="25" cy="8" r="1.8"/><circle cx="19" cy="9" r="1.2"/><circle cx="31" cy="9" r="1.2"/></g>`, '0 0 50 46'),
    dawet: svg(`<g fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 22h28c-1 9-7 14-14 14s-13-5-14-14z"/><path d="M36 22c4-8 6-13 8-16"/><path d="M14 27c4 2 12 2 16 0" stroke-width="1.3"/></g><g fill="currentColor"><circle cx="15" cy="40" r="2.6"/><circle cx="23" cy="41" r="2.6"/><circle cx="31" cy="40" r="2.6"/></g>`, '0 0 50 46'),
  };
  const ADAT = [
    ['Siraman', 'Calon ibu dimandikan dengan air kembang setaman dari kendi oleh tujuh sesepuh, lambang penyucian lahir & batin.', 'siraman'],
    ['Brojolan', 'Cengkir gading diluncurkan dari balik kain jarik, doa agar kelak buah hati lahir dengan mudah & selamat.', 'brojolan'],
    ['Ganti Busana 7 Kali', 'Tujuh kain jarik dikenakan bergantian; yang paling sederhana dipilih, lambang kesahajaan & kesabaran.', 'busana'],
    ['Dodol Dawet & Rujak', 'Calon ayah & ibu “berjualan” dawet dan rujak dengan uang kreweng, harapan rezeki yang melimpah.', 'dawet'],
  ];

  window.UndanganTheme = {
    render(d, h) {
      const g = d.groom, b = d.bride, c = d.child, e0 = d.events[0] || {};
      const gn = g.nick || g.name || 'Calon Ayah', bn = b.nick || b.name || 'Calon Ibu';
      const baby = c.nick || 'calon buah hati';
      const title = (e) => (!e.title || e.title === 'Akad Nikah' ? 'Tasyakuran Tujuh Bulanan' : e.title === 'Resepsi' ? 'Ramah Tamah' : e.title);
      const t = (s) => h.time(s).replace(':', '.');
      const photo = d.noPhoto ? '' : d.couplephoto || d.cover;
      const dt0 = h.parseDate(e0.start);
      const head = (shot, kick, text) => `<header class="mk-head" data-reveal><small${shot ? ` data-shot="${shot}"` : ''}>${kick}</small><h2>${text}</h2>${ORN}</header>`;
      const digits = String(d.contact || '').replace(/\D/g, '');
      const wa = digits.length >= 9 ? 'https://wa.me/' + (digits.startsWith('0') ? '62' + digits.slice(1) : digits) : '';
      const program = d.program || [];
      const names = `<span>${h.esc(gn)}</span><i>&amp;</i><span>${h.esc(bn)}</span>`;
      const facts = [[c.age, 'Usia Kandungan'], [c.info, 'Perkiraan Lahir'], [c.year, 'Penantian'], [c.nick, 'Panggilan Sayang']].filter(([v]) => String(v || '').trim());

      const person = (p, role) => `
        <div class="mk-person">
          <small>${role}</small>
          <h3>${h.esc(p.name || p.nick)}</h3>
          ${p.parents ? `<p>${h.esc(p.parents)}</p>` : ''}
        </div>`;
      const event = (e, i) => {
        const dt = h.parseDate(e.start);
        return `
        <article class="mk-ev" data-reveal>
          <div class="mk-ev__band mk-j${i ? 2 : 1}" aria-hidden="true"></div>
          <div class="mk-ev__body">
            <p class="mk-ev__no">Acara ${i + 1}</p>
            <h3>${h.esc(title(e))}</h3>
            <div class="mk-ev__date">
              <span>${h.esc(dt ? new Intl.DateTimeFormat('id-ID', { weekday: 'long' }).format(dt) : '')}</span>
              <b>${dt ? dt.getDate() : ''}</b>
              <span>${h.esc(dt ? new Intl.DateTimeFormat('id-ID', { month: 'long', year: 'numeric' }).format(dt) : '')}</span>
            </div>
            <p class="mk-ev__line">${I.clock}<span>Pukul ${h.esc(t(e.start))}${e.end ? ' – ' + h.esc(t(e.end)) : ' – selesai'} ${h.esc(e.tz || 'WIB')}</span></p>
            ${e.place || e.address ? `<div class="mk-ev__place">${I.pin}<div>${e.place ? `<b>${h.esc(e.place)}</b>` : ''}${e.address ? `<span>${h.esc(e.address)}</span>` : ''}</div></div>` : ''}
            <div class="mk-ev__btns">
              <a class="mk-btn mk-btn--sm" href="${h.esc(h.mapsUrl(e))}" target="_blank" rel="noopener">${I.pin}<span>Lihat Lokasi</span></a>
              <a class="mk-btn mk-btn--sm mk-btn--line" href="${h.esc(h.calendarUrl({ ...e, title: title(e) }, { ...d, child: {} }))}" target="_blank" rel="noopener">${I.cal}<span>Simpan Tanggal</span></a>
            </div>
          </div>
          <div class="mk-ev__wiru mk-j${i ? 2 : 1}" aria-hidden="true"></div>
        </article>`;
      };
      const cell = (k, label, j) => `<div class="mk-cd__cell mk-j${j}"><div><span data-cd="${k}">00</span><small>${label}</small></div></div>`;
      const gift = (label, main, sub, copy) => `
        <article class="mk-gift" data-reveal>
          <div><small>${label}</small>${main}${sub ? `<span>${sub}</span>` : ''}</div>
          <button type="button" class="mk-btn mk-btn--sm mk-btn--copy" data-copy="${h.esc(copy)}" data-copied="Tersalin">Salin</button>
        </article>`;
      // kelopak yang tertuang bersama air dari kendi
      const pour = Array.from({ length: 12 }, (_, i) => `<ellipse class="mk-op__petal" style="--i:${i};--dx:${((i * 17) % 34) - 17}px" cx="226" cy="108" rx="${i % 3 ? 4.5 : 3.4}" ry="${i % 3 ? 2.8 : 3.4}" fill="${[C.red, C.white, C.pink, C.yellow][i % 4]}"/>`).join('');
      const fall = Array.from({ length: 9 }, (_, i) => `<i class="mk-c-petal" style="left:${(i * 37 + 6) % 94}%;--d:${-i * 1.4}s;--t:${9 + (i % 4) * 1.6}s;--x:${(i % 2 ? 1 : -1) * (20 + (i * 11) % 40)}px;--c:${[C.red, C.white, C.pink, C.yellow][i % 4]}"></i>`).join('');

      return `
${STYLE}
<!-- Sampul: janur, kelapa gading berukir emas, kendi & bokor kembang setaman, tumpukan tujuh jarik -->
<section class="mk-cover" id="cover" data-shot="cover">
  <div class="mk-c-fall" aria-hidden="true">${fall}</div>
  <div class="mk-c-top">${JANUR()}</div>
  <p class="mk-c-kick"><span>Mitoni</span><i></i><span>Tingkeban</span></p>
  <div class="mk-c-art">
    ${KENDI('mkck', 'mk-c-art__kendi')}
    ${KELAPA('mkcc', 'mk-c-art__kelapa')}
    ${BOKOR('mkcb', 'mk-c-art__bokor')}
  </div>
  <p class="mk-c-hello">Sugeng Rawuh</p>
  <p class="mk-c-event">Tasyakuran Tujuh Bulanan</p>
  <h1 class="mk-c-names">${names}</h1>
  <div class="mk-c-guest">
    <i class="mk-c-guest__band mk-j1" aria-hidden="true"></i>
    <small>Kepada Yth.</small>
    <b>${h.esc(h.guest || 'Bapak/Ibu/Saudara/i')}</b>
    <span>beserta keluarga</span>
  </div>
  ${dt0 ? `<p class="mk-c-date">${I.cal}<span>${h.esc(h.date(e0.start))}</span></p>` : ''}
  <div class="mk-c-actions"><button type="button" class="mk-btn mk-btn--big" data-open>${I.flower}<span>Buka Undangan</span></button></div>
  <div class="mk-c-stack" aria-hidden="true">${JARIK.map((_, i) => `<i class="mk-j${7 - i}" style="--k:${i}"></i>`).join('')}</div>

  <!-- animasi buka: tujuh jarik berganti → tumpukan turun → kendi menuangkan air & kelopak → nama muncul -->
  <div class="mk-op" aria-hidden="true">
    <div class="mk-op__txt">
      <p class="mk-op__hello">Sugeng Rawuh</p>
      <p class="mk-op__kick">Tasyakuran Tujuh Bulanan</p>
      <p class="mk-op__names">${names}</p>
    </div>
    <div class="mk-op__stage">
      <div class="mk-op__stack">${JARIK.map(([n], i) => `<div class="mk-op__cloth mk-j${i + 1}" style="--i:${i};--r:${[-3, 2.5, -1.5, 3, -2.5, 1.5, 0][i]}deg;--from:${i % 2 ? 1 : -1}"><span>${i + 1} · ${n}</span></div>`).join('')}</div>
      <svg class="mk-op__pour" viewBox="0 0 400 400" aria-hidden="true">
        <path class="mk-op__water" d="M226 104C214 128 204 160 200 204" pathLength="1"/>
        <path class="mk-op__water mk-op__water--b" d="M229 106C219 130 211 162 207 202" pathLength="1"/>
        ${pour}
      </svg>
      <div class="mk-op__kendi">${KENDI('mkok')}</div>
      <div class="mk-op__bokor">${BOKOR('mkob')}</div>
    </div>
  </div>
</section>

<main id="main">
  <!-- 1. Sugeng rawuh + calon ayah & ibu -->
  <section class="mk-sec mk-sec--iv mk-couple" data-shot="couple">
    ${JANUR('mk-sec__janur')}
    ${head('', 'Tasyakuran Tujuh Bulanan', 'Sugeng Rawuh')}
    <p class="mk-lead" data-reveal>Dengan memanjatkan puji syukur kepada Tuhan Yang Maha Esa atas karunia kehamilan yang telah memasuki usia tujuh bulan, kami mengundang Bapak/Ibu/Saudara/i dalam tasyakuran <em>mitoni</em> kami. Mohon doa restu agar ibu dan calon buah hati diberi kesehatan dan kelancaran hingga persalinan.</p>
    <article class="mk-pair" data-reveal>
      <div class="mk-pair__art">
        ${photo ? `<figure class="mk-photo">${h.img(photo, 'Foto ' + gn + ' & ' + bn)}</figure>` : `<div class="mk-arch mk-j4">${SIL('mksl')}</div>`}
      </div>
      ${person(g, 'Calon Ayah')}
      <i class="mk-pair__amp" aria-hidden="true">${KELAPA('mkpc')}</i>
      ${person(b, 'Calon Ibu')}
    </article>
    ${facts.length ? `<ul class="mk-facts" data-reveal>${facts.map(([v, l]) => `<li><small>${l}</small><b>${h.esc(v)}</b></li>`).join('')}</ul>` : ''}
    ${c.meaning ? `<figure class="mk-prayer" data-reveal><small>Untaian doa untuk ${h.esc(baby)}</small><p>${h.esc(c.meaning)}</p><figcaption>— ${h.esc(gn)} &amp; ${h.esc(bn)}</figcaption></figure>` : ''}
  </section>

  ${d.quote ? `
  <section class="mk-sec mk-sec--gr mk-quote-sec">
    <div class="mk-quote__kendi">${KENDI('mkqk')}</div>
    <figure class="mk-quote" data-reveal><blockquote>${h.esc(d.quote)}</blockquote>${d.quoteSource ? `<figcaption>${h.esc(d.quoteSource)}</figcaption>` : ''}</figure>
  </section>` : ''}

  <!-- 2. Acara: kain jarik terlipat berbingkai emas + hitung mundur empat swatch jarik -->
  <section class="mk-sec mk-sec--gd mk-events">
    ${head('events', 'Waktu &amp; Tempat', 'Rangkaian Acara')}
    <div class="mk-events__list">${d.events.map(event).join('')}</div>
    ${d.dress || d.contact ? `<div class="mk-notes" data-reveal>
      ${d.dress ? `<p>${I.shirt}<span><small>Dress Code</small>${h.esc(d.dress)}</span></p>` : ''}
      ${d.contact ? `<p>${I.chat}<span><small>Narahubung</small>${h.esc(d.contact)}</span></p>` : ''}
      ${wa ? `<a class="mk-btn mk-btn--sm mk-btn--wa" href="${h.esc(wa)}" target="_blank" rel="noopener">${I.chat}<span>Chat Narahubung</span></a>` : ''}
    </div>` : ''}
    ${e0.start ? `<div class="mk-cd" data-countdown="${h.esc(e0.start)}" data-shot="countdown" data-reveal>
      <p class="mk-cd__cap">Menanti hari tasyakuran</p>
      <div class="mk-cd__grid">${cell('d', 'Hari', 1)}${cell('h', 'Jam', 2)}${cell('m', 'Menit', 3)}${cell('s', 'Detik', 6)}</div>
    </div>` : ''}
  </section>

  <!-- 3. Tata upacara mitoni (blok budaya, statis) -->
  <section class="mk-sec mk-sec--soga mk-adat" data-shot="adat">
    ${head('', 'Tata Upacara Adat Jawa', 'Rangkaian Mitoni')}
    <p class="mk-lead mk-lead--light" data-reveal>Mitoni atau tingkeban adalah selamatan usia kandungan tujuh bulan, untaian doa agar ibu &amp; buah hati sehat dan selamat.</p>
    <ol class="mk-steps">${ADAT.map(([n, mean, ic], i) => `
      <li class="mk-step" data-reveal style="--i:${i}">
        <i class="mk-step__ic" aria-hidden="true">${ADAT_IC[ic]}</i>
        <div><small>Tahap ${i + 1}</small><b>${n}</b><span>${mean}</span></div>
      </li>`).join('')}
    </ol>
    <p class="mk-note" data-reveal>Rangkaian adat menyesuaikan kebiasaan keluarga.</p>
  </section>

  ${program.length ? `
  <section class="mk-sec mk-sec--iv mk-prog-sec">
    ${head('', 'Tata Acara', 'Susunan Acara')}
    <ol class="mk-prog" data-reveal>${program.map((p, i) => `
      <li><span class="mk-prog__t">${p.time ? h.esc(p.time) : String(i + 1).padStart(2, '0')}</span><i aria-hidden="true"></i><b>${h.esc(p.title)}</b></li>`).join('')}
    </ol>
  </section>` : ''}

  ${d.dishes.length ? `
  <section class="mk-sec mk-sec--gd mk-menu">
    ${head('', 'Kembul Bujana', 'Hidangan Syukuran')}
    <article class="mk-menucard" data-reveal>
      <div class="mk-menucard__band mk-j5" aria-hidden="true"></div>
      <ul>${d.dishes.map((x) => `<li>${I.flower}<b>${h.esc(x)}</b></li>`).join('')}</ul>
      <p class="mk-menucard__f">Disajikan sebagai wujud syukur, untuk dinikmati bersama.</p>
    </article>
  </section>` : ''}

  ${d.story.length ? `
  <section class="mk-sec mk-sec--gr mk-story-sec">
    ${head('story', 'Kisah Kami', 'Menanti Buah Hati')}
    <ol class="mk-story">${d.story.map((s) => `
      <li data-reveal>
        <span class="mk-story__dot" aria-hidden="true">${I.flower}</span>
        <div class="mk-story__card"><small>${h.esc(s.date)}</small><h3>${h.esc(s.title)}</h3>${s.text ? `<p>${h.esc(s.text)}</p>` : ''}</div>
      </li>`).join('')}
    </ol>
  </section>` : ''}

  ${d.gallery.length && !d.noPhoto ? `
  <section class="mk-sec mk-sec--iv">
    ${head('gallery', 'Kenangan', 'Galeri')}
    <div class="mk-gallery">${d.gallery.map((u, i) => `
      <button class="mk-shot" data-reveal data-zoom="${h.esc(u)}" aria-label="Perbesar foto ${i + 1}">${h.img(u, 'Foto ' + (i + 1))}</button>`).join('')}
    </div>
  </section>` : ''}

  <!-- RSVP -->
  <section class="mk-sec mk-sec--gd mk-rsvp">
    ${head('rsvp', 'Konfirmasi Kehadiran', 'Mohon Doa &amp; Kehadiran')}
    <form class="mk-form" data-rsvp data-reveal>
      <i class="mk-form__band mk-j3" aria-hidden="true"></i>
      <label>Nama<input name="nama" maxlength="60" required autocomplete="name" placeholder="Nama Bapak/Ibu/Saudara/i"></label>
      <fieldset class="mk-choice"><legend>Kehadiran</legend>
        <label><input type="radio" name="hadir" value="Hadir" checked><span>Hadir</span></label>
        <label><input type="radio" name="hadir" value="Tidak Hadir"><span>Berhalangan</span></label>
        <label><input type="radio" name="hadir" value="Masih Ragu"><span>Ragu</span></label>
      </fieldset>
      <label>Jumlah tamu<select name="jumlah">${[1, 2, 3, 4, 5].map((n) => `<option value="${n}">${n} orang</option>`).join('')}</select></label>
      <label>Doa untuk ibu &amp; calon buah hati<textarea name="ucapan" rows="3" maxlength="500" placeholder="Tulis doa & harapan untuk ${h.esc(bn)} dan ${h.esc(baby)}"></textarea></label>
      <button type="submit" class="mk-btn">${I.send}<span>Kirim Konfirmasi</span></button>
      <p class="mk-form__done" data-rsvp-done hidden>Matur nuwun, konfirmasi &amp; doa Anda sudah kami terima.</p>
    </form>
  </section>

  ${d.gifts.length || d.giftAddress ? `
  <section class="mk-sec mk-sec--iv mk-gifts">
    ${head('gift', 'Tanda Kasih', 'Kado untuk Si Kecil')}
    <p class="mk-lead" data-reveal>Doa restu Bapak/Ibu/Saudara/i adalah hadiah terindah. Bagi yang ingin memberikan tanda kasih untuk ${h.esc(baby)}, dapat melalui:</p>
    ${d.gifts.map((x) => gift(h.esc(x.bank), `<b class="mk-num">${h.esc(x.number)}</b>`, x.name ? 'a.n. ' + h.esc(x.name) : '', x.number)).join('')}
    ${d.giftAddress ? gift('Kirim kado ke', '', h.esc(d.giftAddress), d.giftAddress) : ''}
  </section>` : ''}

  <!-- Ucapan -->
  <section class="mk-sec mk-sec--gd mk-wishes-sec">
    ${head('wishes', 'Dari Keluarga &amp; Sahabat', 'Doa &amp; Ucapan')}
    <div class="mk-wishes" data-wishes data-reveal></div>
  </section>

  <footer class="mk-footer">
    ${JANUR('mk-footer__janur')}
    <div class="mk-footer__art">${KENDI('mkfk', 'mk-footer__kendi')}${KELAPA('mkfc', 'mk-footer__kelapa')}${BOKOR('mkfb', 'mk-footer__bokor')}</div>
    <p class="mk-footer__big">Matur Nuwun</p>
    <p class="mk-closing" data-reveal>Merupakan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir dan memberikan doa restu untuk ibu &amp; calon buah hati.</p>
    <small class="mk-footer__cap">Kami yang berbahagia</small>
    <p class="mk-footer__names">${names}</p>
    <div class="mk-footer__stack" aria-hidden="true">${JARIK.map((_, i) => `<i class="mk-j${i + 1}"></i>`).join('')}</div>
    ${d.photoCredit ? `<small class="mk-footer__fine">Foto: ${h.esc(d.photoCredit)}</small>` : ''}
    ${h.brand ? `<small class="mk-footer__fine">Undangan digital oleh ${h.esc(h.brand)}</small>` : ''}
  </footer>
</main>

<div class="mk-lightbox" hidden><button class="mk-lightbox__close" aria-label="Tutup">×</button><img alt=""></div>
<button class="mk-music" data-music aria-label="Putar/hentikan musik">${I.note}</button>`;
    },

    renderWish(w, h) {
      return `<article class="mk-wish"><span class="mk-wish__ico">${I.flower}</span><div><header><b>${h.esc(w.nama)}</b>${w.kehadiran ? `<span>${h.esc(w.kehadiran)}</span>` : ''}</header><p>${h.esc(w.ucapan)}</p></div></article>`;
    },

    mount(root) {
      const lb = root.querySelector('.mk-lightbox'), img = lb.querySelector('img');
      const close = () => { lb.hidden = true; img.src = ''; };
      root.querySelectorAll('[data-zoom]').forEach((b) => b.addEventListener('click', () => { if (!b.dataset.zoom) return; img.src = b.dataset.zoom; lb.hidden = false; }));
      lb.addEventListener('click', close);
      document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
    },

    onOpen(root) {
      // isi sampul memudar → tujuh jarik meluncur & berganti bertumpuk → tumpukan turun jadi alas bokor
      // → kendi miring menuangkan air bertabur kelopak kembang setaman → "Sugeng Rawuh" + nama → undangan terbuka
      const cover = root.querySelector('#cover');
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) { cover.classList.add('is-gone'); return Promise.resolve(); }
      cover.classList.add('is-opening');
      return new Promise((ok) => {
        setTimeout(() => cover.classList.add('is-leaving'), 6000);
        setTimeout(() => cover.classList.add('is-reveal'), 6300);
        setTimeout(() => { if (!document.body.classList.contains('u-slide')) cover.classList.add('is-gone'); ok(); }, 6700);
      });
    },
  };
})();
