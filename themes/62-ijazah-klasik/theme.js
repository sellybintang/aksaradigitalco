/* Tema 62 — Ijazah Klasik (Syukuran Wisuda)
 * Akademik klasik ala perpustakaan tua: gulungan ijazah perkamen berpita merah marun dengan segel lilin, bingkai piagam
 * bermotif guilloche emas, pena bulu & botol tinta, tumpukan buku bersampul kulit, daun salam (laurel) & topi toga.
 * Semua ilustrasi orisinal (SVG/CSS) di file ini. Tanpa nama/logo kampus sungguhan.
 * Data wisudawan tampil seperti piagam ("Dengan ini menyatakan bahwa …") yang jelas diberi label LEMBAR UNDANGAN, bukan ijazah resmi.
 * Acara berupa kartu katalog perpustakaan, hitung mundur di punggung buku yang berjajar di rak, cerita sebagai "Bab I, II, III".
 * Sampul: gulungan ijazah tertutup berpita & bersegel di atas sampul kulit marun berbingkai guilloche.
 * "Buka Undangan": isi sampul memudar → segel lilin retak terbelah dua & pita jatuh → gulungan terbentang (dua rol menjauh)
 * → pena bulu menuliskan nama wisudawan dengan tinta → cahaya lilin, undangan muncul.
 * Palet: perkamen krem, merah marun, hijau tua, emas tua. Font: Cinzel (judul), EB Garamond (teks),
 * UnifrakturMaguntia (aksen huruf gotik, sedikit saja), Pinyon Script (tulisan pena).
 *
 * Untuk keluarga dari agama apa pun: tanpa bismillah / ayat. Bagian kutipan hanya tampil bila kolom `kutipan` diisi.
 *
 * Kolom Sheets (tab Wisuda):
 *   anak_nama (tanpa gelar) · anak_panggilan · anak_gelar (mis. "S.H.", boleh kosong) · anak_jurusan · anak_kampus
 *   anak_angkatan (tahun lulus) · anak_keterangan (mis. "Cum Laude · IPK 3,82") · anak_arti (ucapan terima kasih)
 *   anak_foto / foto_sampul (foto wisuda, opsional → medali monogram) · pria_nama = Ayah · wanita_nama = Ibu (opsional)
 *   foto_berdua = foto keluarga (opsional) · akad_* = acara 1 (bawaan "Syukuran Wisuda") · resepsi_* = acara 2 (opsional)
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
    quill: svg('<path d="M4 20c4-1 6-3 8-6M20.5 3.5C13 5 8.5 9.5 7.5 16c5-.5 10-5 13-12.5z"/><path d="M11 12.5l3.5-3.5"/>'),
    book: svg('<path d="M4 5.5C6.5 4.5 9.5 4.5 12 6c2.5-1.5 5.5-1.5 8-.5V19c-2.5-1-5.5-1-8 .5-2.5-1.5-5.5-1.5-8-.5z"/><path d="M12 6v13.5"/>'),
    note: svg('<path fill="currentColor" stroke="none" d="M12 3v10.55A4 4 0 1 0 14 17V7h4V3z"/>'),
  };
  const C = { mar: '#6b1626', marD: '#3e0b15', marL: '#8e2236', grn: '#2f4a34', grnD: '#1d3122', gold: '#b08d3e', goldL: '#d9bd72', par: '#f3e6c8', parL: '#fbf4e2', parD: '#d9c194', ink: '#2b1d14' };
  const rnd = (i, k) => { const x = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453; return x - Math.floor(x); };
  const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII'];

  // ---- segel lilin: tepi bergelombang (lelehan), cincin emboss, isi (ikon toga / inisial). split = bisa retak terbelah dua
  const SEAL = (id, inner, split = false) => {
    const pts = Array.from({ length: 48 }, (_, i) => {
      const a = i / 48 * Math.PI * 2, r = 50 + 2.6 * Math.sin(a * 9) + rnd(i, 7) * 2.6;
      return `${(r * Math.cos(a)).toFixed(1)} ${(r * Math.sin(a)).toFixed(1)}`;
    });
    const body = `<path d="M${pts.join('L')}Z" fill="url(#${id}-g)"/>
      <path d="M${pts.join('L')}Z" fill="none" stroke="#2a050c" stroke-opacity=".35" stroke-width="1.4"/>
      <circle r="37" fill="none" stroke="#3a0711" stroke-opacity=".55" stroke-width="3"/>
      <circle r="37" fill="none" stroke="#e48a95" stroke-opacity=".3" stroke-width="1" transform="translate(-.8 -.8)"/>
      <circle r="31" fill="none" stroke="#3a0711" stroke-opacity=".35" stroke-width="1" stroke-dasharray="1.5 2.5"/>
      ${inner}
      <ellipse cx="-20" cy="-26" rx="13" ry="6" fill="#fff" opacity=".18" transform="rotate(-35 -20 -26)"/>`;
    const crack = 'M2 -60L-4 -38L6 -14L-5 8L5 30L-3 52L2 60';
    return `<svg class="ik-seal" viewBox="-62 -62 124 124" aria-hidden="true">
      <defs><radialGradient id="${id}-g" cx="40%" cy="35%" r="75%"><stop offset="0" stop-color="#b42c40"/><stop offset=".55" stop-color="#7d1424"/><stop offset="1" stop-color="#4a0914"/></radialGradient>
      ${split ? `<clipPath id="${id}-l"><path d="M-70 -70H2L-4 -38L6 -14L-5 8L5 30L-3 52L2 70H-70Z"/></clipPath><clipPath id="${id}-r"><path d="M2 -70H70V70H2L-3 52L5 30L-5 8L6 -14L-4 -38Z"/></clipPath>` : ''}</defs>
      ${split ? `<g class="ik-seal__l"><g clip-path="url(#${id}-l)">${body}</g></g><g class="ik-seal__r"><g clip-path="url(#${id}-r)">${body}</g></g>
      <path class="ik-seal__crack" d="${crack}" fill="none" stroke="#1e0307" stroke-width="2.2" stroke-linejoin="round"/>` : body}
    </svg>`;
  };
  const SEAL_CAP = `<g fill="#3a0711" fill-opacity=".6" stroke="#e48a95" stroke-opacity=".28" stroke-width=".8">
      <path d="M0 -17L24 -6L0 5L-24 -6Z"/><path d="M-13 0v9c8 6 18 6 26 0V0L0 6Z"/><path d="M19 -4v13" fill="none" stroke="#3a0711" stroke-opacity=".6" stroke-width="2"/><circle cx="19" cy="11" r="2.6"/>
    </g>
    <path d="M-20 17q20 9 40 0" fill="none" stroke="#3a0711" stroke-opacity=".5" stroke-width="1.5"/>`;
  const SEAL_INI = (ch) => `<text y="13" text-anchor="middle" font-family="'UnifrakturMaguntia', 'Cinzel', serif" font-size="38" fill="#3a0711" fill-opacity=".6" stroke="#e48a95" stroke-opacity=".25" stroke-width=".8">${ch}</text>`;

  // ---- gulungan ijazah tertutup (sampul): rol perkamen, ujung spiral, pita marun melilit + ekor pita
  const SCROLL = `<svg class="ik-scroll" viewBox="0 0 320 130" aria-hidden="true">
    <defs>
      <linearGradient id="iks-body" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b8955c"/><stop offset=".18" stop-color="#e3cd9c"/><stop offset=".45" stop-color="#fbf3df"/><stop offset=".7" stop-color="#ecdcb4"/><stop offset="1" stop-color="#a98650"/></linearGradient>
      <linearGradient id="iks-rib" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#4a0d18"/><stop offset=".45" stop-color="#9a2236"/><stop offset="1" stop-color="#4a0d18"/></linearGradient>
      <radialGradient id="iks-end" cx="45%" cy="50%" r="60%"><stop offset="0" stop-color="#f5e9cc"/><stop offset="1" stop-color="#c9a96f"/></radialGradient>
    </defs>
    <ellipse cx="160" cy="118" rx="140" ry="7" fill="#1a0408" opacity=".35"/>
    <rect x="34" y="28" width="252" height="70" rx="4" fill="url(#iks-body)"/>
    <path d="M40 80H280" stroke="#8a6a3a" stroke-opacity=".35" stroke-width="1"/>
    <path d="M40 40H280" stroke="#fff" stroke-opacity=".35" stroke-width="1.5"/>
    <g stroke="#8a6a3a" stroke-width="1.3">
      <ellipse cx="286" cy="63" rx="13" ry="35" fill="url(#iks-end)"/>
      <path d="M286 63m0-3a3 3 0 1 1-.1 0M286 63m0-11c7 0 7 22 0 22s-8-17 0-17M286 63m0-22c11 0 11 44 0 44s-11-36 0-36" fill="none" stroke-opacity=".75"/>
      <ellipse cx="34" cy="63" rx="13" ry="35" fill="url(#iks-end)"/>
      <path d="M34 63m0-3a3 3 0 1 1-.1 0M34 63m0-11c-7 0-7 22 0 22s8-17 0-17M34 63m0-22c-11 0-11 44 0 44s11-36 0-36" fill="none" stroke-opacity=".75"/>
    </g>
    <path d="M150 98l-16 30 9-3 5 8 12-33zM170 98l16 30-9-3-5 8-12-33z" fill="#7d1424" stroke="#3e0b15" stroke-width="1"/>
    <rect x="149" y="26" width="22" height="74" fill="url(#iks-rib)"/>
    <path d="M149 26v74M171 26v74" stroke="#3e0b15" stroke-width="1"/>
    <path d="M152 30v66M168 30v66" stroke="${C.goldL}" stroke-opacity=".7" stroke-width=".8" stroke-dasharray="2 2"/>
  </svg>`;

  // ---- daun salam (laurel) setengah lingkaran: dua cabang kiri & kanan mengelilingi (cx, cy)
  const LAUREL = (cx, cy, r, n = 9, col = C.gold, w = 1, a1 = 262) => {
    const side = (s) => {
      const a0 = 98;
      let leaves = '', stem = '';
      for (let i = 0; i <= n; i++) {
        const t = i / n, deg = s < 0 ? a0 + (a1 - a0) * t : 180 - (a0 + (a1 - a0) * t), a = deg * Math.PI / 180;
        const x = cx + r * Math.cos(a), y = cy + r * Math.sin(a);
        const dir = s < 0 ? deg + 90 : deg - 90;   // arah tumbuh cabang (menuju ujung atas)
        const L = (r * .2) * (1 - t * .35), off = 32;
        [-1, 1].forEach((k) => { leaves += `<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="${L.toFixed(1)}" ry="${(L * .36).toFixed(1)}" transform="rotate(${(dir + k * off).toFixed(1)} ${x.toFixed(1)} ${y.toFixed(1)}) translate(${(L * .8).toFixed(1)} 0)"/>`; });
        stem += `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`;
      }
      return `<path d="${stem}" fill="none" stroke="${col}" stroke-width="${1.6 * w}"/><g fill="${col}">${leaves}</g>`;
    };
    return side(-1) + side(1);
  };

  // ---- pena bulu (ujung pena di kiri bawah)
  const QUILL = `<svg class="ik-quill" viewBox="0 0 60 120" aria-hidden="true">
    <path d="M9 104C6 72 26 30 56 3c-3 32-17 68-40 104z" fill="#fbf6ea" stroke="#5a4632" stroke-width="1.4"/>
    <path d="M7 116L54 6" stroke="#5a4632" stroke-width="1.6"/>
    <path d="M18 86l-7-7M24 72l-9-6M30 58l-10-4M36 45l-10-2M43 32l-9-1M23 82l9-4M29 68l10-3M35 54l10-2M41 40l9-1" stroke="#b5a68c" stroke-width="1"/>
    <path d="M7 116l2-11 5 3z" fill="${C.ink}"/>
  </svg>`;

  // ---- tumpukan buku + topi toga + botol tinta & pena (penutup)
  const BOOKS = `<svg class="ik-books-art" viewBox="0 0 300 172" aria-hidden="true">
    <ellipse cx="140" cy="160" rx="128" ry="7" fill="#000" opacity=".3"/>
    ${[[34, 130, 196, 26, C.mar], [46, 106, 172, 24, C.grn], [40, 84, 182, 22, '#5a3a22']].map(([x, y, w, hh, f]) => `
    <rect x="${x + 6}" y="${y - 4}" width="${w - 12}" height="6" rx="2" fill="#efe2c2" stroke="#8a6a3a" stroke-width=".8"/>
    <rect x="${x}" y="${y}" width="${w}" height="${hh}" rx="3" fill="${f}" stroke="#1a0b06" stroke-width="1.2"/>
    <path d="M${x + 14} ${y}v${hh}M${x + 20} ${y}v${hh}M${x + w - 14} ${y}v${hh}M${x + w - 20} ${y}v${hh}" stroke="${C.goldL}" stroke-width="1.4"/>
    <rect x="${x + w / 2 - 26}" y="${y + hh / 2 - 6}" width="52" height="12" rx="1.5" fill="none" stroke="${C.goldL}" stroke-width="1"/>
    <path d="M${x + w / 2 - 16} ${y + hh / 2}h32" stroke="${C.goldL}" stroke-width="1" stroke-dasharray="3 2"/>`).join('')}
    <path d="M96 70v10q35 12 70 0V70" fill="#231c18" stroke="#000" stroke-width="1"/>
    <path d="M131 40L200 58L131 76L62 58Z" fill="#2c2420" stroke="#000" stroke-width="1.2"/>
    <path d="M131 44L190 58" stroke="#fff" stroke-opacity=".12" stroke-width="2"/>
    <circle cx="131" cy="58" r="3.4" fill="${C.goldL}"/>
    <path d="M131 58Q170 60 182 66V96" fill="none" stroke="${C.goldL}" stroke-width="2.2"/>
    <path d="M178 94h8l3 18h-14z" fill="${C.goldL}" stroke="#7a5a1e" stroke-width=".8"/><path d="M178 100l-1 12M182 100v12M186 100l1 12" stroke="#7a5a1e" stroke-width=".7"/>
    <path d="M240 138h36l-4 18h-28z" fill="#1d2a3a" stroke="#0a0f16" stroke-width="1.2"/>
    <rect x="246" y="128" width="24" height="11" rx="2" fill="#2a3a4e" stroke="#0a0f16" stroke-width="1.2"/>
    <ellipse cx="258" cy="129" rx="10" ry="2.6" fill="#0a0f16"/>
    <g transform="translate(250 30) rotate(14)"><path d="M9 104C6 72 26 30 56 3c-3 32-17 68-40 104z" fill="#fbf6ea" stroke="#5a4632" stroke-width="1.4"/><path d="M7 116L54 6" stroke="#5a4632" stroke-width="1.6"/><path d="M18 86l-7-7M24 72l-9-6M30 58l-10-4M36 45l-10-2M23 82l9-4M29 68l10-3M35 54l10-2" stroke="#b5a68c" stroke-width="1"/></g>
  </svg>`;

  // ---- ornamen pemisah
  const ORN = `<svg class="ik-orn" viewBox="0 0 220 22" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round">
    <path d="M8 11H78M142 11H212"/><path d="M78 11c8 0 10-7 16-7s6 5 2 6M142 11c-8 0-10-7-16-7s-6 5-2 6M78 11c8 0 10 7 16 7s6-5 2-6M142 11c-8 0-10 7-16 7s-6-5-2-6"/>
    </g><path d="M110 3l7 8-7 8-7-8z" fill="currentColor"/><circle cx="8" cy="11" r="2" fill="currentColor"/><circle cx="212" cy="11" r="2" fill="currentColor"/></svg>`;

  // ---- medali monogram (pengganti foto)
  const MEDAL = (ch, cls = '') => `<div class="ik-medal ${cls}" role="img" aria-label="Monogram ${ch}">
    <svg viewBox="0 0 200 200" aria-hidden="true">
      <circle cx="100" cy="96" r="58" fill="${C.mar}" stroke="${C.goldL}" stroke-width="3"/>
      <circle cx="100" cy="96" r="51" fill="none" stroke="${C.goldL}" stroke-width="1" stroke-dasharray="2 3"/>
      ${LAUREL(100, 96, 78, 9, C.gold, 1.1)}
      <path d="M78 176l22-10 22 10-6-14 6-14H78l6 14z" fill="${C.mar}" stroke="${C.goldL}" stroke-width="1.2"/>
    </svg><span>${ch}</span></div>`;

  window.UndanganTheme = {
    render(d, h) {
      const c = d.child, g = d.groom, b = d.bride, e0 = d.events[0] || {};
      const nick = c.nick || (c.name || '').split(' ')[0] || 'Wisudawan';
      const full = c.name || nick;
      const deg = String(c.degree || '').trim();
      const fullDeg = deg ? `${full}, ${deg}` : full;
      const ini = h.esc((full.trim()[0] || 'W').toUpperCase());
      const title = (e) => (!e.title || e.title === 'Akad Nikah' ? 'Syukuran Wisuda' : e.title === 'Resepsi' ? 'Ramah Tamah' : e.title);
      const t = (s) => h.time(s).replace(':', '.');
      const dt0 = h.parseDate(e0.start);
      const year = String(c.year || '').trim() || (dt0 ? String(dt0.getFullYear()) : '');
      const parents = [g.name ? `Bapak ${h.esc(g.name)}` : '', b.name ? `Ibu ${h.esc(b.name)}` : ''].filter(Boolean);
      const photo = c.photo || d.cover;
      const head = (shot, label, text, light) => `<header class="ik-head${light ? ' ik-head--light' : ''}" data-reveal><small${shot ? ` data-shot="${shot}"` : ''}>${label}</small><h2>${text}</h2>${ORN}</header>`;

      const event = (e, i) => {
        const dt = h.parseDate(e.start);
        const fullDate = h.date(e.start);
        const ev = { ...e, title: title(e) };
        return `
        <article class="ik-card" data-reveal>
          <header class="ik-card__top"><span>Kartu Acara · No. ${ROMAN[i]}</span><span>${h.esc(year || 'Wisuda')}</span></header>
          <div class="ik-card__row">
            <div class="ik-card__date"><small>${h.esc(fullDate.split(',')[0])}</small><b>${dt ? String(dt.getDate()).padStart(2, '0') : ''}</b><span>${h.esc(fullDate.replace(/^\S+,?\s*\d+\s*/, ''))}</span></div>
            <div class="ik-card__main">
              <h3>${h.esc(ev.title)}</h3>
              <p class="ik-card__time">${I.clock}<span>Pukul ${h.esc(t(e.start))}${e.end ? ' – ' + h.esc(t(e.end)) : ' – selesai'} ${h.esc(e.tz || 'WIB')}</span></p>
            </div>
          </div>
          <p class="ik-card__place">${I.pin}<span><b>${h.esc(e.place)}</b>${e.address ? `<i>${h.esc(e.address)}</i>` : ''}</span></p>
          <div class="ik-card__btns">
            ${e.maps ? `<a class="ik-btn ik-btn--sm" href="${h.esc(h.mapsUrl(e))}" target="_blank" rel="noopener">${I.pin}<span>Denah Lokasi</span></a>` : ''}
            <a class="ik-btn ik-btn--sm ik-btn--line" href="${h.esc(h.calendarUrl(ev, d))}" target="_blank" rel="noopener">${I.cal}<span>Simpan Tanggal</span></a>
          </div>
          <i class="ik-card__hole" aria-hidden="true"></i>
        </article>`;
      };

      const spine = (k, label, i) => `<div class="ik-spine ik-spine--${i}"><i aria-hidden="true"></i><span data-cd="${k}">00</span><small>${label}</small><i aria-hidden="true"></i></div>`;
      const gift = (label, main, sub, copy) => `
        <div class="ik-gift" data-reveal>
          <div><small>${label}</small>${main}${sub ? `<span>${sub}</span>` : ''}</div>
          <button type="button" class="ik-btn ik-btn--copy" data-copy="${h.esc(copy)}" data-copied="Tersalin">Salin</button>
        </div>`;

      return `
