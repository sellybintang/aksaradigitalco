/* Tema 52 — Kereta Pesta (Ulang Tahun Anak)
 * Pesta ulang tahun bergaya kereta mainan kayu: lokomotif uap merah-biru yang lucu menarik gerbong kue berlilin,
 * gerbong kado & balon, dan gerbong angka usia, melaju di atas rel yang berkelok di antara bukit hijau, stasiun kecil,
 * lampu sinyal, kepulan uap, awan & bendera segitiga. Semua ilustrasi digambar orisinal sebagai SVG di file ini.
 * Acara berbentuk karcis kereta ("Stasiun 1", "Stasiun 2"), hitung mundur berupa papan keberangkatan.
 * Sampul: kereta masuk dari kiri lalu berhenti di bawah papan stasiun berangka usia, gelembung "Tuut tuut!".
 * "Buka Undangan": isi sampul memudar, kereta besar melaju masuk sambil berasap, berhenti ("Tuut tuut!"),
 * lalu berangkat lagi dan isi undangan muncul.
 *
 * Untuk keluarga dari agama apa pun: tanpa bismillah / ayat. Bagian kutipan hanya tampil bila kolom `kutipan` diisi.
 *
 * Kolom Sheets (tab ulang tahun):
 *   anak_nama · anak_panggilan · anak_usia (mis. "3" → "Ulang Tahun ke-3", kosong → angka disembunyikan)
 *   anak_keterangan (mis. "Putra kedua") · anak_arti · anak_foto · anak_lahir (biasanya kosong → baris disembunyikan)
 *   pria_* = Ayah · wanita_* = Ibu · foto_sampul = foto si kecil di sampul (opsional, kosong → ilustrasi papan stasiun)
 *   foto_berdua = foto keluarga (opsional) · akad_* = acara utama (bawaan "Pesta Ulang Tahun")
 *   resepsi_* = acara kedua (bawaan "Tiup Lilin & Potong Kue") · kutipan (opsional) · jamuan · cerita · galeri
 *   rekening / alamat_kado = Kado untuk Si Kecil (hanya tampil bila diisi)
 */
