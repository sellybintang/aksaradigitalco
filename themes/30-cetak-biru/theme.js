/* Tema 30 — Cetak Biru (Syukuran Rumah Baru, gaya gambar arsitek)
 * Kertas cetak biru bergaris kisi, garis putih ala gambar kerja arsitek, kotak keterangan (title block),
 * aksen kuning pensil & terakota. Cerita rumah tampil sebagai "tahap pembangunan".
 * Sampul: rumah tergambar sendiri garis demi garis, lengkap dengan garis ukuran; nama tamu di kotak keterangan.
 * "Buka Denah": rumah terisi warna (jadi rumah sungguhan), lalu lembar cetak biru tergulung ke atas.
 *
 * Kolom Sheets sama dengan tema 25–29:
 *   pria_* = Bapak · wanita_* = Ibu (boleh kosong) · foto_sampul = foto rumah · foto_berdua = foto keluarga
 *   akad_* = acara utama · resepsi_* = acara kedua · kutipan · cerita (tahun|judul|isi) · galeri · jamuan
 */
(function () {
  const svg = (p, vb = '0 0 24 24') => `<svg viewBox="${vb}" aria-hidden="true">${p}</svg>`;
  const I = {
    pin: svg('<path d="M12 21s-6.5-6.2-6.5-11a6.5 6.5 0 0 1 13 0c0 4.8-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.3"/>'),
    cal: svg('<rect x="3.5" y="5" width="17" height="15" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/>'),
    send: svg('<path d="M4 12l16-8-6 16-3-6z"/><path d="M11 14l9-10"/>'),
    open: svg('<path d="M4 6l5-2 6 2 5-2v14l-5 2-6-2-5 2z"/><path d="M9 4v14M15 6v14"/>'),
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

  // rumah gambar kerja: tiap garis pathLength=1 supaya bisa "tergambar sendiri"
  const P = (cls, d) => `<path class="${cls}" pathLength="1" d="${d}"/>`;
  const HOUSE = `<svg class="cb-house" viewBox="0 0 300 214" aria-hidden="true">
    <g class="cb-house__dim">
      ${P('cb-l', 'M60 196h180M60 190v12M240 190v12')}
      ${P('cb-l', 'M288 98v78M282 98h12M282 176h12')}
      <text x="150" y="211">12.00 m</text><text x="298" y="137" transform="rotate(90 298 137)">4.20 m</text>
    </g>
    ${P('cb-l cb-house__ground', 'M12 176h276')}
    ${P('cb-l cb-house__chim', 'M198 66V44h18v34')}
    ${P('cb-l cb-house__wall', 'M60 176V98h180v78z')}
    ${P('cb-l cb-house__roof', 'M44 102L150 34l106 68z')}
    ${P('cb-l cb-house__win', 'M78 116h40v30H78z')}${P('cb-l cb-house__win', 'M182 116h40v30h-40z')}
    ${P('cb-l cb-house__mull', 'M98 116v30M78 131h40M202 116v30M182 131h40')}
    ${P('cb-l cb-house__door', 'M136 176v-52h28v52z')}
    ${P('cb-l cb-house__win cb-house__round', 'M150 64a10 10 0 1 1 0 20a10 10 0 1 1 0-20z')}
    ${P('cb-l cb-house__mull', 'M140 74h20M150 64v20')}
    ${P('cb-l cb-house__step', 'M128 176v6h44v-6')}
    ${P('cb-l cb-house__pot', 'M248 176l-4-18h20l-4 18z')}
    ${P('cb-l cb-house__leaf', 'M254 158c-10-6-12-16-8-24 8 4 10 14 8 24zM254 158c8-8 18-8 22-2-6 6-14 6-22 2z')}
    ${P('cb-l cb-house__tree', 'M30 176v-22M30 154c-16 0-20-22-8-30 0-14 18-18 24-6 14 2 14 24 0 30-4 6-10 6-16 6z')}
    <circle class="cb-house__knob" cx="158" cy="152" r="1.8"/>
  </svg>`;

  window.UndanganTheme = {
    render(d, h) {
      const g = d.groom, b = d.bride, e0 = d.events[0] || {};
      const hosts = [g.nick ? `Bp. ${h.esc(g.nick)}` : '', b.nick ? `Ibu ${h.esc(b.nick)}` : ''].filter(Boolean).join(' &amp; ');
      const title = (e) => (e.title === 'Akad Nikah' ? 'Syukuran Rumah Baru' : e.title === 'Resepsi' ? 'Ramah Tamah' : e.title);
      const t = (s) => h.time(s).replace(':', '.');
      let no = 0;
      const head = (shot, label, text) => `<header class="cb-head"><small${shot ? ` data-shot="${shot}"` : ''}><i>${String(++no).padStart(2, '0')}</i>${label}</small><h2>${text}</h2></header>`;

      const host = (p, role, mark) => p.name ? `
        <article class="cb-host" data-reveal>
          ${p.photo ? `<div class="cb-host__photo">${h.img(p.photo, p.name)}</div>` : `<div class="cb-host__ini" aria-hidden="true"><span>${h.esc((p.nick || p.name).trim()[0] || '')}</span></div>`}
          <small>${role}</small><h3>${h.esc(p.name)}</h3>
          ${p.ig ? `<a href="https://instagram.com/${h.esc(p.ig)}" target="_blank" rel="noopener">@${h.esc(p.ig)}</a>` : ''}
          <i class="cb-host__mark" aria-hidden="true">${mark}</i>
        </article>` : '';

      const event = (e, i) => {
        const dt = h.parseDate(e.start), note = badda(dt);
        return `
        <article class="cb-event" data-reveal>
          <header class="cb-event__top"><span>Detail ${String.fromCharCode(65 + i)}</span><b>${h.esc(h.date(e.start))}</b></header>
          <div class="cb-event__body">
            <h3>${h.esc(title(e))}</h3>
            <p class="cb-event__time">Pukul ${h.esc(t(e.start))}${e.end ? '–' + h.esc(t(e.end)) : ' – selesai'} ${h.esc(e.tz || 'WIB')}${note ? `<span>${note}</span>` : ''}</p>
            <p class="cb-event__place"><b>${h.esc(e.place)}</b>${e.address ? `<span>${h.esc(e.address)}</span>` : ''}</p>
            <div class="cb-event__btns">
              ${e.maps ? `<a class="cb-btn cb-btn--line" href="${h.esc(h.mapsUrl(e))}" target="_blank" rel="noopener">${I.pin}<span>Denah Lokasi</span></a>` : ''}
              <a class="cb-btn cb-btn--line" href="${h.esc(h.calendarUrl({ ...e, title: title(e) }, d))}" target="_blank" rel="noopener">${I.cal}<span>Simpan Tanggal</span></a>
            </div>
          </div>
        </article>`;
      };
      const cell = (k, label) => `<div><span data-cd="${k}">00</span><small>${label}</small></div>`;

      return `
<!-- Sampul: lembar cetak biru; rumah tergambar sendiri, nama tamu di kotak keterangan -->
<section class="cb-cover" id="cover">
  <div class="cb-sheet">
    <div class="cb-sheet__in">
      <small class="cb-c-small">Undangan Syukuran Rumah Baru</small>
      <h1>Dari Denah,<br><em>Jadi Rumah</em></h1>
      ${HOUSE}
      <dl class="cb-tb">
        <div><dt>Pemilik</dt><dd>Keluarga ${hosts}</dd></div>
        <div class="cb-tb__to"><dt>Kepada</dt><dd>${h.esc(h.guest || 'Bapak/Ibu/Saudara/i')}</dd></div>
        ${e0.start ? `<div><dt>Tanggal</dt><dd>${h.esc(h.date(e0.start))} · ${h.esc(t(e0.start))} ${h.esc(e0.tz || 'WIB')}</dd></div>` : ''}
      </dl>
      <button type="button" class="cb-btn cb-btn--solid" data-open>${I.open}<span>Buka Denah</span></button>
    </div>
  </div>
</section>

<main id="main">
  <!-- 1. Sambutan & tuan rumah -->
  <section class="cb-sec cb-welcome" data-shot="couple">
    ${head('', 'Sambutan', 'Rumah Impian Kami Telah Berdiri')}
    <p class="cb-lead" data-reveal>Alhamdulillah, yang dulu hanya coretan di atas kertas kini menjadi rumah. Dengan penuh rasa syukur, kami mengundang Bapak/Ibu/Saudara/i untuk hadir dalam syukuran rumah baru kami dan berdoa bersama memohon keberkahan.</p>
    ${d.cover ? `<div class="cb-photo" data-reveal>${h.img(d.cover, 'Rumah baru kami')}</div>` : ''}
    ${d.couplephoto && d.couplephoto !== d.cover ? `<div class="cb-photo cb-photo--round" data-reveal>${h.img(d.couplephoto, 'Foto keluarga')}</div>` : ''}
    <div class="cb-hosts">${host(g, 'Bapak', 'A')}${host(b, 'Ibu', 'B')}</div>
  </section>

  ${d.quote ? `
  <!-- 2. Doa untuk rumah -->
  <section class="cb-sec cb-pray">
    ${head('', 'Fondasi', 'Doa untuk Rumah')}
    <figure class="cb-quote" data-reveal>
      <blockquote>${h.esc(d.quote)}</blockquote>${d.quoteSource ? `<figcaption>${h.esc(d.quoteSource)}</figcaption>` : ''}
    </figure>
  </section>` : ''}

  <!-- 3. Acara & hitung mundur -->
  <section class="cb-sec cb-events">
    ${head('events', 'Waktu &amp; Tempat', 'Rangkaian Acara')}
    ${d.events.map(event).join('')}
    ${e0.start ? `<div class="cb-count" data-countdown="${h.esc(e0.start)}" data-reveal>${cell('d', 'Hari')}${cell('h', 'Jam')}${cell('m', 'Menit')}${cell('s', 'Detik')}</div>
    <div class="cb-ruler" aria-hidden="true"></div>` : ''}
  </section>

  ${d.dishes.length ? `
  <section class="cb-sec cb-menu">
    ${head('', 'Jamuan', 'Daftar Hidangan')}
    <table class="cb-table" data-reveal>
      <thead><tr><th>No.</th><th>Hidangan</th></tr></thead>
      <tbody>${d.dishes.map((x, i) => `<tr><td>${String(i + 1).padStart(2, '0')}</td><td>${h.esc(x)}</td></tr>`).join('')}</tbody>
    </table>
    <p class="cb-note" data-reveal>Mari bersantap bersama dalam kehangatan rumah baru kami.</p>
  </section>` : ''}

  ${d.story.length ? `
  <section class="cb-sec cb-storysec">
    ${head('story', 'Tahap Pembangunan', 'Cerita Rumah Kami')}
    <ol class="cb-story">${d.story.map((s, i) => `
      <li data-reveal><i aria-hidden="true">${i + 1}</i><small>${h.esc(s.date)}</small><h3>${h.esc(s.title)}</h3><p>${h.esc(s.text)}</p></li>`).join('')}
    </ol>
  </section>` : ''}

  ${d.gallery.length ? `
  <section class="cb-sec">
    ${head('gallery', 'Galeri', 'Sudut Rumah Kami')}
    <div class="cb-gallery">${d.gallery.map((u, i) => `
      <button class="cb-shot" data-reveal data-zoom="${h.esc(u)}" aria-label="Perbesar foto ${i + 1}">${h.img(u, 'Foto ' + (i + 1))}</button>`).join('')}
    </div>
  </section>` : ''}

  <section class="cb-sec cb-rsvp" id="cb-rsvp">
    ${head('rsvp', 'Kehadiran', 'Konfirmasi Kehadiran')}
    <form class="cb-form" data-rsvp data-reveal>
      <label>Nama<input name="nama" maxlength="60" required autocomplete="name"></label>
      <fieldset class="cb-choice"><legend>Kehadiran</legend>
        <label><input type="radio" name="hadir" value="Hadir" checked><span>Hadir</span></label>
        <label><input type="radio" name="hadir" value="Tidak Hadir"><span>Tidak Hadir</span></label>
        <label><input type="radio" name="hadir" value="Masih Ragu"><span>Ragu</span></label>
      </fieldset>
      <label>Jumlah Tamu<select name="jumlah"><option>1</option><option>2</option><option>3</option><option>4</option><option>5</option></select></label>
      <label>Doa &amp; Ucapan<textarea name="ucapan" rows="3" maxlength="500" placeholder="Tuliskan doa untuk rumah & keluarga kami"></textarea></label>
      <button type="submit" class="cb-btn cb-btn--solid">${I.send}<span>Kirim</span></button>
      <p class="cb-form__done" data-rsvp-done hidden>Terima kasih atas konfirmasi dan doanya.</p>
    </form>
  </section>

  <!-- Tanpa Amplop Digital: di syukuran, tuan rumah yang menjamu tamu (kolom rekening & alamat_kado diabaikan). -->

  <section class="cb-sec">
    ${head('wishes', 'Doa Tamu', 'Doa &amp; Ucapan')}
    <div class="cb-wishes" data-wishes></div>
  </section>

  <footer class="cb-footer">
    <div class="cb-footer__art">${HOUSE}</div>
    <small>Pembangunan Selesai</small>
    <h2>Terima Kasih</h2>
    <p class="cb-closing" data-reveal>Kehadiran dan doa Bapak/Ibu/Saudara/i adalah batu terakhir yang menyempurnakan rumah ini. Semoga menjadi tempat berpulang yang penuh berkah.</p>
    <p class="cb-footer__host">Keluarga ${hosts}</p>
    ${d.photoCredit ? `<small class="cb-fine">Foto: ${h.esc(d.photoCredit)}</small>` : ''}
    ${h.brand ? `<small class="cb-fine">Undangan digital oleh ${h.esc(h.brand)}</small>` : ''}
  </footer>
</main>

<div class="cb-lightbox" hidden><button class="cb-lightbox__close" aria-label="Tutup">×</button><img alt=""></div>
<button class="cb-music" data-music aria-label="Putar/hentikan musik">${I.note}</button>`;
    },

    renderWish(w, h) {
      return `<article class="cb-wish"><header><b>${h.esc(w.nama)}</b>${w.kehadiran ? `<span>${h.esc(w.kehadiran)}</span>` : ''}</header><p>${h.esc(w.ucapan)}</p></article>`;
    },

    mount(root) {
      const lb = root.querySelector('.cb-lightbox'), img = lb.querySelector('img');
      const close = () => { lb.hidden = true; img.src = ''; };
      root.querySelectorAll('[data-zoom]').forEach((b) => b.addEventListener('click', () => { if (!b.dataset.zoom) return; img.src = b.dataset.zoom; lb.hidden = false; }));
      lb.addEventListener('click', close);
      document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
    },

    onOpen(root) {
      // rumah terisi warna → lembar cetak biru tergulung ke atas
      const cover = root.querySelector('#cover');
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) { cover.classList.add('is-gone'); return Promise.resolve(); }
      cover.classList.add('is-opening');
      return new Promise((ok) => {
        setTimeout(() => { if (!document.body.classList.contains('u-slide')) cover.classList.add('is-gone'); ok(); }, 1650);
      });
    },
  };
})();
