/* Tema 53 — Dunia Laut (Ulang Tahun Anak)
 * Pesta ulang tahun di bawah laut: air toska yang makin dalam menjadi biru samudra, berkas cahaya matahari,
 * gelembung, karang & rumput laut. Hewan laut kartun orisinal digambar sendiri dengan SVG di file ini
 * (bukan tokoh berlisensi): paus kecil bertopi pesta, gurita bertopi pesta, ikan oranye bergaris putih,
 * penyu, kepiting & bintang laut. Peti harta karun berisi kado, kue berlilin di atas piring kerang,
 * angka usia di atas bintang laut.
 * Sampul: "Pesta Ulang Tahun", paus kecil menyemburkan air di atas pasir, peti harta & gurita, bintang laut usia.
 * "Buka Undangan": isi sampul tenggelam, gelembung naik, gelombang air menyapu dari bawah menutupi layar,
 * paus kecil & "Ayo Menyelam!" muncul, lalu gelombang terus naik membuka halaman pertama.
 *
 * Kolom Sheets:
 *   anak_nama · anak_panggilan · anak_usia (angka, mis. "7" → "Ulang Tahun ke-7"; kosong → angka disembunyikan)
 *   anak_keterangan (mis. "Putri pertama") · anak_arti · anak_foto · anak_lahir (opsional, kosong → baris disembunyikan)
 *   pria_* = Ayah · wanita_* = Ibu · foto_sampul = foto si kecil (opsional, kosong → ilustrasi paus)
 *   foto_berdua = foto keluarga (opsional) · akad_* = acara utama (bawaan "Pesta Ulang Tahun")
 *   resepsi_* = acara kedua (bawaan "Tiup Lilin & Potong Kue") · kutipan = harapan (opsional) · jamuan · cerita · galeri
 *   rekening / alamat_kado = Kado untuk Si Kecil (hanya tampil bila diisi) · zona_waktu = WIB / WITA / WIT
 */
