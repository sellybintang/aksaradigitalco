/* Tema 44 — Kubah Biru (Khitanan / Sunatan)
 * Islami yang anggun: biru tua (navy) & biru kerajaan, putih perak, sentuhan emas lembut.
 * Motif utama = siluet kubah & menara masjid, bulan sabit, roset ubin geometris bintang delapan (girih orisinal),
 * dan lentera gantung berkubah.
 * Sampul: roset ubin tersusun keping demi keping, langit kubah di bawah. "Buka Undangan": roset berputar & melebar,
 * siluet kubah naik, bulan sabit bercahaya terang, lalu tamu masuk ke halaman sambutan.
 *
 * Kolom Sheets (sama dengan tema aqiqah/khitanan lain):
 *   anak_nama · anak_panggilan · anak_keterangan ("Putra pertama · 10 tahun") · anak_arti · anak_foto
 *   anak_lahir TIDAK dipakai untuk khitanan (bila diisi tetap ditampilkan sebagai tanggal lahir)
 *   pria_* = Ayah · wanita_* = Ibu · foto_sampul = foto si jagoan di sampul · foto_berdua = foto keluarga
 *   akad_* = acara utama (bawaan "Walimatul Khitan") · resepsi_* = acara kedua (bawaan "Ramah Tamah")
 *   kutipan = doa · cerita · galeri · jamuan · rekening / alamat_kado (opsional)
 */
