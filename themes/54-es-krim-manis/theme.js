/* Tema 54 — Es Krim Manis (Ulang Tahun Anak)
 * Pesta ulang tahun bergaya kedai es krim retro: kanopi bergaris stroberi-vanila, es krim cone bertumpuk tiga rasa
 * (stroberi, mint, vanila), sundae dalam gelas, es loli bersalut cokelat, taburan meses warna-warni, ceri, tepi krim
 * yang meleleh, tekstur cone wafel & papan menu kapur. Semua ilustrasi digambar orisinal sebagai SVG di file ini.
 * Sampul: es krim cone besar dengan **lilin angka usia** di atas scoop teratas.
 * "Buka Undangan": scoop jatuh satu per satu ke atas cone (memantul), meses berjatuhan, lalu isi undangan tampil.
 *
 * Untuk keluarga dari agama apa pun: tanpa bismillah / ayat. Bagian kutipan hanya tampil bila kolom `kutipan` diisi.
 *
 * Kolom Sheets (tab ulang tahun):
 *   anak_nama · anak_panggilan · anak_usia (mis. "6" → "Ulang Tahun ke-6", kosong → lilin angka disembunyikan)
 *   anak_keterangan (mis. "Putri pertama") · anak_arti · anak_foto · anak_lahir (biasanya kosong → baris disembunyikan)
 *   pria_* = Ayah · wanita_* = Ibu · foto_sampul = foto si kecil di sampul (opsional, kosong → scoop es krim)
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
    heart: svg('<path d="M12 20s-7.5-4.6-7.5-10.1A4.2 4.2 0 0 1 12 7.4a4.2 4.2 0 0 1 7.5 2.5C19.5 15.4 12 20 12 20z"/>'),
    cone: svg('<path d="M7.5 11.5L12 21.5l4.5-10"/><path d="M6.4 11.4a5.6 5.6 0 1 1 11.2 0z"/><path d="M9.6 14.6l4.4-3M10.8 17.6l3.6-2.6"/>'),
    note: svg('<path fill="currentColor" stroke="none" d="M12 3v10.55A4 4 0 1 0 14 17V7h4V3z"/>'),
  };
  const C = {
    pink: '#f06a8f', pinkD: '#d9456f', pinkL: '#ffc6d6', mint: '#8edcbf', mintD: '#3fae8c', van: '#fff6e4',
    choco: '#5a3423', chocoL: '#8b5a3a', waf: '#e8b46c', wafL: '#f3cd8e', wafD: '#c4843f', lemon: '#ffd65c', blue: '#7cc7ef', cherry: '#e0344c',
  };
  // rasa es krim: [terang, dasar, gelap]
  const FL = {
    straw: ['#ffd3e0', '#f592ae', '#e0698e'],
    mint: ['#dcf8ec', '#9be2c6', '#5cc3a0'],
    van: ['#fffbf2', '#fbe7bd', '#eac487'],
    choco: ['#b9876a', '#8b5a3a', '#5f3a24'],
  };
  const SPR = [C.pink, C.mintD, C.lemon, C.blue, '#ffffff', C.cherry, '#ff9d5c'];

  // angka semu-acak yang tetap (sama di setiap muat ulang)
  const rnd = (i, k) => { const x = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453; return x - Math.floor(x); };
  const f1 = (n) => Number(n.toFixed(1));

  // gradasi rasa + pola garis lilin, per-SVG (id unik)
  const DEFS = (id) => `<defs>
    ${Object.entries(FL).map(([k, c]) => `<radialGradient id="${id}-${k}" cx=".36" cy=".3" r=".85"><stop offset="0" stop-color="${c[0]}"/><stop offset=".5" stop-color="${c[1]}"/><stop offset="1" stop-color="${c[2]}"/></radialGradient>`).join('')}
    <pattern id="${id}-cs" width="13" height="13" patternUnits="userSpaceOnUse" patternTransform="rotate(38)"><rect width="13" height="13" fill="#fff"/><rect width="6.5" height="13" fill="${C.pink}"/></pattern>
  </defs>`;

  // satu scoop: kubah + tepi bergelombang + lelehan + kilau + meses (by = garis dasar kubah)
  const SCOOP = (id, fl, cx, by, r, k, seed = 1, spr = 7) => {
    const n = Math.max(4, Math.round(r / 9)), w = 2 * r / n;
    let bumps = '';
    for (let j = 0; j < n; j++) bumps += `q${f1(-w / 2)} ${f1((j % 2 ? .19 : .27) * r)} ${f1(-w)} 0`;
    const drip = (x, len) => { const dw = r * .085; return `<path d="M${f1(x - dw)} ${f1(by - 4)}V${f1(by + len)}a${f1(dw)} ${f1(dw)} 0 0 0 ${f1(2 * dw)} 0V${f1(by - 4)}Z" fill="${FL[fl][1]}"/><path d="M${f1(x - dw)} ${f1(by + r * .12)}V${f1(by + len)}a${f1(dw)} ${f1(dw)} 0 0 0 ${f1(2 * dw)} 0V${f1(by + r * .12)}" fill="none" stroke="${C.choco}" stroke-width="2.4"/>`; };
    let sp = '';
    for (let i = 0; i < spr * 3 && sp.split('<rect').length <= spr; i++) {
      const x = cx + (rnd(seed + i, 1) - .5) * 1.5 * r, y = by - (.18 + rnd(seed + i, 2) * .7) * r;
      if ((x - cx) ** 2 + (by - y) ** 2 > (r * .82) ** 2) continue;
      sp += `<rect x="${f1(x - r * .08)}" y="${f1(y - r * .028)}" width="${f1(r * .16)}" height="${f1(r * .056)}" rx="${f1(r * .028)}" fill="${SPR[(seed + i) % SPR.length]}" transform="rotate(${Math.round(rnd(seed + i, 3) * 180)} ${f1(x)} ${f1(y)})"/>`;
    }
    return `<g class="ek-scoop" style="--i:${k}">
      <path d="M${f1(cx - r)} ${by}A${r} ${r} 0 0 1 ${f1(cx + r)} ${by}${bumps}Z" fill="url(#${id}-${fl})" stroke="${C.choco}" stroke-width="2.6" stroke-linejoin="round"/>
      ${drip(cx - r * .48, r * .42)}${drip(cx + r * .3, r * .28)}
      <ellipse cx="${f1(cx - r * .44)}" cy="${f1(by - r * .52)}" rx="${f1(r * .12)}" ry="${f1(r * .23)}" fill="#fff" opacity=".6" transform="rotate(40 ${f1(cx - r * .44)} ${f1(by - r * .52)})"/>
      <circle cx="${f1(cx - r * .2)}" cy="${f1(by - r * .8)}" r="${f1(r * .05)}" fill="#fff" opacity=".7"/>
      ${fl === 'choco' ? '' : sp}
      ${fl === 'choco' ? `<path d="M${f1(cx - r * .62)} ${f1(by - r * .5)}q${f1(r * .3)} ${f1(-r * .3)} ${f1(r * .6)} ${f1(-r * .05)}t${f1(r * .62)} ${f1(-r * .08)}" fill="none" stroke="${FL.van[1]}" stroke-width="${f1(r * .08)}" stroke-linecap="round" opacity=".9"/>` : ''}
    </g>`;
  };

  // cone wafel (top = garis bibir atas)
  const CONE = (id, cx, top, w, h) => {
    const L = cx - w / 2, R = cx + w / 2, tip = top + h, d = `M${L} ${top}L${cx} ${tip}L${R} ${top}Z`;
    let lines = '';
    for (let t = -h; t < w + h; t += 14) lines += `M${f1(L + t)} ${top}l${f1(h * .55)} ${h}M${f1(R - t)} ${top}l${f1(-h * .55)} ${h}`;
    return `<g class="ek-cone">
      <clipPath id="${id}-cc"><path d="${d}"/></clipPath>
      <path d="${d}" fill="${C.waf}"/>
      <g clip-path="url(#${id}-cc)"><path d="${lines}" stroke="${C.wafD}" stroke-width="2.2" fill="none"/><path d="M${L} ${top}L${cx} ${tip}" stroke="#fff" stroke-opacity=".25" stroke-width="10" fill="none"/></g>
      <path d="${d}" fill="none" stroke="${C.choco}" stroke-width="2.8" stroke-linejoin="round"/>
      <rect x="${L - 6}" y="${top - 8}" width="${w + 12}" height="16" rx="8" fill="${C.wafL}" stroke="${C.choco}" stroke-width="2.6"/>
      <path d="M${L + 4} ${top - 2}h${w - 8}" stroke="${C.wafD}" stroke-width="2" stroke-dasharray="7 6" stroke-linecap="round"/>
    </g>`;
  };

  const CHERRY = (cx, cy, r) => `<g class="ek-cherry">
    <path d="M${cx} ${f1(cy - r * .7)}q${f1(r * .2)} ${f1(-r * 1.3)} ${f1(r * 1.5)} ${f1(-r * 1.9)}" fill="none" stroke="${C.choco}" stroke-width="2.4" stroke-linecap="round"/>
    <circle cx="${cx}" cy="${cy}" r="${r}" fill="${C.cherry}" stroke="${C.choco}" stroke-width="2.4"/>
    <ellipse cx="${f1(cx - r * .35)}" cy="${f1(cy - r * .35)}" rx="${f1(r * .22)}" ry="${f1(r * .32)}" fill="#fff" opacity=".7" transform="rotate(30 ${f1(cx - r * .35)} ${f1(cy - r * .35)})"/>
  </g>`;

  // lilin angka usia (base = garis dasar teks)
  const ageOf = (v) => String(v || '').trim().replace(/^ke-?\s*/i, '').replace(/\s*tahun$/i, '').slice(0, 3);
  const CANDLE = (id, age, cx, base, fs) => {
    if (!age) return '';
    const len = age.length, size = Math.round(fs * (len > 2 ? .62 : len > 1 ? .84 : 1)), top = base - size * .74, ft = top - 40;
    return `<g class="ek-candle">
      <path d="M${cx} ${f1(top + 2)}v-12" stroke="${C.choco}" stroke-width="2.4" stroke-linecap="round"/>
      <circle class="ek-glow" cx="${cx}" cy="${f1(ft + 20)}" r="20" fill="${C.lemon}" opacity=".35"/>
      <g class="ek-flame"><path d="M${cx} ${f1(ft)}c6 8 10 14 10 19a10 10 0 0 1-20 0c0-5 4-11 10-19z" fill="${C.lemon}" stroke="${C.choco}" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M${cx} ${f1(ft + 10)}c3 4 5 7 5 10a5 5 0 0 1-10 0c0-3 2-6 5-10z" fill="#ff9d5c"/></g>
      <text x="${cx}" y="${base}" text-anchor="middle" font-family="Shrikhand, Georgia, cursive" font-size="${size}" fill="#fff" stroke="${C.choco}" stroke-width="8" stroke-linejoin="round">${age}</text>
      <text x="${cx}" y="${base}" text-anchor="middle" font-family="Shrikhand, Georgia, cursive" font-size="${size}" fill="url(#${id}-cs)" stroke="#fff" stroke-width="1.5">${age}</text>
    </g>`;
  };

  // es loli bersalut cokelat
  const POPSICLE = (id, x, y, w, h, body, rot = 0, seed = 3) => {
    const d = `M${x} ${y + w / 2}a${w / 2} ${w / 2} 0 0 1 ${w} 0V${y + h - 10}a10 10 0 0 1-10 10H${x + 10}a10 10 0 0 1-10-10Z`;
    const s = w / 4, dl = [14, 6, 20, 9];
    let dip = `M${x - 2} ${y - 2}H${x + w + 2}V${f1(y + h * .4)}`;
    for (let j = 0; j < 4; j++) dip += `q${f1(-s / 2)} ${dl[j]} ${f1(-s)} 0`;
    dip += `V${y - 2}Z`;
    const sp = Array.from({ length: 6 }, (_, i) => { const px = x + 8 + rnd(seed + i, 1) * (w - 16), py = y + 10 + rnd(seed + i, 2) * (h * .4 - 16);
      return `<rect x="${f1(px - 4)}" y="${f1(py - 1.4)}" width="8" height="2.8" rx="1.4" fill="${SPR[(seed + i) % SPR.length]}" transform="rotate(${Math.round(rnd(seed + i, 3) * 180)} ${f1(px)} ${f1(py)})"/>`; }).join('');
    return `<g class="ek-pop" transform="rotate(${rot} ${x + w / 2} ${y + h})">
      <rect x="${x + w / 2 - 7}" y="${y + h - 12}" width="14" height="50" rx="7" fill="#f2d3a0" stroke="${C.choco}" stroke-width="2.6"/>
      <clipPath id="${id}-pc"><path d="${d}"/></clipPath>
      <path d="${d}" fill="${body}"/>
      <g clip-path="url(#${id}-pc)"><path d="${dip}" fill="${C.chocoL}"/><rect x="${x + 9}" y="${f1(y + h * .48)}" width="7" height="${f1(h * .36)}" rx="3.5" fill="#fff" opacity=".45"/>${sp}</g>
      <path d="${d}" fill="none" stroke="${C.choco}" stroke-width="2.6" stroke-linejoin="round"/>
    </g>`;
  };

  // gelas kertas bergaris berisi satu scoop & wafer gulung
  const CUP = (id, cx, by, w, fl, seed = 9) => {
    const top = by - w * .66, bw = w * .7;
    const d = `M${f1(cx - w / 2)} ${f1(top)}H${f1(cx + w / 2)}L${f1(cx + bw / 2)} ${by}H${f1(cx - bw / 2)}Z`;
    const st = Array.from({ length: 6 }, (_, i) => `<path d="M${f1(cx - w / 2 + i * w / 5 - 4)} ${f1(top)}h${f1(w / 10)}L${f1(cx - bw / 2 + i * bw / 5 + 2)} ${by}h${f1(-w / 10)}Z"/>`).join('');
    return `<g class="ek-cup">
      <rect x="${f1(cx + w * .1)}" y="${f1(top - w * .95)}" width="${f1(w * .16)}" height="${f1(w * .7)}" rx="3" fill="${C.wafL}" stroke="${C.choco}" stroke-width="2.4" transform="rotate(22 ${f1(cx + w * .18)} ${f1(top - w * .6)})"/>
      ${SCOOP(id, fl, cx, f1(top + 3), f1(w * .46), 9, seed, 5)}
      <clipPath id="${id}-cu"><path d="${d}"/></clipPath>
      <path d="${d}" fill="#fff"/>
      <g clip-path="url(#${id}-cu)" fill="${C.pinkL}">${st}</g>
      <path d="${d}" fill="none" stroke="${C.choco}" stroke-width="2.6" stroke-linejoin="round"/>
      <rect x="${f1(cx - w / 2 - 4)}" y="${f1(top - 4)}" width="${f1(w + 8)}" height="10" rx="5" fill="${C.pink}" stroke="${C.choco}" stroke-width="2.4"/>
    </g>`;
  };

  const SPARK = (x, y, s, fill) => `<path class="ek-spark" d="M${x} ${y - s}C${x + s * .15} ${y - s * .15} ${x + s * .15} ${y - s * .15} ${x + s} ${y}C${x + s * .15} ${y + s * .15} ${x + s * .15} ${y + s * .15} ${x} ${y + s}C${x - s * .15} ${y + s * .15} ${x - s * .15} ${y + s * .15} ${x - s} ${y}C${x - s * .15} ${y - s * .15} ${x - s * .15} ${y - s * .15} ${x} ${y - s}Z" fill="${fill}" stroke="${C.choco}" stroke-width="1.6" stroke-linejoin="round"/>`;

  // sampul: es loli · cone 3 scoop + lilin angka · gelas es krim (kotak 0 0 360 400)
  const SCENE = (id, age, photo) => `<svg class="ek-scene__svg" viewBox="0 0 360 400" aria-hidden="true">${DEFS(id)}
    ${POPSICLE(id, 30, 188, 60, 132, FL.straw[1], -13, 3)}
    ${CUP(id, 302, 382, 76, 'choco', 11)}
    ${CONE(id, 180, 238, 100, 156)}
    ${photo ? '' : SCOOP(id, 'straw', 180, 242, 56, 0, 1, 8) + SCOOP(id, 'mint', 180, 192, 47, 1, 21, 7) + SCOOP(id, 'van', 180, 150, 39, 2, 41, 6)}
    <g class="ek-top">${photo ? CANDLE(id, age, 180, 108, 84) : CANDLE(id, age, 180, 126, 90) + CHERRY(age ? 230 : 180, age ? 166 : 104, 10)}</g>
    ${SPARK(108, 92, 9, C.lemon)}${SPARK(258, 70, 7, '#fff')}${SPARK(292, 196, 8, C.mint)}${SPARK(62, 150, 6, '#fff')}
  </svg>`;

  // tirai pembuka: cone kosong, scoop dijatuhkan satu per satu (kotak 0 0 240 400)
  const DROP = (id, age) => `<svg class="ek-drop__svg" viewBox="0 0 240 400" aria-hidden="true">${DEFS(id)}
    ${CONE(id, 120, 238, 100, 156)}
    ${SCOOP(id, 'straw', 120, 242, 56, 0, 1, 8)}${SCOOP(id, 'mint', 120, 192, 47, 1, 21, 7)}${SCOOP(id, 'van', 120, 150, 39, 2, 41, 6)}
    <g class="ek-top">${CANDLE(id, age, 120, 126, 90)}${CHERRY(age ? 170 : 120, age ? 166 : 104, 10)}</g>
  </svg>`;

  // sundae di gelas kaki dengan lilin angka (kotak 0 -40 240 270)
  const SUNDAE = (id, age) => `<svg class="ek-sundae" viewBox="0 -40 240 272" aria-hidden="true">${DEFS(id)}
    <rect x="160" y="40" width="16" height="74" rx="4" fill="${C.wafL}" stroke="${C.choco}" stroke-width="2.4" transform="rotate(24 168 77)"/>
    <path d="M163 52l12 5M160 64l12 5M157 76l12 5" stroke="${C.wafD}" stroke-width="2" transform="rotate(24 168 77)"/>
    ${SCOOP(id, 'straw', 70, 126, 42, 0, 2, 6)}${SCOOP(id, 'mint', 170, 126, 42, 1, 12, 6)}${SCOOP(id, 'choco', 120, 102, 38, 2, 31, 0)}
    <path d="M34 128H206C206 160 176 184 132 188H108C64 184 34 160 34 128Z" fill="#fff" fill-opacity=".72" stroke="${C.choco}" stroke-width="2.8" stroke-linejoin="round"/>
    <path d="M44 146C60 168 92 178 120 178S180 168 196 146" fill="none" stroke="${C.pink}" stroke-width="7" stroke-linecap="round" opacity=".55"/>
    <path d="M52 140c6 14 18 22 30 26" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/>
    <rect x="28" y="121" width="184" height="13" rx="6.5" fill="#fff" stroke="${C.choco}" stroke-width="2.6"/>
    <rect x="111" y="186" width="18" height="24" fill="#fff" stroke="${C.choco}" stroke-width="2.6"/>
    <ellipse cx="120" cy="214" rx="48" ry="10" fill="#fff" stroke="${C.choco}" stroke-width="2.6"/>
    <g class="ek-top">${CANDLE(id, age, 120, 76, 84)}${CHERRY(age ? 46 : 120, age ? 92 : 62, 10)}</g>
    ${SPARK(20, 40, 8, C.lemon)}${SPARK(222, 10, 7, C.mint)}${SPARK(214, 196, 6, '#fff')}
  </svg>`;

  // cone mini (penutup)
  const MINICONE = (id, fl, fl2) => `<svg class="ek-mini" viewBox="0 0 120 200" aria-hidden="true">${DEFS(id)}
    ${CONE(id, 60, 108, 62, 88)}${SCOOP(id, fl, 60, 112, 36, 0, 5, 6)}${fl2 ? SCOOP(id, fl2, 60, 80, 30, 1, 15, 5) : ''}${CHERRY(fl2 ? 64 : 60, fl2 ? 46 : 74, 8)}
  </svg>`;

  // kotak kado
  const GIFTBOX = `<svg class="ek-giftbox" viewBox="0 0 120 120" aria-hidden="true">
    <path d="M60 34C50 14 30 14 32 26c2 10 18 9 28 8zM60 34c10-20 30-20 28-8-2 10-18 9-28 8z" fill="${C.pink}" stroke="${C.choco}" stroke-width="2.5" stroke-linejoin="round"/>
    <rect x="22" y="56" width="76" height="56" rx="5" fill="${C.mint}" stroke="${C.choco}" stroke-width="3"/>
    <rect x="16" y="36" width="88" height="22" rx="5" fill="#b4ead5" stroke="${C.choco}" stroke-width="3"/>
    <rect x="52" y="36" width="16" height="76" fill="${C.pink}" stroke="${C.choco}" stroke-width="2.5"/>
    <g>${[[32, 72, 0], [86, 94, 1], [36, 100, 2], [84, 68, 3]].map(([x, y, i]) => `<rect x="${x - 5}" y="${y - 1.6}" width="10" height="3.2" rx="1.6" fill="${SPR[i]}" transform="rotate(${i * 50 + 20} ${x} ${y})"/>`).join('')}</g>
  </svg>`;

  // tepi krim meleleh di bawah tiap bagian (warna = latar bagian itu sendiri)
  const DRIP = (seed) => {
    let x = 400, d = 'M0 0H400V8', i = 0;
    while (x > 0) {
      const gap = 16 + rnd(seed + i, 1) * 26, x2 = Math.max(0, x - gap);
      d += `Q${f1((x + x2) / 2)} 13 ${f1(x2)} 8`; x = x2; if (x < 24) break;
      const dw = 10 + rnd(seed + i, 2) * 8, L = 8 + rnd(seed + i, 3) * 20;
      d += `C${f1(x)} ${f1(8 + L * .55)} ${f1(x - 1)} ${f1(8 + L)} ${f1(x - dw / 2)} ${f1(8 + L)}C${f1(x - dw + 1)} ${f1(8 + L)} ${f1(x - dw)} ${f1(8 + L * .55)} ${f1(x - dw)} 8`;
      x -= dw; i++;
    }
    return `<svg class="ek-drip" viewBox="0 0 400 36" preserveAspectRatio="none" aria-hidden="true"><path d="${d}L0 8Z" fill="currentColor"/></svg>`;
  };

  // meses: melayang di sampul & hujan saat dibuka
  const sprinkles = (n, k) => Array.from({ length: n }, (_, i) =>
    `<i style="left:${f1(rnd(i, k) * 96 + 2)}%;top:${f1(rnd(i, k + 1) * 92 + 3)}%;--c:${SPR[i % SPR.length]};--r:${Math.round(rnd(i, k + 2) * 360)}deg;--d:${(rnd(i, k + 3) * 1.3).toFixed(2)}s"></i>`).join('');

  window.UndanganTheme = {
    render(d, h) {
      const c = d.child, g = d.groom, b = d.bride, e0 = d.events[0] || {};
      const nick = c.nick || c.name || 'Si Kecil';
      const age = ageOf(c.age);
      const title = (e) => (!e.title || e.title === 'Akad Nikah' ? 'Pesta Ulang Tahun' : e.title === 'Resepsi' ? 'Tiup Lilin & Potong Kue' : e.title);
      const t = (s) => h.time(s).replace(':', '.');
      const dt0 = h.parseDate(e0.start);
      const bornDate = c.born ? h.date(c.born) : '';
      const parents = [g.name ? `Bapak ${h.esc(g.name)}` : '', b.name ? `Ibu ${h.esc(b.name)}` : ''].filter(Boolean);
      const head = (shot, label, text) => `<header class="ek-head"><small class="ek-tag"${shot ? ` data-shot="${shot}"` : ''}>${label}</small><h2>${text}</h2></header>`;
      let ds = 0; const drip = () => DRIP(7 + (ds++) * 13);

      const parent = (p, role) => p.name ? `
        <article class="ek-parent ek-card" data-reveal>
          ${p.photo ? `<div class="ek-parent__photo">${h.img(p.photo, p.name)}</div>` : `<span class="ek-parent__ini" aria-hidden="true">${h.esc(p.name.trim()[0] || '')}</span>`}
          <div><small>${role}</small><h3>${role === 'Ayah' ? 'Bapak' : 'Ibu'} ${h.esc(p.name)}</h3>
          ${p.ig ? `<a href="https://instagram.com/${h.esc(p.ig)}" target="_blank" rel="noopener">@${h.esc(p.ig)}</a>` : ''}</div>
        </article>` : '';

      const event = (e, i) => {
        const dt = h.parseDate(e.start);
        const full = h.date(e.start), month = full.replace(/^\S+,?\s*\d+\s*/, '');
        return `
        <div class="ek-tk" data-reveal>
        <article class="ek-order ${i % 2 ? 'ek-order--alt' : ''}">
          <header class="ek-order__top"><span>Pesanan #${String(i + 1).padStart(2, '0')}</span><span>Menu Spesial</span></header>
          <div class="ek-order__date"><b>${dt ? dt.getDate() : ''}</b><span><i>${h.esc(full.split(',')[0])}</i>${h.esc(month)}</span></div>
          <h3 class="ek-order__title">${h.esc(title(e))}</h3>
          <p class="ek-order__time">Pukul ${h.esc(t(e.start))}${e.end ? '–' + h.esc(t(e.end)) : ' – selesai'} ${h.esc(e.tz || 'WIB')}</p>
          <div class="ek-order__place"><b>${h.esc(e.place)}</b>${e.address ? `<span>${h.esc(e.address)}</span>` : ''}</div>
          <div class="ek-order__btns">
            ${e.maps ? `<a class="ek-btn ek-btn--sm" href="${h.esc(h.mapsUrl(e))}" target="_blank" rel="noopener">${I.pin}<span>Denah Lokasi</span></a>` : ''}
            <a class="ek-btn ek-btn--sm ek-btn--van" href="${h.esc(h.calendarUrl({ ...e, title: title(e) }, d))}" target="_blank" rel="noopener">${I.cal}<span>Simpan Tanggal</span></a>
          </div>
        </article></div>`;
      };

      const cell = (k, label) => `<div><span data-cd="${k}">00</span><small>${label}</small></div>`;
      const gift = (label, main, sub, copy) => `
        <div class="ek-tk" data-reveal><article class="ek-gift">
          <div><small>${label}</small>${main}${sub ? `<span>${sub}</span>` : ''}</div>
          <button type="button" class="ek-btn ek-btn--copy" data-copy="${h.esc(copy)}" data-copied="Tersalin!">Salin</button>
        </article></div>`;

      return `
<!-- Sampul: kedai es krim, cone 3 scoop dengan lilin angka usia -->
<section class="ek-cover" id="cover">
  <div class="ek-c-bg" aria-hidden="true"></div>
  <div class="ek-c-spr" aria-hidden="true">${sprinkles(26, 1)}</div>
  <div class="ek-awning" aria-hidden="true"></div>
  <div class="ek-c-top">
    <span class="ek-stub">${I.cone}<span>Undangan Manis</span></span>
    <p class="ek-c-title">Pesta Ulang Tahun</p>
  </div>
  <div class="ek-scene">
    ${SCENE('ekc', age, d.cover)}
    ${d.cover ? `<div class="ek-scene__photo">${h.img(d.cover, 'Foto ' + nick)}</div>` : ''}
  </div>
  <div class="ek-c-name">
    <h1>${h.esc(nick)}</h1>
    ${c.name && c.name !== nick ? `<p>${h.esc(c.name)}</p>` : ''}
    ${age ? `<span class="ek-c-age">Ulang Tahun ke-${h.esc(age)}</span>` : ''}
  </div>
  <div class="ek-guest">
    <span class="ek-guest__ic" aria-hidden="true">${I.cone}</span>
    <div><small>Kepada Yth.</small><b>${h.esc(h.guest || 'Bapak/Ibu/Saudara/i')}</b></div>
  </div>
  ${dt0 ? `<p class="ek-c-date">${h.esc(h.date(e0.start))}</p>` : ''}
  <div class="ek-c-actions">
    <button type="button" class="ek-btn ek-btn--big" data-open>${I.heart}<span>Buka Undangan</span></button>
  </div>
  <div class="ek-floor" aria-hidden="true"></div>
  <div class="ek-open" aria-hidden="true">
    <div class="ek-drop">${DROP('eko', age)}</div>
    <p class="ek-open__hi">Selamat Datang!</p>
    <div class="ek-rain">${sprinkles(48, 11)}</div>
  </div>
</section>

<main id="main">
  <!-- 1. Sapaan + Si Kecil -->
  <section class="ek-sec ek-sec--van ek-kid" data-shot="couple">
    <p class="ek-hello" data-reveal><span>Ayo datang ke pesta!</span></p>
    <p class="ek-lead" data-reveal>Dengan penuh sukacita, kami mengundang Bapak/Ibu/Saudara/i serta adik-adik untuk ikut memeriahkan pesta ulang tahun buah hati kami:</p>
    <article class="ek-profile" data-reveal>
      <div class="ek-profile__awn" aria-hidden="true"></div>
      <span class="ek-ribbon">${age ? `Ulang Tahun ke-${h.esc(age)}` : 'Si Bintang Pesta'}</span>
      <div class="ek-profile__art">
        ${c.photo ? `<div class="ek-profile__photo">${h.img(c.photo, 'Foto ' + nick)}</div>${age ? `<span class="ek-agebadge" aria-label="Ulang tahun ke-${h.esc(age)}"><small>ke-</small><b>${h.esc(age)}</b></span>` : ''}` : SUNDAE('eks', age)}
      </div>
      <h3 class="ek-profile__name">${h.esc(c.name || nick)}</h3>
      ${c.nick && c.name && c.nick !== c.name ? `<p class="ek-profile__nick">Panggilan <b>${h.esc(c.nick)}</b></p>` : ''}
      ${c.info ? `<p class="ek-profile__info">${h.esc(c.info)}</p>` : ''}
      ${bornDate ? `<p class="ek-profile__born">${I.heart}<span>Lahir ${h.esc(bornDate)}</span></p>` : ''}
      ${parents.length ? `<div class="ek-profile__parents"><small>Buah hati dari</small><p>${parents.join(' <i>&amp;</i> ')}</p></div>` : ''}
    </article>
    ${c.meaning ? `<figure class="ek-meaning" data-reveal><small>Arti Nama</small><p>${h.esc(c.meaning)}</p></figure>` : ''}
    ${drip()}
  </section>

  ${d.couplephoto && d.couplephoto !== d.cover && parents.length ? `
  <!-- 2. Keluarga (bila ada foto keluarga) -->
  <section class="ek-sec ek-sec--mint ek-family">
    ${head('', 'Tuan Rumah', 'Ayah &amp; Bunda')}
    <div class="ek-family__photo" data-reveal>${h.img(d.couplephoto, 'Foto keluarga')}</div>
    <div class="ek-parents">${parent(g, 'Ayah')}${parent(b, 'Ibu')}</div>
    ${drip()}
  </section>` : ''}

  ${d.quote ? `
  <!-- 3. Kutipan (hanya bila diisi) -->
  <section class="ek-sec ek-sec--pink ek-pray">
    ${head('', 'Sepatah Kata', 'Harapan Kami')}
    <figure class="ek-quote" data-reveal>
      <blockquote>${h.esc(d.quote)}</blockquote>${d.quoteSource ? `<figcaption>${h.esc(d.quoteSource)}</figcaption>` : ''}
    </figure>
    ${drip()}
  </section>` : ''}

  <!-- 4. Acara (kertas pesanan) & hitung mundur (papan menu kapur) -->
  <section class="ek-sec ek-sec--mint ek-events">
    ${head('events', 'Waktu &amp; Tempat', 'Menu Acara')}
    ${d.events.map(event).join('')}
    ${e0.start ? `<div class="ek-board" data-countdown="${h.esc(e0.start)}" data-shot="countdown" data-reveal>
      <div class="ek-board__in">
        <p class="ek-board__cap">Pesta dimulai dalam…</p>
        <div class="ek-board__grid">${cell('d', 'Hari')}${cell('h', 'Jam')}${cell('m', 'Menit')}${cell('s', 'Detik')}</div>
        <p class="ek-board__foot">Jangan sampai ketinggalan es krimnya!</p>
        <svg class="ek-board__doodle ek-board__doodle--l" viewBox="0 0 40 60" aria-hidden="true"><path d="M10 26l10 30 10-30M8 26a12 12 0 0 1 24 0zM13 32l12 8M14 40l9 6"/></svg>
        <svg class="ek-board__doodle ek-board__doodle--r" viewBox="0 0 40 60" aria-hidden="true"><path d="M8 8a12 12 0 0 1 24 0v26a4 4 0 0 1-4 4H12a4 4 0 0 1-4-4zM20 38v16M14 16v14"/></svg>
      </div>
    </div>` : ''}
    ${drip()}
  </section>

  ${d.dishes.length ? `
  <section class="ek-sec ek-sec--pink ek-menu">
    ${head('', 'Jamuan', 'Daftar Menu')}
    <article class="ek-dishes" data-reveal>
      <div class="ek-dishes__pops" aria-hidden="true"><svg viewBox="0 0 200 120">${POPSICLE('ekm1', 40, 8, 46, 84, FL.mint[1], -18, 5)}${POPSICLE('ekm2', 112, 8, 46, 84, FL.van[1], 18, 8)}</svg></div>
      <p class="ek-dishes__title">Menu Hari Ini</p>
      <ul>${d.dishes.map((x, i) => `<li><span class="ek-dishes__dot" style="--c:${[FL.straw[1], FL.mint[1], FL.choco[1], FL.van[2]][i % 4]}"></span><span class="ek-dishes__name">${h.esc(x)}</span><span class="ek-dishes__lead"></span>${I.heart}</li>`).join('')}</ul>
      <p class="ek-dishes__note">Semua menu gratis untuk tamu kecil maupun besar, ayo berpesta bersama ${h.esc(nick)}!</p>
    </article>
    ${drip()}
  </section>` : ''}

  ${d.story.length ? `
  <section class="ek-sec ek-sec--van">
    ${head('story', 'Cerita Si Kecil', 'Kisah Manis')}
    <ol class="ek-story">${d.story.map((s, i) => `
      <li class="ek-story__item ek-story__item--${i % 3}" data-reveal>${DRIP(90 + i * 7).replace('ek-drip', 'ek-story__drip')}<span class="ek-story__no" aria-hidden="true">Sendok ${i + 1}</span><small>${h.esc(s.date)}</small><h3>${h.esc(s.title)}</h3><p>${h.esc(s.text)}</p></li>`).join('')}
    </ol>
    ${drip()}
  </section>` : ''}

  ${d.gallery.length ? `
  <section class="ek-sec ek-sec--mint">
    ${head('gallery', 'Galeri', 'Momen Si Kecil')}
    <div class="ek-gallery">${d.gallery.map((u, i) => `
      <button class="ek-shot" data-reveal data-zoom="${h.esc(u)}" aria-label="Perbesar foto ${i + 1}">${h.img(u, 'Foto ' + (i + 1))}</button>`).join('')}
    </div>
    ${drip()}
  </section>` : ''}

  <section class="ek-sec ek-sec--waf ek-rsvp" id="ek-rsvp">
    ${head('rsvp', 'Konfirmasi Kehadiran', 'Pesan Tempat')}
    <form class="ek-form" data-rsvp data-reveal>
      <p class="ek-form__top"><span>Kartu Pesanan</span><b>No. ${h.esc(age || '01')}</b></p>
      <label>Nama<input name="nama" maxlength="60" required autocomplete="name"></label>
      <fieldset class="ek-choice"><legend>Kehadiran</legend>
        <label><input type="radio" name="hadir" value="Hadir" checked><span>Hadir</span></label>
        <label><input type="radio" name="hadir" value="Tidak Hadir"><span>Tidak Hadir</span></label>
        <label><input type="radio" name="hadir" value="Masih Ragu"><span>Ragu</span></label>
      </fieldset>
      <label>Jumlah Tamu<select name="jumlah"><option>1</option><option>2</option><option>3</option><option>4</option><option>5</option></select></label>
      <label>Ucapan &amp; Doa<textarea name="ucapan" rows="3" maxlength="500" placeholder="Tulis ucapan selamat untuk ${h.esc(nick)}"></textarea></label>
      <button type="submit" class="ek-btn ek-btn--pink">${I.send}<span>Kirim</span></button>
      <p class="ek-form__done" data-rsvp-done hidden>Terima kasih! Sampai jumpa di pesta ${h.esc(nick)}!</p>
    </form>
    ${drip()}
  </section>

  ${d.gifts.length || d.giftAddress ? `
  <section class="ek-sec ek-sec--pink ek-gifts">
    ${head('gift', 'Tanda Kasih', 'Kado untuk Si Kecil')}
    ${GIFTBOX}
    <p class="ek-lead" data-reveal>Kehadiran dan doa Anda sudah menjadi kado terindah bagi ${h.esc(nick)}. Bila ingin memberikan tanda kasih, dapat melalui:</p>
    ${d.gifts.map((x) => gift(h.esc(x.bank), `<b class="ek-num">${h.esc(x.number)}</b>`, x.name ? 'a.n. ' + h.esc(x.name) : '', x.number)).join('')}
    ${d.giftAddress ? gift('Kirim Kado', '', h.esc(d.giftAddress), d.giftAddress) : ''}
    ${drip()}
  </section>` : ''}

  <section class="ek-sec ek-sec--choco ek-wishes-sec">
    ${head('wishes', 'Dari Para Tamu', 'Ucapan &amp; Doa')}
    <div class="ek-wishes" data-wishes></div>
    ${drip()}
  </section>

  <footer class="ek-footer">
    <p class="ek-thanks" data-reveal><span>Terima Kasih!</span></p>
    <p class="ek-closing" data-reveal>Kehadiran dan doa Bapak/Ibu/Saudara/i serta adik-adik akan membuat pesta ${h.esc(nick)} semakin manis. Sampai jumpa di pesta es krim!</p>
    <small class="ek-footer__cap">Kami yang berbahagia</small>
    ${parents.length ? `<p class="ek-footer__host">${parents.join(' &amp; ')}</p>` : ''}
    <p class="ek-footer__nick">beserta ${h.esc(nick)}</p>
    <div class="ek-parade" aria-hidden="true">
      <svg class="ek-parade__pop" viewBox="0 0 80 190">${POPSICLE('ekf1', 10, 8, 58, 128, FL.straw[1], -6, 4)}</svg>
      ${MINICONE('ekf2', 'mint', 'straw')}
      <svg class="ek-parade__cup" viewBox="0 0 120 200">${DEFS('ekf3c')}${CUP('ekf3c', 60, 196, 84, 'van', 13)}</svg>
      ${MINICONE('ekf4', 'choco')}
    </div>
    ${d.photoCredit ? `<small class="ek-footer__fine">Foto: ${h.esc(d.photoCredit)}</small>` : ''}
    ${h.brand ? `<small class="ek-footer__fine">Undangan digital oleh ${h.esc(h.brand)}</small>` : ''}
  </footer>
</main>

<div class="ek-lightbox" hidden><button class="ek-lightbox__close" aria-label="Tutup">×</button><img alt=""></div>
<button class="ek-music" data-music aria-label="Putar/hentikan musik">${I.note}</button>`;
    },

    renderWish(w, h) {
      return `<article class="ek-wish"><header><b>${h.esc(w.nama)}</b>${w.kehadiran ? `<span>${h.esc(w.kehadiran)}</span>` : ''}</header><p>${h.esc(w.ucapan)}</p></article>`;
    },

    mount(root) {
      const lb = root.querySelector('.ek-lightbox'), img = lb.querySelector('img');
      const close = () => { lb.hidden = true; img.src = ''; };
      root.querySelectorAll('[data-zoom]').forEach((b) => b.addEventListener('click', () => { if (!b.dataset.zoom) return; img.src = b.dataset.zoom; lb.hidden = false; }));
      lb.addEventListener('click', close);
      document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
    },

    onOpen(root) {
      // scoop jatuh satu per satu ke atas cone (memantul) → lilin & ceri muncul → meses berjatuhan → isi undangan tampil
      const cover = root.querySelector('#cover');
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) { cover.classList.add('is-gone'); return Promise.resolve(); }
      cover.classList.add('is-opening');
      return new Promise((ok) => {
        setTimeout(() => { if (!document.body.classList.contains('u-slide')) cover.classList.add('is-gone'); ok(); }, 2700);
      });
    },
  };
})();
