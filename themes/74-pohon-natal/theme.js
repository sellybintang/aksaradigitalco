/* Tema 74 — Pohon Natal (Perayaan Natal Keluarga Besar)
 * Natal keluarga yang hangat & akrab: pohon cemara berhias bola-bola, untaian lampu kelap-kelip, bintang di puncak,
 * kado-kado terbungkus pita, jendela ruang keluarga di malam bersalju, motif kotak-kotak (tartan) & rajutan.
 * Warna merah tua, hijau cemara, krem & emas hangat. Semua ilustrasi digambar orisinal sebagai SVG/CSS di file ini.
 * Sampul: jendela lengkung dengan pohon Natal menyala, nama keluarga, label kado "Kepada Yth." untuk tamu.
 * "Buka Undangan": ruangan gelap, siluet pohon; lampu menyala satu per satu melingkar naik, bintang di puncak
 * bersinar, pohon & bola hias hidup, kado bermunculan, lalu "Selamat Natal" + nama penyelenggara muncul.
 *
 * Kolom data (tab Natal):
 *   anak_nama = penyelenggara (mis. "Keluarga Besar Simanjuntak") · anak_panggilan = nama singkat ("Simanjuntak")
 *   anak_angkatan = tahun / tajuk ("Natal 2027") · anak_keterangan = tema Natal (opsional) · anak_arti = sambutan (opsional)
 *   pria_nama = ketua panitia (opsional) · narahubung (opsional) · dress_code (opsional) · foto_sampul / anak_foto (opsional)
 *   akad_* = acara 1 (bawaan "Ibadah & Perayaan Natal") · resepsi_* = acara 2 (opsional, bawaan "Makan Bersama")
 *   kutipan (ayat) · jamuan · cerita · galeri · rekening / alamat_kado = Kasih & Donasi (hanya tampil bila diisi)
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
    star: svg('<path d="M12 2.8l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 16.8l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>'),
    gift: svg('<rect x="3.5" y="9" width="17" height="11" rx="1.5"/><path d="M2.5 9h19M12 9v11M12 9S10.5 4 7.8 4.6C5.4 5.2 7 9 12 9zm0 0s1.5-5 4.2-4.4C18.6 5.2 17 9 12 9z"/>'),
    bowl: svg('<path d="M3.5 11h17a8.5 8.5 0 0 1-17 0z"/><path d="M9 7c0-1.5 1-2 1-3.5M13 7c0-1.5 1-2 1-3.5"/>'),
  };
  const C = { red: '#9b1d26', berry: '#c2323a', pine: '#1f4a35', pineL: '#2f6b4a', gold: '#d9a441', goldL: '#f2d27e', cream: '#f8f0df', ink: '#3a2418' };

  /* ---------- pohon Natal: kotak 0 0 300 400, lantai di y≈386 ---------- */
  const CX = 150;
  const TIERS = [[200, 336, 142, 7], [146, 276, 118, 6], [98, 214, 90, 5], [56, 150, 60, 4]];   // [puncak, dasar, lebar setengah, jumlah lekuk]
  // lebar setengah siluet pohon di ketinggian y (sampel kurva sisi tiap tingkat, ambil yang terlebar)
  const halfW = (y) => {
    let best = 6;
    TIERS.forEach(([top, bot, w]) => {
      if (y < top || y > bot) return;
      const P = [[0, top], [w * 0.3, top + (bot - top) * 0.45], [w * 0.7, bot - 14], [w, bot]];
      let prev = P[0];
      for (let s = 1; s <= 50; s++) {
        const t = s / 50, u = 1 - t, k = [u * u * u, 3 * u * u * t, 3 * u * t * t, t * t * t];
        const pt = [0, 1].map((a) => k.reduce((acc, kk, j) => acc + kk * P[j][a], 0));
        if (y >= prev[1] && y <= pt[1]) { const f = (y - prev[1]) / ((pt[1] - prev[1]) || 1); best = Math.max(best, prev[0] + (pt[0] - prev[0]) * f); break; }
        prev = pt;
      }
    });
    return best;
  };
  const tierPath = ([top, bot, w, n]) => {
    let p = `M${CX} ${top}C${CX + w * 0.3} ${top + (bot - top) * 0.45} ${CX + w * 0.7} ${bot - 14} ${CX + w} ${bot}`;
    const step = (2 * w) / n;
    for (let i = 0; i < n; i++) { const x1 = CX + w - step * (i + 1); p += `Q${(x1 + step / 2).toFixed(1)} ${bot + 11} ${x1.toFixed(1)} ${bot}`; }
    return p + `C${CX - w * 0.7} ${bot - 14} ${CX - w * 0.3} ${top + (bot - top) * 0.45} ${CX} ${top}Z`;
  };
  const BULB_COLS = ['#ffd36b', '#ff5b4d', '#fff1c9', '#8fe0ae', '#ffb347', '#ff8fa3'];
  const STRANDS = (() => {
    const out = [];
    let i = 0;
    [328, 268, 208, 144, 98].forEach((y1, k) => {
      const y2 = y1 - (k === 4 ? 22 : 30), x1 = CX - halfW(y1) * 0.9, x2 = CX + halfW(y2) * 0.9;
      const qx = (x1 + x2) / 2, qy = (y1 + y2) / 2 + (k === 4 ? 8 : 18);
      const n = Math.max(3, Math.round((x2 - x1) / 19));
      const bulbs = [];
      for (let j = 0; j < n; j++) {
        const t = (j + 0.5) / n, u = 1 - t;
        bulbs.push({ x: (u * u * x1 + 2 * u * t * qx + t * t * x2).toFixed(1), y: (u * u * y1 + 2 * u * t * qy + t * t * y2).toFixed(1), i: i++, c: BULB_COLS[(j + k * 2) % BULB_COLS.length] });
      }
      out.push({ d: `M${x1.toFixed(1)} ${y1}Q${qx.toFixed(1)} ${qy.toFixed(1)} ${x2.toFixed(1)} ${y2}`, k, bulbs });
    });
    return out;
  })();
  const BAUBLES = [[112, 302, 9, C.berry], [186, 312, 8.5, C.gold], [236, 322, 7, C.cream], [76, 324, 7, C.gold], [150, 246, 9.5, C.berry], [104, 236, 7, C.gold], [198, 240, 8, C.cream], [130, 184, 7.5, C.cream], [174, 176, 7.5, C.berry], [150, 126, 6.5, C.gold]];
  const starPath = (cx, cy, R, r) => { let p = ''; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + (i * Math.PI) / 5, rr = i % 2 ? r : R; p += (i ? 'L' : 'M') + (cx + Math.cos(a) * rr).toFixed(1) + ' ' + (cy + Math.sin(a) * rr).toFixed(1); } return p + 'Z'; };
  const box = (x, w, h, fill, rib, k) => {
    const y = 386 - h, mx = x + w / 2;
    return `<g class="pn-gift" style="--k:${k}">
      <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="2" fill="${fill}"/>
      <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="2" fill="url(#pnstripe)" opacity=".25"/>
      <rect x="${x - 2}" y="${y}" width="${w + 4}" height="${Math.min(9, h * 0.24)}" rx="1.5" fill="${fill}" stroke="rgba(0,0,0,.18)"/>
      <rect x="${mx - 3.5}" y="${y}" width="7" height="${h}" fill="${rib}"/>
      <path d="M${mx} ${y}C${mx - 16} ${y - 15} ${mx - 20} ${y - 2} ${mx} ${y}ZM${mx} ${y}C${mx + 16} ${y - 15} ${mx + 20} ${y - 2} ${mx} ${y}Z" fill="${rib}" stroke="rgba(0,0,0,.2)" stroke-width=".8"/>
      <circle cx="${mx}" cy="${y}" r="3" fill="${rib}" stroke="rgba(0,0,0,.25)" stroke-width=".8"/>
    </g>`;
  };
  const TREE = ({ id = 'pnt', cls = '', gifts = true } = {}) => `<svg class="pn-tree ${cls}" viewBox="0 0 300 400" aria-hidden="true">
    <defs>
      <linearGradient id="${id}-pine" x1="0" x2="1"><stop offset="0" stop-color="#3b7d57"/><stop offset=".5" stop-color="#245a3e"/><stop offset="1" stop-color="#15392a"/></linearGradient>
      <radialGradient id="${id}-glow"><stop offset="0" stop-color="#fff3c4"/><stop offset=".35" stop-color="#f2d27e" stop-opacity=".8"/><stop offset="1" stop-color="#f2d27e" stop-opacity="0"/></radialGradient>
      <radialGradient id="${id}-ball" cx=".35" cy=".3" r=".75"><stop offset="0" stop-color="#fff" stop-opacity=".75"/><stop offset=".25" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".28"/></radialGradient>
      <pattern id="pnstripe" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="3" height="8" fill="#fff"/></pattern>
    </defs>
    <ellipse class="pn-floor" cx="150" cy="388" rx="132" ry="10" fill="#000" opacity=".22"/>
    <rect class="pn-trunk" x="138" y="326" width="24" height="34" rx="3" fill="#6b4226"/>
    <path class="pn-trunk" d="M124 356h52l-6 26h-40z" fill="${C.red}" stroke="#6d1219" stroke-width="1.5"/>
    <path class="pn-trunk" d="M127 364h46" stroke="${C.gold}" stroke-width="3"/>
    <g class="pn-tiers">${TIERS.map((t) => `<path d="${tierPath(t)}" fill="url(#${id}-pine)" stroke="#123222" stroke-width="1.4"/>`).join('')}
      ${TIERS.map(([top, bot, w]) => `<path d="M${CX - w * 0.55} ${bot - 6}Q${CX - w * 0.35} ${(top + bot) / 2} ${CX - 6} ${top + 16}" fill="none" stroke="#5fa47a" stroke-width="2" stroke-linecap="round" opacity=".45"/>`).join('')}
    </g>
    <g class="pn-baubles">${BAUBLES.map(([x, y, r, f], k) => `<g class="pn-bauble" style="--k:${k}"><path d="M${x} ${y - r - 6}v4" stroke="#8a6a2e" stroke-width="1"/><rect x="${x - 2.4}" y="${y - r - 3}" width="4.8" height="4" rx="1" fill="${C.gold}"/><circle cx="${x}" cy="${y}" r="${r}" fill="${f}"/><circle cx="${x}" cy="${y}" r="${r}" fill="url(#${id}-ball)"/></g>`).join('')}</g>
    <g class="pn-lights">${STRANDS.map((s) => `<path class="pn-wire" style="--k:${s.k}" d="${s.d}" pathLength="1" fill="none" stroke="#183626" stroke-width="1.3"/>
      ${s.bulbs.map((b) => `<g class="pn-bulb" style="--i:${b.i};--c:${b.c}"><circle class="pn-bulb__halo" cx="${b.x}" cy="${b.y}" r="7"/><circle class="pn-bulb__core" cx="${b.x}" cy="${b.y}" r="2.9"/></g>`).join('')}`).join('')}</g>
    <g class="pn-star">
      <circle class="pn-star__glow" cx="150" cy="44" r="40" fill="url(#${id}-glow)"/>
      <g class="pn-star__rays" stroke="#f7dc8c" stroke-width="1.6" stroke-linecap="round">${[0, 45, 90, 135, 180, 225, 270, 315].map((a) => { const r = (a * Math.PI) / 180; return `<path d="M${(150 + Math.cos(r) * 26).toFixed(1)} ${(44 + Math.sin(r) * 26).toFixed(1)}L${(150 + Math.cos(r) * 36).toFixed(1)} ${(44 + Math.sin(r) * 36).toFixed(1)}"/>`; }).join('')}</g>
      <path class="pn-star__shape" d="${starPath(150, 44, 20, 8.5)}" fill="${C.goldL}" stroke="#b07a22" stroke-width="1.6" stroke-linejoin="round"/>
    </g>
    ${gifts ? `<g class="pn-gifts">${box(42, 58, 46, C.berry, C.goldL, 0)}${box(196, 62, 38, C.pineL, C.berry, 1)}${box(104, 36, 28, C.gold, C.red, 2)}${box(256, 32, 26, C.cream, C.pineL, 3)}${box(16, 26, 22, C.gold, C.pine, 4)}</g>` : ''}
  </svg>`;

  // ranting holly (aksen)
  const HOLLY = (cls) => `<svg class="pn-holly ${cls}" viewBox="0 0 64 40" aria-hidden="true"><path d="M32 22C24 10 12 6 3 9c3 3 1 7 4 9-3 2 0 6-2 8 10 2 20-1 27-4z" fill="#2f6b4a" stroke="#173f2b" stroke-width="1.2"/><path d="M32 22C40 10 52 6 61 9c-3 3-1 7-4 9 3 2 0 6 2 8-10 2-20-1-27-4z" fill="#245a3e" stroke="#173f2b" stroke-width="1.2"/><path d="M8 13Q20 14 31 21M56 13Q44 14 33 21" stroke="#5fa47a" stroke-width="1" fill="none"/><circle cx="28" cy="27" r="4.4" fill="#c2323a"/><circle cx="36" cy="27" r="4.4" fill="#c2323a"/><circle cx="32" cy="21" r="4.4" fill="#9b1d26"/><circle cx="30.5" cy="19.5" r="1.3" fill="#fff" opacity=".7"/></svg>`;
  // tali kado melingkar (label kado)
  const STRING = `<svg class="pn-string" viewBox="0 0 60 44" aria-hidden="true"><path d="M30 44C25 32 35 22 30 6M30 6C21 -1 10 3 15 10C20 16 30 11 30 6ZM30 6C39 -1 50 3 45 10C40 16 30 11 30 6Z" fill="none" stroke="#c2323a" stroke-width="2.6" stroke-linecap="round"/><path d="M30 44C25 32 35 22 30 6" fill="none" stroke="#f2d27e" stroke-width="1" stroke-dasharray="2 3"/></svg>`;
  const SNOW = Array.from({ length: 16 }, (_, i) => `<i style="--x:${(i * 37) % 100}%;--d:${-(i * 0.73) % 9}s;--t:${7 + (i % 5)}s;--s:${2 + (i % 3)}px"></i>`).join('');

  window.UndanganTheme = {
    render(d, h) {
      const c = d.child, g = d.groom, e0 = d.events[0] || {};
      const nick = c.nick || (c.name || '').split(' ').slice(0, 2).join(' ') || 'Keluarga';
      const name = c.name || nick;
      const yearTxt = String(c.year || '').trim() || (h.year(e0.start) ? 'Natal ' + h.year(e0.start) : '');
      const tagline = c.info || '';
      const title = (e) => (!e.title || e.title === 'Akad Nikah' ? 'Ibadah & Perayaan Natal' : e.title === 'Resepsi' ? 'Makan Bersama' : e.title);
      const t = (s) => h.time(s).replace(':', '.');
      const photo = d.noPhoto ? '' : d.cover || c.photo;
      const dt0 = h.parseDate(e0.start);
      const head = (shot, tag, text) => `<header class="pn-head"><span class="pn-kick"${shot ? ` data-shot="${shot}"` : ''}>${tag}</span><h2>${text}</h2><i class="pn-head__orn" aria-hidden="true"></i></header>`;
      const digits = String(d.contact || '').replace(/\D/g, '');
      const wa = digits.length >= 9 ? 'https://wa.me/' + (digits.startsWith('0') ? '62' + digits.slice(1) : digits) : '';

      const event = (e, i) => {
        const dt = h.parseDate(e.start);
        const full = h.date(e.start);
        const month = full.replace(/^\S+,?\s*\d+\s*/, '');
        return `
        <article class="pn-tag" data-reveal>
          ${STRING}<i class="pn-tag__hole" aria-hidden="true"></i>${HOLLY('pn-tag__holly')}
          <p class="pn-tag__no">Acara ${i + 1}</p>
          <h3 class="pn-tag__title">${h.esc(title(e))}</h3>
          <div class="pn-tag__date"><b>${dt ? dt.getDate() : ''}</b><div><span>${h.esc(full.split(',')[0])}</span><em>${h.esc(month)}</em></div></div>
          ${i === 0 && d.speaker ? `<p class="pn-tag__speaker">${I.user}<span><small>Pelayan Firman</small>${h.esc(d.speaker)}</span></p>` : ''}
          <p class="pn-tag__line">${I.clock}<span>Pukul ${h.esc(t(e.start))}${e.end ? '–' + h.esc(t(e.end)) : ' – selesai'} ${h.esc(e.tz || 'WIB')}</span></p>
          ${e.place || e.address ? `<div class="pn-tag__place">${I.pin}<div>${e.place ? `<b>${h.esc(e.place)}</b>` : ''}${e.address ? `<span>${h.esc(e.address)}</span>` : ''}</div></div>` : ''}
          <div class="pn-tag__btns">
            <a class="pn-btn pn-btn--sm" href="${h.esc(h.mapsUrl(e))}" target="_blank" rel="noopener">${I.pin}<span>Lihat Lokasi</span></a>
            <a class="pn-btn pn-btn--sm pn-btn--line" href="${h.esc(h.calendarUrl({ ...e, title: title(e) }, d))}" target="_blank" rel="noopener">${I.cal}<span>Simpan Tanggal</span></a>
          </div>
        </article>`;
      };
      const orn = (k, label, i) => `<div class="pn-orn pn-orn--${i}" style="--k:${i}"><i class="pn-orn__str"></i><div class="pn-orn__ball"><span data-cd="${k}">00</span><small>${label}</small></div></div>`;
      const gift = (label, main, sub, copy) => `
        <article class="pn-kas" data-reveal>
          <span class="pn-kas__ico">${I.gift}</span>
          <div><small>${label}</small>${main}${sub ? `<span>${sub}</span>` : ''}</div>
          <button type="button" class="pn-btn pn-btn--sm pn-btn--copy" data-copy="${h.esc(copy)}" data-copied="Tersalin">Salin</button>
        </article>`;

      return `
<!-- Sampul: jendela lengkung, pohon Natal menyala, label kado untuk tamu -->
<section class="pn-cover" id="cover" data-shot="cover">
  <div class="pn-c-knit pn-c-knit--top" aria-hidden="true"></div>
  <p class="pn-c-top"><span>Perayaan Natal</span>${yearTxt ? `<i></i><span>${h.esc(yearTxt)}</span>` : ''}</p>
  <div class="pn-c-window" aria-hidden="true">
    <div class="pn-c-snow">${SNOW}</div>
    <div class="pn-c-tree">${TREE({ id: 'pncv' })}</div>
  </div>
  <div class="pn-c-name">
    <p class="pn-c-script">Selamat Natal</p>
    <h1>${h.esc(nick)}</h1>
    ${name !== nick ? `<p class="pn-c-full">${h.esc(name)}</p>` : ''}
    ${tagline ? `<p class="pn-c-theme">“${h.esc(tagline)}”</p>` : ''}
    ${d.subtheme ? `<p class="pn-c-sub">${h.esc(d.subtheme)}</p>` : ''}
  </div>
  <div class="pn-c-guest">
    ${STRING}<i class="pn-tag__hole" aria-hidden="true"></i>
    <small>Kepada Yth.</small>
    <b>${h.esc(h.guest || 'Bapak/Ibu/Saudara/i')}</b>
    <span>beserta keluarga terkasih</span>
  </div>
  ${dt0 ? `<p class="pn-c-date">${I.cal}<span>${h.esc(h.date(e0.start))}</span></p>` : ''}
  <div class="pn-c-actions"><button type="button" class="pn-btn pn-btn--big" data-open>${I.gift}<span>Buka Undangan</span></button></div>

  <!-- animasi buka: siluet pohon → lampu menyala melingkar naik → bintang → kado → nama -->
  <div class="pn-op" aria-hidden="true">
    <div class="pn-op__txt">
      <p class="pn-op__kick">Selamat Natal${yearTxt ? ' · ' + h.esc(yearTxt.replace(/^natal\s*/i, '')) : ''}</p>
      <p class="pn-op__name">${h.esc(name)}</p>
      ${tagline ? `<p class="pn-op__tag">${h.esc(tagline)}</p>` : ''}
    </div>
    <div class="pn-op__tree">${TREE({ id: 'pnop' })}</div>
  </div>
</section>

<main id="main">
  <!-- 1. Salam + penyelenggara -->
  <section class="pn-sec pn-sec--cream pn-fam" data-shot="couple">
    ${HOLLY('pn-deco pn-deco--l')}${HOLLY('pn-deco pn-deco--r')}
    <p class="pn-hello" data-reveal>Salam damai Natal</p>
    <p class="pn-lead" data-reveal>Dengan sukacita kelahiran Tuhan Yesus Kristus, kami mengundang Bapak/Ibu/Saudara/i dan keluarga terkasih untuk bersekutu, beribadah, dan merayakan Natal bersama dalam kehangatan keluarga:</p>
    <article class="pn-card" data-reveal>
      <div class="pn-card__knit" aria-hidden="true"></div>
      <div class="pn-card__pic">
        ${photo ? `<figure class="pn-photo">${h.img(photo, 'Foto ' + name)}<figcaption>${h.esc(nick)}</figcaption></figure>`
          : `<div class="pn-wreath">${TREE({ id: 'pnfm', gifts: false })}</div>`}
      </div>
      <p class="pn-card__kick">Dengan kasih, kami</p>
      <h3 class="pn-card__name">${h.esc(name)}</h3>
      ${name !== nick ? `<p class="pn-card__nick">${h.esc(nick)}</p>` : ''}
      ${yearTxt ? `<span class="pn-badge">${I.star}<span>${h.esc(yearTxt)}</span></span>` : ''}
      ${tagline || d.subtheme ? `<p class="pn-card__tag"><small>Tema Natal</small>${tagline ? `“${h.esc(tagline)}”` : ''}${d.subtheme ? `<span class="pn-card__sub">${h.esc(d.subtheme)}</span>` : ''}</p>` : ''}
      ${g.name || d.contact ? `<ul class="pn-card__facts">
        ${g.name ? `<li>${I.user}<span><small>Ketua Panitia</small>${h.esc(g.name)}</span></li>` : ''}
        ${d.contact ? `<li>${I.chat}<span><small>Narahubung</small>${h.esc(d.contact)}</span></li>` : ''}
      </ul>` : ''}
    </article>
    ${c.meaning ? `<figure class="pn-letter" data-reveal>${HOLLY('pn-letter__holly')}<small>Sepatah kata dari panitia</small><p>${h.esc(c.meaning)}</p>${g.name ? `<figcaption>— ${h.esc(g.name)}, Ketua Panitia</figcaption>` : ''}</figure>` : ''}
  </section>

  ${d.quote ? `
  <section class="pn-sec pn-sec--pine pn-verse">
    ${head('', 'Kabar Sukacita', 'Firman Natal')}
    <figure class="pn-quote" data-reveal><span class="pn-quote__star">${I.star}</span><blockquote>${h.esc(d.quote)}</blockquote>${d.quoteSource ? `<figcaption>${h.esc(d.quoteSource)}</figcaption>` : ''}</figure>
  </section>` : ''}

  <!-- 2. Acara (label kado) + hitung mundur di bola hias -->
  <section class="pn-sec pn-sec--red pn-events">
    ${head('events', 'Waktu &amp; Tempat', 'Rangkaian Acara')}
    <div class="pn-events__list">${d.events.map(event).join('')}</div>
    ${d.dress || d.contact ? `<div class="pn-notes" data-reveal>
      ${d.dress ? `<p>${I.shirt}<span><small>Dress Code</small>${h.esc(d.dress)}</span></p>` : ''}
      ${d.contact ? `<p>${I.chat}<span><small>Narahubung</small>${h.esc(d.contact)}</span></p>` : ''}
      ${wa ? `<a class="pn-btn pn-btn--sm pn-btn--wa" href="${h.esc(wa)}" target="_blank" rel="noopener">${I.chat}<span>Chat Narahubung</span></a>` : ''}
    </div>` : ''}
    ${e0.start ? `<div class="pn-cd" data-countdown="${h.esc(e0.start)}" data-shot="countdown" data-reveal>
      <p class="pn-cd__cap">Menghitung hari menuju Natal bersama</p>
      <div class="pn-cd__garland" aria-hidden="true"><svg viewBox="0 0 340 40" preserveAspectRatio="none"><path d="M0 6Q85 34 170 12T340 6" fill="none" stroke="#1f4a35" stroke-width="5" stroke-linecap="round"/><path d="M0 6Q85 34 170 12T340 6" fill="none" stroke="#2f6b4a" stroke-width="2" stroke-dasharray="1 5" stroke-linecap="round"/></svg></div>
      <div class="pn-cd__row">${orn('d', 'Hari', 0)}${orn('h', 'Jam', 1)}${orn('m', 'Menit', 2)}${orn('s', 'Detik', 3)}</div>
      <p class="pn-cd__foot">Imanuel, Allah beserta kita</p>
    </div>` : ''}
  </section>

  ${d.program.length ? `
  <section class="pn-sec pn-sec--cream pn-prog-sec">
    ${HOLLY('pn-deco pn-deco--l')}${HOLLY('pn-deco pn-deco--r')}
    ${head('', 'Tata Ibadah', 'Susunan Ibadah')}
    <article class="pn-prog" data-reveal>
      <div class="pn-card__knit" aria-hidden="true"></div>
      <ol class="pn-prog__list">${d.program.map((p, i) => `
        <li class="${p.time ? '' : 'is-notime'}">${p.time ? `<time>${h.esc(p.time)}</time>` : ''}<i class="pn-prog__dot pn-prog__dot--${i % 3}" aria-hidden="true"></i><b>${h.esc(p.title)}</b></li>`).join('')}
      </ol>
      ${d.speaker ? `<p class="pn-prog__speaker">${I.user}<span><small>Pelayan Firman</small>${h.esc(d.speaker)}</span></p>` : ''}
    </article>
  </section>` : ''}

  ${d.dishes.length ? `
  <section class="pn-sec pn-sec--cream pn-menu">
    ${head('', 'Dari Dapur Keluarga', 'Hidangan Natal')}
    <article class="pn-recipe" data-reveal>
      <p class="pn-recipe__h">${I.bowl}<span>Disajikan hangat untuk semua</span></p>
      <ul>${d.dishes.map((x) => `<li>${I.star}<b>${h.esc(x)}</b></li>`).join('')}</ul>
      <p class="pn-recipe__f">Dimasak bersama dengan sukacita, dinikmati bersama dengan syukur.</p>
    </article>
  </section>` : ''}

  ${d.story.length ? `
  <section class="pn-sec pn-sec--pine pn-story-sec">
    ${head('story', 'Kenangan Natal', 'Kisah Keluarga')}
    <p class="pn-lead pn-lead--light" data-reveal>Dari tahun ke tahun, Natal selalu membawa kita pulang ke meja yang sama.</p>
    <ol class="pn-story">${d.story.map((s, i) => `
      <li data-reveal>
        <span class="pn-story__ball pn-story__ball--${i % 3}"><b>${h.esc(s.date)}</b></span>
        <div class="pn-story__card"><h3>${h.esc(s.title)}</h3>${s.text ? `<p>${h.esc(s.text)}</p>` : ''}</div>
      </li>`).join('')}
    </ol>
  </section>` : ''}

  ${d.gallery.length && !d.noPhoto ? `
  <section class="pn-sec pn-sec--cream">
    ${head('gallery', 'Momen Keluarga', 'Galeri Natal')}
    <div class="pn-gallery">${d.gallery.map((u, i) => `
      <button class="pn-shot" data-reveal data-zoom="${h.esc(u)}" aria-label="Perbesar foto ${i + 1}">${h.img(u, 'Foto ' + (i + 1))}</button>`).join('')}
    </div>
  </section>` : ''}

  <!-- RSVP -->
  <section class="pn-sec pn-sec--plaid pn-rsvp">
    ${head('rsvp', 'Mohon Kabari Kami', 'Konfirmasi Kehadiran')}
    <form class="pn-form" data-rsvp data-reveal>
      <div class="pn-card__knit" aria-hidden="true"></div>
      <p class="pn-form__h">${I.star}<span>Natal Bersama · ${h.esc(nick)}</span></p>
      <label>Nama Anda / keluarga<input name="nama" maxlength="60" required autocomplete="name" placeholder="mis. Keluarga Bapak Andi"></label>
      <fieldset class="pn-choice"><legend>Kehadiran</legend>
        <label><input type="radio" name="hadir" value="Hadir" checked><span>Hadir</span></label>
        <label><input type="radio" name="hadir" value="Tidak Hadir"><span>Berhalangan</span></label>
        <label><input type="radio" name="hadir" value="Masih Ragu"><span>Ragu</span></label>
      </fieldset>
      <label>Jumlah yang datang<select name="jumlah">${[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => `<option value="${n}">${n} orang</option>`).join('')}</select></label>
      <label>Ucapan Natal<textarea name="ucapan" rows="3" maxlength="500" placeholder="Tulis ucapan & salam Natal untuk ${h.esc(nick)}"></textarea></label>
      <button type="submit" class="pn-btn">${I.send}<span>Kirim Konfirmasi</span></button>
      <p class="pn-form__done" data-rsvp-done hidden>Terima kasih! Kehadiran Anda sudah tercatat. Sampai jumpa di perayaan Natal, Tuhan Yesus memberkati.</p>
    </form>
  </section>

  ${d.gifts.length || d.giftAddress ? `
  <section class="pn-sec pn-sec--cream pn-gifts">
    ${head('gift', 'Berbagi Sukacita', 'Kasih &amp; Donasi')}
    <p class="pn-lead" data-reveal>Bagi Bapak/Ibu/Saudara/i yang tergerak untuk berbagi kasih Natal, persembahan atau donasi dapat disalurkan melalui:</p>
    ${d.gifts.map((x) => gift(h.esc(x.bank), `<b class="pn-num">${h.esc(x.number)}</b>`, x.name ? 'a.n. ' + h.esc(x.name) : '', x.number)).join('')}
    ${d.giftAddress ? gift('Kirim ke', '', h.esc(d.giftAddress), d.giftAddress) : ''}
  </section>` : ''}

  <!-- Ucapan -->
  <section class="pn-sec pn-sec--red pn-wishes-sec">
    ${head('wishes', 'Salam &amp; Sukacita', 'Ucapan Natal')}
    <div class="pn-wishes" data-wishes data-reveal></div>
  </section>

  <footer class="pn-footer">
    <div class="pn-c-snow" aria-hidden="true">${SNOW}</div>
    <div class="pn-footer__tree">${TREE({ id: 'pnft' })}</div>
    <p class="pn-footer__script">Selamat Natal</p>
    <p class="pn-footer__big">${yearTxt && /\d/.test(yearTxt) ? h.esc(yearTxt) : 'Damai di Bumi'}</p>
    <p class="pn-closing" data-reveal>Kehadiran Bapak/Ibu/Saudara/i adalah kado terindah bagi keluarga kami. Kiranya damai dan sukacita Natal memenuhi setiap rumah. Tuhan Yesus memberkati.</p>
    <small class="pn-footer__cap">Dengan kasih, kami yang mengundang</small>
    <p class="pn-footer__host">${h.esc(name)}</p>
    ${g.name ? `<p class="pn-footer__nick">Ketua Panitia: ${h.esc(g.name)}</p>` : ''}
    ${d.photoCredit ? `<small class="pn-footer__fine">Foto: ${h.esc(d.photoCredit)}</small>` : ''}
    ${h.brand ? `<small class="pn-footer__fine">Undangan digital oleh ${h.esc(h.brand)}</small>` : ''}
  </footer>
</main>

<div class="pn-lightbox" hidden><button class="pn-lightbox__close" aria-label="Tutup">×</button><img alt=""></div>
<button class="pn-music" data-music aria-label="Putar/hentikan musik">${I.note}</button>`;
    },

    renderWish(w, h) {
      return `<article class="pn-wish"><span class="pn-wish__ico" aria-hidden="true"><i></i></span><div><header><b>${h.esc(w.nama)}</b>${w.kehadiran ? `<span>${h.esc(w.kehadiran)}</span>` : ''}</header><p>${h.esc(w.ucapan)}</p></div></article>`;
    },

    mount(root) {
      const lb = root.querySelector('.pn-lightbox'), img = lb.querySelector('img');
      const close = () => { lb.hidden = true; img.src = ''; };
      root.querySelectorAll('[data-zoom]').forEach((b) => b.addEventListener('click', () => { if (!b.dataset.zoom) return; img.src = b.dataset.zoom; lb.hidden = false; }));
      lb.addEventListener('click', close);
      document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
    },

    onOpen(root) {
      // ruangan meredup → siluet pohon → lampu menyala satu per satu melingkar naik → bintang bersinar
      // → pohon & bola hias hidup → kado bermunculan → "Selamat Natal" + penyelenggara → undangan terbuka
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
