/* Tema 70 — Syawal Modern (Halal Bihalal kantor / perusahaan / komunitas)
 * Modern minimal, ramah korporat tapi hangat: teal tua, koral / peach & pasir, banyak ruang putih, ilustrasi GARIS TIPIS
 * geometris (bintang delapan, gerbang lengkung, bulan sabit) yang digambar dengan satu goresan. Semua SVG/CSS orisinal.
 * Sampul: kisi bintang delapan samar, gerbang lengkung bergaris dengan matahari koral & bulan sabit, label
 *   "Halal Bihalal · {tahun}", "Selamat Idulfitri", nama pendek penyelenggara besar, nama lengkap, Kepada Yth. (?to=),
 *   tanggal, tombol Buka Undangan.
 * "Buka Undangan": isi sampul memudar → garis tipis menggambar bintang delapan → bintang berputar setengah lingkaran →
 *   bentuknya berubah (morph SMIL, 16 titik) menjadi gerbang lengkung → pintu gerbang terbuka memancarkan cahaya peach →
 *   "Selamat Idulfitri" + nama penyelenggara naik → undangan terbuka (±4,6 detik).
 *
 * Boleh memuat salam Islami singkat (Assalamu'alaikum, Taqabbalallahu minna wa minkum, Mohon Maaf Lahir & Batin).
 *
 * Kolom data (reuni / halal bihalal memakai kolom anak_*):
 *   anak_nama = instansi / komunitas penyelenggara (judul utama) · anak_panggilan = nama pendek (besar di sampul)
 *   anak_angkatan = tahun (mis. "1448 H") · anak_keterangan = tema / tagline (opsional)
 *   anak_arti = sambutan panitia (opsional) · pria_nama = ketua panitia (opsional) · narahubung · dress_code
 *   foto_sampul / anak_foto = foto bersama (opsional → ilustrasi garis)
 *   akad_* = acara 1 (bawaan "Halal Bihalal") · resepsi_* = acara 2 (opsional, bawaan "Ramah Tamah")
 *   kutipan · jamuan · cerita · galeri · rekening = Donasi / Santunan (hanya tampil bila diisi)
 */
