/* Tema 79 — Segel Natal (Perayaan Natal)
 * Undangan pesta Natal bergaya mewah: amplop TARTAN hijau tua–merah bersegel LILIN EMAS timbul (lambang pohon kecil),
 * dihiasi ranting pinus, daun holly & untaian buah beri merah. Isi undangan berupa kartu kertas gading/krem dengan
 * watermark kepingan salju samar dan ilustrasi pohon Natal yang rimbun (ujung salju, bola merah & emas, pita beludru,
 * bintang emas, kado berpita & lentera emas). Tipografi: script merah besar + huruf kapital serif emas/cokelat.
 * Semua ilustrasi digambar orisinal sebagai SVG/CSS di file ini (tanpa logo / merek / nama gereja apa pun).
 * Sampul: amplop tartan memenuhi layar, "Selamat Natal" emas di tutup amplop, segel lilin emas, kartu "Kepada Yth.".
 * "Buka Undangan": segel retak & terlepas → amplop mengecil → tutup amplop membuka → kartu krem meluncur keluar → kamera
 * memperbesar ke kartu → isi undangan.
 *
 * Kolom data (tab Natal):
 *   anak_nama = penyelenggara (mis. "Keluarga Besar Halim") · anak_panggilan = nama singkat
 *   anak_angkatan = "Natal 2027" · anak_keterangan = tema Natal · subtema = sub-tema (opsional) · anak_arti = sambutan (opsional)
 *   pria_nama = ketua panitia · pengkhotbah = pelayan firman · narahubung · dress_code · foto_sampul / anak_foto (semua opsional)
 *   akad_* = acara 1 (bawaan "Ibadah Natal") · resepsi_* = acara 2 (opsional, bawaan "Ramah Tamah") · susunan_acara = tata ibadah
 *   kutipan / kutipan_sumber = ayat Alkitab · jamuan · cerita · galeri · rekening / alamat_kado = Kasih / Donasi (hanya bila diisi)
 */
