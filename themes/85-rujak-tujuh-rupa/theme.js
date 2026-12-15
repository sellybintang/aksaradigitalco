/* Tema 85 — Rujak Tujuh Rupa (Syukuran Tujuh Bulanan modern Nusantara)
 * Tujuh bulanan yang cerah, segar & ceria-elegan: cocok untuk tingkeban Sunda, nujuh bulanan Betawi, atau syukuran umum.
 * Gaya ilustrasi modern datar ala guas. Palet: terakota, kuning mangga, pink jambu & hijau daun di atas putih gading hangat.
 * Motif: tujuh buah tropis (mangga, nanas, jambu air, bengkoang, pepaya, kedondong, jeruk bali), cobek batu & ulekan,
 * daun pisang, kelopak kembang tujuh rupa, anyaman bambu tampah. Semua ilustrasi digambar orisinal sebagai SVG/CSS di file ini.
 * Sampul: tampah anyaman + cobek di atas daun pisang dikelilingi tujuh buah, "Tujuh Bulanan", nama calon Ayah & Ibu,
 * kartu tamu berbingkai daun.
 * "Buka Undangan": tujuh buah jatuh satu per satu ke dalam cobek (masing-masing memantul), ulekan mengulek, kelopak kembang
 * tujuh rupa memercik keluar, lalu "Tujuh Bulanan" & nama muncul.
 *
 * Kolom data (tab Tujuh Bulanan):
 *   pria_* = calon Ayah (d.groom) · wanita_* = calon Ibu (d.bride) · anak_panggilan = panggilan calon bayi (opsional)
 *   anak_usia = usia kandungan · anak_keterangan = perkiraan lahir · anak_angkatan = "Kehamilan pertama" · anak_arti = harapan
 *   foto_berdua / foto_sampul (opsional) · dress_code · narahubung · susunan_acara ("09.00|Pembukaan" per baris) (semua opsional)
 *   akad_* = acara 1 (bawaan "Syukuran Tujuh Bulanan") · resepsi_* = acara 2 (opsional, bawaan "Ramah Tamah")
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
    cam: svg('<path d="M4 8h3.2L9 5.5h6L16.8 8H20v11H4z"/><circle cx="12" cy="13.2" r="3.4"/>'),
    drop: svg('<path d="M12 3.5s6 6.6 6 11a6 6 0 0 1-12 0c0-4.4 6-11 6-11z"/><path d="M9.2 14.5a2.9 2.9 0 0 0 2.6 2.8"/>'),
    bowl: svg('<path d="M3.5 11.5h17a8.5 8.5 0 0 1-17 0z"/><path d="M8 20h8M9 8c0-1.5 1.5-1.5 1.5-3M13.5 8c0-1.5 1.5-1.5 1.5-3"/>'),
    cobek: svg('<path d="M3 11h18c-.6 4.6-4.2 7.5-9 7.5S3.6 15.6 3 11z"/><path d="M13 10l6-7"/><path d="M7 21h10"/>'),
    leaf: svg('<path d="M4 20C4 10 10 4 20 4c0 10-6 16-16 16z"/><path d="M4 20l9-9"/>'),
    flower: svg('<circle cx="12" cy="12" r="2.2"/><circle cx="12" cy="6.2" r="3"/><circle cx="17.5" cy="10.2" r="3"/><circle cx="15.4" cy="16.7" r="3"/><circle cx="8.6" cy="16.7" r="3"/><circle cx="6.5" cy="10.2" r="3"/>'),
    hands: svg('<path d="M3 10.5c1.5 0 2.6.8 3.3 2l1.7 3c.6 1 1.8 1.6 3 1.6h2c1.2 0 2.4-.6 3-1.6l1.7-3c.7-1.2 1.8-2 3.3-2"/><path d="M6 20.5h12"/><path d="M12 10s-3-1.8-3-3.7a1.6 1.6 0 0 1 3-.8 1.6 1.6 0 0 1 3 .8C15 8.2 12 10 12 10z"/>'),
    shirt: svg('<path d="M9 3.5c.6 1.4 1.7 2 3 2s2.4-.6 3-2l4.5 2.5-1.6 3.6-2.4-.8V20H7.5V8.8l-2.4.8L4.5 6z"/>'),
    note: svg('<path fill="currentColor" stroke="none" d="M12 3v10.55A4 4 0 1 0 14 17V7h4V3z"/>'),
  };
  const C = {
    terra: '#c8553d', terraD: '#9e3b28', terraL: '#f7d9cc', mango: '#f4b42c', mangoD: '#dc8f16', mangoL: '#fdebb8',
    guava: '#ec6f8e', guavaD: '#c94a6b', guavaL: '#fbdbe3', leaf: '#4f9d5f', leafD: '#2f6e40', leafL: '#d8ecd6', leafM: '#73b67c',
    cream: '#fff7ec', paper: '#fffdf8', ink: '#3b2a22', stone: '#7d6c60', stoneD: '#5a4a40', stoneL: '#a08f80',
  };
  const PETAL_COLS = [C.guava, '#ffffff', C.mango, '#d8343f', '#a77bd1', '#f3894a', '#ffd6e0'];

  // PRNG kecil berbiji agar kelopak selalu di posisi yang sama
  const rng = (seed) => () => { seed |= 0; seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const n1 = (v) => Number(v.toFixed(1));

  /* ---------- tujuh buah (titik tengah 0,0 · radius ±26) ---------- */
  const NANAS_SCALES = (() => {
    let s = '';
    for (let r = 0; r < 6; r++) {
      const y = -8 + r * 6.4;
      for (let x = -12 + (r % 2) * 3; x <= 12; x += 6) if ((x / 13) ** 2 + ((y - 6) / 17) ** 2 < 0.78) s += `M${x - 2.8} ${n1(y)}l2.8 2.6 2.8-2.6`;
    }
    return s;
  })();
  const PEPAYA_SEEDS = Array.from({ length: 14 }, (_, i) => { const a = (i / 14) * Math.PI * 2; return `<circle cx="${n1(Math.cos(a) * 3.6)}" cy="${n1(2 + Math.sin(a) * 9.5)}" r="1.9"/>`; }).join('');
  const JERUK_SEG = Array.from({ length: 10 }, (_, i) => { const a = (i / 10) * Math.PI * 2; return `M0 0L${n1(Math.cos(a) * 18.5)} ${n1(Math.sin(a) * 18.5)}`; }).join('');
  const FRUIT = {
    mangga: `<path d="M-6 -21c3-3 3.4-6 2.4-9" fill="none" stroke="#6b4a2b" stroke-width="2.4" stroke-linecap="round"/>
      <path d="M-4 -28C5 -37 18 -33 23 -26C13 -21 3 -22 -4 -28Z" fill="${C.leaf}"/><path d="M-4 -28C5 -28 14 -27 23 -26" fill="none" stroke="${C.leafD}" stroke-width="1"/>
      <path d="M-21 4C-25 -12 -9 -25 7 -22C22 -19 27 -3 21 12C15 24 -2 28 -12 21C-17 17 -20 10 -21 4Z" fill="${C.mango}"/>
      <ellipse cx="-11" cy="-7" rx="8" ry="10" fill="#a8c95a" opacity=".6"/>
      <path d="M21 12C15 24 -2 28 -12 21C-2 22 14 16 21 12Z" fill="${C.mangoD}" opacity=".75"/>
      <path d="M-15 -9C-11 -17 -2 -20 5 -19C-3 -16 -9 -12 -15 -9Z" fill="#fff" opacity=".5"/>`,
    nanas: `<path d="M0 -11C-2 -21 -1 -29 0 -36C2 -28 3 -20 2 -11ZM-2 -11C-8 -17 -12 -23 -17 -25C-10 -25 -4 -19 0 -12ZM2 -11C8 -17 12 -23 17 -25C10 -25 4 -19 0 -12ZM-1 -11C-6 -19 -6 -27 -9 -32C-3 -27 0 -19 1 -11ZM1 -11C6 -19 6 -27 9 -32C3 -27 0 -19 -1 -11Z" fill="${C.leaf}"/>
      <path d="M0 -11C-1 -19 0 -27 0 -33" stroke="${C.leafD}" stroke-width="1" fill="none"/>
      <ellipse cy="7" rx="15" ry="19" fill="#f0a42a"/>
      <path d="M4 -11C14 -7 17 7 13 19C10 25 4 27 0 26C10 19 12 3 4 -11Z" fill="#c9770f" opacity=".5"/>
      <path d="${NANAS_SCALES}" fill="none" stroke="#9a5a0c" stroke-width="1.3" stroke-linecap="round" opacity=".8"/>
      <path d="M-10 -2C-9 -7 -6 -10 -3 -11" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" opacity=".5"/>`,
    jambu: `<path d="M0 -21V-28" stroke="#6b4a2b" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M0 -21C8 -21 10 -13 12 -5C15 5 20 10 18 16C16 23 6 24 0 24C-6 24 -16 23 -18 16C-20 10 -15 5 -12 -5C-10 -13 -8 -21 0 -21Z" fill="${C.guava}"/>
      <path d="M18 16C16 23 6 24 0 24C-6 24 -16 23 -18 16C-8 20 8 20 18 16Z" fill="${C.guavaD}"/>
      <path d="M-13 19q3 4 6.5 1q3 4 6.5 0q3.5 4 6.5 0q3 4 6.5-1" fill="none" stroke="#a83456" stroke-width="1.4"/>
      <path d="M-7 -12C-9 -4 -12 4 -12 10" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".55"/>`,
    bengkoang: `<path d="M0 -16V-25M0 -22c-4-2-7-1-9 1M0 -22c4-3 7-2 9 0" fill="none" stroke="#7d5a35" stroke-width="2" stroke-linecap="round"/>
      <path d="M0 -16C14 -16 23 -6 23 5C23 15 12 21 2 27L0 31L-2 27C-12 21 -23 15 -23 5C-23 -6 -14 -16 0 -16Z" fill="#ecd2a6"/>
      <path d="M23 5C23 15 12 21 2 27L0 31C2 20 14 14 23 5Z" fill="#c9a170" opacity=".7"/>
      <path d="M-18 -4c10 3 26 3 36 0M-21 7c12 3 30 3 42 0M-14 17c8 2 20 2 28 0" fill="none" stroke="#b98e5c" stroke-width="1.1" opacity=".7"/>
      <path d="M-13 -9C-9 -12 -5 -13 -2 -13" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" opacity=".6"/>`,
    pepaya: `<g transform="rotate(-28)"><ellipse rx="15.5" ry="26" fill="#6fa645"/><ellipse rx="13" ry="23.5" fill="#f28b3c"/>
      <ellipse cy="2" rx="7" ry="13" fill="#f7b66e"/><g fill="#2e2420">${PEPAYA_SEEDS}</g><path d="M-9 -16C-11 -8 -11 2 -9 10" fill="none" stroke="#ffc58f" stroke-width="2" stroke-linecap="round" opacity=".8"/></g>`,
    kedondong: `<path d="M2 -20c1-4 0-7-2-9" fill="none" stroke="#6b4a2b" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M1 -27C-8 -35 -18 -31 -21 -24C-12 -21 -5 -22 1 -27Z" fill="${C.leafM}"/>
      <ellipse cy="3" rx="18" ry="23" fill="#9cc25a" transform="rotate(10)"/>
      <path d="M17 6C14 20 4 27 -6 25C6 22 14 14 17 6Z" fill="#6f9a3a" opacity=".75"/>
      <g fill="#e6f0b8" opacity=".85"><circle cx="-6" cy="-6" r="1.2"/><circle cx="4" cy="-10" r="1"/><circle cx="8" cy="2" r="1.2"/><circle cx="-9" cy="8" r="1"/><circle cx="1" cy="12" r="1.1"/><circle cx="-2" cy="0" r=".9"/></g>
      <path d="M-11 -10C-8 -15 -4 -17 0 -17" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" opacity=".55"/>`,
    jerukbali: `<circle r="25" fill="#cfdc7c"/><circle r="22.5" fill="#fff4dc"/><circle r="19.5" fill="#f37a86"/>
      <path d="${JERUK_SEG}" stroke="#fff4dc" stroke-width="1.6"/><circle r="3.4" fill="#fff4dc"/>
      <g fill="#ffb3bb" opacity=".8"><ellipse cx="-9" cy="-7" rx="2" ry="4" transform="rotate(-50 -9 -7)"/><ellipse cx="8" cy="9" rx="2" ry="4" transform="rotate(-50 8 9)"/><ellipse cx="9" cy="-8" rx="2" ry="4" transform="rotate(40 9 -8)"/></g>`,
  };
  const FRUIT_KEYS = ['mangga', 'nanas', 'jambu', 'bengkoang', 'pepaya', 'kedondong', 'jerukbali'];
  const FRUIT_NAMES = ['Mangga', 'Nanas', 'Jambu Air', 'Bengkoang', 'Pepaya', 'Kedondong', 'Jeruk Bali'];
  const fruitIcon = (k, cls = '') => `<svg class="rj-fi ${cls}" viewBox="-32 -38 64 72" aria-hidden="true">${FRUIT[k]}</svg>`;

  /* ---------- daun pisang, kelopak, cobek ---------- */
  const LEAF = (x, y, len, rot, w = 22, cls = '') => {
    let veins = '';
    const n = Math.round(len / 13);
    for (let i = 1; i < n; i++) {
      const vx = (i / n) * len, hh = w * Math.sin(Math.PI * (vx / len)) * 0.82;
      veins += `M${n1(vx)} 0l${n1(hh * 0.55)} ${n1(-hh)}M${n1(vx)} 0l${n1(hh * 0.55)} ${n1(hh * 0.9)}`;
    }
    return `<g class="rj-leaf ${cls}" transform="translate(${x} ${y}) rotate(${rot})">
      <path d="M0 0C${n1(len * 0.25)} ${-w} ${n1(len * 0.7)} ${n1(-w * 1.05)} ${len} 0C${n1(len * 0.7)} ${n1(w * 0.95)} ${n1(len * 0.25)} ${n1(w * 0.9)} 0 0Z" fill="${C.leaf}"/>
      <path d="M0 0C${n1(len * 0.25)} ${-w} ${n1(len * 0.7)} ${n1(-w * 1.05)} ${len} 0Z" fill="${C.leafM}"/>
      <path d="${veins}" stroke="#fff" stroke-width="1" opacity=".22"/>
      <path d="M-6 0L${len} 0" stroke="${C.leafD}" stroke-width="2.2" stroke-linecap="round"/>
    </g>`;
  };
  const PETAL = (x, y, r, c) => `<ellipse cx="${x}" cy="${y}" rx="5" ry="2.6" fill="${c}" transform="rotate(${r} ${x} ${y})"${c === '#ffffff' ? ` stroke="${C.guavaL}" stroke-width=".8"` : ''}/>`;
  const PETALS = (seed, n, x0, y0, w, h) => { const r = rng(seed); let s = ''; for (let i = 0; i < n; i++) s += PETAL(n1(x0 + r() * w), n1(y0 + r() * h), Math.round(r() * 180), PETAL_COLS[i % PETAL_COLS.length]); return s; };

  // cobek dibagi dua: bagian belakang (bibir & ceruk) dan bagian depan (badan), agar buah tampak "masuk" ke dalamnya
  const COBEK_BACK = `<ellipse cx="0" cy="54" rx="70" ry="8" fill="${C.ink}" opacity=".14"/>
    <ellipse rx="74" ry="14" fill="${C.stoneL}"/><ellipse cy="1" rx="63" ry="9.5" fill="${C.stoneD}"/><ellipse cy="2.5" rx="50" ry="6" fill="#8e3b22"/>
    <ellipse cx="-14" cy="1.5" rx="14" ry="2.4" fill="#b2502d" opacity=".8"/>`;
  const COBEK_FRONT = `<path d="M-74 0A74 14 0 0 0 74 0C72 34 42 52 0 52C-42 52 -72 34 -74 0Z" fill="${C.stone}"/>
    <path d="M74 0C72 34 42 52 0 52C30 44 58 30 74 0Z" fill="${C.stoneD}" opacity=".55"/>
    <path d="M-74 0A74 14 0 0 0 74 0" fill="none" stroke="${C.stoneL}" stroke-width="3"/>
    <path d="M-58 14C-50 28 -34 36 -16 39" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".18"/>
    <g fill="${C.stoneD}" opacity=".55"><circle cx="-40" cy="24" r="1.6"/><circle cx="-12" cy="34" r="1.3"/><circle cx="22" cy="30" r="1.7"/><circle cx="44" cy="20" r="1.2"/><circle cx="-26" cy="40" r="1.1"/><circle cx="6" cy="44" r="1.4"/></g>
    <g fill="#c4b4a5" opacity=".5"><circle cx="-30" cy="18" r="1.1"/><circle cx="2" cy="24" r="1"/><circle cx="34" cy="38" r="1.1"/></g>`;
  const ULEK = `<g class="rj-ulek"><path d="M6 2L50 -54" stroke="${C.stoneD}" stroke-width="15" stroke-linecap="round"/><path d="M10 -4L47 -51" stroke="${C.stoneL}" stroke-width="4" stroke-linecap="round" opacity=".6"/></g>`;

  // susunan buah: "arc" = mengelilingi cobek (sampul & penutup) · "pile" = di dalam cobek (animasi buka)
  const ARC = [[-170, 1], [-142, .95], [-116, 1], [-90, 1.02], [-64, 1], [-38, .95], [-10, 1]].map(([a, s]) => { const r = (a * Math.PI) / 180; return [n1(180 + 128 * Math.cos(r)), n1(196 + 108 * Math.sin(r)), s]; });
  const PILE = [[136, 190, .7], [161, 182, .7], [190, 177, .72], [218, 183, .7], [240, 192, .64], [150, 163, .66], [206, 158, .7]];
  const STAGE = (layout = 'arc', cls = '') => {
    const pos = layout === 'pile' ? PILE : ARC;
    const fruits = FRUIT_KEYS.map((k, i) => { const [x, y, s] = pos[i]; return `<g transform="translate(${x} ${y}) scale(${s})"><g class="rj-fruit" style="--k:${i}">${FRUIT[k]}</g></g>`; }).join('');
    return `<svg class="rj-stage ${cls}" viewBox="0 0 360 280" aria-hidden="true">
      ${LEAF(176, 238, 168, 196, 26)}${LEAF(184, 238, 168, -16, 26)}${LEAF(180, 244, 120, 160, 20)}${LEAF(180, 244, 120, 20, 20)}
      <g class="rj-petals">${PETALS(layout === 'pile' ? 5 : 3, 16, 40, 236, 280, 30)}</g>
      <g transform="translate(180 204)">${COBEK_BACK}</g>
      ${layout === 'pile' ? fruits : ''}
      <g transform="translate(180 204)">${ULEK}${COBEK_FRONT}</g>
      ${layout === 'arc' ? fruits : ''}
    </svg>`;
  };

  // siluet calon ibu (menyamping, bersanggul, tangan di perut, berkain), tanpa wajah
  const MOM = `<svg class="rj-mom" viewBox="0 0 200 200" aria-hidden="true">
    ${LEAF(100, 186, 92, 192, 16)}${LEAF(100, 186, 92, -12, 16)}
    <g fill="${C.terra}">
      <circle cx="98" cy="50" r="13"/><circle cx="84" cy="45" r="8"/>
      <path d="M92 62C99 62 103 66 104 71C112 75 116 85 116 95C116 101 114 105 116 109C134 115 144 131 140 147C137 159 126 163 116 163L121 184H73L80 160C72 140 72 112 78 92C80 80 84 69 92 62Z"/>
    </g>
    <path d="M78 166H119M77 174H120" stroke="${C.mango}" stroke-width="3" opacity=".9"/>
    <path d="M90 80C92 98 96 112 104 120C110 126 118 128 126 127" fill="none" stroke="${C.cream}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M128 139c-3-3.6-8-1-6 2.8l6 5.2 6-5.2c2-3.8-3-6.4-6-2.8z" fill="${C.mangoL}"/>
    <g transform="translate(160 64) scale(.5)">${FRUIT.jambu}</g><g transform="translate(40 84) scale(.46)">${FRUIT.mangga}</g>
    ${PETALS(21, 8, 30, 20, 140, 30)}
  </svg>`;

  // percikan kelopak kembang tujuh rupa saat dibuka
  const BURST = (() => {
    const r = rng(7);
    let s = '';
    for (let i = 0; i < 42; i++) {
      const a = r() * Math.PI * 2, dist = 80 + r() * 170;
      s += `<i style="--dx:${(Math.cos(a) * dist).toFixed(0)}px;--dy:${(Math.sin(a) * dist * 0.85 - 70).toFixed(0)}px;--r:${Math.round(r() * 540 - 270)}deg;--d:${(r() * 0.3).toFixed(2)}s;--c:${PETAL_COLS[i % PETAL_COLS.length]}"></i>`;
    }
    return s;
  })();

  const WORD = (cls) => `<p class="rj-word ${cls}" aria-label="Tujuh Bulanan">${['Tujuh', 'Bulanan'].map((w, j) => `<span class="rj-word__w">${[...w].map((ch, i) => `<span style="--i:${i + j * 6}">${ch}</span>`).join('')}</span>`).join('')}</p>`;

  const progIcon = (t) => {
    const s = String(t).toLowerCase();
    if (/rujak|ulek/.test(s)) return I.cobek;
    if (/siram|air|mandi/.test(s)) return I.drop;
    if (/doa|pengajian|tahlil|ibadah|syukur|tausiyah|maryam|yusuf|baca/.test(s)) return I.hands;
    if (/foto|photo|dokumentasi/.test(s)) return I.cam;
    if (/makan|hidang|santap|ramah|tumpeng|bubur|jamuan|snack/.test(s)) return I.bowl;
    if (/kado|hadiah|souvenir/.test(s)) return I.gift;
    if (/sambut|pembuka|pembukaan|registrasi|kedatangan/.test(s)) return I.leaf;
    return I.flower;
  };
  let wishNo = 0;
  const TONE = ['terra', 'mango', 'guava', 'leaf'];

  window.UndanganTheme = {
    render(d, h) {
      const c = d.child, g = d.groom, b = d.bride, e0 = d.events[0] || {};
      const names = [g.nick, b.nick].filter(Boolean).join(' & ') || 'Ayah & Ibu';
      const baby = c.nick || 'Si Kecil';
      const title = (e) => (!e.title || e.title === 'Akad Nikah' ? 'Syukuran Tujuh Bulanan' : e.title === 'Resepsi' ? 'Ramah Tamah' : e.title);
      const t = (s) => h.time(s).replace(':', '.');
      const photo = d.noPhoto ? '' : d.couplephoto || d.cover;
      const dt0 = h.parseDate(e0.start);
      const head = (shot, tag, text, tone = 'terra') => `<header class="rj-head rj-head--${tone}"><span class="rj-kick"${shot ? ` data-shot="${shot}"` : ''}>${tag}</span><h2>${text}</h2><i class="rj-head__fruits" aria-hidden="true">${['mangga', 'jambu', 'kedondong'].map((k) => fruitIcon(k)).join('')}</i></header>`;
      const digits = String(d.contact || '').replace(/\D/g, '');
      const wa = digits.length >= 9 ? 'https://wa.me/' + (digits.startsWith('0') ? '62' + digits.slice(1) : digits) : '';
      const facts = [c.age ? ['Usia kandungan', c.age] : null, c.info ? ['Perkiraan lahir', c.info] : null, c.year ? ['Penantian', c.year] : null].filter(Boolean);

      const parent = (p, role, fruit, tone) => p.name ? `
        <article class="rj-parent rj-parent--${tone}" data-reveal>
          <span class="rj-parent__badge">${fruitIcon(fruit)}</span>
          <small>${role}</small>
          <h3>${h.esc(p.name)}</h3>
          ${p.parents ? `<p>${h.esc(p.parents)}</p>` : ''}
          ${p.ig ? `<a class="rj-ig" href="https://instagram.com/${h.esc(p.ig)}" target="_blank" rel="noopener">@${h.esc(p.ig)}</a>` : ''}
        </article>` : '';

      const event = (e, i) => {
        const dt = h.parseDate(e.start);
        const full = h.date(e.start);
        const month = full.replace(/^\S+,?\s*\d+\s*/, '');
        return `
        <article class="rj-ev rj-ev--${TONE[(i * 2) % 4]}" data-reveal>
          <div class="rj-ev__tampah"><div><small>Acara ${i + 1}</small><b>${dt ? dt.getDate() : ''}</b><span>${h.esc(month)}</span></div></div>
          <div class="rj-ev__card">
            <svg class="rj-ev__leaf rj-ev__leaf--l" viewBox="-4 -30 130 60" aria-hidden="true">${LEAF(0, 0, 120, 0, 22)}</svg>
            <svg class="rj-ev__leaf rj-ev__leaf--r" viewBox="-4 -30 130 60" aria-hidden="true">${LEAF(0, 0, 120, 0, 22)}</svg>
            <h3>${h.esc(title(e))}</h3>
            <p class="rj-ev__day">${h.esc(full.split(',')[0])}, ${h.esc(full.split(',').slice(1).join(',').trim())}</p>
            <p class="rj-ev__line">${I.clock}<span>Pukul ${h.esc(t(e.start))}${e.end ? '–' + h.esc(t(e.end)) : ' – selesai'} ${h.esc(e.tz || 'WIB')}</span></p>
            ${e.place || e.address ? `<div class="rj-ev__place">${I.pin}<div>${e.place ? `<b>${h.esc(e.place)}</b>` : ''}${e.address ? `<span>${h.esc(e.address)}</span>` : ''}</div></div>` : ''}
            <div class="rj-ev__btns">
              <a class="rj-btn rj-btn--sm" href="${h.esc(h.mapsUrl(e))}" target="_blank" rel="noopener">${I.pin}<span>Lihat Lokasi</span></a>
              <a class="rj-btn rj-btn--sm rj-btn--line" href="${h.esc(h.calendarUrl({ ...e, title: title(e) }, d))}" target="_blank" rel="noopener">${I.cal}<span>Simpan Tanggal</span></a>
            </div>
          </div>
        </article>`;
      };
      const SLICES = ['jeruk', 'mangga', 'jambu', 'kedondong'];
      const cell = (k, label, i) => `<div class="rj-cd__cell" style="--k:${i}"><div class="rj-slice rj-slice--${SLICES[i]}"><span data-cd="${k}">00</span></div><small>${label}</small></div>`;
      const gift = (label, main, sub, copy, i) => `
        <article class="rj-gift rj-gift--${TONE[i % 4]}" data-reveal>
          <span class="rj-gift__ico">${fruitIcon(FRUIT_KEYS[(i * 3) % 7])}</span>
          <div><small>${label}</small>${main}${sub ? `<span>${sub}</span>` : ''}</div>
          <button type="button" class="rj-btn rj-btn--sm rj-btn--copy" data-copy="${h.esc(copy)}" data-copied="Tersalin!">Salin</button>
        </article>`;

      return `
<!-- Sampul: tampah anyaman, cobek di atas daun pisang dikelilingi tujuh buah, "Tujuh Bulanan" -->
<section class="rj-cover" id="cover" data-shot="cover">
  <div class="rj-bg" aria-hidden="true">
    <svg class="rj-corner rj-corner--tl" viewBox="-4 -40 200 80">${LEAF(0, 0, 190, 0, 34)}</svg>
    <svg class="rj-corner rj-corner--tr" viewBox="-4 -40 200 80">${LEAF(0, 0, 190, 0, 34)}</svg>
    <svg class="rj-corner rj-corner--bl" viewBox="-4 -40 200 80">${LEAF(0, 0, 190, 0, 34)}</svg>
    <svg class="rj-corner rj-corner--br" viewBox="-4 -40 200 80">${LEAF(0, 0, 190, 0, 34)}</svg>
    <svg class="rj-fall-petals" viewBox="0 0 400 800" preserveAspectRatio="xMidYMid slice">${PETALS(41, 22, 10, 20, 380, 760)}</svg>
  </div>
  <p class="rj-c-kick"><span>Undangan Syukuran</span>${c.age ? `<i></i><span>${h.esc(c.age)}</span>` : ''}</p>
  <div class="rj-c-art"><span class="rj-tampah" aria-hidden="true"></span>${STAGE('arc')}</div>
  ${WORD('rj-c-word')}
  <div class="rj-c-names">
    <h1>${h.esc(names)}</h1>
    <p>dengan penuh syukur menanti <b>${h.esc(baby)}</b></p>
  </div>
  <div class="rj-c-guest">
    <small>Kepada Yth.</small>
    <b>${h.esc(h.guest || 'Bapak/Ibu/Saudara/i')}</b>
    <span>beserta keluarga</span>
  </div>
  ${dt0 ? `<p class="rj-c-date">${I.cal}<span>${h.esc(h.date(e0.start))}</span></p>` : ''}
  <div class="rj-c-actions"><button type="button" class="rj-btn rj-btn--big" data-open>${I.flower}<span>Buka Undangan</span></button></div>

  <!-- animasi buka: tujuh buah jatuh ke cobek → ulekan mengulek → kelopak memercik → "Tujuh Bulanan" + nama -->
  <div class="rj-op" aria-hidden="true">
    <div class="rj-op__stage"><span class="rj-tampah rj-tampah--op"></span>${STAGE('pile', 'rj-stage--op')}<div class="rj-op__burst">${BURST}</div></div>
    <p class="rj-op__kick">Syukuran</p>
    ${WORD('rj-op__word')}
    <p class="rj-op__names">${h.esc(names)}</p>
  </div>
</section>

<main id="main">
  <!-- 1. Kabar bahagia + calon bayi -->
  <section class="rj-sec rj-sec--cream rj-hello" data-shot="couple">
    <svg class="rj-deco rj-deco--tl" viewBox="-4 -40 200 80" aria-hidden="true">${LEAF(0, 0, 190, 0, 30)}</svg>
    ${head('', 'Dengan penuh syukur', 'Kabar Bahagia')}
    <p class="rj-lead" data-reveal>Buah hati kami sedang tumbuh sehat di dalam kandungan${c.age ? ` dan kini memasuki usia <b>${h.esc(c.age)}</b>` : ''}. Dengan penuh rasa syukur, kami mengundang Bapak/Ibu/Saudara/i untuk hadir dalam syukuran tujuh bulanan kami.</p>
    <article class="rj-baby" data-reveal>
      <div class="rj-baby__pic">
        ${photo ? `<figure class="rj-photo">${h.img(photo, 'Foto ' + names)}</figure>` : `<span class="rj-tampah rj-tampah--sm" aria-hidden="true"></span>${MOM}`}
      </div>
      <p class="rj-baby__kick">Sedang dinanti dengan penuh cinta</p>
      <h2 class="rj-baby__name">${h.esc(baby)}</h2>
      ${facts.length ? `<ul class="rj-facts">${facts.map(([k, v], i) => `<li class="rj-facts--${TONE[(i + 1) % 4]}"><small>${k}</small><b>${h.esc(v)}</b></li>`).join('')}</ul>` : ''}
    </article>
  </section>

  ${g.name || b.name ? `
  <section class="rj-sec rj-sec--mango rj-parents-sec">
    ${head('', 'Kami yang berbahagia', 'Calon Ayah &amp; Ibu', 'leaf')}
    <div class="rj-parents">
      ${parent(g, 'Calon Ayah', 'mangga', 'mango')}
      ${g.name && b.name ? `<span class="rj-parents__amp" aria-hidden="true">&amp;</span>` : ''}
      ${parent(b, 'Calon Ibu', 'jambu', 'guava')}
    </div>
    ${c.meaning ? `<figure class="rj-hope" data-reveal><small>Harapan kami untukmu, ${h.esc(baby)}</small><p>${h.esc(c.meaning)}</p><figcaption>— ${h.esc(names)}</figcaption></figure>` : ''}
    <p class="rj-pray" data-reveal>Mohon doa restu agar ibu dan calon buah hati diberi kesehatan dan kelancaran hingga persalinan.</p>
  </section>` : ''}

  ${d.quote ? `
  <section class="rj-sec rj-sec--leaf rj-quote-sec">
    <span class="rj-quote__fruit">${fruitIcon('jerukbali')}</span>
    <figure class="rj-quote" data-reveal><blockquote>${h.esc(d.quote)}</blockquote>${d.quoteSource ? `<figcaption>${h.esc(d.quoteSource)}</figcaption>` : ''}</figure>
  </section>` : ''}

  <!-- 2. Makna tujuh bulanan (selalu tampil, netral) -->
  <section class="rj-sec rj-sec--terra rj-makna" data-shot="makna">
    ${head('', 'Sekilas tradisi', 'Makna Tujuh Bulanan', 'mango')}
    <p class="rj-lead" data-reveal>Di banyak daerah Nusantara, usia kandungan tujuh bulan dirayakan sebagai ungkapan syukur, dengan nama yang beragam: tingkeban, nujuh bulanan, mitoni.</p>
    <ul class="rj-seven" data-reveal aria-label="Tujuh buah rujak">${FRUIT_KEYS.map((k, i) => `<li style="--k:${i}">${fruitIcon(k)}<span>${FRUIT_NAMES[i]}</span></li>`).join('')}</ul>
    <ol class="rj-makna__list">
      <li data-reveal><span class="rj-makna__ico">${I.cobek}</span><div><b>Rujak Tujuh Rupa</b><p>Tujuh macam buah diulek bersama. Rasa manis, asam & pedasnya melambangkan warna-warni kehidupan yang kelak dijalani si kecil.</p></div></li>
      <li data-reveal><span class="rj-makna__ico">${I.drop}</span><div><b>Siraman</b><p>Calon ibu disiram air bertabur kembang tujuh rupa oleh keluarga terdekat, sebagai harapan agar hati jernih dan persalinan lancar.</p></div></li>
      <li data-reveal><span class="rj-makna__ico">${I.hands}</span><div><b>Doa Bersama</b><p>Keluarga & kerabat berkumpul memanjatkan doa untuk kesehatan ibu dan keselamatan calon buah hati.</p></div></li>
    </ol>
    <p class="rj-makna__note" data-reveal>Tata caranya menyesuaikan kebiasaan keluarga masing-masing.</p>
  </section>

  <!-- 3. Waktu & tempat: tampah + kartu berbingkai daun, dress code, narahubung, hitung mundur irisan buah -->
  <section class="rj-sec rj-sec--cream rj-events">
    ${head('events', 'Simpan tanggalnya', 'Waktu &amp; Tempat')}
    <div class="rj-events__list">${d.events.map(event).join('')}</div>
    ${d.dress ? `<div class="rj-dress" data-reveal>
      <span class="rj-dress__ico">${I.shirt}</span>
      <div><small>Dress code</small><b>${h.esc(d.dress)}</b></div>
    </div>` : ''}
    ${d.contact ? `<div class="rj-contact" data-reveal>
      <p>${I.chat}<span><small>Narahubung</small>${h.esc(d.contact)}</span></p>
      ${wa ? `<a class="rj-btn rj-btn--sm rj-btn--wa" href="${h.esc(wa)}" target="_blank" rel="noopener">${I.chat}<span>Chat Narahubung</span></a>` : ''}
    </div>` : ''}
    ${e0.start ? `<div class="rj-cd" data-countdown="${h.esc(e0.start)}" data-shot="countdown" data-reveal>
      <p class="rj-cd__cap">Menghitung hari menuju syukuran</p>
      <div class="rj-cd__row">${cell('d', 'Hari', 0)}${cell('h', 'Jam', 1)}${cell('m', 'Menit', 2)}${cell('s', 'Detik', 3)}</div>
    </div>` : ''}
  </section>

  ${d.program.length ? `
  <section class="rj-sec rj-sec--guava rj-prog-sec">
    ${head('', 'Rangkaian syukuran', 'Susunan Acara', 'terra')}
    <ol class="rj-prog">${d.program.map((p, i) => `
      <li class="rj-prog--${TONE[i % 4]}" data-reveal>
        <span class="rj-prog__ico">${progIcon(p.title)}</span>
        <div>${p.time ? `<small>${h.esc(p.time)}</small>` : `<small>${i + 1}</small>`}<b>${h.esc(p.title)}</b></div>
      </li>`).join('')}
    </ol>
  </section>` : ''}

  ${d.dishes.length ? `
  <section class="rj-sec rj-sec--cream rj-menu-sec">
    ${head('', 'Tersaji di atas daun pisang', 'Jamuan', 'leaf')}
    <article class="rj-menu" data-reveal>
      <ul>${d.dishes.map((x, i) => `<li>${fruitIcon(FRUIT_KEYS[i % 7])}<b>${h.esc(x)}</b></li>`).join('')}</ul>
    </article>
  </section>` : ''}

  ${d.story.length ? `
  <section class="rj-sec rj-sec--mango rj-story-sec">
    ${head('story', 'Perjalanan kecil kami', 'Cerita Menanti', 'guava')}
    <ol class="rj-story">${d.story.map((s, i) => `
      <li data-reveal>
        <span class="rj-story__mark rj-story__mark--${TONE[(i + 2) % 4]}">${fruitIcon(FRUIT_KEYS[(i * 2 + 1) % 7])}</span>
        <div class="rj-story__card">${s.date ? `<small>${h.esc(s.date)}</small>` : ''}<h3>${h.esc(s.title)}</h3>${s.text ? `<p>${h.esc(s.text)}</p>` : ''}</div>
      </li>`).join('')}
    </ol>
  </section>` : ''}

  ${d.gallery.length && !d.noPhoto ? `
  <section class="rj-sec rj-sec--cream">
    ${head('gallery', 'Momen bahagia', 'Galeri')}
    <div class="rj-gallery">${d.gallery.map((u, i) => `
      <button class="rj-shot" data-reveal data-zoom="${h.esc(u)}" aria-label="Perbesar foto ${i + 1}">${h.img(u, 'Foto ' + (i + 1))}</button>`).join('')}
    </div>
  </section>` : ''}

  <!-- RSVP -->
  <section class="rj-sec rj-sec--leaf-l rj-rsvp">
    ${head('rsvp', 'Konfirmasi kehadiran', 'Berkenan Hadir?', 'leaf')}
    <form class="rj-form" data-rsvp data-reveal>
      <p class="rj-form__h">${fruitIcon('nanas')}<span>Kabari kami, ya. Kehadiran & doa Anda sangat berarti bagi kami dan ${h.esc(baby)}.</span></p>
      <label>Nama<input name="nama" maxlength="60" required autocomplete="name" placeholder="Nama Anda"></label>
      <fieldset class="rj-choice"><legend>Kehadiran</legend>
        <label><input type="radio" name="hadir" value="Hadir" checked><span>Hadir</span></label>
        <label><input type="radio" name="hadir" value="Tidak Hadir"><span>Berhalangan</span></label>
        <label><input type="radio" name="hadir" value="Masih Ragu"><span>Ragu</span></label>
      </fieldset>
      <label>Jumlah tamu<select name="jumlah">${[1, 2, 3, 4, 5, 6].map((n) => `<option value="${n}">${n} orang</option>`).join('')}</select></label>
      <label>Doa untuk Ibu &amp; ${h.esc(baby)}<textarea name="ucapan" rows="3" maxlength="500" placeholder="Tulis doa & harapan terbaik"></textarea></label>
      <button type="submit" class="rj-btn">${I.send}<span>Kirim Konfirmasi</span></button>
      <p class="rj-form__done" data-rsvp-done hidden>Hatur nuhun! Konfirmasi Anda sudah kami terima.</p>
    </form>
  </section>

  ${d.gifts.length || d.giftAddress ? `
  <section class="rj-sec rj-sec--guava rj-gifts">
    ${head('gift', 'Tanda kasih', 'Kado untuk Si Kecil', 'terra')}
    <p class="rj-lead" data-reveal>Doa dan kehadiran Anda adalah kado terindah. Bila ingin mengirim tanda kasih untuk ${h.esc(baby)}, dapat melalui:</p>
    ${d.gifts.map((x, i) => gift(h.esc(x.bank), `<b class="rj-num">${h.esc(x.number)}</b>`, x.name ? 'a.n. ' + h.esc(x.name) : '', x.number, i)).join('')}
    ${d.giftAddress ? gift('Kirim kado ke', '', h.esc(d.giftAddress), d.giftAddress, d.gifts.length) : ''}
  </section>` : ''}

  <!-- Ucapan -->
  <section class="rj-sec rj-sec--cream rj-wishes-sec">
    ${head('wishes', 'Untaian doa', 'Doa &amp; Ucapan', 'guava')}
    <div class="rj-wishes" data-wishes data-reveal></div>
  </section>

  <footer class="rj-footer">
    <div class="rj-footer__art"><span class="rj-tampah" aria-hidden="true"></span>${STAGE('arc', 'rj-stage--foot')}</div>
    <p class="rj-footer__big">Terima Kasih</p>
    <p class="rj-closing" data-reveal>Atas doa dan kasih sayang untuk ibu dan ${h.esc(baby)}. Semoga persalinan kelak lancar, ibu dan si kecil sehat selalu, dan rumah kami makin ramai oleh tawa.</p>
    <small class="rj-footer__cap">Kami yang berbahagia</small>
    <p class="rj-footer__names">${h.esc(names)}</p>
    ${d.photoCredit ? `<small class="rj-footer__fine">Foto: ${h.esc(d.photoCredit)}</small>` : ''}
    ${h.brand ? `<small class="rj-footer__fine">Undangan digital oleh ${h.esc(h.brand)}</small>` : ''}
  </footer>
</main>

<div class="rj-lightbox" hidden><button class="rj-lightbox__close" aria-label="Tutup">×</button><img alt=""></div>
<button class="rj-music" data-music aria-label="Putar/hentikan musik">${I.note}</button>`;
    },

    renderWish(w, h) {
      return `<article class="rj-wish"><span class="rj-wish__ico">${fruitIcon(FRUIT_KEYS[(wishNo++) % 7])}</span><div><header><b>${h.esc(w.nama)}</b>${w.kehadiran ? `<span>${h.esc(w.kehadiran)}</span>` : ''}</header><p>${h.esc(w.ucapan)}</p></div></article>`;
    },

    mount(root) {
      const lb = root.querySelector('.rj-lightbox'), img = lb.querySelector('img');
      const close = () => { lb.hidden = true; img.src = ''; };
      root.querySelectorAll('[data-zoom]').forEach((b) => b.addEventListener('click', () => { if (!b.dataset.zoom) return; img.src = b.dataset.zoom; lb.hidden = false; }));
      lb.addEventListener('click', close);
      document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
    },

    onOpen(root) {
      // isi sampul memudar → tampah & cobek muncul → tujuh buah jatuh satu per satu ke cobek (memantul) → ulekan mengulek
      // → kelopak kembang tujuh rupa memercik → "Tujuh Bulanan" + nama calon Ayah & Ibu → undangan terbuka
      const cover = root.querySelector('#cover');
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) { cover.classList.add('is-gone'); return Promise.resolve(); }
      cover.classList.add('is-opening');
      return new Promise((ok) => {
        setTimeout(() => cover.classList.add('is-leaving'), 5900);
        setTimeout(() => cover.classList.add('is-reveal'), 6200);
        setTimeout(() => { if (!document.body.classList.contains('u-slide')) cover.classList.add('is-gone'); ok(); }, 6600);
      });
    },
  };
})();
