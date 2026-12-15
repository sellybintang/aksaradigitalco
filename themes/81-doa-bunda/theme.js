/* Tema 81 — Doa Bunda (Pengajian Tujuh Bulanan / Tasyakuran Kehamilan, islami)
 * Lembut, teduh & keibuan: hijau sage, gading hangat, merah muda pudar (blush) & emas redup — pastel terang,
 * sengaja berbeda dari tema islami hijau tua/emas (Mihrab Emas, Kubah Biru, Khitbah, Wisuda Santri).
 * Motif: bulan sabit yang menimang sebutir bintang kecil, siluet ibu hamil berhijab dari samping (tanpa wajah)
 * yang memeluk perutnya, mushaf terbuka di atas rehal bertuliskan "Maryam" & "Yusuf" (surah yang lazim dibaca
 * saat tujuh bulanan), ranting bunga lembut & titik-titik cahaya yang berjatuhan.
 * Semua ilustrasi digambar orisinal sebagai SVG/CSS di file ini (tanpa logo / merek / karakter komersial).
 * "Buka Undangan": bulan sabit naik dari bawah lalu berayun pelan seperti buaian, sebutir bintang turun & berlabuh
 * di pelukannya, lalu mushaf di atas rehal terbuka halaman demi halaman dan nama Ayah & Bunda muncul.
 *
 * Tema islami: selalu menampilkan Bismillah, salam pembuka "Assalamu'alaikum Warahmatullahi Wabarakatuh",
 * penutup "Wassalamu'alaikum" & "Jazakumullahu Khairan". Kutipan (doa / ayat) hanya tampil bila kolom `kutipan` diisi.
 *
 * Kolom data (tab Tujuh Bulanan):
 *   pria_* = calon Ayah · wanita_* = calon Bunda (judul utama "Rizki & Aisyah") · *_ortu = orang tua (opsional)
 *   anak_usia = usia kandungan ("7 bulan") · anak_keterangan = perkiraan lahir · anak_angkatan = "Kehamilan pertama"
 *   anak_panggilan = panggilan calon buah hati ("Dedek Bayi") · anak_arti = doa & harapan orang tua (semua opsional)
 *   foto_sampul / foto_berdua (opsional) · dress_code · narahubung · susunan_acara ("09.00|Acara" per baris)
 *   akad_* = acara 1 (bawaan "Pengajian Tujuh Bulanan") · resepsi_* = acara 2 (opsional, bawaan "Ramah Tamah")
 *   kutipan · jamuan · cerita · galeri · rekening / alamat_kado = Kado untuk Si Kecil (hanya tampil bila diisi)
 */