(function () {
  const svg = (p, vb = '0 0 24 24') => `<svg viewBox="${vb}" aria-hidden="true">${p}</svg>`;
  const I = {
    pin: svg('<path d="M12 21s-6.5-6.2-6.5-11a6.5 6.5 0 0 1 13 0c0 4.8-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.3"/>'),
    cal: svg('<rect x="3.5" y="5" width="17" height="15" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/>'),
    send: svg('<path d="M4 12l16-8-6 16-3-6z"/><path d="M11 14l9-10"/>'),
    cake: svg('<path d="M4 20.5h16M5 20.5v-7a1.5 1.5 0 0 1 1.5-1.5h11a1.5 1.5 0 0 1 1.5 1.5v7"/><path d="M5 15.5c1.2 1 2.3 1 3.5 0s2.3-1 3.5 0 2.3 1 3.5 0 2.3-1 3.5 0"/><path d="M12 12V8.5"/><path d="M12 3.5c1 1.2 1.4 2 1.4 2.7a1.4 1.4 0 0 1-2.8 0c0-.7.4-1.5 1.4-2.7z"/>'),
    note: svg('<path fill="currentColor" stroke="none" d="M12 3v10.55A4 4 0 1 0 14 17V7h4V3z"/>'),
    fish: svg('<path d="M3 12c2.6-4 6-5.6 9.4-5.6 3.6 0 6.2 2.4 7.4 5.6-1.2 3.2-3.8 5.6-7.4 5.6C9 17.6 5.6 16 3 12z"/><path d="M19.8 12 23 8.4v7.2z"/><circle cx="8.2" cy="11" r="1.1" fill="currentColor" stroke="none"/>'),
    shell: svg('<path d="M12 3.5c-5 0-8.6 4.2-8.6 8.8 0 2.4 1 4.4 2.6 5.8h12c1.6-1.4 2.6-3.4 2.6-5.8 0-4.6-3.6-8.8-8.6-8.8z"/><path d="M12 3.6v14.4M7.4 5.2 9.6 18M16.6 5.2 14.4 18M4.6 9.4 7 18M19.4 9.4 17 18M8.4 18.1 10 21h4l1.6-2.9"/>'),
    bubble: svg('<circle cx="10" cy="13" r="7"/><circle cx="18.5" cy="6" r="3"/><path d="M6.8 10.2a4 4 0 0 1 3-2.2"/>'),
    gift: svg('<rect x="3.5" y="8.5" width="17" height="4" rx="1"/><path d="M5 12.5v8h14v-8M12 8.5v12"/><path d="M12 8.5C10 4 6.5 4.5 7 7c.3 1.4 2.6 1.5 5 1.5zM12 8.5c2-4.5 5.5-4 5-1.5-.3 1.4-2.6 1.5-5 1.5z"/>'),
  };

  const f1 = (n) => n.toFixed(1);

  // titik-titik sudut bintang (n sudut, jari-jari luar R & dalam r)
  const starPts = (R, r, n = 5) => Array.from({ length: n * 2 }, (_, i) => {
    const a = (Math.PI / n) * i - Math.PI / 2, d = i % 2 ? r : R;
    return `${f1(Math.cos(a) * d)},${f1(Math.sin(a) * d)}`;
  }).join(' ');

  // bintang laut (pusat 0,0; R ≈ 50) — sudut membulat lewat garis tepi tebal berwarna sama
  const STAR_G = (cls = '') => `<g class="dl-star ${cls}">
      <polygon class="dl-star__b" points="${starPts(46, 22)}"/>
      <polygon class="dl-star__l" points="${starPts(26, 13)}"/>
      ${[0, 1, 2, 3, 4].map((k) => { const a = (Math.PI * 2 * k) / 5 - Math.PI / 2; return [30, 40].map((d) => `<circle class="dl-star__dot" cx="${f1(Math.cos(a) * d)}" cy="${f1(Math.sin(a) * d)}" r="${d > 35 ? 2.2 : 2.8}"/>`).join(''); }).join('')}
    </g>`;

  // topi pesta kecil (alas di 0,0)
  const HAT = (x, y, rot, tone = 'y') => `<g class="dl-hat dl-hat--${tone}" transform="translate(${x} ${y}) rotate(${rot})">
      <path class="dl-hat__cone" d="M-17 1L17 1L2 -36Z"/>
      <circle class="dl-hat__dot" cx="-5" cy="-8" r="2.6"/><circle class="dl-hat__dot" cx="7" cy="-12" r="2.4"/><circle class="dl-hat__dot" cx="1" cy="-23" r="2.2"/><circle class="dl-hat__dot" cx="-9" cy="-1" r="2"/><circle class="dl-hat__dot" cx="11" cy="-2" r="2"/>
      <path class="dl-hat__trim" d="M-18 2Q0 -3 18 2"/>
      <circle class="dl-hat__pom" cx="2" cy="-37" r="5.5"/>
    </g>`;

  // Paus kecil (viewBox 0 0 200 150): ekor terangkat, perut bergaris, semburan air & topi pesta
  const WHALE_G = (hat = true) => `<g class="dl-whale">
      <g class="dl-spout"><path d="M104 40Q100 22 88 14"/><path d="M104 40V8"/><path d="M104 40Q108 22 120 14"/>
        <circle cx="86" cy="11" r="3.6"/><circle cx="104" cy="4" r="3.6"/><circle cx="122" cy="11" r="3.6"/><circle cx="94" cy="2" r="2.2"/><circle cx="115" cy="0" r="2.2"/></g>
      <g class="dl-wh-tail">
        <path class="dl-wh-stalk" d="M60 112Q32 104 29 68"/>
        <ellipse class="dl-wh-b" cx="18" cy="57" rx="16" ry="8" transform="rotate(40 18 57)"/>
        <ellipse class="dl-wh-b" cx="40" cy="55" rx="16" ry="8" transform="rotate(-50 40 55)"/>
      </g>
      <path class="dl-wh-b" d="M40 104C40 62 74 38 114 38C158 38 188 66 188 100C188 128 160 142 120 142C84 142 46 134 40 104Z"/>
      <path class="dl-wh-d" d="M40 104C48 130 84 142 120 142C150 142 170 134 181 121C148 134 92 132 40 104Z"/>
      <path class="dl-wh-belly" d="M98 121Q142 138 185 108Q184 132 148 140Q114 145 98 121Z"/>
      <path class="dl-wh-groove" d="M114 130Q144 136 170 124M124 137Q150 140 172 131"/>
      <path class="dl-wh-fin" d="M98 114Q86 136 104 148Q116 140 112 118Z"/>
      <circle class="dl-wh-spot" cx="76" cy="74" r="5"/><circle class="dl-wh-spot" cx="90" cy="62" r="3.6"/><circle class="dl-wh-spot" cx="66" cy="90" r="3.2"/>
      <path class="dl-gloss" d="M92 50Q112 43 134 46"/>
      <circle class="dl-eye" cx="152" cy="88" r="7"/><circle class="dl-glint" cx="154.5" cy="85.2" r="2.5"/>
      <ellipse class="dl-cheek" cx="168" cy="104" rx="7" ry="4.5"/>
      <path class="dl-smile" d="M146 107Q160 119 177 106"/>
      ${hat ? HAT(150, 44, 16, 'c') : ''}
    </g>`;
  const WHALE = (cls) => `<svg class="dl-art ${cls || ''}" viewBox="-4 -14 200 166" aria-hidden="true">${WHALE_G()}</svg>`;

  // Gurita bertopi pesta (viewBox 0 0 160 180)
  const TENT = [
    'M48 96Q22 104 22 128Q22 146 7 148', 'M60 104Q42 124 50 146Q56 162 40 168', 'M74 108Q66 134 76 154Q82 168 70 176',
    'M86 108Q94 134 84 154Q78 168 90 176', 'M100 104Q118 124 110 146Q104 162 120 168', 'M112 96Q138 104 138 128Q138 146 153 148',
  ];
  const OCTO_G = (hat = true) => `<g class="dl-octo">
      <g class="dl-oc-legs">${TENT.map((p, i) => `<path class="dl-oc-leg" style="animation-delay:-${(i * 0.3).toFixed(1)}s" d="${p}"/>`).join('')}</g>
      <g class="dl-oc-suck"><circle cx="24" cy="130" r="2.6"/><circle cx="26" cy="140" r="2.2"/><circle cx="50" cy="146" r="2.6"/><circle cx="52" cy="156" r="2.2"/><circle cx="76" cy="152" r="2.6"/><circle cx="84" cy="152" r="2.6"/><circle cx="110" cy="146" r="2.6"/><circle cx="108" cy="156" r="2.2"/><circle cx="136" cy="130" r="2.6"/><circle cx="134" cy="140" r="2.2"/></g>
      <ellipse class="dl-oc-b" cx="80" cy="66" rx="50" ry="48"/>
      <path class="dl-oc-d" d="M126 82Q116 112 80 114Q48 114 34 92Q62 108 96 102Q118 96 126 82Z"/>
      <circle class="dl-oc-spot" cx="62" cy="34" r="6"/><circle class="dl-oc-spot" cx="104" cy="40" r="4.4"/><circle class="dl-oc-spot" cx="46" cy="52" r="3.4"/><circle class="dl-oc-spot" cx="116" cy="58" r="3"/>
      <path class="dl-gloss" d="M50 40Q58 26 74 22"/>
      <ellipse class="dl-eye-w" cx="64" cy="74" rx="11" ry="13"/><ellipse class="dl-eye-w" cx="96" cy="74" rx="11" ry="13"/>
      <circle class="dl-eye" cx="66" cy="76" r="6.4"/><circle class="dl-eye" cx="98" cy="76" r="6.4"/>
      <circle class="dl-glint" cx="68.5" cy="73" r="2.4"/><circle class="dl-glint" cx="100.5" cy="73" r="2.4"/>
      <ellipse class="dl-cheek" cx="50" cy="92" rx="7" ry="4.4"/><ellipse class="dl-cheek" cx="110" cy="92" rx="7" ry="4.4"/>
      <path class="dl-smile" d="M70 95Q80 105 90 95"/>
      ${hat ? HAT(82, 22, -10, 'y') : ''}
    </g>`;
  const OCTO = (cls) => `<svg class="dl-art ${cls || ''}" viewBox="0 -20 160 200" aria-hidden="true">${OCTO_G()}</svg>`;

  // ikan oranye bergaris putih (viewBox 0 0 80 50, menghadap kiri)
  const FISH_G = (tone = 'o') => `<g class="dl-fish dl-fish--${tone}">
      <path class="dl-fi-fin" d="M64 25L80 11Q75 25 80 39Z"/>
      <path class="dl-fi-fin" d="M36 10Q46 -1 58 11Z"/><path class="dl-fi-fin" d="M40 40Q48 49 56 39Z"/>
      <ellipse class="dl-fi-b" cx="42" cy="25" rx="26" ry="17"/>
      <ellipse class="dl-fi-band" cx="33" cy="25" rx="4.6" ry="15.2"/><ellipse class="dl-fi-band" cx="52" cy="25" rx="4" ry="15"/>
      <circle class="dl-eye-w" cx="24" cy="21" r="5.4"/><circle class="dl-eye" cx="23" cy="21" r="3"/><circle class="dl-glint" cx="22" cy="19.8" r="1.1"/>
      <path class="dl-smile dl-smile--s" d="M17 29Q20 31 23 29"/>
    </g>`;

  // penyu (viewBox 0 0 130 90, menghadap kanan)
  const TURTLE_G = `<g class="dl-turtle">
      <ellipse class="dl-tu-skin" cx="30" cy="64" rx="15" ry="6.5" transform="rotate(-28 30 64)"/>
      <ellipse class="dl-tu-skin" cx="98" cy="66" rx="19" ry="7.5" transform="rotate(32 98 66)"/>
      <circle class="dl-tu-skin" cx="116" cy="46" r="14"/>
      <path class="dl-tu-shell" d="M20 58Q22 16 64 14Q106 16 108 58Z"/>
      <path class="dl-tu-hex" d="M52 30L76 30L84 44L76 56L52 56L44 44Z"/>
      <path class="dl-tu-line" d="M52 30L44 19M76 30L84 19M84 44L104 44M44 44L24 44M52 56L48 58M76 56L80 58"/>
      <path class="dl-tu-rim" d="M18 58H110"/>
      <circle class="dl-eye" cx="121" cy="42" r="3.4"/><circle class="dl-glint" cx="122" cy="40.8" r="1.2"/>
      <path class="dl-smile dl-smile--s" d="M118 51Q123 54 127 50"/>
    </g>`;

  // kepiting (viewBox 0 0 110 80)
  const CRAB_G = `<g class="dl-crab">
      <path class="dl-cr-leg" d="M30 56L14 62M30 62L16 72M34 66L24 78M80 56L96 62M80 62L94 72M76 66L86 78"/>
      <path class="dl-cr-arm" d="M32 50Q16 46 16 30M78 50Q94 46 94 30"/>
      <ellipse class="dl-cr-b" cx="14" cy="22" rx="9" ry="12" transform="rotate(-24 14 22)"/><ellipse class="dl-cr-b" cx="24" cy="20" rx="6" ry="10" transform="rotate(22 24 20)"/>
      <ellipse class="dl-cr-b" cx="96" cy="22" rx="9" ry="12" transform="rotate(24 96 22)"/><ellipse class="dl-cr-b" cx="86" cy="20" rx="6" ry="10" transform="rotate(-22 86 20)"/>
      <path class="dl-cr-arm" d="M46 40L42 24M64 40L68 24"/>
      <ellipse class="dl-cr-b" cx="55" cy="54" rx="30" ry="20"/>
      <path class="dl-cr-d" d="M27 58Q55 80 83 58Q80 72 55 74Q30 72 27 58Z"/>
      <circle class="dl-eye-w" cx="42" cy="20" r="7"/><circle class="dl-eye-w" cx="68" cy="20" r="7"/>
      <circle class="dl-eye" cx="43" cy="21" r="3.8"/><circle class="dl-eye" cx="69" cy="21" r="3.8"/>
      <circle class="dl-glint" cx="44.3" cy="19.6" r="1.3"/><circle class="dl-glint" cx="70.3" cy="19.6" r="1.3"/>
      <ellipse class="dl-cheek" cx="40" cy="58" rx="5" ry="3"/><ellipse class="dl-cheek" cx="70" cy="58" rx="5" ry="3"/>
      <path class="dl-smile dl-smile--s" d="M48 56Q55 63 62 56"/>
    </g>`;

  // peti harta karun berisi kado (viewBox 0 0 150 130)
  const CHEST_G = `<g class="dl-chest">
      <path class="dl-ch-lid" d="M22 54Q22 14 75 10Q128 14 128 54Z"/>
      <path class="dl-ch-lidin" d="M30 54Q32 22 75 18Q118 22 120 54Z"/>
      <path class="dl-ch-band" d="M40 50Q40 22 50 16M110 50Q110 22 100 16"/>
      <circle class="dl-ch-coin" cx="36" cy="50" r="7"/><circle class="dl-ch-coin" cx="114" cy="48" r="7"/><circle class="dl-ch-coin" cx="124" cy="52" r="6"/>
      <rect class="dl-ch-g1" x="34" y="26" width="34" height="30" rx="4"/><path class="dl-ch-rib1" d="M51 26V56M34 40H68"/>
      <rect class="dl-ch-g2" x="72" y="18" width="40" height="38" rx="4"/><path class="dl-ch-rib2" d="M92 18V56M72 35H112"/>
      <path class="dl-ch-bow" d="M92 18Q80 6 84 2Q90 0 92 18Q94 0 100 2Q104 6 92 18Z"/>
      <g class="dl-ch-pearl"><circle cx="58" cy="56" r="4.4"/><circle cx="66" cy="57" r="4.4"/><circle cx="74" cy="57" r="4.4"/><circle cx="82" cy="57" r="4.4"/></g>
      <rect class="dl-ch-base" x="18" y="58" width="114" height="58" rx="9"/>
      <path class="dl-ch-plank" d="M24 78H126M24 98H126"/>
      <rect class="dl-ch-rim" x="13" y="50" width="124" height="13" rx="6"/>
      <rect class="dl-ch-rim" x="30" y="58" width="10" height="58" rx="3"/><rect class="dl-ch-rim" x="110" y="58" width="10" height="58" rx="3"/>
      <rect class="dl-ch-lock" x="63" y="64" width="24" height="26" rx="6"/><path class="dl-ch-key" d="M75 72a3.4 3.4 0 1 1 0 .1ZM75 75V83"/>
      <path class="dl-spark" d="M10 30l2.4 5.6L18 38l-5.6 2.4L10 46l-2.4-5.6L2 38l5.6-2.4ZM140 18l2 4.6 4.6 2-4.6 2-2 4.6-2-4.6-4.6-2 4.6-2Z"/>
    </g>`;

  // kue ulang tahun 2 tingkat di atas piring kerang, jumlah lilin = usia (1–9; selain itu 3 lilin)
  const shellPlate = () => {
    const n = 9, x0 = 6, x1 = 164, y = 146;
    let d = `M${x0} ${y}Q85 124 ${x1} ${y}`;
    const ridges = [];
    for (let i = n; i > 0; i--) {
      const xa = x0 + ((x1 - x0) * i) / n, xb = x0 + ((x1 - x0) * (i - 1)) / n;
      const ya = y + 9 * Math.sin((Math.PI * i) / n), yb = y + 9 * Math.sin((Math.PI * (i - 1)) / n);
      const xm = (xa + xb) / 2, ym = Math.max(ya, yb) + 9;
      d += `Q${f1(xm)} ${f1(ym)} ${f1(xb)} ${f1(yb)}`;
      if (i < n) ridges.push(`M85 136L${f1(xa)} ${f1(ya)}`);
    }
    return `<path class="dl-plate" d="${d}Z"/><path class="dl-plate-r" d="${ridges.join('')}"/>`;
  };
  const CAKE = (age) => {
    const n = age >= 1 && age <= 9 ? age : 3;
    const xs = Array.from({ length: n }, (_, i) => (n === 1 ? 85 : 54 + (62 * i) / (n - 1)));
    return `<g class="dl-cake">
      ${shellPlate()}
      <rect class="dl-tier1" x="22" y="90" width="126" height="50" rx="12"/>
      <path class="dl-drip" d="M22 102Q22 90 34 90H136Q148 90 148 102V106Q141 114 134 106Q127 116 119 106Q111 114 103 106Q95 116 87 106Q79 114 71 106Q63 116 55 106Q47 114 39 106Q31 116 22 106Z"/>
      <g class="dl-cdots"><circle cx="38" cy="126" r="3.6"/><circle cx="62" cy="130" r="3.6"/><circle cx="86" cy="125" r="3.6"/><circle cx="110" cy="130" r="3.6"/><circle cx="132" cy="125" r="3.6"/></g>
      <path class="dl-cwave" d="M30 120Q38 114 46 120T62 120T78 120T94 120T110 120T126 120T142 120"/>
      <rect class="dl-tier2" x="44" y="54" width="82" height="38" rx="10"/>
      <path class="dl-drip dl-drip--2" d="M44 64Q44 54 54 54H116Q126 54 126 64V67Q120 74 114 67Q107 77 100 67Q93 75 86 67Q79 77 72 67Q65 75 58 67Q51 75 44 67Z"/>
      <g transform="translate(108 82) scale(.16) rotate(14)">${STAR_G('dl-star--cake')}</g>
      ${xs.map((x, i) => `<g class="dl-candle"><rect class="dl-candle__s dl-candle--${i % 3}" x="${f1(x - 3)}" y="34" width="6" height="21" rx="2.5"/><path class="dl-flame" style="animation-delay:-${(i * 0.23).toFixed(2)}s" d="M${f1(x)} 18C${f1(x + 4.4)} 24 ${f1(x + 4.4)} 29 ${f1(x)} 31C${f1(x - 4.4)} 29 ${f1(x - 4.4)} 24 ${f1(x)} 18Z"/></g>`).join('')}
    </g>`;
  };

  // rumput laut & karang (hiasan tepi)
  const SEAWEED = (cls) => `<svg class="dl-weed ${cls}" viewBox="0 0 90 220" aria-hidden="true">
      <path class="dl-weed--a" d="M24 220C6 186 38 160 20 124C6 92 32 66 22 26C40 56 22 90 36 120C52 156 24 184 40 220Z"/>
      <path class="dl-weed--b" d="M48 220C34 192 62 170 50 140C40 116 60 96 56 66C70 92 56 116 64 138C76 168 54 194 64 220Z"/>
      <path class="dl-weed--c" d="M66 220C58 200 80 186 72 164C66 150 80 136 80 118C88 138 80 152 84 166C90 186 76 202 80 220Z"/>
    </svg>`;
  const CORAL = (cls) => `<svg class="dl-coral ${cls}" viewBox="0 0 120 120" aria-hidden="true">
      <path class="dl-coral__a" d="M44 122V86Q44 66 28 54V34M44 90Q58 76 62 56V38M28 64Q14 60 12 44M62 64Q76 62 80 48"/>
      <path class="dl-coral__b" d="M92 122V96Q92 84 102 74V60M92 100Q82 92 80 80"/>
      <ellipse class="dl-coral__c" cx="20" cy="112" rx="20" ry="14"/>
      <path class="dl-coral__cl" d="M6 110Q12 102 20 108T34 106M8 118Q16 112 24 116T36 114"/>
    </svg>`;
  // pasir dasar laut
  const SAND = (cls, h = 40) => `<svg class="dl-sand ${cls}" viewBox="0 0 400 ${h}" preserveAspectRatio="none" aria-hidden="true"><path d="M0 ${h * 0.4}Q60 ${h * 0.1} 130 ${h * 0.35}T260 ${h * 0.3}T400 ${h * 0.28}V${h}H0Z"/></svg>`;

  const BUBBLES = (n, cls) => `<div class="dl-bubbles ${cls}" aria-hidden="true">${Array.from({ length: n }, (_, i) =>
    `<i style="--x:${(i * 41 + 9) % 96}%;--b:${(i * 29 + 6) % 92}%;--s:${8 + ((i * 7) % 5) * 5}px;--d:${(5 + (i % 4) * 1.6).toFixed(1)}s;--w:${((i * 0.73) % 5).toFixed(2)}s"></i>`).join('')}</div>`;
  const RAYS = `<div class="dl-rays" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></div>`;

  // bintang laut angka usia
  const AGE = (age, cls, h) => (age ? `<span class="dl-age ${cls}" aria-label="Ulang tahun ke-${h.esc(age)}">
      <svg viewBox="-56 -56 112 112" aria-hidden="true">${STAR_G()}</svg><span class="dl-age__t"><small>ke</small><b>${h.esc(age)}</b><small>tahun</small></span></span>` : '');

  // gelombang untuk animasi buka (lebar 2× layar, digeser ke samping)
  const CREST = (cls) => `<svg class="dl-crest ${cls}" viewBox="0 0 800 60" preserveAspectRatio="none" aria-hidden="true"><path d="M0 30Q50 0 100 30T200 30T300 30T400 30T500 30T600 30T700 30T800 30V60H0Z"/></svg>`;

  window.UndanganTheme = {
    render(d, h) {
      const c = d.child, g = d.groom, b = d.bride, e0 = d.events[0] || {};
      const nick = c.nick || c.name || 'Si Kecil';
      const age = String(c.age || '').trim();
      const ageN = parseInt(age, 10);
      const keAge = age ? `ke-${h.esc(age)}` : '';
      const title = (e) => (!e.title || e.title === 'Akad Nikah' ? 'Pesta Ulang Tahun' : e.title === 'Resepsi' ? 'Tiup Lilin & Potong Kue' : e.title);
      const t = (s) => h.time(s).replace(':', '.');
      const dt0 = h.parseDate(e0.start);
      const bornDate = c.born ? h.date(c.born) : '';
      const parents = [g.name ? `Bapak ${h.esc(g.name)}` : '', b.name ? `Ibu ${h.esc(b.name)}` : ''].filter(Boolean);
      const head = (shot, label, text) => `<header class="dl-head"><small class="dl-tag"${shot ? ` data-shot="${shot}"` : ''}>${label}</small><h2>${text}</h2></header>`;

      const parent = (p, role) => p.name ? `
        <article class="dl-parent dl-card" data-reveal>
          ${p.photo ? `<div class="dl-parent__photo">${h.img(p.photo, p.name)}</div>` : `<span class="dl-parent__ini" aria-hidden="true">${h.esc(p.name.trim()[0] || '')}</span>`}
          <div><small>${role}</small><h3>${role === 'Ayah' ? 'Bapak' : 'Ibu'} ${h.esc(p.name)}</h3>
          ${p.ig ? `<a href="https://instagram.com/${h.esc(p.ig)}" target="_blank" rel="noopener">@${h.esc(p.ig)}</a>` : ''}</div>
        </article>` : '';

      const event = (e, i) => {
        const dt = h.parseDate(e.start);
        return `
        <article class="dl-event dl-card ${i % 2 ? 'dl-event--alt' : ''}" data-reveal>
          <header class="dl-event__head">${i % 2 ? I.cake : I.fish}<h3>${h.esc(title(e))}</h3></header>
          <div class="dl-event__body">
            <div class="dl-event__date">
              <b>${dt ? dt.getDate() : ''}</b>
              <span><em>${h.esc(h.date(e.start).split(',')[0])}</em>${h.esc(h.date(e.start).replace(/^\S+,?\s*\d+\s*/, '') || h.date(e.start))}</span>
            </div>
            <p class="dl-event__time">Pukul ${h.esc(t(e.start))}${e.end ? '–' + h.esc(t(e.end)) : ' – selesai'} ${h.esc(e.tz || 'WIB')}</p>
            <div class="dl-event__place">${I.pin}<div><b>${h.esc(e.place)}</b>${e.address ? `<span>${h.esc(e.address)}</span>` : ''}</div></div>
            <div class="dl-event__btns">
              ${e.maps ? `<a class="dl-btn dl-btn--sm" href="${h.esc(h.mapsUrl(e))}" target="_blank" rel="noopener">${I.pin}<span>Denah Lokasi</span></a>` : ''}
              <a class="dl-btn dl-btn--sm dl-btn--white" href="${h.esc(h.calendarUrl({ ...e, title: title(e) }, d))}" target="_blank" rel="noopener">${I.cal}<span>Simpan Tanggal</span></a>
            </div>
          </div>
        </article>`;
      };

      const cell = (k, label) => `<div><span data-cd="${k}">00</span><small>${label}</small></div>`;
      const gift = (label, main, sub, copy) => `
        <article class="dl-gift dl-card" data-reveal>
          <span class="dl-gift__ic" aria-hidden="true">${I.gift}</span>
          <div><small>${label}</small>${main ? `<b>${main}</b>` : ''}${sub ? `<span>${sub}</span>` : ''}</div>
          <button type="button" class="dl-btn dl-btn--copy" data-copy="${h.esc(copy)}" data-copied="Tersalin!">Salin</button>
        </article>`;

      return `
<!-- Sampul: dunia bawah laut, paus kecil bertopi pesta, peti harta & bintang laut usia -->
<section class="dl-cover" id="cover">
  <div class="dl-c-bg" aria-hidden="true">
    ${RAYS}
    ${SEAWEED('dl-weed--l')}${SEAWEED('dl-weed--r')}
    ${CORAL('dl-coral--l')}${CORAL('dl-coral--r')}
    ${SAND('dl-sand--cover', 60)}
  </div>
  ${BUBBLES(16, 'dl-bubbles--cover')}
  <div class="dl-c-top">
    <small class="dl-chip">Hai! Kamu diundang ke</small>
    <p class="dl-c-title">Pesta Ulang Tahun</p>
  </div>
  <div class="dl-scene">
    <svg class="dl-scene__art" viewBox="0 0 360 300" aria-hidden="true">
      <g class="dl-swim dl-swim--a"><g transform="translate(18 160) scale(.56)">${FISH_G('o')}</g></g>
      <g class="dl-swim dl-swim--b"><g transform="translate(300 104) scale(.42)">${FISH_G('y')}</g></g>
      <g class="dl-swim dl-swim--c"><g transform="translate(282 30) scale(.56)">${TURTLE_G}</g></g>
      <defs><linearGradient id="dl-fade-a" x1="0" y1="0" x2="0" y2="1"><stop offset=".35" stop-color="#f4c46b"/><stop offset="1" stop-color="#f4c46b" stop-opacity="0"/></linearGradient><linearGradient id="dl-fade-b" x1="0" y1="0" x2="0" y2="1"><stop offset=".3" stop-color="#ffdc8f"/><stop offset="1" stop-color="#ffdc8f" stop-opacity="0"/></linearGradient></defs>
      <path fill="url(#dl-fade-a)" d="M-60 312V258Q40 236 150 250Q260 262 420 238V312Z"/>
      <path fill="url(#dl-fade-b)" d="M-60 316V272Q60 254 180 266Q290 276 420 258V316Z"/>
      <g transform="translate(-2 192) scale(.62)">${CHEST_G}</g>
      <g transform="translate(250 154) scale(.66)">${OCTO_G()}</g>
      <g transform="translate(150 250) scale(.44)">${CRAB_G}</g>
      <g transform="translate(118 284) scale(.16) rotate(-18)">${STAR_G('dl-star--sm')}</g>
      ${d.cover ? '' : `<g class="dl-bob"><g transform="translate(70 34) scale(1.08)">${WHALE_G()}</g></g>`}
    </svg>
    ${d.cover ? `<div class="dl-scene__photo">${h.img(d.cover, 'Foto ' + nick)}</div>` : ''}
    ${AGE(age, 'dl-age--cover', h)}
  </div>
  <div class="dl-c-name${nick.length > 10 ? ' is-xlong' : nick.length > 7 ? ' is-long' : ''}">
    <h1>${h.esc(nick)}</h1>
    ${c.name && c.name !== nick ? `<p>${h.esc(c.name)}</p>` : ''}
  </div>
  <div class="dl-guest"><small>Kepada Yth.</small><b>${h.esc(h.guest || 'Bapak/Ibu/Saudara/i')}</b></div>
  ${dt0 ? `<p class="dl-c-date">${h.esc(h.date(e0.start))}</p>` : ''}
  <div class="dl-c-actions">
    <button type="button" class="dl-btn dl-btn--big" data-open>${I.bubble}<span>Buka Undangan</span></button>
  </div>
  <div class="dl-dive" aria-hidden="true">
    ${BUBBLES(22, 'dl-bubbles--burst')}
    <div class="dl-dive__water">
      ${CREST('dl-crest--top')}${CREST('dl-crest--bot')}
      <div class="dl-dive__mid">
        <svg class="dl-dive__whale" viewBox="-4 -14 200 166">${WHALE_G()}</svg>
        <p class="dl-dive__say">Ayo Menyelam!</p>
      </div>
    </div>
  </div>
</section>

<main id="main">
  <!-- 1. Sapaan + profil si kecil -->
  <section class="dl-sec dl-sec--shallow dl-kid" data-shot="couple">
    <p class="dl-hello" data-reveal>Hai, <span>Teman-teman!</span></p>
    <p class="dl-lead" data-reveal>Dengan penuh sukacita, kami mengundang Bapak/Ibu/Saudara/i beserta teman-teman kecil untuk ikut menyelam dan bergembira di pesta ulang tahun ${keAge ? keAge + ' ' : ''}buah hati kami:</p>
    <article class="dl-kid-card dl-card" data-reveal>
      ${age ? `<p class="dl-ribbon"><span>Ulang Tahun ${keAge}</span></p>` : ''}
      <div class="dl-kid-card__art">
        <div class="dl-port">${c.photo ? `<div class="dl-port__photo">${h.img(c.photo, 'Foto ' + nick)}</div>` : `<div class="dl-port__sea">${OCTO('dl-port__octo')}</div>`}</div>
        ${AGE(age, 'dl-age--card', h)}
      </div>
      <h3 class="dl-kid-card__name">${h.esc(c.name || nick)}</h3>
      ${c.nick && c.name && c.nick !== c.name ? `<p class="dl-kid-card__nick">Panggil aku <b>${h.esc(c.nick)}</b></p>` : ''}
      ${c.info ? `<p class="dl-kid-card__info">${h.esc(c.info)}</p>` : ''}
      ${bornDate ? `<p class="dl-kid-card__born">${I.cake}<span>Lahir ${h.esc(bornDate)}</span></p>` : ''}
      ${parents.length ? `<div class="dl-kid-card__parents"><small>Buah hati dari</small><p>${parents.join(' <i>&amp;</i> ')}</p></div>` : ''}
    </article>
    ${c.meaning ? `<figure class="dl-meaning" data-reveal><span class="dl-meaning__ic" aria-hidden="true">${I.shell}</span><small>Arti Nama</small><p>${h.esc(c.meaning)}</p></figure>` : ''}
  </section>

  ${d.couplephoto && d.couplephoto !== d.cover && parents.length ? `
  <!-- 2. Keluarga (bila ada foto keluarga) -->
  <section class="dl-sec dl-sec--sand dl-family">
    ${head('', 'Keluarga Kecil Kami', 'Ayah &amp; Bunda')}
    <div class="dl-family__photo" data-reveal>${h.img(d.couplephoto, 'Foto keluarga')}</div>
    <div class="dl-parents">${parent(g, 'Ayah')}${parent(b, 'Ibu')}</div>
  </section>` : ''}

  ${d.quote ? `
  <!-- 3. Harapan (hanya bila kutipan diisi) -->
  <section class="dl-sec dl-sec--coral dl-wish-sec">
    ${head('', 'Harapan Kami', 'Untukmu, Si Kecil')}
    <figure class="dl-quote" data-reveal>
      <blockquote>${h.esc(d.quote)}</blockquote>${d.quoteSource ? `<figcaption>${h.esc(d.quoteSource)}</figcaption>` : ''}
    </figure>
  </section>` : ''}

  <!-- 4. Acara, lokasi & hitung mundur -->
  <section class="dl-sec dl-sec--deep dl-events">
    ${BUBBLES(10, 'dl-bubbles--sec')}
    ${head('events', 'Waktu &amp; Tempat', 'Jadwal Pesta')}
    ${d.events.map(event).join('')}
    ${e0.start ? `<div class="dl-count-wrap" data-shot="countdown" data-reveal><p class="dl-count-title">Menuju hari pesta</p><div class="dl-count" data-countdown="${h.esc(e0.start)}">${cell('d', 'Hari')}${cell('h', 'Jam')}${cell('m', 'Menit')}${cell('s', 'Detik')}</div></div>` : ''}
  </section>

  ${d.dishes.length ? `
  <section class="dl-sec dl-sec--sand dl-menu">
    ${head('', 'Jamuan Pesta', 'Menu Seru Hari Ini')}
    <article class="dl-dishes dl-card" data-reveal>
      <svg class="dl-dishes__cake" viewBox="0 0 170 170" aria-hidden="true">${CAKE(ageN)}</svg>
      <ul>${d.dishes.map((x) => `<li>${I.fish}<span>${h.esc(x)}</span></li>`).join('')}</ul>
      <p>Ayo makan kue bersama dan rayakan hari spesial ${h.esc(nick)}!</p>
    </article>
  </section>` : ''}

  ${d.story.length ? `
  <section class="dl-sec dl-sec--shallow">
    ${head('story', 'Jejak Gelembung', 'Petualangan Si Kecil')}
    <ol class="dl-story">${d.story.map((s, i) => `
      <li class="dl-card" data-reveal><span class="dl-story__no" aria-hidden="true">${i + 1}</span><small>${h.esc(s.date)}</small><h3>${h.esc(s.title)}</h3><p>${h.esc(s.text)}</p></li>`).join('')}
    </ol>
  </section>` : ''}

  ${d.gallery.length ? `
  <section class="dl-sec dl-sec--coral">
    ${head('gallery', 'Galeri', 'Momen Si Kecil')}
    <div class="dl-gallery">${d.gallery.map((u, i) => `
      <button class="dl-shot" data-reveal data-zoom="${h.esc(u)}" aria-label="Perbesar foto ${i + 1}">${h.img(u, 'Foto ' + (i + 1))}</button>`).join('')}
    </div>
  </section>` : ''}

  <section class="dl-sec dl-sec--teal" id="dl-rsvp">
    ${BUBBLES(8, 'dl-bubbles--sec')}
    ${head('rsvp', 'Kehadiran', 'Konfirmasi Kehadiran')}
    <form class="dl-form dl-card" data-rsvp data-reveal>
      <label>Nama<input name="nama" maxlength="60" required autocomplete="name"></label>
      <fieldset class="dl-choice"><legend>Kehadiran</legend>
        <label><input type="radio" name="hadir" value="Hadir" checked><span>Hadir</span></label>
        <label><input type="radio" name="hadir" value="Tidak Hadir"><span>Tidak Hadir</span></label>
        <label><input type="radio" name="hadir" value="Masih Ragu"><span>Ragu</span></label>
      </fieldset>
      <label>Jumlah Tamu<select name="jumlah"><option>1</option><option>2</option><option>3</option><option>4</option><option>5</option></select></label>
      <label>Ucapan &amp; Doa<textarea name="ucapan" rows="3" maxlength="500" placeholder="Tulis ucapan selamat ulang tahun untuk ${h.esc(nick)}"></textarea></label>
      <button type="submit" class="dl-btn">${I.send}<span>Kirim</span></button>
      <p class="dl-form__done" data-rsvp-done hidden>Terima kasih! Sampai jumpa di pesta ${h.esc(nick)}!</p>
    </form>
  </section>

  ${d.gifts.length || d.giftAddress ? `
  <section class="dl-sec dl-sec--sand dl-gifts">
    ${head('gift', 'Tanda Kasih', 'Kado untuk Si Kecil')}
    <svg class="dl-gifts__chest" viewBox="0 -4 150 124" aria-hidden="true" data-reveal>${CHEST_G}</svg>
    <p class="dl-lead" data-reveal>Kehadiran dan doa Anda adalah kado terindah bagi ${h.esc(nick)}. Bila ingin memberikan tanda kasih, dapat melalui:</p>
    ${d.gifts.map((x) => gift(h.esc(x.bank), `<span class="dl-num">${h.esc(x.number)}</span>`, x.name ? 'a.n. ' + h.esc(x.name) : '', x.number)).join('')}
    ${d.giftAddress ? gift('Kirim Kado', '', h.esc(d.giftAddress), d.giftAddress) : ''}
  </section>` : ''}

  <section class="dl-sec dl-sec--deep dl-wishes-sec">
    ${BUBBLES(10, 'dl-bubbles--sec')}
    ${head('wishes', 'Dari Teman &amp; Keluarga', 'Ucapan &amp; Doa')}
    <div class="dl-wishes" data-wishes></div>
  </section>

  <footer class="dl-footer">
    ${RAYS}
    ${BUBBLES(8, 'dl-bubbles--sec')}
    <div class="dl-footer__art">
      <svg viewBox="0 0 340 250" aria-hidden="true">
        <g class="dl-bob"><g transform="translate(150 -4) scale(.62)">${WHALE_G()}</g></g>
        <g class="dl-swim dl-swim--a"><g transform="translate(40 54) scale(.5)">${FISH_G('o')}</g></g>
        <path class="dl-mound dl-mound--b" d="M-80 900V196Q30 176 150 190Q260 202 420 178V900Z"/>
        <path class="dl-mound" d="M-80 900V214Q60 196 180 208Q290 218 420 198V900Z"/>
        <g transform="translate(2 132) scale(.6)">${CHEST_G}</g>
        <g transform="translate(102 96) scale(.82)">${CAKE(ageN)}</g>
        <g transform="translate(254 116) scale(.56)">${OCTO_G()}</g>
        <g transform="translate(244 224) scale(.15) rotate(12)">${STAR_G('dl-star--sm')}</g>
      </svg>
    </div>
    <p class="dl-footer__say">Sampai jumpa di pesta!</p>
    <p class="dl-closing dl-card" data-reveal>Merupakan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i dan teman-teman berkenan hadir, bermain bersama, dan memberikan doa terbaik untuk ${h.esc(nick)}.</p>
    <small class="dl-chip">Kami yang berbahagia</small>
    ${parents.length ? `<p class="dl-footer__host">${parents.join(' &amp; ')}</p>` : ''}
    <p class="dl-footer__nick">beserta ${h.esc(nick)}${age ? ` yang berulang tahun ${keAge}` : ''}</p>
    ${d.photoCredit ? `<small class="dl-footer__fine">Foto: ${h.esc(d.photoCredit)}</small>` : ''}
    ${h.brand ? `<small class="dl-footer__fine">Undangan digital oleh ${h.esc(h.brand)}</small>` : ''}
  </footer>
</main>

<div class="dl-lightbox" hidden><button class="dl-lightbox__close" aria-label="Tutup">×</button><img alt=""></div>
<button class="dl-music" data-music aria-label="Putar/hentikan musik">${I.note}</button>`;
    },

    renderWish(w, h) {
      return `<article class="dl-wish"><span class="dl-wish__ic" aria-hidden="true">${I.shell}</span><div><header><b>${h.esc(w.nama)}</b>${w.kehadiran ? `<span>${h.esc(w.kehadiran)}</span>` : ''}</header><p>${h.esc(w.ucapan)}</p></div></article>`;
    },

    mount(root) {
      const lb = root.querySelector('.dl-lightbox'), img = lb.querySelector('img');
      const close = () => { lb.hidden = true; img.src = ''; };
      root.querySelectorAll('[data-zoom]').forEach((b) => b.addEventListener('click', () => { if (!b.dataset.zoom) return; img.src = b.dataset.zoom; lb.hidden = false; }));
      lb.addEventListener('click', close);
      document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
    },

    onOpen(root) {
      // isi sampul tenggelam & gelembung naik → gelombang menyapu dari bawah menutupi layar →
      // paus kecil & "Ayo Menyelam!" muncul → gelombang terus naik membuka halaman pertama
      const cover = root.querySelector('#cover');
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) { cover.classList.add('is-gone'); return Promise.resolve(); }
      cover.classList.add('is-opening');
      return new Promise((ok) => {
        setTimeout(() => cover.classList.add('is-dived'), 1050);
        setTimeout(() => cover.classList.add('is-entering'), 2150);
        setTimeout(() => { if (!document.body.classList.contains('u-slide')) cover.classList.add('is-gone'); ok(); }, 3000);
      });
    },
  };
})();
