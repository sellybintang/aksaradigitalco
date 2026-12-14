/* Tema 69 — Temu Kangen (Reuni)
 * Reuni nostalgia era 2000-an yang ceria: kaset pita / mixtape berlabel tulisan tangan, simbol rewind, ikon piksel,
 * gelembung pesan singkat ala ponsel jadul ("Pesan Baru: Kapan kumpul lagi?"), stiker, selotip & coretan buku harian.
 * Semua ilustrasi digambar orisinal sebagai SVG/CSS di file ini (tanpa logo sekolah / merek apa pun).
 * Sampul: kaset mixtape berlabel nama angkatan (gulungan berputar pelan), stiker, kartu SMS "Pesan Baru" untuk tamu.
 * "Buka Undangan": kaset meluncur masuk, gulungan berputar kencang & pita tergulung, penghitung "REWIND" mundur dari
 * tahun acara ke tahun angkatan (mis. 2027 → 2007), lalu tombol ▶ PLAY muncul memantul dan undangan terbuka.
 *
 * Netral untuk semua agama: tanpa bismillah / ayat. Kutipan hanya tampil bila kolom `kutipan` diisi.
 *
 * Kolom data (tab Reuni):
 *   anak_nama = penyelenggara (mis. "Alumni SMP Negeri 1 Yogyakarta") · anak_panggilan = nama singkat ("Spensa 07")
 *   anak_angkatan = angkatan ("Angkatan 2007") · anak_keterangan = tagline (opsional) · anak_arti = sambutan panitia (opsional)
 *   pria_nama = ketua panitia (opsional) · narahubung (opsional) · dress_code (opsional) · foto_sampul / anak_foto (opsional)
 *   akad_* = acara 1 (bawaan "Temu Kangen") · resepsi_* = acara 2 (opsional)
 *   kutipan · jamuan · cerita (kenangan) · galeri · rekening / alamat_kado = Iuran (hanya tampil bila diisi)
 */