(function () {
  const svg = (p, vb = '0 0 24 24') => `<svg viewBox="${vb}" aria-hidden="true">${p}</svg>`;
  const I = {
    pin: svg('<path d="M12 21s-6.5-6.2-6.5-11a6.5 6.5 0 0 1 13 0c0 4.8-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.3"/>'),
    cal: svg('<rect x="3.5" y="5" width="17" height="15" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/>'),
    clock: svg('<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>'),
    send: svg('<path d="M4 12l16-8-6 16-3-6z"/><path d="M11 14l9-10"/>'),
    chat: svg('<path d="M20 12.5a7.5 7.5 0 0 1-11 6.6L4 20l1.1-4.5A7.5 7.5 0 1 1 20 12.5z"/><path d="M9 10.5c.3 1.8 2 3.6 4 4"/>'),
    shirt: svg('<path d="M8 3.5 3.5 6.5l2 4 2-1V20.5h9V9.5l2 1 2-4L16 3.5c-.6 1.6-2.2 2.6-4 2.6S8.6 5.1 8 3.5z"/>'),
    note: svg('<path fill="currentColor" stroke="none" d="M12 3v10.55A4 4 0 1 0 14 17V7h4V3z"/>'),
    moon: svg('<path d="M15.5 3.5A8.5 8.5 0 1 0 20.5 15 7 7 0 0 1 15.5 3.5z"/>'),
    heart: svg('<path d="M12 20s-7-4.4-9.3-9A5.2 5.2 0 0 1 12 6.2 5.2 5.2 0 0 1 21.3 11C19 15.6 12 20 12 20z"/>'),
    gift: svg('<rect x="3.5" y="9" width="17" height="11" rx="1.5"/><path d="M2.5 9h19M12 9v11M12 9S10.5 4 7.8 4.6C5.4 5.2 7 9 12 9zm0 0s1.5-5 4.2-4.4C18.6 5.2 17 9 12 9z"/>'),
    book: svg('<path d="M12 6.5C9.5 4.8 6.5 4.5 3.5 5v13c3-.5 6-.2 8.5 1.5 2.5-1.7 5.5-2 8.5-1.5V5c-3-.5-6-.2-8.5 1.5zM12 6.5v13"/>'),
  };
  const C = { sage: '#8fa37f', sageD: '#5f7556', sageL: '#dfe7d6', ivory: '#fbf6ec', blush: '#e9c3bd', blushD: '#c98e8a', blushL: '#f6e3df', gold: '#c3a467', goldL: '#e5d3a6', ink: '#4f5a4a' };

  // teks Arab (diperiksa): Bismillah, nama surah Maryam & Yusuf, Jazakumullahu khairan
  const AR_BISMILLAH = 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ';
  const AR_MARYAM = 'مَرْيَم';
  const AR_YUSUF = 'يُوسُف';
  const AR_JAZAKUM = 'جَزَاكُمُ اللَّهُ خَيْرًا';

  // bintang 5 sudut
  const star = (cx, cy, R, r = R * 0.45) => {
    let p = '';
    for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + (i * Math.PI) / 5, rr = i % 2 ? r : R; p += (i ? 'L' : 'M') + (cx + Math.cos(a) * rr).toFixed(1) + ' ' + (cy + Math.sin(a) * rr).toFixed(1); }
    return p + 'Z';
  };

  // bulan sabit menghadap ke atas (seperti buaian) dengan bintang kecil di pelukannya. Kotak 0 0 200 200.
  const CRADLE = ({ id = 'dbm', cls = '' } = {}) => `<svg class="db-moon ${cls}" viewBox="0 0 200 200" aria-hidden="true">
    <defs>
      <linearGradient id="${id}-g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f3e6c4"/><stop offset=".55" stop-color="${C.goldL}"/><stop offset="1" stop-color="${C.gold}"/></linearGradient>
      <radialGradient id="${id}-h"><stop offset="0" stop-color="#fff7e2" stop-opacity=".95"/><stop offset="1" stop-color="#fff7e2" stop-opacity="0"/></radialGradient>
    </defs>
    <circle class="db-moon__halo" cx="100" cy="104" r="86" fill="url(#${id}-h)"/>
    <g class="db-moon__rock">
      <path d="M44 78.5A60 60 0 1 0 156 78.5A56 56 0 0 1 44 78.5Z" fill="url(#${id}-g)" stroke="${C.gold}" stroke-width="1.4"/>
      <path d="M58 104C66 124 84 134 100 134" fill="none" stroke="#fff8e8" stroke-width="2.4" stroke-linecap="round" opacity=".7"/>
      <g class="db-moon__star"><path d="${star(100, 100, 15)}" fill="#f1dfae" stroke="${C.gold}" stroke-width="1.6" stroke-linejoin="round"/></g>
    </g>
    <g class="db-moon__sparks" fill="${C.gold}">
      <path d="${star(36, 40, 5, 1.8)}"/><path d="${star(168, 34, 6, 2.2)}"/><path d="${star(178, 120, 4, 1.5)}"/><path d="${star(22, 132, 4, 1.5)}"/>
    </g>
  </svg>`;

  // siluet ibu hamil berhijab dari samping (menghadap kanan), memeluk perutnya. Tanpa wajah. Kotak 0 0 120 200.
  const MOTHER = (cls = '') => `<svg class="db-mother ${cls}" viewBox="0 0 120 200" aria-hidden="true">
    <ellipse cx="62" cy="197" rx="40" ry="3.5" fill="${C.sageD}" opacity=".18"/>
    <path class="db-mother__body" d="M56 12C70 12 79 22 79 34C79 44 75 52 70 57C77 61 81 67 81 75C81 85 79 93 81 100C93 106 101 120 99 134C97 146 89 152 83 156C87 170 93 184 97 196H28C30 180 32 160 34 140C36 120 34 100 36 84C30 76 30 62 36 52C38 44 38 36 40 28C42 18 48 12 56 12Z" fill="${C.sage}"/>
    <path d="M65 24C72 24 77 29 78.5 35L81.5 40.5L78.8 42.2C79 47.5 75.5 51.5 70 52.5C64 46 62.5 31 65 24Z" fill="#f1d6cb"/>
    <path d="M56 12C70 12 79 22 79 34C77 30 72 24 66 24C60 24 56 30 56 38C56 50 62 56 70 57C64 62 50 62 42 56C38 46 40 22 56 12Z" fill="${C.sageD}" opacity=".35"/>
    <path d="M36 84C42 96 40 120 37 150" fill="none" stroke="${C.sageD}" stroke-width="1.4" opacity=".35"/>
    <path d="M60 112C62 132 64 160 66 194" fill="none" stroke="${C.sageD}" stroke-width="1.3" opacity=".3"/>
    <path class="db-mother__arm" d="M52 70C54 92 66 110 84 118" fill="none" stroke="${C.sageD}" stroke-width="6" stroke-linecap="round" opacity=".6"/>
    <path d="M82 116C86 113 92 113 94 116C93 120 88 123 83 122Z" fill="#ecc9bb"/>
    <path class="db-mother__arm" d="M48 86C50 116 64 140 82 146" fill="none" stroke="${C.sageD}" stroke-width="6" stroke-linecap="round" opacity=".5"/>
    <path d="M80 144C85 142 91 143 92 146C90 150 85 151 80 149Z" fill="#ecc9bb"/>
    <path class="db-mother__glow" d="M92 112C100 120 102 134 96 144" fill="none" stroke="#fff3e6" stroke-width="2.4" stroke-linecap="round" opacity=".75"/>
  </svg>`;

  // mushaf terbuka di atas rehal: halaman kiri "Maryam", kanan "Yusuf". Kotak 0 0 240 170.
  const lines = (x1, x2, y0, n, flip) => Array.from({ length: n }, (_, k) => {
    const y = y0 + k * 7.2, w = (x2 - x1) * (k === n - 1 ? 0.55 : 1);
    return flip ? `<path d="M${x2} ${y}H${x2 - w}"/>` : `<path d="M${x1} ${y}H${x1 + w}"/>`;
  }).join('');
  const MUSHAF = ({ cls = '', names = true } = {}) => `<svg class="db-mushaf ${cls}" viewBox="0 0 240 170" aria-hidden="true">
    <ellipse cx="120" cy="164" rx="92" ry="5" fill="${C.sageD}" opacity=".16"/>
    <g class="db-rehal">
      <path d="M46 160L58 164L184 92L172 86Z" fill="#b48c63" stroke="#8a6747" stroke-width="1.2" stroke-linejoin="round"/>
      <path d="M194 160L182 164L56 92L68 86Z" fill="#c69e74" stroke="#8a6747" stroke-width="1.2" stroke-linejoin="round"/>
      <path d="M110 124C114 118 126 118 130 124" fill="none" stroke="#8a6747" stroke-width="1.2"/>
      <circle cx="120" cy="125" r="3" fill="${C.gold}"/>
    </g>
    <g class="db-book">
      <path d="M120 104C96 92 64 90 26 98L24 92C62 82 96 86 120 98C144 86 178 82 216 92L214 98C176 90 144 92 120 104Z" fill="${C.sageD}"/>
      <g class="db-page db-page--l">
        <path d="M120 98C98 86 68 82 30 90L34 26C70 18 100 22 120 36Z" fill="#fffaf0" stroke="${C.goldL}" stroke-width="1.4"/>
        <path d="M112 42C96 32 72 30 44 34L41 80C70 76 96 78 112 88Z" fill="none" stroke="${C.gold}" stroke-width=".9" opacity=".7"/>
        ${names ? `<text class="db-page__ar" x="78" y="54" text-anchor="middle" font-family="Amiri, serif" font-size="15" fill="${C.sageD}">${AR_MARYAM}</text>
        <text class="db-page__lt" x="78" y="69" text-anchor="middle" font-family="'Cormorant Infant', Georgia, serif" font-style="italic" font-weight="600" font-size="11" fill="${C.blushD}">Maryam</text>` : ''}
        <g stroke="${C.sage}" stroke-width="1.3" stroke-linecap="round" opacity=".5">${names ? '' : lines(50, 104, 44, 5)}</g>
      </g>
      <g class="db-page db-page--r">
        <path d="M120 98C142 86 172 82 210 90L206 26C170 18 140 22 120 36Z" fill="#fffaf0" stroke="${C.goldL}" stroke-width="1.4"/>
        <path d="M128 42C144 32 168 30 196 34L199 80C170 76 144 78 128 88Z" fill="none" stroke="${C.gold}" stroke-width=".9" opacity=".7"/>
        ${names ? `<text class="db-page__ar" x="162" y="54" text-anchor="middle" font-family="Amiri, serif" font-size="15" fill="${C.sageD}">${AR_YUSUF}</text>
        <text class="db-page__lt" x="162" y="69" text-anchor="middle" font-family="'Cormorant Infant', Georgia, serif" font-style="italic" font-weight="600" font-size="11" fill="${C.blushD}">Yusuf</text>` : ''}
        <g stroke="${C.sage}" stroke-width="1.3" stroke-linecap="round" opacity=".5">${names ? '' : lines(136, 190, 44, 5, true)}</g>
      </g>
      <path d="M120 36V98" stroke="${C.goldL}" stroke-width="1.2"/>
      <path d="M118 98C119 112 121 118 124 128" fill="none" stroke="${C.blushD}" stroke-width="2.2" stroke-linecap="round"/>
    </g>
  </svg>`;

  // ranting bunga lembut (daun sage + kuntum blush + titik emas). Kotak 0 0 80 120.
  const SPRIG = (cls = '') => `<svg class="db-sprig ${cls}" viewBox="0 0 80 120" aria-hidden="true">
    <path d="M40 118C38 90 40 60 50 30C54 20 58 12 62 6" fill="none" stroke="${C.sageD}" stroke-width="1.6" stroke-linecap="round"/>
    <path d="M42 96C30 92 22 82 20 72C32 74 40 84 42 96Z" fill="${C.sage}"/><path d="M41 78C52 74 60 66 62 56C50 58 43 66 41 78Z" fill="${C.sage}" opacity=".85"/>
    <path d="M45 58C34 54 28 46 27 36C38 38 44 46 45 58Z" fill="${C.sage}" opacity=".75"/>
    <g fill="${C.blush}"><circle cx="62" cy="8" r="6"/><circle cx="56" cy="5" r="4.5"/><circle cx="67" cy="13" r="4.5"/></g><circle cx="62" cy="9" r="2.2" fill="${C.gold}"/>
    <g fill="${C.blushL}" stroke="${C.blush}" stroke-width="1"><circle cx="52" cy="40" r="4"/><circle cx="24" cy="66" r="3.4"/></g>
    <g fill="${C.gold}"><circle cx="66" cy="44" r="1.6"/><circle cx="16" cy="56" r="1.4"/><circle cx="60" cy="28" r="1.2"/></g>
  </svg>`;

  // titik-titik cahaya berjatuhan
  const DOTS = (n = 14, seed = 3) => {
    let s = seed; const r = () => { s = (s * 9301 + 49297) % 233280; return s / 233280; };
    return `<div class="db-dots" aria-hidden="true">${Array.from({ length: n }, () => `<i style="left:${(r() * 96 + 2).toFixed(1)}%;--d:${(-r() * 12).toFixed(1)}s;--t:${(9 + r() * 7).toFixed(1)}s;--s:${(3 + r() * 5).toFixed(1)}px;--x:${Math.round(r() * 40 - 20)}px"></i>`).join('')}</div>`;
  };
  const ARCH = '<i class="db-arch" aria-hidden="true"></i>';

  window.UndanganTheme = {
    render(d, h) {
      const c = d.child, g = d.groom, b = d.bride, e0 = d.events[0] || {};
      const gn = g.nick || 'Ayah', bn = b.nick || 'Bunda';
      const baby = c.nick || 'Si Kecil';
      const title = (e) => (!e.title || e.title === 'Akad Nikah' ? 'Pengajian Tujuh Bulanan' : e.title === 'Resepsi' ? 'Ramah Tamah' : e.title);
      const t = (s) => h.time(s).replace(':', '.');
      const photo = d.noPhoto ? '' : d.couplephoto || d.cover;
      const age = String(c.age || '').trim();
      const ageTxt = age ? (/kandungan/i.test(age) ? age : 'Usia kandungan ' + age) : '';
      const chips = [ageTxt, c.year, c.info].map((x) => String(x || '').trim()).filter(Boolean);
      const program = d.program || [];
      const digits = String(d.contact || '').replace(/\D/g, '');
      const wa = digits.length >= 9 ? 'https://wa.me/' + (digits.startsWith('0') ? '62' + digits.slice(1) : digits) : '';
      const head = (shot, kick, text) => `<header class="db-head"${shot ? ` data-shot="${shot}"` : ''}><span class="db-head__moon">${I.moon}</span><p class="db-kick">${kick}</p><h2>${text}</h2><i class="db-head__line" aria-hidden="true"></i></header>`;
      const bism = (cls = '') => `<div class="db-bism ${cls}"><p class="db-bism__ar" lang="ar" dir="rtl">${AR_BISMILLAH}</p><p class="db-bism__lt">Bismillahirrahmanirrahim</p></div>`;

      const parent = (p, role, kid, art) => `
        <article class="db-parent" data-reveal>
          <div class="db-parent__pic">${p.photo && !d.noPhoto ? h.img(p.photo, 'Foto ' + (p.name || role)) : art}</div>
          <p class="db-parent__role">${role}</p>
          <h3 class="db-parent__name">${h.esc(p.name || p.nick || role)}</h3>
          ${p.parents ? `<p class="db-parent__ortu">${kid} ${h.esc(p.parents)}</p>` : ''}
        </article>`;
      const event = (e, i) => {
        const dt = h.parseDate(e.start);
        const full = h.date(e.start);
        return `
        <article class="db-event" data-reveal>
          ${ARCH}<span class="db-event__moon">${I.moon}</span>
          <p class="db-event__no">Acara ${i + 1}</p>
          <h3 class="db-event__title">${h.esc(title(e))}</h3>
          <div class="db-event__date"><span>${h.esc(full.split(',')[0])}</span><b>${dt ? dt.getDate() : ''}</b><span>${h.esc(full.replace(/^\S+,?\s*\d+\s*/, ''))}</span></div>
          <p class="db-event__line">${I.clock}<span>Pukul ${h.esc(t(e.start))}${e.end ? '–' + h.esc(t(e.end)) : ' – selesai'} ${h.esc(e.tz || 'WIB')}</span></p>
          ${e.place || e.address ? `<div class="db-event__place">${I.pin}<div>${e.place ? `<b>${h.esc(e.place)}</b>` : ''}${e.address ? `<span>${h.esc(e.address)}</span>` : ''}</div></div>` : ''}
          ${i === 0 && d.speaker ? `<p class="db-event__line">${I.book}<span>Tausiyah oleh ${h.esc(d.speaker)}</span></p>` : ''}
          <div class="db-event__btns">
            <a class="db-btn db-btn--sm" href="${h.esc(h.mapsUrl(e))}" target="_blank" rel="noopener">${I.pin}<span>Lihat Lokasi</span></a>
            <a class="db-btn db-btn--sm db-btn--line" href="${h.esc(h.calendarUrl({ ...e, title: title(e) }, d))}" target="_blank" rel="noopener">${I.cal}<span>Simpan Tanggal</span></a>
          </div>
        </article>`;
      };
      const cell = (k, label) => `<div class="db-cd__cell"><span data-cd="${k}">00</span><small>${label}</small></div>`;
      const gift = (label, main, sub, copy) => `
        <article class="db-gift" data-reveal>
          <div><small>${label}</small>${main}${sub ? `<span>${sub}</span>` : ''}</div>
          <button type="button" class="db-btn db-btn--sm db-btn--copy" data-copy="${h.esc(copy)}" data-copied="Tersalin">Salin</button>
        </article>`;

      return `
<!-- Sampul: lengkung lembut, bulan sabit menimang bintang, siluet bunda, ranting bunga & titik cahaya -->
<section class="db-cover" id="cover" data-shot="cover">
  ${DOTS(16, 5)}
  ${SPRIG('db-c-sprig db-c-sprig--l')}${SPRIG('db-c-sprig db-c-sprig--r')}
  <div class="db-c-frame" aria-hidden="true"></div>
  ${bism('db-c-bism')}
  <p class="db-c-kick">Pengajian Tujuh Bulanan</p>
  <div class="db-c-art">
    <div class="db-c-arch" aria-hidden="true"></div>
    ${CRADLE({ id: 'dbcv', cls: 'db-c-moon' })}
    ${MOTHER('db-c-mother')}
  </div>
  <div class="db-c-name">
    <h1><span>${h.esc(gn)}</span><i>&amp;</i><span>${h.esc(bn)}</span></h1>
    ${ageTxt ? `<p class="db-c-age">${h.esc(ageTxt)}</p>` : ''}
  </div>
  <div class="db-c-guest">
    <small>Kepada Yth.</small>
    <b>${h.esc(h.guest || 'Bapak/Ibu/Saudara/i')}</b>
    <span>Mohon doa restu untuk Bunda &amp; buah hati</span>
  </div>
  ${e0.start ? `<p class="db-c-date">${I.cal}<span>${h.esc(h.date(e0.start))}</span></p>` : ''}
  <div class="db-c-actions"><button type="button" class="db-btn db-btn--big" data-open>${I.book}<span>Buka Undangan</span></button></div>

  <!-- animasi buka: bulan sabit naik & berayun → bintang berlabuh → mushaf terbuka → nama muncul -->
  <div class="db-op" aria-hidden="true">
    ${DOTS(12, 11)}
    <div class="db-op__moon">${CRADLE({ id: 'dbop' })}</div>
    <div class="db-op__book">${MUSHAF({ cls: 'db-op__mushaf' })}</div>
    <div class="db-op__txt">
      <p class="db-op__kick">Pengajian Tujuh Bulanan</p>
      <p class="db-op__name">${h.esc(gn)} <i>&amp;</i> ${h.esc(bn)}</p>
      <p class="db-op__sub">Menanti buah hati dengan doa</p>
    </div>
  </div>
</section>

<main id="main">
  <!-- 1. Bismillah, salam & calon ayah-bunda -->
  <section class="db-sec db-sec--ivory db-parents" data-shot="couple">
    ${SPRIG('db-deco db-deco--l')}${SPRIG('db-deco db-deco--r')}
    ${bism('db-bism--sec')}
    <p class="db-salam" data-reveal>Assalamu'alaikum Warahmatullahi Wabarakatuh</p>
    <p class="db-lead" data-reveal>Dengan memohon rahmat dan ridha Allah SWT, kami bermaksud mengadakan pengajian tujuh bulanan sebagai ungkapan syukur atas kehamilan ini. Mohon doa restu agar ibu dan calon buah hati diberi kesehatan dan kelancaran hingga persalinan.</p>
    ${photo ? `<figure class="db-photo" data-reveal>${h.img(photo, 'Foto ' + gn + ' & ' + bn)}</figure>` : ''}
    <div class="db-parents__grid">
      ${parent(g, 'Calon Ayah', 'Putra dari', `<div class="db-medal db-medal--moon">${CRADLE({ id: 'dbpa' })}</div>`)}
      <span class="db-amp" aria-hidden="true">&amp;</span>
      ${parent(b, 'Calon Bunda', 'Putri dari', `<div class="db-medal">${MOTHER()}</div>`)}
    </div>
    ${chips.length || c.nick ? `<div class="db-baby" data-reveal>
      <p class="db-baby__h">${I.heart}<span>Menanti kehadiran ${h.esc(baby)}</span></p>
      ${chips.length ? `<ul>${chips.map((x) => `<li>${h.esc(x)}</li>`).join('')}</ul>` : ''}
    </div>` : ''}
    ${c.meaning ? `<figure class="db-letter" data-reveal><small>Doa &amp; harapan kami untuk ${h.esc(baby)}</small><p>${h.esc(c.meaning)}</p><figcaption>— ${h.esc(gn)} &amp; ${h.esc(bn)}</figcaption></figure>` : ''}
  </section>

  ${d.quote ? `
  <section class="db-sec db-sec--sage db-quote-sec">
    ${DOTS(8, 21)}
    <div class="db-quote" data-reveal>
      ${CRADLE({ id: 'dbq', cls: 'db-quote__moon' })}
      <blockquote>${h.esc(d.quote)}</blockquote>
      ${d.quoteSource ? `<cite>${h.esc(d.quoteSource)}</cite>` : ''}
    </div>
  </section>` : ''}

  <!-- 2. Waktu & tempat + hitung mundur -->
  <section class="db-sec db-sec--blush db-events">
    ${head('events', 'Waktu &amp; Tempat', 'Rangkaian Acara')}
    <div class="db-events__list">${d.events.map(event).join('')}</div>
    ${d.dress || d.contact ? `<div class="db-notes" data-reveal>
      ${d.dress ? `<p>${I.shirt}<span><small>Dress Code</small>${h.esc(d.dress)}</span></p>` : ''}
      ${d.contact ? `<p>${I.chat}<span><small>Narahubung</small>${h.esc(d.contact)}</span></p>` : ''}
      ${wa ? `<a class="db-btn db-btn--sm db-btn--wa" href="${h.esc(wa)}" target="_blank" rel="noopener">${I.chat}<span>Chat Narahubung</span></a>` : ''}
    </div>` : ''}
    ${e0.start ? `<div class="db-cd" data-countdown="${h.esc(e0.start)}" data-shot="countdown" data-reveal>
      <p class="db-cd__cap">Menghitung hari menuju pengajian</p>
      <div class="db-cd__grid">${cell('d', 'Hari')}${cell('h', 'Jam')}${cell('m', 'Menit')}${cell('s', 'Detik')}</div>
      <p class="db-cd__foot">Setiap hari penantian adalah doa</p>
    </div>` : ''}
  </section>

  ${program.length ? `
  <section class="db-sec db-sec--ivory db-prog-sec">
    ${head('', 'Susunan Acara', 'Rangkaian Pengajian')}
    <div class="db-prog-book" data-reveal>${MUSHAF()}</div>
    <ol class="db-prog" data-reveal>${program.map((p, i) => `
      <li><span class="db-prog__t">${p.time ? h.esc(p.time) : String(i + 1).padStart(2, '0')}</span><i aria-hidden="true"></i><b>${h.esc(p.title)}</b></li>`).join('')}
    </ol>
    <p class="db-prog__note" data-reveal>Lantunan QS. Maryam &amp; QS. Yusuf dibaca dengan harapan sang buah hati kelak cantik budi pekertinya seperti Maryam dan elok akhlaknya seperti Nabi Yusuf.</p>
  </section>` : ''}

  ${d.dishes.length ? `
  <section class="db-sec db-sec--sage db-menu">
    ${head('', 'Ramah Tamah', 'Hidangan Syukur')}
    <article class="db-menucard" data-reveal>
      <ul>${d.dishes.map((x) => `<li>${h.esc(x)}</li>`).join('')}</ul>
      <p>Disajikan sebagai wujud syukur, semoga menjadi berkah.</p>
    </article>
  </section>` : ''}

  ${d.story.length ? `
  <section class="db-sec db-sec--ivory db-story-sec">
    ${head('story', 'Perjalanan Kami', 'Kisah Penantian')}
    <ol class="db-story">${d.story.map((s) => `
      <li data-reveal>
        <span class="db-story__dot">${I.moon}</span>
        <div class="db-story__card"><small>${h.esc(s.date)}</small><h3>${h.esc(s.title)}</h3>${s.text ? `<p>${h.esc(s.text)}</p>` : ''}</div>
      </li>`).join('')}
    </ol>
  </section>` : ''}

  ${d.gallery.length && !d.noPhoto ? `
  <section class="db-sec db-sec--blush">
    ${head('gallery', 'Kenangan', 'Galeri Foto')}
    <div class="db-gallery">${d.gallery.map((u, i) => `
      <button class="db-shot" data-reveal data-zoom="${h.esc(u)}" aria-label="Perbesar foto ${i + 1}">${h.img(u, 'Foto ' + (i + 1))}</button>`).join('')}
    </div>
  </section>` : ''}

  <!-- RSVP -->
  <section class="db-sec db-sec--sage db-rsvp">
    ${head('rsvp', 'Mohon Kehadiran', 'Konfirmasi Kehadiran')}
    <form class="db-form" data-rsvp data-reveal>
      ${ARCH}
      <label>Nama<input name="nama" maxlength="60" required autocomplete="name" placeholder="Nama Bapak/Ibu/Saudara/i"></label>
      <fieldset class="db-choice"><legend>Kehadiran</legend>
        <label><input type="radio" name="hadir" value="Hadir" checked><span>Hadir</span></label>
        <label><input type="radio" name="hadir" value="Tidak Hadir"><span>Berhalangan</span></label>
        <label><input type="radio" name="hadir" value="Masih Ragu"><span>Ragu</span></label>
      </fieldset>
      <label>Jumlah tamu<select name="jumlah">${[1, 2, 3, 4, 5].map((n) => `<option value="${n}">${n} orang</option>`).join('')}</select></label>
      <label>Doa untuk Bunda &amp; buah hati<textarea name="ucapan" rows="3" maxlength="500" placeholder="Semoga sehat dan lancar hingga persalinan…"></textarea></label>
      <button type="submit" class="db-btn">${I.send}<span>Kirim Konfirmasi</span></button>
      <p class="db-form__done" data-rsvp-done hidden>Jazakumullahu khairan, konfirmasi dan doa Anda sudah kami terima.</p>
    </form>
  </section>

  ${d.gifts.length || d.giftAddress ? `
  <section class="db-sec db-sec--ivory db-gifts">
    ${head('gift', 'Tanda Kasih', 'Kado untuk Si Kecil')}
    <p class="db-lead" data-reveal>Doa Bapak/Ibu/Saudara/i adalah hadiah terindah. Bagi yang ingin menitipkan tanda kasih untuk calon buah hati, dapat melalui:</p>
    ${d.gifts.map((x) => gift(h.esc(x.bank), `<b class="db-num">${h.esc(x.number)}</b>`, x.name ? 'a.n. ' + h.esc(x.name) : '', x.number)).join('')}
    ${d.giftAddress ? gift('Kirim kado ke', '', h.esc(d.giftAddress), d.giftAddress) : ''}
  </section>` : ''}

  <!-- Ucapan -->
  <section class="db-sec db-sec--blush db-wishes-sec">
    ${head('wishes', 'Untaian Doa', 'Doa &amp; Ucapan')}
    <div class="db-wishes" data-wishes data-reveal></div>
  </section>

  <footer class="db-footer">
    ${DOTS(10, 31)}
    ${SPRIG('db-footer__sprig db-footer__sprig--l')}${SPRIG('db-footer__sprig db-footer__sprig--r')}
    <div class="db-footer__moon">${CRADLE({ id: 'dbft' })}</div>
    <p class="db-closing" data-reveal>Merupakan suatu kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir dan memanjatkan doa untuk kesehatan Bunda dan keselamatan calon buah hati.</p>
    <p class="db-footer__ar" lang="ar" dir="rtl">${AR_JAZAKUM}</p>
    <p class="db-footer__big">Jazakumullahu Khairan</p>
    <p class="db-salam db-salam--end">Wassalamu'alaikum Warahmatullahi Wabarakatuh</p>
    <small class="db-footer__cap">Kami yang berbahagia</small>
    <p class="db-footer__host">${h.esc(gn)} <i>&amp;</i> ${h.esc(bn)}</p>
    ${c.nick ? `<p class="db-footer__nick">beserta ${h.esc(c.nick)} dalam kandungan</p>` : ''}
    ${d.photoCredit ? `<small class="db-footer__fine">Foto: ${h.esc(d.photoCredit)}</small>` : ''}
    ${h.brand ? `<small class="db-footer__fine">Undangan digital oleh ${h.esc(h.brand)}</small>` : ''}
  </footer>
</main>

<div class="db-lightbox" hidden><button class="db-lightbox__close" aria-label="Tutup">×</button><img alt=""></div>
<button class="db-music" data-music aria-label="Putar/hentikan musik">${I.note}</button>`;
    },

    renderWish(w, h) {
      return `<article class="db-wish"><span class="db-wish__ico">${I.heart}</span><div><header><b>${h.esc(w.nama)}</b>${w.kehadiran ? `<span>${h.esc(w.kehadiran)}</span>` : ''}</header><p>${h.esc(w.ucapan)}</p></div></article>`;
    },

    mount(root) {
      const lb = root.querySelector('.db-lightbox'), img = lb.querySelector('img');
      const close = () => { lb.hidden = true; img.src = ''; };
      root.querySelectorAll('[data-zoom]').forEach((b) => b.addEventListener('click', () => { if (!b.dataset.zoom) return; img.src = b.dataset.zoom; lb.hidden = false; }));
      lb.addEventListener('click', close);
      document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
    },

    onOpen(root) {
      // isi sampul memudar → bulan sabit naik & berayun seperti buaian → bintang turun berlabuh di pelukannya
      // → mushaf di atas rehal muncul & halaman terbuka ("Maryam" · "Yusuf") → nama Ayah & Bunda → undangan terbuka
      const cover = root.querySelector('#cover');
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) { cover.classList.add('is-gone'); return Promise.resolve(); }
      cover.classList.add('is-opening');
      return new Promise((ok) => {
        setTimeout(() => cover.classList.add('is-leaving'), 5300);
        setTimeout(() => cover.classList.add('is-reveal'), 5600);
        setTimeout(() => { if (!document.body.classList.contains('u-slide')) cover.classList.add('is-gone'); ok(); }, 6000);
      });
    },
  };
})();