(function () {
  const svg = (p, vb = '0 0 24 24') => `<svg viewBox="${vb}" aria-hidden="true">${p}</svg>`;
  const I = {
    pin: svg('<path d="M12 21s-6.5-6.2-6.5-11a6.5 6.5 0 0 1 13 0c0 4.8-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.3"/>'),
    cal: svg('<rect x="3.5" y="5" width="17" height="15" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/>'),
    send: svg('<path d="M4 12l16-8-6 16-3-6z"/><path d="M11 14l9-10"/>'),
    open: svg('<path d="M4 21V12c0-4 3.6-6.4 8-9 4.4 2.6 8 5 8 9v9z"/><path d="M12 3V1.5M9 21v-5a3 3 0 0 1 6 0v5"/>'),
    gift: svg('<rect x="3.5" y="9" width="17" height="11" rx="1.5"/><path d="M2.5 9h19M12 9v11M12 9S10.5 4 7.8 4.6C5.4 5.2 7 9 12 9zm0 0s1.5-5 4.2-4.4C18.6 5.2 17 9 12 9z"/>'),
    note: svg('<path fill="currentColor" stroke="none" d="M12 3v10.55A4 4 0 1 0 14 17V7h4V3z"/>'),
  };

  // keterangan waktu salat (perkiraan umum), mis. 15.45 → "Ba'da Ashar"
  const badda = (dt) => {
    if (!dt) return '';
    const m = dt.getHours() * 60 + dt.getMinutes();
    if (m >= 750 && m < 900) return "Ba'da Dzuhur";
    if (m >= 930 && m < 1050) return "Ba'da Ashar";
    if (m >= 1110 && m < 1170) return "Ba'da Maghrib";
    if (m >= 1170 && m < 1260) return "Ba'da Isya";
    return '';
  };

  const f = (n) => +n.toFixed(2);
  const pt = (r, deg) => { const a = (deg - 90) * Math.PI / 180; return [f(r * Math.cos(a)), f(r * Math.sin(a))]; };
  const poly = (pts) => 'M' + pts.map((p) => p.join(' ')).join('L') + 'Z';
  // bintang delapan (16 titik) berpusat di 0,0
  const star8 = (R, r, rot = 0) => poly(Array.from({ length: 16 }, (_, i) => pt(i % 2 ? r : R, i * 22.5 + rot)));

  // Roset ubin girih: bintang delapan di tengah, 8 layang-layang, 8 anak panah, cincin luar.
  // Tiap keping punya arah terbang (--dx/--dy) & jeda (--d) untuk animasi "tersusun".
  const ROSETTE = (() => {
    const R0 = 40, Ri = 30.6, Rk = 70, Rd = 86;
    const tile = (cls, d, deg, i, base) => {
      const [dx, dy] = pt(60, deg);
      return `<path class="kb-tile ${cls}" d="${d}" style="--dx:${dx}px;--dy:${dy}px;--d:${(base + i * 0.07).toFixed(2)}s"/>`;
    };
    let s = '';
    for (let k = 0; k < 8; k++) {
      const a = k * 45 + 22.5;
      s += tile('kb-tile--kite', poly([pt(Ri, a), pt(R0, a - 22.5), pt(Rk, a), pt(R0, a + 22.5)]), a, k, 0.15);
    }
    for (let k = 0; k < 8; k++) {
      const t = k * 45;
      s += tile('kb-tile--dart', poly([pt(R0, t), pt(Rk, t - 22.5), pt(Rd, t), pt(Rk, t + 22.5)]), t, k, 0.55);
    }
    // kelopak kecil di luar tiap anak panah
    for (let k = 0; k < 8; k++) {
      const t = k * 45 + 22.5;
      s += tile('kb-tile--gem', poly([pt(Rk + 4, t), pt(Rd - 2, t - 8), pt(Rd + 8, t), pt(Rd - 2, t + 8)]), t, k, 0.9);
    }
    return `<svg class="kb-rosette" viewBox="-100 -100 200 200" aria-hidden="true">
      <circle class="kb-rosette__ring kb-rosette__ring--o" r="97"/><circle class="kb-rosette__ring" r="91"/>
      <g class="kb-rosette__tiles">${s}
        <path class="kb-tile kb-tile--star" d="${star8(R0, Ri)}" style="--dx:0px;--dy:0px;--d:0s"/>
      </g>
      <circle class="kb-rosette__core" r="27"/>
      <g class="kb-rosette__moon"><path d="M6 -19a19 19 0 1 0 13 30A15.5 15.5 0 1 1 6 -19z"/><path class="kb-rosette__ms" d="${star8(5.5, 2.4)}" transform="translate(9 -6)"/></g>
    </svg>`;
  })();

  // siluet langit masjid: kubah bawang di tengah, dua menara, kubah kecil di kiri-kanan, jendela bercahaya
  const SKY = (cls) => `<svg class="kb-sky ${cls || ''}" viewBox="0 -24 400 154" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    <g class="kb-sky__far">
      <path d="M0 130V104h18v-8c0-8 6-12 11-18 5 6 11 10 11 18v8h22v26z"/>
      <path d="M400 130V104h-18v-8c0-8-6-12-11-18-5 6-11 10-11 18v8h-22v26z"/>
      <path d="M44 130V96c0-10 8-16 16-24 8 8 16 14 16 24v34z"/><path d="M356 130V96c0-10-8-16-16-24-8 8-16 14-16 24v34z"/>
    </g>
    <g class="kb-sky__main">
      <path d="M150 130V74h-4v-4h108v4h-4v56z"/>
      <path d="M152 70c0-28 26-36 42-56 2-3 4-5 6-10 2 5 4 7 6 10 16 20 42 28 42 56z"/>
      <path d="M199 4.5V-6h2V4.5z"/>
      <path d="M93 130V92h-3v-3h50v3h-3v38z"/><path d="M95 89c0-14 12-19 20-29 8 10 20 15 20 29z"/>
      <path d="M307 130V92h3v-3h-50v3h3v38z"/><path d="M305 89c0-14-12-19-20-29-8 10-20 15-20 29z"/>
      <path d="M137 130V44h-2v-4h3V30h10v10h3v4h-2v86z"/><path d="M137.5 30l5.5-18 5.5 18z"/><path d="M142.4 12V4h1.2v8z"/>
      <path d="M263 130V44h2v-4h-3V30h-10v10h-3v4h2v86z"/><path d="M262.5 30l-5.5-18-5.5 18z"/><path d="M257.6 12V4h-1.2v8z"/>
    </g>
    <g class="kb-sky__win">
      <path d="M192 130v-22a8 8 0 0 1 16 0v22z"/>
      <path d="M166 104v-12a4 4 0 0 1 8 0v12zM226 104v-12a4 4 0 0 1 8 0v12zM166 122v-8a4 4 0 0 1 8 0v8zM226 122v-8a4 4 0 0 1 8 0v8z"/>
      <path d="M111 118v-12a4 4 0 0 1 8 0v12zM281 118v-12a4 4 0 0 1 8 0v12z"/>
      <path d="M141 62v-6a2 2 0 0 1 4 0v6zM255 62v-6a2 2 0 0 1 4 0v6z"/>
    </g>
    <path class="kb-sky__line" d="M152 70h96M95 89h40M265 89h40M135 44h16M249 44h16"/>
    <g class="kb-sky__moon" transform="translate(200 -14)"><path d="M1.5 -6a6 6 0 1 0 4 9.6 4.8 4.8 0 1 1-4-9.6z"/></g>
  </svg>`;

  // lentera gantung berkubah (rangka perak, kaca bercahaya keemasan)
  const LANTERN = (cls) => `<span class="kb-lamp ${cls}" aria-hidden="true"><i class="kb-lamp__chain"></i>${svg(`
    <circle class="kb-lamp__ring" cx="20" cy="3" r="2.4"/>
    <path class="kb-lamp__metal" d="M20 5.5v3"/>
    <path class="kb-lamp__metal kb-lamp__fill" d="M9 22c0-7 6-9 11-14 5 5 11 7 11 14z"/>
    <path class="kb-lamp__metal kb-lamp__fill" d="M7.5 22h25v3h-25z"/>
    <path class="kb-lamp__glass" d="M9.5 25h21l2.5 10v16l-6 9H13l-6-9V35z"/>
    <path class="kb-lamp__rib" d="M14.5 25l-1.5 35M25.5 25l1.5 35M20 25v35M7 35h26M7 51h26"/>
    <path class="kb-lamp__metal kb-lamp__fill" d="M12 60h16l-3 4H15z"/>
    <path class="kb-lamp__rib" d="M20 64v8"/><path class="kb-lamp__metal kb-lamp__fill" d="M20 72l2.4 4-2.4 4-2.4-4z"/>`, '0 0 40 82')}</span>`;

  // ilustrasi si jagoan (bila tanpa foto): anak laki-laki berpeci & baju koko, bulan sabit & bintang di belakang
  const ST = (x, y, r) => `<path class="kb-boy__star" d="${star8(r, r * .45)}" transform="translate(${x} ${y})"/>`;
  const BOY = `<svg class="kb-boy" viewBox="0 0 200 200" aria-hidden="true">
    <path class="kb-boy__moon" d="M150 26a30 30 0 1 0 22 48 24 24 0 1 1-22-48z"/>
    ${ST(40, 40, 7)}${ST(28, 92, 4)}${ST(172, 104, 4.5)}${ST(62, 18, 3.5)}
    <path class="kb-boy__shirt" d="M44 204c2-40 26-58 56-58s54 18 56 58z"/>
    <path class="kb-boy__trim" d="M100 148v52"/>
    <path class="kb-boy__collar" d="M84 149c4 9 10 13 16 13s12-4 16-13"/>
    <circle class="kb-boy__btn" cx="100" cy="172" r="2.4"/><circle class="kb-boy__btn" cx="100" cy="186" r="2.4"/>
    <path class="kb-boy__skin" d="M91 132h18v18c-3 4-15 4-18 0z"/>
    <circle class="kb-boy__skin" cx="67" cy="110" r="7"/><circle class="kb-boy__skin" cx="133" cy="110" r="7"/>
    <circle class="kb-boy__skin" cx="100" cy="106" r="33"/>
    <path class="kb-boy__hair" d="M68 96c-2 6-1 12 2 16l2-14zM132 96c2 6 1 12-2 16l-2-14z"/>
    <path class="kb-boy__peci" d="M68 98c-1-11 1-21 5-29 9-4 18-5 27-5s18 1 27 5c4 8 6 18 5 29-11-4-21-5-32-5s-21 1-32 5z"/>
    <path class="kb-boy__band" d="M69 92c10-3 20-4 31-4s21 1 31 4"/>
    <path class="kb-boy__eye" d="M84 111q5 5 10 0M106 111q5 5 10 0"/>
    <path class="kb-boy__mouth" d="M92 124q8 7 16 0"/>
    <circle class="kb-boy__cheek" cx="81" cy="121" r="4"/><circle class="kb-boy__cheek" cx="119" cy="121" r="4"/>
  </svg>`;

  // pembatas: garis perak + bintang delapan emas di tengah + belah ketupat kecil
  const ORN = `<svg class="kb-orn" viewBox="0 0 200 20" aria-hidden="true"><path d="M6 10h68M126 10h68"/><path class="kb-orn__s" d="${star8(8, 3.6)}" transform="translate(100 10)"/><path d="M80 10l5-4 5 4-5 4zM110 10l5-4 5 4-5 4z"/></svg>`;

  // bentuk kubah bawang untuk bingkai foto (0..1, objectBoundingBox)
  const DOME_CLIP = `<svg class="kb-defs" width="0" height="0" aria-hidden="true" focusable="false"><defs>
    <clipPath id="kb-dome" clipPathUnits="objectBoundingBox"><path d="M0 1V.42C0 .3.14 .25.28 .17.4 .1.47 .06.5 0 .53 .06.6 .1.72 .17.86 .25 1 .3 1 .42V1Z"/></clipPath>
    <radialGradient id="kb-glass" cx="50%" cy="45%" r="60%"><stop offset="0" stop-color="#fffbe9"/><stop offset=".55" stop-color="#f3d98f"/><stop offset="1" stop-color="#c79b3e"/></radialGradient>
  </defs></svg>`;
  const DOME_LINE = `<svg class="kb-domeline" viewBox="-6 -8 112 112" preserveAspectRatio="none" aria-hidden="true">
    <path d="M-3 100V42C-3 29 11 23 26 14 37 7 45 2 50 -5 55 2 63 7 74 14 89 23 103 29 103 42V100"/>
    <path class="kb-domeline__i" d="M2 100V42C2 31 15 26 29 18 39 12 46 7 50 1 54 7 61 12 71 18 85 26 98 31 98 42V100"/>
  </svg>`;

  window.UndanganTheme = {
    render(d, h) {
      const g = d.groom, b = d.bride, c = d.child, e0 = d.events[0] || {};
      const title = (e) => (!e.title || e.title === 'Akad Nikah' ? 'Walimatul Khitan' : e.title === 'Resepsi' ? 'Ramah Tamah' : e.title);
      const t = (s) => h.time(s).replace(':', '.');
      const dt0 = h.parseDate(e0.start);
      const name = c.name || c.nick || 'Si Jagoan';
      const nick = c.nick || name;
      const born = h.parseDate(c.born), bornTime = /\d{1,2}[:.]\d{2}/.test(c.born || '');
      const parents = [g.name ? `Bapak ${h.esc(g.name)}` : '', b.name ? `Ibu ${h.esc(b.name)}` : ''].filter(Boolean);
      const parentsShort = [g.nick ? `Bp. ${h.esc(g.nick)}` : '', b.nick ? `Ibu ${h.esc(b.nick)}` : ''].filter(Boolean).join(' &amp; ');
      const head = (shot, label, text) => `<header class="kb-head"><small${shot ? ` data-shot="${shot}"` : ''}>${label}</small><h2>${text}</h2>${ORN}</header>`;
      const photo = c.photo || d.cover;

      const event = (e) => {
        const dt = h.parseDate(e.start), note = badda(dt);
        return `
        <article class="kb-event" data-reveal>
          <span class="kb-event__ico" aria-hidden="true">${svg(`<path d="${star8(10, 5)}" transform="translate(12 12)"/><circle cx="12" cy="12" r="2.6"/>`)}</span>
          <h3>${h.esc(title(e))}</h3>
          <p class="kb-event__day">${h.esc(h.date(e.start).split(',')[0])}</p>
          <div class="kb-event__date"><b>${dt ? dt.getDate() : ''}</b><span>${h.esc(h.date(e.start).replace(/^[^,]+,\s*\d+\s*/, ''))}</span></div>
          <p class="kb-event__time">Pukul ${h.esc(t(e.start))}${e.end ? '–' + h.esc(t(e.end)) : ' – selesai'} ${h.esc(e.tz || 'WIB')}</p>
          ${note ? `<span class="kb-event__badda">${note}</span>` : ''}
          <div class="kb-event__place"><b>${h.esc(e.place)}</b>${e.address ? `<span>${h.esc(e.address)}</span>` : ''}</div>
          <div class="kb-event__btns">
            ${e.maps || e.place || e.address ? `<a class="kb-btn kb-btn--line" href="${h.esc(h.mapsUrl(e))}" target="_blank" rel="noopener">${I.pin}<span>Lihat Lokasi</span></a>` : ''}
            <a class="kb-btn kb-btn--line" href="${h.esc(h.calendarUrl({ ...e, title: title(e) }, d))}" target="_blank" rel="noopener">${I.cal}<span>Simpan Tanggal</span></a>
          </div>
        </article>`;
      };

      const cell = (k, label) => `<div><span data-cd="${k}">00</span><small>${label}</small></div>`;

      return `${DOME_CLIP}
<!-- Sampul: lentera gantung, roset ubin girih dengan bulan sabit, nama si jagoan, nama tamu, siluet kubah & menara. -->
<section class="kb-cover" id="cover">
  <span class="kb-cover__glow" aria-hidden="true"></span>
  ${LANTERN('kb-lamp--l')}${LANTERN('kb-lamp--r')}${LANTERN('kb-lamp--l2')}${LANTERN('kb-lamp--r2')}
  <div class="kb-c-top">
    <small>Undangan</small>
    <h1>Tasyakuran <em>Khitanan</em></h1>
  </div>
  <div class="kb-medal">
    ${ROSETTE}
    ${d.cover ? `<div class="kb-medal__photo">${h.img(d.cover, 'Foto ' + name)}</div>` : ''}
  </div>
  <div class="kb-c-name">
    <small>Putra kami tercinta</small>
    <p>${h.esc(name)}</p>
  </div>
  <div class="kb-guest"><small>Kepada Yth.</small><b>${h.esc(h.guest || 'Bapak/Ibu/Saudara/i')}</b></div>
  ${dt0 ? `<p class="kb-c-date">${h.esc(h.date(e0.start))}</p>` : ''}
  <div class="kb-c-actions">
    <button type="button" class="kb-btn kb-btn--silver" data-open>${I.open}<span>Buka Undangan</span></button>
  </div>
  ${SKY('kb-sky--cover')}
</section>

<main id="main">
  <!-- 1. Bismillah, salam & kartu si jagoan -->
  <section class="kb-sec kb-hello" data-shot="couple">
    <p class="kb-bismillah" lang="ar" dir="rtl" data-reveal>بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ</p>
    <p class="kb-salam" data-reveal>Assalamu'alaikum Warahmatullahi Wabarakatuh</p>
    <p class="kb-lead" data-reveal>Dengan memohon rahmat dan ridha Allah SWT, kami bermaksud menyelenggarakan tasyakuran khitanan putra kami:</p>
    <article class="kb-child" data-reveal>
      <div class="kb-child__frame">
        <div class="kb-child__pic">${photo ? h.img(photo, 'Foto ' + name) : BOY}</div>
        ${DOME_LINE}
      </div>
      <small>Putra Kami</small>
      <h2 class="kb-child__name">${h.esc(name)}</h2>
      ${c.nick && c.nick !== name ? `<p class="kb-child__nick">“${h.esc(c.nick)}”</p>` : ''}
      ${c.info ? `<p class="kb-child__info">${h.esc(c.info)}</p>` : ''}
      ${born ? `<p class="kb-child__born">Lahir ${h.esc(h.date(c.born))}${bornTime ? ` · Pukul ${h.esc(t(c.born))}` : ''}</p>` : ''}
      ${parents.length ? `<div class="kb-child__parents"><small>Putra dari</small><p>${parents.join('<span>&amp;</span>')}</p></div>` : ''}
      ${c.meaning ? `<div class="kb-child__mean"><small>Arti Nama</small><p>${h.esc(c.meaning)}</p></div>` : ''}
    </article>
  </section>

  ${d.quote || (d.couplephoto && d.couplephoto !== d.cover) ? `
  <!-- 2. Doa & foto keluarga -->
  <section class="kb-sec kb-pray">
    ${LANTERN('kb-lamp--q')}
    ${head('', 'Untaian Doa', 'Doa untuk Ananda')}
    ${d.couplephoto && d.couplephoto !== d.cover ? `<div class="kb-family" data-reveal>${h.img(d.couplephoto, 'Foto keluarga')}</div>` : ''}
    ${d.quote ? `
    <figure class="kb-quote" data-reveal>
      <blockquote>${h.esc(d.quote)}</blockquote>${d.quoteSource ? `<figcaption>${h.esc(d.quoteSource)}</figcaption>` : ''}
    </figure>` : ''}
    <p class="kb-amin" data-reveal>Semoga ${h.esc(nick)} tumbuh menjadi anak yang saleh, sehat, dan berbakti.</p>
  </section>` : ''}

  <!-- 3. Acara, lokasi & hitung mundur -->
  <section class="kb-sec kb-events">
    ${head('events', 'Waktu &amp; Tempat', 'Rangkaian Acara')}
    <p class="kb-lead kb-lead--light" data-reveal>Kami mengundang Bapak/Ibu/Saudara/i untuk hadir dan memberikan doa restu bagi ${h.esc(nick)} pada:</p>
    ${d.events.map(event).join('')}
    ${e0.start ? `<div class="kb-count-wrap" data-reveal><small data-shot="countdown">Menuju Hari Bahagia</small><div class="kb-count" data-countdown="${h.esc(e0.start)}">${cell('d', 'Hari')}${cell('h', 'Jam')}${cell('m', 'Menit')}${cell('s', 'Detik')}</div></div>` : ''}
  </section>

  ${d.dishes.length ? `
  <section class="kb-sec kb-menu">
    ${head('', 'Jamuan', 'Hidangan Tasyakuran')}
    <article class="kb-dishes" data-reveal>
      <ul>${d.dishes.map((x) => `<li><span>${h.esc(x)}</span></li>`).join('')}</ul>
      <p>Mari bersantap bersama sebagai wujud syukur kepada Allah SWT.</p>
    </article>
  </section>` : ''}

  ${d.story.length ? `
  <section class="kb-sec kb-ice">
    ${head('story', 'Kisah Si Jagoan', `Perjalanan ${h.esc(nick)}`)}
    <ol class="kb-story">${d.story.map((s) => `
      <li data-reveal><small>${h.esc(s.date)}</small><h3>${h.esc(s.title)}</h3><p>${h.esc(s.text)}</p></li>`).join('')}
    </ol>
  </section>` : ''}

  ${d.gallery.length ? `
  <section class="kb-sec">
    ${head('gallery', 'Galeri', `Momen ${h.esc(nick)}`)}
    <div class="kb-gallery">${d.gallery.map((u, i) => `
      <button class="kb-shot" data-reveal data-zoom="${h.esc(u)}" aria-label="Perbesar foto ${i + 1}">${h.img(u, 'Foto ' + (i + 1))}</button>`).join('')}
    </div>
  </section>` : ''}

  <section class="kb-sec kb-ice" id="kb-rsvp">
    ${head('rsvp', 'Kehadiran', 'Konfirmasi Kehadiran')}
    <form class="kb-form" data-rsvp data-reveal>
      <label>Nama<input name="nama" maxlength="60" required autocomplete="name"></label>
      <fieldset class="kb-choice"><legend>Kehadiran</legend>
        <label><input type="radio" name="hadir" value="Hadir" checked><span>Hadir</span></label>
        <label><input type="radio" name="hadir" value="Tidak Hadir"><span>Tidak Hadir</span></label>
        <label><input type="radio" name="hadir" value="Masih Ragu"><span>Ragu</span></label>
      </fieldset>
      <label>Jumlah Tamu<select name="jumlah"><option>1</option><option>2</option><option>3</option><option>4</option><option>5</option></select></label>
      <label>Doa &amp; Ucapan<textarea name="ucapan" rows="3" maxlength="500" placeholder="Tuliskan doa terbaik untuk ${h.esc(nick)}"></textarea></label>
      <button type="submit" class="kb-btn kb-btn--solid">${I.send}<span>Kirim</span></button>
      <p class="kb-form__done" data-rsvp-done hidden>Jazakumullah khairan atas konfirmasi dan doanya.</p>
    </form>
  </section>

  ${d.gifts.length || d.giftAddress ? `
  <section class="kb-sec kb-gifts">
    ${head('gift', 'Tanda Kasih', 'Kado untuk Si Jagoan')}
    <p class="kb-lead kb-lead--light" data-reveal>Doa Anda adalah hadiah terindah bagi ${h.esc(nick)}. Bila berkenan memberi tanda kasih, dapat melalui:</p>
    ${d.gifts.map((x) => `
      <article class="kb-gift" data-reveal>
        <span class="kb-gift__ico" aria-hidden="true">${I.gift}</span>
        <div><small>${h.esc(x.bank)}</small><b>${h.esc(x.number)}</b>${x.name ? `<span>a.n. ${h.esc(x.name)}</span>` : ''}</div>
        <button type="button" class="kb-btn kb-btn--copy" data-copy="${h.esc(x.number)}">Salin</button>
      </article>`).join('')}
    ${d.giftAddress ? `
      <article class="kb-gift" data-reveal>
        <span class="kb-gift__ico" aria-hidden="true">${I.pin}</span>
        <div><small>Kirim Kado</small><span>${h.esc(d.giftAddress)}</span></div>
        <button type="button" class="kb-btn kb-btn--copy" data-copy="${h.esc(d.giftAddress)}">Salin</button>
      </article>` : ''}
  </section>` : ''}

  <section class="kb-sec">
    ${head('wishes', 'Doa Tamu', 'Doa &amp; Ucapan')}
    <div class="kb-wishes" data-wishes></div>
  </section>

  <footer class="kb-footer">
    ${LANTERN('kb-lamp--f1')}${LANTERN('kb-lamp--f2')}
    <p class="kb-closing" data-reveal>Merupakan kebahagiaan dan kehormatan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir dan memberikan doa restu untuk ${h.esc(nick)}.</p>
    <p class="kb-footer__jzk">Jazakumullah khairan katsiran</p>
    <p class="kb-footer__salam">Wassalamu'alaikum Warahmatullahi Wabarakatuh</p>
    <small>Kami yang berbahagia</small>
    <p class="kb-footer__host">${parentsShort ? `Keluarga ${parentsShort}` : 'Keluarga Besar'}</p>
    ${d.photoCredit ? `<small class="kb-footer__fine">Foto: ${h.esc(d.photoCredit)}</small>` : ''}
    ${h.brand ? `<small class="kb-footer__fine">Undangan digital oleh ${h.esc(h.brand)}</small>` : ''}
    ${SKY('kb-sky--foot')}
  </footer>
</main>

<div class="kb-lightbox" hidden><button class="kb-lightbox__close" aria-label="Tutup">×</button><img alt=""></div>
<button class="kb-music" data-music aria-label="Putar/hentikan musik">${I.note}</button>`;
    },

    renderWish(w, h) {
      return `<article class="kb-wish"><header><b>${h.esc(w.nama)}</b>${w.kehadiran ? `<span>${h.esc(w.kehadiran)}</span>` : ''}</header><p>${h.esc(w.ucapan)}</p></article>`;
    },

    mount(root) {
      const lb = root.querySelector('.kb-lightbox'), img = lb.querySelector('img');
      const close = () => { lb.hidden = true; img.src = ''; };
      root.querySelectorAll('[data-zoom]').forEach((b) => b.addEventListener('click', () => { if (!b.dataset.zoom) return; img.src = b.dataset.zoom; lb.hidden = false; }));
      lb.addEventListener('click', close);
      document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
    },

    onOpen(root) {
      // roset ubin berputar & melebar, siluet kubah naik, bulan sabit bercahaya → layar memutih lembut
      const cover = root.querySelector('#cover');
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) { cover.classList.add('is-gone'); return Promise.resolve(); }
      cover.classList.add('is-opening');
      return new Promise((ok) => {
        setTimeout(() => cover.classList.add('is-entering'), 1200);
        setTimeout(() => { if (!document.body.classList.contains('u-slide')) cover.classList.add('is-gone'); ok(); }, 2100);
      });
    },
  };
})();
