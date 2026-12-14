/* Tema 71 — Almamater (Reuni Alumni Kampus / Homecoming)
 * Reuni akbar alumni perguruan tinggi yang anggun & membanggakan: jaket almamater generik dengan emblem perisai fiktif
 * (buku terbuka + bintang), sketsa tinta gedung kampus bertiang dengan menara jam, panji/pennant kampus,
 * "Kartu Alumni" untuk nama tamu, anak tangga & catatan pinggir buku kuliah.
 * Semua ilustrasi digambar orisinal sebagai SVG/CSS di file ini (tanpa warna/lambang kampus sungguhan).
 * Sampul: untaian panji, sketsa gedung kampus, nama singkat besar, Kartu Alumni bertali untuk tamu (`?to=`).
 * "Buka Undangan": gedung kampus tergambar garis demi garis seperti sketsa arsitek, jarum menara jam berputar ke jam acara,
 * panji-panji berkibar membuka, lalu "Welcome Home" + nama penyelenggara muncul dan undangan terbuka.
 *
 * Netral untuk semua agama: tanpa bismillah / ayat. Kutipan hanya tampil bila kolom `kutipan` diisi.
 *
 * Kolom data (tab Reuni):
 *   anak_nama = penyelenggara (mis. "Ikatan Alumni Teknik Sipil …") · anak_panggilan = nama singkat ("Sipil UCN")
 *   anak_angkatan = angkatan ("Angkatan 2002") · anak_keterangan = tagline (opsional) · anak_arti = sambutan panitia (opsional)
 *   pria_nama = ketua panitia (opsional) · narahubung (opsional) · dress_code (opsional) · foto_sampul / anak_foto (opsional)
 *   akad_* = acara 1 (bawaan "Reuni Akbar") · resepsi_* = acara 2 (opsional)
 *   kutipan · jamuan · cerita (semester kenangan) · galeri · rekening / alamat_kado = Iuran (hanya tampil bila diisi)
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
    door: svg('<path d="M4 20.5h16M6 20.5V6l6-3 6 3v14.5"/><path d="M10 20.5v-6h4v6"/>'),
    note: svg('<path fill="currentColor" stroke="none" d="M12 3v10.55A4 4 0 1 0 14 17V7h4V3z"/>'),
    dish: svg('<path d="M3 16h18M5 16a7 7 0 0 1 14 0M12 9V7.5M10 20h4"/>'),
  };
  const C = { maroon: '#6b1d2a', maroonD: '#4a1220', navy: '#1e2b47', brass: '#b5863a', ochre: '#d6a548', paper: '#f7f0e3', ink: '#3a2226' };

  // emblem perisai fiktif: buku terbuka + bintang (tanpa lambang kampus sungguhan)
  const CREST = (cls = '', fill = C.maroon, line = C.ochre) => `<svg class="am-crest ${cls}" viewBox="0 0 100 118" aria-hidden="true">
    <path d="M50 3 93 15v42c0 30-20 48-43 58C27 105 7 87 7 57V15z" fill="${fill}" stroke="${line}" stroke-width="4"/>
    <path d="M50 11 85 21v36c0 25-16 40-35 49-19-9-35-24-35-49V21z" fill="none" stroke="${line}" stroke-width="1.6" opacity=".7"/>
    <path d="M50 22l4.4 9 9.9 1.4-7.2 7 1.7 9.8L50 44.6l-8.8 4.6 1.7-9.8-7.2-7 9.9-1.4z" fill="${line}"/>
    <path d="M22 66q14-8 28-1 14-7 28 1v22q-14-8-28-1-14-7-28 1z" fill="${C.paper}" stroke="${line}" stroke-width="2.4" stroke-linejoin="round"/>
    <path d="M50 65v22M28 71q10-4 17 0M28 77q10-4 17 0M55 71q7-4 17 0M55 77q7-4 17 0" stroke="${fill}" stroke-width="1.8" fill="none"/>
  </svg>`;

  // sketsa gedung kampus bertiang + menara jam. Tiap garis .am-ln (pathLength=1) → bisa "digambar" bergiliran (--i)
  const BLD = ({ cls = '', h = -60, m = 0, id = 'b' } = {}) => {
    const L = [];
    const add = (d) => L.push(d);
    add('M6 240H314');
    add('M64 240V232H256V240'); add('M74 232V224H246V232'); add('M84 224V216H236V224');
    add('M92 216H228V210H92Z');
    [102, 124, 146, 166, 188, 210].forEach((x) => add(`M${x} 210V156M${x + 8} 210V156M${x - 2} 156H${x + 10}M${x - 2} 210H${x + 10}`));
    add('M94 156H226V146H94Z'); add('M94 151H226');
    add('M90 146L160 110L230 146Z'); add('M108 141L160 116L212 141');
    add('M140 120V62'); add('M180 120V62');
    add('M134 62H186V56H134Z');
    add('M174 90A14 14 0 1 1 146 90A14 14 0 1 1 174 90Z');
    add('M160 78V80.5M172 90H169.5M160 102V99.5M148 90H150.5');
    add('M142 56V36H178V56');
    add('M148 56V45A4 4 0 0 1 156 45V56'); add('M164 56V45A4 4 0 0 1 172 45V56');
    add('M136 36H184'); add('M140 36L160 9L180 36');
    add('M160 9V-12');
    add('M10 160L26 146H92'); add('M14 160H92'); add('M20 160V216H92');
    add('M310 160L294 146H228'); add('M228 160H306'); add('M300 160V216H228');
    [30, 50, 70, 240, 260, 280].forEach((x) => [170, 192].forEach((y) => add(`M${x} ${y + 14}V${y + 5}A5 5 0 0 1 ${x + 10} ${y + 5}V${y + 14}Z`)));
    add('M30 146V106'); add('M290 146V106');
    add('M6 240C2 228 12 220 18 229C19 218 33 219 31 231C38 229 41 238 36 240');
    add('M314 240C318 228 308 220 302 229C301 218 287 219 289 231C282 229 279 238 284 240');
    add('M100 141L105 138.5M110 141L117 137.5M203 137.5L210 141M214 139L218 141');
    add('M24 216L28 212M34 216L38 212M44 216L48 212M272 216L276 212M282 216L286 212M292 216L296 212');
    const lines = L.map((d, i) => `<path class="am-ln" pathLength="1" style="--i:${i}" d="${d}"/>`).join('');
    return `<svg class="am-bld ${cls}" viewBox="0 -16 320 262" aria-hidden="true">
      <path class="am-bld__wash" d="M92 216V146L160 110L228 146V216ZM140 120V56H180V120ZM20 216V160H92V216ZM228 216V160H300V216Z"/>
      <circle class="am-bld__face" cx="160" cy="90" r="13"/>
      <g class="am-bld__lines">${lines}</g>
      <g class="am-hands" style="--h:${h}deg;--m:${m}deg"><path class="am-hand am-hand--h" d="M160 90V82"/><path class="am-hand am-hand--m" d="M160 90V78.5"/></g>
      <circle cx="160" cy="90" r="1.6" class="am-bld__pin"/>
      <path class="am-pen am-pen--l" d="M30 107L60 114.5L30 122Z"/>
      <path class="am-pen am-pen--r" d="M290 107L318 114.5L290 122Z"/>
      <path class="am-pen am-pen--t" d="M160 -12L180 -6.5L160 -1Z"/>
    </svg>`;
  };

  // untaian panji (bunting) kampus
  const BUNT = (cls = '') => {
    const cols = [C.maroon, C.navy, C.ochre];
    let flags = '';
    for (let i = 0; i < 9; i++) {
      const x = 8 + i * 44, y = 8 + Math.sin((i / 8) * Math.PI) * 18;
      flags += `<path class="am-bunt__f" style="--i:${i}" d="M${x} ${y}L${x + 36} ${y + 2}L${x + 18} ${y + 36}Z" fill="${cols[i % 3]}"/>`;
    }
    return `<svg class="am-bunt ${cls}" viewBox="0 0 400 60" preserveAspectRatio="none" aria-hidden="true"><path d="M0 6Q200 46 400 6" fill="none" stroke="${C.ink}" stroke-width="1.6" opacity=".55"/>${flags}</svg>`;
  };

  // panji felt besar bertuliskan nama singkat
  const PENNANT = (text, cls = '') => {
    const t = String(text);
    const fit = t.replace(/&[a-z#0-9]+;/g, '.').length > 9 ? ` textLength="170" lengthAdjust="spacingAndGlyphs"` : '';
    return `<svg class="am-pennant ${cls}" viewBox="0 0 300 96" aria-hidden="true">
      <path d="M8 4L296 48L8 92Z" fill="${C.maroon}"/>
      <path d="M8 4h30v88H8z" fill="${C.navy}"/>
      <path d="M44 15L268 48L44 81" fill="none" stroke="${C.ochre}" stroke-width="1.5" stroke-dasharray="5 4"/>
      ${[16, 30, 44, 58, 72].map((y) => `<circle cx="23" cy="${y + 4}" r="2.6" fill="${C.ochre}"/>`).join('')}
      <text x="140" y="57" text-anchor="middle" font-family="'Barlow Condensed', sans-serif" font-weight="700" font-size="30" letter-spacing="2" fill="${C.paper}"${fit}>${t.toUpperCase()}</text>
    </svg>`;
  };

  // jaket almamater generik di gantungan, dengan emblem perisai di dada
  const JACKET = `<svg class="am-jacket" viewBox="0 0 220 236" aria-hidden="true">
    <path d="M110 4a9 9 0 1 1 9 9c-4 0-9 3-9 9" fill="none" stroke="${C.brass}" stroke-width="3.5" stroke-linecap="round"/>
    <path d="M110 22L52 44M110 22l58 22" stroke="${C.brass}" stroke-width="3.5" stroke-linecap="round"/>
    <path d="M70 42l24-8q16 12 32 0l24 8 36 22 14 98-26 6-8-64v94H64v-94l-8 64-26-6 14-98z" fill="${C.maroon}" stroke="${C.maroonD}" stroke-width="3" stroke-linejoin="round"/>
    <path d="M94 34l16 46 16-46q-16 12-32 0z" fill="${C.paper}"/>
    <path d="M94 34l-10 20 14 12 12 14M126 34l10 20-14 12-12 14" fill="${C.maroonD}" fill-opacity=".35" stroke="${C.maroonD}" stroke-width="2.4" stroke-linejoin="round"/>
    <path d="M110 80v116" stroke="${C.maroonD}" stroke-width="2.4"/>
    ${[100, 126, 152, 178].map((y) => `<circle cx="110" cy="${y}" r="3.6" fill="${C.ochre}" stroke="${C.maroonD}" stroke-width="1.4"/>`).join('')}
    <path d="M36 150l26 6M184 150l-26 6M70 168h26M124 168h26" stroke="${C.ochre}" stroke-width="2.4" stroke-linecap="round"/>
    <g transform="translate(130 70) scale(.26)"><path d="M50 3 93 15v42c0 30-20 48-43 58C27 105 7 87 7 57V15z" fill="${C.navy}" stroke="${C.ochre}" stroke-width="6"/><path d="M50 24l4.4 9 9.9 1.4-7.2 7 1.7 9.8L50 46.6l-8.8 4.6 1.7-9.8-7.2-7 9.9-1.4z" fill="${C.ochre}"/><path d="M22 68q14-8 28-1 14-7 28 1v22q-14-8-28-1-14-7-28 1z" fill="${C.paper}"/></g>
  </svg>`;

  // tumpukan anak tangga (dekor timeline)
  const STAIRS = `<svg class="am-stairs" viewBox="0 0 120 70" aria-hidden="true"><path d="M2 68H118M2 68V56H26V44H50V32H74V20H98V8H118V68" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M8 62h12M32 50h12M56 38h12M80 26h12" stroke="currentColor" stroke-width="1" opacity=".5"/></svg>`;

  const BARCODE = (seed) => {
    let x = 0, r = '';
    for (let i = 0; i < 34; i++) { const w = 1 + (((seed >>> (i % 12)) + i * 7) % 3); if (i % 2 === 0) r += `<rect x="${x}" y="0" width="${w}" height="20"/>`; x += w + 0.6; }
    return `<svg class="am-bar" viewBox="0 0 ${x.toFixed(1)} 20" preserveAspectRatio="none" aria-hidden="true">${r}</svg>`;
  };

  window.UndanganTheme = {
    render(d, h) {
      const c = d.child, g = d.groom, e0 = d.events[0] || {};
      const nick = c.nick || (c.name || '').split(' ')[0] || 'Alumni';
      const name = c.name || nick;
      const yearTxt = String(c.year || '').trim();
      const dt0 = h.parseDate(e0.start);
      const evYear = dt0 ? dt0.getFullYear() : 0;
      const yn = Number((yearTxt.match(/\b(19|20)\d{2}\b/) || [])[0] || 0);
      const gap = yn && evYear > yn ? evYear - yn : 0;
      const tagline = c.info || (gap ? `${gap} Tahun Kembali ke Kampus` : 'Kembali ke Kampus Tercinta');
      const title = (e) => (!e.title || e.title === 'Akad Nikah' ? 'Reuni Akbar' : e.title === 'Resepsi' ? 'Ramah Tamah' : e.title);
      const t = (s) => h.time(s).replace(':', '.');
      const photo = d.noPhoto ? '' : d.cover || c.photo;
      const guest = h.guest || 'Bapak/Ibu/Saudara/i';
      const seed = [...(guest + nick)].reduce((a, ch) => (a * 31 + ch.charCodeAt(0)) >>> 0, 7);
      const cardNo = `${yn || 'ALM'}-${String(seed % 10000).padStart(4, '0')}`;
      const roman = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII'];
      // sudut jarum menara jam = jam acara 1
      const hh = dt0 ? dt0.getHours() % 12 : 10, mm = dt0 ? dt0.getMinutes() : 0;
      const hAng = hh * 30 + mm * 0.5, mAng = mm * 6;
      const head = (shot, tag, text) => `<header class="am-head"><span class="am-tag"${shot ? ` data-shot="${shot}"` : ''}><i></i>${tag}<i></i></span><h2>${text}</h2></header>`;
      const digits = String(d.contact || '').replace(/\D/g, '');
      const wa = digits.length >= 9 ? 'https://wa.me/' + (digits.startsWith('0') ? '62' + digits.slice(1) : digits) : '';

      const agenda = (e, i) => {
        const full = h.date(e.start);
        return `
        <article class="am-ag__item">
          <div class="am-ag__time"><small>Sesi ${roman[i] || i + 1}</small><b>${h.esc(t(e.start))}</b><span>${e.end ? 's/d ' + h.esc(t(e.end)) : 's/d selesai'} ${h.esc(e.tz || 'WIB')}</span></div>
          <div class="am-ag__body">
            <h3>${h.esc(title(e))}</h3>
            <p class="am-ag__row">${I.cal}<span>${h.esc(full)}</span></p>
            ${e.place || e.address ? `<p class="am-ag__row">${I.pin}<span>${e.place ? `<b>${h.esc(e.place)}</b>` : ''}${e.address ? `<em>${h.esc(e.address)}</em>` : ''}</span></p>` : ''}
            <div class="am-ag__btns">
              <a class="am-btn am-btn--sm" href="${h.esc(h.mapsUrl(e))}" target="_blank" rel="noopener">${I.pin}<span>Lihat Lokasi</span></a>
              <a class="am-btn am-btn--sm am-btn--line" href="${h.esc(h.calendarUrl({ ...e, title: title(e) }, d))}" target="_blank" rel="noopener">${I.cal}<span>Simpan Tanggal</span></a>
            </div>
          </div>
        </article>`;
      };
      const cell = (k, label) => `<div class="am-face__cell"><span data-cd="${k}">00</span><small>${label}</small></div>`;
      const gift = (label, main, sub, copy) => `
        <article class="am-slip" data-reveal>
          <div class="am-slip__l"><small>${label}</small>${main}${sub ? `<span>${sub}</span>` : ''}</div>
          <button type="button" class="am-btn am-btn--sm am-btn--copy" data-copy="${h.esc(copy)}" data-copied="Tersalin!">Salin</button>
        </article>`;

      return `
<!-- Sampul: untaian panji, sketsa gedung kampus & Kartu Alumni untuk tamu -->
<section class="am-cover" id="cover" data-shot="cover">
  <div class="am-c-frame" aria-hidden="true"></div>
  ${BUNT('am-bunt--cover')}
  <div class="am-c-top">${CREST('am-crest--top')}<p><b>Reuni Akbar Alumni</b>${yearTxt ? `<span>${h.esc(yearTxt)}</span>` : ''}</p></div>
  <div class="am-c-bld">${BLD({ h: hAng, m: mAng, id: 'cv' })}</div>
  <div class="am-c-name">
    <p class="am-c-kicker">Welcome Home</p>
    <h1>${h.esc(nick)}</h1>
    ${name !== nick ? `<p class="am-c-full">${h.esc(name)}</p>` : ''}
    <p class="am-c-tag"><i></i><span>${h.esc(tagline)}</span><i></i></p>
  </div>
  <div class="am-card">
    <i class="am-card__clip" aria-hidden="true"></i>
    <div class="am-card__hd">${CREST('am-crest--card', C.paper, C.ochre)}<span>Kartu Alumni</span><em>${h.esc(nick)}</em></div>
    <div class="am-card__bd">
      <div class="am-card__ph" aria-hidden="true">${I.user}</div>
      <dl>
        <div class="am-card__nm"><dt>Nama</dt><dd>${h.esc(guest)}</dd></div>
        <div class="am-card__meta"><div><dt>Angkatan</dt><dd>${h.esc(yn || yearTxt || '—')}</dd></div><div><dt>No. Anggota</dt><dd>${h.esc(cardNo)}</dd></div></div>
      </dl>
    </div>
    <div class="am-card__ft">${BARCODE(seed)}<span>Tamu Undangan</span></div>
  </div>
  ${dt0 ? `<p class="am-c-date">${I.cal}<span>${h.esc(h.date(e0.start))}</span></p>` : ''}
  <div class="am-c-actions">
    <button type="button" class="am-btn am-btn--big" data-open>${I.door}<span>Buka Undangan</span></button>
  </div>

  <!-- animasi buka: sketsa gedung tergambar → jarum jam berputar → panji berkibar → Welcome Home -->
  <div class="am-op" aria-hidden="true">
    <p class="am-op__cap">Gambar No. ${h.esc(yn || '01')} · Gedung Almamater</p>
    <div class="am-op__bld">${BLD({ cls: 'am-bld--op', h: hAng + 720, m: mAng + 1440, id: 'op' })}</div>
    <div class="am-op__txt">
      <p class="am-op__wh">Welcome Home</p>
      <p class="am-op__org">${h.esc(name)}</p>
      ${yearTxt ? `<p class="am-op__yr">${h.esc(yearTxt)}${gap ? ` · ${gap} Tahun` : ''}</p>` : ''}
    </div>
  </div>
</section>

<main id="main">
  <!-- 1. Sapaan + Alumni -->
  <section class="am-sec am-sec--paper am-alumni" data-shot="couple">
    ${head('', 'Rekan Alumni', 'Selamat Datang Kembali')}
    <p class="am-lead" data-reveal>Kepada Yth. Bapak/Ibu/Saudara/i, rekan-rekan alumni. Bertahun-tahun sejak kita meninggalkan bangku kuliah, kini saatnya pulang ke almamater. Dengan bangga kami mengundang Anda untuk hadir dalam:</p>
    <article class="am-pro" data-reveal>
      <div class="am-pro__art">
        ${photo ? `<figure class="am-photo">${h.img(photo, 'Foto bersama ' + nick)}<figcaption>${h.esc(nick)}${yearTxt ? ' · ' + h.esc(yearTxt) : ''}</figcaption></figure>`
          : `<div class="am-rack">${JACKET}${PENNANT(h.esc(nick), 'am-pennant--rack')}</div>`}
      </div>
      <p class="am-pro__kick">Reuni Akbar Alumni</p>
      <h3 class="am-pro__name">${h.esc(name)}</h3>
      ${name !== nick ? `<p class="am-pro__nick">— ${h.esc(nick)} —</p>` : ''}
      ${yearTxt ? `<span class="am-stamp">${CREST('am-crest--stamp', 'none', C.maroon)}<b>${h.esc(yearTxt)}</b></span>` : ''}
      <p class="am-pro__tag">${h.esc(tagline)}</p>
      ${g.name || d.contact ? `<ul class="am-pro__facts">
        ${g.name ? `<li>${I.user}<span><small>Ketua Panitia</small>${h.esc(g.name)}</span></li>` : ''}
        ${d.contact ? `<li>${I.chat}<span><small>Narahubung</small>${h.esc(d.contact)}</span></li>` : ''}
      </ul>` : ''}
    </article>
    ${c.meaning ? `<figure class="am-letter" data-reveal>
      <small>Sambutan Panitia</small>
      <p>${h.esc(c.meaning)}</p>
      ${g.name ? `<figcaption><span>${h.esc(g.name)}</span><small>Ketua Panitia</small></figcaption>` : ''}
      <i class="am-margin" aria-hidden="true">sampai jumpa di kampus!</i>
    </figure>` : ''}
  </section>

  ${d.quote ? `
  <section class="am-sec am-sec--cream">
    ${head('', 'Catatan Kuliah', 'Sepatah Kata')}
    <figure class="am-quote" data-reveal><blockquote>${h.esc(d.quote)}</blockquote>${d.quoteSource ? `<figcaption>${h.esc(d.quoteSource)}</figcaption>` : ''}</figure>
  </section>` : ''}

  <!-- 2. Homecoming Agenda + menara jam -->
  <section class="am-sec am-sec--maroon am-events">
    ${head('events', 'Homecoming Agenda', 'Rangkaian Acara')}
    <div class="am-ag" data-reveal>
      <header class="am-ag__hd">${CREST('am-crest--ag')}<div><small>Program Acara</small><b>Homecoming Agenda</b></div><span>${h.esc(yn ? `${yn}–${evYear || ''}` : evYear || '')}</span></header>
      ${d.events.map(agenda).join('')}
      <p class="am-ag__note">* datang lebih awal, registrasi ulang di meja panitia</p>
    </div>
    ${d.dress || d.contact ? `<div class="am-notes" data-reveal>
      ${d.dress ? `<p>${I.shirt}<span><small>Dress Code</small>${h.esc(d.dress)}</span></p>` : ''}
      ${d.contact ? `<p>${I.chat}<span><small>Info &amp; Narahubung</small>${h.esc(d.contact)}</span></p>` : ''}
      ${wa ? `<a class="am-btn am-btn--sm am-btn--wa" href="${h.esc(wa)}" target="_blank" rel="noopener">${I.chat}<span>Chat Panitia</span></a>` : ''}
    </div>` : ''}
    ${e0.start ? `<div class="am-tower" data-countdown="${h.esc(e0.start)}" data-shot="countdown" data-reveal>
      <svg class="am-tower__top" viewBox="0 0 200 92" aria-hidden="true"><path d="M100 4V-8M60 62L100 8l40 54M50 62h100M58 92V62h84v30M74 92V74a6 6 0 0 1 12 0v18M114 92V74a6 6 0 0 1 12 0v18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"/><path d="M100 -8l16 5-16 5z" fill="${C.ochre}"/></svg>
      <div class="am-face">
        <i class="am-face__sweep" aria-hidden="true"></i>
        <p class="am-face__cap">Menuju Homecoming</p>
        <div class="am-face__grid">${cell('d', 'Hari')}${cell('h', 'Jam')}${cell('m', 'Menit')}${cell('s', 'Detik')}</div>
      </div>
      <div class="am-tower__base" aria-hidden="true"><i></i><i></i><i></i><i></i></div>
    </div>` : ''}
  </section>

  ${d.dishes.length ? `
  <section class="am-sec am-sec--cream am-menu">
    ${head('', 'Jamuan', 'Hidangan Reuni')}
    <article class="am-menucard" data-reveal>
      ${CREST('am-crest--menu')}
      <p class="am-menucard__h">Menu Jamuan</p>
      <ul>${d.dishes.map((x) => `<li>${h.esc(x)}</li>`).join('')}</ul>
      <p class="am-menucard__f">Disajikan dengan hangat oleh panitia</p>
    </article>
  </section>` : ''}

  ${d.story.length ? `
  <section class="am-sec am-sec--paper am-story-sec">
    ${head('story', 'Kenangan Kampus', 'Semester Demi Semester')}
    <ol class="am-story">${d.story.map((s, i) => `
      <li data-reveal style="--k:${i}"><i class="am-story__yr">${h.esc(s.date)}</i><div class="am-story__card"><small>Semester ${roman[i] || i + 1}</small><h3>${h.esc(s.title)}</h3>${s.text ? `<p>${h.esc(s.text)}</p>` : ''}</div></li>`).join('')}
    </ol>
    <div class="am-story__end" data-reveal>${STAIRS}<p>…dan langkah itu membawa kita kembali ke sini.</p></div>
  </section>` : ''}

  ${d.gallery.length && !d.noPhoto ? `
  <section class="am-sec am-sec--cream">
    ${head('gallery', 'Album Angkatan', 'Galeri Kenangan')}
    <div class="am-gallery">${d.gallery.map((u, i) => `
      <button class="am-shot" data-reveal data-zoom="${h.esc(u)}" aria-label="Perbesar foto ${i + 1}">${h.img(u, 'Foto ' + (i + 1))}</button>`).join('')}
    </div>
  </section>` : ''}

  <!-- RSVP: formulir registrasi alumni -->
  <section class="am-sec am-sec--navy am-rsvp" id="am-rsvp">
    ${head('rsvp', 'Registrasi Alumni', 'Konfirmasi Kehadiran')}
    <form class="am-form" data-rsvp data-reveal>
      <header class="am-form__hd">${CREST('am-crest--form')}<div><small>Formulir</small><b>Registrasi Alumni</b></div><span>No. ${h.esc(cardNo)}</span></header>
      <label>Nama Lengkap<input name="nama" maxlength="60" required autocomplete="name"></label>
      <fieldset class="am-choice"><legend>Kehadiran</legend>
        <label><input type="radio" name="hadir" value="Hadir" checked><span>Hadir</span></label>
        <label><input type="radio" name="hadir" value="Tidak Hadir"><span>Berhalangan</span></label>
        <label><input type="radio" name="hadir" value="Masih Ragu"><span>Ragu</span></label>
      </fieldset>
      <label>Jumlah Orang<select name="jumlah"><option>1</option><option>2</option><option>3</option><option>4</option><option>5</option></select></label>
      <label>Pesan untuk Rekan Alumni<textarea name="ucapan" rows="3" maxlength="500" placeholder="Tulis kabar & pesan untuk rekan-rekan ${h.esc(nick)}"></textarea></label>
      <button type="submit" class="am-btn">${I.send}<span>Daftar Hadir</span></button>
      <p class="am-form__done" data-rsvp-done hidden>Terima kasih, registrasi tercatat. Sampai jumpa di kampus!</p>
      <i class="am-form__stamp" aria-hidden="true">Alumni</i>
    </form>
  </section>

  ${d.gifts.length || d.giftAddress ? `
  <section class="am-sec am-sec--paper am-gifts">
    ${head('gift', 'Dana Abadi', 'Iuran Alumni')}
    <p class="am-lead" data-reveal>Iuran sukarela untuk penyelenggaraan reuni dan dana abadi alumni (beasiswa adik tingkat &amp; kegiatan sosial) dapat disalurkan melalui:</p>
    ${d.gifts.map((x) => gift(h.esc(x.bank), `<b class="am-num">${h.esc(x.number)}</b>`, x.name ? 'a.n. ' + h.esc(x.name) : '', x.number)).join('')}
    ${d.giftAddress ? gift('Kirim ke', '', h.esc(d.giftAddress), d.giftAddress) : ''}
  </section>` : ''}

  <!-- Ucapan: buku tamu alumni -->
  <section class="am-sec am-sec--maroon am-wishes-sec">
    ${head('wishes', 'Buku Tamu', 'Pesan Rekan Alumni')}
    <div class="am-book" data-reveal><div class="am-wishes" data-wishes></div></div>
  </section>

  <footer class="am-footer">
    ${BUNT('am-bunt--foot')}
    <div class="am-footer__bld">${BLD({ cls: 'am-bld--foot', h: hAng, m: mAng, id: 'ft' })}</div>
    <p class="am-footer__big">Welcome Home</p>
    <p class="am-closing" data-reveal>Terima kasih atas perhatian Bapak/Ibu/Saudara/i. Kehadiran rekan-rekan alumni adalah kebanggaan bagi kami dan almamater tercinta.</p>
    <small class="am-footer__cap">Salam hangat dari panitia</small>
    <p class="am-footer__host">${h.esc(name)}</p>
    ${yearTxt || g.name ? `<p class="am-footer__nick">${[yearTxt && h.esc(yearTxt), g.name && 'Ketua Panitia: ' + h.esc(g.name)].filter(Boolean).join(' · ')}</p>` : ''}
    ${CREST('am-crest--foot')}
    ${d.photoCredit ? `<small class="am-footer__fine">Foto: ${h.esc(d.photoCredit)}</small>` : ''}
    ${h.brand ? `<small class="am-footer__fine">Undangan digital oleh ${h.esc(h.brand)}</small>` : ''}
  </footer>
</main>

<div class="am-lightbox" hidden><button class="am-lightbox__close" aria-label="Tutup">×</button><img alt=""></div>
<button class="am-music" data-music aria-label="Putar/hentikan musik">${I.note}</button>`;
    },

    renderWish(w, h) {
      const ini = String(w.nama || '?').trim().charAt(0).toUpperCase() || '?';
      return `<article class="am-wish"><span class="am-wish__ini">${h.esc(ini)}</span><div><header><b>${h.esc(w.nama)}</b>${w.kehadiran ? `<span>${h.esc(w.kehadiran)}</span>` : ''}</header><p>${h.esc(w.ucapan)}</p></div></article>`;
    },

    mount(root) {
      const lb = root.querySelector('.am-lightbox'), img = lb.querySelector('img');
      const close = () => { lb.hidden = true; img.src = ''; };
      root.querySelectorAll('[data-zoom]').forEach((b) => b.addEventListener('click', () => { if (!b.dataset.zoom) return; img.src = b.dataset.zoom; lb.hidden = false; }));
      lb.addEventListener('click', close);
      document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
    },

    onOpen(root) {
      // isi sampul memudar → kertas gambar: gedung kampus tergambar garis demi garis → jarum menara jam berputar ke jam acara
      // → panji berkibar membuka → "Welcome Home" + nama penyelenggara → undangan terbuka
      const cover = root.querySelector('#cover');
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) { cover.classList.add('is-gone'); return Promise.resolve(); }
      cover.classList.add('is-opening');
      return new Promise((ok) => {
        setTimeout(() => cover.classList.add('is-welcome'), 3500);
        setTimeout(() => cover.classList.add('is-leaving'), 4900);
        setTimeout(() => cover.classList.add('is-reveal'), 5200);
        setTimeout(() => { if (!document.body.classList.contains('u-slide')) cover.classList.add('is-gone'); ok(); }, 5600);
      });
    },
  };
})();