(function () {
  const svg = (p, vb = '0 0 24 24') => `<svg viewBox="${vb}" aria-hidden="true">${p}</svg>`;
  const I = {
    pin: svg('<path d="M12 21s-6.5-6.2-6.5-11a6.5 6.5 0 0 1 13 0c0 4.8-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.3"/>'),
    cal: svg('<rect x="3.5" y="5" width="17" height="15" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/>'),
    clock: svg('<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>'),
    send: svg('<path d="M4 12l16-8-6 16-3-6z"/><path d="M11 14l9-10"/>'),
    chat: svg('<path d="M20 12.5a7.5 7.5 0 0 1-11 6.6L4 20l1.1-4.5A7.5 7.5 0 1 1 20 12.5z"/>'),
    user: svg('<circle cx="12" cy="8" r="3.6"/><path d="M5 20c.8-4 3.6-6 7-6s6.2 2 7 6"/>'),
    shirt: svg('<path d="M8 3.5 3.5 6.5l2 4 2-1V20.5h9V9.5l2 1 2-4L16 3.5c-.6 1.6-2.2 2.6-4 2.6S8.6 5.1 8 3.5z"/>'),
    note: svg('<path fill="currentColor" stroke="none" d="M12 3v10.55A4 4 0 1 0 14 17V7h4V3z"/>'),
    rew: svg('<path d="M11.5 6v12L3 12zM21 6v12l-8.5-6z" fill="currentColor" stroke="none"/>'),
    play: svg('<path d="M7 4.5v15l12.5-7.5z" fill="currentColor" stroke="none"/>'),
  };
  const C = { ink: '#2b2340', butter: '#ffd977', teal: '#2a9d8f', tealD: '#1f7a70', tomato: '#e8553d', cream: '#fff6e2', pink: '#f6a8a0', tape: '#5b3f33' };
  const K = C.ink;

  // ikon piksel: tiap huruf = warna satu kotak
  const PC = { '#': K, r: C.tomato, y: C.butter, t: C.teal, w: '#fff', p: C.pink };
  const PIX = (rows, cls = '') => {
    const w = rows[0].length, hh = rows.length;
    let r = '';
    rows.forEach((row, y) => [...row].forEach((ch, x) => { if (PC[ch]) r += `<rect x="${x}" y="${y}" width="1.02" height="1.02" fill="${PC[ch]}"/>`; }));
    return `<svg class="tk-pix ${cls}" viewBox="0 0 ${w} ${hh}" shape-rendering="crispEdges" aria-hidden="true">${r}</svg>`;
  };
  const P = {
    heart: ['.##.##.', '#rr#rr#', '#rrrrw#', '#rrrrr#', '.#rrr#.', '..#r#..', '...#...'],
    star: ['....#....', '...#y#...', '...#y#...', '####y####', '#yyyyyyw#', '.#yyyyy#.', '..#yyy#..', '.#yy#yy#.', '.##...##.'],
    smile: ['..####..', '.#yyyy#.', '#yyyyyy#', '#y#yy#y#', '#yyyyyy#', '#y#yy#y#', '.#y##y#.', '..####..'],
    music: ['...#####', '...#ttt#', '...#...#', '...#...#', '.###.###', '####.###', '.##...#.'],
    mail: ['#########', '##wwwww##', '#w#www#w#', '#ww#w#ww#', '#www#www#', '#wwwwwww#', '#########'],
    bolt: ['...###', '..#yy#', '.#yy#.', '#yyyy#', '.#yy#.', '#yy#..', '##....'],
  };

  // kaset pita: kotak 0 0 260 166. reel berputar (kelas .tk-reel), gulungan pita (.tk-pack) bisa membesar/mengecil
  const CAS = ({ body = C.teal, label = C.cream, title = '', sub = '', side = 'A', id = 'tkc', cls = '' }) => {
    const tl = String(title);
    const subFit = String(sub).replace(/&[a-z#0-9]+;/g, '.').length > 24 ? ` textLength="196" lengthAdjust="spacingAndGlyphs"` : '';
    const fit = tl.length > 11 ? ` textLength="148" lengthAdjust="spacingAndGlyphs"` : '';
    const teeth = (cx) => Array.from({ length: 6 }, (_, i) => `<rect x="${cx - 1.6}" y="61" width="3.2" height="5" rx="1" fill="${K}" transform="rotate(${i * 60} ${cx} 72)"/>`).join('');
    const reel = (cx, k) => `<g class="tk-reel tk-reel--${k}"><circle cx="${cx}" cy="72" r="11" fill="#fff" stroke="${K}" stroke-width="2.5"/>${teeth(cx)}<circle cx="${cx}" cy="72" r="3" fill="${K}"/></g>`;
    return `<svg class="tk-cas ${cls}" viewBox="0 0 260 166" aria-hidden="true">
      <defs><clipPath id="${id}-w"><rect x="70" y="56" width="120" height="32" rx="16"/></clipPath></defs>
      <rect x="3" y="3" width="254" height="160" rx="14" fill="${body}" stroke="${K}" stroke-width="4"/>
      ${[[16, 16], [244, 16], [16, 150], [244, 150]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4.5" fill="${C.cream}" stroke="${K}" stroke-width="2"/><path d="M${x - 2.5} ${y}h5" stroke="${K}" stroke-width="1.5"/>`).join('')}
      <rect x="22" y="14" width="216" height="98" rx="7" fill="${label}" stroke="${K}" stroke-width="3"/>
      <rect x="31" y="21" width="22" height="22" rx="4" fill="${K}"/><text x="42" y="38" text-anchor="middle" font-family="'Lilita One', sans-serif" font-size="17" fill="${C.butter}">${side}</text>
      <path d="M62 44H226" stroke="${K}" stroke-width="1.4" opacity=".25"/>
      <text x="64" y="40" font-family="'Caveat', cursive" font-weight="700" font-size="27" fill="${C.tomato}"${fit}>${tl}</text>
      <rect x="22" y="52" width="216" height="40" fill="${C.tomato}"/><rect x="22" y="60" width="216" height="24" fill="${C.butter}"/>
      <path d="M22 52H238M22 92H238" stroke="${K}" stroke-width="2"/>
      <rect x="70" y="56" width="120" height="32" rx="16" fill="#3b3150" stroke="${K}" stroke-width="3"/>
      <g clip-path="url(#${id}-w)">
        <circle class="tk-pack tk-pack--l" cx="96" cy="72" r="25" fill="${C.tape}"/>
        <circle class="tk-pack tk-pack--r" cx="164" cy="72" r="25" fill="${C.tape}"/>
        <rect x="118" y="58" width="24" height="28" fill="#fff" opacity=".12"/>
      </g>
      ${reel(96, 'l')}${reel(164, 'r')}
      <rect x="70" y="56" width="120" height="32" rx="16" fill="none" stroke="${K}" stroke-width="3"/>
      <text x="130" y="105" text-anchor="middle" font-family="'VT323', monospace" font-size="13" letter-spacing="1.5" fill="${K}"${subFit}>${sub}</text>
      <path d="M58 163L70 128H190L202 163" fill="${K}" fill-opacity=".14" stroke="${K}" stroke-width="3" stroke-linejoin="round"/>
      <circle cx="92" cy="147" r="5" fill="${C.cream}" stroke="${K}" stroke-width="2.4"/><circle cx="168" cy="147" r="5" fill="${C.cream}" stroke="${K}" stroke-width="2.4"/>
      <rect x="117" y="139" width="8" height="8" rx="1.5" fill="${K}"/><rect x="135" y="139" width="8" height="8" rx="1.5" fill="${K}"/>
    </svg>`;
  };

  const TAPE = (cls) => `<i class="tk-tape ${cls}" aria-hidden="true"></i>`;
  // titik-titik ponsel: sinyal & baterai piksel
  const BARS = `<span class="tk-bars" aria-hidden="true"><i></i><i></i><i></i><i></i></span>`;
  const BATT = `<span class="tk-batt" aria-hidden="true"><i></i><i></i><i></i></span>`;

  window.UndanganTheme = {
    render(d, h) {
      const c = d.child, g = d.groom, e0 = d.events[0] || {};
      const nick = c.nick || (c.name || '').split(' ')[0] || 'Kawan';
      const name = c.name || nick;
      const yearTxt = String(c.year || '').trim();
      const dt0 = h.parseDate(e0.start);
      const from = dt0 ? dt0.getFullYear() : 2027;
      const yn = Number((yearTxt.match(/\b(19|20)\d{2}\b/) || [])[0] || 0);
      const to = yn && yn < from ? yn : 0;
      const gap = to ? from - to : 0;
      const rwLabel = gap ? `Rewind ${gap} Tahun` : 'Rewind ke Masa Lalu';
      const tagline = c.info || (to ? `Putar ulang ke tahun ${to}` : 'Putar ulang kenangan bersama');
      const title = (e) => (!e.title || e.title === 'Akad Nikah' ? 'Temu Kangen' : e.title === 'Resepsi' ? 'Ramah Tamah' : e.title);
      const t = (s) => h.time(s).replace(':', '.');
      const photo = d.noPhoto ? '' : d.cover || c.photo;
      const head = (shot, tag, text) => `<header class="tk-head"><span class="tk-tag"${shot ? ` data-shot="${shot}"` : ''}>${tag}</span><h2>${text}</h2></header>`;
      const casSub = (yearTxt ? h.esc(yearTxt.toUpperCase()) + ' · ' : '') + 'C-60 · TEMU KANGEN';
      const digits = String(d.contact || '').replace(/\D/g, '');
      const wa = digits.length >= 9 ? 'https://wa.me/' + (digits.startsWith('0') ? '62' + digits.slice(1) : digits) : '';

      const event = (e, i) => {
        const dt = h.parseDate(e.start);
        const full = h.date(e.start);
        const month = full.replace(/^\S+,?\s*\d+\s*/, '');
        return `
        <article class="tk-event ${i % 2 ? 'tk-event--b' : ''}" data-reveal>
          <header class="tk-event__side"><span>SIDE</span><b>${i % 2 ? 'B' : 'A'}</b><em>TRACK 0${i + 1}</em></header>
          <div class="tk-event__body">
            <h3 class="tk-event__title">${h.esc(title(e))}</h3>
            <div class="tk-event__date"><b>${dt ? String(dt.getDate()).padStart(2, '0') : ''}</b><div><small>${h.esc(full.split(',')[0])}</small><span>${h.esc(month)}</span></div></div>
            <p class="tk-event__time">${I.clock}<span>Pukul ${h.esc(t(e.start))}${e.end ? '–' + h.esc(t(e.end)) : ' – selesai'} ${h.esc(e.tz || 'WIB')}</span></p>
            ${e.place || e.address ? `<div class="tk-event__place">${I.pin}<div>${e.place ? `<b>${h.esc(e.place)}</b>` : ''}${e.address ? `<span>${h.esc(e.address)}</span>` : ''}</div></div>` : ''}
            <div class="tk-event__btns">
              ${e.maps ? `<a class="tk-btn tk-btn--sm" href="${h.esc(h.mapsUrl(e))}" target="_blank" rel="noopener">${I.pin}<span>Lihat Lokasi</span></a>` : ''}
              <a class="tk-btn tk-btn--sm tk-btn--cream" href="${h.esc(h.calendarUrl({ ...e, title: title(e) }, d))}" target="_blank" rel="noopener">${I.cal}<span>Simpan Tanggal</span></a>
            </div>
          </div>
        </article>`;
      };
      const cell = (k, label) => `<div class="tk-lcd__cell"><span data-cd="${k}">00</span><small>${label}</small></div>`;
      const gift = (label, main, sub, copy) => `
        <article class="tk-gift" data-reveal>
          <div><small>${label}</small>${main}${sub ? `<span>${sub}</span>` : ''}</div>
          <button type="button" class="tk-btn tk-btn--copy" data-copy="${h.esc(copy)}" data-copied="Tersalin!">Salin</button>
        </article>`;

      return `
<!-- Sampul: kaset mixtape, stiker piksel & kartu SMS "Pesan Baru" -->
<section class="tk-cover" id="cover" data-shot="cover">
  <div class="tk-c-bg" aria-hidden="true">
    <span class="tk-fl" style="left:6%;top:7%;width:9%;--r:-12deg">${PIX(P.heart)}</span>
    <span class="tk-fl" style="left:84%;top:9%;width:10%;--r:10deg;--d:-1s">${PIX(P.star)}</span>
    <span class="tk-fl" style="left:4%;top:50%;width:9%;--r:8deg;--d:-2s">${PIX(P.music)}</span>
    <span class="tk-fl" style="left:87%;top:47%;width:9%;--r:-8deg;--d:-.5s">${PIX(P.smile)}</span>
    <span class="tk-fl" style="left:8%;top:86%;width:8%;--r:14deg;--d:-1.5s">${PIX(P.bolt)}</span>
    <span class="tk-fl" style="left:85%;top:85%;width:9%;--r:-10deg;--d:-2.4s">${PIX(P.heart)}</span>
  </div>
  <div class="tk-c-top"><span class="tk-chip">${I.rew}<span>Temu Kangen${yearTxt ? ' · ' + h.esc(yearTxt) : ''}</span></span></div>
  <div class="tk-c-cas">
    ${CAS({ title: h.esc(nick), sub: casSub, id: 'tkcv' })}
    <span class="tk-sticker tk-sticker--kangen" aria-hidden="true">Kangen Berat!</span>
    ${TAPE('tk-tape--cas')}
  </div>
  <div class="tk-c-name">
    <p class="tk-c-kicker">${I.rew}<span>${h.esc(rwLabel)}</span></p>
    <h1>${h.esc(nick)}</h1>
    ${name !== nick ? `<p class="tk-c-full">${h.esc(name)}</p>` : ''}
  </div>
  <div class="tk-sms tk-sms--cover">
    <div class="tk-sms__bar">${BARS}<span>${PIX(P.mail, 'tk-sms__ico')} PESAN BARU</span>${BATT}</div>
    <p class="tk-sms__msg">Kapan kumpul lagi? Ini undangannya, jangan sampai nggak datang ya!</p>
    <p class="tk-sms__to"><small>Untuk</small><b>${h.esc(h.guest || 'Bapak/Ibu/Saudara/i')}</b></p>
  </div>
  ${dt0 ? `<p class="tk-c-date">${I.cal}<span>${h.esc(h.date(e0.start))}</span></p>` : ''}
  <div class="tk-c-actions">
    <button type="button" class="tk-btn tk-btn--big" data-open>${I.play}<span>Buka Undangan</span></button>
  </div>

  <!-- animasi buka: kaset masuk → rewind → play -->
  <div class="tk-op" aria-hidden="true">
    <div class="tk-op__cas">${CAS({ body: C.tomato, label: C.cream, title: h.esc(nick), sub: casSub, side: 'A', id: 'tkop' })}</div>
    <div class="tk-op__rw">
      <p class="tk-op__lab">${I.rew}<span>${gap ? `REWIND ${gap} TAHUN` : 'REWIND'}</span></p>
      <div class="tk-op__lcd"><span data-rw data-from="${from}" data-to="${to || from - 10}">${from}</span></div>
    </div>
    <span class="tk-op__play">${I.play}</span>
    <p class="tk-op__now">▶ PLAY · ${h.esc(to ? 'Selamat datang kembali di ' + to : 'Selamat datang kembali')}</p>
  </div>
</section>

<main id="main">
  <!-- 1. Sapaan + Geng -->
  <section class="tk-sec tk-sec--cream tk-geng" data-shot="couple">
    <p class="tk-hello" data-reveal><span>Halo, Kawan-kawan!</span></p>
    <p class="tk-lead" data-reveal>Sudah lama nggak bertukar kabar? Saatnya memutar ulang kenangan. Dengan senang hati kami mengundang Bapak/Ibu/Saudara/i, kawan-kawan seangkatan, untuk hadir di acara temu kangen:</p>
    <article class="tk-binder" data-reveal>
      <div class="tk-binder__holes" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></div>
      <div class="tk-binder__art">
        ${photo ? `<figure class="tk-pol">${TAPE('tk-tape--l')}${h.img(photo, 'Foto bersama ' + nick)}<figcaption>${h.esc(nick)} ♥</figcaption></figure>`
          : `<div class="tk-art">${CAS({ body: C.butter, title: h.esc(nick), sub: casSub, side: 'B', id: 'tkgg' })}
            <span class="tk-art__p tk-art__p--1">${PIX(P.heart)}</span><span class="tk-art__p tk-art__p--2">${PIX(P.star)}</span><span class="tk-art__p tk-art__p--3">${PIX(P.smile)}</span></div>`}
      </div>
      <h3 class="tk-binder__name">${h.esc(name)}</h3>
      ${name !== nick ? `<p class="tk-binder__nick">a.k.a. <b>${h.esc(nick)}</b></p>` : ''}
      <div class="tk-binder__chips">
        ${yearTxt ? `<span class="tk-sticker tk-sticker--teal">${h.esc(yearTxt)}</span>` : ''}
      </div>
      <p class="tk-binder__tag">${h.esc(tagline)}</p>
      ${g.name || d.contact ? `<ul class="tk-binder__facts">
        ${g.name ? `<li>${I.user}<span><small>Ketua Panitia</small>${h.esc(g.name)}</span></li>` : ''}
        ${d.contact ? `<li>${I.chat}<span><small>Narahubung</small>${h.esc(d.contact)}</span></li>` : ''}
      </ul>` : ''}
    </article>
    ${c.meaning ? `<figure class="tk-diary" data-reveal>${TAPE('tk-tape--c')}<small>Kata Panitia</small><p>${h.esc(c.meaning)}</p></figure>` : ''}
  </section>

  ${d.quote ? `
  <section class="tk-sec tk-sec--butter">
    ${head('', 'Liner Notes', 'Sepatah Kata')}
    <figure class="tk-quote" data-reveal><blockquote>${h.esc(d.quote)}</blockquote>${d.quoteSource ? `<figcaption>${h.esc(d.quoteSource)}</figcaption>` : ''}</figure>
  </section>` : ''}

  <!-- 2. Acara (Side A / Side B) + penghitung kaset -->
  <section class="tk-sec tk-sec--teal tk-events">
    ${head('events', 'Side A &amp; Side B', 'Rangkaian Acara')}
    <div class="tk-events__list">${d.events.map(event).join('')}</div>
    ${d.dress || d.contact ? `<div class="tk-notes" data-reveal>
      ${d.dress ? `<p>${I.shirt}<span><small>Dress Code</small>${h.esc(d.dress)}</span></p>` : ''}
      ${d.contact ? `<p>${I.chat}<span><small>Info &amp; Narahubung</small>${h.esc(d.contact)}</span></p>` : ''}
      ${wa ? `<a class="tk-btn tk-btn--sm" href="${h.esc(wa)}" target="_blank" rel="noopener">${I.chat}<span>Chat Panitia</span></a>` : ''}
    </div>` : ''}
    ${e0.start ? `<div class="tk-deck" data-countdown="${h.esc(e0.start)}" data-shot="countdown" data-reveal>
      <p class="tk-deck__cap"><i class="tk-rec" aria-hidden="true"></i><span>Menuju Hari H</span></p>
      <div class="tk-lcd">${cell('d', 'Hari')}${cell('h', 'Jam')}${cell('m', 'Menit')}${cell('s', 'Detik')}</div>
      <div class="tk-deck__keys" aria-hidden="true"><span>${I.rew}</span><span class="is-on">${I.play}</span><span><i></i></span></div>
    </div>` : ''}
  </section>

  ${d.dishes.length ? `
  <section class="tk-sec tk-sec--butter tk-menu">
    ${head('', 'Jajan Bareng', 'Menu Kumpul')}
    <article class="tk-receipt" data-reveal>
      <p class="tk-receipt__h">KANTIN ${h.esc(nick.toUpperCase())}</p>
      <ul>${d.dishes.map((x, i) => `<li><span>${PIX(i % 2 ? P.star : P.heart)}</span><b>${h.esc(x)}</b></li>`).join('')}</ul>
      <p class="tk-receipt__f">Semua sudah disiapkan panitia. Tinggal datang, ngobrol &amp; makan!</p>
    </article>
  </section>` : ''}

  ${d.story.length ? `
  <section class="tk-sec tk-sec--cream tk-story-sec">
    ${head('story', 'Tracklist Kenangan', 'Putar Ulang Masa Itu')}
    <ol class="tk-story">${d.story.map((s, i) => `
      <li data-reveal><span class="tk-story__no">TRACK ${String(i + 1).padStart(2, '0')}</span><div><small>${h.esc(s.date)}</small><h3>${h.esc(s.title)}</h3>${s.text ? `<p>${h.esc(s.text)}</p>` : ''}</div></li>`).join('')}
    </ol>
  </section>` : ''}

  ${d.gallery.length && !d.noPhoto ? `
  <section class="tk-sec tk-sec--pink">
    ${head('gallery', 'Foto Jadul', 'Galeri Kenangan')}
    <div class="tk-gallery">${d.gallery.map((u, i) => `
      <button class="tk-shot" data-reveal data-zoom="${h.esc(u)}" aria-label="Perbesar foto ${i + 1}">${h.img(u, 'Foto ' + (i + 1))}</button>`).join('')}
    </div>
  </section>` : ''}

  <!-- RSVP: layar balas pesan ponsel jadul -->
  <section class="tk-sec tk-sec--tomato tk-rsvp" id="tk-rsvp">
    ${head('rsvp', 'Balas Pesan', 'Konfirmasi Kehadiran')}
    <div class="tk-phone" data-reveal>
      <i class="tk-phone__spk" aria-hidden="true"></i>
      <form class="tk-screen" data-rsvp>
        <div class="tk-sms__bar">${BARS}<span>BALAS PESAN</span>${BATT}</div>
        <label>Nama<input name="nama" maxlength="60" required autocomplete="name"></label>
        <fieldset class="tk-choice"><legend>Kehadiran</legend>
          <label><input type="radio" name="hadir" value="Hadir" checked><span>Hadir</span></label>
          <label><input type="radio" name="hadir" value="Tidak Hadir"><span>Tidak</span></label>
          <label><input type="radio" name="hadir" value="Masih Ragu"><span>Ragu</span></label>
        </fieldset>
        <label>Jumlah<select name="jumlah"><option>1</option><option>2</option><option>3</option><option>4</option><option>5</option></select></label>
        <label>Pesan<textarea name="ucapan" rows="3" maxlength="500" placeholder="Tulis pesan untuk kawan-kawan ${h.esc(nick)}"></textarea></label>
        <button type="submit" class="tk-btn tk-btn--ink">${I.send}<span>Kirim</span></button>
        <p class="tk-form__done" data-rsvp-done hidden>Pesan terkirim ✓ Sampai ketemu di temu kangen!</p>
      </form>
      <div class="tk-phone__keys" aria-hidden="true">${['1', '2', '3', '4', '5', '6', '*', '0', '#'].map((k) => `<i>${k}</i>`).join('')}</div>
    </div>
  </section>

  ${d.gifts.length || d.giftAddress ? `
  <section class="tk-sec tk-sec--butter tk-gifts">
    ${head('gift', 'Iuran', 'Kas Temu Kangen')}
    <p class="tk-lead" data-reveal>Iuran sukarela untuk kas acara (konsumsi, dokumentasi &amp; kenang-kenangan) dapat dikirim melalui:</p>
    ${d.gifts.map((x) => gift(h.esc(x.bank), `<b class="tk-num">${h.esc(x.number)}</b>`, x.name ? 'a.n. ' + h.esc(x.name) : '', x.number)).join('')}
    ${d.giftAddress ? gift('Kirim ke', '', h.esc(d.giftAddress), d.giftAddress) : ''}
  </section>` : ''}

  <!-- Ucapan: kotak masuk SMS -->
  <section class="tk-sec tk-sec--teal tk-wishes-sec">
    ${head('wishes', 'Kotak Masuk', 'Ucapan Kawan-kawan')}
    <div class="tk-inbox" data-reveal>
      <div class="tk-sms__bar">${BARS}<span>${PIX(P.mail, 'tk-sms__ico')} KOTAK MASUK</span>${BATT}</div>
      <div class="tk-wishes" data-wishes></div>
    </div>
  </section>

  <footer class="tk-footer">
    <div class="tk-footer__cas">${CAS({ body: C.teal, title: h.esc(nick), sub: casSub, side: 'B', id: 'tkft' })}</div>
    <p class="tk-footer__big">Sampai Ketemu, Kawan!</p>
    <p class="tk-closing" data-reveal>Terima kasih sudah meluangkan waktu. Kehadiran Bapak/Ibu/Saudara/i akan membuat temu kangen ${h.esc(nick)} semakin seru &amp; penuh cerita.</p>
    <small class="tk-footer__cap">Salam hangat dari panitia</small>
    <p class="tk-footer__host">${h.esc(name)}</p>
    ${yearTxt ? `<p class="tk-footer__nick">${h.esc(yearTxt)}${g.name ? ' · Ketua Panitia: ' + h.esc(g.name) : ''}</p>` : g.name ? `<p class="tk-footer__nick">Ketua Panitia: ${h.esc(g.name)}</p>` : ''}
    <p class="tk-footer__stop">■ STOP · SIDE B SELESAI</p>
    ${d.photoCredit ? `<small class="tk-footer__fine">Foto: ${h.esc(d.photoCredit)}</small>` : ''}
    ${h.brand ? `<small class="tk-footer__fine">Undangan digital oleh ${h.esc(h.brand)}</small>` : ''}
  </footer>
</main>

<div class="tk-lightbox" hidden><button class="tk-lightbox__close" aria-label="Tutup">×</button><img alt=""></div>
<button class="tk-music" data-music aria-label="Putar/hentikan musik">${I.note}</button>`;
    },

    renderWish(w, h) {
      return `<article class="tk-wish"><span class="tk-wish__ico">${PIX(P.mail)}</span><div><header><b>${h.esc(w.nama)}</b>${w.kehadiran ? `<span>${h.esc(w.kehadiran)}</span>` : ''}</header><p>${h.esc(w.ucapan)}</p></div></article>`;
    },

    mount(root) {
      const lb = root.querySelector('.tk-lightbox'), img = lb.querySelector('img');
      const close = () => { lb.hidden = true; img.src = ''; };
      root.querySelectorAll('[data-zoom]').forEach((b) => b.addEventListener('click', () => { if (!b.dataset.zoom) return; img.src = b.dataset.zoom; lb.hidden = false; }));
      lb.addEventListener('click', close);
      document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
    },

    onOpen(root) {
      // isi sampul memudar → kaset meluncur masuk → gulungan berputar kencang, penghitung tahun mundur (REWIND)
      // → tombol ▶ PLAY memantul → undangan terbuka
      const cover = root.querySelector('#cover');
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) { cover.classList.add('is-gone'); return Promise.resolve(); }
      cover.classList.add('is-opening');
      const num = cover.querySelector('[data-rw]');
      const from = Number(num.dataset.from), to = Number(num.dataset.to);
      setTimeout(() => {
        const t0 = performance.now(), dur = 1500;
        const step = (now) => {
          const p = Math.min(1, (now - t0) / dur), e = p < .5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
          num.textContent = String(Math.round(from - (from - to) * e));
          if (p < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      }, 900);
      return new Promise((ok) => {
        setTimeout(() => cover.classList.add('is-play'), 2550);
        setTimeout(() => cover.classList.add('is-leaving'), 3500);
        setTimeout(() => cover.classList.add('is-reveal'), 3800);
        setTimeout(() => { if (!document.body.classList.contains('u-slide')) cover.classList.add('is-gone'); ok(); }, 4200);
      });
    },
  };
})();
