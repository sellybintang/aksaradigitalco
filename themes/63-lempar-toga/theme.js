/* Tema 63 — Lempar Toga (Wisuda / Syukuran Kelulusan)
 * Pesta kelulusan yang ceria & kekinian (cocok untuk wisuda kampus maupun kelulusan SMA): langit biru kobalt penuh
 * topi toga yang beterbangan, konfeti, bintang kilau, bingkai polaroid berselotip, stiker "Akhirnya Lulus!" &
 * "Class of 2027", serta panah coretan tangan. Semua ilustrasi digambar orisinal sebagai SVG/CSS di file ini
 * (tanpa logo / lambang kampus mana pun).
 * Sampul: topi toga melayang & berputar pelan, polaroid (foto atau ilustrasi monogram + toga) jatuh miring, stiker
 * "Akhirnya Lulus!" menempel, panah coretan menunjuk kartu tamu.
 * "Buka Undangan": isi sampul mengecil, puluhan topi toga dilempar dari bawah layar sambil berputar & terbang ke atas,
 * konfeti meledak dari tengah, lalu stiker raksasa "Akhirnya Lulus!" muncul memantul sebelum undangan terbuka.
 *
 * Netral untuk semua agama: tanpa bismillah / ayat. Bagian kutipan hanya tampil bila kolom `kutipan` diisi.
 *
 * Kolom Sheets (tab Wisuda):
 *   anak_nama (tanpa gelar) · anak_panggilan · anak_gelar (mis. "S.Kom.", boleh kosong untuk lulusan sekolah)
 *   anak_jurusan · anak_kampus · anak_angkatan (tahun lulus) · anak_keterangan (prestasi, opsional)
 *   anak_arti (pesan terima kasih / harapan, opsional) · anak_foto · foto_sampul (opsional → ilustrasi)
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
    cap: svg('<path d="M12 4L2 9l10 5 10-5z"/><path d="M6 11v5c3.5 2.5 8.5 2.5 12 0v-5M21 9v6"/>'),
    book: svg('<path d="M4 5.5C7 4 10 4.5 12 6c2-1.5 5-2 8-.5V19c-3-1.5-6-1-8 .5-2-1.5-5-2-8-.5z"/><path d="M12 6v13.5"/>'),
    school: svg('<path d="M3 10l9-5 9 5-9 5z"/><path d="M6 12v6h12v-6M12 15v3"/>'),
    trophy: svg('<path d="M8 4h8v5a4 4 0 0 1-8 0z"/><path d="M8 6H5a3 3 0 0 0 3 4M16 6h3a3 3 0 0 1-3 4M12 13v4M8.5 20h7M10 17h4"/>'),
    star: svg('<path d="M12 2.8l2.8 5.8 6.3.9-4.6 4.4 1.1 6.3L12 17.2l-5.6 3 1.1-6.3-4.6-4.4 6.3-.9z"/>'),
    note: svg('<path fill="currentColor" stroke="none" d="M12 3v10.55A4 4 0 1 0 14 17V7h4V3z"/>'),
  };
  const C = { blue: '#2547e6', blueD: '#1631b0', ink: '#141c48', yel: '#ffd23f', yelD: '#f0b400', coral: '#ff6b57', coralD: '#e04a37', mint: '#35d0a0', sky: '#e8eeff', white: '#ffffff' };
  const K = C.ink;
  const PAL = [C.yel, C.coral, '#fff', C.mint, '#8fb0ff'];
  const rnd = (i, k) => { const x = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453; return x - Math.floor(x); };
  const f1 = (n) => Number(n).toFixed(1);

  // Topi toga (mortarboard) 3/4 tampak depan, kotak 0 0 120 96. board = warna papan, tas = warna kuncir
  const CAP = (board = K, tas = C.yel, cls = 'lt-capsvg') => `<svg class="${cls}" viewBox="0 0 120 96" aria-hidden="true">
    <path d="M27 42v22c0 6 15 12 33 12s33-6 33-12V42" fill="${board}" stroke="${K}" stroke-width="3.2" stroke-linejoin="round"/>
    <path d="M27 52c10 7 56 7 66 0" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".18"/>
    <path d="M4 33L60 56 116 33 116 38 60 61 4 38z" fill="${board}" stroke="${K}" stroke-width="3.2" stroke-linejoin="round"/>
    <path d="M60 9L116 33 60 56 4 33z" fill="${board}" stroke="${K}" stroke-width="3.2" stroke-linejoin="round"/>
    <path d="M60 15L102 33" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".28"/>
    <path d="M60 33C76 36 92 38 99 41V66" fill="none" stroke="${tas}" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M60 33C76 36 92 38 99 41V66" fill="none" stroke="${K}" stroke-width="1" stroke-linecap="round" opacity=".35"/>
    <path d="M94 64h10l2 17c-3 2-11 2-14 0z" fill="${tas}" stroke="${K}" stroke-width="2.6" stroke-linejoin="round"/>
    <path d="M97 69v11M101 69v11" stroke="${K}" stroke-width="1.4" opacity=".45"/>
    <rect x="94" y="62" width="10" height="5" rx="2" fill="${tas}" stroke="${K}" stroke-width="2.4"/>
    <ellipse cx="60" cy="33" rx="5.5" ry="3.4" fill="${tas}" stroke="${K}" stroke-width="2.4"/>
  </svg>`;
  const CAPS = [[K, C.yel], [C.blueD, C.yel], [C.coral, '#fff'], [K, C.coral], ['#fff', C.blue], [C.yel, C.coralD]];
  const TOSSCAPS = [[K, C.yel], [C.yel, C.coralD], ['#fff', C.blue], [C.coral, '#fff'], ['#fff', C.coral], [C.yel, K], [K, C.coral]];

  // bintang kilau 4 sudut
  const SPARK = (fill = '#fff') => `<svg class="lt-spark" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 0C13 8 16 11 24 12 16 13 13 16 12 24 11 16 8 13 0 12 8 11 11 8 12 0z" fill="${fill}"/></svg>`;

  // stiker bergerigi "Akhirnya Lulus!" (bentuk ledakan 18 sudut)
  const burstPath = (() => {
    const n = 18, pts = [];
    for (let i = 0; i < n * 2; i++) { const a = (i / (n * 2)) * Math.PI * 2 - Math.PI / 2, r = i % 2 ? 41 : 49; pts.push(`${f1(50 + r * Math.cos(a))} ${f1(50 + r * Math.sin(a))}`); }
    return 'M' + pts.join('L') + 'Z';
  })();
  const BURST = (cls = '', top = 'Akhirnya', big = 'Lulus!') => `<div class="lt-burst ${cls}" role="img" aria-label="${top} ${big}">
      <svg viewBox="0 0 100 100" aria-hidden="true"><path d="${burstPath}" fill="${K}" transform="translate(2.5 3.5)"/><path d="${burstPath}" fill="${C.coral}" stroke="#fff" stroke-width="2.6" stroke-linejoin="round"/><path d="${burstPath}" fill="none" stroke="${K}" stroke-width="1.6" stroke-linejoin="round" transform="translate(50 50) scale(.86) translate(-50 -50)" opacity=".25"/></svg>
      <span><small>${top}</small><b>${big}</b></span>
    </div>`;

  // panah coretan tangan
  const ARROW = (cls = '', col = C.yel) => `<svg class="lt-arrow ${cls}" viewBox="0 0 80 70" aria-hidden="true"><path class="lt-arrow__l" d="M8 8c22-6 46 2 50 20 3 14-6 24-10 30" fill="none" stroke="${col}" stroke-width="4" stroke-linecap="round"/><path class="lt-arrow__h" d="M36 50l12 10 8-14" fill="none" stroke="${col}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

  // konfeti statis (posisi acak tetap): persegi panjang, bulatan & ulir
  const CONFETTI = (n, seed, cls = 'lt-confetti') => `<div class="${cls}" aria-hidden="true">${Array.from({ length: n }, (_, i) => {
    const k = i + seed, t = rnd(k, 1), col = PAL[Math.floor(rnd(k, 2) * PAL.length)];
    const shape = t < .45 ? 'r' : t < .78 ? 'c' : 's';
    return `<i class="lt-cf lt-cf--${shape}" style="left:${f1(rnd(k, 3) * 100)}%;top:${f1(rnd(k, 4) * 100)}%;--c:${col};--r:${Math.round(rnd(k, 5) * 360)}deg;--d:${f1(rnd(k, 6) * -6)}s"></i>`;
  }).join('')}</div>`;

  // topi toga yang melayang di langit sampul (posisi tetap, bergoyang pelan)
  const SKYCAPS = (list) => list.map(([x, y, w, r, k], i) => `<span class="lt-sky-cap" style="left:${x}%;top:${y}%;width:${w}%;--r:${r}deg;--d:${f1(i * -0.9)}s">${CAP(CAPS[k][0], CAPS[k][1])}</span>`).join('');

  // ilustrasi isi polaroid bila tidak ada foto: sinar matahari, toga terlempar & monogram inisial
  const PH_ART = (ini, id) => `<svg class="lt-pol__art" viewBox="0 0 200 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <defs><radialGradient id="${id}-g" cx="50%" cy="58%" r="70%"><stop offset="0" stop-color="#4f6dff"/><stop offset="1" stop-color="${C.blueD}"/></radialGradient></defs>
    <rect width="200" height="200" fill="url(#${id}-g)"/>
    <g fill="#fff" opacity=".09">${Array.from({ length: 12 }, (_, i) => { const a = (i / 12) * Math.PI * 2, b = a + .17; return `<path d="M100 120L${f1(100 + 220 * Math.cos(a))} ${f1(120 + 220 * Math.sin(a))}L${f1(100 + 220 * Math.cos(b))} ${f1(120 + 220 * Math.sin(b))}z"/>`; }).join('')}</g>
    <circle cx="100" cy="124" r="52" fill="${C.yel}" stroke="${K}" stroke-width="3.5"/>
    <circle cx="100" cy="124" r="43" fill="none" stroke="${K}" stroke-width="2" stroke-dasharray="3 5" opacity=".5"/>
    <text x="100" y="${ini.length > 1 ? 141 : 145}" text-anchor="middle" font-family="'Outfit', sans-serif" font-weight="900" font-size="${ini.length > 1 ? 46 : 58}" fill="${K}" letter-spacing="-1">${ini}</text>
    <g transform="translate(56 30) rotate(-14 44 36) scale(.74)">${CAP(K, C.coral, '').replace(/^<svg[^>]*>|<\/svg>\s*$/g, '')}</g>
    <g transform="translate(18 60) rotate(18) scale(.32)">${CAP(C.coral, '#fff', '').replace(/^<svg[^>]*>|<\/svg>\s*$/g, '')}</g>
    <g transform="translate(150 54) rotate(-24) scale(.3)">${CAP('#fff', C.blue, '').replace(/^<svg[^>]*>|<\/svg>\s*$/g, '')}</g>
    ${Array.from({ length: 16 }, (_, i) => `<rect x="${f1(rnd(i, 9) * 196)}" y="${f1(rnd(i, 8) * 196)}" width="7" height="3.5" rx="1" fill="${PAL[i % PAL.length]}" transform="rotate(${Math.round(rnd(i, 7) * 180)} ${f1(rnd(i, 9) * 196 + 3)} ${f1(rnd(i, 8) * 196 + 2)})"/>`).join('')}
    <path d="M168 150c4 0 6-2 6-6 0 4 2 6 6 6-4 0-6 2-6 6 0-4-2-6-6-6zM22 166c3 0 5-2 5-5 0 3 2 5 5 5-3 0-5 2-5 5 0-3-2-5-5-5z" fill="#fff"/>
  </svg>`;

  // bingkai polaroid berselotip
  const POLAROID = (photo, alt, ini, caption, cls, id, h) => `<figure class="lt-pol ${cls}">
      <i class="lt-tape lt-tape--l" aria-hidden="true"></i><i class="lt-tape lt-tape--r" aria-hidden="true"></i>
      <div class="lt-pol__pic">${photo ? h.img(photo, alt) : PH_ART(h.esc(ini), id)}</div>
      ${caption ? `<figcaption>${caption}</figcaption>` : ''}
    </figure>`;

  // lapisan animasi buka undangan: topi toga dilempar + ledakan konfeti + stiker
  const TOSS = () => {
    const caps = Array.from({ length: 18 }, (_, i) => {
      const x = 4 + ((i * 37) % 92) + rnd(i, 11) * 4, k = i % TOSSCAPS.length;
      const dx = Math.round((rnd(i, 12) - .5) * 140), r = Math.round((rnd(i, 13) > .5 ? 1 : -1) * (360 + rnd(i, 14) * 540));
      const w = Math.round(16 + rnd(i, 15) * 14), del = f1(.05 + (i % 6) * .12 + rnd(i, 16) * .18);
      return `<span class="lt-fly" style="left:${f1(x)}%;width:${w}%;--dx:${dx}px;--r:${r}deg;--del:${del}s;--h:${Math.round(135 + rnd(i, 17) * 30)}vh">${CAP(TOSSCAPS[k][0], TOSSCAPS[k][1])}</span>`;
    }).join('');
    const bits = Array.from({ length: 46 }, (_, i) => {
      const a = (i / 46) * Math.PI * 2 + rnd(i, 21) * .3, dist = 90 + rnd(i, 22) * 170;
      const shape = i % 3 === 0 ? 'c' : 'r';
      return `<i class="lt-bit lt-cf lt-cf--${shape}" style="--c:${PAL[i % PAL.length]};--tx:${Math.round(Math.cos(a) * dist)}px;--ty:${Math.round(Math.sin(a) * dist)}px;--r:${Math.round(rnd(i, 23) * 720)}deg;--del:${f1(1.15 + rnd(i, 24) * .2)}s"></i>`;
    }).join('');
    return `<div class="lt-toss" aria-hidden="true">${caps}<div class="lt-boom">${bits}<span class="lt-boom__ring"></span></div>${BURST('lt-burst--pop')}</div>`;
  };

  window.UndanganTheme = {
    render(d, h) {
      const c = d.child, g = d.groom, b = d.bride, e0 = d.events[0] || {};
      const nick = c.nick || (c.name || '').split(' ')[0] || 'Wisudawan';
      const degree = String(c.degree || '').trim();
      const fullName = (c.name || nick) + (degree ? ', ' + degree : '');
      const year = String(c.year || h.year(e0.start) || '').trim();
      const ini = h.initials(...String(c.name || nick).split(/\s+/).filter(Boolean).slice(0, 2));
      const title = (e) => (!e.title || e.title === 'Akad Nikah' ? 'Syukuran Wisuda' : e.title === 'Resepsi' ? 'Ramah Tamah' : e.title);
      const t = (s) => h.time(s).replace(':', '.');
      const dt0 = h.parseDate(e0.start);
      const parents = [g.name ? `Bapak ${h.esc(g.name)}` : '', b.name ? `Ibu ${h.esc(b.name)}` : ''].filter(Boolean);
      const head = (shot, tag, text, cls = '') => `<header class="lt-head ${cls}"><span class="lt-tag"${shot ? ` data-shot="${shot}"` : ''}>${tag}</span><h2>${text}</h2></header>`;
      const coverPhoto = d.noPhoto ? '' : d.cover || c.photo;
      const mainPhoto = d.noPhoto ? '' : c.photo || d.cover;
      const classOf = year ? `Class of ${h.esc(year)}` : 'Lulus!';

      const event = (e, i) => {
        const dt = h.parseDate(e.start);
        const full = h.date(e.start);
        const month = full.replace(/^\S+,?\s*\d+\s*/, '');
        return `
        <article class="lt-event lt-card ${i % 2 ? 'lt-event--alt' : ''}" data-reveal>
          <span class="lt-event__no" aria-hidden="true">${i + 1}</span>
          <div class="lt-event__date"><small>${h.esc(full.split(',')[0])}</small><b>${dt ? dt.getDate() : ''}</b><span>${h.esc(month)}</span></div>
          <h3 class="lt-event__title">${h.esc(title(e))}</h3>
          <p class="lt-event__time">${I.clock}<span>Pukul ${h.esc(t(e.start))}${e.end ? '–' + h.esc(t(e.end)) : ' – selesai'} ${h.esc(e.tz || 'WIB')}</span></p>
          ${e.place || e.address ? `<div class="lt-event__place">${I.pin}<div>${e.place ? `<b>${h.esc(e.place)}</b>` : ''}${e.address ? `<span>${h.esc(e.address)}</span>` : ''}</div></div>` : ''}
          <div class="lt-event__btns">
            ${e.maps ? `<a class="lt-btn lt-btn--sm" href="${h.esc(h.mapsUrl(e))}" target="_blank" rel="noopener">${I.pin}<span>Lihat Lokasi</span></a>` : ''}
            <a class="lt-btn lt-btn--sm lt-btn--white" href="${h.esc(h.calendarUrl({ ...e, title: title(e) }, d))}" target="_blank" rel="noopener">${I.cal}<span>Simpan Tanggal</span></a>
          </div>
        </article>`;
      };

      const cell = (k, label) => `<div class="lt-cd__cell"><span data-cd="${k}">00</span><small>${label}</small></div>`;
      const gift = (label, main, sub, copy) => `
        <article class="lt-gift lt-card" data-reveal>
          <div><small>${label}</small>${main}${sub ? `<span>${sub}</span>` : ''}</div>
          <button type="button" class="lt-btn lt-btn--copy" data-copy="${h.esc(copy)}" data-copied="Tersalin!">Salin</button>
        </article>`;

      return `
<!-- Sampul: langit penuh topi toga, polaroid berselotip & stiker "Akhirnya Lulus!" -->
<section class="lt-cover" id="cover" data-shot="cover">
  <div class="lt-c-bg" aria-hidden="true">
    ${CONFETTI(34, 3)}
    ${SKYCAPS([[-4, 5, 22, -18, 0], [74, 3, 24, 16, 2], [80, 34, 17, -10, 4], [-3, 42, 15, 22, 5], [12, 76, 16, -24, 1], [78, 72, 19, 12, 3]])}
    <span class="lt-c-spark" style="left:22%;top:16%">${SPARK(C.yel)}</span><span class="lt-c-spark" style="left:70%;top:24%;--d:-1.2s">${SPARK('#fff')}</span><span class="lt-c-spark" style="left:12%;top:62%;--d:-.6s">${SPARK('#fff')}</span><span class="lt-c-spark" style="left:88%;top:58%;--d:-1.8s">${SPARK(C.yel)}</span>
  </div>
  <div class="lt-c-top">
    <span class="lt-chip">${I.cap}<span>Syukuran Wisuda</span></span>
  </div>
  <div class="lt-c-pol">
    ${POLAROID(coverPhoto, 'Foto ' + nick, ini, `#${h.esc(nick.replace(/\s+/g, ''))}Lulus`, 'lt-pol--cover', 'ltc', h)}
    ${BURST('lt-burst--cover')}
    <span class="lt-sticker lt-sticker--class" aria-hidden="true">${classOf}</span>
  </div>
  <div class="lt-c-name">
    <p class="lt-c-kicker">Yeay, akhirnya</p>
    <h1>${h.esc(nick)}</h1>
    <p class="lt-c-full">${h.esc(fullName)}</p>
  </div>
  <div class="lt-c-guestrow">
    ${ARROW('lt-arrow--cover')}
    <div class="lt-guest">
      <small>Kepada Yth.</small><b>${h.esc(h.guest || 'Bapak/Ibu/Saudara/i')}</b>
    </div>
  </div>
  ${dt0 ? `<p class="lt-c-date">${I.cal}<span>${h.esc(h.date(e0.start))}</span></p>` : ''}
  <div class="lt-c-actions">
    <button type="button" class="lt-btn lt-btn--big" data-open>${I.cap}<span>Buka Undangan</span></button>
  </div>
  ${TOSS()}