<!-- Sampul: gulungan ijazah berpita & bersegel lilin di atas sampul kulit marun -->
<section class="ik-cover" id="cover" data-shot="cover">
  <div class="ik-cover__frame" aria-hidden="true"></div>
  <div class="ik-cover__in">
    <div class="ik-cover__top">
      <small>Undangan</small>
      <p class="ik-cover__title">Syukuran Wisuda</p>
      ${year ? `<span class="ik-cover__year">Anno ${h.esc(year)}</span>` : ''}
    </div>
    <div class="ik-roll">
      <svg class="ik-roll__laurel" viewBox="0 0 320 170" aria-hidden="true">${LAUREL(160, 62, 100, 8, C.gold, 1.2, 218)}</svg>
      ${SCROLL}
      <div class="ik-roll__seal">${SEAL('iksc', SEAL_CAP)}</div>
    </div>
    <div class="ik-cover__name">
      <h1>${h.esc(nick)}</h1>
      <p>${h.esc(fullDeg)}</p>
      ${c.major || c.school ? `<span>${[c.major, c.school].filter(Boolean).map(h.esc).join(' · ')}</span>` : ''}
    </div>
    <div class="ik-cover__to">
      <small>Kepada Yth.</small>
      <b class="${(h.guest || '').length > 24 ? 'is-long' : ''}">${h.esc(h.guest || 'Bapak/Ibu/Saudara/i')}</b>
    </div>
    ${dt0 ? `<p class="ik-cover__date">${h.esc(h.date(e0.start))}</p>` : ''}
    <button type="button" class="ik-btn ik-btn--big" data-open>${I.cap}<span>Buka Undangan</span></button>
  </div>

  <!-- Animasi buka: segel retak → gulungan terbentang → pena menulis nama -->
  <div class="ik-open" aria-hidden="true">
    <div class="ik-un">
      <div class="ik-un__sheet">
        <div class="ik-un__in">
          <p class="ik-un__goth">Undangan Syukuran Wisuda</p>
          <p class="ik-un__lead">Dengan penuh syukur, kami kabarkan bahwa</p>
          <div class="ik-un__name"><span class="ik-un__ink">${h.esc(full)}</span>${QUILL}</div>
          ${deg || c.major ? `<p class="ik-un__deg">${[deg, c.major].filter(Boolean).map(h.esc).join(' · ')}</p>` : ''}
          <p class="ik-un__lead">telah menyelesaikan studinya${year ? ` · ${h.esc(year)}` : ''}</p>
          ${ORN}
        </div>
      </div>
      <div class="ik-un__roll ik-un__roll--t"></div>
      <div class="ik-un__roll ik-un__roll--b"></div>
      <div class="ik-un__ribbon"></div>
      <div class="ik-un__seal">${SEAL('ikso', SEAL_CAP, true)}</div>
    </div>
    <div class="ik-open__glow"></div>
  </div>
