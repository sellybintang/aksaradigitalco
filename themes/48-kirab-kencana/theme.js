/* Tema 48 — Kirab Kencana (Khitanan / Sunatan, adat Jawa)
 * Anggun & khidmat seperti kirab pengantin sunat di Solo–Yogyakarta: si jagoan berbeskap hitam & blangkon sogan
 * menunggang kuda putih berhias, dipayungi payung agung keemasan yang dibawa abdi dalem berlurik.
 * Cokelat sogan, cokelat tua, krem, emas antik & sedikit hijau tua; gunungan (kayon), pita batik parang & kawung,
 * hiasan janur, dan aksen gong gamelan. Semua ilustrasi SVG orisinal.
 * Sampul: kirab berjalan pelan, payung bergoyang. "Buka Undangan": tulisan memudar, kirab melintas ke kanan sambil
 * payung berputar, dua panel batik kawung menutup membawa separuh gunungan sampai bertemu di tengah, lalu
 * terbelah lagi (seperti kelir wayang dibuka) menuju halaman pertama.
 *
 * Kolom Sheets (sama seperti tema khitanan lain, tanpa tanggal lahir):
 *   anak_nama · anak_panggilan · anak_keterangan ("Putra sulung · 9 tahun") · anak_arti (opsional) · anak_foto (opsional)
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
    // gong gamelan tergantung di rancakan
    gong: svg('<path d="M3.5 21V6.5Q12 2 20.5 6.5V21"/><path d="M9 5.2V8M15 5.2V8"/><circle class="f" cx="12" cy="13.5" r="5.6"/><circle class="d" cx="12" cy="13.5" r="2"/>'),
    // payung agung kecil
    payung: svg('<path class="f" d="M3.5 12Q12 2 20.5 12Z"/><path d="M12 12v9M12 4V2.5M3.5 12q1.4 1.6 2.8 0 1.4 1.6 2.8 0 1.4 1.6 2.9 0 1.4 1.6 2.8 0 1.4 1.6 2.8 0 1.4 1.6 2.8 0"/>'),
    kawung: svg('<g class="f"><ellipse cx="12" cy="6.5" rx="3" ry="5"/><ellipse cx="12" cy="17.5" rx="3" ry="5"/><ellipse cx="6.5" cy="12" rx="5" ry="3"/><ellipse cx="17.5" cy="12" rx="5" ry="3"/></g><circle class="d" cx="12" cy="12" r="1.6"/>'),
    note: svg('<path fill="currentColor" stroke="none" d="M12 3v10.55A4 4 0 1 0 14 17V7h4V3z"/>'),
  };

  // Gunungan / kayon: bentuk daun-gunung, pohon hayat bercabang ikal, gapura di kaki, dua garis tepi emas.
  const BRANCH = [0, 1, 2, 3, 4].map((i) => {
    const y = 78 + i * 30, w = 16 + i * 10;
    return `M100 ${y}C${100 + w * .5} ${y - 12} ${100 + w} ${y - 8} ${100 + w} ${y + 4}C${100 + w} ${y + 13} ${100 + w * .55} ${y + 13} ${100 + w * .6} ${y + 4}`;
  }).join('');
  const LEAF = [[124, 70], [140, 98], [152, 128], [162, 160], [150, 188], [118, 112], [130, 150]]
    .map(([x, y]) => `<path d="M${x} ${y}q5-7 0-12q-5 5 0 12z"/><path d="M${200 - x} ${y}q5-7 0-12q-5 5 0 12z"/>`).join('');
  const GUNUNGAN = (cls, id) => `<svg class="kk-gunungan ${cls}" viewBox="0 0 200 292" aria-hidden="true">
    <defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5a3519"/><stop offset="1" stop-color="#24140a"/></linearGradient></defs>
    <path class="kk-g__body" fill="url(#${id})" d="M100 4C122 34 160 98 180 168C192 214 180 250 156 260H44C20 250 8 214 20 168C40 98 78 34 100 4Z"/>
    <path class="kk-g__in" d="M100 4C122 34 160 98 180 168C192 214 180 250 156 260H44C20 250 8 214 20 168C40 98 78 34 100 4Z" transform="translate(100 150) scale(.88) translate(-100 -146)"/>
    <path class="kk-g__tree" d="M100 236V34${BRANCH}"/>
    <path class="kk-g__tree" d="${BRANCH}" transform="translate(200 0) scale(-1 1)"/>
    <g class="kk-g__leaf">${LEAF}</g>
    <path class="kk-g__flame" d="M100 18v-8M92 30l-4-6M108 30l4-6"/>
    <path class="kk-g__gate" d="M70 260V224L82 216V206L100 192L118 206V216L130 224V260Z"/>
    <path class="kk-g__door" d="M91 260V234Q100 224 109 234V260M100 236V260M82 224H118"/>
    <path class="kk-g__base" d="M30 260H170L178 272H22ZM12 272H188V286H12Z"/>
  </svg>`;

  // Janur kuning melengkung dengan untaian janur tergantung (hiasan sudut sampul).
  const JANUR = (cls) => `<svg class="kk-janur ${cls}" viewBox="0 0 130 170" aria-hidden="true">
    <path class="kk-janur__arc" d="M-4 8Q72 -2 118 46"/>
    <path class="kk-janur__arc kk-janur__arc--in" d="M-4 15Q66 7 110 50"/>
    ${[[18, 7, 46], [40, 6, 70], [62, 9, 92], [84, 17, 66], [104, 32, 44]].map(([x, y, l], i) => `
      <path class="kk-janur__strip kk-janur__strip--${i % 2}" d="M${x} ${y}${Array.from({ length: Math.round(l / 8) }, (_, k) => `l${k % 2 ? -3.5 : 3.5} 8`).join('')}"/>
      <path class="kk-janur__tip" d="M${x + (Math.round(l / 8) % 2 ? 3.5 : 0)} ${y + Math.round(l / 8) * 8}q4 6 0 12q-4-6 0-12z"/>`).join('')}
    <circle class="kk-janur__knot" cx="118" cy="46" r="4"/>
    <path class="kk-janur__tip" d="M118 50q6 10 0 22q-6-12 0-22z"/>
  </svg>`;

  // Ilustrasi utama: kirab pengantin sunat — si jagoan berbeskap & blangkon di atas kuda putih berhias,
  // dipayungi payung agung emas yang dibawa abdi dalem berlurik.
  const KIRAB = (id) => `<svg class="kk-kirab" viewBox="14 -48 280 292" aria-hidden="true">
    <defs>
      <linearGradient id="${id}-gold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f3dc9a"/><stop offset=".55" stop-color="#d1a850"/><stop offset="1" stop-color="#9c7428"/></linearGradient>
      <linearGradient id="${id}-horse" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fbf6ec"/><stop offset="1" stop-color="#ddd0b8"/></linearGradient>
      <pattern id="${id}-parang" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(0)">
        <rect width="10" height="10" fill="#6b3f1f"/><path d="M-3 13L13-3M-3 3L3-3M7 13L13 7" stroke="#e2c27a" stroke-width="3.2"/><path d="M-3 13L13-3M-3 3L3-3M7 13L13 7" stroke="#6b3f1f" stroke-width="1" stroke-dasharray="1.6 1.6"/><circle cx="2.5" cy="2.5" r=".9" fill="#e2c27a"/><circle cx="7.5" cy="7.5" r=".9" fill="#e2c27a"/>
      </pattern>
      <pattern id="${id}-jarik" width="8" height="8" patternUnits="userSpaceOnUse">
        <rect width="8" height="8" fill="#efe1c2"/><path d="M-2 10L10-2M-2 2L2-2M6 10L10 6" stroke="#7a4a22" stroke-width="2.2"/>
      </pattern>
      <pattern id="${id}-lurik" width="6" height="6" patternUnits="userSpaceOnUse">
        <rect width="6" height="6" fill="#3d4a33"/><path d="M1 0V6" stroke="#1f2a1c" stroke-width="1.4"/><path d="M4 0V6" stroke="#8a6a3a" stroke-width=".8"/>
      </pattern>
    </defs>
    <ellipse class="kk-shadow" cx="160" cy="238" rx="138" ry="6"/>
    <g class="kk-walk">
      <!-- abdi dalem pembawa payung -->
      <g class="kk-abdi">
        <path fill="url(#${id}-jarik)" class="kk-abdi__jarik" d="M34 182H62L64 230H32Z"/>
        <ellipse class="kk-sole" cx="40" cy="232" rx="6" ry="2.6"/><ellipse class="kk-sole" cx="57" cy="232" rx="6" ry="2.6"/>
        <path fill="url(#${id}-lurik)" class="kk-abdi__surjan" d="M32 148Q48 138 64 148L66 186H30Z"/>
        <path class="kk-abdi__sabuk" d="M30.6 176H65.4V181H30.6Z"/>
        <circle class="kk-skin" cx="48" cy="128" r="10.5"/>
        <path class="kk-blangkon" d="M37.4 128Q37.6 114 48 114Q58.4 114 58.6 128Q48 121 37.4 128Z"/>
        <circle class="kk-blangkon" cx="37" cy="124.5" r="4.6"/>
        <circle class="kk-eye" cx="53.5" cy="129" r="1.1"/>
      </g>
      <g class="kk-umb">
        <path class="kk-pole" d="M163 -6L60 200"/>
        <g class="kk-payung">
          <path class="kk-payung__fringe" d="M103 6q5 7 10 0 5 7 10 0 5 7 10 0 5 7 10 0 5 7 10 0 5 7 10 0 5 7 10 0 5 7 10 0 5 7 10 0 5 7 10 0 5 7 10 0 5 7 10 0"/>
          <path fill="url(#${id}-gold)" class="kk-payung__tier" d="M103 6Q163 -40 223 6Z"/>
          <path class="kk-payung__rib" d="M163 -17L118 5M163 -17L140 6M163 -17V6M163 -17L186 6M163 -17L208 5"/>
          <path class="kk-payung__band" d="M106 3.5Q163 -1 220 3.5"/>
          <path class="kk-payung__fringe kk-payung__fringe--s" d="M128 -14q4.4 5 8.75 0 4.4 5 8.75 0 4.4 5 8.75 0 4.4 5 8.75 0 4.4 5 8.75 0 4.4 5 8.75 0 4.4 5 8.75 0 4.4 5 8.75 0"/>
          <path fill="url(#${id}-gold)" class="kk-payung__tier" d="M128 -14Q163 -38 198 -14Z"/>
          <path class="kk-payung__tip" d="M163 -46L159.5 -31H166.5Z"/>
          <circle class="kk-payung__knob" cx="163" cy="-29" r="3.6"/>
        </g>
        <path class="kk-abdi__arm" d="M60 151Q72 157 85 150"/><circle class="kk-skin" cx="85.5" cy="150" r="3.8"/>
        <path class="kk-abdi__arm" d="M38 156Q52 176 76 168"/><circle class="kk-skin" cx="76.5" cy="168" r="3.8"/>
      </g>

      <!-- kuda putih berhias -->
      <path class="kk-tail" d="M108 124C94 128 89 150 91 172C92 182 95 190 100 195C100 178 102 158 112 142Z"/>
      <path class="kk-tail__tie" d="M103 128L111 133"/>
      <g class="kk-leg kk-leg--far">
        <path d="M198 158L208 190L199 207"/><path d="M134 162L132 200L136 231"/>
      </g>
      <g class="kk-hoof kk-hoof--far"><path d="M193 205l8 5-3 4-8-4z"/><rect x="130" y="229" width="12" height="5" rx="1.5"/></g>
      <path fill="url(#${id}-horse)" class="kk-horse" d="M106 134C104 116 120 108 146 110L198 110C206 104 214 86 226 66C230 58 234 54 238 52L241 40L246 51C252 56 262 70 270 84C274 90 273 97 266 98C258 99 250 96 244 94C240 106 238 122 232 138C228 154 220 164 206 168L150 170C126 172 108 160 106 134Z"/>
      <g class="kk-leg">
        <path d="M120 156L124 196L118 231"/><path d="M212 158L214 198L214 231"/>
      </g>
      <g class="kk-hoof"><rect x="112" y="229" width="12" height="5" rx="1.5"/><rect x="208" y="229" width="12" height="5" rx="1.5"/></g>
      <path class="kk-horse__line" d="M226 70Q236 92 244 94M118 148Q124 158 136 162"/>
      <ellipse class="kk-eye" cx="250" cy="67" rx="2.3" ry="2"/>
      <path class="kk-nostril" d="M265 88q2-2 3 1"/>
      <path class="kk-mane" d="M200 108C207 98 214 84 223 69C227 61 232 56 237 53L235 60C228 66 222 78 216 92C212 100 208 106 204 110Z"/>
      <path class="kk-ronce" d="M203 104L208 96L213 87L218 78L223 70L229 62"/>
      <path class="kk-bridle" d="M240 56L259 84M254 76Q262 72 270 82M240 56Q238 66 244 76"/>
      <path class="kk-plume" d="M238 52C230 38 236 26 246 20C242 30 244 42 241 51Z"/>
      <path class="kk-plume kk-plume--g" d="M239 52C236 40 240 30 248 26C245 36 245 44 241 51Z"/>
      <path class="kk-collar" d="M200 113C212 124 224 132 234 133"/>
      <g class="kk-medal"><circle cx="212" cy="124" r="3"/><circle cx="224" cy="131" r="3"/></g>
      <path fill="url(#${id}-parang)" class="kk-saddle" d="M137 106H200Q205 130 202 152Q170 161 134 152Q131 128 137 106Z"/>
      <path class="kk-saddle__trim" d="M134 152Q170 161 202 152"/>
      <path class="kk-saddle__fringe" d="M135 156Q170 165 201 156"/>
      <path class="kk-reins" d="M182 92Q222 108 259 86"/>

      <!-- si jagoan: beskap hitam, blangkon sogan, jarik batik, ronce melati -->
      <g class="kk-boy">
        <path fill="url(#${id}-jarik)" class="kk-boy__jarik" d="M158 100L182 103Q193 111 191 124L191 145L180 146L178 127Q170 118 158 116Z"/>
        <ellipse class="kk-sole" cx="187" cy="147.5" rx="7.5" ry="3.4"/>
        <path class="kk-beskap" d="M152 106V74Q152 60 168 60Q184 60 184 74V106Z"/>
        <path class="kk-beskap__edge" d="M169 62Q175 80 180 104"/>
        <g class="kk-kancing"><circle cx="172" cy="70" r="1.5"/><circle cx="174.6" cy="79" r="1.5"/><circle cx="177" cy="88" r="1.5"/></g>
        <path class="kk-keris" d="M153 100L144 90Q141 86 145 84.5L155 95Z"/>
        <path class="kk-sabuk" d="M152 97H184V103H152Z"/><rect class="kk-timang" x="164" y="96" width="8" height="8" rx="1.5"/>
        <path class="kk-collar-w" d="M162 61L168 68L174 61"/>
        <path class="kk-ronce kk-ronce--neck" d="M158 64Q168 94 178 64"/>
        <circle class="kk-pendant" cx="168" cy="79" r="2.6"/>
        <path class="kk-boy__arm" d="M155 70Q147 86 160 94"/><circle class="kk-skin" cx="162" cy="94" r="4.4"/>
        <path class="kk-boy__arm" d="M181 70Q190 84 183 92"/><circle class="kk-skin" cx="182" cy="92.5" r="4.4"/>
        <circle class="kk-skin" cx="154" cy="46" r="3.3"/><circle class="kk-skin" cx="182" cy="46" r="3.3"/>
        <circle class="kk-skin" cx="168" cy="44" r="14.5"/>
        <path class="kk-face" d="M160.5 46q2.6-2.6 5.2 0M170.3 46q2.6-2.6 5.2 0M164 52q4 3 8 0"/>
        <circle class="kk-cheek" cx="159" cy="50.5" r="2.3"/><circle class="kk-cheek" cx="177" cy="50.5" r="2.3"/>
        <path fill="url(#${id}-parang)" class="kk-blangkon kk-blangkon--boy" d="M153.4 44Q153 27 168 26Q183 27 182.6 44Q176 37 168 37Q160 37 153.4 44Z"/>
        <path class="kk-blangkon__band" d="M154 40Q168 32 182 40"/>
        <path class="kk-blangkon" d="M153.6 41l-5 2.4 5 2.2zM182.4 41l5 2.4-5 2.2z"/>
      </g>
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
      const head = (shot, label, text) => `<header class="kk-head"><small${shot ? ` data-shot="${shot}"` : ''}>${label}</small><h2>${text}</h2></header>`;

      const event = (e) => {
        const dt = h.parseDate(e.start);
        return `
        <article class="kk-event" data-reveal>
          <span class="kk-event__icon" aria-hidden="true">${I.gong}</span>
          <h3>${h.esc(title(e))}</h3>
          <div class="kk-event__date">
            <span>${h.esc(h.date(e.start).split(',')[0])}</span>
            <b>${dt ? dt.getDate() : ''}</b>
            <span>${h.esc(h.date(e.start).replace(/^\S+,?\s*\d+\s*/, '') || h.date(e.start))}</span>
          </div>
          <p class="kk-event__time">Pukul ${h.esc(t(e.start))}${e.end ? '–' + h.esc(t(e.end)) : ' – selesai'} ${h.esc(e.tz || 'WIB')}</p>
          <div class="kk-event__place"><b>${h.esc(e.place)}</b>${e.address ? `<span>${h.esc(e.address)}</span>` : ''}</div>
          <div class="kk-event__btns">
            <a class="kk-btn kk-btn--line" href="${h.esc(h.mapsUrl(e))}" target="_blank" rel="noopener">${I.pin}<span>Petunjuk Lokasi</span></a>
            <a class="kk-btn kk-btn--line" href="${h.esc(h.calendarUrl({ ...e, title: title(e) }, d))}" target="_blank" rel="noopener">${I.cal}<span>Simpan Tanggal</span></a>
          </div>
        </article>`;
      };

      const cell = (k, label) => `<div><span data-cd="${k}">00</span><small>${label}</small></div>`;
      const gift = (label, main, sub, copy) => `
        <article class="kk-gift" data-reveal>
          <span class="kk-gift__icon" aria-hidden="true">${I.kawung}</span>
          <div><small>${label}</small><b>${main}</b>${sub ? `<span>${sub}</span>` : ''}</div>
          <button type="button" class="kk-btn kk-btn--copy" data-copy="${h.esc(copy)}" data-copied="Tersalin">Salin</button>
        </article>`;
      const orn = '<span class="kk-orn" aria-hidden="true"><i></i>' + I.kawung + '<i></i></span>';

      return `
