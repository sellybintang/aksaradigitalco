/* Tema 39 — Domba Kecil (Aqiqah & Kelahiran)
 * Ceria ala buku cerita: domba-domba kecil berbulu lembut di bukit hijau, pagar kayu, matahari tersenyum & awan.
 * Palet hijau daun, kuning mentega, krem & cokelat hangat. Semua ilustrasi digambar langsung (SVG/CSS) di sini.
 * Sampul = padang rumput dengan gerbang pagar kayu. "Buka Undangan": seekor domba kecil melompat-lompat
 * menuju gerbang, gerbang kayu berayun terbuka, domba masuk, lalu kamera menembus gerbang ke halaman 1.
 *
 * Kolom Sheets (lihat README.md):
 *   anak_* = si kecil (nama, panggilan, lahir, keterangan, arti, foto) · pria_* = Ayah · wanita_* = Ibu
 *   foto_sampul = foto bayi di matahari sampul (opsional) · foto_berdua = foto keluarga (opsional)
 *   akad_* = acara utama (bawaan "Tasyakuran Aqiqah") · resepsi_* = acara kedua (bawaan "Ramah Tamah")
 *   kutipan = doa untuk anak · cerita · galeri · jamuan · rekening / alamat_kado (opsional → Kado untuk Si Kecil)
 */