</section>

<main id="main">
  <!-- 1. Sapaan + piagam wisudawan -->
  <section class="ik-sec ik-sec--par ik-grad" data-shot="couple">
    ${head('', 'Kabar Gembira', 'Syukuran Wisuda')}
    <p class="ik-lead" data-reveal>Dengan penuh rasa syukur, kami mengundang Bapak/Ibu/Saudara/i untuk hadir dalam syukuran wisuda putra-putri kami:</p>
    <article class="ik-cert" data-reveal>
      <p class="ik-cert__label">Lembar Undangan · Bukan Dokumen Resmi</p>
      <p class="ik-cert__goth">Piagam Kelulusan</p>
      <div class="ik-cert__art">
        ${photo ? `<div class="ik-cert__photo">${h.img(photo, 'Foto ' + nick)}</div>` : MEDAL(ini, 'ik-medal--cert')}
      </div>
      <p class="ik-cert__say">Dengan ini menyatakan dengan bangga bahwa</p>
      <h3 class="ik-cert__name">${h.esc(full)}${deg ? `<span>, ${h.esc(deg)}</span>` : ''}</h3>
      ${c.nick && c.nick !== full ? `<p class="ik-cert__nick">yang akrab disapa <b>${h.esc(c.nick)}</b></p>` : ''}
      <p class="ik-cert__say">telah menyelesaikan studi${c.major ? ` pada Program Studi` : ''}</p>
      ${c.major ? `<p class="ik-cert__major">${h.esc(c.major)}</p>` : ''}
      ${c.school ? `<p class="ik-cert__school">${h.esc(c.school)}${year ? ` · Tahun ${h.esc(year)}` : ''}</p>` : year ? `<p class="ik-cert__school">Tahun ${h.esc(year)}</p>` : ''}
      ${c.info ? `<p class="ik-cert__info"><span>${h.esc(c.info)}</span></p>` : ''}
      <footer class="ik-cert__foot">
        <div class="ik-cert__seal">${SEAL('ikce', SEAL_INI(ini))}</div>
        <div class="ik-cert__sign">
          ${parents.length ? `<small>Buah hati dari</small><p>${parents.join('<br><i>&amp;</i> ')}</p>` : `<small>Dengan penuh syukur</small><p>Keluarga Besar</p>`}
        </div>
      </footer>
    </article>
    ${c.meaning ? `
    <figure class="ik-letter" data-reveal>
      <span class="ik-letter__icon">${I.quill}</span>
      <small>Sepatah Kata dari ${h.esc(nick)}</small>
      <blockquote>${h.esc(c.meaning)}</blockquote>
      <figcaption>${h.esc(nick)}</figcaption>
    </figure>` : ''}
  </section>

  ${d.couplephoto && d.couplephoto !== photo ? `
  <!-- 2. Foto keluarga (bila diisi) -->
  <section class="ik-sec ik-sec--grn ik-family">
    ${head('', 'Bersama Keluarga', 'Keluarga Tercinta', true)}
    <div class="ik-family__photo" data-reveal>${h.img(d.couplephoto, 'Foto keluarga')}</div>
    ${parents.length ? `<p class="ik-family__names" data-reveal>${parents.join(' <i>&amp;</i> ')}<br><span>beserta ${h.esc(nick)}</span></p>` : ''}
  </section>` : ''}

  ${d.quote ? `
  <!-- 3. Kutipan (hanya bila diisi) -->
  <section class="ik-sec ik-sec--mar ik-pray">
    ${head('', 'Sepatah Kata', 'Kata Mutiara', true)}
    <figure class="ik-quote" data-reveal>
      <span aria-hidden="true">“</span>
      <blockquote>${h.esc(d.quote)}</blockquote>${d.quoteSource ? `<figcaption>${h.esc(d.quoteSource)}</figcaption>` : ''}
    </figure>
  </section>` : ''}

  <!-- 4. Acara (kartu katalog perpustakaan) & hitung mundur (punggung buku) -->
  <section class="ik-sec ik-sec--grn ik-events">
    ${head('events', 'Waktu &amp; Tempat', 'Rangkaian Acara', true)}
    <div class="ik-cards">${d.events.map(event).join('')}</div>
    ${e0.start ? `<div class="ik-shelf" data-countdown="${h.esc(e0.start)}" data-shot="countdown" data-reveal>
      <p class="ik-shelf__cap">Menuju Hari Syukuran</p>
      <div class="ik-shelf__row">${spine('d', 'Hari', 0)}${spine('h', 'Jam', 1)}${spine('m', 'Menit', 2)}${spine('s', 'Detik', 3)}</div>
      <div class="ik-shelf__board" aria-hidden="true"></div>
    </div>` : ''}
  </section>

  ${d.dishes.length ? `
  <section class="ik-sec ik-sec--par ik-menu">
    ${head('', 'Jamuan', 'Daftar Hidangan')}
    <article class="ik-dishes" data-reveal>
      <p class="ik-dishes__goth">Menu</p>
      <ul>${d.dishes.map((x) => `<li><span>${h.esc(x)}</span></li>`).join('')}</ul>
      <p class="ik-dishes__note">Mari bersantap bersama dalam suasana penuh syukur.</p>
    </article>
  </section>` : ''}

  ${d.story.length ? `
  <section class="ik-sec ik-sec--mar">
    ${head('story', 'Kisah Perkuliahan', 'Perjalanan ' + h.esc(nick), true)}
    <ol class="ik-story">${d.story.map((s, i) => `
      <li data-reveal>
        <span class="ik-story__bab" aria-hidden="true"><small>Bab</small><b>${ROMAN[i] || i + 1}</b></span>
        <div class="ik-story__page"><small>${h.esc(s.date)}</small><h3>${h.esc(s.title)}</h3>${s.text ? `<p>${h.esc(s.text)}</p>` : ''}</div>
      </li>`).join('')}
    </ol>
  </section>` : ''}

  ${d.gallery.length ? `
  <section class="ik-sec ik-sec--par">
    ${head('gallery', 'Album Kenangan', 'Galeri')}
    <div class="ik-gallery">${d.gallery.map((u, i) => `
      <button class="ik-shot" data-reveal data-zoom="${h.esc(u)}" aria-label="Perbesar foto ${i + 1}">${h.img(u, 'Foto ' + (i + 1))}</button>`).join('')}
    </div>
  </section>` : ''}

  <section class="ik-sec ik-sec--par ik-rsvp">
    ${head('rsvp', 'Buku Tamu', 'Konfirmasi Kehadiran')}
    <form class="ik-form" data-rsvp data-reveal>
      <label>Nama<input name="nama" maxlength="60" required autocomplete="name"></label>
      <fieldset class="ik-choice"><legend>Kehadiran</legend>
        <label><input type="radio" name="hadir" value="Hadir" checked><span>Hadir</span></label>
        <label><input type="radio" name="hadir" value="Tidak Hadir"><span>Tidak Hadir</span></label>
        <label><input type="radio" name="hadir" value="Masih Ragu"><span>Ragu</span></label>
      </fieldset>
      <label>Jumlah Tamu<select name="jumlah"><option>1</option><option>2</option><option>3</option><option>4</option><option>5</option></select></label>
      <label>Ucapan Selamat<textarea name="ucapan" rows="3" maxlength="500" placeholder="Tulis ucapan selamat untuk ${h.esc(nick)}"></textarea></label>
      <button type="submit" class="ik-btn">${I.send}<span>Kirim</span></button>
      <p class="ik-form__done" data-rsvp-done hidden>Terima kasih! Sampai jumpa di syukuran wisuda ${h.esc(nick)}.</p>
    </form>
  </section>

  ${d.gifts.length || d.giftAddress ? `
  <section class="ik-sec ik-sec--grn ik-gifts">
    ${head('gift', 'Tanda Kasih', 'Kado Wisuda', true)}
    <div class="ik-env" aria-hidden="true"><i></i><div class="ik-env__seal">${SEAL('ikgs', SEAL_CAP)}</div></div>
    <p class="ik-lead" data-reveal>Doa dan kehadiran Anda adalah hadiah terindah bagi ${h.esc(nick)}. Bila ingin memberikan tanda kasih, dapat melalui:</p>
    ${d.gifts.map((x) => gift(h.esc(x.bank), `<b class="ik-num">${h.esc(x.number)}</b>`, x.name ? 'a.n. ' + h.esc(x.name) : '', x.number)).join('')}
    ${d.giftAddress ? gift('Kirim Kado', '', h.esc(d.giftAddress), d.giftAddress) : ''}
  </section>` : ''}

  <section class="ik-sec ik-sec--mar ik-wishes-sec">
    ${head('wishes', 'Dari Para Tamu', 'Ucapan &amp; Doa', true)}
    <div class="ik-wishes" data-wishes></div>
  </section>

  <footer class="ik-footer">
    ${BOOKS}
    <p class="ik-footer__goth" data-reveal>Terima Kasih</p>
    <p class="ik-closing" data-reveal>Terima kasih atas doa &amp; dukungannya. Kehadiran Bapak/Ibu/Saudara/i akan menjadi kebahagiaan dan penyemangat bagi ${h.esc(nick)} untuk melangkah ke babak berikutnya.</p>
    ${ORN}
    <small class="ik-footer__cap">Kami yang berbahagia</small>
    ${parents.length ? `<p class="ik-footer__host">${parents.join(' &amp; ')}</p>` : '<p class="ik-footer__host">Keluarga Besar</p>'}
    <p class="ik-footer__nick">beserta ${h.esc(fullDeg)}</p>
    ${d.photoCredit ? `<small class="ik-footer__fine">Foto: ${h.esc(d.photoCredit)}</small>` : ''}
    ${h.brand ? `<small class="ik-footer__fine">Undangan digital oleh ${h.esc(h.brand)}</small>` : ''}
  </footer>