</section>

<main id="main">
  <!-- 1. Sapaan + Wisudawan -->
  <section class="lt-sec lt-sec--paper lt-grad" data-shot="couple">
    <p class="lt-hello" data-reveal><span>Halo, semuanya!</span></p>
    <p class="lt-lead" data-reveal>Dengan penuh rasa syukur, kami mengundang Bapak/Ibu/Saudara/i untuk hadir dalam syukuran wisuda:</p>
    <article class="lt-idcard" data-reveal>
      <div class="lt-idcard__pol">
        ${POLAROID(mainPhoto, 'Foto ' + nick, ini, year ? `wisuda ${h.esc(year)} ✓` : 'akhirnya lulus ✓', 'lt-pol--main', 'ltm', h)}
        <span class="lt-sticker lt-sticker--yel lt-idcard__st" aria-hidden="true">${classOf}</span>
      </div>
      <h3 class="lt-idcard__name">${h.esc(c.name || nick)}${degree ? `<span>, ${h.esc(degree)}</span>` : ''}</h3>
      ${c.nick && c.name && c.nick !== c.name ? `<p class="lt-idcard__nick">Panggil saja <b>${h.esc(c.nick)}</b></p>` : ''}
      ${c.major || c.school ? `<ul class="lt-idcard__facts">
        ${c.major ? `<li>${I.book}<span>${h.esc(c.major)}</span></li>` : ''}
        ${c.school ? `<li>${I.school}<span>${h.esc(c.school)}</span></li>` : ''}
      </ul>` : ''}
      ${c.info ? `<p class="lt-idcard__info">${I.trophy}<span>${h.esc(c.info)}</span></p>` : ''}
      ${parents.length ? `<div class="lt-idcard__parents"><small>Buah hati dari</small><p>${parents.join(' <i>&amp;</i> ')}</p></div>` : ''}
    </article>
    ${c.meaning ? `<figure class="lt-memo" data-reveal><i class="lt-tape lt-tape--c" aria-hidden="true"></i><small>Pesan dari ${h.esc(nick)}</small><p>${h.esc(c.meaning)}</p></figure>` : ''}
  </section>

  ${d.couplephoto && d.couplephoto !== mainPhoto && !d.noPhoto ? `
  <!-- 2. Foto keluarga (opsional) -->
  <section class="lt-sec lt-sec--sun lt-family">
    ${head('', 'Tim Pendukung', 'Keluarga Tercinta')}
    ${POLAROID(d.couplephoto, 'Foto keluarga', ini, 'tim sukses sejak hari pertama ♥', 'lt-pol--family', 'ltf', h)}
    ${parents.length ? `<p class="lt-family__names" data-reveal>${parents.join(' <i>&amp;</i> ')}</p>` : ''}
  </section>` : ''}

  ${d.quote ? `
  <!-- 3. Kutipan (hanya bila diisi) -->
  <section class="lt-sec lt-sec--coral lt-quote-sec">
    ${head('', 'Sepatah Kata', 'Pegangan Kami')}
    <figure class="lt-quote lt-card" data-reveal>
      <blockquote>${h.esc(d.quote)}</blockquote>${d.quoteSource ? `<figcaption>${h.esc(d.quoteSource)}</figcaption>` : ''}
    </figure>
  </section>` : ''}

  <!-- 4. Acara & hitung mundur -->
  <section class="lt-sec lt-sec--blue lt-events">
    ${CONFETTI(18, 40)}
    ${head('events', 'Save the Date', 'Rangkaian Acara')}
    <div class="lt-events__list">${d.events.map(event).join('')}</div>
    ${e0.start ? `<div class="lt-cd" data-countdown="${h.esc(e0.start)}" data-shot="countdown" data-reveal>
      <p class="lt-cd__cap"><span>Menuju hari bahagia</span>${ARROW('lt-arrow--cd', '#fff')}</p>
      <div class="lt-cd__grid">${cell('d', 'Hari')}${cell('h', 'Jam')}${cell('m', 'Menit')}${cell('s', 'Detik')}</div>
    </div>` : ''}
  </section>

  ${d.dishes.length ? `
  <section class="lt-sec lt-sec--sun lt-menu">
    ${head('', 'Makan-makan', 'Menu Syukuran')}
    <article class="lt-dishes lt-card" data-reveal>
      <span class="lt-dishes__cap" aria-hidden="true">${CAP(C.blue, C.yel)}</span>
      <ul>${d.dishes.map((x) => `<li>${I.star}<span>${h.esc(x)}</span></li>`).join('')}</ul>
      <p>Mari merayakan bersama sambil bersantap, semuanya sudah disiapkan untuk Anda!</p>
    </article>
  </section>` : ''}

  ${d.story.length ? `
  <section class="lt-sec lt-sec--paper lt-story-sec">
    ${head('story', 'Throwback', 'Perjalanan ' + h.esc(nick))}
    <ol class="lt-story">${d.story.map((s, i) => `
      <li data-reveal><span class="lt-story__dot" aria-hidden="true">${CAP(CAPS[i % 3][0], CAPS[i % 3][1])}</span><div class="lt-card"><small>${h.esc(s.date)}</small><h3>${h.esc(s.title)}</h3><p>${h.esc(s.text)}</p></div></li>`).join('')}
    </ol>
  </section>` : ''}

  ${d.gallery.length && !d.noPhoto ? `
  <section class="lt-sec lt-sec--sky">
    ${head('gallery', 'Photo Dump', 'Galeri Kenangan')}
    <div class="lt-gallery">${d.gallery.map((u, i) => `
      <button class="lt-shot" data-reveal data-zoom="${h.esc(u)}" aria-label="Perbesar foto ${i + 1}">${h.img(u, 'Foto ' + (i + 1))}</button>`).join('')}
    </div>
  </section>` : ''}

  <section class="lt-sec lt-sec--coral lt-rsvp" id="lt-rsvp">
    ${head('rsvp', 'RSVP', 'Konfirmasi Kehadiran')}
    <form class="lt-form lt-card" data-rsvp data-reveal>
      <label>Nama<input name="nama" maxlength="60" required autocomplete="name"></label>
      <fieldset class="lt-choice"><legend>Kehadiran</legend>
        <label><input type="radio" name="hadir" value="Hadir" checked><span>Hadir</span></label>
        <label><input type="radio" name="hadir" value="Tidak Hadir"><span>Tidak Hadir</span></label>
        <label><input type="radio" name="hadir" value="Masih Ragu"><span>Ragu</span></label>
      </fieldset>
      <label>Jumlah Tamu<select name="jumlah"><option>1</option><option>2</option><option>3</option><option>4</option><option>5</option></select></label>
      <label>Ucapan Selamat<textarea name="ucapan" rows="3" maxlength="500" placeholder="Tulis ucapan selamat untuk ${h.esc(nick)}"></textarea></label>
      <button type="submit" class="lt-btn lt-btn--blue">${I.send}<span>Kirim</span></button>
      <p class="lt-form__done" data-rsvp-done hidden>Terima kasih! Sampai jumpa di syukuran ${h.esc(nick)}!</p>
    </form>
  </section>

  ${d.gifts.length || d.giftAddress ? `
  <section class="lt-sec lt-sec--sun lt-gifts">
    ${head('gift', 'Tanda Kasih', 'Kado Wisuda')}
    <p class="lt-lead" data-reveal>Doa dan kehadiran Anda adalah hadiah terbaik untuk ${h.esc(nick)}. Bila ingin memberikan tanda kasih, dapat melalui:</p>
    ${d.gifts.map((x) => gift(h.esc(x.bank), `<b class="lt-num">${h.esc(x.number)}</b>`, x.name ? 'a.n. ' + h.esc(x.name) : '', x.number)).join('')}
    ${d.giftAddress ? gift('Kirim Kado', '', h.esc(d.giftAddress), d.giftAddress) : ''}
  </section>` : ''}

  <section class="lt-sec lt-sec--blue lt-wishes-sec">
    ${CONFETTI(14, 80)}
    ${head('wishes', 'Kata Mereka', 'Ucapan &amp; Doa')}
    <div class="lt-wishes" data-wishes></div>
  </section>

  <footer class="lt-footer">
    <div class="lt-footer__sky" aria-hidden="true">${CONFETTI(22, 120)}${SKYCAPS([[4, 4, 20, -16, 2], [72, 2, 22, 14, 0], [40, -2, 16, 6, 4]])}</div>
    ${BURST('lt-burst--footer', 'Terima', 'Kasih!')}
    <p class="lt-closing" data-reveal>Terima kasih atas doa &amp; dukungannya selama ini. Kehadiran Bapak/Ibu/Saudara/i akan membuat syukuran wisuda ${h.esc(nick)} semakin bermakna.</p>
    <small class="lt-footer__cap">Kami yang berbahagia</small>
    ${parents.length ? `<p class="lt-footer__host">${parents.join(' &amp; ')}</p><p class="lt-footer__nick">beserta ${h.esc(fullName)}</p>` : `<p class="lt-footer__host">${h.esc(fullName)}</p>`}
    <span class="lt-sticker lt-sticker--yel lt-footer__st" aria-hidden="true">${classOf}</span>
    ${d.photoCredit ? `<small class="lt-footer__fine">Foto: ${h.esc(d.photoCredit)}</small>` : ''}
    ${h.brand ? `<small class="lt-footer__fine">Undangan digital oleh ${h.esc(h.brand)}</small>` : ''}
  </footer>
