/* Tema 61 — Toga Emas (Wisuda / Syukuran Kelulusan)
 * Wisuda yang elegan & bergengsi: topi toga biru tengah malam dengan tali kuncir emas yang berayun, karangan daun
 * salam (laurel) emas, garis-garis emas tipis & partikel bintang. Semua ilustrasi orisinal (SVG/CSS), tanpa logo kampus.
 * Sampul: topi toga dengan kuncir emas tergantung di kanan & berayun pelan, nama lengkap + gelar.
 * "Buka Undangan": isi sampul memudar & topi bergeser ke tengah → kuncir emas berpindah dari KANAN ke KIRI
 * (ritual pindah kuncir) lalu berayun → karangan laurel emas tumbuh melingkari nama → kilau emas berjatuhan → cahaya
 * emas memenuhi layar → undangan muncul.
 * Palet: biru tengah malam, emas foil, ivory. Font: Playfair Display (judul & angka), Cormorant Garamond (aksen miring),
 * Montserrat (teks & label).
 *
 * Kolom Sheets (tab Wisuda):
 *   anak_nama (tanpa gelar) · anak_panggilan · anak_gelar (mis. "S.Kom.", boleh kosong) · anak_jurusan · anak_kampus
 *   anak_angkatan (tahun wisuda) · anak_keterangan (prestasi, mis. "Cum Laude · IPK 3,85" → segel emas, opsional)
 *   anak_arti (pesan terima kasih / harapan, opsional) · anak_foto / foto_sampul (opsional, kosong → ilustrasi toga)
 *   pria_nama = Ayah · wanita_nama = Ibu (opsional) · akad_* = acara 1 (bawaan "Syukuran Wisuda")
 *   resepsi_* = acara 2 opsional (bawaan "Ramah Tamah") · kutipan (opsional) · jamuan · cerita · galeri
 *   foto_berdua = foto keluarga (opsional) · rekening / alamat_kado = Kado Wisuda (hanya tampil bila diisi)
 */
