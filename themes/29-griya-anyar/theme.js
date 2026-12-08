/* Tema 29 — Griya Anyar (Syukuran / Selamatan Rumah Baru, nuansa Jawa)
 * Batik kawung cokelat sogan & emas, kertas krem, ilustrasi rumah joglo. Cocok untuk selamatan, kenduri & pengajian.
 * Sampul: dua panel batik kawung (seperti gerbang kayu) mengapit kartu undangan krem berisi rumah joglo & nama tamu.
 * "Buka Undangan": kartu memudar, kedua panel batik bergeser membuka ke kiri & kanan, lalu tampil halaman sambutan.
 *
 * Kolom Sheets sama dengan tema 25–28:
 *   pria_* = Bapak · wanita_* = Ibu (boleh kosong) · foto_sampul = foto rumah · foto_berdua = foto keluarga
 *   akad_* = acara utama · resepsi_* = acara kedua · kutipan · cerita (tahun|judul|isi) · galeri · jamuan
 */
(function () {
  const svg = (p, vb = '0 0 24 24') => `<svg viewBox="${vb}" aria-hidden="true">${p}</svg>`;
  const I = {
    pin: svg('<path d="M12 21s-6.5-6.2-6.5-11a6.5 6.5 0 0 1 13 0c0 4.8-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.3"/>'),
    cal: svg('<rect x="3.5" y="5" width="17" height="15" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/>'),
    send: svg('<path d="M4 12l16-8-6 16-3-6z"/><path d="M11 14l9-10"/>'),
    open: svg('<path d="M4 4h6v16H4zM14 4h6v16h-6z"/><path d="M8 12h.01M16 12h.01"/>'),
    note: svg('<path fill="currentColor" stroke="none" d="M12 3v10.55A4 4 0 1 0 14 17V7h4V3z"/>'),
  };

  // keterangan waktu salat (perkiraan umum), mis. 16.00 → "Ba'da Ashar"
  const badda = (dt) => {
    if (!dt) return '';
    const m = dt.getHours() * 60 + dt.getMinutes();
    if (m >= 750 && m < 900) return "Ba'da Dzuhur";
    if (m >= 930 && m < 1050) return "Ba'da Ashar";
    if (m >= 1110 && m < 1170) return "Ba'da Maghrib";
    if (m >= 1170 && m < 1260) return "Ba'da Isya";
    return '';
  };

  // hiasan garis emas dengan belah ketupat di tengah
  const ORN = '<svg class="ga-orn" viewBox="0 0 200 16" aria-hidden="true"><path d="M4 8h72M124 8h72"/><path d="M80 8l10-6 10 6-10 6z"/><path d="M100 8l10-6 10 6-10 6z"/><circle cx="100" cy="8" r="2"/></svg>';

  // rumah joglo: atap brunjung tinggi di tengah, atap penanggap melebar, saka, gebyok & umpak batu
  const JOGLO = `<svg class="ga-joglo" viewBox="0 0 320 214" aria-hidden="true">
    <ellipse class="ga-joglo__tree" cx="30" cy="150" rx="24" ry="34"/><ellipse class="ga-joglo__tree" cx="292" cy="156" rx="22" ry="28"/>
    <path class="ga-joglo__trunk" d="M30 196v-30M292 196v-26"/>
    <rect class="ga-joglo__base" x="40" y="182" width="240" height="14" rx="2"/>
    <rect class="ga-joglo__base" x="134" y="196" width="52" height="8" rx="1"/>
    <rect class="ga-joglo__wall" x="96" y="124" width="128" height="58"/>
    <path class="ga-joglo__carve" d="M96 132h128M96 176h128"/>
    <rect class="ga-joglo__win" x="108" y="140" width="22" height="26" rx="1"/><rect class="ga-joglo__win" x="190" y="140" width="22" height="26" rx="1"/>
    <path class="ga-joglo__carve" d="M119 140v26M108 153h22M201 140v26M190 153h22"/>
    <path class="ga-joglo__door" d="M146 182v-40h28v40z"/>
    <path class="ga-joglo__carve" d="M160 142v40M150 150h6M164 150h6M150 172h6M164 172h6"/>
    <rect class="ga-joglo__saka" x="72" y="120" width="7" height="62"/><rect class="ga-joglo__saka" x="241" y="120" width="7" height="62"/>
    <path class="ga-joglo__roof2" d="M14 126h292l-54-36H68z"/>
    <path class="ga-joglo__tile" d="M40 108h240M28 118h264"/>
    <path class="ga-joglo__roof1" d="M68 92h184l-54-62h-76z"/>
    <path class="ga-joglo__tile" d="M100 52h120M86 68h148M76 82h168"/>
    <path class="ga-joglo__ridge" d="M118 30h84"/>
    <path class="ga-joglo__gold" d="M118 30c-6-2-10-8-8-14 4 2 6 6 8 14zM202 30c6-2 10-8 8-14-4 2-6 6-8 14z"/>
    <path class="ga-joglo__gold" d="M160 28l-5-10 5-8 5 8z"/>
  </svg>`;

  window.UndanganTheme = {
    render(d, h) {
      const g = d.groom, b = d.bride, e0 = d.events[0] || {};
      const hosts = [g.nick ? `Bp. ${h.esc(g.nick)}` : '', b.nick ? `Ibu ${h.esc(b.nick)}` : ''].filter(Boolean).join(' &amp; ');
      const title = (e) => (e.title === 'Akad Nikah' ? 'Syukuran Rumah Baru' : e.title === 'Resepsi' ? 'Ramah Tamah' : e.title);
      const t = (s) => h.time(s).replace(':', '.');
      const head = (shot, label, text) => `<header class="ga-head"><small${shot ? ` data-shot="${shot}"` : ''}>${label}</small><h2>${text}</h2>${ORN}</header>`;

      const host = (p, role) => p.name ? `
        <article class="ga-host" data-reveal>
          ${p.photo ? `<div class="ga-host__photo">${h.img(p.photo, p.name)}</div>` : `<div class="ga-host__ini" aria-hidden="true"><span>${h.esc((p.nick || p.name).trim()[0] || '')}</span></div>`}
          <small>${role}</small><h3>${h.esc(p.name)}</h3>
          ${p.ig ? `<a href="https://instagram.com/${h.esc(p.ig)}" target="_blank" rel="noopener">@${h.esc(p.ig)}</a>` : ''}
        </article>` : '';

      const event = (e) => {
        const dt = h.parseDate(e.start), note = badda(dt);
        return `
        <article class="ga-event" data-reveal>
          <header class="ga-event__band"><b>${dt ? dt.getDate() : ''}</b><span>${h.esc(h.date(e.start).split(',')[0])}<br>${h.esc(h.date(e.start).replace(/^[^,]+,\s*\d+\s*/, ''))}</span></header>
          <div class="ga-event__body">
            <h3>${h.esc(title(e))}</h3>
            <p class="ga-event__time">Pukul ${h.esc(t(e.start))}${e.end ? '–' + h.esc(t(e.end)) : ' – selesai'} ${h.esc(e.tz || 'WIB')}${note ? `<span>${note}</span>` : ''}</p>
            <p class="ga-event__place"><b>${h.esc(e.place)}</b>${e.address ? `<span>${h.esc(e.address)}</span>` : ''}</p>
            <div class="ga-event__btns">
              ${e.maps ? `<a class="ga-btn ga-btn--line" href="${h.esc(h.mapsUrl(e))}" target="_blank" rel="noopener">${I.pin}<span>Denah Lokasi</span></a>` : ''}
              <a class="ga-btn ga-btn--line" href="${h.esc(h.calendarUrl({ ...e, title: title(e) }, d))}" target="_blank" rel="noopener">${I.cal}<span>Simpan Tanggal</span></a>
            </div>
          </div>
        </article>`;
      };
      const cell = (k, label) => `<div><span data-cd="${k}">00</span><small>${label}</small></div>`;

      return `
<!-- Sampul: dua panel batik kawung mengapit kartu undangan; dibuka seperti gerbang kayu -->
<section class="ga-cover" id="cover">
  <div class="ga-gate ga-gate--l" aria-hidden="true"></div>
  <div class="ga-gate ga-gate--r" aria-hidden="true"></div>
  <div class="ga-card">
    <small>Tasyakuran Rumah Baru</small>
    <h1>Griya <em>Anyar</em></h1>
    ${ORN}
    <p class="ga-c-host">Keluarga ${hosts}</p>
    ${JOGLO}
    <div class="ga-c-to"><small>Kepada Yth.</small><b>${h.esc(h.guest || 'Bapak/Ibu/Saudara/i')}</b></div>
    ${e0.start ? `<p class="ga-c-date">${h.esc(h.date(e0.start))} · ${h.esc(t(e0.start))} ${h.esc(e0.tz || 'WIB')}</p>` : ''}
    <button type="button" class="ga-btn ga-btn--solid" data-open>${I.open}<span>Buka Undangan</span></button>
  </div>
</section>

<main id="main">
  <!-- 1. Sambutan & tuan rumah -->
  <section class="ga-sec ga-welcome" data-shot="couple">
    ${head('', 'Sugeng Rawuh', 'Syukuran Rumah Baru Kami')}
    <p class="ga-lead" data-reveal>Dengan memanjatkan puji syukur ke hadirat Allah SWT atas rumah baru yang telah dianugerahkan, kami mengundang Bapak/Ibu/Saudara/i untuk hadir dalam acara tasyakuran, berdoa bersama memohon keberkahan.</p>
    ${d.cover ? `<div class="ga-photo" data-reveal>${h.img(d.cover, 'Rumah baru kami')}</div>` : ''}
    ${d.couplephoto && d.couplephoto !== d.cover ? `<div class="ga-photo ga-photo--round" data-reveal>${h.img(d.couplephoto, 'Foto keluarga')}</div>` : ''}
    <div class="ga-hosts">${host(g, 'Bapak')}${host(b, 'Ibu')}</div>
  </section>

  ${d.quote ? `
  <!-- 2. Doa untuk rumah -->
  <section class="ga-sec ga-pray">
    ${head('', 'Donga Pangestu', 'Doa untuk Rumah')}
    <figure class="ga-quote" data-reveal>
      <blockquote>${h.esc(d.quote)}</blockquote>${d.quoteSource ? `<figcaption>${h.esc(d.quoteSource)}</figcaption>` : ''}
    </figure>
  </section>` : ''}

  <!-- 3. Acara & hitung mundur -->
  <section class="ga-sec ga-events">
    ${head('events', 'Waktu &amp; Tempat', 'Rangkaian Acara')}
    ${d.events.map(event).join('')}
    ${e0.start ? `<div class="ga-count" data-countdown="${h.esc(e0.start)}" data-reveal>${cell('d', 'Hari')}${cell('h', 'Jam')}${cell('m', 'Menit')}${cell('s', 'Detik')}</div>` : ''}
  </section>

  ${d.dishes.length ? `
  <section class="ga-sec ga-menu">
    ${head('', 'Kenduri', 'Hidangan Syukuran')}
    <div class="ga-tampah" data-reveal><ul class="ga-dishes">${d.dishes.map((x) => `<li>${h.esc(x)}</li>`).join('')}</ul></div>
    <p class="ga-note" data-reveal>Mari kembul bujana, bersantap bersama dalam kehangatan keluarga.</p>
  </section>` : ''}

  ${d.story.length ? `
  <section class="ga-sec">
    ${head('story', 'Lelampahan', 'Cerita Rumah Kami')}
    <ol class="ga-story">${d.story.map((s) => `
      <li data-reveal><small>${h.esc(s.date)}</small><h3>${h.esc(s.title)}</h3><p>${h.esc(s.text)}</p></li>`).join('')}
    </ol>
  </section>` : ''}

  ${d.gallery.length ? `
  <section class="ga-sec">
    ${head('gallery', 'Galeri', 'Sudut Rumah Kami')}
    <div class="ga-gallery">${d.gallery.map((u, i) => `
      <button class="ga-shot" data-reveal data-zoom="${h.esc(u)}" aria-label="Perbesar foto ${i + 1}">${h.img(u, 'Foto ' + (i + 1))}</button>`).join('')}
    </div>
  </section>` : ''}

  <section class="ga-sec ga-rsvp" id="ga-rsvp">
    ${head('rsvp', 'Kehadiran', 'Konfirmasi Kehadiran')}
    <form class="ga-form" data-rsvp data-reveal>
      <label>Nama<input name="nama" maxlength="60" required autocomplete="name"></label>
      <fieldset class="ga-choice"><legend>Kehadiran</legend>
        <label><input type="radio" name="hadir" value="Hadir" checked><span>Hadir</span></label>
        <label><input type="radio" name="hadir" value="Tidak Hadir"><span>Tidak Hadir</span></label>
        <label><input type="radio" name="hadir" value="Masih Ragu"><span>Ragu</span></label>
      </fieldset>
      <label>Jumlah Tamu<select name="jumlah"><option>1</option><option>2</option><option>3</option><option>4</option><option>5</option></select></label>
      <label>Doa &amp; Ucapan<textarea name="ucapan" rows="3" maxlength="500" placeholder="Tuliskan doa untuk rumah & keluarga kami"></textarea></label>
      <button type="submit" class="ga-btn ga-btn--solid">${I.send}<span>Kirim</span></button>
      <p class="ga-form__done" data-rsvp-done hidden>Matur nuwun atas konfirmasi dan doanya.</p>
    </form>
  </section>

  <!-- Tanpa Amplop Digital: di syukuran, tuan rumah yang menjamu tamu (kolom rekening & alamat_kado diabaikan). -->

  <section class="ga-sec">
    ${head('wishes', 'Doa Tamu', 'Doa &amp; Ucapan')}
    <div class="ga-wishes" data-wishes></div>
  </section>

  <footer class="ga-footer">
    ${JOGLO}
    <small>Matur Nuwun</small>
    <p class="ga-closing" data-reveal>Merupakan kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir dan memberikan doa restu.</p>
    ${ORN}
    <p class="ga-footer__host">Keluarga ${hosts}</p>
    ${d.photoCredit ? `<small class="ga-fine">Foto: ${h.esc(d.photoCredit)}</small>` : ''}
    ${h.brand ? `<small class="ga-fine">Undangan digital oleh ${h.esc(h.brand)}</small>` : ''}
  </footer>
</main>

<div class="ga-lightbox" hidden><button class="ga-lightbox__close" aria-label="Tutup">×</button><img alt=""></div>
<button class="ga-music" data-music aria-label="Putar/hentikan musik">${I.note}</button>`;
    },

    renderWish(w, h) {
      return `<article class="ga-wish"><header><b>${h.esc(w.nama)}</b>${w.kehadiran ? `<span>${h.esc(w.kehadiran)}</span>` : ''}</header><p>${h.esc(w.ucapan)}</p></article>`;
    },

    mount(root) {
      const lb = root.querySelector('.ga-lightbox'), img = lb.querySelector('img');
      const close = () => { lb.hidden = true; img.src = ''; };
      root.querySelectorAll('[data-zoom]').forEach((b) => b.addEventListener('click', () => { if (!b.dataset.zoom) return; img.src = b.dataset.zoom; lb.hidden = false; }));
      lb.addEventListener('click', close);
      document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
    },

    onOpen(root) {
      // kartu memudar → dua panel batik bergeser membuka seperti gerbang
      const cover = root.querySelector('#cover');
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) { cover.classList.add('is-gone'); return Promise.resolve(); }
      cover.classList.add('is-opening');
      return new Promise((ok) => {
        setTimeout(() => { if (!document.body.classList.contains('u-slide')) cover.classList.add('is-gone'); ok(); }, 1500);
      });
    },
  };
})();