<!-- Sampul: kirab pengantin sunat di depan gunungan, janur & pita batik -->
<section class="kk-cover" id="cover">
  <div class="kk-deco" aria-hidden="true">
    ${GUNUNGAN('kk-gunungan--cover', 'kkg-c')}
    ${JANUR('kk-janur--l')}${JANUR('kk-janur--r')}
  </div>
  <div class="kk-c-top">
    <small>Sugeng Rawuh · Undangan Tasyakuran</small>
    <p class="kk-c-title">Khitanan</p>
  </div>
  <div class="kk-scene">
    ${d.cover ? `<div class="kk-scene__photo">${h.img(d.cover, 'Foto ' + nick)}</div>` : ''}
    ${KIRAB('kkc')}
  </div>
  <div class="kk-c-name">
    <h1>${h.esc(nick)}</h1>
    ${c.name && c.name !== nick ? `<p>${h.esc(c.name)}</p>` : ''}
  </div>
  <div class="kk-guest"><small>Kepada Yth.</small><b>${h.esc(h.guest || 'Bapak/Ibu/Saudara/i')}</b></div>
  ${dt0 ? `<p class="kk-c-date">${h.esc(h.date(e0.start))}</p>` : ''}
  <div class="kk-c-actions">
    <button type="button" class="kk-btn kk-btn--solid" data-open>${I.payung}<span>Buka Undangan</span></button>
  </div>
  <div class="kk-gate" aria-hidden="true">
    <div class="kk-gate__half kk-gate__half--l"><div class="kk-gate__g">${GUNUNGAN('', 'kkg-l')}</div></div>
    <div class="kk-gate__half kk-gate__half--r"><div class="kk-gate__g">${GUNUNGAN('', 'kkg-r')}</div></div>
  </div>