(function () {
  const svg = (p, vb = '0 0 24 24', cls = '') => `<svg${cls ? ` class="${cls}"` : ''} viewBox="${vb}" aria-hidden="true">${p}</svg>`;
  const I = {
    pin: svg('<path d="M12 21s-6.5-6.2-6.5-11a6.5 6.5 0 0 1 13 0c0 4.8-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.3"/>'),
    cal: svg('<rect x="3.5" y="5" width="17" height="15" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/>'),
    clock: svg('<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>'),
    send: svg('<path d="M4 12l16-8-6 16-3-6z"/><path d="M11 14l9-10"/>'),
    cap: svg('<path d="M2 9.5L12 5l10 4.5-10 4.5z"/><path d="M6.5 11.6V16c0 1.4 2.5 2.6 5.5 2.6s5.5-1.2 5.5-2.6v-4.4"/><path d="M20 10.4V15"/><circle cx="20" cy="16" r=".9" fill="currentColor"/>'),
    gift: svg('<rect x="3.5" y="9" width="17" height="11" rx="1.5"/><path d="M2.5 9h19M12 9v11M12 9S10.5 4 7.8 4.6C5.4 5.2 7 9 12 9zm0 0s1.5-5 4.2-4.4C18.6 5.2 17 9 12 9z"/>'),
    star: svg('<path d="M12 2.8l2.8 5.8 6.3.9-4.6 4.4 1.1 6.3L12 17.2l-5.6 3 1.1-6.3-4.6-4.4 6.3-.9z"/>'),
    note: svg('<path fill="currentColor" stroke="none" d="M12 3v10.55A4 4 0 1 0 14 17V7h4V3z"/>'),
  };
  const pad = (n) => String(n).padStart(2, '0');
  const rnd = (i, k) => { const x = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453; return x - Math.floor(x); };
  const f1 = (n) => n.toFixed(1);

  // gradasi bersama (emas foil, papan toga biru malam, cahaya) — dipakai semua SVG di halaman
  const DEFS = `<svg class="tg-defs" width="0" height="0" aria-hidden="true" focusable="false"><defs>
    <linearGradient id="tg-gold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#8f6d2a"/><stop offset=".28" stop-color="#d4af5f"/><stop offset=".5" stop-color="#f7e7b4"/><stop offset=".72" stop-color="#c29a4c"/><stop offset="1" stop-color="#ead08e"/></linearGradient>
    <linearGradient id="tg-gold-v" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f5e3a9"/><stop offset=".5" stop-color="#cba24f"/><stop offset="1" stop-color="#8f6d2a"/></linearGradient>
    <linearGradient id="tg-board" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2a447c"/><stop offset=".45" stop-color="#14254b"/><stop offset="1" stop-color="#0b1630"/></linearGradient>
    <linearGradient id="tg-skull" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#0a1429"/><stop offset=".45" stop-color="#1c3264"/><stop offset="1" stop-color="#0a1429"/></linearGradient>
    <radialGradient id="tg-glow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#f3dc9c" stop-opacity=".55"/><stop offset=".55" stop-color="#c9a24a" stop-opacity=".16"/><stop offset="1" stop-color="#c9a24a" stop-opacity="0"/></radialGradient>
    <linearGradient id="tg-ribbon" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#21396d"/><stop offset="1" stop-color="#0c1834"/></linearGradient>
  </defs></svg>`;

  // bintang kilau 4 sudut
  const STAR = 'M0 -10C1 -2.4 2.4 -1 10 0C2.4 1 1 2.4 0 10C-1 2.4 -2.4 1 -10 0C-2.4 -1 -1 -2.4 0 -10Z';

  // ornamen sudut garis emas (kotak 0 0 60 60, sudut kiri atas)
  const CORNER = (cls) => svg(`<path d="M3 58V14C3 7.9 7.9 3 14 3H58"/><path d="M9 58V18c0-5 4-9 9-9h40" opacity=".5"/>
    <path class="f" d="M14 8.5l2.2 3.3 3.3 2.2-3.3 2.2L14 19.5l-2.2-3.3L8.5 14l3.3-2.2z" transform="translate(4 4)"/>`, '0 0 60 60', 'tg-corner ' + cls);
  const corners = `${CORNER('tg-corner--tl')}${CORNER('tg-corner--tr')}${CORNER('tg-corner--bl')}${CORNER('tg-corner--br')}`;

  // pembatas: garis – bintang – garis
  const DIV = svg(`<path d="M2 9H58M102 9h56"/><path class="f" d="${STAR}" transform="translate(80 9) scale(.75)"/><circle cx="66" cy="9" r="1.6" class="f"/><circle cx="94" cy="9" r="1.6" class="f"/><circle cx="58" cy="9" r=".9" class="f"/><circle cx="102" cy="9" r=".9" class="f"/>`, '0 0 160 18', 'tg-div');

  // Karangan daun salam (laurel): dua tangkai melengkung dari bawah ke atas, celah di puncak.
  // Daun memakai --i agar bisa "tumbuh" berurutan; tangkai memakai pathLength=100 agar bisa "tergambar".
  const LEAF = 'M0 0C3.6-3.5 10-3.9 15.5 0C10 3.9 3.6 3.5 0 0Z';
  const LAUREL = (cx, cy, R, o = {}) => {
    const n = o.n || 9, a0 = o.a0 || 104, a1 = o.a1 || 248, s0 = o.s || 1;
    const P = (a) => [cx + R * Math.cos(a * Math.PI / 180), cy + R * Math.sin(a * Math.PI / 180)];
    let leaves = '', k = 0;
    for (let i = 0; i < n; i++) {
      const t = i / (n - 1), a = a0 + (a1 - a0) * t, [x, y] = P(a), sc = s0 * (1 - t * 0.38);
      [-40, 36].forEach((sd) => { leaves += `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(a + 90 + sd)}) scale(${sc.toFixed(2)})"><path class="tg-leaf" style="--i:${k++}" d="${LEAF}"/></g>`; });
    }
    const [tx, ty] = P(a1);
    leaves += `<g transform="translate(${f1(tx)} ${f1(ty)}) rotate(${f1(a1 + 90)}) scale(${(s0 * .6).toFixed(2)})"><path class="tg-leaf" style="--i:${k++}" d="${LEAF}"/></g>`;
    const [x0, y0] = P(a0);
    const branch = `<path class="tg-stem" pathLength="100" d="M${f1(x0)} ${f1(y0)}A${R} ${R} 0 0 1 ${f1(tx)} ${f1(ty)}"/>${leaves}`;
    const bow = o.bow === false ? '' : `<g class="tg-bow"><path d="M${cx} ${cy + R + 1}c-7-6-15-6-14 0s8 4 14 0zm0 0c7-6 15-6 14 0s-8 4-14 0z"/><path d="M${cx - 2} ${cy + R + 2}l-6 12 4-1 2 4 3-14M${cx + 2} ${cy + R + 2}l6 12-4-1-2 4-3-14"/><circle cx="${cx}" cy="${cy + R + 1}" r="2.4"/></g>`;
    return `<g class="tg-laurel">${branch}<g transform="translate(${2 * cx} 0) scale(-1 1)">${branch}</g>${bow}</g>`;
  };
  const WREATH = (cls, o) => svg(LAUREL(100, 96, 80, o), '0 0 200 200', 'tg-wreath ' + cls);

  // Topi toga (mortarboard) 3/4, kuncir emas tergantung di sisi kanan. .tg-tassel dibalik (scaleX -1) → kuncir pindah ke kiri.
  const CAP = (cls = '') => svg(`
    <ellipse class="tg-cap__glow" cx="100" cy="78" rx="98" ry="64" fill="url(#tg-glow)"/>
    <path d="M50 72V103Q100 128 150 103V72Z" fill="url(#tg-skull)"/>
    <path d="M50 103Q100 128 150 103" fill="none" stroke="url(#tg-gold)" stroke-width="1.3"/>
    <path d="M56 110Q100 129 144 110" fill="none" stroke="url(#tg-gold)" stroke-width=".5" opacity=".55"/>
    <path d="M14 58L100 90L186 58V65L100 97L14 65Z" fill="#081127"/>
    <path d="M14 65L100 97L186 65" fill="none" stroke="url(#tg-gold)" stroke-width=".9" opacity=".75"/>
    <path d="M14 58L100 26L186 58L100 90Z" fill="url(#tg-board)" stroke="url(#tg-gold)" stroke-width="1.4" stroke-linejoin="round"/>
    <path d="M32 58L100 33L168 58L100 83Z" fill="none" stroke="url(#tg-gold)" stroke-width=".5" opacity=".45"/>
    <path d="M38 53L100 30L122 38L60 61Z" fill="#fff" opacity=".07"/>
    <g class="tg-tassel">
      <path d="M100 58Q142 59 183 62" fill="none" stroke="url(#tg-gold)" stroke-width="2.3" stroke-linecap="round"/>
      <g class="tg-tassel__hang">
        <path d="M183 62Q186.5 63 186.5 67V98" fill="none" stroke="url(#tg-gold-v)" stroke-width="2.3" stroke-linecap="round"/>
        <circle cx="186.5" cy="100.5" r="3.8" fill="url(#tg-gold)"/>
        <path d="M183 104h7l3.2 30h-13.4z" fill="url(#tg-gold-v)"/>
        <path d="M181.6 110v23M184.1 108v26M186.5 108v26M188.9 108v26M191.4 110v23" stroke="#76571c" stroke-width=".5" opacity=".7"/>
        <path d="M183.4 105.2h6.2" stroke="#fff3c4" stroke-width="1.1"/>
      </g>
    </g>
    <circle cx="100" cy="58" r="5.2" fill="url(#tg-gold)"/>
    <circle cx="98.4" cy="56.4" r="1.7" fill="#fff6d6" opacity=".85"/>`, '0 0 200 150', 'tg-cap ' + cls);

  // segel prestasi: roset emas bergerigi + pita biru malam
  const ROSETTE = (() => {
    const pts = Array.from({ length: 48 }, (_, i) => { const a = i / 48 * Math.PI * 2, r = i % 2 ? 27 : 31; return `${f1(40 + r * Math.cos(a))} ${f1(36 + r * Math.sin(a))}`; });
    return svg(`
      <path d="M27 52L16 88l10-5 6 9 8-36z" fill="url(#tg-ribbon)" stroke="url(#tg-gold)" stroke-width="1"/>
      <path d="M53 52l11 36-10-5-6 9-8-36z" fill="url(#tg-ribbon)" stroke="url(#tg-gold)" stroke-width="1"/>
      <path d="M${pts.join('L')}Z" fill="url(#tg-gold)"/>
      <circle cx="40" cy="36" r="22" fill="#12224a" stroke="#f3dfa6" stroke-width="1.2"/>
      <circle cx="40" cy="36" r="18.5" fill="none" stroke="url(#tg-gold)" stroke-width=".6" stroke-dasharray="1.4 1.6"/>
      <path d="${STAR}" transform="translate(40 36) scale(1.05)" fill="url(#tg-gold)"/>`, '0 0 80 96', 'tg-seal__art');
  })();
  const SEAL = (info, h) => `<div class="tg-seal" data-reveal>${ROSETTE}<span class="tg-seal__band"><small>Prestasi</small><b>${h.esc(info)}</b></span></div>`;

  // partikel bintang yang berkelip
  const DUST = (n, seed, cls = '') => `<div class="tg-dust ${cls}" aria-hidden="true">${Array.from({ length: n }, (_, i) => {
    const x = (rnd(i, seed) * 100).toFixed(1), y = (rnd(i, seed + 1) * 100).toFixed(1), s = (1.5 + rnd(i, seed + 2) * 4).toFixed(1), d = (rnd(i, seed + 3) * 6).toFixed(2), t = (3 + rnd(i, seed + 4) * 4).toFixed(2);
    return `<i style="left:${x}%;top:${y}%;--s:${s}px;--d:${d}s;--t:${t}s"${i % 4 ? '' : ' class="is-star"'}></i>`;
  }).join('')}</div>`;

  // kilau emas yang berjatuhan (pembukaan)
  const GLITTER = (n) => `<div class="tg-glitter" aria-hidden="true">${Array.from({ length: n }, (_, i) => {
    const x = (rnd(i, 61) * 100).toFixed(1), dx = ((rnd(i, 62) - .5) * 80).toFixed(0), s = (4 + rnd(i, 63) * 7).toFixed(1), d = (rnd(i, 64) * 1.4).toFixed(2), t = (2 + rnd(i, 65) * 1.6).toFixed(2), r = (rnd(i, 66) * 720 - 360).toFixed(0);
    return `<i class="${['', 'is-star', 'is-strip'][i % 3]}" style="left:${x}%;--dx:${dx}px;--s:${s}px;--d:${d}s;--t:${t}s;--r:${r}deg"></i>`;
  }).join('')}</div>`;

  window.UndanganTheme = {
    render(d, h) {
      const c = d.child, g = d.groom, b = d.bride, e0 = d.events[0] || {};
      const name = c.name || c.nick || 'Wisudawan';
      const nick = c.nick || name.split(' ')[0];
      const deg = String(c.degree || '').trim();
      const nameDeg = `${h.esc(name)}${deg ? `<span class="tg-deg">, ${h.esc(deg)}</span>` : ''}`;
      const year = String(c.year || '').trim();
      const dt = h.parseDate(e0.start);
      const fmt = (o, s) => { const x = h.parseDate(s || e0.start); return x ? new Intl.DateTimeFormat('id-ID', o).format(x) : ''; };
      const dotDate = dt ? `${pad(dt.getDate())} · ${pad(dt.getMonth() + 1)} · ${dt.getFullYear()}` : '';
      const t = (s) => h.time(s).replace(':', '.');
      const title = (e) => (!e.title || e.title === 'Akad Nikah' ? 'Syukuran Wisuda' : e.title === 'Resepsi' ? 'Ramah Tamah' : e.title);
      const ini = (nick.trim()[0] || '?').toUpperCase();
      const parents = [g.name ? `Bapak ${h.esc(g.name)}` : '', b.name ? `Ibu ${h.esc(b.name)}` : ''].filter(Boolean);
      const heroPhoto = d.noPhoto ? '' : d.cover || c.photo;
      const gradPhoto = d.noPhoto ? '' : c.photo || d.cover;
      const prog = [c.major, c.school].filter(Boolean).map(h.esc);
      const head = (kicker, text) => `<header class="tg-head" data-reveal><small>${kicker}</small><h2>${text}</h2>${DIV}</header>`;
      const crest = (cls = '') => `<div class="tg-crest ${cls}" role="img" aria-label="${h.esc(name)}">${WREATH('tg-crest__wreath')}<div class="tg-crest__disc">${CAP('tg-crest__cap')}<b>${h.esc(ini)}</b></div></div>`;

      const event = (e, i) => {
        const ed = h.parseDate(e.start);
        const ev = { ...e, title: title(e) };
        return `
        <article class="tg-event" data-reveal>
          ${corners}
          <span class="tg-event__no" aria-hidden="true"><b>${i ? 'II' : 'I'}</b></span>
          <h3>${h.esc(ev.title)}</h3>
          <div class="tg-event__date">
            <span>${h.esc(fmt({ weekday: 'long' }, e.start))}</span>
            <b>${ed ? pad(ed.getDate()) : ''}</b>
            <span>${h.esc(fmt({ month: 'long', year: 'numeric' }, e.start))}</span>
          </div>
          <p class="tg-event__time">${I.clock}<span>Pukul ${h.esc(t(e.start))}${e.end ? ' – ' + h.esc(t(e.end)) : ' – selesai'} ${h.esc(e.tz || 'WIB')}</span></p>
          <p class="tg-event__place"><b>${h.esc(e.place)}</b>${e.address ? `<span>${h.esc(e.address)}</span>` : ''}</p>
          <div class="tg-event__btns">
            ${e.maps ? `<a class="tg-btn tg-btn--line" href="${h.esc(h.mapsUrl(e))}" target="_blank" rel="noopener">${I.pin}<span>Lihat Lokasi</span></a>` : ''}
            <a class="tg-btn tg-btn--line" href="${h.esc(h.calendarUrl(ev, d))}" target="_blank" rel="noopener">${I.cal}<span>Simpan Tanggal</span></a>
          </div>
        </article>`;
      };
      const mini = svg(LAUREL(50, 47, 37, { n: 6, s: .62, bow: false }), '0 0 100 100', 'tg-cd__wreath');
      const cell = (k, label) => `<div class="tg-cd">${mini}<span data-cd="${k}">00</span><small>${label}</small></div>`;

      return `
${DEFS}

<!-- Sampul: topi toga dengan kuncir emas -->
<section class="tg-cover" id="cover" data-shot="cover">
  <div class="tg-cover__bg" aria-hidden="true"></div>
  ${DUST(34, 3, 'tg-dust--cover')}
  <div class="tg-frame" aria-hidden="true">${corners}</div>
  <div class="tg-cover__in">
    <div class="tg-cover__top">
      <small class="tg-cover__kicker">Undangan Syukuran Wisuda</small>
      <span class="tg-cover__sub">${year ? `Wisuda ${h.esc(year)}` : 'Selamat &amp; Sukses'}</span>
    </div>
    <div class="tg-cover__stage">${CAP('tg-cap--cover')}</div>
    <h1 class="tg-cover__name">${nameDeg}</h1>
    ${prog.length ? `<p class="tg-cover__prog">${prog.join('<i aria-hidden="true">·</i>')}</p>` : ''}
    ${dt ? `<p class="tg-cover__date"><span>${h.esc(fmt({ weekday: 'long' }))}</span><b>${h.esc(fmt({ day: 'numeric', month: 'long', year: 'numeric' }))}</b></p>` : ''}
    <div class="tg-cover__to">
      <small>Kepada Yth. Bapak/Ibu/Saudara/i</small>
      <b class="${(h.guest || '').length > 24 ? 'is-long' : ''}">${h.esc(h.guest || 'Tamu Undangan')}</b>
    </div>
    <button type="button" class="tg-btn tg-btn--gold tg-cover__btn" data-open>${I.cap}<span>Buka Undangan</span></button>
  </div>
  <div class="tg-open" aria-hidden="true">
    <div class="tg-open__cap"></div>
    <div class="tg-open__wreath">${WREATH('tg-open__laurel')}
      <div class="tg-open__txt"><small>Selamat Wisuda</small><b>${h.esc(nick)}</b>${deg || year ? `<span>${h.esc(deg || year)}</span>` : ''}</div>
    </div>
  </div>
  ${GLITTER(46)}
  <div class="tg-cover__flash" aria-hidden="true"></div>
</section>

<main id="main">
  <!-- Pembuka -->
  <section class="tg-sec tg-navy tg-hero" data-shot="hero">
    ${DUST(18, 11)}
    <small class="tg-kicker" data-reveal>Syukuran Wisuda</small>
    ${heroPhoto ? `<div class="tg-arch" data-reveal><div class="tg-arch__photo">${h.img(heroPhoto, 'Foto ' + name)}</div>${CAP('tg-arch__cap')}</div>` : `<div data-reveal>${crest('tg-crest--hero')}</div>`}
    <p class="tg-hero__hi" data-reveal>Selamat &amp; Sukses</p>
    <h1 class="tg-hero__name" data-reveal>${nameDeg}</h1>
    ${prog.length ? `<p class="tg-hero__prog" data-reveal>${prog.join('<br>')}</p>` : ''}
    ${dotDate ? `<p class="tg-hero__date" data-reveal>${h.esc(dotDate)}</p>` : ''}
  </section>

  <!-- Wisudawan -->
  <section class="tg-sec tg-ivory tg-grad-sec" data-shot="couple">
    ${head('Sang Wisudawan', 'Dengan Penuh <em>Syukur</em>')}
    <p class="tg-lead" data-reveal>Dengan penuh rasa syukur, kami mengundang Bapak/Ibu/Saudara/i untuk hadir dalam syukuran wisuda${parents.length ? ' buah hati kami' : ''}:</p>
    <article class="tg-grad" data-reveal>
      ${corners}
      <div class="tg-grad__frame">${gradPhoto ? h.img(gradPhoto, 'Foto ' + name) : `<div class="tg-grad__ini" role="img" aria-label="${h.esc(name)}">${CAP('tg-grad__cap')}<span>${h.esc(ini)}</span></div>`}</div>
      <h3 class="tg-grad__name">${nameDeg}</h3>
      ${c.major ? `<p class="tg-grad__major">${h.esc(c.major)}</p>` : ''}
      ${c.school ? `<p class="tg-grad__school">${h.esc(c.school)}</p>` : ''}
      ${year ? `<p class="tg-grad__year"><i aria-hidden="true"></i><span>Wisuda ${h.esc(year)}</span><i aria-hidden="true"></i></p>` : ''}
      ${parents.length ? `<div class="tg-grad__parents"><small>Buah hati dari</small><p>${parents.join(' <i>&amp;</i> ')}</p></div>` : ''}
    </article>
    ${c.info ? SEAL(c.info, h) : ''}
  </section>

  ${c.meaning ? `
  <!-- Pesan wisudawan -->
  <section class="tg-sec tg-navy tg-msg">
    ${DUST(14, 17)}
    ${head('Pesan Wisudawan', 'Terima Kasih &amp; <em>Harapan</em>')}
    <figure class="tg-msg__fig" data-reveal>
      ${CAP('tg-msg__cap is-turned')}
      <blockquote>${h.esc(c.meaning)}</blockquote>
      <figcaption>— ${h.esc(nick)}</figcaption>
    </figure>
  </section>` : ''}

  ${d.quote ? `
  <!-- Kutipan (hanya bila diisi) -->
  <section class="tg-sec tg-champ tg-quote">
    ${WREATH('tg-quote__wreath', { n: 7 })}
    <figure data-reveal>
      <blockquote>${h.esc(d.quote)}</blockquote>
      ${d.quoteSource ? `<figcaption>${h.esc(d.quoteSource)}</figcaption>` : ''}
    </figure>
  </section>` : ''}

  ${d.couplephoto && !d.noPhoto && d.couplephoto !== heroPhoto && d.couplephoto !== gradPhoto ? `
  <!-- Foto keluarga (opsional) -->
  <section class="tg-sec tg-ivory tg-family">
    ${head('Bersama Keluarga', 'Keluarga <em>Tercinta</em>')}
    <div class="tg-family__photo" data-reveal>${h.img(d.couplephoto, 'Foto keluarga')}</div>
    ${parents.length ? `<p class="tg-family__names" data-reveal>${parents.join(' <i>&amp;</i> ')}</p>` : ''}
  </section>` : ''}

  ${dt ? `
  <!-- Hitung mundur -->
  <section class="tg-sec tg-navy tg-count-sec" data-shot="countdown">
    ${DUST(20, 31)}
    ${head('Menuju Hari Bahagia', 'Menghitung <em>Hari</em>')}
    <div class="tg-bigdate" data-reveal>
      <span>${h.esc(fmt({ weekday: 'long' }))}</span>
      <b>${pad(dt.getDate())}</b>
      <span>${h.esc(fmt({ month: 'long', year: 'numeric' }))}</span>
    </div>
    <div class="tg-count" data-countdown="${h.esc(e0.start)}" data-reveal>${cell('d', 'Hari')}${cell('h', 'Jam')}${cell('m', 'Menit')}${cell('s', 'Detik')}</div>
    <p class="tg-note" data-reveal>Terima kasih atas doa &amp; dukungannya. Semoga ilmu yang diraih ${h.esc(nick)} membawa manfaat dan keberkahan.</p>
    <a class="tg-btn tg-btn--gold" href="${h.esc(h.calendarUrl({ ...e0, title: title(e0) }, d))}" target="_blank" rel="noopener" data-reveal>${I.cal}<span>Simpan ke Kalender</span></a>
  </section>` : ''}

  ${d.events.length ? `
  <!-- Acara -->
  <section class="tg-sec tg-ivory" data-shot="events">
    ${head('Waktu &amp; Tempat', 'Rangkaian <em>Acara</em>')}
    <div class="tg-events">${d.events.map(event).join('')}</div>
  </section>` : ''}

  ${d.dishes.length ? `
  <!-- Jamuan -->
  <section class="tg-sec tg-champ">
    ${head('Jamuan', 'Hidangan <em>Syukuran</em>')}
    <article class="tg-dishes" data-reveal>
      ${corners}
      <ul>${d.dishes.map((x) => `<li>${I.star}<span>${h.esc(x)}</span></li>`).join('')}</ul>
    </article>
  </section>` : ''}

  ${d.story.length ? `
  <!-- Perjalanan studi -->
  <section class="tg-sec tg-navy" data-shot="story">
    ${DUST(14, 41)}
    ${head('Jejak Langkah', 'Perjalanan <em>Studi</em>')}
    <ol class="tg-story">${d.story.map((s) => `
      <li data-reveal><i aria-hidden="true"></i><div><small>${h.esc(s.date)}</small><h3>${h.esc(s.title)}</h3>${s.text ? `<p>${h.esc(s.text)}</p>` : ''}</div></li>`).join('')}
    </ol>
  </section>` : ''}

  ${d.gallery.length && !d.noPhoto ? `
  <!-- Galeri -->
  <section class="tg-sec tg-ivory" data-shot="gallery">
    ${head('Momen Berharga', 'Galeri <em>Foto</em>')}
    <div class="tg-gallery">${d.gallery.map((u, i) => `
      <button type="button" class="tg-shot" data-reveal data-zoom="${h.esc(u)}" aria-label="Perbesar foto ${i + 1}">${h.img(u, 'Foto ' + (i + 1))}</button>`).join('')}
    </div>
  </section>` : ''}

  <!-- RSVP -->
  <section class="tg-sec tg-champ" data-shot="rsvp">
    ${head('Buku Tamu', 'Konfirmasi <em>Kehadiran</em>')}
    <form class="tg-form" data-rsvp data-reveal>
      ${corners}
      <label>Nama<input name="nama" maxlength="60" required autocomplete="name" placeholder="Nama Anda"></label>
      <fieldset class="tg-choice"><legend>Kehadiran</legend>
        <label><input type="radio" name="hadir" value="Hadir" checked><span>Hadir</span></label>
        <label><input type="radio" name="hadir" value="Tidak Hadir"><span>Tidak Hadir</span></label>
        <label><input type="radio" name="hadir" value="Masih Ragu"><span>Ragu</span></label>
      </fieldset>
      <label>Jumlah Tamu<select name="jumlah"><option>1</option><option>2</option><option>3</option><option>4</option><option>5</option></select></label>
      <label>Ucapan &amp; Doa<textarea name="ucapan" rows="3" maxlength="500" placeholder="Tuliskan ucapan selamat untuk ${h.esc(nick)}"></textarea></label>
      <button type="submit" class="tg-btn tg-btn--navy">${I.send}<span>Kirim Konfirmasi</span></button>
      <p class="tg-form__done" data-rsvp-done hidden>Terima kasih, konfirmasi Anda telah kami terima.</p>
    </form>
  </section>

  ${d.gifts.length || d.giftAddress ? `
  <!-- Kado wisuda -->
  <section class="tg-sec tg-ivory" data-shot="gift">
    ${head('Tanda Kasih', 'Kado <em>Wisuda</em>')}
    <p class="tg-lead" data-reveal>Doa dan kehadiran Anda adalah kado terindah bagi ${h.esc(nick)}. Bila berkenan memberikan tanda kasih, dapat melalui:</p>
    <div class="tg-gifts">
      ${d.gifts.map((x) => `
      <article class="tg-card" data-reveal>
        <header><small>${h.esc(x.bank)}</small>${CAP('tg-card__cap')}</header>
        <b>${h.esc(x.number)}</b>
        <footer><span>${x.name ? 'a.n. ' + h.esc(x.name) : ''}</span><button type="button" class="tg-copy" data-copy="${h.esc(x.number)}" data-copied="Tersalin">Salin</button></footer>
      </article>`).join('')}
      ${d.giftAddress ? `
      <article class="tg-addr" data-reveal>
        <i aria-hidden="true">${I.gift}</i>
        <div><small>Kirim Kado</small><p>${h.esc(d.giftAddress)}</p></div>
        <button type="button" class="tg-copy tg-copy--line" data-copy="${h.esc(d.giftAddress)}" data-copied="Tersalin">Salin</button>
      </article>` : ''}
    </div>
  </section>` : ''}

  <!-- Ucapan -->
  <section class="tg-sec tg-navy" data-shot="wishes">
    ${DUST(12, 51)}
    ${head('Untaian Selamat', 'Ucapan &amp; <em>Doa</em>')}
    <div class="tg-wishes" data-wishes data-reveal></div>
  </section>

  <!-- Penutup -->
  <footer class="tg-sec tg-champ tg-end">
    <div class="tg-end__art" data-reveal>${WREATH('tg-end__wreath', { n: 8 })}${CAP('tg-end__cap is-turned')}</div>
    <h2 class="tg-end__title" data-reveal>Terima <em>Kasih</em></h2>
    <p class="tg-end__sub" data-reveal>atas doa &amp; dukungannya</p>
    ${DIV}
    <p class="tg-closing" data-reveal>Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir dan memberikan doa dalam syukuran wisuda ini.</p>
    <small class="tg-kicker">Kami yang berbahagia</small>
    ${parents.length ? `<p class="tg-end__host">${parents.join(' <i>&amp;</i> ')}</p><p class="tg-end__with">beserta ${nameDeg}</p>` : `<p class="tg-end__host">${nameDeg}</p>`}
    ${d.photoCredit ? `<small class="tg-fine">Foto: ${h.esc(d.photoCredit)}</small>` : ''}
    ${h.brand ? `<small class="tg-fine">Undangan digital oleh ${h.esc(h.brand)}</small>` : ''}
  </footer>
</main>

<div class="tg-lightbox" hidden><button type="button" class="tg-lightbox__close" aria-label="Tutup">×</button><img alt=""></div>
<button type="button" class="tg-music" data-music aria-label="Putar/hentikan musik">${I.note}</button>`;
    },

    renderWish(w, h) {
      const k = String(w.kehadiran || '').toLowerCase();
      const cls = k.startsWith('hadir') ? 'is-yes' : k.startsWith('tidak') ? 'is-no' : 'is-maybe';
      const a = (String(w.nama || '?').trim()[0] || '?').toUpperCase();
      return `<article class="tg-wish"><i aria-hidden="true">${h.esc(a)}</i><div><header><b>${h.esc(w.nama)}</b>${w.kehadiran ? `<span class="${cls}">${h.esc(w.kehadiran)}</span>` : ''}</header><p>${h.esc(w.ucapan)}</p></div></article>`;
    },

    mount(root) {
      const lb = root.querySelector('.tg-lightbox'), img = lb.querySelector('img');
      const close = () => { lb.hidden = true; img.src = ''; };
      root.querySelectorAll('[data-zoom]').forEach((b) => b.addEventListener('click', () => { if (!b.dataset.zoom) return; img.src = b.dataset.zoom; lb.hidden = false; }));
      lb.addEventListener('click', close);
      document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
    },

    onOpen(root) {
      // isi sampul memudar & topi ke tengah → kuncir emas pindah kanan → kiri → laurel tumbuh melingkari nama
      // + kilau emas berjatuhan → cahaya emas → undangan
      const cover = root.querySelector('#cover');
      const slide = () => document.body.classList.contains('u-slide');
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) { if (!slide()) cover.classList.add('is-gone'); return Promise.resolve(); }
      const stage = cover.querySelector('.tg-cover__stage');
      const spot = cover.querySelector('.tg-open__cap');
      spot.style.height = stage.offsetHeight + 'px';
      const r = stage.getBoundingClientRect(), s = spot.getBoundingClientRect();
      stage.style.setProperty('--dy', (s.top + s.height / 2 - (r.top + r.height / 2)).toFixed(0) + 'px');
      cover.classList.add('is-opening');
      return new Promise((ok) => {
        setTimeout(() => cover.classList.add('is-turn'), 800);
        setTimeout(() => cover.classList.add('is-laurel'), 1900);
        setTimeout(() => cover.classList.add('is-flash'), 3700);
        setTimeout(() => { if (!slide()) cover.classList.add('is-gone'); ok(); }, 4250);
      });
    },
  };
})();
