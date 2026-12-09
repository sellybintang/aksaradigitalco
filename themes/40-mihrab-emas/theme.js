/* Tema 40 — Mihrab Emas (Aqiqah & Kelahiran)
 * Islami yang anggun: hijau zamrud, krem gading & mint lembut dengan garis emas tipis.
 * Motif utama = lengkung mihrab runcing; pola bintang delapan (geometri orisinal); lentera gantung bercahaya.
 * Sampul = mihrab dengan dua daun pintu berpola bintang. "Buka Undangan": pintu terbuka keluar,
 * cahaya lembut memancar dari dalam, lentera berayun, lalu tamu masuk ke halaman sambutan.
 *
 * Kolom Sheets (sama dengan tema aqiqah lain):
 *   anak_nama · anak_panggilan · anak_lahir ("2027-01-10 04:30") · anak_keterangan · anak_arti · anak_foto
 *   pria_* = Ayah · wanita_* = Ibu (boleh kosong) · foto_sampul = foto bayi · foto_berdua = foto keluarga
 *   akad_* = acara utama (bawaan "Tasyakuran Aqiqah") · resepsi_* = acara kedua (bawaan "Ramah Tamah")
 *   kutipan = doa untuk si kecil · cerita · galeri · jamuan · rekening / alamat_kado (opsional)
 */
