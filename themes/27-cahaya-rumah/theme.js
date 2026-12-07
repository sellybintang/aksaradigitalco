/* Tema 27 — Cahaya Rumah (Syukuran Rumah Baru, nuansa malam)
 * Langit biru malam berbintang, bulan sabit, untaian lampu taman, dan rumah yang jendelanya menyala satu per satu.
 * Sampul: rumah masih gelap. "Nyalakan Lampu": lampu taman berpendar, jendela menyala bergantian,
 * cahaya hangat memenuhi layar, lalu masuk ke halaman sambutan.
 *
 * Kolom Sheets sama dengan tema 25 & 26:
 *   pria_* = Bapak · wanita_* = Ibu (boleh kosong) · foto_sampul = foto rumah (tampil di halaman sambutan)
 *   foto_berdua = foto keluarga · akad_* = acara utama · resepsi_* = acara kedua
 *   kutipan · cerita (tahun|judul|isi) · galeri · jamuan
 */
(function () {
  const svg = (p, vb = '0 0 24 24') => `<svg viewBox="${vb}" aria-hidden="true">${p}</svg>`;
  const I = {
    pin: svg('<path d="M12 21s-6.5-6.2-6.5-11a6.5 6.5 0 0 1 13 0c0 4.8-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.3"/>'),
    cal: svg('<rect x="3.5" y="5" width="17" height="15" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/>'),
    send: svg('<path d="M4 12l16-8-6 16-3-6z"/><path d="M11 14l9-10"/>'),
    bulb: svg('<path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z"/>'),
    note: svg('<path fill="currentColor" stroke="none" d="M12 3v10.55A4 4 0 1 0 14 17V7h4V3z"/>'),
  };

  // untaian lampu taman melengkung di atas layar
  const GARLAND = (() => {
    const n = 11, pts = [];
    for (let i = 0; i < n; i++) { const x = 4 + i * (392 / (n - 1)); const y = 14 + Math.sin((i / (n - 1)) * Math.PI) * 30; pts.push([x, y]); }
    const bulbs = pts.map(([x, y], i) => `<g class="cr-bulb" style="--i:${i}"><path d="M${x} ${y}v5"/><circle cx="${x}" cy="${y + 10}" r="5"/></g>`).join('');
    return `<svg class="cr-garland" viewBox="0 0 400 70" preserveAspectRatio="none" aria-hidden="true"><path class="cr-garland__wire" d="M0 10 Q200 74 400 10"/>${bulbs}</svg>`;
  })();

  // rumah malam: jendela diberi urutan --w agar menyala bergantian
  const HOUSE = (id) => `<svg class="cr-house" viewBox="0 0 320 210" style="--win:url(#${id})" aria-hidden="true">
    <defs>
      <radialGradient id="${id}" cx=".5" cy=".4" r=".7"><stop offset="0" stop-color="#fff2c8"/><stop offset="1" stop-color="#f4b860"/></radialGradient>
    </defs>
    <ellipse class="cr-house__glow" cx="160" cy="150" rx="150" ry="70"/>
    <!-- pohon siluet -->
    <path class="cr-house__tree" d="M38 196V150M38 160l-10-10M38 170l10-9"/>
    <ellipse class="cr-house__leaf" cx="38" cy="128" rx="26" ry="32"/>
    <ellipse class="cr-house__leaf" cx="286" cy="140" rx="22" ry="26"/>
    <path class="cr-house__tree" d="M286 196v-34"/>
    <!-- badan rumah -->
    <path class="cr-house__wall" d="M84 196V104l66-50 66 50v92z"/>
    <path class="cr-house__roof" d="M72 112l78-62 78 62"/>
    <rect class="cr-house__wall" x="216" y="128" width="62" height="68"/>
    <path class="cr-house__roof" d="M210 128h74"/>
    <rect class="cr-house__chimney" x="186" y="62" width="14" height="26"/>
    <!-- jendela -->
    <circle class="cr-win" style="--w:0" cx="150" cy="96" r="11"/>
    <rect class="cr-win" style="--w:1" x="98" y="124" width="30" height="34" rx="2"/>
    <rect class="cr-win" style="--w:3" x="230" y="144" width="34" height="26" rx="2"/>
    <rect class="cr-win" style="--w:2" x="172" y="124" width="30" height="34" rx="2"/>
    <path class="cr-house__mullion" d="M113 124v34M98 141h30M187 124v34M172 141h30M247 144v26M139 96h22M150 85v22"/>
    <!-- pintu -->
    <path class="cr-door" style="--w:4" d="M136 196v-28a14 14 0 0 1 28 0v28z"/>
    <circle class="cr-house__knob" cx="158" cy="184" r="1.6"/>
    <!-- lampu teras -->
    <circle class="cr-lamp" style="--w:4" cx="128" cy="164" r="3.2"/>
    <circle class="cr-lamp" style="--w:4" cx="172" cy="164" r="3.2"/>
    <!-- tanah & jalan setapak -->
    <path class="cr-house__ground" d="M10 196h300"/>
    <path class="cr-house__path" d="M140 196h20l14 14h-48z"/>
  </svg>`;
  const STARS = Array.from({ length: 26 }, (_, i) => {
    const x = (i * 37 + 11) % 100, y = (i * 53 + 7) % 46, s = 1 + (i % 3) * .6;
    return `<i style="left:${x}%;top:${y}%;width:${s}px;height:${s}px;animation-delay:${(i % 7) * .45}s"></i>`;
  }).join('');

  window.UndanganTheme = {
    render(d, h) {
      const g = d.groom, b = d.bride, e0 = d.events[0] || {};
      const hosts = [g.nick ? `Bp. ${h.esc(g.nick)}` : '', b.nick ? `Ibu ${h.esc(b.nick)}` : ''].filter(Boolean).join(' &amp; ');
      const title = (e) => (e.title === 'Akad Nikah' ? 'Syukuran Rumah Baru' : e.title === 'Resepsi' ? 'Ramah Tamah' : e.title);
      const t = (s) => h.time(s).replace(':', '.');
      const head = (shot, label, text) => `<header class="cr-head"><small${shot ? ` data-shot="${shot}"` : ''}>${label}</small><h2>${text}</h2><span class="cr-head__dots" aria-hidden="true"><i></i><i></i><i></i></span></header>`;

      const host = (p, role) => p.name ? `
        <article class="cr-host" data-reveal>
          ${p.photo ? `<div class="cr-host__photo">${h.img(p.photo, p.name)}</div>` : ''}
          <small>${role}</small><h3>${h.esc(p.name)}</h3>
          ${p.ig ? `<a href="https://instagram.com/${h.esc(p.ig)}" target="_blank" rel="noopener">@${h.esc(p.ig)}</a>` : ''}
        </article>` : '';

      const event = (e) => {
        const dt = h.parseDate(e.start);
        return `
        <article class="cr-event" data-reveal>
          <div class="cr-event__cal" aria-hidden="true"><small>${h.esc(h.date(e.start).split(',')[0])}</small><b>${dt ? dt.getDate() : ''}</b><span>${h.esc(h.date(e.start).replace(/^[^,]+,\s*\d+\s*/, ''))}</span></div>
          <div class="cr-event__body">
            <h3>${h.esc(title(e))}</h3>
            <p class="cr-event__time">Pukul ${h.esc(t(e.start))}${e.end ? '–' + h.esc(t(e.end)) : ' – selesai'} ${h.esc(e.tz || 'WIB')}</p>
            <p class="cr-event__place"><b>${h.esc(e.place)}</b>${e.address ? `<span>${h.esc(e.address)}</span>` : ''}</p>
            <div class="cr-event__btns">
              ${e.maps ? `<a class="cr-btn cr-btn--line" href="${h.esc(h.mapsUrl(e))}" target="_blank" rel="noopener">${I.pin}<span>Denah Lokasi</span></a>` : ''}
              <a class="cr-btn cr-btn--line" href="${h.esc(h.calendarUrl({ ...e, title: title(e) }, d))}" target="_blank" rel="noopener">${I.cal}<span>Simpan Tanggal</span></a>
            </div>
          </div>
        </article>`;
      };
      const cell = (k, label) => `<div><span data-cd="${k}">00</span><small>${label}</small></div>`;

      return `
<!-- Sampul: malam berbintang, untaian lampu, rumah masih gelap; tamu menyalakan lampu untuk masuk -->
<section class="cr-cover" id="cover">
  <div class="cr-sky" aria-hidden="true">${STARS}</div>
  ${GARLAND}
  <div class="cr-c-text">
    <span class="cr-moon" aria-hidden="true"></span>
    <small>Undangan Tasyakuran Rumah Baru</small>
    <h1>Cahaya <em>Rumah</em> Kami</h1>
    <p class="cr-c-host">Keluarga ${hosts}</p>
  </div>
  ${HOUSE("cr-win-a")}
  <div class="cr-c-to"><small>Kepada Yth.</small><b>${h.esc(h.guest || 'Bapak/Ibu/Saudara/i')}</b></div>
  ${e0.start ? `<p class="cr-c-date">${h.esc(h.date(e0.start))} · ${h.esc(t(e0.start))} ${h.esc(e0.tz || 'WIB')}</p>` : ''}
  <button type="button" class="cr-btn cr-btn--glow" data-open>${I.bulb}<span>Nyalakan Lampu</span></button>
</section>

<main id="main">
  <!-- 1. Sambutan & tuan rumah -->
  <section class="cr-sec cr-welcome" data-shot="couple">
    ${head('', 'Alhamdulillah', 'Rumah Kami Kini Bercahaya')}
    <p class="cr-lead" data-reveal>Dengan penuh rasa syukur, kami mengundang Bapak/Ibu/Saudara/i, tetangga, sahabat &amp; kerabat untuk hadir dalam tasyakuran rumah baru kami, berbagi doa dan kehangatan bersama.</p>
    ${d.cover ? `<div class="cr-photo" data-reveal>${h.img(d.cover, 'Rumah baru kami')}</div>` : ''}
    ${d.couplephoto && d.couplephoto !== d.cover ? `<div class="cr-photo cr-photo--round" data-reveal>${h.img(d.couplephoto, 'Foto keluarga')}</div>` : ''}
    <div class="cr-hosts">${host(g, 'Bapak')}${host(b, 'Ibu')}</div>
  </section>

  ${d.quote ? `
  <!-- 2. Doa di bawah bulan sabit -->
  <section class="cr-sec cr-pray">
    <span class="cr-pray__moon" aria-hidden="true"></span>
    ${head('', 'Doa untuk Rumah', 'Semoga Penuh Berkah')}
    <figure class="cr-quote" data-reveal>
      <blockquote>${h.esc(d.quote)}</blockquote>${d.quoteSource ? `<figcaption>${h.esc(d.quoteSource)}</figcaption>` : ''}
    </figure>
  </section>` : ''}

  <!-- 3. Acara & hitung mundur -->
  <section class="cr-sec cr-events">
    ${head('events', 'Waktu &amp; Tempat', 'Rangkaian Acara')}
    ${d.events.map(event).join('')}
    ${e0.start ? `<div class="cr-count" data-countdown="${h.esc(e0.start)}" data-reveal>${cell('d', 'Hari')}${cell('h', 'Jam')}${cell('m', 'Menit')}${cell('s', 'Detik')}</div>` : ''}
  </section>

  ${d.dishes.length ? `
  <section class="cr-sec cr-menu">
    ${head('', 'Jamuan', 'Hidangan Malam Ini')}
    <ul class="cr-dishes" data-reveal>${d.dishes.map((x) => `<li>${h.esc(x)}</li>`).join('')}</ul>
    <p class="cr-note" data-reveal>Mari bersantap bersama dalam suasana hangat kekeluargaan.</p>
  </section>` : ''}

  ${d.story.length ? `
  <section class="cr-sec">
    ${head('story', 'Perjalanan', 'Cerita Rumah Kami')}
    <ol class="cr-story">${d.story.map((s) => `
      <li data-reveal><small>${h.esc(s.date)}</small><h3>${h.esc(s.title)}</h3><p>${h.esc(s.text)}</p></li>`).join('')}
    </ol>
  </section>` : ''}

  ${d.gallery.length ? `
  <section class="cr-sec">
    ${head('gallery', 'Galeri', 'Sudut Rumah Kami')}
    <div class="cr-gallery">${d.gallery.map((u, i) => `
      <button class="cr-shot" data-reveal data-zoom="${h.esc(u)}" aria-label="Perbesar foto ${i + 1}">${h.img(u, 'Foto ' + (i + 1))}</button>`).join('')}
    </div>
  </section>` : ''}

  <section class="cr-sec" id="cr-rsvp">
    ${head('rsvp', 'Kehadiran', 'Konfirmasi Kehadiran')}
    <form class="cr-form" data-rsvp data-reveal>
      <label>Nama<input name="nama" maxlength="60" required autocomplete="name"></label>
      <fieldset class="cr-choice"><legend>Kehadiran</legend>
        <label><input type="radio" name="hadir" value="Hadir" checked><span>Hadir</span></label>
        <label><input type="radio" name="hadir" value="Tidak Hadir"><span>Tidak Hadir</span></label>
        <label><input type="radio" name="hadir" value="Masih Ragu"><span>Ragu</span></label>
      </fieldset>
      <label>Jumlah Tamu<select name="jumlah"><option>1</option><option>2</option><option>3</option><option>4</option><option>5</option></select></label>
      <label>Doa &amp; Ucapan<textarea name="ucapan" rows="3" maxlength="500" placeholder="Tuliskan doa untuk rumah & keluarga kami"></textarea></label>
      <button type="submit" class="cr-btn cr-btn--glow">${I.send}<span>Kirim</span></button>
      <p class="cr-form__done" data-rsvp-done hidden>Terima kasih atas konfirmasi dan doanya.</p>
    </form>
  </section>

  <!-- Tanpa Amplop Digital: di syukuran, tuan rumah yang menjamu tamu (kolom rekening & alamat_kado diabaikan). -->

  <section class="cr-sec">
    ${head('wishes', 'Doa Tamu', 'Doa &amp; Ucapan')}
    <div class="cr-wishes" data-wishes></div>
  </section>

  <footer class="cr-footer">
    <div class="cr-footer__house is-lit" aria-hidden="true">${HOUSE("cr-win-b")}</div>
    <p class="cr-closing" data-reveal>Merupakan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir dan menerangi rumah kami dengan doa.</p>
    <small>Kami yang berbahagia</small>
    <p class="cr-footer__host">Keluarga ${hosts}</p>
    ${d.photoCredit ? `<small class="cr-fine">Foto: ${h.esc(d.photoCredit)}</small>` : ''}
    ${h.brand ? `<small class="cr-fine">Undangan digital oleh ${h.esc(h.brand)}</small>` : ''}
  </footer>
</main>

<div class="cr-lightbox" hidden><button class="cr-lightbox__close" aria-label="Tutup">×</button><img alt=""></div>
<button class="cr-music" data-music aria-label="Putar/hentikan musik">${I.note}</button>`;
    },

    renderWish(w, h) {
      return `<article class="cr-wish"><header><b>${h.esc(w.nama)}</b>${w.kehadiran ? `<span>${h.esc(w.kehadiran)}</span>` : ''}</header><p>${h.esc(w.ucapan)}</p></article>`;
    },

    mount(root) {
      const lb = root.querySelector('.cr-lightbox'), img = lb.querySelector('img');
      const close = () => { lb.hidden = true; img.src = ''; };
      root.querySelectorAll('[data-zoom]').forEach((b) => b.addEventListener('click', () => { if (!b.dataset.zoom) return; img.src = b.dataset.zoom; lb.hidden = false; }));
      lb.addEventListener('click', close);
      document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
    },

    onOpen(root) {
      // lampu taman menyala → jendela menyala bergantian → cahaya hangat memenuhi layar
      const cover = root.querySelector('#cover');
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) { cover.classList.add('is-gone'); return Promise.resolve(); }
      cover.classList.add('is-lit');
      return new Promise((ok) => {
        setTimeout(() => cover.classList.add('is-entering'), 1500);
        setTimeout(() => { if (!document.body.classList.contains('u-slide')) cover.classList.add('is-gone'); ok(); }, 2400);
      });
    },
  };
})();