</section>

<main id="main">
  <!-- 1. Salam pembuka + pengantin sunat -->
  <section class="kk-sec kk-sec--light kk-intro" data-shot="couple">
    <p class="kk-bismillah" lang="ar" dir="rtl" data-reveal>بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ</p>
    <p class="kk-salam" data-reveal><b>Sugeng Rawuh</b> Assalamu’alaikum Warahmatullahi Wabarakatuh</p>
    <p class="kk-lead" data-reveal>Dengan memohon rahmat dan ridha Allah SWT, kami bermaksud menyelenggarakan tasyakuran khitanan putra kami:</p>
    <article class="kk-child" data-reveal>
      <small class="kk-child__tag">Pengantin Sunat</small>
      <div class="kk-child__art">${c.photo ? `<div class="kk-child__photo">${h.img(c.photo, 'Foto ' + nick)}</div>` : KIRAB('kkb')}</div>
      <h3 class="kk-child__name">${h.esc(c.name || nick)}</h3>
      ${c.nick && c.name && c.nick !== c.name ? `<p class="kk-child__nick">Panggilan <b>${h.esc(c.nick)}</b></p>` : ''}
      ${c.info ? `<p class="kk-child__info">${h.esc(c.info)}</p>` : ''}
      ${bornDate ? `<p class="kk-child__born">Lahir ${h.esc(bornDate.replace(/^\S+,?\s*/, ''))}</p>` : ''}
      ${parents.length ? `<p class="kk-child__of"><small>${ofLabel}</small><b>${parents.join('<i>&amp;</i>')}</b></p>` : ''}
    </article>
    ${c.meaning ? `<figure class="kk-meaning" data-reveal><small>Arti Nama</small><p>${h.esc(c.meaning)}</p></figure>` : ''}
  </section>

  ${d.quote ? `
  <!-- 2. Doa -->
  <section class="kk-sec kk-sec--dark kk-pray">
    ${GUNUNGAN('kk-gunungan--bg', 'kkg-q')}
    ${head('', 'Pitutur &amp; Doa', 'Tumbuh Menjadi Anak Saleh')}
    <figure class="kk-quote" data-reveal>
      ${orn}
      <blockquote>${h.esc(d.quote)}</blockquote>${d.quoteSource ? `<figcaption>${h.esc(d.quoteSource)}</figcaption>` : ''}
    </figure>
  </section>` : ''}

  <!-- 3. Acara, lokasi & hitung mundur -->
  <section class="kk-sec kk-sec--light kk-events">
    ${head('events', 'Wekdal &amp; Papan', 'Rangkaian Acara')}
    ${d.events.map(event).join('')}
    ${e0.start ? `<div class="kk-count" data-countdown="${h.esc(e0.start)}" data-shot="countdown" data-reveal>${cell('d', 'Hari')}${cell('h', 'Jam')}${cell('m', 'Menit')}${cell('s', 'Detik')}</div>` : ''}
  </section>

  ${d.dishes.length ? `
  <section class="kk-sec kk-sec--dark kk-menu">
    ${head('', 'Jamuan', 'Hidangan Kenduri')}
    <article class="kk-dishes" data-reveal>
      <ul>${d.dishes.map((x) => `<li>${I.kawung}<span>${h.esc(x)}</span></li>`).join('')}</ul>
      <p>Monggo, mari bersantap bersama, berbagi syukur atas khitanan ${h.esc(nick)}.</p>
    </article>
  </section>` : ''}

  ${d.story.length ? `
  <section class="kk-sec kk-sec--light">
    ${head('story', 'Lampah Si Jagoan', 'Menuju Hari Bahagia')}
    <ol class="kk-story">${d.story.map((s) => `
      <li data-reveal><span class="kk-story__dot" aria-hidden="true">${I.payung}</span><div><small>${h.esc(s.date)}</small><h3>${h.esc(s.title)}</h3><p>${h.esc(s.text)}</p></div></li>`).join('')}
    </ol>
  </section>` : ''}

  ${d.gallery.length ? `
  <section class="kk-sec kk-sec--dark">
    ${head('gallery', 'Galeri', 'Momen Si Jagoan')}
    <div class="kk-gallery">${d.gallery.map((u, i) => `
      <button class="kk-shot" data-reveal data-zoom="${h.esc(u)}" aria-label="Perbesar foto ${i + 1}">${h.img(u, 'Foto ' + (i + 1))}</button>`).join('')}
    </div>
  </section>` : ''}

  <section class="kk-sec kk-sec--green" id="kk-rsvp">
    ${head('rsvp', 'Kehadiran', 'Konfirmasi Kehadiran')}
    <form class="kk-form" data-rsvp data-reveal>
      <label>Nama<input name="nama" maxlength="60" required autocomplete="name"></label>
      <fieldset class="kk-choice"><legend>Kehadiran</legend>
        <label><input type="radio" name="hadir" value="Hadir" checked><span>Hadir</span></label>
        <label><input type="radio" name="hadir" value="Tidak Hadir"><span>Tidak Hadir</span></label>
        <label><input type="radio" name="hadir" value="Masih Ragu"><span>Ragu</span></label>
      </fieldset>
      <label>Jumlah Tamu<select name="jumlah"><option>1</option><option>2</option><option>3</option><option>4</option><option>5</option></select></label>
      <label>Doa &amp; Ucapan<textarea name="ucapan" rows="3" maxlength="500" placeholder="Tuliskan doa untuk ${h.esc(nick)}"></textarea></label>
      <button type="submit" class="kk-btn kk-btn--solid">${I.send}<span>Kirim</span></button>
      <p class="kk-form__done" data-rsvp-done hidden>Matur nuwun atas konfirmasi dan doanya untuk ${h.esc(nick)}.</p>
    </form>
  </section>

  ${d.gifts.length || d.giftAddress ? `
  <section class="kk-sec kk-sec--light kk-gifts">
    ${head('gift', 'Tanda Kasih', 'Kado untuk Si Jagoan')}
    <p class="kk-lead" data-reveal>Doa tulus panjenengan adalah hadiah terindah bagi ${h.esc(nick)}. Bila ingin memberikan tanda kasih, dapat melalui:</p>
    ${d.gifts.map((x) => gift(h.esc(x.bank), `<span class="kk-num">${h.esc(x.number)}</span>`, x.name ? 'a.n. ' + h.esc(x.name) : '', x.number)).join('')}
    ${d.giftAddress ? gift('Kirim Kado', '', h.esc(d.giftAddress), d.giftAddress) : ''}
  </section>` : ''}

  <section class="kk-sec kk-sec--dark kk-wishes-sec">
    ${head('wishes', 'Pangestu Tamu', 'Doa &amp; Ucapan')}
    <div class="kk-wishes" data-wishes></div>
  </section>

  <footer class="kk-footer">
    <div class="kk-footer__art">${GUNUNGAN('kk-gunungan--foot', 'kkg-f')}<div class="kk-footer__kirab">${KIRAB('kkf')}</div></div>
    <p class="kk-closing" data-reveal>Merupakan kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan rawuh dan memberikan doa restu untuk ${h.esc(nick)}.</p>
    <p class="kk-salam kk-salam--end"><b>Matur Nuwun</b>Wassalamu’alaikum Warahmatullahi Wabarakatuh</p>
    <small>Kami ingkang mangayubagya</small>
    ${parents.length ? `<p class="kk-footer__host">${parents.join(' &amp; ')}</p>` : ''}
    <p class="kk-footer__nick">beserta Ananda ${h.esc(nick)}</p>
    ${d.photoCredit ? `<small class="kk-footer__fine">Foto: ${h.esc(d.photoCredit)}</small>` : ''}
    ${h.brand ? `<small class="kk-footer__fine">Undangan digital oleh ${h.esc(h.brand)}</small>` : ''}
  </footer>