(function () {
  const svg = (p, vb = '0 0 24 24') => `<svg viewBox="${vb}" aria-hidden="true">${p}</svg>`;
  const I = {
    pin: svg('<path d="M12 21s-6.5-6.2-6.5-11a6.5 6.5 0 0 1 13 0c0 4.8-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.3"/>'),
    cal: svg('<rect x="3.5" y="5" width="17" height="15" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/>'),
    clock: svg('<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>'),
    send: svg('<path d="M4 12l16-8-6 16-3-6z"/><path d="M11 14l9-10"/>'),
    heart: svg('<path d="M12 20s-7-4.3-9-8.7C1.6 8 3.6 4.8 7 4.8c2 0 3.5 1.1 5 3 1.5-1.9 3-3 5-3 3.4 0 5.4 3.2 4 6.5-2 4.4-9 8.7-9 8.7z"/>'),
    gift: svg('<rect x="3.5" y="9" width="17" height="11" rx="1.5"/><path d="M2.5 9h19M12 9v11M12 9S10.5 4 7.8 4.6C5.4 5.2 7 9 12 9zm0 0s1.5-5 4.2-4.4C18.6 5.2 17 9 12 9z"/>'),
    note: svg('<path fill="currentColor" stroke="none" d="M12 3v10.55A4 4 0 1 0 14 17V7h4V3z"/>'),
  };

  // Domba kecil orisinal: bulu awan (lingkaran bergaris tepi cokelat), wajah krem, telinga merah muda, pipi merona.
  const WOOL = [[34, 62, 15], [44, 44, 17], [64, 36, 19], [86, 36, 18], [104, 46, 16], [110, 64, 14], [96, 78, 16], [74, 82, 17], [52, 80, 16], [72, 60, 26]];
  const TUFT = [[114, 37, 7], [122, 33, 8], [130, 37, 7]];
  const circles = (list, add, fill) => list.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r + add}" fill="${fill}"/>`).join('');
  const DEFS = `<svg class="dk-defs" width="0" height="0" aria-hidden="true" focusable="false"><defs>
    <symbol id="dk-lamb" viewBox="8 10 148 94">
      <g fill="#5b3a22"><rect x="42" y="70" width="10" height="31" rx="5"/><rect x="58" y="72" width="10" height="30" rx="5"/><rect x="90" y="72" width="10" height="30" rx="5"/><rect x="106" y="70" width="10" height="31" rx="5"/></g>
      <circle cx="22" cy="58" r="11.5" fill="#7a5232"/><circle cx="22" cy="58" r="9" fill="#fffdf6"/>
      ${circles(WOOL, 3, '#7a5232')}${circles(WOOL, 0, '#fffdf6')}
      <path d="M48 62q4-5 8 0M78 50q4-5 8 0M64 72q4-5 8 0M92 64q4-5 8 0M58 48q4-5 8 0" fill="none" stroke="#eadfc8" stroke-width="2.2" stroke-linecap="round"/>
      <g stroke="#7a5232" stroke-width="2.5">
        <ellipse cx="104" cy="47" rx="11" ry="6" transform="rotate(-25 104 47)" fill="#e8c39a"/>
        <ellipse cx="140" cy="47" rx="11" ry="6" transform="rotate(25 140 47)" fill="#e8c39a"/>
      </g>
      <ellipse cx="103" cy="47.5" rx="6" ry="2.8" transform="rotate(-25 103 47.5)" fill="#f4a7a0"/>
      <ellipse cx="141" cy="47.5" rx="6" ry="2.8" transform="rotate(25 141 47.5)" fill="#f4a7a0"/>
      <ellipse cx="122" cy="53" rx="17" ry="16" fill="#f3dcbc" stroke="#7a5232" stroke-width="2.5"/>
      ${circles(TUFT, 2.5, '#7a5232')}${circles(TUFT, 0, '#fffdf6')}
      <circle cx="115" cy="53" r="2.8" fill="#3b2a1e"/><circle cx="129" cy="53" r="2.8" fill="#3b2a1e"/>
      <circle cx="116" cy="52" r=".9" fill="#fff"/><circle cx="130" cy="52" r=".9" fill="#fff"/>
      <ellipse cx="110" cy="60" rx="4" ry="2.6" fill="#f4a7a0" opacity=".85"/><ellipse cx="134" cy="60" rx="4" ry="2.6" fill="#f4a7a0" opacity=".85"/>
      <ellipse cx="122" cy="58.5" rx="2.2" ry="1.5" fill="#a86f4a"/>
      <path d="M118.5 61.5q3.5 3.2 7 0" fill="none" stroke="#5b3a22" stroke-width="2" stroke-linecap="round"/>
    </symbol>
    <symbol id="dk-cloud" viewBox="0 0 100 50"><path d="M20 44h62a15 15 0 0 0 0-30 18 18 0 0 0-33-6A15 15 0 0 0 22 22a11 11 0 0 0-2 22z" fill="#fff"/></symbol>
    <symbol id="dk-flower" viewBox="0 0 20 20"><g fill="#fff8e6"><circle cx="10" cy="4.5" r="4"/><circle cx="15.5" cy="8.5" r="4"/><circle cx="13.4" cy="15" r="4"/><circle cx="6.6" cy="15" r="4"/><circle cx="4.5" cy="8.5" r="4"/></g><circle cx="10" cy="10" r="3.2" fill="#f9c74f"/></symbol>
  </defs></svg>`;
  const LAMB = (cls) => `<svg class="dk-lamb ${cls || ''}" viewBox="8 10 148 94" aria-hidden="true"><use href="#dk-lamb"/></svg>`;
  const CLOUD = (cls) => `<svg class="dk-cloud ${cls || ''}" viewBox="0 0 100 50" aria-hidden="true"><use href="#dk-cloud"/></svg>`;
  const FLOWER = (cls) => `<svg class="dk-flower ${cls || ''}" viewBox="0 0 20 20" aria-hidden="true"><use href="#dk-flower"/></svg>`;
  // matahari tersenyum (sinar berputar pelan)
  const RAYS = svg(Array.from({ length: 12 }, (_, i) => `<path d="M50 4v9" transform="rotate(${i * 30} 50 50)"/>`).join(''), '0 0 100 100');
  const SUNFACE = svg('<circle cx="50" cy="50" r="50" fill="#ffd95e"/><path d="M30 46q6-6 12 0M58 46q6-6 12 0" fill="none" stroke="#7a5232" stroke-width="4" stroke-linecap="round"/><ellipse cx="27" cy="60" rx="7" ry="4.5" fill="#f6a36f" opacity=".7"/><ellipse cx="73" cy="60" rx="7" ry="4.5" fill="#f6a36f" opacity=".7"/><path d="M40 62q10 10 20 0" fill="none" stroke="#7a5232" stroke-width="4" stroke-linecap="round"/>', '0 0 100 100');
  // daun gerbang pagar kayu (kanan = dicerminkan lewat CSS)
  const LEAF = svg('<path d="M0 22h60M0 58h60" stroke="#7a5232" stroke-width="10"/><path d="M0 22h60M0 58h60" stroke="#c98d55" stroke-width="6"/><path d="M5 64L55 18" stroke="#7a5232" stroke-width="9" stroke-linecap="round"/><path d="M5 64L55 18" stroke="#c98d55" stroke-width="5" stroke-linecap="round"/><g fill="#e0a86c" stroke="#7a5232" stroke-width="2.2" stroke-linejoin="round"><path d="M3 12l7-9 7 9v66H3z"/><path d="M22 12l7-9 7 9v66H22z"/><path d="M41 12l7-9 7 9v66H41z"/></g>', '0 0 60 80');
  const HILL_BACK = '<svg class="dk-hill dk-hill--back" viewBox="0 0 400 200" preserveAspectRatio="none" aria-hidden="true"><path d="M0 70C60 18 140 22 205 52S330 8 400 44V200H0z"/></svg>';
  const HILL_FRONT = '<svg class="dk-hill dk-hill--front" viewBox="0 0 400 200" preserveAspectRatio="none" aria-hidden="true"><path d="M0 64C80 22 170 34 236 58S352 30 400 52V200H0z"/></svg>';

  window.UndanganTheme = {
    render(d, h) {
      const c = d.child || {}, g = d.groom, b = d.bride, e0 = d.events[0] || {};
      const childName = c.name || 'Si Kecil';
      const rel = /putri/i.test(c.info) ? 'Putri' : /putra/i.test(c.info) ? 'Putra' : '';
      const parents = [g.name ? `Bapak ${h.esc(g.name)}` : '', b.name ? `Ibu ${h.esc(b.name)}` : ''].filter(Boolean).join(' &amp; ');
      const title = (e) => (!e.title || e.title === 'Akad Nikah' ? 'Tasyakuran Aqiqah' : e.title === 'Resepsi' ? 'Ramah Tamah' : e.title);
      const t = (s) => h.time(s).replace(':', '.');
      const dt0 = h.parseDate(e0.start);
      const born = h.parseDate(c.born);
      const bornTime = born && /\d{1,2}[:.]\d{2}/.test(c.born) ? t(c.born) : '';
      const info = String(c.info || '').split(/\s*[·•|]\s*/).filter(Boolean);
      const head = (shot, label, text) => `<header class="dk-head"><small${shot ? ` data-shot="${shot}"` : ''}>${label}</small><h2>${text}</h2></header>`;
      const babyPhoto = c.photo || d.cover;
      const babyArt = `<div class="dk-babyart" aria-hidden="true">${CLOUD('dk-babyart__cloud')}${LAMB('dk-babyart__lamb')}</div>`;

      const parent = (p, role) => p.name ? `
        <article class="dk-parent" data-reveal>
          ${p.photo ? `<div class="dk-parent__photo">${h.img(p.photo, p.name)}</div>` : `<span class="dk-parent__ini" aria-hidden="true">${h.esc(p.name.trim()[0] || '')}</span>`}
          <div><small>${role}</small><h3>${h.esc(p.name)}</h3>
          ${p.ig ? `<a href="https://instagram.com/${h.esc(p.ig)}" target="_blank" rel="noopener">@${h.esc(p.ig)}</a>` : ''}</div>
        </article>` : '';

      // kartu acara: papan kayu bergantung + kartu krem
      const event = (e) => {
        const dt = h.parseDate(e.start);
        return `
        <article class="dk-event" data-reveal>
          <div class="dk-event__board"><h3>${h.esc(title(e))}</h3></div>
          <div class="dk-event__date">
            <b>${dt ? dt.getDate() : ''}</b>
            <span>${h.esc(h.date(e.start).replace(/^\S+,?\s*\d+\s*/, '') || h.date(e.start))}</span>
          </div>
          <p class="dk-event__day">${h.esc(h.date(e.start).split(',')[0])} · Pukul ${h.esc(t(e.start))}${e.end ? '–' + h.esc(t(e.end)) : ' – selesai'} ${h.esc(e.tz || 'WIB')}</p>
          <div class="dk-event__place">${e.place ? `<b>${h.esc(e.place)}</b>` : ''}${e.address ? `<span>${h.esc(e.address)}</span>` : ''}</div>
          <div class="dk-event__btns">
            ${e.maps || e.place || e.address ? `<a class="dk-btn dk-btn--line" href="${h.esc(h.mapsUrl(e))}" target="_blank" rel="noopener">${I.pin}<span>Denah Lokasi</span></a>` : ''}
            <a class="dk-btn dk-btn--line" href="${h.esc(h.calendarUrl({ ...e, title: title(e) }, d))}" target="_blank" rel="noopener">${I.cal}<span>Simpan Tanggal</span></a>
          </div>
        </article>`;
      };

      const cell = (k, label) => `<div><span data-cd="${k}">00</span><small>${label}</small></div>`;

      return `${DEFS}
<!-- Sampul: padang rumput. Judul & nama si kecil di langit, matahari (foto bayi bila ada), gerbang pagar kayu,
     domba-domba di bukit, papan kayu bertuliskan nama tamu, tanggal & tombol Buka Undangan. -->
<section class="dk-cover" id="cover">
  <div class="dk-c-top">
    <small class="dk-c-label">Undangan Tasyakuran Aqiqah</small>
    <h1 class="dk-c-name">${h.esc(childName)}</h1>
    ${parents ? `<p class="dk-c-parents">${rel ? rel + ' dari' : 'Buah hati'} ${parents}</p>` : ''}
  </div>
  <div class="dk-scene" aria-hidden="true">
    ${CLOUD('dk-cloud--a')}${CLOUD('dk-cloud--b')}
    <div class="dk-sun"><span class="dk-sun__rays">${RAYS}</span><span class="dk-sun__disk">${d.cover ? h.img(d.cover, '') : SUNFACE}</span></div>
    ${HILL_BACK}
    <div class="dk-fence">
      <i class="dk-fence__seg"></i>
      <div class="dk-gate">
        <span class="dk-gate__view"></span>
        <span class="dk-gate__leaf dk-gate__leaf--l">${LEAF}</span>
        <span class="dk-gate__leaf dk-gate__leaf--r">${LEAF}</span>
        <i class="dk-gate__post dk-gate__post--l"></i><i class="dk-gate__post dk-gate__post--r"></i>
        <span class="dk-gate__sign">Ahlan wa Sahlan</span>
      </div>
      <i class="dk-fence__seg"></i>
    </div>
    <div class="dk-hopper"><i>${LAMB()}</i></div>
    ${HILL_FRONT}
    ${FLOWER('dk-flower--a')}${FLOWER('dk-flower--b')}${FLOWER('dk-flower--c')}
    ${LAMB('dk-lamb--a')}${LAMB('dk-lamb--b')}
  </div>
  <div class="dk-meadow">
    <div class="dk-sign"><small>Kepada Yth.</small><b>${h.esc(h.guest || 'Bapak/Ibu/Saudara/i')}</b></div>
    ${dt0 ? `<p class="dk-c-date">${I.cal}<span>${h.esc(h.date(e0.start))}</span></p>` : ''}
    <button type="button" class="dk-btn dk-btn--sun" data-open>${I.heart}<span>Buka Undangan</span></button>
  </div>
</section>

<main id="main">
  <!-- 1. Salam + kabar kelahiran -->
  <section class="dk-sec dk-hello" data-shot="couple">
    <p class="dk-bismillah" lang="ar" dir="rtl">بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ</p>
    <p class="dk-salam">Assalamu'alaikum Warahmatullahi Wabarakatuh</p>
    <p class="dk-lead" data-reveal>Dengan penuh rasa syukur atas karunia Allah SWT, kami mengabarkan kelahiran buah hati kami dan mengundang Bapak/Ibu/Saudara/i untuk hadir mendoakannya.</p>
    <article class="dk-baby" data-reveal>
      <span class="dk-baby__ribbon">Alhamdulillah, telah lahir</span>
      <div class="dk-baby__photo">${babyPhoto ? h.img(babyPhoto, 'Foto ' + childName) : babyArt}</div>
      <h3 class="dk-baby__name">${h.esc(childName)}</h3>
      ${c.nick && c.nick !== childName && c.nick !== childName.split(' ')[0] ? `<p class="dk-baby__nick">Panggilan sayang: <b>${h.esc(c.nick)}</b></p>` : ''}
      ${born ? `<ul class="dk-baby__facts">
        <li>${I.cal}<span>${h.esc(h.date(c.born))}</span></li>
        ${bornTime ? `<li>${I.clock}<span>Pukul ${h.esc(bornTime)} ${h.esc(d.tz || 'WIB')}</span></li>` : ''}
      </ul>` : ''}
      ${info.length ? `<ul class="dk-baby__info">${info.map((x) => `<li>${h.esc(x)}</li>`).join('')}</ul>` : ''}
      ${c.meaning ? `<div class="dk-baby__meaning"><small>Arti Nama</small><p>${h.esc(c.meaning)}</p></div>` : ''}
    </article>
  </section>

  ${g.name || b.name ? `
  <!-- 2. Orang tua -->
  <section class="dk-sec dk-sec--green dk-parents">
    ${head('', rel ? rel + ' dari' : 'Buah Hati dari', 'Ayah &amp; Bunda')}
    ${d.couplephoto && d.couplephoto !== babyPhoto ? `<div class="dk-family" data-reveal>${h.img(d.couplephoto, 'Foto keluarga')}</div>` : ''}
    <div class="dk-parents__list">${parent(g, 'Ayah')}${g.name && b.name ? '<span class="dk-parents__and" aria-hidden="true">&amp;</span>' : ''}${parent(b, 'Ibu')}</div>
  </section>` : ''}

  ${d.quote ? `
  <!-- 3. Doa untuk si kecil -->
  <section class="dk-sec dk-sec--sky dk-pray">
    ${head('', 'Doa untuk Si Kecil', 'Penyejuk Hati Kami')}
    <figure class="dk-quote" data-reveal>
      ${CLOUD('dk-quote__cloud')}
      <blockquote>“${h.esc(d.quote)}”</blockquote>${d.quoteSource ? `<figcaption>${h.esc(d.quoteSource)}</figcaption>` : ''}
    </figure>
  </section>` : ''}

  <!-- 4. Acara, lokasi & hitung mundur -->
  <section class="dk-sec dk-events">
    ${head('events', 'Waktu &amp; Tempat', 'Rangkaian Acara')}
    ${d.events.map(event).join('')}
    ${e0.start ? `<div class="dk-count" data-countdown="${h.esc(e0.start)}" data-shot="countdown" data-reveal>${cell('d', 'Hari')}${cell('h', 'Jam')}${cell('m', 'Menit')}${cell('s', 'Detik')}</div>` : ''}
  </section>

  ${d.dishes.length ? `
  <section class="dk-sec dk-sec--green dk-menu">
    ${head('', 'Jamuan', 'Sajian Aqiqah')}
    <article class="dk-dishes" data-reveal>
      <ul>${d.dishes.map((x) => `<li><span>${h.esc(x)}</span></li>`).join('')}</ul>
      <p>Hidangan aqiqah disajikan untuk dinikmati bersama, semoga membawa berkah bagi semua.</p>
    </article>
  </section>` : ''}

  ${d.story.length ? `
  <section class="dk-sec">
    ${head('story', 'Cerita Kecil', 'Perjalanan Menanti Si Kecil')}
    <ol class="dk-story">${d.story.map((s, i) => `
      <li data-reveal><span class="dk-story__n">${i + 1}</span><div><small>${h.esc(s.date)}</small><h3>${h.esc(s.title)}</h3><p>${h.esc(s.text)}</p></div></li>`).join('')}
    </ol>
  </section>` : ''}

  ${d.gallery.length ? `
  <section class="dk-sec dk-sec--green">
    ${head('gallery', 'Galeri', 'Momen Si Kecil')}
    <div class="dk-gallery">${d.gallery.map((u, i) => `
      <button class="dk-shot" data-reveal data-zoom="${h.esc(u)}" aria-label="Perbesar foto ${i + 1}">${h.img(u, 'Foto ' + (i + 1))}</button>`).join('')}
    </div>
  </section>` : ''}

  <section class="dk-sec" id="dk-rsvp">
    ${head('rsvp', 'Kehadiran', 'Konfirmasi Kehadiran')}
    <form class="dk-form" data-rsvp data-reveal>
      <label>Nama<input name="nama" maxlength="60" required autocomplete="name"></label>
      <fieldset class="dk-choice"><legend>Kehadiran</legend>
        <label><input type="radio" name="hadir" value="Hadir" checked><span>Hadir</span></label>
        <label><input type="radio" name="hadir" value="Tidak Hadir"><span>Tidak Hadir</span></label>
        <label><input type="radio" name="hadir" value="Masih Ragu"><span>Ragu</span></label>
      </fieldset>
      <label>Jumlah Tamu<select name="jumlah"><option>1</option><option>2</option><option>3</option><option>4</option><option>5</option></select></label>
      <label>Doa &amp; Ucapan<textarea name="ucapan" rows="3" maxlength="500" placeholder="Tuliskan doa untuk si kecil & keluarga"></textarea></label>
      <button type="submit" class="dk-btn dk-btn--leaf">${I.send}<span>Kirim</span></button>
      <p class="dk-form__done" data-rsvp-done hidden>Terima kasih atas konfirmasi dan doanya. Jazakumullahu khairan.</p>
    </form>
  </section>

  ${d.gifts.length || d.giftAddress ? `
  <section class="dk-sec dk-sec--green dk-giftsec">
    ${head('gift', 'Tanda Kasih', 'Kado untuk Si Kecil')}
    <p class="dk-lead" data-reveal>Doa Bapak/Ibu/Saudara/i adalah hadiah terindah untuk si kecil. Bila ingin berbagi tanda kasih, dapat melalui:</p>
    <div class="dk-gifts">
    ${d.gifts.map((x) => `
      <article class="dk-gift" data-reveal>
        <span class="dk-gift__ic" aria-hidden="true">${I.gift}</span>
        <div><small>${h.esc(x.bank)}</small><b>${h.esc(x.number)}</b>${x.name ? `<span>a.n. ${h.esc(x.name)}</span>` : ''}</div>
        <button type="button" class="dk-btn dk-btn--copy" data-copy="${h.esc(x.number)}">Salin</button>
      </article>`).join('')}
    ${d.giftAddress ? `
      <article class="dk-gift" data-reveal>
        <span class="dk-gift__ic" aria-hidden="true">${I.pin}</span>
        <div><small>Kirim Kado</small><span>${h.esc(d.giftAddress)}</span></div>
        <button type="button" class="dk-btn dk-btn--copy" data-copy="${h.esc(d.giftAddress)}">Salin</button>
      </article>` : ''}
    </div>
  </section>` : ''}

  <section class="dk-sec">
    ${head('wishes', 'Doa Tamu', 'Doa &amp; Ucapan')}
    <div class="dk-wishes" data-wishes></div>
  </section>

  <footer class="dk-footer">
    <div class="dk-footer__scene" aria-hidden="true">
      ${CLOUD('dk-cloud--c')}
      ${HILL_BACK}<div class="dk-fence dk-fence--plain"><i class="dk-fence__seg"></i></div>${HILL_FRONT}
      ${FLOWER('dk-flower--d')}${FLOWER('dk-flower--e')}
      ${LAMB('dk-lamb--c')}${LAMB('dk-lamb--d')}
    </div>
    <div class="dk-footer__body">
      <p class="dk-closing" data-reveal>Merupakan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir dan memberikan doa untuk buah hati kami.</p>
      <p class="dk-salam">Wassalamu'alaikum Warahmatullahi Wabarakatuh</p>
      <small>Kami yang berbahagia</small>
      ${parents ? `<p class="dk-footer__host">${parents}</p>` : ''}
      <p class="dk-footer__kid">beserta si kecil ${h.esc(c.nick || childName)}</p>
      ${d.photoCredit ? `<small class="dk-footer__fine">Foto: ${h.esc(d.photoCredit)}</small>` : ''}
      ${h.brand ? `<small class="dk-footer__fine">Undangan digital oleh ${h.esc(h.brand)}</small>` : ''}
    </div>
  </footer>
</main>

<div class="dk-lightbox" hidden><button class="dk-lightbox__close" aria-label="Tutup">×</button><img alt=""></div>
<button class="dk-music" data-music aria-label="Putar/hentikan musik">${I.note}</button>`;
    },

    renderWish(w, h) {
      return `<article class="dk-wish"><header><b>${h.esc(w.nama)}</b>${w.kehadiran ? `<span>${h.esc(w.kehadiran)}</span>` : ''}</header><p>${h.esc(w.ucapan)}</p></article>`;
    },

    mount(root) {
      const lb = root.querySelector('.dk-lightbox'), img = lb.querySelector('img');
      const close = () => { lb.hidden = true; img.src = ''; };
      root.querySelectorAll('[data-zoom]').forEach((b) => b.addEventListener('click', () => { if (!b.dataset.zoom) return; img.src = b.dataset.zoom; lb.hidden = false; }));
      lb.addEventListener('click', close);
      document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
    },

    onOpen(root) {
      // domba melompat ke gerbang → gerbang kayu terbuka → domba masuk → kamera menembus gerbang
      const cover = root.querySelector('#cover');
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) { cover.classList.add('is-gone'); return Promise.resolve(); }
      cover.classList.add('is-opening');
      return new Promise((ok) => {
        setTimeout(() => cover.classList.add('is-entering'), 1650);
        setTimeout(() => { if (!document.body.classList.contains('u-slide')) cover.classList.add('is-gone'); ok(); }, 2500);
      });
    },
  };
})();