(function () {
  const svg = (p, vb = '0 0 24 24') => `<svg viewBox="${vb}" aria-hidden="true">${p}</svg>`;
  const I = {
    pin: svg('<path d="M12 21s-6.5-6.2-6.5-11a6.5 6.5 0 0 1 13 0c0 4.8-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.3"/>'),
    cal: svg('<rect x="3.5" y="5" width="17" height="15" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/>'),
    clock: svg('<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>'),
    send: svg('<path d="M4 12l16-8-6 16-3-6z"/><path d="M11 14l9-10"/>'),
    shirt: svg('<path d="M8.5 3.5L4 6l1.8 4.2L8 9.3V20.5h8V9.3l2.2.9L20 6l-4.5-2.5c-.6 1.6-2 2.5-3.5 2.5s-2.9-.9-3.5-2.5z"/>'),
    phone: svg('<path d="M6.5 3.5h3l1.5 4.2-2 1.3a11 11 0 0 0 6 6l1.3-2 4.2 1.5v3a2 2 0 0 1-2.2 2A17 17 0 0 1 4.5 5.7a2 2 0 0 1 2-2.2z"/>'),
    arrow: svg('<path d="M5 12h14M13 6l6 6-6 6"/>'),
    wa: svg('<path d="M20 11.8a8 8 0 0 1-11.8 7L4 20l1.3-4A8 8 0 1 1 20 11.8z"/><path d="M9 8.5c0 3.5 2.5 6.5 6.5 6.5l1-1.6-2-1-1 .9c-1.2-.5-2.3-1.6-2.8-2.8l.9-1-1-2z"/>'),
    note: svg('<path fill="currentColor" stroke="none" d="M12 3v10.55A4 4 0 1 0 14 17V7h4V3z"/>'),
    heart: svg('<path d="M12 20s-7-4.3-8.6-8.6A4.6 4.6 0 0 1 12 7a4.6 4.6 0 0 1 8.6 4.4C19 15.7 12 20 12 20z"/>'),
  };
  const f1 = (n) => Number(n).toFixed(2);

  /* ---------- geometri garis: bintang delapan & gerbang lengkung, sama-sama 16 ruas kubik (bisa di-morph) ---------- */
  // ruas lurus P→Q ditulis sebagai kubik agar jumlah perintahnya sama dengan gerbang
  const line = (p, q) => `C${f1(p[0] + (q[0] - p[0]) / 3)} ${f1(p[1] + (q[1] - p[1]) / 3)} ${f1(p[0] + 2 * (q[0] - p[0]) / 3)} ${f1(p[1] + 2 * (q[1] - p[1]) / 3)} ${f1(q[0])} ${f1(q[1])}`;
  // busur lingkaran pusat c, jari-jari r, dari sudut a0 ke a1 (derajat) dibagi n ruas kubik
  const arc = (c, r, a0, a1, n) => {
    const out = [], step = (a1 - a0) / n, k = (4 / 3) * Math.tan((step * Math.PI) / 180 / 4) * r;
    for (let i = 0; i < n; i++) {
      const s = ((a0 + step * i) * Math.PI) / 180, e = ((a0 + step * (i + 1)) * Math.PI) / 180;
      const p = [c[0] + r * Math.cos(s), c[1] + r * Math.sin(s)], q = [c[0] + r * Math.cos(e), c[1] + r * Math.sin(e)];
      out.push(`C${f1(p[0] - k * Math.sin(s))} ${f1(p[1] + k * Math.cos(s))} ${f1(q[0] + k * Math.sin(e))} ${f1(q[1] - k * Math.cos(e))} ${f1(q[0])} ${f1(q[1])}`);
    }
    return out;
  };
  // bintang delapan (dua persegi bertumpuk) pusat (100,100), puncak di (100,20)
  const STAR_D = (() => {
    const R = 80, r = R * Math.cos(Math.PI / 4) / Math.cos(Math.PI / 8), pts = [];
    for (let i = 0; i < 16; i++) { const a = (-90 + i * 22.5) * Math.PI / 180, rr = i % 2 ? r : R; pts.push([100 + rr * Math.cos(a), 100 + rr * Math.sin(a)]); }
    return `M${f1(pts[0][0])} ${f1(pts[0][1])}` + pts.map((p, i) => line(p, pts[(i + 1) % 16])).join('') + 'Z';
  })();
  // gerbang lengkung runcing: puncak (100,23), tiang x 50..150, kaki y 180 — busur 3 + tiang 2 + kaki 6 + tiang 2 + busur 3 ruas
  const ARCH = (() => {
    const dy = Math.sqrt(100 * 70 - 2500);                          // tinggi puncak di atas garis pegas (y 90)
    const apexR = Math.atan2(-dy, 20) * 180 / Math.PI;              // sudut puncak dari pusat busur kanan (80,90) ≈ -73.4°
    const apexL = -180 - apexR;                                     // sudut puncak dari pusat busur kiri (120,90) ≈ -106.6°
    const seg = [...arc([80, 90], 70, apexR, 0, 3)];
    const walk = (a, b, n) => { for (let i = 0; i < n; i++) seg.push(line([a[0] + (b[0] - a[0]) * i / n, a[1] + (b[1] - a[1]) * i / n], [a[0] + (b[0] - a[0]) * (i + 1) / n, a[1] + (b[1] - a[1]) * (i + 1) / n])); };
    walk([150, 90], [150, 180], 2);
    walk([150, 180], [50, 180], 6);
    walk([50, 180], [50, 90], 2);
    seg.push(...arc([120, 90], 70, -180, apexL, 3));
    return `M100 ${f1(90 - dy)}` + seg.join('') + 'Z';
  })();

  // ikon bintang delapan garis (untuk ornamen kecil)
  const STAR = (cls = 'sm-star', extra = '') => `<svg class="${cls}" viewBox="0 0 200 200" aria-hidden="true"><path d="${STAR_D}" pathLength="1"/>${extra}</svg>`;
  // gerbang lengkung garis + bulan sabit & matahari koral (ilustrasi utama)
  const GATE = (cls = 'sm-gate') => `<svg class="${cls}" viewBox="0 0 200 200" aria-hidden="true">
    <path class="sm-gate__sun" d="M58 180a42 42 0 0 1 84 0z"/>
    <path class="sm-gate__l" d="${ARCH}"/>
    <path class="sm-gate__l sm-gate__in" d="${ARCH}" transform="translate(100 180) scale(.8) translate(-100 -180)"/>
    <path class="sm-gate__moon" d="M104 52a15 15 0 1 0 12 24 12 12 0 1 1-12-24z"/>
    <path class="sm-gate__l sm-gate__base" d="M28 180h144M44 188h112"/>
  </svg>`;
  // ornamen pemisah: garis — bintang kecil — garis
  const ORN = `<span class="sm-orn" aria-hidden="true"><i></i>${STAR('sm-star sm-orn__s')}<i></i></span>`;

  // lapisan animasi buka undangan
  const OPEN = (fam, year) => `<div class="sm-open" aria-hidden="true">
      <div class="sm-o-light"></div>
      <svg class="sm-o-svg" viewBox="0 0 200 200">
        <defs>
          <clipPath id="smArchClip"><path d="${ARCH}"/></clipPath>
          <radialGradient id="smGlow" cx="50%" cy="85%" r="75%"><stop offset="0" stop-color="#fff"/><stop offset=".45" stop-color="#ffe3cf"/><stop offset="1" stop-color="#f4a383"/></radialGradient>
        </defs>
        <circle class="sm-o-ring" cx="100" cy="100" r="92" pathLength="1"/>
        <g class="sm-o-door" clip-path="url(#smArchClip)">
          <rect class="sm-o-glow" x="40" y="10" width="120" height="180" fill="url(#smGlow)"/>
          <g class="sm-o-rays">${Array.from({ length: 9 }, (_, i) => `<path d="M100 180L${f1(100 + Math.cos((-160 + i * 17.5) * Math.PI / 180) * 160)} ${f1(180 + Math.sin((-160 + i * 17.5) * Math.PI / 180) * 160)}"/>`).join('')}</g>
          <rect class="sm-o-leaf sm-o-leaf--l" x="50" y="10" width="50" height="170"/>
          <rect class="sm-o-leaf sm-o-leaf--r" x="100" y="10" width="50" height="170"/>
        </g>
        <g class="sm-o-spin"><path class="sm-o-shape" d="${STAR_D}" pathLength="1"><animate class="sm-o-morph" attributeName="d" from="${STAR_D}" to="${ARCH}" dur=".9s" begin="indefinite" fill="freeze" calcMode="spline" keyTimes="0;1" keySplines=".6 0 .3 1"/></path></g>
        <path class="sm-o-floor" d="M30 180h140" pathLength="1"/>
      </svg>
      <div class="sm-o-greet"><small>Halal Bihalal${year ? ' · ' + year : ''}</small><b>Selamat Idulfitri</b><span>${fam}</span></div>
    </div>`;

  // narahubung "Nama · 0812-…" → nama, nomor & link WhatsApp
  const contactOf = (s) => {
    const raw = String(s || '').trim(); if (!raw) return null;
    const m = raw.match(/\+?\d[\d\s.-]{7,}\d/);
    const num = m ? m[0].trim() : '';
    const name = (m ? raw.replace(m[0], '') : raw).replace(/[·|,:\-–\s]+$/g, '').replace(/^[·|,:\-–\s]+/g, '').trim();
    let wa = num.replace(/\D/g, ''); if (wa.startsWith('0')) wa = '62' + wa.slice(1);
    return { name, num, wa: wa.length >= 9 ? 'https://wa.me/' + wa : '' };
  };

  window.UndanganTheme = {
    render(d, h) {
      const c = d.child, g = d.groom, e0 = d.events[0] || {};
      const fam = c.name || c.nick || 'Keluarga Besar';
      const nick = c.nick || fam;
      const year = String(c.year || '').trim();
      const title = (e) => (!e.title || e.title === 'Akad Nikah' ? 'Halal Bihalal' : e.title === 'Resepsi' ? 'Ramah Tamah' : e.title);
      const t = (s) => h.time(s).replace(':', '.');
      const dt0 = h.parseDate(e0.start);
      const ct = contactOf(d.contact);
      const photo = d.noPhoto ? '' : d.cover || c.photo;
      const head = (shot, tag, text, cls = '') => `<header class="sm-head ${cls}" data-reveal><span class="sm-tag"${shot ? ` data-shot="${shot}"` : ''}>${tag}</span><h2>${text}</h2>${ORN}</header>`;
      const dayKey = (s) => { const x = h.parseDate(s); return x ? x.toDateString() : ''; };

      // gerbang ilustrasi atau foto berbingkai lengkung
      const visual = (cls) => photo
        ? `<div class="sm-photo ${cls}">${h.img(photo, 'Foto ' + fam)}</div>`
        : `<div class="sm-visual ${cls}" aria-hidden="true">${STAR('sm-star sm-visual__star')}${GATE()}</div>`;

      // rundown: satu kartu agenda, acara berurutan dengan kolom jam
      const runRow = (e, i) => {
        const prev = i ? d.events[i - 1] : null;
        const showDate = i && dayKey(e.start) !== dayKey(e0.start);
        const showPlace = (e.place || e.address) && (!prev || e.place !== prev.place || e.address !== prev.address);
        return `
          <li class="sm-run__i" data-reveal>
            <div class="sm-run__time"><b>${h.esc(t(e.start))}</b><span>${e.end ? h.esc(t(e.end)) : 'selesai'}</span><em>${h.esc(e.tz || 'WIB')}</em></div>
            <div class="sm-run__body">
              <small>Sesi ${String(i + 1).padStart(2, '0')}</small>
              <h3>${h.esc(title(e))}</h3>
              ${showDate ? `<p class="sm-run__date">${I.cal}<span>${h.esc(h.date(e.start))}</span></p>` : ''}
              ${showPlace ? `<div class="sm-run__place">${I.pin}<div>${e.place ? `<b>${h.esc(e.place)}</b>` : ''}${e.address ? `<span>${h.esc(e.address)}</span>` : ''}</div></div>
              <div class="sm-run__btns">
                <a class="sm-btn sm-btn--sm" href="${h.esc(h.mapsUrl(e))}" target="_blank" rel="noopener">${I.pin}<span>Lihat Lokasi</span></a>
                <a class="sm-btn sm-btn--sm sm-btn--ghost" href="${h.esc(h.calendarUrl({ ...e, title: title(e) }, d))}" target="_blank" rel="noopener">${I.cal}<span>Simpan</span></a>
              </div>` : `<p class="sm-run__same">Di lokasi yang sama</p>`}
            </div>
          </li>`;
      };

      const cell = (k, label) => `<div class="sm-cd__cell"><span data-cd="${k}">00</span><small>${label}</small></div>`;
      const gift = (label, main, sub, copy) => `
        <article class="sm-card-bank" data-reveal>
          ${STAR('sm-star sm-card-bank__star')}
          <small>${label}</small>${main}${sub ? `<span>${sub}</span>` : ''}
          <button type="button" class="sm-btn sm-btn--copy" data-copy="${h.esc(copy)}" data-copied="Tersalin">Salin</button>
        </article>`;

      return `
<!-- Sampul: kisi bintang garis, gerbang lengkung, salam Idulfitri -->
<section class="sm-cover" id="cover" data-shot="cover">
  <div class="sm-c-bg" aria-hidden="true">
    ${STAR('sm-star sm-c-bigstar')}
    <i class="sm-c-frame"></i>
  </div>
  <div class="sm-c-top"><i></i><span>Halal Bihalal${year ? ' · ' + h.esc(year) : ''}</span><i></i></div>
  <div class="sm-c-vis">${visual('sm-vis--cover')}</div>
  <div class="sm-c-name">
    <p class="sm-c-kicker">Selamat Idulfitri</p>
    <h1>${h.esc(nick)}</h1>
    ${c.name && c.name !== nick ? `<p class="sm-c-full">${h.esc(c.name)}</p>` : ''}
  </div>
  <div class="sm-guest">
    <small>Kepada Yth.</small><b>${h.esc(h.guest || 'Bapak/Ibu/Saudara/i')}</b>
  </div>
  ${dt0 ? `<p class="sm-c-date"><span>${h.esc(h.date(e0.start))}</span></p>` : ''}
  <div class="sm-c-actions">
    <button type="button" class="sm-btn sm-btn--big" data-open><span>Buka Undangan</span>${I.arrow}</button>
  </div>
  ${OPEN(h.esc(fam), h.esc(year))}
</section>

<main id="main">
  <!-- 1. Salam & penyelenggara -->
  <section class="sm-sec sm-sec--white sm-intro" data-shot="couple">
    <p class="sm-salam" data-reveal>Assalamu'alaikum Warahmatullahi Wabarakatuh</p>
    <p class="sm-ar" lang="ar" dir="rtl" data-reveal>تَقَبَّلَ اللهُ مِنَّا وَمِنْكُمْ</p>
    <p class="sm-ar-tr" data-reveal>Taqabbalallahu minna wa minkum</p>
    <p class="sm-lead" data-reveal>Dalam suasana Idulfitri yang penuh berkah, dengan hormat kami mengundang Bapak/Ibu/Saudara/i untuk hadir dalam acara Halal Bihalal:</p>
    <article class="sm-org" data-reveal>
      ${visual('sm-vis--card')}
      <span class="sm-org__label">Penyelenggara${year ? ' · ' + h.esc(year) : ''}</span>
      <h3 class="sm-org__name">${h.esc(fam)}</h3>
      ${c.info ? `<p class="sm-org__info">${h.esc(c.info)}</p>` : ''}
      ${g.name ? `<div class="sm-org__lead"><small>Ketua Panitia</small><p>${h.esc(g.name)}</p></div>` : ''}
    </article>
    ${c.meaning ? `<figure class="sm-letter" data-reveal><small>Sambutan Panitia</small><p>${h.esc(c.meaning)}</p>${g.name ? `<figcaption>— ${h.esc(g.name)}</figcaption>` : ''}</figure>` : ''}
  </section>

  ${d.couplephoto && d.couplephoto !== photo && !d.noPhoto ? `
  <section class="sm-sec sm-sec--sand">
    ${head('', 'Kebersamaan', 'Potret Bersama')}
    <div class="sm-photo sm-photo--wide" data-reveal>${h.img(d.couplephoto, 'Foto bersama')}</div>
  </section>` : ''}

  ${d.quote ? `
  <section class="sm-sec sm-sec--sand sm-quote-sec">
    ${head('', 'Renungan', 'Pesan Silaturahmi')}
    <figure class="sm-quote" data-reveal>
      <blockquote>${h.esc(d.quote)}</blockquote>${d.quoteSource ? `<figcaption>${h.esc(d.quoteSource)}</figcaption>` : ''}
    </figure>
  </section>` : ''}

  <!-- 2. Rundown acara -->
  <section class="sm-sec sm-sec--sand sm-events">
    ${head('events', 'Agenda', 'Rundown Acara')}
    <article class="sm-agenda" data-reveal>
      ${dt0 ? `<header class="sm-agenda__date"><b>${dt0.getDate()}</b><div><span>${h.esc(h.date(e0.start).split(',')[0])}</span><span>${h.esc(h.date(e0.start).replace(/^\S+,?\s*\d+\s*/, ''))}</span></div>${STAR('sm-star sm-agenda__star')}</header>` : ''}
      <ol class="sm-run">${d.events.map(runRow).join('')}</ol>
    </article>
  </section>

  ${e0.start || d.dress || ct ? `
  <!-- 3. Hitung mundur, dress code & narahubung -->
  <section class="sm-sec sm-sec--teal sm-count">
    ${STAR('sm-star sm-count__star')}
    ${head('', 'Hitung Mundur', 'Menuju Hari Silaturahmi')}
    ${e0.start ? `<div class="sm-cd" data-countdown="${h.esc(e0.start)}" data-shot="countdown" data-reveal>
      ${cell('d', 'Hari')}${cell('h', 'Jam')}${cell('m', 'Menit')}${cell('s', 'Detik')}
    </div>` : ''}
    ${d.dress || ct ? `<div class="sm-info" data-reveal>
      ${d.dress ? `<div class="sm-info__i">${I.shirt}<div><small>Dress Code</small><b>${h.esc(d.dress)}</b></div></div>` : ''}
      ${ct ? `<div class="sm-info__i">${I.phone}<div><small>Narahubung</small><b>${h.esc(ct.name || ct.num)}</b>${ct.name && ct.num ? `<span>${h.esc(ct.num)}</span>` : ''}</div>${ct.wa ? `<a class="sm-btn sm-btn--sm sm-btn--wa" href="${h.esc(ct.wa)}" target="_blank" rel="noopener">${I.wa}<span>Chat</span></a>` : ''}</div>` : ''}
    </div>` : ''}
  </section>` : ''}

  ${d.dishes.length ? `
  <section class="sm-sec sm-sec--white sm-menu">
    ${head('', 'Jamuan', 'Hidangan Silaturahmi')}
    <article class="sm-menucard" data-reveal>
      <ul>${d.dishes.map((x, i) => `<li><span class="sm-menucard__n">${String(i + 1).padStart(2, '0')}</span><span>${h.esc(x)}</span></li>`).join('')}</ul>
      <p>Mari bersantap bersama sambil saling bermaafan.</p>
    </article>
  </section>` : ''}

  ${d.story.length ? `
  <section class="sm-sec sm-sec--sand sm-story-sec">
    ${head('story', 'Perjalanan', 'Jejak Langkah ' + h.esc(nick))}
    <ol class="sm-story">${d.story.map((s) => `
      <li data-reveal><span class="sm-story__y">${h.esc(s.date)}</span><div><h3>${h.esc(s.title)}</h3><p>${h.esc(s.text)}</p></div></li>`).join('')}
    </ol>
  </section>` : ''}

  ${d.gallery.length && !d.noPhoto ? `
  <section class="sm-sec sm-sec--white">
    ${head('gallery', 'Dokumentasi', 'Galeri Kebersamaan')}
    <div class="sm-gallery">${d.gallery.map((u, i) => `
      <button class="sm-shot" data-reveal data-zoom="${h.esc(u)}" aria-label="Perbesar foto ${i + 1}">${h.img(u, 'Foto ' + (i + 1))}</button>`).join('')}
    </div>
  </section>` : ''}

  <section class="sm-sec sm-sec--white sm-rsvp">
    ${head('rsvp', 'RSVP', 'Konfirmasi Kehadiran')}
    <form class="sm-form" data-rsvp data-reveal>
      <label>Nama Lengkap<input name="nama" maxlength="60" required autocomplete="name" placeholder="Nama Anda"></label>
      <fieldset class="sm-choice"><legend>Kehadiran</legend><div class="sm-seg">
        <label><input type="radio" name="hadir" value="Hadir" checked><span>Hadir</span></label>
        <label><input type="radio" name="hadir" value="Tidak Hadir"><span>Tidak Hadir</span></label>
        <label><input type="radio" name="hadir" value="Masih Ragu"><span>Ragu</span></label>
      </div></fieldset>
      <label>Jumlah Tamu<select name="jumlah"><option>1</option><option>2</option><option>3</option><option>4</option><option>5</option></select></label>
      <label>Ucapan &amp; Doa<textarea name="ucapan" rows="3" maxlength="500" placeholder="Tulis ucapan Idulfitri &amp; doa terbaik"></textarea></label>
      <button type="submit" class="sm-btn"><span>Kirim Konfirmasi</span>${I.send}</button>
      <p class="sm-form__done" data-rsvp-done hidden>Terima kasih! Sampai bertemu di acara Halal Bihalal.</p>
    </form>
  </section>

  ${d.gifts.length || d.giftAddress ? `
  <section class="sm-sec sm-sec--sand sm-gifts">
    ${head('gift', 'Berbagi', 'Donasi &amp; Santunan')}
    <p class="sm-lead" data-reveal>Bersamaan dengan acara ini kami menggalang santunan untuk anak yatim. Bapak/Ibu/Saudara/i yang ingin turut berbagi dapat menyalurkannya melalui:</p>
    ${d.gifts.map((x) => gift(h.esc(x.bank), `<b class="sm-num">${h.esc(x.number)}</b>`, x.name ? 'a.n. ' + h.esc(x.name) : '', x.number)).join('')}
    ${d.giftAddress ? gift('Alamat Kirim', '', h.esc(d.giftAddress), d.giftAddress) : ''}
  </section>` : ''}

  <section class="sm-sec sm-sec--white sm-wishes-sec">
    ${head('wishes', 'Kartu Ucapan', 'Ucapan &amp; Doa')}
    <div class="sm-wishes" data-wishes></div>
  </section>

  <footer class="sm-footer">
    ${GATE('sm-gate sm-footer__gate')}
    <p class="sm-footer__eid" data-reveal>Selamat Idulfitri${year ? ' ' + h.esc(year) : ''}</p>
    <p class="sm-footer__mmlb" data-reveal>Mohon Maaf Lahir &amp; Batin</p>
    <p class="sm-footer__tq" data-reveal>Taqabbalallahu minna wa minkum</p>
    <p class="sm-closing" data-reveal>Merupakan kehormatan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir untuk saling memaafkan dan mempererat silaturahmi.</p>
    <p class="sm-salam sm-salam--end">Wassalamu'alaikum Warahmatullahi Wabarakatuh</p>
    <small class="sm-footer__cap">Hormat kami</small>
    <p class="sm-footer__host">${h.esc(fam)}</p>
    ${g.name ? `<p class="sm-footer__sub">Ketua Panitia · ${h.esc(g.name)}</p>` : ''}
    ${d.photoCredit ? `<small class="sm-footer__fine">Foto: ${h.esc(d.photoCredit)}</small>` : ''}
    ${h.brand ? `<small class="sm-footer__fine">Undangan digital oleh ${h.esc(h.brand)}</small>` : ''}
  </footer>
</main>

<div class="sm-lightbox" hidden><button class="sm-lightbox__close" aria-label="Tutup">×</button><img alt=""></div>
<button class="sm-music" data-music aria-label="Putar/hentikan musik">${I.note}</button>`;
    },

    renderWish(w, h) {
      const ini = String(w.nama || '?').trim().split(/\s+/).slice(0, 2).map((x) => x[0] || '').join('').toUpperCase();
      return `<article class="sm-wish"><span class="sm-wish__av" aria-hidden="true">${h.esc(ini)}</span><div><header><b>${h.esc(w.nama)}</b>${w.kehadiran ? `<span>${h.esc(w.kehadiran)}</span>` : ''}</header><p>${h.esc(w.ucapan)}</p></div></article>`;
    },

    mount(root) {
      const lb = root.querySelector('.sm-lightbox'), img = lb.querySelector('img');
      const close = () => { lb.hidden = true; img.src = ''; };
      root.querySelectorAll('[data-zoom]').forEach((b) => b.addEventListener('click', () => { if (!b.dataset.zoom) return; img.src = b.dataset.zoom; lb.hidden = false; }));
      lb.addEventListener('click', close);
      document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
    },

    onOpen(root) {
      // isi sampul memudar → garis menggambar bintang delapan → bintang berputar → berubah jadi gerbang lengkung →
      // pintu terbuka bercahaya → "Selamat Idulfitri" + nama penyelenggara naik → undangan terbuka
      const cover = root.querySelector('#cover');
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) { cover.classList.add('is-gone'); return Promise.resolve(); }
      cover.classList.add('is-opening');
      const morph = cover.querySelector('.sm-o-morph');
      const shape = cover.querySelector('.sm-o-shape');
      const spin = cover.querySelector('.sm-o-spin');
      // langkah dirantai lewat animationend (cadangan setTimeout) agar urutan tetap rapi walau tab sedang lambat
      return new Promise((ok) => {
        let step = 0;
        const done = () => { if (!document.body.classList.contains('u-slide')) cover.classList.add('is-gone'); ok(); };
        const lit = () => {
          if (step > 1) return; step = 2;
          cover.classList.add('is-lit');
          setTimeout(() => cover.classList.add('is-leaving'), 1350);
          setTimeout(() => cover.classList.add('is-reveal'), 1600);
          setTimeout(done, 1900);
        };
        const doMorph = () => {
          if (step) return; step = 1;
          try { if (morph && morph.beginElement) morph.beginElement(); else throw 0; } catch (e) { shape && shape.setAttribute('d', ARCH); }
          cover.classList.add('is-morph');
          setTimeout(lit, 950);
        };
        spin && spin.addEventListener('animationend', doMorph, { once: true });
        setTimeout(doMorph, 2700);
        setTimeout(lit, 4200);
      });
    },
  };
})();