</main>

<div class="lt-lightbox" hidden><button class="lt-lightbox__close" aria-label="Tutup">×</button><img alt=""></div>
<button class="lt-music" data-music aria-label="Putar/hentikan musik">${I.note}</button>`;
    },

    renderWish(w, h) {
      return `<article class="lt-wish"><header><b>${h.esc(w.nama)}</b>${w.kehadiran ? `<span>${h.esc(w.kehadiran)}</span>` : ''}</header><p>${h.esc(w.ucapan)}</p></article>`;
    },

    mount(root) {
      const lb = root.querySelector('.lt-lightbox'), img = lb.querySelector('img');
      const close = () => { lb.hidden = true; img.src = ''; };
      root.querySelectorAll('[data-zoom]').forEach((b) => b.addEventListener('click', () => { if (!b.dataset.zoom) return; img.src = b.dataset.zoom; lb.hidden = false; }));
      lb.addEventListener('click', close);
      document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
    },

    onOpen(root) {
      // isi sampul mengecil → topi toga dilempar dari bawah, berputar & terbang → konfeti meledak → stiker "Akhirnya Lulus!" → undangan terbuka
      const cover = root.querySelector('#cover');
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) { cover.classList.add('is-gone'); return Promise.resolve(); }
      cover.classList.add('is-opening');
      return new Promise((ok) => {
        setTimeout(() => cover.classList.add('is-leaving'), 2900);
        setTimeout(() => cover.classList.add('is-reveal'), 3200);
        setTimeout(() => { if (!document.body.classList.contains('u-slide')) cover.classList.add('is-gone'); ok(); }, 3700);
      });
    },
  };
})();