(function () {
  const svg = (p, vb = '0 0 24 24') => `<svg viewBox="${vb}" aria-hidden="true">${p}</svg>`;
  const I = {
    pin: svg('<path d="M12 21s-6.5-6.2-6.5-11a6.5 6.5 0 0 1 13 0c0 4.8-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.3"/>'),
    cal: svg('<rect x="3.5" y="5" width="17" height="15" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/>'),
    send: svg('<path d="M4 12l16-8-6 16-3-6z"/><path d="M11 14l9-10"/>'),
    clock: svg('<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>'),
    star: svg('<path d="M12 2.8l2.8 5.8 6.3.9-4.6 4.4 1.1 6.3L12 17.2l-5.6 3 1.1-6.3-4.6-4.4 6.3-.9z"/>'),
    ticket: svg('<path d="M3 7.5h18v3a2 2 0 0 0 0 3v3H3v-3a2 2 0 0 0 0-3z"/><path d="M15 7.5v9" stroke-dasharray="1.6 1.8"/>'),
    train: svg('<rect x="5" y="3.5" width="14" height="13" rx="3"/><path d="M5 10.5h14M9 16.5l-2.5 4M15 16.5l2.5 4M8 20.5h8"/><circle cx="8.8" cy="13.6" r=".9"/><circle cx="15.2" cy="13.6" r=".9"/>'),
    note: svg('<path fill="currentColor" stroke="none" d="M12 3v10.55A4 4 0 1 0 14 17V7h4V3z"/>'),
  };
  const C = { red: '#e8433a', redD: '#b92b25', blue: '#2c5fd4', blueD: '#1d3f99', yel: '#ffc83d', yelD: '#e7a20f', grn: '#3fae49', grnD: '#2b8236', cream: '#fff7e6', ink: '#2a2f4f', steel: '#c9d3e6' };
  const K = C.ink;
  const rnd = (i, k) => { const x = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453; return x - Math.floor(x); };

  // ---- bagian-bagian kereta (koordinat lokal, roda menapak di y = 146) ----
  const WHEEL = (cx, cy, r, fill = C.red) => `<g class="kt-wheel">
    <circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}" stroke="${K}" stroke-width="3"/>
    <circle cx="${cx}" cy="${cy}" r="${(r * .62).toFixed(1)}" fill="none" stroke="${C.yel}" stroke-width="${(r * .2).toFixed(1)}"/>
    <path d="M${cx - r * .7} ${cy}H${cx + r * .7}M${cx} ${cy - r * .7}V${cy + r * .7}" stroke="${K}" stroke-width="2.4" stroke-linecap="round"/>
    <circle cx="${cx}" cy="${cy}" r="${(r * .2).toFixed(1)}" fill="${K}"/>
  </g>`;
  const COUPLERS = (w) => `<rect x="-2" y="114" width="12" height="7" rx="2.5" fill="${K}"/><rect x="${w - 10}" y="114" width="12" height="7" rx="2.5" fill="${K}"/>`;

  // balon (x,y = pusat, w = lebar), tali menjulur ke bawah sepanjang `tail`
  const BALLOON = (x, y, w, fill, tail = w * 1.4, rot = 0) => `<g transform="translate(${x} ${y}) rotate(${rot})">
    <path d="M0 ${w * .62}q-4 ${tail * .3} 2 ${tail * .55}t-1 ${tail * .45}" fill="none" stroke="${K}" stroke-width="1.4" opacity=".75"/>
    <ellipse rx="${w / 2}" ry="${w * .6}" fill="${fill}" stroke="${K}" stroke-width="2.4"/>
    <path d="M${-w * .09} ${w * .64}l${w * .09} ${-w * .09} ${w * .09} ${w * .09}z" fill="${fill}" stroke="${K}" stroke-width="1.8" stroke-linejoin="round"/>
    <ellipse cx="${-w * .17}" cy="${-w * .24}" rx="${w * .08}" ry="${w * .15}" fill="#fff" opacity=".6" transform="rotate(25 ${-w * .17} ${-w * .24})"/>
  </g>`;

  // Lokomotif uap mainan, menghadap ke kanan (kotak 0 0 210 150)
  const LOCO = `<g class="kt-loco">
    <g class="kt-steam" aria-hidden="true">
      <circle class="kt-puff" style="--i:0" cx="152" cy="14" r="10"/>
      <circle class="kt-puff" style="--i:1" cx="132" cy="2" r="13"/>
      <circle class="kt-puff" style="--i:2" cx="106" cy="-8" r="16"/>
    </g>
    <rect x="12" y="108" width="186" height="14" rx="4" fill="${K}"/>
    <rect x="80" y="62" width="100" height="50" rx="17" fill="${C.blue}" stroke="${K}" stroke-width="3"/>
    <path d="M90 70h70" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".35"/>
    <rect x="104" y="62" width="9" height="50" fill="${C.yel}" stroke="${K}" stroke-width="2.5"/>
    <rect x="140" y="62" width="9" height="50" fill="${C.yel}" stroke="${K}" stroke-width="2.5"/>
    <rect x="171" y="57" width="19" height="60" rx="8" fill="${C.red}" stroke="${K}" stroke-width="3"/>
    <path d="M118 62v-8a10 10 0 0 1 20 0v8z" fill="${C.yel}" stroke="${K}" stroke-width="3" stroke-linejoin="round"/>
    <path d="M151 62V40h15v22z" fill="${C.red}" stroke="${K}" stroke-width="3" stroke-linejoin="round"/>
    <path d="M144 27h29l-5.5 14h-18z" fill="${C.red}" stroke="${K}" stroke-width="3" stroke-linejoin="round"/>
    <rect x="141" y="22" width="35" height="7" rx="3.5" fill="${K}"/>
    <rect x="186" y="66" width="13" height="15" rx="4" fill="${C.yel}" stroke="${K}" stroke-width="2.5"/>
    <circle cx="192.5" cy="73.5" r="3.4" fill="#fff8d0"/>
    <path d="M176 113h20l9 19h-23z" fill="${C.yel}" stroke="${K}" stroke-width="2.6" stroke-linejoin="round"/>
    <path d="M186 116l4 15M195 116l6 14" stroke="${K}" stroke-width="2"/>
    <rect x="16" y="44" width="68" height="68" rx="7" fill="${C.red}" stroke="${K}" stroke-width="3"/>
    <rect x="28" y="56" width="44" height="28" rx="8" fill="#d4f1ff" stroke="${K}" stroke-width="3"/>
    <path d="M35 63h10M35 69h5" stroke="#fff" stroke-width="3" stroke-linecap="round"/>
    <rect x="16" y="94" width="68" height="9" fill="${C.yel}" stroke="${K}" stroke-width="2.5"/>
    <rect x="8" y="31" width="84" height="16" rx="8" fill="${C.blue}" stroke="${K}" stroke-width="3"/>
    <rect x="92" y="50" width="7" height="12" rx="2" fill="${C.yel}" stroke="${K}" stroke-width="2"/>
    ${WHEEL(50, 126, 20)}${WHEEL(116, 130, 16)}${WHEEL(152, 130, 16)}
    <rect x="112" y="127" width="44" height="6" rx="3" fill="${C.steel}" stroke="${K}" stroke-width="2"/>
    <rect x="-2" y="114" width="16" height="7" rx="2.5" fill="${K}"/>
  </g>`;

  // Gerbong kado + balon (kotak 0 0 140 150)
  const W_GIFT = `<g class="kt-wagon">
    <path d="M100 46C98 34 92 28 88 22M100 46c2-12 10-20 16-24" fill="none" stroke="${K}" stroke-width="1.4" opacity=".75"/>
    ${BALLOON(87, 8, 22, C.red, 0, -8)}${BALLOON(116, 12, 21, C.yel, 0, 8)}
    <rect x="18" y="58" width="56" height="42" rx="3" fill="${C.red}" stroke="${K}" stroke-width="3"/>
    <rect x="14" y="50" width="64" height="12" rx="3" fill="#f2564c" stroke="${K}" stroke-width="3"/>
    <rect x="41" y="50" width="10" height="50" fill="${C.yel}" stroke="${K}" stroke-width="2.4"/>
    <path d="M46 50c-8-14-22-12-18-4 3 6 12 5 18 4zM46 50c8-14 22-12 18-4-3 6-12 5-18 4z" fill="${C.yel}" stroke="${K}" stroke-width="2.4" stroke-linejoin="round"/>
    <rect x="80" y="70" width="40" height="30" rx="3" fill="${C.yel}" stroke="${K}" stroke-width="3"/>
    <rect x="77" y="63" width="46" height="10" rx="3" fill="#ffd866" stroke="${K}" stroke-width="3"/>
    <rect x="96" y="63" width="8" height="37" fill="${C.blue}" stroke="${K}" stroke-width="2.2"/>
    <rect x="86" y="45" width="28" height="18" rx="3" fill="${C.grn}" stroke="${K}" stroke-width="2.6"/>
    <rect x="96" y="45" width="8" height="18" fill="${C.red}" stroke="${K}" stroke-width="2"/>
    <rect x="8" y="98" width="124" height="22" rx="6" fill="${C.blue}" stroke="${K}" stroke-width="3"/>
    <g fill="${C.yel}"><circle cx="28" cy="109" r="3.2"/><circle cx="52" cy="109" r="3.2"/><circle cx="76" cy="109" r="3.2"/><circle cx="100" cy="109" r="3.2"/></g>
    ${COUPLERS(140)}${WHEEL(36, 130, 16)}${WHEEL(104, 130, 16)}
  </g>`;

  // Gerbong kue berlilin (kotak 0 0 140 150); jumlah lilin mengikuti usia (1–6)
  const W_CAKE = (n = 3) => {
    const xs = Array.from({ length: n }, (_, i) => 70 + (i - (n - 1) / 2) * Math.min(10, 44 / Math.max(1, n - 1)));
    return `<g class="kt-wagon">
    ${xs.map((x, i) => `<rect x="${(x - 2.6).toFixed(1)}" y="17" width="5.2" height="18" rx="1.5" fill="${[C.red, C.blue, C.grn][i % 3]}" stroke="${K}" stroke-width="1.6"/>
      <path class="kt-flame" style="--i:${i}" d="M${x.toFixed(1)} 4c4 5 4 9 0 11-4-2-4-6 0-11z" fill="${C.yel}" stroke="#e7720f" stroke-width="1.4"/>`).join('')}
    <ellipse cx="70" cy="99" rx="54" ry="6" fill="#fff" stroke="${K}" stroke-width="2.6"/>
    <rect x="26" y="62" width="88" height="36" rx="7" fill="#fff1d8" stroke="${K}" stroke-width="3"/>
    <path d="M27 70h86v4c-6 0-6 8-12 8s-6-8-12-8-6 10-12 10-6-10-12-10-6 7-12 7-6-7-12-7-6 9-12 9-2-5-2-9z" fill="${C.red}"/>
    <rect x="26" y="62" width="88" height="36" rx="7" fill="none" stroke="${K}" stroke-width="3"/>
    <g fill="${C.blue}"><circle cx="40" cy="90" r="2.2"/><circle cx="62" cy="92" r="2.2"/><circle cx="86" cy="89" r="2.2"/><circle cx="104" cy="92" r="2.2"/></g>
    <rect x="42" y="34" width="56" height="30" rx="7" fill="${C.yel}" stroke="${K}" stroke-width="3"/>
    <path d="M43 40h54v3c-5 0-5 6-9 6s-5-6-9-6-5 8-9 8-5-8-9-8-5 6-9 6-5-6-9-6z" fill="${C.blue}"/>
    <rect x="42" y="34" width="56" height="30" rx="7" fill="none" stroke="${K}" stroke-width="3"/>
    <rect x="8" y="98" width="124" height="22" rx="6" fill="${C.grn}" stroke="${K}" stroke-width="3"/>
    <path d="M20 103h100" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".35"/>
    ${COUPLERS(140)}${WHEEL(36, 130, 16)}${WHEEL(104, 130, 16)}
  </g>`;
  };

  // Gerbong angka usia (kotak 0 0 140 150)
  const W_NUM = (age) => `<g class="kt-wagon">
    <rect x="12" y="34" width="116" height="70" rx="10" fill="${C.yel}" stroke="${K}" stroke-width="3"/>
    <rect x="24" y="44" width="92" height="52" rx="8" fill="${C.cream}" stroke="${K}" stroke-width="2.6"/>
    <text x="70" y="${String(age).length > 1 ? 88 : 91}" text-anchor="middle" font-family="'Titan One', 'Nunito', sans-serif" font-size="${String(age).length > 2 ? 30 : String(age).length > 1 ? 40 : 48}" fill="${C.red}" stroke="${K}" stroke-width="2.4" paint-order="stroke">${age}</text>
    <circle cx="18" cy="40" r="3" fill="${K}"/><circle cx="122" cy="40" r="3" fill="${K}"/>
    <rect x="8" y="98" width="124" height="22" rx="6" fill="${C.red}" stroke="${K}" stroke-width="3"/>
    <g fill="${C.yel}"><circle cx="30" cy="109" r="3.2"/><circle cx="56" cy="109" r="3.2"/><circle cx="84" cy="109" r="3.2"/><circle cx="110" cy="109" r="3.2"/></g>
    ${COUPLERS(140)}${WHEEL(36, 130, 16, C.blue)}${WHEEL(104, 130, 16, C.blue)}
  </g>`;

  // rangkaian kereta: gerbong (kiri) … lokomotif (kanan)
  const TRAIN = (wagons, cls = '') => {
    const w = wagons.length * 140 + 210;
    return `<svg class="kt-train ${cls}" viewBox="0 0 ${w} 150" aria-hidden="true">
      ${wagons.map((g, i) => `<g transform="translate(${i * 140} 0)">${g}</g>`).join('')}
      <g transform="translate(${wagons.length * 140} 0)">${LOCO}</g>
    </svg>`;
  };

  // rel lurus (lebar 400): bantalan kayu + 2 batang rel
  const TRACK = (y, w = 400) => `<g class="kt-track">
    <rect x="-10" y="${y - 3}" width="${w + 20}" height="17" fill="#c7a272" opacity=".5"/>
    <g fill="#9a6a3e" stroke="${K}" stroke-width="1.6">${Array.from({ length: Math.ceil(w / 18) + 1 }, (_, i) => `<rect x="${i * 18 - 4}" y="${y - 1}" width="9" height="14" rx="2"/>`).join('')}</g>
    <rect x="-10" y="${y}" width="${w + 20}" height="4" fill="${C.steel}" stroke="${K}" stroke-width="1.6"/>
    <rect x="-10" y="${y + 8}" width="${w + 20}" height="4" fill="${C.steel}" stroke="${K}" stroke-width="1.6"/>
  </g>`;

  const CLOUD = (x, y, s = 1) => `<g class="kt-cloud" transform="translate(${x} ${y}) scale(${s})"><path d="M0 20a12 12 0 0 1 10-16 16 16 0 0 1 28-2 12 12 0 0 1 20 9 9 9 0 0 1-2 18H6A9 9 0 0 1 0 20z" fill="#fff" stroke="${K}" stroke-width="2.2" stroke-opacity=".25"/></g>`;
  const TREE = (x, y, s = 1, fill = C.grn) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-3" y="0" width="6" height="16" rx="2" fill="#9a6a3e" stroke="${K}" stroke-width="1.8"/><circle cx="0" cy="-8" r="14" fill="${fill}" stroke="${K}" stroke-width="2.2"/><circle cx="-4" cy="-12" r="4" fill="#fff" opacity=".3"/></g>`;
  const SIGNAL = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-2.5" y="0" width="5" height="64" fill="#7b8798" stroke="${K}" stroke-width="1.8"/>
    <rect x="-11" y="-46" width="22" height="50" rx="8" fill="${K}"/>
    <circle class="kt-sig kt-sig--r" cx="0" cy="-34" r="6" fill="${C.red}"/><circle class="kt-sig kt-sig--y" cx="0" cy="-21" r="6" fill="${C.yel}" opacity=".35"/><circle class="kt-sig kt-sig--g" cx="0" cy="-8" r="6" fill="#55d36a"/>
  </g>`;
  const STATION = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="0" y="16" width="62" height="38" fill="${C.cream}" stroke="${K}" stroke-width="2.4"/>
    <path d="M-7 18L31 -4L69 18Z" fill="${C.red}" stroke="${K}" stroke-width="2.4" stroke-linejoin="round"/>
    <circle cx="31" cy="8" r="5.5" fill="#fff" stroke="${K}" stroke-width="1.8"/><path d="M31 5v3.5l2.5 1.5" stroke="${K}" stroke-width="1.4" fill="none" stroke-linecap="round"/>
    <rect x="24" y="30" width="14" height="24" rx="2" fill="${C.blue}" stroke="${K}" stroke-width="2"/>
    <rect x="6" y="26" width="12" height="11" rx="2" fill="#d4f1ff" stroke="${K}" stroke-width="2"/><rect x="44" y="26" width="12" height="11" rx="2" fill="#d4f1ff" stroke="${K}" stroke-width="2"/>
    <rect x="-4" y="52" width="70" height="5" rx="2" fill="#c7a272" stroke="${K}" stroke-width="1.8"/>
  </g>`;

  // pemandangan bukit + rel berkelok (kotak 0 0 400 300), rel depan di y = 272
  const LAND = (id) => `<svg class="kt-land" viewBox="0 0 400 300" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
    <defs><linearGradient id="${id}-g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5bbd4e"/><stop offset="1" stop-color="#5bbd4e" stop-opacity="0"/></linearGradient><linearGradient id="${id}-h1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a9df84"/><stop offset="1" stop-color="#8fd06c"/></linearGradient></defs>
    <path d="M-10 214C40 176 96 170 150 196S262 186 300 168 380 160 410 176V300H-10Z" fill="url(#${id}-h1)" stroke="${K}" stroke-width="2.2" stroke-opacity=".35"/>
    <path d="M-10 226C50 204 90 214 150 210S250 192 300 196 370 214 410 206" fill="none" stroke="#9a6a3e" stroke-width="7" stroke-dasharray="2.5 5"/>
    <path d="M-10 226C50 204 90 214 150 210S250 192 300 196 370 214 410 206" fill="none" stroke="#7b8798" stroke-width="1.6"/>
    ${STATION(292, 141, .8)}${TREE(48, 196, .9, '#4fb85a')}${TREE(70, 200, .7, '#61c46a')}${TREE(262, 184, .8, '#4fb85a')}
    <path d="M-10 250C60 232 120 240 200 244S330 232 410 240V300H-10Z" fill="#5bbd4e" stroke="${K}" stroke-width="2.2" stroke-opacity=".4"/>
    ${SIGNAL(378, 214, .9)}
    <g fill="#fff"><circle cx="30" cy="258" r="3"/><circle cx="118" cy="252" r="2.6"/><circle cx="246" cy="254" r="3"/><circle cx="330" cy="250" r="2.6"/></g>
    <g fill="${C.yel}"><circle cx="30" cy="258" r="1.2"/><circle cx="118" cy="252" r="1.1"/><circle cx="246" cy="254" r="1.2"/><circle cx="330" cy="250" r="1.1"/></g>
    <rect x="-40" y="285" width="480" height="80" fill="url(#${id}-g)"/>
    ${TRACK(272)}
  </svg>`;

  // bendera segitiga di tali melengkung (lebar 400)
  const BUNTING = (n = 12, sag = 14, y0 = 2) => {
    const col = [C.red, C.yel, C.blue, C.grn];
    const flags = Array.from({ length: n }, (_, i) => {
      const t = (i + .5) / n, x = 400 * t, y = y0 + 4 * sag * t * (1 - t);
      return `<path d="M${(x - 13).toFixed(1)} ${y.toFixed(1)}L${(x + 13).toFixed(1)} ${y.toFixed(1)}L${x.toFixed(1)} ${(y + 28).toFixed(1)}Z" fill="${col[i % 4]}" stroke="${K}" stroke-width="1.8" stroke-linejoin="round"/>`;
    }).join('');
    return `<svg class="kt-bunting" viewBox="0 0 400 ${y0 + sag + 32}" aria-hidden="true"><path d="M-4 ${y0}Q200 ${y0 + 2 * sag} 404 ${y0}" fill="none" stroke="${K}" stroke-width="2"/>${flags}</svg>`;
  };

  // papan stasiun bundar berangka usia
  const AGESIGN = (age, cls = '') => age ? `<div class="kt-age ${cls}" aria-label="Ulang tahun ke-${age}">
      <svg viewBox="0 0 120 120" aria-hidden="true">
        <circle cx="60" cy="60" r="57" fill="${C.red}" stroke="${K}" stroke-width="3.5"/>
        <circle cx="60" cy="60" r="44" fill="${C.cream}" stroke="${K}" stroke-width="3"/>
        ${Array.from({ length: 12 }, (_, i) => { const a = i / 12 * Math.PI * 2; return `<circle cx="${(60 + 50.5 * Math.cos(a)).toFixed(1)}" cy="${(60 + 50.5 * Math.sin(a)).toFixed(1)}" r="2.6" fill="${C.yel}"/>`; }).join('')}
      </svg>
      <span class="kt-age__t"><small>ke-</small><b class="${String(age).length > 2 ? 'is-long' : ''}">${age}</b></span>
    </div>` : '';

  const GIFTICON = `<svg class="kt-giftart" viewBox="0 0 140 150" aria-hidden="true">${W_GIFT}</svg>`;
  const DINER = `<svg class="kt-diner" viewBox="0 0 160 110" aria-hidden="true">
    <rect x="10" y="14" width="140" height="66" rx="12" fill="${C.red}" stroke="${K}" stroke-width="3"/>
    <rect x="4" y="6" width="152" height="14" rx="7" fill="${C.blue}" stroke="${K}" stroke-width="3"/>
    <rect x="22" y="30" width="30" height="26" rx="6" fill="#d4f1ff" stroke="${K}" stroke-width="2.6"/><rect x="65" y="30" width="30" height="26" rx="6" fill="#d4f1ff" stroke="${K}" stroke-width="2.6"/><rect x="108" y="30" width="30" height="26" rx="6" fill="#d4f1ff" stroke="${K}" stroke-width="2.6"/>
    <path d="M30 50a7 7 0 0 1 14 0z" fill="${C.yel}" stroke="${K}" stroke-width="1.8"/><path d="M73 52h14l-2 4h-10z" fill="#fff" stroke="${K}" stroke-width="1.6"/><rect x="76" y="40" width="8" height="12" rx="2" fill="${C.grn}" stroke="${K}" stroke-width="1.6"/><path d="M116 50a7 7 0 0 1 14 0z" fill="#f48a7d" stroke="${K}" stroke-width="1.8"/>
    <rect x="10" y="62" width="140" height="8" fill="${C.yel}" stroke="${K}" stroke-width="2.4"/>
    <rect x="8" y="78" width="144" height="10" rx="4" fill="${K}"/>
    ${WHEEL(38, 94, 12, C.blue)}${WHEEL(122, 94, 12, C.blue)}
  </svg>`;


  window.UndanganTheme = {
    render(d, h) {
      const c = d.child, g = d.groom, b = d.bride, e0 = d.events[0] || {};
      const nick = c.nick || c.name || 'Si Kecil';
      const age = String(c.age || '').trim().replace(/^ke-?\s*/i, '').replace(/\s*tahun$/i, '').slice(0, 3);
      const nAge = parseInt(age, 10);
      const candles = nAge >= 1 && nAge <= 6 ? nAge : 3;
      const title = (e) => (!e.title || e.title === 'Akad Nikah' ? 'Pesta Ulang Tahun' : e.title === 'Resepsi' ? 'Tiup Lilin & Potong Kue' : e.title);
      const t = (s) => h.time(s).replace(':', '.');
      const dt0 = h.parseDate(e0.start);
      const bornDate = c.born ? h.date(c.born) : '';
      const parents = [g.name ? `Bapak ${h.esc(g.name)}` : '', b.name ? `Ibu ${h.esc(b.name)}` : ''].filter(Boolean);
      const head = (shot, label, text) => `<header class="kt-head"><small class="kt-tag"${shot ? ` data-shot="${shot}"` : ''}>${label}</small><h2>${text}</h2></header>`;
      const ageEsc = h.esc(age);

      const parent = (p, role) => p.name ? `
        <article class="kt-parent kt-card" data-reveal>
          ${p.photo ? `<div class="kt-parent__photo">${h.img(p.photo, p.name)}</div>` : `<span class="kt-parent__ini" aria-hidden="true">${h.esc(p.name.trim()[0] || '')}</span>`}
          <div><small>${role}</small><h3>${role === 'Ayah' ? 'Bapak' : 'Ibu'} ${h.esc(p.name)}</h3>
          ${p.ig ? `<a href="https://instagram.com/${h.esc(p.ig)}" target="_blank" rel="noopener">@${h.esc(p.ig)}</a>` : ''}</div>
        </article>` : '';

      const event = (e, i) => {
        const dt = h.parseDate(e.start);
        const full = h.date(e.start);
        const month = full.replace(/^\S+,?\s*\d+\s*/, '');
        return `${i ? '<div class="kt-rail" aria-hidden="true"></div>' : ''}
        <div class="kt-tk-wrap" data-reveal>
        <article class="kt-event kt-ticket ${i % 2 ? 'kt-event--alt' : ''}">
          <header class="kt-event__head"><span class="kt-event__st">${I.train}Stasiun ${i + 1}</span><span class="kt-event__kc">Karcis Pesta</span></header>
          <div class="kt-event__row">
            <div class="kt-event__date"><small>${h.esc(full.split(',')[0])}</small><b>${dt ? dt.getDate() : ''}</b><span>${h.esc(month)}</span></div>
            <div class="kt-event__main">
              <h3 class="kt-event__title">${h.esc(title(e))}</h3>
              <p class="kt-event__time">${I.clock}<span>Pukul ${h.esc(t(e.start))}${e.end ? '–' + h.esc(t(e.end)) : ' – selesai'} ${h.esc(e.tz || 'WIB')}</span></p>
            </div>
          </div>
          <div class="kt-event__place">${I.pin}<div><b>${h.esc(e.place)}</b>${e.address ? `<span>${h.esc(e.address)}</span>` : ''}</div></div>
          <div class="kt-event__btns">
            ${e.maps ? `<a class="kt-btn kt-btn--sm" href="${h.esc(h.mapsUrl(e))}" target="_blank" rel="noopener">${I.pin}<span>Denah Lokasi</span></a>` : ''}
            <a class="kt-btn kt-btn--sm kt-btn--white" href="${h.esc(h.calendarUrl({ ...e, title: title(e) }, d))}" target="_blank" rel="noopener">${I.cal}<span>Simpan Tanggal</span></a>
          </div>
        </article></div>`;
      };

      const cell = (k, label) => `<div class="kt-flap"><span data-cd="${k}">00</span><small>${label}</small></div>`;
      const gift = (label, main, sub, copy) => `
        <div class="kt-tk-wrap" data-reveal><article class="kt-gift kt-ticket kt-ticket--side">
          <div><small>${label}</small>${main}${sub ? `<span>${sub}</span>` : ''}</div>
          <button type="button" class="kt-btn kt-btn--copy" data-copy="${h.esc(copy)}" data-copied="Tersalin!">Salin</button>
        </article></div>`;

      return `
<!-- Sampul: kereta mainan berhenti di bawah papan stasiun berangka usia -->
<section class="kt-cover" id="cover" data-shot="cover">
  <div class="kt-c-sky" aria-hidden="true">
    <svg class="kt-c-clouds" viewBox="0 0 400 300" preserveAspectRatio="xMidYMin meet">
      <g class="kt-sun"><circle cx="356" cy="92" r="24" fill="${C.yel}" stroke="${K}" stroke-width="2.4"/><g stroke="${C.yelD}" stroke-width="4" stroke-linecap="round">${Array.from({ length: 10 }, (_, i) => { const a = i / 10 * Math.PI * 2; return `<path d="M${(356 + 31 * Math.cos(a)).toFixed(1)} ${(92 + 31 * Math.sin(a)).toFixed(1)}L${(356 + 39 * Math.cos(a)).toFixed(1)} ${(92 + 39 * Math.sin(a)).toFixed(1)}"/>`; }).join('')}</g></g>
      ${CLOUD(14, 70, 1.1)}${CLOUD(250, 150, .8)}${CLOUD(6, 200, .8)}
    </svg>
  </div>
  ${BUNTING(12, 14, 2)}
  <div class="kt-c-top">
    <span class="kt-chip">${I.ticket}<span>Karcis Undangan</span></span>
    <p class="kt-c-title">Pesta Ulang Tahun</p>
  </div>
  <div class="kt-scene">
    ${LAND('ktl')}
    ${d.cover ? `<div class="kt-scene__photo">${h.img(d.cover, 'Foto ' + nick)}</div>` : ''}
    ${age ? `<div class="kt-scene__pole" aria-hidden="true"></div>${AGESIGN(ageEsc, 'kt-age--cover')}` : ''}
    <div class="kt-scene__train">${TRAIN([W_GIFT, W_CAKE(candles)])}</div>
    <span class="kt-toot" aria-hidden="true">Tuut tuut!</span>
  </div>
  <div class="kt-c-name">
    <h1>${h.esc(nick)}</h1>
    ${c.name && c.name !== nick ? `<p>${h.esc(c.name)}</p>` : ''}
  </div>
  <div class="kt-tk-wrap kt-guest-wrap">
    <div class="kt-guest kt-ticket kt-ticket--side">
      <div class="kt-guest__main"><small>Kepada Yth.</small><b>${h.esc(h.guest || 'Bapak/Ibu/Saudara/i')}</b></div>
      <span class="kt-guest__stub" aria-hidden="true">${I.train}<b>VIP</b></span>
    </div>
  </div>
  ${dt0 ? `<p class="kt-c-date">${I.cal}<span>${h.esc(h.date(e0.start))}</span></p>` : ''}
  <div class="kt-c-actions">
    <button type="button" class="kt-btn kt-btn--big" data-open>${I.ticket}<span>Buka Undangan</span></button>
  </div>
  <div class="kt-c-grass" aria-hidden="true"></div>
  <div class="kt-ride" aria-hidden="true">
    <div class="kt-ride__stage"><div class="kt-ride__train">${TRAIN([age ? W_NUM(ageEsc) : W_GIFT, W_CAKE(candles)])}<span class="kt-toot kt-toot--ride">Tuut tuut!</span></div>
    <svg class="kt-ride__track" viewBox="0 0 400 20" preserveAspectRatio="none">${TRACK(3)}</svg></div>
  </div>
</section>

<main id="main">
  <!-- 1. Sapaan + Si Kecil -->
  <section class="kt-sec kt-sec--sky kt-kid" data-shot="couple">
    <p class="kt-hello" data-reveal><span>Halo, Teman-teman!</span></p>
    <p class="kt-lead" data-reveal>Tuut tuut! Kereta pesta segera berangkat. Dengan penuh sukacita, kami mengundang Bapak/Ibu/Saudara/i serta adik-adik untuk ikut merayakan ulang tahun buah hati kami:</p>
    <article class="kt-pass" data-reveal>
      <header class="kt-pass__head">${age ? `Ulang Tahun ke-${ageEsc}` : 'Penumpang Istimewa'}</header>
      <div class="kt-pass__art">
        ${c.photo ? `<div class="kt-pass__photo">${h.img(c.photo, 'Foto ' + nick)}</div>${AGESIGN(ageEsc, 'kt-age--pass')}` : `
        <svg class="kt-pass__sky" viewBox="0 0 300 170" aria-hidden="true">
          ${CLOUD(14, 16, .8)}${CLOUD(210, 6, .7)}
          ${BALLOON(40, 64, 28, C.blue, 40, -8)}${BALLOON(262, 58, 28, C.red, 40, 8)}${BALLOON(70, 44, 22, C.yel, 50, 4)}
          <path d="M-10 150C60 128 120 140 160 136S250 124 310 138V170H-10Z" fill="#8fd06c" stroke="${K}" stroke-width="2" stroke-opacity=".35"/>
          ${TRACK(150, 300)}
        </svg>
        <div class="kt-pass__train">${TRAIN([age ? W_NUM(ageEsc) : W_CAKE(candles)])}</div>`}
      </div>
      <h3 class="kt-pass__name">${h.esc(c.name || nick)}</h3>
      ${c.nick && c.name && c.nick !== c.name ? `<p class="kt-pass__nick">Panggilan <b>${h.esc(c.nick)}</b></p>` : ''}
      ${c.info ? `<p class="kt-pass__info">${h.esc(c.info)}</p>` : ''}
      ${bornDate ? `<p class="kt-pass__born">${I.star}<span>Lahir ${h.esc(bornDate)}</span></p>` : ''}
      ${parents.length ? `<div class="kt-pass__parents"><small>Buah hati dari</small><p>${parents.join(' <i>&amp;</i> ')}</p></div>` : ''}
    </article>
    ${c.meaning ? `<figure class="kt-meaning" data-reveal><small>Arti Nama</small><p>${h.esc(c.meaning)}</p></figure>` : ''}
  </section>

  ${d.couplephoto && d.couplephoto !== d.cover && parents.length ? `
  <!-- 2. Keluarga (bila ada foto keluarga) -->
  <section class="kt-sec kt-sec--grass kt-family">
    ${head('', 'Masinis &amp; Kondektur', 'Ayah &amp; Bunda')}
    <div class="kt-family__photo" data-reveal>${h.img(d.couplephoto, 'Foto keluarga')}</div>
    <div class="kt-parents">${parent(g, 'Ayah')}${parent(b, 'Ibu')}</div>
  </section>` : ''}

  ${d.quote ? `
  <!-- 3. Kutipan (hanya bila diisi) -->
  <section class="kt-sec kt-sec--yel kt-pray">
    ${head('', 'Sepatah Kata', 'Harapan Kami')}
    <figure class="kt-quote" data-reveal>
      <blockquote>${h.esc(d.quote)}</blockquote>${d.quoteSource ? `<figcaption>${h.esc(d.quoteSource)}</figcaption>` : ''}
    </figure>
  </section>` : ''}

  <!-- 4. Acara (karcis per stasiun) & papan keberangkatan -->
  <section class="kt-sec kt-sec--blue kt-events">
    ${head('events', 'Jadwal Keberangkatan', 'Rangkaian Acara')}
    ${d.events.map(event).join('')}
    ${e0.start ? `<div class="kt-board" data-countdown="${h.esc(e0.start)}" data-shot="countdown" data-reveal>
      <div class="kt-board__top"><span>Papan Keberangkatan</span><i aria-hidden="true"></i></div>
      <dl class="kt-board__rows"><div><dt>Kereta</dt><dd>Pesta ${h.esc(nick)}</dd></div><div><dt>Tujuan</dt><dd>${h.esc(e0.place || 'Stasiun Pesta')}</dd></div></dl>
      <p class="kt-board__cap">Berangkat dalam</p>
      <div class="kt-flaps">${cell('d', 'Hari')}${cell('h', 'Jam')}${cell('m', 'Menit')}${cell('s', 'Detik')}</div>
    </div>` : ''}
  </section>

  ${d.dishes.length ? `
  <section class="kt-sec kt-sec--yel kt-menu">
    ${head('', 'Gerbong Makan', 'Hidangan Pesta')}
    <article class="kt-dishes kt-card" data-reveal>
      ${DINER}
      <ul>${d.dishes.map((x) => `<li>${I.star}<span>${h.esc(x)}</span></li>`).join('')}</ul>
      <p>Ada camilan & kue untuk semua penumpang, ayo bergembira bersama ${h.esc(nick)}!</p>
    </article>
  </section>` : ''}

  ${d.story.length ? `
  <section class="kt-sec kt-sec--cream">
    ${head('story', 'Cerita Si Kecil', 'Perjalanan ' + h.esc(nick))}
    <ol class="kt-story">${d.story.map((s, i) => `
      <li data-reveal><span class="kt-story__no" aria-hidden="true">${i + 1}</span><div class="kt-card"><small>${h.esc(s.date)}</small><h3>${h.esc(s.title)}</h3><p>${h.esc(s.text)}</p></div></li>`).join('')}
    </ol>
  </section>` : ''}

  ${d.gallery.length ? `
  <section class="kt-sec kt-sec--sky">
    ${head('gallery', 'Galeri', 'Momen Si Kecil')}
    <div class="kt-gallery">${d.gallery.map((u, i) => `
      <button class="kt-shot" data-reveal data-zoom="${h.esc(u)}" aria-label="Perbesar foto ${i + 1}">${h.img(u, 'Foto ' + (i + 1))}</button>`).join('')}
    </div>
  </section>` : ''}

  <section class="kt-sec kt-sec--red kt-rsvp" id="kt-rsvp">
    ${head('rsvp', 'Loket Karcis', 'Konfirmasi Kehadiran')}
    <form class="kt-form kt-card" data-rsvp data-reveal>
      <label>Nama<input name="nama" maxlength="60" required autocomplete="name"></label>
      <fieldset class="kt-choice"><legend>Kehadiran</legend>
        <label><input type="radio" name="hadir" value="Hadir" checked><span>Hadir</span></label>
        <label><input type="radio" name="hadir" value="Tidak Hadir"><span>Tidak Hadir</span></label>
        <label><input type="radio" name="hadir" value="Masih Ragu"><span>Ragu</span></label>
      </fieldset>
      <label>Jumlah Tamu<select name="jumlah"><option>1</option><option>2</option><option>3</option><option>4</option><option>5</option></select></label>
      <label>Ucapan &amp; Doa<textarea name="ucapan" rows="3" maxlength="500" placeholder="Tulis ucapan selamat untuk ${h.esc(nick)}"></textarea></label>
      <button type="submit" class="kt-btn kt-btn--blue">${I.send}<span>Kirim</span></button>
      <p class="kt-form__done" data-rsvp-done hidden>Terima kasih! Sampai jumpa di stasiun pesta ${h.esc(nick)}!</p>
    </form>
  </section>

  ${d.gifts.length || d.giftAddress ? `
  <section class="kt-sec kt-sec--grass kt-gifts">
    ${head('gift', 'Tanda Kasih', 'Kado untuk Si Kecil')}
    ${GIFTICON}
    <p class="kt-lead" data-reveal>Kehadiran dan doa Anda sudah menjadi kado terindah bagi ${h.esc(nick)}. Bila ingin memberikan tanda kasih, dapat melalui:</p>
    ${d.gifts.map((x) => gift(h.esc(x.bank), `<b class="kt-num">${h.esc(x.number)}</b>`, x.name ? 'a.n. ' + h.esc(x.name) : '', x.number)).join('')}
    ${d.giftAddress ? gift('Kirim Kado', '', h.esc(d.giftAddress), d.giftAddress) : ''}
  </section>` : ''}

  <section class="kt-sec kt-sec--blue kt-wishes-sec">
    ${head('wishes', 'Dari Para Penumpang', 'Ucapan &amp; Doa')}
    <div class="kt-wishes" data-wishes></div>
  </section>

  <footer class="kt-footer">
    ${BUNTING(12, 14, 2)}
    <p class="kt-thanks" data-reveal><span>Terima Kasih!</span></p>
    <p class="kt-closing" data-reveal>Kehadiran dan doa Bapak/Ibu/Saudara/i serta adik-adik akan membuat perjalanan pesta ${h.esc(nick)} semakin meriah. Sampai jumpa di stasiun pesta!</p>
    <small class="kt-footer__cap">Kami yang berbahagia</small>
    ${parents.length ? `<p class="kt-footer__host">${parents.join(' &amp; ')}</p>` : ''}
    <p class="kt-footer__nick">beserta ${h.esc(nick)}</p>
    <div class="kt-footer__ride" aria-hidden="true">${TRAIN([W_GIFT, W_CAKE(candles), age ? W_NUM(ageEsc) : W_GIFT])}<svg class="kt-footer__track" viewBox="0 0 400 20" preserveAspectRatio="none">${TRACK(3)}</svg></div>
    ${d.photoCredit ? `<small class="kt-footer__fine">Foto: ${h.esc(d.photoCredit)}</small>` : ''}
    ${h.brand ? `<small class="kt-footer__fine">Undangan digital oleh ${h.esc(h.brand)}</small>` : ''}
  </footer>
</main>

<div class="kt-lightbox" hidden><button class="kt-lightbox__close" aria-label="Tutup">×</button><img alt=""></div>
<button class="kt-music" data-music aria-label="Putar/hentikan musik">${I.note}</button>`;
    },

    renderWish(w, h) {
      return `<article class="kt-wish"><header><b>${h.esc(w.nama)}</b>${w.kehadiran ? `<span>${h.esc(w.kehadiran)}</span>` : ''}</header><p>${h.esc(w.ucapan)}</p></article>`;
    },

    mount(root) {
      const lb = root.querySelector('.kt-lightbox'), img = lb.querySelector('img');
      const close = () => { lb.hidden = true; img.src = ''; };
      root.querySelectorAll('[data-zoom]').forEach((b) => b.addEventListener('click', () => { if (!b.dataset.zoom) return; img.src = b.dataset.zoom; lb.hidden = false; }));
      lb.addEventListener('click', close);
      document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
    },

    onOpen(root) {
      // isi sampul memudar → kereta besar melaju masuk sambil berasap, berhenti ("Tuut tuut!") → berangkat lagi, isi undangan muncul
      const cover = root.querySelector('#cover');
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) { cover.classList.add('is-gone'); return Promise.resolve(); }
      cover.classList.add('is-opening');
      return new Promise((ok) => {
        setTimeout(() => cover.classList.add('is-leaving'), 2300);
        setTimeout(() => cover.classList.add('is-reveal'), 2700);
        setTimeout(() => { if (!document.body.classList.contains('u-slide')) cover.classList.add('is-gone'); ok(); }, 3300);
      });
    },
  };
})();