(function () {
  const svg = (p, vb = '0 0 24 24') => `<svg viewBox="${vb}" aria-hidden="true">${p}</svg>`;
  const I = {
    pin: svg('<path d="M12 21s-6.5-6.2-6.5-11a6.5 6.5 0 0 1 13 0c0 4.8-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.3"/>'),
    cal: svg('<rect x="3.5" y="5" width="17" height="15" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/>'),
    send: svg('<path d="M4 12l16-8-6 16-3-6z"/><path d="M11 14l9-10"/>'),
    chat: svg('<path d="M20 12.5a7.5 7.5 0 0 1-11 6.6L4 20l1.1-4.5A7.5 7.5 0 1 1 20 12.5z"/><path d="M9 10.5c.3 1.8 2 3.6 4 4"/>'),
    note: svg('<path fill="currentColor" stroke="none" d="M12 3v10.55A4 4 0 1 0 14 17V7h4V3z"/>'),
    star: svg('<path d="M12 2.8l2.6 5.6 6.1.7-4.5 4.2 1.2 6-5.4-3-5.4 3 1.2-6-4.5-4.2 6.1-.7z"/>'),
    env: svg('<rect x="3" y="5.5" width="18" height="13" rx="1.5"/><path d="M3.5 6.5l8.5 6.5 8.5-6.5"/>'),
  };
  const C = { ivory: '#fbf6ec', cream: '#f3e9d6', red: '#9e1b2b', redD: '#6a0f1c', green: '#1f3b2c', greenM: '#2d5a3c', gold: '#c9a050', goldL: '#e6c983', goldD: '#8a6424', brown: '#4a3426' };
  const rng = (seed) => () => { seed |= 0; seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const f1 = (n) => n.toFixed(1);

  // gradien bersama (bola merah, bola emas, pita beludru, emas)
  const DEFS = (id) => `
    <radialGradient id="${id}-br" cx=".36" cy=".32" r=".75"><stop offset="0" stop-color="#ef7480"/><stop offset=".35" stop-color="#c22a3b"/><stop offset=".75" stop-color="${C.red}"/><stop offset="1" stop-color="#4f0a15"/></radialGradient>
    <radialGradient id="${id}-bg" cx=".36" cy=".32" r=".75"><stop offset="0" stop-color="#fff6d6"/><stop offset=".3" stop-color="${C.goldL}"/><stop offset=".7" stop-color="${C.gold}"/><stop offset="1" stop-color="#6e4c18"/></radialGradient>
    <linearGradient id="${id}-gl" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f7e3a6"/><stop offset=".45" stop-color="${C.gold}"/><stop offset=".7" stop-color="#f1d58e"/><stop offset="1" stop-color="${C.goldD}"/></linearGradient>
    <linearGradient id="${id}-vv" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d23a4b"/><stop offset=".55" stop-color="${C.red}"/><stop offset="1" stop-color="${C.redD}"/></linearGradient>
    <radialGradient id="${id}-lt"><stop offset="0" stop-color="#fff4c9" stop-opacity=".95"/><stop offset=".35" stop-color="#ffd98a" stop-opacity=".45"/><stop offset="1" stop-color="#ffd98a" stop-opacity="0"/></radialGradient>`;

  const bauble = (id, x, y, r, gold) => `<g><rect x="${f1(x - r * .32)}" y="${f1(y - r - 2.6)}" width="${f1(r * .64)}" height="3" rx=".8" fill="${C.goldD}"/><circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}" fill="url(#${id}-${gold ? 'bg' : 'br'})"/><ellipse cx="${f1(x - r * .35)}" cy="${f1(y - r * .38)}" rx="${f1(r * .3)}" ry="${f1(r * .18)}" fill="#fff" opacity=".55" transform="rotate(-30 ${f1(x - r * .35)} ${f1(y - r * .38)})"/></g>`;
  const bow = (id, x, y, s = 1) => `<g transform="translate(${f1(x)} ${f1(y)}) scale(${s})">
      <path d="M-1 1L-7 13L-3.6 11.6L-2.4 15L1 2Z" fill="${C.redD}"/><path d="M1 1L7 13L3.6 11.6L2.4 15L-1 2Z" fill="${C.redD}"/>
      <path d="M0 0C-5-7-14-7.5-13.5-.5C-13 5.5-5 5 0 0Z" fill="url(#${id}-vv)"/><path d="M0 0C5-7 14-7.5 13.5-.5C13 5.5 5 5 0 0Z" fill="url(#${id}-vv)"/>
      <path d="M-3-1C-6-3.5-10-4-11-1" stroke="#ef8a94" stroke-width=".8" fill="none" opacity=".7"/>
      <ellipse cx="0" cy="0" rx="2.8" ry="3.2" fill="${C.redD}"/></g>`;
  const gift = (id, x, y, w, hh, fill, rib, shade = .16) => `<g>
      <rect x="${x}" y="${y}" width="${w}" height="${hh}" fill="${fill}"/>
      <rect x="${f1(x + w * .64)}" y="${y}" width="${f1(w * .36)}" height="${hh}" fill="#000" opacity="${shade}"/>
      <rect x="${x - 3}" y="${y - 8}" width="${w + 6}" height="9" rx="1" fill="${fill}"/>
      <rect x="${f1(x - 3 + (w + 6) * .64)}" y="${y - 8}" width="${f1((w + 6) * .36)}" height="9" fill="#000" opacity="${shade * .8}"/>
      <rect x="${x - 3}" y="${y + 1}" width="${w + 6}" height="2" fill="#000" opacity=".12"/>
      <rect x="${f1(x + w / 2 - 3.5)}" y="${y - 8}" width="7" height="${hh + 8}" fill="${rib}"/>
      <g transform="translate(${f1(x + w / 2)} ${y - 8})"><path d="M0 0C-4-8-14-10-13-3C-12 1-5 1 0 0Z" fill="${rib}"/><path d="M0 0C4-8 14-10 13-3C12 1 5 1 0 0Z" fill="${rib}"/><path d="M0 0C-3-6-9-8-9-4" stroke="#fff" stroke-width=".7" fill="none" opacity=".35"/><circle r="2.4" fill="${rib}"/></g>
    </g>`;
  const holly = (id, x, y, rot, s = 1) => `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${rot}) scale(${s})"><path d="M0 0Q6-8 10-6Q12-12 18-10Q22-15 28-11Q32-14 38-8Q44-4 46 0Q44 4 38 8Q32 14 28 11Q22 15 18 10Q12 12 10 6Q6 8 0 0Z" fill="url(#${id}-hl)"/><path d="M2 0Q24-1 44 0" stroke="#7fa57a" stroke-width=".9" fill="none" opacity=".8"/><path d="M12-4Q22-8 32-5" stroke="#fff" stroke-width="1" fill="none" opacity=".18"/></g>`;
  const berries = (id, pts) => pts.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="url(#${id}-br)"/><circle cx="${f1(x - r * .35)}" cy="${f1(y - r * .38)}" r="${f1(r * .26)}" fill="#fff" opacity=".75"/>`).join('');
  const pine = (x0, y0, ang, len, seed, col = '#1f3b2c') => {
    const r = rng(seed), a = ang * Math.PI / 180, ca = Math.cos(a), sa = Math.sin(a);
    let d = `M${f1(x0)} ${f1(y0)}l${f1(ca * len)} ${f1(sa * len)}`, d2 = '';
    for (let t = 4; t < len; t += 3.4) {
      const px = x0 + ca * t, py = y0 + sa * t, l = 9 - (t / len) * 3.5;
      [-1, 1].forEach((sd) => {
        const b = a + sd * (0.62 + r() * .25);
        const seg = `M${f1(px)} ${f1(py)}l${f1(Math.cos(b) * l)} ${f1(Math.sin(b) * l)}`;
        if (r() < .55) d += seg; else d2 += seg;
      });
    }
    return `<path d="${d}" stroke="${col}" stroke-width="1.5" stroke-linecap="round" fill="none"/><path d="${d2}" stroke="#46775a" stroke-width="1.3" stroke-linecap="round" fill="none"/>`;
  };

  // pohon Natal rimbun bergaya lukisan (viewBox 0 0 320 352)
  const TREE_BODY = (() => {
    const r = rng(79), cx = 150;
    const tiers = [[48, 116, 34], [80, 158, 54], [114, 204, 74], [150, 252, 94], [188, 298, 114]];
    const inTier = ([ap, bs, w], u, v) => { const y = ap + (bs - ap) * (0.32 + v * 0.6); const half = w * ((y - ap) / (bs - ap)) * 0.78; return [cx + (u * 2 - 1) * half, y]; };
    const parts = [];
    for (let i = tiers.length - 1; i >= 0; i--) {
      const [ap, bs, w] = tiers[i];
      const n = Math.max(4, Math.round(w / 12));
      let d = `M${cx} ${ap}Q${f1(cx - w * .42)} ${f1(ap + (bs - ap) * .62)} ${cx - w} ${bs}`;
      const tips = [];
      for (let k = 0; k < n; k++) {
        const x1 = cx - w + (k + 1) * (2 * w / n), xm = cx - w + (k + .5) * (2 * w / n);
        d += `Q${f1(xm)} ${f1(bs + 9 + r() * 3)} ${f1(x1)} ${k === n - 1 ? bs : f1(bs - 2 - r() * 2)}`;
        tips.push([xm, bs + 5]);
      }
      d += `Q${f1(cx + w * .42)} ${f1(ap + (bs - ap) * .62)} ${cx} ${ap}Z`;
      // jarum pinus (dua warna) di dalam segitiga tingkat
      let lt = '', dk = '';
      const cnt = Math.round(w * 0.9);
      for (let k = 0; k < cnt; k++) {
        const v = r(), y = ap + 6 + (bs - ap - 4) * v, half = w * ((y - ap) / (bs - ap)) * .92;
        const x = cx + (r() * 2 - 1) * half, sd = x < cx ? -1 : 1, l = 5 + r() * 5;
        const seg = `M${f1(x)} ${f1(y)}l${f1(sd * l * .8)} ${f1(l * .55)}`;
        if (sd < 0 ? r() < .62 : r() < .3) lt += seg; else dk += seg;
      }
      parts.push(`<path d="${d}" fill="url(#ID-tr)" filter="url(#ID-sh)"/>`);
      parts.push(`<path d="${d}" fill="url(#ID-ts)" opacity=".85"/>`);
      parts.push(`<path d="${lt}" stroke="#6a9c6c" stroke-width="1.3" stroke-linecap="round" opacity=".6"/><path d="${dk}" stroke="#0e2017" stroke-width="1.3" stroke-linecap="round" opacity=".5"/>`);
      // ujung dahan bersalju
      parts.push(tips.map(([x, y]) => `<ellipse cx="${f1(x)}" cy="${f1(y + 1.2)}" rx="6.2" ry="2.4" fill="#c9d6dc" opacity=".8"/><ellipse cx="${f1(x - .5)}" cy="${f1(y)}" rx="5.6" ry="2.3" fill="#fff"/>`).join(''));
      for (let k = 0; k < Math.round(w / 22); k++) { const [x, y] = inTier(tiers[i], r(), r() * .5); parts.push(`<ellipse cx="${f1(x)}" cy="${f1(y)}" rx="${f1(3 + r() * 3)}" ry="1.6" fill="#fff" opacity=".85"/>`); }
      // untaian manik emas
      if (i > 0) {
        const y1 = bs - (bs - ap) * .5, y2 = bs - (bs - ap) * .28;
        parts.push(`<path d="M${f1(cx - w * .52)} ${f1(y1)}Q${cx} ${f1(y2 + 14)} ${f1(cx + w * .72)} ${f1(y2 - 6)}" stroke="url(#ID-gl)" stroke-width="2.8" stroke-dasharray="0 5.4" stroke-linecap="round" fill="none"/>`);
      }
      // bola merah & emas, pita beludru, lampu kecil
      const nb = [2, 3, 4, 5, 6][i];
      for (let k = 0; k < nb; k++) { const [x, y] = inTier(tiers[i], (k + .2 + r() * .6) / nb, r()); parts.push(bauble('ID', x, y, 4.6 + r() * 3.2, (k + i) % 2 === 0)); }
      if (i === 2 || i === 4) { const [x, y] = inTier(tiers[i], i === 2 ? .2 : .74, .35); parts.push(bow('ID', x, y, .78)); }
      if (i === 3) { const [x, y] = inTier(tiers[i], .82, .15); parts.push(bow('ID', x, y, .7)); }
      for (let k = 0; k < 4; k++) { const [x, y] = inTier(tiers[i], r(), r()); parts.push(`<g class="sn-tw" style="--k:${(i * 4 + k) % 7}"><circle cx="${f1(x)}" cy="${f1(y)}" r="6" fill="url(#ID-lt)"/><circle cx="${f1(x)}" cy="${f1(y)}" r="1.4" fill="#fff8dc"/></g>`); }
    }
    return parts.join('');
  })();

  const TREE = (id, cls = '') => `<svg class="sn-tree ${cls}" viewBox="0 0 320 352" aria-hidden="true">
    <defs>${DEFS(id)}
      <linearGradient id="${id}-tr" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#3f7350"/><stop offset=".45" stop-color="#2a5239"/><stop offset="1" stop-color="#132a1d"/></linearGradient>
      <linearGradient id="${id}-ts" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0f2218" stop-opacity="0"/><stop offset=".7" stop-color="#0f2218" stop-opacity="0"/><stop offset="1" stop-color="#0f2218" stop-opacity=".45"/></linearGradient>
      <linearGradient id="${id}-hl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a6e49"/><stop offset="1" stop-color="#16301f"/></linearGradient>
      <radialGradient id="${id}-hal"><stop offset="0" stop-color="#fff2c4" stop-opacity=".95"/><stop offset=".4" stop-color="${C.goldL}" stop-opacity=".4"/><stop offset="1" stop-color="${C.goldL}" stop-opacity="0"/></radialGradient>
      <filter id="${id}-sh" x="-10%" y="-10%" width="120%" height="130%"><feDropShadow dx="0" dy="3" stdDeviation="2.4" flood-color="#0a1810" flood-opacity=".42"/></filter>
    </defs>
    <ellipse cx="166" cy="340" rx="150" ry="10" fill="${C.brown}" opacity=".13"/>
    <rect x="141" y="292" width="18" height="24" fill="#5a3a26"/><rect x="152" y="292" width="7" height="24" fill="#000" opacity=".2"/>
    <g fill="none">${TREE_BODY.replace(/ID-/g, id + '-')}</g>
    <g class="sn-star"><circle cx="150" cy="34" r="30" fill="url(#${id}-hal)" class="sn-star__halo"/>
      <path d="M150 15L155 28.6 169.3 29 158 37.8 162 51.6 150 43.4 138 51.6 142 37.8 130.7 29 145 28.6Z" fill="url(#${id}-gl)" stroke="${C.goldD}" stroke-width=".8"/>
      <path d="M150 20L152.6 30.4 150 41 147.4 30.4Z" fill="#fff6d6" opacity=".55"/></g>
    <!-- holly kiri bawah -->
    <g>${pine(52, 334, 200, 34, 11)}${pine(52, 334, 235, 26, 12)}${holly(id, 46, 332, 200, .62)}${holly(id, 50, 334, 250, .55)}${berries(id, [[52, 326, 3.6], [58, 330, 3.2], [50, 333, 3]])}</g>
    <!-- kado berpita -->
    ${gift(id, 80, 292, 58, 46, `url(#${id}-vv)`, `url(#${id}-gl)`)}
    ${gift(id, 192, 312, 42, 28, C.cream, `url(#${id}-gl)`, .1)}
    ${gift(id, 150, 304, 44, 34, C.greenM, `url(#${id}-vv)`, .22)}
    ${gift(id, 124, 322, 30, 18, `url(#${id}-gl)`, `url(#${id}-vv)`, .12)}
    <!-- lentera emas -->
    <g class="sn-lantern">
      <circle cx="281" cy="262" r="30" fill="url(#${id}-lt)" class="sn-lantern__glow"/>
      <circle cx="281" cy="236" r="4.2" fill="none" stroke="url(#${id}-gl)" stroke-width="1.8"/>
      <path d="M267 251L281 240.5 295 251Z" fill="url(#${id}-gl)"/><rect x="264" y="250" width="34" height="5" rx="1" fill="url(#${id}-gl)"/>
      <rect x="268" y="255" width="26" height="56" fill="#fff3cf" opacity=".35"/>
      <rect x="277" y="282" width="8" height="22" rx="1" fill="${C.ivory}"/><path d="M281 268C285 274 285 279 281 281C277 279 277 274 281 268Z" fill="#f2a64b"/><path d="M281 273C282.6 276 282.6 278.5 281 279.5C279.4 278.5 279.4 276 281 273Z" fill="#fff6d6"/>
      <rect x="268" y="255" width="26" height="56" fill="none" stroke="url(#${id}-gl)" stroke-width="2.4"/><path d="M281 255V311M268 283H294" stroke="url(#${id}-gl)" stroke-width="1.2" opacity=".8"/>
      <rect x="263" y="311" width="36" height="6" rx="1" fill="url(#${id}-gl)"/><rect x="266" y="317" width="30" height="4" fill="${C.goldD}"/>
      ${pine(281, 248, 205, 22, 31)}${pine(281, 248, -25, 20, 32)}${berries(id, [[278, 246, 2.8], [284, 245, 2.6], [281, 249, 2.4]])}
    </g>
  </svg>`;

  // segel lilin emas: badan segel digambar dua kali (belahan kiri & kanan) agar bisa retak terbelah
  const SEAL_BODY = (id) => {
    const r = rng(7), pts = [];
    for (let i = 0; i < 30; i++) { const a = (i / 30) * Math.PI * 2, rr = 53 + Math.sin(i * 2.7) * 2.4 + r() * 2.6; pts.push([60 + Math.cos(a) * rr, 60 + Math.sin(a) * rr]); }
    let d = '';
    pts.forEach((p, i) => { const n = pts[(i + 1) % 30], m = [(p[0] + n[0]) / 2, (p[1] + n[1]) / 2]; d += (i ? '' : `M${f1((pts[29][0] + p[0]) / 2)} ${f1((pts[29][1] + p[1]) / 2)}`) + `Q${f1(p[0])} ${f1(p[1])} ${f1(m[0])} ${f1(m[1])}`; });
    d += 'Z';
    let beads = '';
    for (let i = 0; i < 32; i++) { const a = (i / 32) * Math.PI * 2; beads += `<circle cx="${f1(60 + Math.cos(a) * 33.5)}" cy="${f1(60 + Math.sin(a) * 33.5)}" r="1.25"/>`; }
    const tree = 'M60 38L68.5 50H64.5L72 61H67L76 73H44L53 61H48L55.5 50H51.5Z';
    const star = 'M60 30.2L61.4 33.6 65 33.8 62.2 36 63.1 39.5 60 37.6 56.9 39.5 57.8 36 55 33.8 58.6 33.6Z';
    return `<path d="${d}" fill="url(#${id}-sg)"/><path d="${d}" fill="none" stroke="${C.goldD}" stroke-width="1" opacity=".55"/>
      <circle cx="60" cy="60" r="39" fill="url(#${id}-si)"/><circle cx="60" cy="60" r="39" fill="none" stroke="#6e4c18" stroke-width="1.4" opacity=".7"/>
      <circle cx="60.6" cy="60.8" r="39.4" fill="none" stroke="#fff3cf" stroke-width=".9" opacity=".55"/>
      <g fill="#f6e3ad" opacity=".9">${beads}</g>
      <g transform="translate(-.9 -.9)"><path d="${tree}" fill="#fff1c6" opacity=".55"/><path d="${star}" fill="#fff1c6" opacity=".55"/></g>
      <g transform="translate(1 1)"><path d="${tree}" fill="#5e3f12" opacity=".55"/><rect x="57" y="73" width="6" height="6" fill="#5e3f12" opacity=".55"/><path d="${star}" fill="#5e3f12" opacity=".5"/></g>
      <path d="${tree}" fill="url(#${id}-se)"/><rect x="57" y="73" width="6" height="6" fill="url(#${id}-se)"/><path d="${star}" fill="url(#${id}-se)"/>
      <ellipse cx="40" cy="30" rx="13" ry="6" fill="#fff" opacity=".22" transform="rotate(-35 40 30)"/>`;
  };
  const SEAL = (id) => `<svg class="sn-seal" viewBox="-6 -6 132 132" aria-hidden="true">
    <defs>
      <radialGradient id="${id}-sg" cx=".36" cy=".3" r=".8"><stop offset="0" stop-color="#fff4d0"/><stop offset=".28" stop-color="${C.goldL}"/><stop offset=".65" stop-color="${C.gold}"/><stop offset="1" stop-color="#7b561c"/></radialGradient>
      <radialGradient id="${id}-si" cx=".6" cy=".65" r=".8"><stop offset="0" stop-color="#e7c77e"/><stop offset=".6" stop-color="#c39a4c"/><stop offset="1" stop-color="#9c7432"/></radialGradient>
      <linearGradient id="${id}-se" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f3d99a"/><stop offset="1" stop-color="#b48a3e"/></linearGradient>
      <clipPath id="${id}-cl"><path d="M-10-10H62L55 22 64 41 53 60 63 80 56 99 61 130H-10Z"/></clipPath>
      <clipPath id="${id}-cr"><path d="M130-10H62L55 22 64 41 53 60 63 80 56 99 61 130H130Z"/></clipPath>
      <filter id="${id}-ss" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="3"/></filter>
    </defs>
    <ellipse class="sn-seal__shadow" cx="63" cy="65" rx="54" ry="53" fill="#1a0a05" opacity=".45" filter="url(#${id}-ss)"/>
    <g class="sn-seal__half sn-seal__l" clip-path="url(#${id}-cl)">${SEAL_BODY(id)}</g>
    <g class="sn-seal__half sn-seal__r" clip-path="url(#${id}-cr)">${SEAL_BODY(id)}</g>
    <path class="sn-seal__crack" d="M62-4L55 22 64 41 53 60 63 80 56 99 61 124" fill="none" stroke="#4e330d" stroke-width="1.6" stroke-linejoin="round"/>
  </svg>`;

  // ranting pinus, daun holly & buah beri di sekitar segel (viewBox 0 0 300 150, pusat segel 150 75)
  const SPRIG = (id) => `<svg class="sn-sprig" viewBox="0 0 300 150" aria-hidden="true">
    <defs>${DEFS(id)}<linearGradient id="${id}-hl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3f7a50"/><stop offset="1" stop-color="#14301f"/></linearGradient></defs>
    ${pine(150, 75, 192, 140, 41)}${pine(150, 75, 158, 120, 42)}${pine(150, 75, -12, 138, 43)}${pine(150, 75, 22, 112, 44)}${pine(150, 75, 210, 96, 45, '#173224')}${pine(150, 75, -32, 92, 46, '#173224')}
    ${holly(id, 112, 92, 155, 1.15)}${holly(id, 118, 100, 120, .95)}${holly(id, 188, 56, -25, 1.1)}${holly(id, 192, 66, 15, .9)}
    ${berries(id, [[196, 40, 6.4], [207, 47, 5.8], [195, 52, 5.6], [206, 36, 5], [215, 41, 4.6]])}
    ${berries(id, [[100, 104, 5.6], [110, 112, 5], [97, 115, 4.6]])}
    <path d="M60 30C90 36 112 52 126 66" stroke="url(#${id}-gl)" stroke-width="1.6" fill="none" opacity=".75"/><path d="M244 122C214 114 192 98 178 86" stroke="url(#${id}-gl)" stroke-width="1.6" fill="none" opacity=".75"/>
  </svg>`;

  // ornamen bagian: bola emas tergantung pita merah
  const HANG = (id) => `<svg class="sn-hang" viewBox="0 0 60 96" aria-hidden="true"><defs>${DEFS(id)}</defs>
    <path d="M30 0V44" stroke="url(#${id}-vv)" stroke-width="3"/>
    <g transform="translate(30 30)"><path d="M0 0C-5-7-14-7.5-13.5-.5C-13 5.5-5 5 0 0Z" fill="url(#${id}-vv)"/><path d="M0 0C5-7 14-7.5 13.5-.5C13 5.5 5 5 0 0Z" fill="url(#${id}-vv)"/><path d="M-1 1L-6 14L-3 12.6L-1.6 16L1 2Z" fill="${C.redD}"/><path d="M1 1L6 14L3 12.6L1.6 16L-1 2Z" fill="${C.redD}"/><ellipse rx="2.8" ry="3.2" fill="${C.redD}"/></g>
    <rect x="24" y="46" width="12" height="7" rx="1.5" fill="url(#${id}-gl)"/><circle cx="30" cy="45" r="3" fill="none" stroke="${C.goldD}" stroke-width="1.2"/>
    <circle cx="30" cy="72" r="20" fill="url(#${id}-bg)"/>
    <path d="M11.5 68C20 73 40 73 48.5 68" stroke="${C.redD}" stroke-width="2.4" fill="none" opacity=".75"/><path d="M12 76C20 81 40 81 48 76" stroke="#fff6d6" stroke-width="1" fill="none" opacity=".7"/>
    <ellipse cx="22.5" cy="63" rx="5.5" ry="3.2" fill="#fff" opacity=".55" transform="rotate(-32 22.5 63)"/></svg>`;

  // bola hitung mundur (angka di dalam)
  const BALL = (id, red) => `<svg class="sn-ball" viewBox="0 0 80 92" aria-hidden="true"><defs>${DEFS(id)}</defs>
    <path d="M40 0V14" stroke="${C.gold}" stroke-width="1.2"/><rect x="33" y="12" width="14" height="8" rx="1.5" fill="url(#${id}-gl)"/>
    <circle cx="40" cy="56" r="34" fill="url(#${id}-${red ? 'br' : 'bg'})"/>
    <circle cx="40" cy="56" r="27" fill="none" stroke="${red ? C.goldL : '#fff6d6'}" stroke-width=".9" stroke-dasharray="1.5 3.5" opacity=".7"/>
    <ellipse cx="27" cy="38" rx="8" ry="4.5" fill="#fff" opacity=".45" transform="rotate(-32 27 38)"/></svg>`;

  window.UndanganTheme = {
    render(d, h) {
      const c = d.child, g = d.groom, e0 = d.events[0] || {};
      const nick = c.nick || (c.name || '').split(' ').slice(0, 2).join(' ') || 'Natal';
      const name = c.name || nick;
      const yearTxt = String(c.year || '').trim() || (h.year(e0.start) ? 'Natal ' + h.year(e0.start) : '');
      const theme = String(c.info || '').trim();
      const sub = String(d.subtheme || '').trim();
      const speaker = String(d.speaker || '').trim();
      const program = d.program || [];
      const title = (e) => (!e.title || e.title === 'Akad Nikah' ? 'Ibadah Natal' : e.title === 'Resepsi' ? 'Ramah Tamah' : e.title);
      const t = (s) => h.time(s).replace(':', '.');
      const photo = d.noPhoto ? '' : d.cover || c.photo;
      const digits = String(d.contact || '').replace(/\D/g, '');
      const wa = digits.length >= 9 ? 'https://wa.me/' + (digits.startsWith('0') ? '62' + digits.slice(1) : digits) : '';
      // baris tanggal "SABTU | 25 DES | 18.00"
      const drow = (e) => {
        const dt = h.parseDate(e.start);
        if (!dt) return '';
        const day = h.date(e.start).split(',')[0];
        const mon = new Intl.DateTimeFormat('id-ID', { month: 'short' }).format(dt).replace('.', '');
        return `<p class="sn-drow"><span>${h.esc(day)}</span><b>${dt.getDate()} ${h.esc(mon)}</b><span>${h.esc(t(e.start))}</span></p>`;
      };
      const head = (shot, kick, text, id) => `<header class="sn-head"${shot ? ` data-shot="${shot}"` : ''}>${HANG(id)}<p class="sn-kick">${kick}</p><h2>${text}</h2></header>`;
      const themeBlock = (cls) => theme || sub ? `<div class="${cls}">${theme ? `<p class="sn-theme">“${h.esc(theme)}”</p>` : ''}${sub ? `<p class="sn-sub">${h.esc(sub)}</p>` : ''}</div>` : '';

      const event = (e, i) => `
        <article class="sn-ev" data-reveal>
          <span class="sn-ev__no">Acara ${i + 1}</span>
          <h3>${h.esc(title(e))}</h3>
          ${drow(e)}
          <p class="sn-ev__date">${h.esc(h.date(e.start))} · pukul ${h.esc(t(e.start))}${e.end ? '–' + h.esc(t(e.end)) : ' – selesai'} ${h.esc(e.tz || 'WIB')}</p>
          ${e.place || e.address ? `<div class="sn-ev__place">${I.pin}<div>${e.place ? `<b>${h.esc(e.place)}</b>` : ''}${e.address ? `<span>${h.esc(e.address)}</span>` : ''}</div></div>` : ''}
          ${i === 0 && speaker ? `<p class="sn-ev__spk"><small>Pelayan Firman</small><b>${h.esc(speaker)}</b></p>` : ''}
          <div class="sn-ev__btns">
            <a class="sn-btn sn-btn--sm" href="${h.esc(h.mapsUrl(e))}" target="_blank" rel="noopener">${I.pin}<span>Lihat Lokasi</span></a>
            <a class="sn-btn sn-btn--sm sn-btn--line" href="${h.esc(h.calendarUrl({ ...e, title: title(e) }, d))}" target="_blank" rel="noopener">${I.cal}<span>Simpan Tanggal</span></a>
          </div>
        </article>`;
      const cell = (k, label, i) => `<div class="sn-cd__cell" style="--k:${i}">${BALL('snb' + i, i % 2 === 0)}<b data-cd="${k}">00</b><small>${label}</small></div>`;
      const gift = (label, main, sub2, copy) => `
        <article class="sn-gift" data-reveal>
          <div><small>${label}</small>${main}${sub2 ? `<span>${sub2}</span>` : ''}</div>
          <button type="button" class="sn-btn sn-btn--sm sn-btn--copy" data-copy="${h.esc(copy)}" data-copied="Tersalin">Salin</button>
        </article>`;
      const cardInner = (id) => `
        <div class="sn-card__tree">${TREE(id)}</div>
        <p class="sn-card__inv">Dengan sukacita mengundang</p>
        <p class="sn-card__script">Selamat Natal</p>
        <p class="sn-card__by">Diadakan oleh</p>
        <p class="sn-card__host">${h.esc(name)}</p>
        ${drow(e0)}`;

      return `
<!-- Sampul: amplop tartan bersegel lilin emas -->
<section class="sn-cover" id="cover" data-shot="cover">
  <div class="sn-stage">
    <div class="sn-env">
      <div class="sn-env__back"></div>
      <div class="sn-env__card"><div class="sn-card">${cardInner('snop')}</div></div>
      <div class="sn-env__pocket"><div class="sn-env__pocket-in"><svg class="sn-seams" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="M0 0L50 47L100 0" class="sn-seams__v"/><path d="M0 100L50 64L100 100" class="sn-seams__b"/></svg></div></div>
      <div class="sn-env__flap"><div class="sn-env__flap-in"><svg class="sn-seams" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="M0 0L50 100L100 0" class="sn-seams__f"/></svg></div></div>
      <div class="sn-deco">${SPRIG('snsp')}</div>
      <div class="sn-sealbox">${SEAL('snsl')}</div>
    </div>
  </div>
  <div class="sn-c-top">
    <p class="sn-c-kick">Undangan Perayaan Natal</p>
    <p class="sn-c-script">Selamat Natal</p>
    <p class="sn-c-host">${h.esc(name)}</p>
    ${yearTxt ? `<p class="sn-c-year">${h.esc(yearTxt)}</p>` : ''}
  </div>
  <div class="sn-c-bot">
    <div class="sn-c-label">
      <small>Kepada Yth.</small>
      <b>${h.esc(h.guest || 'Bapak/Ibu/Saudara/i')}</b>
      <span>beserta keluarga terkasih</span>
      ${drow(e0)}
    </div>
    <button type="button" class="sn-btn sn-btn--gold sn-btn--big" data-open>${I.env}<span>Buka Undangan</span></button>
  </div>
</section>

<main id="main">
  <!-- Kartu utama: pohon Natal + undangan -->
  <section class="sn-sec sn-sec--paper sn-hero" data-shot="couple">
    <div class="sn-frame">
      <div class="sn-hero__tree" data-reveal>${TREE('snhe')}</div>
      <p class="sn-inv" data-reveal>Dengan sukacita mengundang<br>Bapak/Ibu/Saudara/i dalam</p>
      <h2 class="sn-hero__script" data-reveal>Perayaan Natal</h2>
      ${themeBlock('sn-hero__theme')}
      <p class="sn-by" data-reveal>Diadakan oleh</p>
      <p class="sn-hero__host" data-reveal>${h.esc(name)}</p>
      ${yearTxt ? `<p class="sn-year" data-reveal>${h.esc(yearTxt)}</p>` : ''}
      <div data-reveal>${drow(e0)}</div>
      ${e0.place ? `<p class="sn-hero__place" data-reveal>${h.esc(e0.place)}</p>` : ''}
    </div>
  </section>

  ${c.meaning || g.name || photo ? `
  <section class="sn-sec sn-sec--cream sn-host-sec">
    ${head('', 'Salam Damai Natal', 'Kata Sambutan', 'snh1')}
    ${photo ? `<figure class="sn-photo" data-reveal>${h.img(photo, 'Foto ' + name)}</figure>` : ''}
    ${c.meaning ? `<blockquote class="sn-letter" data-reveal><p>${h.esc(c.meaning)}</p></blockquote>` : ''}
    ${g.name ? `<p class="sn-sign" data-reveal><small>Ketua Panitia</small><b>${h.esc(g.name)}</b></p>` : ''}
  </section>` : ''}

  ${d.quote ? `
  <section class="sn-sec sn-sec--green sn-verse-sec">
    ${head('', 'Firman Tuhan', 'Kabar Sukacita', 'snh2')}
    <figure class="sn-verse" data-reveal><blockquote>${h.esc(d.quote)}</blockquote>${d.quoteSource ? `<figcaption>${h.esc(d.quoteSource)}</figcaption>` : ''}</figure>
  </section>` : ''}

  <!-- Acara + hitung mundur bola Natal -->
  <section class="sn-sec sn-sec--paper sn-events">
    ${head('events', 'Waktu &amp; Tempat', 'Rangkaian Acara', 'snh3')}
    <div class="sn-events__list">${d.events.map(event).join('')}</div>
    ${d.dress || d.contact ? `<dl class="sn-notes" data-reveal>
      ${d.dress ? `<div><dt>Dress Code</dt><dd>${h.esc(d.dress)}</dd></div>` : ''}
      ${d.contact ? `<div><dt>Narahubung</dt><dd>${h.esc(d.contact)}</dd></div>` : ''}
      ${wa ? `<a class="sn-btn sn-btn--sm sn-btn--green" href="${h.esc(wa)}" target="_blank" rel="noopener">${I.chat}<span>Chat Narahubung</span></a>` : ''}
    </dl>` : ''}
    ${e0.start ? `<div class="sn-cd" data-countdown="${h.esc(e0.start)}" data-shot="countdown" data-reveal>
      <p class="sn-kick">Menanti Malam Natal</p>
      <div class="sn-cd__grid">${cell('d', 'Hari', 0)}${cell('h', 'Jam', 1)}${cell('m', 'Menit', 2)}${cell('s', 'Detik', 3)}</div>
      <p class="sn-cd__foot">Imanuel · Allah beserta kita</p>
    </div>` : ''}
  </section>

  ${program.length ? `
  <section class="sn-sec sn-sec--cream sn-prog-sec">
    ${head('', 'Tata Ibadah', 'Susunan Acara', 'snh4')}
    <ol class="sn-prog" data-reveal>${program.map((p, i) => `
      <li><span class="sn-prog__t">${p.time ? h.esc(p.time) : String(i + 1).padStart(2, '0')}</span><i aria-hidden="true"></i><b>${h.esc(p.title)}</b></li>`).join('')}
    </ol>
  </section>` : ''}

  ${d.dishes.length ? `
  <section class="sn-sec sn-sec--paper sn-menu">
    ${head('', 'Makan Malam Natal', 'Hidangan Kasih', 'snh5')}
    <div class="sn-menucard" data-reveal><p class="sn-menucard__h">Menu</p>
      <ul>${d.dishes.map((x) => `<li>${h.esc(x)}</li>`).join('')}</ul>
      <p class="sn-menucard__f">Disiapkan dengan sukacita untuk dinikmati bersama</p></div>
  </section>` : ''}

  ${d.story.length ? `
  <section class="sn-sec sn-sec--cream sn-story-sec">
    ${head('story', 'Perjalanan Kasih', 'Cerita Natal Kami', 'snh6')}
    <ol class="sn-story">${d.story.map((s) => `
      <li data-reveal><b class="sn-story__yr">${h.esc(s.date)}</b><div><h3>${h.esc(s.title)}</h3>${s.text ? `<p>${h.esc(s.text)}</p>` : ''}</div></li>`).join('')}
    </ol>
  </section>` : ''}

  ${d.gallery.length && !d.noPhoto ? `
  <section class="sn-sec sn-sec--paper">
    ${head('gallery', 'Kenangan', 'Galeri Kebersamaan', 'snh7')}
    <div class="sn-gallery">${d.gallery.map((u, i) => `
      <button class="sn-shot" data-reveal data-zoom="${h.esc(u)}" aria-label="Perbesar foto ${i + 1}">${h.img(u, 'Foto ' + (i + 1))}</button>`).join('')}
    </div>
  </section>` : ''}

  <!-- RSVP -->
  <section class="sn-sec sn-sec--paper sn-rsvp">
    <header class="sn-head" data-shot="rsvp">${HANG('snh8')}<p class="sn-kick">Mohon Konfirmasi</p><h2 class="sn-rsvp__big">RSVP</h2></header>
    <p class="sn-lead" data-reveal>Kehadiran Bapak/Ibu/Saudara/i sangat berarti bagi kami. Mohon konfirmasi sebelum hari perayaan.</p>
    <form class="sn-form" data-rsvp data-reveal>
      <label>Nama<input name="nama" maxlength="60" required autocomplete="name" placeholder="mis. Keluarga Andi"></label>
      <fieldset class="sn-choice"><legend>Kehadiran</legend>
        <label><input type="radio" name="hadir" value="Hadir" checked><span>Hadir</span></label>
        <label><input type="radio" name="hadir" value="Tidak Hadir"><span>Berhalangan</span></label>
        <label><input type="radio" name="hadir" value="Masih Ragu"><span>Ragu</span></label>
      </fieldset>
      <label>Jumlah yang hadir<select name="jumlah">${[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => `<option value="${n}">${n} orang</option>`).join('')}</select></label>
      <label>Salam &amp; doa Natal<textarea name="ucapan" rows="3" maxlength="500" placeholder="Tulis salam Natal untuk ${h.esc(nick)}"></textarea></label>
      <button type="submit" class="sn-btn">${I.send}<span>Kirim Konfirmasi</span></button>
      <p class="sn-form__done" data-rsvp-done hidden>Terima kasih, konfirmasi Anda sudah kami terima. Tuhan Yesus memberkati!</p>
    </form>
  </section>

  ${d.gifts.length || d.giftAddress ? `
  <section class="sn-sec sn-sec--red sn-gifts" data-shot="gift">
    ${head('', 'Kasih / Donasi', 'Berbagi Kasih Natal', 'snh9')}
    <p class="sn-lead sn-lead--light" data-reveal>Bagi Bapak/Ibu/Saudara/i yang terbeban untuk mendukung perayaan Natal dan aksi kasih, donasi dapat disalurkan melalui:</p>
    ${d.gifts.map((x) => gift(h.esc(x.bank), `<b class="sn-num">${h.esc(x.number)}</b>`, x.name ? 'a.n. ' + h.esc(x.name) : '', x.number)).join('')}
    ${d.giftAddress ? gift('Kirim ke', '', h.esc(d.giftAddress), d.giftAddress) : ''}
  </section>` : ''}

  <!-- Ucapan -->
  <section class="sn-sec sn-sec--cream sn-wishes-sec">
    ${head('wishes', 'Salam &amp; Doa', 'Ucapan Natal', 'snh10')}
    <div class="sn-wishes" data-wishes data-reveal></div>
  </section>

  <footer class="sn-footer sn-sec--paper">
    <div class="sn-footer__deco">${SPRIG('snft')}</div>
    <p class="sn-footer__thanks">Terima kasih</p>
    <p class="sn-closing" data-reveal>Sampai jumpa di bawah gemerlap lampu Natal! Kiranya damai dan sukacita kelahiran Kristus memenuhi keluarga kita semua.</p>
    <div class="sn-bowframe" data-reveal>
      <span class="sn-bowframe__bow" aria-hidden="true">${svg(`<defs>${DEFS('snbw')}</defs>${bow('snbw', 30, 16, 1.6)}`, '0 0 60 42')}</span>
      <small>Dengan kasih,</small>
      <p class="sn-bowframe__host">${h.esc(name)}</p>
      ${yearTxt ? `<span class="sn-bowframe__year">${h.esc(yearTxt)}</span>` : ''}
    </div>
    ${themeBlock('sn-footer__theme')}
    <small class="sn-footer__cap">Tuhan Yesus memberkati</small>
    ${g.name ? `<p class="sn-footer__nick">Ketua Panitia: ${h.esc(g.name)}</p>` : ''}
    ${d.photoCredit ? `<small class="sn-footer__fine">Foto: ${h.esc(d.photoCredit)}</small>` : ''}
    ${h.brand ? `<small class="sn-footer__fine">Undangan digital oleh ${h.esc(h.brand)}</small>` : ''}
  </footer>
</main>

<div class="sn-lightbox" hidden><button class="sn-lightbox__close" aria-label="Tutup">×</button><img alt=""></div>
<button class="sn-music" data-music aria-label="Putar/hentikan musik">${I.note}</button>`;
    },

    renderWish(w, h) {
      return `<article class="sn-wish"><span class="sn-wish__ico">${I.star}</span><div><header><b>${h.esc(w.nama)}</b>${w.kehadiran ? `<span>${h.esc(w.kehadiran)}</span>` : ''}</header><p>${h.esc(w.ucapan)}</p></div></article>`;
    },

    mount(root) {
      const lb = root.querySelector('.sn-lightbox'), img = lb.querySelector('img');
      const close = () => { lb.hidden = true; img.src = ''; };
      root.querySelectorAll('[data-zoom]').forEach((b) => b.addEventListener('click', () => { if (!b.dataset.zoom) return; img.src = b.dataset.zoom; lb.hidden = false; }));
      lb.addEventListener('click', close);
      document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
    },

    onOpen(root) {
      // teks sampul memudar → segel lilin retak & kedua belahannya jatuh → amplop mengecil ke tengah →
      // tutup amplop membuka (lapisan dalam merah-emas) → kartu krem meluncur keluar → kamera memperbesar ke kartu
      const cover = root.querySelector('#cover');
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) { cover.classList.add('is-gone'); return Promise.resolve(); }
      cover.classList.add('is-opening');
      return new Promise((ok) => {
        setTimeout(() => cover.classList.add('is-zoom'), 4500);
        setTimeout(() => cover.classList.add('is-leaving'), 5700);
        setTimeout(() => { if (!document.body.classList.contains('u-slide')) cover.classList.add('is-gone'); ok(); }, 6300);
      });
    },
  };
})();