</main>

<div class="kk-lightbox" hidden><button class="kk-lightbox__close" aria-label="Tutup">×</button><img alt=""></div>
<button class="kk-music" data-music aria-label="Putar/hentikan musik">${I.note}</button>`;
    },

    renderWish(w, h) {
      return `<article class="kk-wish"><header><b>${h.esc(w.nama)}</b>${w.kehadiran ? `<span>${h.esc(w.kehadiran)}</span>` : ''}</header><p>${h.esc(w.ucapan)}</p></article>`;
    },

    mount(root) {
      const lb = root.querySelector('.kk-lightbox'), img = lb.querySelector('img');
      const close = () => { lb.hidden = true; img.src = ''; };
      root.querySelectorAll('[data-zoom]').forEach((b) => b.addEventListener('click', () => { if (!b.dataset.zoom) return; img.src = b.dataset.zoom; lb.hidden = false; }));
      lb.addEventListener('click', close);
      document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
    },

    onOpen(root) {
      // tulisan memudar → kirab melintas & payung berputar → dua panel batik membawa separuh gunungan menutup
      // → (mesin memudarkan sampul) panel terbelah ke kiri-kanan seperti kelir wayang dibuka
      const cover = root.querySelector('#cover');
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) { cover.classList.add('is-gone'); return Promise.resolve(); }
      cover.classList.add('is-opening');
      return new Promise((ok) => {
        setTimeout(() => cover.classList.add('is-closing'), 900);
        setTimeout(() => {
          cover.classList.add('is-closed');
          if (!document.body.classList.contains('u-slide')) {
            setTimeout(() => cover.classList.add('is-split'), 60);
            setTimeout(() => cover.classList.add('is-gone'), 1300);
          }
          ok();
        }, 2050);
      });
    },
  };
})();