</main>

<div class="ik-lightbox" hidden><button class="ik-lightbox__close" aria-label="Tutup">×</button><img alt=""></div>
<button class="ik-music" data-music aria-label="Putar/hentikan musik">${I.note}</button>`;
    },

    renderWish(w, h) {
      return `<article class="ik-wish"><header><b>${h.esc(w.nama)}</b>${w.kehadiran ? `<span>${h.esc(w.kehadiran)}</span>` : ''}</header><p>${h.esc(w.ucapan)}</p></article>`;
    },

    mount(root) {
      const lb = root.querySelector('.ik-lightbox'), img = lb.querySelector('img');
      const close = () => { lb.hidden = true; img.src = ''; };
      root.querySelectorAll('[data-zoom]').forEach((b) => b.addEventListener('click', () => { if (!b.dataset.zoom) return; img.src = b.dataset.zoom; lb.hidden = false; }));
      lb.addEventListener('click', close);
      document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
    },

    onOpen(root) {
      // isi sampul memudar → segel lilin retak & pita jatuh → gulungan terbentang → pena bulu menulis nama → cahaya, undangan muncul
      const cover = root.querySelector('#cover');
      const slide = () => document.body.classList.contains('u-slide');
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) { if (!slide()) cover.classList.add('is-gone'); return Promise.resolve(); }
      cover.classList.add('is-opening');
      // nama ditulis dalam satu baris: kecilkan huruf bila nama panjang
      const box = cover.querySelector('.ik-un__in'), ink = cover.querySelector('.ik-un__ink');
      requestAnimationFrame(() => {
        const cs = getComputedStyle(box), max = (box.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight)) * .96, w = ink.scrollWidth;
        if (w > max) ink.style.fontSize = (parseFloat(getComputedStyle(ink).fontSize) * max / w).toFixed(1) + 'px';
      });
      return new Promise((ok) => {
        setTimeout(() => cover.classList.add('is-crack'), 700);
        setTimeout(() => cover.classList.add('is-unroll'), 1450);
        setTimeout(() => cover.classList.add('is-write'), 2250);
        setTimeout(() => cover.classList.add('is-glow'), 4000);
        setTimeout(() => { if (!slide()) cover.classList.add('is-gone'); ok(); }, 4600);
      });
    },
  };
})();