(function () {
  const svg = (p, vb = '0 0 24 24') => `<svg viewBox="${vb}" aria-hidden="true">${p}</svg>`;
  const I = {
    pin: svg('<path d="M12 21s-6.5-6.2-6.5-11a6.5 6.5 0 0 1 13 0c0 4.8-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.3"/>'),
    cal: svg('<rect x="3.5" y="5" width="17" height="15" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/>'),
    send: svg('<path d="M4 12l16-8-6 16-3-6z"/><path d="M11 14l9-10"/>'),
    door: svg('<path d="M5 21V10c0-4 3-7 7-8 4 1 7 4 7 8v11z"/><path d="M12 2.5V21M9.5 13h.01M14.5 13h.01"/>'),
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

  // Lengkung mihrab runcing, lebar 100 satuan, tinggi h. o = jarak garis ke luar (untuk bingkai berlapis).
  const arch = (h, o = 0) => `M${-o} ${h}V56C${-o} ${28 - o} ${22 - o * 0.7} ${12 - o * 1.1} 50 ${-o * 1.25}C${78 + o * 0.7} ${12 - o * 1.1} ${100 + o} ${28 - o} ${100 + o} 56V${h}`;
  // versi 0..1 untuk clipPath objectBoundingBox
  const archBox = (h) => `M0 1V${56 / h}C0 ${28 / h} .22 ${12 / h} .5 0C.78 ${12 / h} 1 ${28 / h} 1 ${56 / h}V1Z`;

  // definisi bersama: pola bintang delapan, gradasi cahaya & kaca lentera, potongan lengkung
  const DEFS = `<svg class="me-defs" width="0" height="0" aria-hidden="true" focusable="false"><defs>
    <pattern id="me-star" width="20" height="20" patternUnits="userSpaceOnUse" patternTransform="scale(.62)">
      <g fill="none" stroke="#d9b968" stroke-width=".8">
        <path d="M4 4h12v12H4z"/><path d="M10 1.5l8.5 8.5-8.5 8.5-8.5-8.5z"/>
        <path d="M10 0v1.5M10 18.5V20M0 10h1.5M18.5 10H20"/>
      </g>
    </pattern>
    <radialGradient id="me-glass" cx="50%" cy="45%" r="60%"><stop offset="0" stop-color="#fff8dc"/><stop offset=".55" stop-color="#f4cf78"/><stop offset="1" stop-color="#c58d2f"/></radialGradient>
    <linearGradient id="me-goldg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ecd598"/><stop offset="1" stop-color="#b98d3c"/></linearGradient>
    <clipPath id="me-clip160" clipPathUnits="objectBoundingBox"><path d="${archBox(160)}"/></clipPath>
    <clipPath id="me-clip130" clipPathUnits="objectBoundingBox"><path d="${archBox(130)}"/></clipPath>
  </defs></svg>`;

  // bingkai emas berlapis di sekeliling lengkung (viewBox lebih lebar dari lengkungnya)
  const FRAME = (h, cls) => `<svg class="me-frame ${cls || ''}" viewBox="-12 -18 124 ${h + 18}" preserveAspectRatio="none" aria-hidden="true">
    <path class="me-frame__o" d="${arch(h, 8)}"/><path class="me-frame__i" d="${arch(h, 3.5)}"/>
    <path class="me-frame__f" d="M50 -17.5l2.2 3.3 3.3 2.2-3.3 2.2-2.2 3.3-2.2-3.3-3.3-2.2 3.3-2.2z"/>
    <circle class="me-frame__d" cx="-8" cy="57" r="1.6"/><circle class="me-frame__d" cx="108" cy="57" r="1.6"/>
  </svg>`;

  // daun pintu mihrab (kiri/kanan) berpola bintang delapan
  const DOOR = (side) => {
    const flip = side === 'r' ? ' transform="translate(50 0) scale(-1 1)"' : '';
    return `<div class="me-door me-door--${side}"><svg viewBox="0 0 50 160" preserveAspectRatio="none" aria-hidden="true"><g${flip}>
      <path class="me-door__base" d="M0 160V56C0 28 22 12 50 0V160Z"/>
      <path class="me-door__pat" d="M7 152V60C7 38 24 24 44 14V152Z"/>
      <path class="me-door__line" d="M7 152V60C7 38 24 24 44 14V152Z"/>
      <path class="me-door__line" d="M12 146V104h28v42zM12 98V64c0-16 13-28 28-38v72z"/>
      <path class="me-door__edge" d="M0 160V56C0 28 22 12 50 0V160"/>
      <circle class="me-door__knob" cx="44.5" cy="101" r="1.9"/>
    </g></svg></div>`;
  };

  // lentera gantung (kaca bercahaya, rangka emas)
  const LANTERN = (cls) => `<span class="me-lamp ${cls}" aria-hidden="true"><i class="me-lamp__chain"></i>${svg(`
    <circle class="me-lamp__ring" cx="20" cy="3.5" r="2.6"/>
    <path class="me-lamp__metal" d="M11 15l9-9 9 9z"/><path class="me-lamp__metal" d="M9.5 15h21v3h-21z"/>
    <path class="me-lamp__glass" d="M10 18h20l3.2 22-5 22H11.8l-5-22z"/>
    <path class="me-lamp__rib" d="M15.5 18l-2.3 44M24.5 18l2.3 44M20 18v44M7.2 40h25.6"/>
    <path class="me-lamp__metal" d="M11 62h18v3H11z"/><path class="me-lamp__metal" d="M13 65h14l-7 10z"/>
    <path class="me-lamp__rib" d="M20 75v7"/><circle class="me-lamp__ring" cx="20" cy="84" r="1.8"/>`, '0 0 40 88')}</span>`;

  // ilustrasi si kecil (bila tanpa foto): bayi berbedung tidur di ayunan bulan sabit, bintang-bintang kecil
  const STAR8 = (x, y, r) => { const a = r * 0.42; return `<path class="me-bb__star" d="M${x} ${y - r}l${a} ${r - a}l${r - a} ${a}l${-(r - a)} ${a}l${-a} ${r - a}l${-a} ${-(r - a)}l${-(r - a)} ${-a}l${r - a} ${-a}z"/>`; };
  const BABY = `<svg class="me-bb" viewBox="0 0 200 200" aria-hidden="true">
    <path class="me-bb__cord" d="M100 26L42 112M100 26l58 86"/>
    ${STAR8(100, 22, 7)}
    <g class="me-bb__swing">
      <path class="me-bb__moon" d="M34 108c6 40 36 62 66 62s60-22 66-62c-12 22-36 36-66 36s-54-14-66-36z"/>
      <path class="me-bb__blanket" d="M58 120c10-22 36-30 60-28 18 1 32 8 38 18-8 14-30 22-56 22-20 0-36-4-42-12z"/>
      <path class="me-bb__fold" d="M92 100c8 8 10 20 6 30M118 96c-4 10-2 22 6 30"/>
      <circle class="me-bb__head" cx="62" cy="106" r="17"/>
      <path class="me-bb__cap" d="M45 104c0-12 8-20 18-20 9 0 16 6 17 14-10-4-23-2-35 6z"/>
      <path class="me-bb__eye" d="M54 109q3 3 6 0M66 109q3 3 6 0"/>
      <circle class="me-bb__cheek" cx="55" cy="115" r="2.6"/><circle class="me-bb__cheek" cx="73" cy="115" r="2.6"/>
    </g>
    ${STAR8(34, 46, 5)}${STAR8(166, 52, 6)}${STAR8(150, 22, 3.5)}${STAR8(52, 20, 3)}
    <circle class="me-bb__dot" cx="176" cy="88" r="1.6"/><circle class="me-bb__dot" cx="22" cy="80" r="1.4"/>
  </svg>`;

  // pembatas garis emas dengan bintang delapan kecil di tengah
  const ORN = `<svg class="me-orn" viewBox="0 0 200 20" aria-hidden="true"><path d="M8 10h70M122 10h70"/><path d="M100 1.5l3 5.5 5.5 3-5.5 3-3 5.5-3-5.5-5.5-3 5.5-3z"/><path d="M86 10l4-3 4 3-4 3zM106 10l4-3 4 3-4 3z"/></svg>`;

  window.UndanganTheme = {
    render(d, h) {
      const g = d.groom, b = d.bride, c = d.child, e0 = d.events[0] || {};
      const title = (e) => (!e.title || e.title === 'Akad Nikah' ? 'Tasyakuran Aqiqah' : e.title === 'Resepsi' ? 'Ramah Tamah' : e.title);
      const t = (s) => h.time(s).replace(':', '.');
      const dt0 = h.parseDate(e0.start);
      const name = c.name || c.nick || 'Si Kecil';
      // putra / putri dari keterangan anak
      const kind = /putri|perempuan/i.test(c.info) ? 'Putri' : /putra|laki/i.test(c.info) ? 'Putra' : '';
      const born = h.parseDate(c.born), bornTime = /\d{1,2}[:.]\d{2}/.test(c.born || '');
      const parents = [g.name ? `Bapak ${h.esc(g.name)}` : '', b.name ? `Ibu ${h.esc(b.name)}` : ''].filter(Boolean);
      const parentsShort = [g.nick ? `Bp. ${h.esc(g.nick)}` : '', b.nick ? `Ibu ${h.esc(b.nick)}` : ''].filter(Boolean).join(' &amp; ');
      const head = (shot, label, text) => `<header class="me-head"><small${shot ? ` data-shot="${shot}"` : ''}>${label}</small><h2>${text}</h2>${ORN}</header>`;
      const photo = c.photo || d.cover;

      const parent = (p, role) => p.name ? `
        <div class="me-parent">
          ${p.photo ? `<div class="me-parent__photo">${h.img(p.photo, p.name)}</div>` : ''}
          <small>${role}</small><h3>${h.esc(p.name)}</h3>
          ${p.ig ? `<a href="https://instagram.com/${h.esc(p.ig)}" target="_blank" rel="noopener">@${h.esc(p.ig)}</a>` : ''}
        </div>` : '';

      const event = (e) => {
        const dt = h.parseDate(e.start), note = badda(dt);
        return `
        <article class="me-event" data-reveal>
          <span class="me-event__star" aria-hidden="true">${svg('<path d="M12 2l2.9 4.1L20 7l-1 5 1 5-5.1.9L12 22l-2.9-4.1L4 17l1-5-1-5 5.1-.9z"/><circle cx="12" cy="12" r="3"/>')}</span>
          <h3>${h.esc(title(e))}</h3>
          <p class="me-event__day">${h.esc(h.date(e.start).split(',')[0])}</p>
          <div class="me-event__date"><b>${dt ? dt.getDate() : ''}</b><span>${h.esc(h.date(e.start).replace(/^[^,]+,\s*\d+\s*/, ''))}</span></div>
          <p class="me-event__time">Pukul ${h.esc(t(e.start))}${e.end ? '–' + h.esc(t(e.end)) : ' – selesai'} ${h.esc(e.tz || 'WIB')}</p>
          ${note ? `<span class="me-event__badda">${note}</span>` : ''}
          <div class="me-event__place"><b>${h.esc(e.place)}</b>${e.address ? `<span>${h.esc(e.address)}</span>` : ''}</div>
          <div class="me-event__btns">
            ${e.maps || e.place || e.address ? `<a class="me-btn me-btn--line" href="${h.esc(h.mapsUrl(e))}" target="_blank" rel="noopener">${I.pin}<span>Denah Lokasi</span></a>` : ''}
            <a class="me-btn me-btn--line" href="${h.esc(h.calendarUrl({ ...e, title: title(e) }, d))}" target="_blank" rel="noopener">${I.cal}<span>Simpan Tanggal</span></a>
          </div>
        </article>`;
      };

      const cell = (k, label) => `<div><span data-cd="${k}">00</span><small>${label}</small></div>`;

      return `${DEFS}
<!-- Sampul: mihrab dengan dua daun pintu berpola bintang, lentera di kiri-kanan, nama si kecil & nama tamu. -->
<section class="me-cover" id="cover">
  ${LANTERN('me-lamp--l')}${LANTERN('me-lamp--r')}${LANTERN('me-lamp--l2')}${LANTERN('me-lamp--r2')}
  <div class="me-c-top">
    <small>Undangan</small>
    <h1>Tasyakuran <em>Aqiqah</em></h1>
  </div>
  <div class="me-mihrab">
    <div class="me-arch">
      <div class="me-arch__in">
        ${d.cover ? `<div class="me-arch__photo">${h.img(d.cover, '')}</div>` : ''}
        <span class="me-arch__rays" aria-hidden="true"></span>
        ${d.cover ? '' : `<svg class="me-arch__moon" viewBox="0 0 60 60" aria-hidden="true"><path d="M38 10a22 22 0 1 0 14 36A18 18 0 1 1 38 10z"/>${STAR8(44, 24, 6)}</svg>`}
      </div>
      ${DOOR('l')}${DOOR('r')}
      ${FRAME(160)}
    </div>
  </div>
  <div class="me-c-name">
    <small>${kind ? `${kind} kami tercinta` : 'Buah hati kami'}</small>
    <p>${h.esc(name)}</p>
  </div>
  <div class="me-guest"><small>Kepada Yth.</small><b>${h.esc(h.guest || 'Bapak/Ibu/Saudara/i')}</b></div>
  ${dt0 ? `<p class="me-c-date">${h.esc(h.date(e0.start))}</p>` : ''}
  <div class="me-c-actions">
    <button type="button" class="me-btn me-btn--gold" data-open>${I.door}<span>Buka Undangan</span></button>
  </div>
</section>

<main id="main">
  <!-- 1. Bismillah, salam & kartu kelahiran -->
  <section class="me-sec me-hello" data-shot="couple">
    <p class="me-bismillah" lang="ar" dir="rtl" data-reveal>بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</p>
    <p class="me-salam" data-reveal>Assalamu'alaikum Warahmatullahi Wabarakatuh</p>
    <p class="me-lead" data-reveal>Dengan memohon rahmat dan ridha Allah SWT, dengan penuh rasa syukur kami mengabarkan kelahiran ${kind ? kind.toLowerCase() : 'buah hati'} kami:</p>
    <article class="me-baby" data-reveal>
      <div class="me-baby__frame">
        <div class="me-baby__pic">${photo ? h.img(photo, 'Foto ' + name) : BABY}</div>
        ${FRAME(130, 'me-frame--baby')}
      </div>
      <small>Telah lahir dengan selamat</small>
      <h2 class="me-baby__name">${h.esc(name)}</h2>
      ${born ? `<p class="me-baby__born">${h.esc(h.date(c.born))}${bornTime ? `<span>Pukul ${h.esc(t(c.born))} ${h.esc(d.tz || 'WIB')}</span>` : ''}</p>` : ''}
      ${c.info ? `<p class="me-baby__info">${h.esc(c.info)}</p>` : ''}
      ${c.meaning ? `<div class="me-baby__mean"><small>Arti Nama</small><p>${h.esc(c.meaning)}</p></div>` : ''}
    </article>
  </section>

  ${parents.length || d.quote ? `
  <!-- 2. Orang tua & doa untuk si kecil -->
  <section class="me-sec me-family">
    ${parents.length ? `
    ${head('', 'Dengan Penuh Syukur', `${kind || 'Buah Hati'} dari`)}
    ${d.couplephoto && d.couplephoto !== d.cover ? `<div class="me-family__photo" data-reveal>${h.img(d.couplephoto, 'Foto keluarga')}</div>` : ''}
    <article class="me-parents" data-reveal>
      ${parent(g, 'Ayah')}
      ${g.name && b.name ? '<span class="me-parents__amp" aria-hidden="true">&amp;</span>' : ''}
      ${parent(b, 'Ibu')}
    </article>` : ''}
    ${d.quote ? `
    <figure class="me-quote" data-reveal>
      <small>Doa untuk Si Kecil</small>
      <blockquote>${h.esc(d.quote)}</blockquote>${d.quoteSource ? `<figcaption>${h.esc(d.quoteSource)}</figcaption>` : ''}
    </figure>` : ''}
  </section>` : ''}

  <!-- 3. Acara, lokasi & hitung mundur -->
  <section class="me-sec me-events">
    ${head('events', 'Waktu &amp; Tempat', 'Rangkaian Acara')}
    <p class="me-lead me-lead--light" data-reveal>Kami mengundang Bapak/Ibu/Saudara/i untuk hadir dan mendoakan ${h.esc(c.nick || name)} pada:</p>
    ${d.events.map(event).join('')}
    ${e0.start ? `<div class="me-count" data-shot="countdown" data-countdown="${h.esc(e0.start)}" data-reveal>${cell('d', 'Hari')}${cell('h', 'Jam')}${cell('m', 'Menit')}${cell('s', 'Detik')}</div>` : ''}
  </section>

  ${d.dishes.length ? `
  <section class="me-sec me-menu">
    ${head('', 'Jamuan', 'Hidangan Aqiqah')}
    <article class="me-dishes" data-reveal>
      <ul>${d.dishes.map((x) => `<li><span>${h.esc(x)}</span></li>`).join('')}</ul>
      <p>Mari bersantap bersama sebagai wujud syukur atas karunia Allah SWT.</p>
    </article>
  </section>` : ''}

  ${d.story.length ? `
  <section class="me-sec me-mint">
    ${head('story', 'Kisah Kecil', 'Menanti Buah Hati')}
    <ol class="me-story">${d.story.map((s) => `
      <li data-reveal><small>${h.esc(s.date)}</small><h3>${h.esc(s.title)}</h3><p>${h.esc(s.text)}</p></li>`).join('')}
    </ol>
  </section>` : ''}

  ${d.gallery.length ? `
  <section class="me-sec">
    ${head('gallery', 'Galeri', 'Momen Si Kecil')}
    <div class="me-gallery">${d.gallery.map((u, i) => `
      <button class="me-shot" data-reveal data-zoom="${h.esc(u)}" aria-label="Perbesar foto ${i + 1}">${h.img(u, 'Foto ' + (i + 1))}</button>`).join('')}
    </div>
  </section>` : ''}

  <section class="me-sec me-mint" id="me-rsvp">
    ${head('rsvp', 'Kehadiran', 'Konfirmasi Kehadiran')}
    <form class="me-form" data-rsvp data-reveal>
      <label>Nama<input name="nama" maxlength="60" required autocomplete="name"></label>
      <fieldset class="me-choice"><legend>Kehadiran</legend>
        <label><input type="radio" name="hadir" value="Hadir" checked><span>Hadir</span></label>
        <label><input type="radio" name="hadir" value="Tidak Hadir"><span>Tidak Hadir</span></label>
        <label><input type="radio" name="hadir" value="Masih Ragu"><span>Ragu</span></label>
      </fieldset>
      <label>Jumlah Tamu<select name="jumlah"><option>1</option><option>2</option><option>3</option><option>4</option><option>5</option></select></label>
      <label>Doa &amp; Ucapan<textarea name="ucapan" rows="3" maxlength="500" placeholder="Tuliskan doa terbaik untuk si kecil"></textarea></label>
      <button type="submit" class="me-btn me-btn--solid">${I.send}<span>Kirim</span></button>
      <p class="me-form__done" data-rsvp-done hidden>Jazakumullah khairan atas konfirmasi dan doanya.</p>
    </form>
  </section>

  ${d.gifts.length || d.giftAddress ? `
  <section class="me-sec me-gifts">
    ${head('gift', 'Tanda Kasih', 'Kado untuk Si Kecil')}
    <p class="me-lead me-lead--light" data-reveal>Doa Anda adalah hadiah terindah bagi kami. Bila berkenan memberi tanda kasih, dapat melalui:</p>
    ${d.gifts.map((x) => `
      <article class="me-gift" data-reveal>
        <span class="me-gift__ico" aria-hidden="true">${I.gift}</span>
        <div><small>${h.esc(x.bank)}</small><b>${h.esc(x.number)}</b>${x.name ? `<span>a.n. ${h.esc(x.name)}</span>` : ''}</div>
        <button type="button" class="me-btn me-btn--copy" data-copy="${h.esc(x.number)}">Salin</button>
      </article>`).join('')}
    ${d.giftAddress ? `
      <article class="me-gift" data-reveal>
        <span class="me-gift__ico" aria-hidden="true">${I.pin}</span>
        <div><small>Kirim Kado</small><span>${h.esc(d.giftAddress)}</span></div>
        <button type="button" class="me-btn me-btn--copy" data-copy="${h.esc(d.giftAddress)}">Salin</button>
      </article>` : ''}
  </section>` : ''}

  <section class="me-sec">
    ${head('wishes', 'Doa Tamu', 'Doa &amp; Ucapan')}
    <div class="me-wishes" data-wishes></div>
  </section>

  <footer class="me-footer">
    <div class="me-footer__arch" aria-hidden="true">
      ${LANTERN('me-lamp--f')}
      ${FRAME(130, 'me-frame--foot')}
    </div>
    <p class="me-closing" data-reveal>Merupakan kebahagiaan dan kehormatan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir dan memberikan doa restu untuk ${h.esc(c.nick || name)}.</p>
    <p class="me-footer__jzk">Jazakumullah khairan katsiran</p>
    <p class="me-footer__salam">Wassalamu'alaikum Warahmatullahi Wabarakatuh</p>
    <small>Kami yang berbahagia</small>
    <p class="me-footer__host">${parentsShort ? `Keluarga ${parentsShort}` : 'Keluarga Besar'}</p>
    ${d.photoCredit ? `<small class="me-footer__fine">Foto: ${h.esc(d.photoCredit)}</small>` : ''}
    ${h.brand ? `<small class="me-footer__fine">Undangan digital oleh ${h.esc(h.brand)}</small>` : ''}
  </footer>
</main>

<div class="me-lightbox" hidden><button class="me-lightbox__close" aria-label="Tutup">×</button><img alt=""></div>
<button class="me-music" data-music aria-label="Putar/hentikan musik">${I.note}</button>`;
    },

    renderWish(w, h) {
      return `<article class="me-wish"><header><b>${h.esc(w.nama)}</b>${w.kehadiran ? `<span>${h.esc(w.kehadiran)}</span>` : ''}</header><p>${h.esc(w.ucapan)}</p></article>`;
    },

    mount(root) {
      const lb = root.querySelector('.me-lightbox'), img = lb.querySelector('img');
      const close = () => { lb.hidden = true; img.src = ''; };
      root.querySelectorAll('[data-zoom]').forEach((b) => b.addEventListener('click', () => { if (!b.dataset.zoom) return; img.src = b.dataset.zoom; lb.hidden = false; }));
      lb.addEventListener('click', close);
      document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
    },

    onOpen(root) {
      // pintu mihrab terbuka keluar → cahaya lembut dari dalam, lentera berayun → masuk melewati lengkung
      const cover = root.querySelector('#cover');
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) { cover.classList.add('is-gone'); return Promise.resolve(); }
      cover.classList.add('is-opening');
      return new Promise((ok) => {
        setTimeout(() => cover.classList.add('is-entering'), 1150);
        setTimeout(() => { if (!document.body.classList.contains('u-slide')) cover.classList.add('is-gone'); ok(); }, 2150);
      });
    },
  };
})();
