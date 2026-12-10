/* Tema 45 — Sisingaan (Khitanan / Sunatan, adat Sunda)
 * Meriah & hangat seperti arak-arakan khitanan di Jawa Barat: si jagoan berpeci & bersarung menunggang
 * tandu singa (sisingaan) yang dipikul para pengusung, diiringi umbul-umbul berkibar. Merah marun, emas oker,
 * krem & sedikit hijau toska; awan mega mendung & tepi tumpal segitiga. Semua ilustrasi SVG orisinal.
 * Sampul: sisingaan berayun naik-turun. "Buka Undangan": umbul-umbul berkibar kencang, mega mendung tersibak,
 * arak-arakan sisingaan berjalan melintas ke kanan, lalu tirai marun menutup menuju halaman pertama.
 *
 * Kolom Sheets (sama seperti tema aqiqah, tanpa tanggal lahir):
 *   anak_nama · anak_panggilan · anak_keterangan ("Putra bungsu · 7 tahun") · anak_arti (opsional) · anak_foto (opsional)
 *   anak_lahir tidak dipakai untuk khitanan (bila diisi tetap ditampilkan kecil di kartu)
 *   pria_* = Ayah · wanita_* = Ibu · foto_sampul = foto si jagoan (opsional, kosong → ilustrasi)
 *   akad_* = acara utama (bawaan "Tasyakuran Khitanan") · resepsi_* = acara kedua (bawaan "Ramah Tamah")
 *   kutipan = doa · jamuan · cerita · galeri · rekening / alamat_kado (opsional)
 */
(function () {
  const svg = (p, vb = '0 0 24 24') => `<svg viewBox="${vb}" aria-hidden="true">${p}</svg>`;
  const I = {
    pin: svg('<path d="M12 21s-6.5-6.2-6.5-11a6.5 6.5 0 0 1 13 0c0 4.8-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.3"/>'),
    cal: svg('<rect x="3.5" y="5" width="17" height="15" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/>'),
    send: svg('<path d="M4 12l16-8-6 16-3-6z"/><path d="M11 14l9-10"/>'),
    flag: svg('<path d="M5 22V5Q5 2 10 2" fill="none"/><path class="f" d="M6.5 5H18V15.5L12.25 20 6.5 15.5Z"/><path class="d" d="M12.25 7.5l2.2 3.2-2.2 3.2-2.2-3.2z"/>'),
    gem: svg('<path d="M12 3l6 9-6 9-6-9z"/>'),
    note: svg('<path fill="currentColor" stroke="none" d="M12 3v10.55A4 4 0 1 0 14 17V7h4V3z"/>'),
  };

  // Awan mega mendung: satu bentuk awan yang diulang mengecil ke tengah (berlapis gradasi), gaya Cirebon yang disederhanakan.
  const CLOUD_D = 'M-52 14C-66 14-66-6-50-6-54-24-30-30-20-16-16-34 12-36 18-18 28-30 50-22 44-6 62-8 66 14 50 16Z';
  const CLOUD = (cls) => `<svg class="ss-cloud ${cls}" viewBox="-70 -40 140 60" aria-hidden="true">
    ${[1, .78, .56, .34].map((s, i) => `<path class="ss-cloud__l${i}" d="${CLOUD_D}" transform="scale(${s})"/>`).join('')}
  </svg>`;

  // Umbul-umbul: tiang bambu melengkung di puncak + kain panjang bergaris tiga warna berekor belah.
  const FLAG = (cls, colors) => {
    const id = 'ssf-' + cls;
    const st = colors.map((c, i) => `<stop offset="${i / colors.length}" stop-color="${c}"/><stop offset="${(i + 1) / colors.length}" stop-color="${c}"/>`).join('');
    return `<svg class="ss-flag ${cls}" viewBox="0 0 70 420" preserveAspectRatio="xMidYMin meet" aria-hidden="true">
      <defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="0">${st}</linearGradient></defs>
      <path class="ss-flag__pole" d="M12 420V46Q12 12 54 5"/>
      <circle class="ss-flag__tip" cx="55" cy="5" r="4"/>
      <g class="ss-flag__cloth">
        <path fill="url(#${id})" d="M14 44H44V326L29 352 14 326Z"/>
        <path class="ss-flag__edge" d="M14 44H44V326L29 352 14 326Z"/>
        <path class="ss-flag__dia" d="M29 70l5 8-5 8-5-8zM29 130l5 8-5 8-5-8zM29 190l5 8-5 8-5-8zM29 250l5 8-5 8-5-8z"/>
      </g>
    </svg>`;
  };

  // Pengusung sisingaan (berpangsi hitam, ikat kepala merah), x = posisi tengah.
  const BEARER = (x, k) => `<g class="ss-bearer ss-bearer--${k}" transform="translate(${x} 0)">
      <path class="ss-bearer__leg ss-bearer__leg--a" d="M-6 204l-3 32"/><path class="ss-bearer__leg ss-bearer__leg--b" d="M6 204l3 32"/>
      <path class="ss-bearer__body" d="M-14 176q14-9 28 0l2 32h-32z"/>
      <path class="ss-bearer__sash" d="M-15 194h30v6h-30z"/>
      <circle class="ss-skin" cx="0" cy="157" r="11"/>
      <path class="ss-bearer__iket" d="M-11.6 156q0-15 11.6-15t11.6 15q-11.6-6-23.2 0z"/>
      <path class="ss-bearer__iket" d="M9 147l10-5-2 10z"/>
      <path class="ss-face-line" d="M-5 158h.01M5 158h.01"/><path class="ss-face-line ss-face-line--thin" d="M-3.5 163q3.5 3 7 0"/>
    </g>`;

  // Rambut surai singa: jumbai bulat bergantian merah & emas di sekeliling kepala.
  const MANE = (cx, cy) => Array.from({ length: 14 }, (_, i) => {
    const a = (i / 14) * Math.PI * 2;
    return `<circle class="ss-mane ss-mane--${i % 2}" cx="${(cx + Math.cos(a) * 33).toFixed(1)}" cy="${(cy + Math.sin(a) * 33).toFixed(1)}" r="13"/>`;
  }).join('');

  // Ilustrasi utama: si jagoan berpeci & bersarung menunggang sisingaan yang dipikul dua pengusung.
  const LION = (id) => `<svg class="ss-lion" viewBox="0 0 320 250" aria-hidden="true">
    <defs>
      <linearGradient id="${id}-fur" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f7d272"/><stop offset="1" stop-color="#d28d2a"/></linearGradient>
      <linearGradient id="${id}-face" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fbe3a2"/><stop offset="1" stop-color="#f0bf5c"/></linearGradient>
      <linearGradient id="${id}-cloth" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c8333c"/><stop offset="1" stop-color="#8e1b26"/></linearGradient>
      <pattern id="${id}-sarung" width="12" height="12" patternUnits="userSpaceOnUse"><rect width="12" height="12" fill="#1f7a72"/><path d="M0 3h12M0 9h12" stroke="#e8b44e" stroke-width="1.6"/><path d="M3 0v12M9 0v12" stroke="#b8323a" stroke-width="1.6" opacity=".9"/></pattern>
    </defs>
    <ellipse class="ss-shadow" cx="160" cy="241" rx="142" ry="7"/>
    <g class="ss-walk">
      ${BEARER(36, 'back')}${BEARER(288, 'front')}
      <g class="ss-ride">
        <path class="ss-tail" d="M90 126C64 124 52 102 62 84"/>
        <circle class="ss-mane ss-mane--0" cx="62" cy="76" r="9"/><circle class="ss-mane ss-mane--1" cx="55" cy="83" r="6"/><circle class="ss-mane ss-mane--1" cx="69" cy="70" r="6"/>
        <g class="ss-legs">
          <rect x="100" y="138" width="18" height="34" rx="8"/><rect x="128" y="142" width="18" height="30" rx="8"/>
          <rect x="196" y="142" width="18" height="30" rx="8"/><rect x="222" y="138" width="18" height="34" rx="8"/>
        </g>
        <g class="ss-paws"><ellipse cx="109" cy="170" rx="11" ry="5"/><ellipse cx="137" cy="170" rx="11" ry="5"/><ellipse cx="205" cy="170" rx="11" ry="5"/><ellipse cx="231" cy="170" rx="11" ry="5"/></g>
        <path class="ss-body" fill="url(#${id}-fur)" d="M92 132C88 100 120 92 165 94 210 92 238 104 240 132 242 160 214 166 165 165 116 166 94 160 92 132Z"/>
        <path class="ss-fur" d="M104 120q6-4 10 0M110 146q6-4 10 0M222 146q6-4 10 0"/>
        <path class="ss-cloth" fill="url(#${id}-cloth)" d="M124 97C150 90 186 90 210 97L214 150Q206 158 198 150 190 158 182 150 174 158 166 150 158 158 150 150 142 158 134 150 126 158 120 150Z"/>
        <path class="ss-trim" d="M121 142Q167 136 213 142"/>
        <g class="ss-tassel"><circle cx="128" cy="156" r="2.4"/><circle cx="144" cy="156" r="2.4"/><circle cx="160" cy="156" r="2.4"/><circle cx="176" cy="156" r="2.4"/><circle cx="192" cy="156" r="2.4"/><circle cx="208" cy="156" r="2.4"/></g>
        <g class="ss-boy">
          <path fill="url(#${id}-sarung)" class="ss-sarung" d="M145 96H187L193 134Q169 141 140 134Z"/>
          <ellipse class="ss-skin" cx="152" cy="137" rx="6.5" ry="4"/><ellipse class="ss-skin" cx="183" cy="137" rx="6.5" ry="4"/>
          <path class="ss-koko" d="M148 100V68Q148 56 166 56 184 56 184 68V100Z"/>
          <path class="ss-selendang" d="M151 60L184 94 180 100 149 69Z"/>
          <path class="ss-collar" d="M159 57L166 66 173 57"/>
          <g class="ss-btns"><circle cx="166" cy="73" r="1.7"/><circle cx="166" cy="81" r="1.7"/><circle cx="166" cy="89" r="1.7"/></g>
          <path class="ss-arm" d="M151 66Q141 82 151 93"/><circle class="ss-skin" cx="153" cy="94" r="5"/>
          <g class="ss-wave"><path class="ss-arm" d="M181 65Q195 57 199 40"/><circle class="ss-skin" cx="200" cy="35" r="5.5"/></g>
          <circle class="ss-skin" cx="150" cy="42" r="3.6"/><circle class="ss-skin" cx="182" cy="42" r="3.6"/>
          <circle class="ss-skin" cx="166" cy="40" r="16"/>
          <path class="ss-peci" d="M150 34V22Q166 15 182 22V34Q166 29 150 34Z"/>
          <path class="ss-peci__band" d="M151 31Q166 26.5 181 31"/>
          <path class="ss-face-line" d="M158 42q3-3.4 6 0M168 42q3-3.4 6 0"/>
          <path class="ss-face-line" d="M161 49q5 5 10 0"/>
          <circle class="ss-cheek" cx="156.5" cy="47.5" r="2.7"/><circle class="ss-cheek" cx="175.5" cy="47.5" r="2.7"/>
        </g>
        <g class="ss-head">
          ${MANE(248, 88)}
          <circle class="ss-mane-in" cx="248" cy="88" r="33"/>
          <circle class="ss-ear" cx="233" cy="62" r="7.5"/><circle class="ss-ear" cx="263" cy="62" r="7.5"/>
          <circle class="ss-ear-in" cx="233" cy="62" r="3.6"/><circle class="ss-ear-in" cx="263" cy="62" r="3.6"/>
          <circle cx="248" cy="89" r="26" fill="url(#${id}-face)"/>
          <path class="ss-brow" d="M233 76q5-4 10 0M253 76q5-4 10 0"/>
          <circle class="ss-eye-w" cx="238" cy="85" r="5.6"/><circle class="ss-eye-w" cx="258" cy="85" r="5.6"/>
          <circle class="ss-eye-p" cx="239" cy="86" r="3.2"/><circle class="ss-eye-p" cx="259" cy="86" r="3.2"/>
          <circle class="ss-eye-h" cx="240.2" cy="84.6" r="1.2"/><circle class="ss-eye-h" cx="260.2" cy="84.6" r="1.2"/>
          <ellipse class="ss-muzzle" cx="243" cy="101" rx="8.5" ry="6.5"/><ellipse class="ss-muzzle" cx="253" cy="101" rx="8.5" ry="6.5"/>
          <path class="ss-tongue" d="M244.5 106q3.5 7 7 0z"/>
          <path class="ss-nose" d="M242 93h12q0 6-6 8.5-6-2.5-6-8.5z"/>
          <path class="ss-face-line ss-face-line--thin" d="M240 106q4 3 8 0 4 3 8 0"/>
          <circle class="ss-cheek" cx="229" cy="97" r="4"/><circle class="ss-cheek" cx="267" cy="97" r="4"/>
          <circle class="ss-crown" cx="248" cy="55" r="6.5"/><circle class="ss-crown-in" cx="248" cy="55" r="2.6"/>
        </g>
      </g>
      <rect class="ss-pole" x="10" y="170" width="300" height="9" rx="4.5"/>
      <path class="ss-pole__node" d="M60 170v9M100 170v9M150 170v9M200 170v9M250 170v9"/>
    </g>
  </svg>`;

  window.UndanganTheme = {
    render(d, h) {
      const c = d.child, g = d.groom, b = d.bride, e0 = d.events[0] || {};
      const nick = c.nick || c.name || 'Si Jagoan';
      const title = (e) => (!e.title || e.title === 'Akad Nikah' ? 'Tasyakuran Khitanan' : e.title === 'Resepsi' ? 'Ramah Tamah' : e.title);
      const t = (s) => h.time(s).replace(':', '.');
      const dt0 = h.parseDate(e0.start);
      const ofLabel = /putri/i.test(c.info) ? 'Putri dari' : 'Putra dari';
      const bornDate = h.date(c.born);
      const parents = [g.name ? `Bapak ${h.esc(g.name)}` : '', b.name ? `Ibu ${h.esc(b.name)}` : ''].filter(Boolean);
      const head = (shot, label, text) => `<header class="ss-head"><small${shot ? ` data-shot="${shot}"` : ''}>${label}</small><h2>${text}</h2></header>`;

      const event = (e) => {
        const dt = h.parseDate(e.start);
        return `
        <article class="ss-event" data-reveal>
          <span class="ss-event__icon" aria-hidden="true">${I.flag}</span>
          <h3>${h.esc(title(e))}</h3>
          <div class="ss-event__date">
            <b>${dt ? dt.getDate() : ''}</b>
            <span>${h.esc(h.date(e.start).replace(/^\S+,?\s*\d+\s*/, '') || h.date(e.start))}</span>
          </div>
          <p class="ss-event__day">${h.esc(h.date(e.start).split(',')[0])} · Pukul ${h.esc(t(e.start))}${e.end ? '–' + h.esc(t(e.end)) : ' – selesai'} ${h.esc(e.tz || 'WIB')}</p>
          <div class="ss-event__place"><b>${h.esc(e.place)}</b>${e.address ? `<span>${h.esc(e.address)}</span>` : ''}</div>
          <div class="ss-event__btns">
            ${e.maps ? `<a class="ss-btn ss-btn--line" href="${h.esc(h.mapsUrl(e))}" target="_blank" rel="noopener">${I.pin}<span>Denah Lokasi</span></a>` : ''}
            <a class="ss-btn ss-btn--line" href="${h.esc(h.calendarUrl({ ...e, title: title(e) }, d))}" target="_blank" rel="noopener">${I.cal}<span>Simpan Tanggal</span></a>
          </div>
        </article>`;
      };

      const cell = (k, label) => `<div><span data-cd="${k}">00</span><small>${label}</small></div>`;
      const gift = (label, main, sub, copy) => `
        <article class="ss-gift" data-reveal>
          <div><small>${label}</small><b>${main}</b>${sub ? `<span>${sub}</span>` : ''}</div>
          <button type="button" class="ss-btn ss-btn--copy" data-copy="${h.esc(copy)}" data-copied="Tersalin">Salin</button>
        </article>`;

      return `
<!-- Sampul: umbul-umbul, mega mendung & arak-arakan sisingaan -->
<section class="ss-cover" id="cover">
  <div class="ss-deco" aria-hidden="true">
    ${CLOUD('ss-cloud--a')}${CLOUD('ss-cloud--b')}${CLOUD('ss-cloud--c')}
    ${FLAG('ss-flag--l', ['#b8323a', '#e3ad45', '#1f7a72'])}
    ${FLAG('ss-flag--r', ['#1f7a72', '#e3ad45', '#b8323a'])}
  </div>
  <div class="ss-c-top">
    <small>Undangan Tasyakuran</small>
    <p class="ss-c-title">Khitanan</p>
  </div>
  <div class="ss-scene">
    ${d.cover ? `<div class="ss-scene__photo">${h.img(d.cover, 'Foto ' + nick)}</div>` : ''}
    ${LION('ssc')}
  </div>
  <div class="ss-c-name">
    <h1>${h.esc(nick)}</h1>
    ${c.name && c.name !== nick ? `<p>${h.esc(c.name)}</p>` : ''}
  </div>
  <div class="ss-guest"><small>Kepada Yth.</small><b>${h.esc(h.guest || 'Bapak/Ibu/Saudara/i')}</b></div>
  ${dt0 ? `<p class="ss-c-date">${h.esc(h.date(e0.start))}</p>` : ''}
  <div class="ss-c-actions">
    <button type="button" class="ss-btn ss-btn--solid" data-open>${I.gem}<span>Buka Undangan</span></button>
  </div>
</section>

<main id="main">
  <!-- 1. Salam pembuka + pengantin sunat -->
  <section class="ss-sec ss-sec--light ss-intro" data-shot="couple">
    <p class="ss-bismillah" lang="ar" dir="rtl" data-reveal>بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ</p>
    <p class="ss-salam" data-reveal><b>Sampurasun.</b> Assalamu’alaikum Warahmatullahi Wabarakatuh</p>
    <p class="ss-lead" data-reveal>Dengan memohon rahmat dan ridha Allah SWT, kami bermaksud menyelenggarakan tasyakuran khitanan putra kami:</p>
    <article class="ss-child" data-reveal>
      <small class="ss-child__tag">Pengantin Sunat</small>
      <div class="ss-child__art">${c.photo ? `<div class="ss-child__photo">${h.img(c.photo, 'Foto ' + nick)}</div>` : LION('ssb')}</div>
      <h3 class="ss-child__name">${h.esc(c.name || nick)}</h3>
      ${c.nick && c.name && c.nick !== c.name ? `<p class="ss-child__nick">Panggilan <b>${h.esc(c.nick)}</b></p>` : ''}
      ${c.info ? `<p class="ss-child__info">${h.esc(c.info)}</p>` : ''}
      ${bornDate ? `<p class="ss-child__born">Lahir ${h.esc(bornDate.replace(/^\S+,?\s*/, ''))}</p>` : ''}
      ${parents.length ? `<p class="ss-child__of"><small>${ofLabel}</small><b>${parents.join('<i>&amp;</i>')}</b></p>` : ''}
    </article>
    ${c.meaning ? `<figure class="ss-meaning" data-reveal><small>Arti Nama</small><p>${h.esc(c.meaning)}</p></figure>` : ''}
  </section>

  ${d.quote ? `
  <!-- 2. Doa -->
  <section class="ss-sec ss-sec--dark ss-pray">
    ${CLOUD('ss-cloud--q1')}${CLOUD('ss-cloud--q2')}
    ${head('', 'Doa untuk Si Jagoan', 'Tumbuh Menjadi Anak Saleh')}
    <figure class="ss-quote" data-reveal>
      <span class="ss-quote__mark" aria-hidden="true">${I.gem}</span>
      <blockquote>${h.esc(d.quote)}</blockquote>${d.quoteSource ? `<figcaption>${h.esc(d.quoteSource)}</figcaption>` : ''}
    </figure>
  </section>` : ''}

  <!-- 3. Acara, lokasi & hitung mundur -->
  <section class="ss-sec ss-sec--light ss-events">
    ${head('events', 'Waktu &amp; Tempat', 'Rangkaian Acara')}
    ${d.events.map(event).join('')}
    ${e0.start ? `<div class="ss-count" data-countdown="${h.esc(e0.start)}" data-shot="countdown" data-reveal>${cell('d', 'Hari')}${cell('h', 'Jam')}${cell('m', 'Menit')}${cell('s', 'Detik')}</div>` : ''}
  </section>

  ${d.dishes.length ? `
  <section class="ss-sec ss-sec--dark ss-menu">
    ${head('', 'Jamuan', 'Hidangan Syukuran')}
    <article class="ss-dishes" data-reveal>
      <ul>${d.dishes.map((x) => `<li>${I.gem}<span>${h.esc(x)}</span></li>`).join('')}</ul>
      <p>Mangga, mari bersantap bersama, berbagi syukur atas khitanan ${h.esc(nick)}.</p>
    </article>
  </section>` : ''}

  ${d.story.length ? `
  <section class="ss-sec ss-sec--light">
    ${head('story', 'Perjalanan Si Jagoan', 'Menuju Hari Bahagia')}
    <ol class="ss-story">${d.story.map((s) => `
      <li data-reveal><span class="ss-story__dot" aria-hidden="true">${I.flag}</span><div><small>${h.esc(s.date)}</small><h3>${h.esc(s.title)}</h3><p>${h.esc(s.text)}</p></div></li>`).join('')}
    </ol>
  </section>` : ''}

  ${d.gallery.length ? `
  <section class="ss-sec ss-sec--dark">
    ${head('gallery', 'Galeri', 'Momen Si Jagoan')}
    <div class="ss-gallery">${d.gallery.map((u, i) => `
      <button class="ss-shot" data-reveal data-zoom="${h.esc(u)}" aria-label="Perbesar foto ${i + 1}">${h.img(u, 'Foto ' + (i + 1))}</button>`).join('')}
    </div>
  </section>` : ''}

  <section class="ss-sec ss-sec--dark" id="ss-rsvp">
    ${head('rsvp', 'Kehadiran', 'Konfirmasi Kehadiran')}
    <form class="ss-form" data-rsvp data-reveal>
      <label>Nama<input name="nama" maxlength="60" required autocomplete="name"></label>
      <fieldset class="ss-choice"><legend>Kehadiran</legend>
        <label><input type="radio" name="hadir" value="Hadir" checked><span>Hadir</span></label>
        <label><input type="radio" name="hadir" value="Tidak Hadir"><span>Tidak Hadir</span></label>
        <label><input type="radio" name="hadir" value="Masih Ragu"><span>Ragu</span></label>
      </fieldset>
      <label>Jumlah Tamu<select name="jumlah"><option>1</option><option>2</option><option>3</option><option>4</option><option>5</option></select></label>
      <label>Doa &amp; Ucapan<textarea name="ucapan" rows="3" maxlength="500" placeholder="Tuliskan doa untuk ${h.esc(nick)}"></textarea></label>
      <button type="submit" class="ss-btn ss-btn--solid">${I.send}<span>Kirim</span></button>
      <p class="ss-form__done" data-rsvp-done hidden>Hatur nuhun atas konfirmasi dan doanya untuk ${h.esc(nick)}.</p>
    </form>
  </section>

  ${d.gifts.length || d.giftAddress ? `
  <section class="ss-sec ss-sec--light ss-gifts">
    ${head('gift', 'Tanda Kasih', 'Kado untuk Si Jagoan')}
    <p class="ss-lead" data-reveal>Doa tulus Anda adalah hadiah terindah bagi ${h.esc(nick)}. Bila ingin memberikan tanda kasih, dapat melalui:</p>
    ${d.gifts.map((x) => gift(h.esc(x.bank), `<span class="ss-num">${h.esc(x.number)}</span>`, x.name ? 'a.n. ' + h.esc(x.name) : '', x.number)).join('')}
    ${d.giftAddress ? gift('Kirim Kado', '', h.esc(d.giftAddress), d.giftAddress) : ''}
  </section>` : ''}

  <section class="ss-sec ss-sec--dark ss-wishes-sec">
    ${head('wishes', 'Doa Tamu', 'Doa &amp; Ucapan')}
    <div class="ss-wishes" data-wishes></div>
  </section>

  <footer class="ss-footer">
    <div class="ss-footer__art">${LION('ssf')}</div>
    <p class="ss-closing" data-reveal>Merupakan kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir dan memberikan doa restu untuk ${h.esc(nick)}.</p>
    <p class="ss-salam ss-salam--end">Hatur nuhun.<br>Wassalamu’alaikum Warahmatullahi Wabarakatuh</p>
    <small>Kami yang berbahagia</small>
    ${parents.length ? `<p class="ss-footer__host">${parents.join(' &amp; ')}</p>` : ''}
    <p class="ss-footer__nick">beserta Ananda ${h.esc(nick)}</p>
    ${d.photoCredit ? `<small class="ss-footer__fine">Foto: ${h.esc(d.photoCredit)}</small>` : ''}
    ${h.brand ? `<small class="ss-footer__fine">Undangan digital oleh ${h.esc(h.brand)}</small>` : ''}
  </footer>
</main>

<div class="ss-lightbox" hidden><button class="ss-lightbox__close" aria-label="Tutup">×</button><img alt=""></div>
<button class="ss-music" data-music aria-label="Putar/hentikan musik">${I.note}</button>`;
    },

    renderWish(w, h) {
      return `<article class="ss-wish"><header><b>${h.esc(w.nama)}</b>${w.kehadiran ? `<span>${h.esc(w.kehadiran)}</span>` : ''}</header><p>${h.esc(w.ucapan)}</p></article>`;
    },

    mount(root) {
      const lb = root.querySelector('.ss-lightbox'), img = lb.querySelector('img');
      const close = () => { lb.hidden = true; img.src = ''; };
      root.querySelectorAll('[data-zoom]').forEach((b) => b.addEventListener('click', () => { if (!b.dataset.zoom) return; img.src = b.dataset.zoom; lb.hidden = false; }));
      lb.addEventListener('click', close);
      document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
    },

    onOpen(root) {
      // umbul-umbul berkibar & mega mendung tersibak → sisingaan berjalan melintas → tirai marun menutup
      const cover = root.querySelector('#cover');
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) { cover.classList.add('is-gone'); return Promise.resolve(); }
      cover.classList.add('is-opening');
      return new Promise((ok) => {
        setTimeout(() => cover.classList.add('is-entering'), 1600);
        setTimeout(() => { if (!document.body.classList.contains('u-slide')) cover.classList.add('is-gone'); ok(); }, 2450);
      });
    },
  };
})();
