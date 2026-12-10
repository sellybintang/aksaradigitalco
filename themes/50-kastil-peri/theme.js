/* Tema 50 — Kastil Peri (Ulang Tahun Anak)
 * Pesta ulang tahun bernuansa negeri dongeng pastel: kastil merah muda bermenara dengan bendera kecil, pelangi,
 * awan, kupu-kupu & kilau bintang. Si kecil digambar sebagai peri kecil bergaun, bermahkota mungil & memegang
 * tongkat bintang (ilustrasi SVG orisinal di file ini, bukan tokoh yang sudah ada). Kue ulang tahun bertingkat
 * merah muda dengan lilin angka usia.
 * Sampul: langit lavender–merah muda, kastil di depan pelangi, angka usia besar di medali emas.
 * "Buka Undangan": gerbang kastil menutup, kilau tongkat peri menggambar lingkaran emas, kilau bintang meletup,
 * lalu kedua daun gerbang terbuka ke halaman pertama.
 *
 * Kolom Sheets (tab "Ulang Tahun"):
 *   anak_nama · anak_panggilan · anak_usia (angka, mis. "5" → "Ulang Tahun ke-5") · anak_keterangan · anak_arti · anak_foto
 *   anak_lahir biasanya dikosongkan (bila diisi, tampil sebagai baris tanggal lahir)
 *   ayah_* (d.groom) · ibu_* (d.bride) · foto_sampul (opsional, kosong → ilustrasi) · foto_berdua = foto keluarga
 *   acara1_* / akad_* = acara utama (bawaan "Pesta Ulang Tahun") · acara2_* / resepsi_* = acara kedua
 *   kutipan (hanya tampil bila diisi) · jamuan · cerita · galeri · rekening / alamat_kado = Kado untuk Si Kecil
 *   Netral untuk semua agama: tanpa bismillah / salam / ayat bawaan.
 */
(function () {
  const svg = (p, vb = '0 0 24 24') => `<svg viewBox="${vb}" aria-hidden="true">${p}</svg>`;
  const I = {
    pin: svg('<path d="M12 21s-6.5-6.2-6.5-11a6.5 6.5 0 0 1 13 0c0 4.8-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.3"/>'),
    cal: svg('<rect x="3.5" y="5" width="17" height="15" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/>'),
    send: svg('<path d="M4 12l16-8-6 16-3-6z"/><path d="M11 14l9-10"/>'),
    wand: svg('<path d="M4 20L14.5 9.5"/><path d="M17 2.5l1.1 2.6 2.6 1.1-2.6 1.1L17 9.9l-1.1-2.6-2.6-1.1 2.6-1.1z" fill="currentColor"/><path d="M8.5 4v3M7 5.5h3M20 13v3M18.5 14.5h3"/>'),
    gift: svg('<rect x="3.5" y="9" width="17" height="11.5" rx="1.5"/><path d="M2.5 9h19V6.5h-19zM12 6.5v14"/><path d="M12 6.5C10 3 6.5 3.4 7 5.2 7.4 6.6 12 6.5 12 6.5zM12 6.5c2-3.5 5.5-3.1 5-1.3-.4 1.4-5 1.3-5 1.3z"/>'),
    spark: svg('<path d="M12 2c.6 5 2 7.4 8 10-6 2.6-7.4 5-8 10-.6-5-2-7.4-8-10 6-2.6 7.4-5 8-10z"/>'),
    note: svg('<path fill="currentColor" stroke="none" d="M12 3v10.55A4 4 0 1 0 14 17V7h4V3z"/>'),
  };

  // kilau bintang 4 sudut (pusat 0,0, ukuran r)
  const SP = (x, y, r, cls = '') => `<path class="kp-tw ${cls}" transform="translate(${x} ${y}) scale(${(r / 10).toFixed(2)})" d="M0-10Q1.6-1.6 10 0Q1.6 1.6 0 10Q-1.6 1.6-10 0Q-1.6-1.6 0-10Z"/>`;
  const BFLY = (x, y, s, c1, c2, cls = '') => `<g class="kp-bfly ${cls}" transform="translate(${x} ${y}) scale(${s})">
      <g class="kp-bfly__w"><path d="M0 0C-6-12-20-12-18-2-16 4-6 4 0 0Z" fill="${c1}"/><path d="M0 0C-4 8-14 12-14 6-14 2-6 0 0 0Z" fill="${c2}"/></g>
      <g class="kp-bfly__w kp-bfly__w--r"><path d="M0 0C6-12 20-12 18-2 16 4 6 4 0 0Z" fill="${c1}"/><path d="M0 0C4 8 14 12 14 6 14 2 6 0 0 0Z" fill="${c2}"/></g>
      <path d="M0-5V6" stroke="#7a5f9e" stroke-width="2" stroke-linecap="round"/><path d="M0-5Q-3-10-5-11M0-5Q3-10 5-11" stroke="#7a5f9e" stroke-width="1" fill="none"/></g>`;

  // gradien bersama (id unik per gambar)
  const DEFS = (id) => `<defs>
    <linearGradient id="${id}-gown" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fcd9e8"/><stop offset="1" stop-color="#f19bc0"/></linearGradient>
    <linearGradient id="${id}-wing" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e3d8ff"/><stop offset="1" stop-color="#c3f0df"/></linearGradient>
    <linearGradient id="${id}-gold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fbe7a8"/><stop offset="1" stop-color="#e2ad4a"/></linearGradient>
    <linearGradient id="${id}-roof" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#c6b3f3"/><stop offset=".55" stop-color="#b19be8"/><stop offset=".56" stop-color="#9c84da"/><stop offset="1" stop-color="#9c84da"/></linearGradient>
    <linearGradient id="${id}-wall" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fde6ef"/><stop offset=".6" stop-color="#fad6e5"/><stop offset=".61" stop-color="#f3c3d7"/><stop offset="1" stop-color="#f3c3d7"/></linearGradient>
  </defs>`;

  // peri kecil: pusat kepala di (0,0); tinggi ±190 (mahkota −40 s/d ujung gaun 148)
  const FAIRY = (id) => `<g class="kp-fairy">
      <g class="kp-fairy__wings" opacity=".85">
        <ellipse cx="-34" cy="54" rx="30" ry="16" transform="rotate(-32 -34 54)" fill="url(#${id}-wing)" stroke="#fff" stroke-width="2"/>
        <ellipse cx="-27" cy="80" rx="19" ry="10" transform="rotate(28 -27 80)" fill="url(#${id}-wing)" stroke="#fff" stroke-width="2"/>
        <ellipse cx="34" cy="54" rx="30" ry="16" transform="rotate(32 34 54)" fill="url(#${id}-wing)" stroke="#fff" stroke-width="2"/>
        <ellipse cx="27" cy="80" rx="19" ry="10" transform="rotate(-28 27 80)" fill="url(#${id}-wing)" stroke="#fff" stroke-width="2"/>
      </g>
      <path d="M-29 -2C-33-30-12-37 0-37 12-37 33-30 29-2 32 24 30 46 22 54L-22 54C-30 46-32 24-29-2Z" fill="#8a5644"/>
      <rect x="-5" y="20" width="10" height="16" rx="4" fill="#fbd9c4"/>
      <path d="M-14 62Q0 66 14 62C25 82 40 110 50 140Q38 148 25 141Q13 150 0 142Q-13 150-25 141Q-38 148-50 140C-40 110-25 82-14 62Z" fill="url(#${id}-gown)" stroke="#e98bb4" stroke-width="1.5"/>
      <path d="M-14 62Q0 66 14 62C19 78 26 96 31 112Q20 118 9 112Q0 119-9 112Q-20 118-31 112C-26 96-19 78-14 62Z" fill="#fde7f0" opacity=".75"/>
      <g fill="#fff"><circle cx="-20" cy="124" r="1.8"/><circle cx="16" cy="130" r="1.6"/><circle cx="34" cy="128" r="1.4"/><circle cx="-36" cy="132" r="1.4"/><circle cx="2" cy="128" r="1.8"/><circle cx="-8" cy="98" r="1.4"/><circle cx="12" cy="92" r="1.3"/></g>
      <path d="M-15 34Q0 30 15 34L13 64Q0 68-13 64Z" fill="#ec94bb"/>
      <path d="M-14 59H14V66H-14Z" fill="#b9a5ea"/>
      <path d="M0 62L-9 56V68ZM0 62L9 56V68Z" fill="#a58ee2"/><circle cx="0" cy="62" r="3" fill="#f6d27f"/>
      <path class="kp-arm" d="M-14 38Q-27 52-24 70" fill="none" stroke="#fbd9c4" stroke-width="7" stroke-linecap="round"/>
      <circle cx="-24" cy="71" r="4.6" fill="#fbd9c4"/>
      <g class="kp-wand">
        <path d="M14 38Q30 31 36 13" fill="none" stroke="#fbd9c4" stroke-width="7" stroke-linecap="round"/>
        <path d="M37 13L52-26" stroke="url(#${id}-gold)" stroke-width="3.4" stroke-linecap="round"/>
        <path d="M54-46l3.6 7.4 8.1 1.2-5.9 5.7 1.4 8.1-7.2-3.8-7.2 3.8 1.4-8.1-5.9-5.7 8.1-1.2z" fill="url(#${id}-gold)" stroke="#d29a3a" stroke-width="1.2" stroke-linejoin="round"/>
        <circle cx="37" cy="11" r="4.6" fill="#fbd9c4"/>
        ${SP(70, -50, 5, 'kp-tw--b')}${SP(42, -56, 3.4, 'kp-tw--c')}
      </g>
      <circle cx="-15" cy="38" r="7.5" fill="#f7b5d1"/><circle cx="15" cy="38" r="7.5" fill="#f7b5d1"/>
      <circle cx="0" cy="0" r="26" fill="#fde1cf"/>
      <path d="M-26-3C-26-25-10-31 2-31 16-31 28-21 26-3 20-13 11-17 3-15-3-9-14-9-26-3Z" fill="#8a5644"/>
      <path d="M-26-4C-30 8-29 20-24 28L-20 10ZM26-4C30 8 29 20 24 28L20 10Z" fill="#8a5644"/>
      <path d="M-15-24L-12-37-6-29 0-41 6-29 12-37 15-24Q0-28-15-24Z" fill="url(#${id}-gold)" stroke="#d29a3a" stroke-width="1"/>
      <circle cx="0" cy="-31" r="2.6" fill="#f08bb5"/><circle cx="-12" cy="-37" r="1.6" fill="#fff"/><circle cx="12" cy="-37" r="1.6" fill="#fff"/>
      <ellipse cx="-9" cy="3" rx="3.4" ry="4.4" fill="#4b3358"/><ellipse cx="9" cy="3" rx="3.4" ry="4.4" fill="#4b3358"/>
      <circle cx="-7.8" cy="1.4" r="1.3" fill="#fff"/><circle cx="10.2" cy="1.4" r="1.3" fill="#fff"/>
      <path d="M-13-4.5Q-9-7-5-5M13-4.5Q9-7 5-5" stroke="#8a5644" stroke-width="1.4" fill="none" stroke-linecap="round"/>
      <circle cx="-16" cy="10" r="4.6" fill="#f59cc0" opacity=".55"/><circle cx="16" cy="10" r="4.6" fill="#f59cc0" opacity=".55"/>
      <path d="M-5 11Q0 16.5 5 11" stroke="#c4577f" stroke-width="2" fill="none" stroke-linecap="round"/>
    </g>`;

  // kastil pastel (dasar y=296, pusat x=215)
  const tower = (x, y, w, h, roofTop, id, flag) => {
    const cx = x + w / 2;
    return `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#${id}-wall)" stroke="#e7a8c4" stroke-width="1.5"/>
      <path d="M${x - 6} ${y + 2}L${cx} ${roofTop}L${x + w + 6} ${y + 2}Z" fill="url(#${id}-roof)" stroke="#8f78d0" stroke-width="1.5" stroke-linejoin="round"/>
      <rect x="${x - 3}" y="${y}" width="${w + 6}" height="6" rx="2" fill="url(#${id}-gold)"/>
      <path d="M${cx} ${roofTop}V${roofTop - 20}" stroke="#a88c5a" stroke-width="1.8"/>
      <path class="kp-flag" d="M${cx} ${roofTop - 20}l17 4.5-17 4.5z" fill="${flag}"/>
      <circle cx="${cx}" cy="${roofTop}" r="2.6" fill="url(#${id}-gold)"/>`;
  };
  const win = (cx, y) => `<path d="M${cx - 7} ${y + 16}V${y + 7}A7 7 0 0 1 ${cx + 7} ${y + 7}V${y + 16}Z" fill="#fff4cf" stroke="#e2ad4a" stroke-width="1.6"/><path d="M${cx} ${y + 1}V${y + 16}" stroke="#e2ad4a" stroke-width="1"/>`;
  const CASTLE = (id) => `<g class="kp-castle">
      <rect x="150" y="196" width="130" height="100" fill="url(#${id}-wall)" stroke="#e7a8c4" stroke-width="1.5"/>
      ${[150, 163, 176, 241, 254, 267].map((x) => `<rect x="${x}" y="186" width="9" height="11" rx="1.5" fill="#fad6e5" stroke="#e7a8c4" stroke-width="1.2"/>`).join('')}
      ${tower(132, 152, 34, 144, 94, id, '#9fdcc4')}
      ${tower(264, 152, 34, 144, 94, id, '#f7a8c8')}
      ${tower(192, 120, 46, 176, 44, id, '#f6c75e')}
      ${win(149, 176)}${win(281, 176)}${win(215, 150)}
      <circle cx="215" cy="136" r="5.5" fill="#fff4cf" stroke="#e2ad4a" stroke-width="1.4"/>
      ${win(171, 222)}${win(259, 222)}
      <path d="M196 296V262A19 19 0 0 1 234 262V296Z" fill="#a48ddf" stroke="url(#${id}-gold)" stroke-width="3.5"/>
      <path d="M215 244V296" stroke="#8f78d0" stroke-width="1.5"/>
      <circle cx="210" cy="274" r="1.8" fill="#f6d27f"/><circle cx="220" cy="274" r="1.8" fill="#f6d27f"/>
      <path d="M215 236l-5-5a3.4 3.4 0 0 1 5-4.6 3.4 3.4 0 0 1 5 4.6z" fill="#f08bb5"/>
      <path d="M150 230q6-7 12 0t12 0M256 230q6-7 12 0t12 0" stroke="#9fdcc4" stroke-width="2.4" fill="none" stroke-linecap="round"/>
      <circle cx="156" cy="228" r="2.4" fill="#f7a8c8"/><circle cx="168" cy="228" r="2.4" fill="#fff"/><circle cx="262" cy="228" r="2.4" fill="#fff"/><circle cx="274" cy="228" r="2.4" fill="#f7a8c8"/>
    </g>`;

  const CLOUD = (x, y, s, o = 1) => `<g transform="translate(${x} ${y}) scale(${s})" opacity="${o}"><path d="M-46 10C-58 10-60-8-44-10-44-26-22-30-14-18-8-34 18-34 22-16 34-26 52-16 46-2 60 0 58 12 46 12Z" fill="#fff"/></g>`;

  // pemandangan sampul: pelangi, kastil, peri kecil di atas awan, kupu-kupu & kilau
  const SCENE = (id, photo) => `<svg class="kp-art" viewBox="0 0 360 330" aria-hidden="true">${DEFS(id)}
    <g class="kp-rainbow" fill="none" stroke-width="12" opacity=".9">
      ${['#f7b3cc', '#fbd0a8', '#fbeaa6', '#bfe8d4', '#cbbcf0'].map((c, i) => `<path d="M${50 + i * 12} 300A${150 - i * 12} ${150 - i * 12} 0 0 1 ${350 - i * 12} 300" stroke="${c}"/>`).join('')}
    </g>
    ${CLOUD(88, 182, .55, .9)}${CLOUD(318, 210, .45, .85)}
    ${CASTLE(id)}
    ${photo ? '' : `<g transform="translate(92 150) scale(.82)">${FAIRY(id)}</g>
    <path class="kp-trail" d="M137 114C150 96 120 78 108 92 98 104 118 112 124 98 130 82 104 62 82 70" fill="none" stroke="#fff" stroke-width="2" stroke-dasharray="1 7" stroke-linecap="round"/>`}
    <g class="kp-clouds">${CLOUD(40, 300, 1, 1)}${CLOUD(150, 312, 1.25, 1)}${CLOUD(270, 304, 1.1, 1)}${CLOUD(352, 314, .9, 1)}</g>
    ${BFLY(36, 112, .9, '#f7a8c8', '#cbbcf0')}${BFLY(330, 90, .75, '#9fdcc4', '#f7d488', 'kp-bfly--2')}
    <g class="kp-sparks">${SP(80, 66, 6)}${SP(118, 40, 4, 'kp-tw--b')}${SP(300, 132, 6, 'kp-tw--c')}${SP(260, 40, 4.5)}${SP(342, 160, 3.5, 'kp-tw--b')}${SP(22, 180, 4, 'kp-tw--c')}</g>
  </svg>`;

  // potret peri kecil untuk kartu profil & penutup
  const PORTRAIT = (id) => `<svg class="kp-art" viewBox="-80 -70 160 230" aria-hidden="true">${DEFS(id)}
    <circle cx="0" cy="50" r="74" fill="#fff" opacity=".55"/>
    ${FAIRY(id)}
    <g class="kp-sparks">${SP(-62, -30, 6)}${SP(64, 60, 5, 'kp-tw--b')}${SP(-58, 90, 4, 'kp-tw--c')}</g>
    ${BFLY(-56, 24, .7, '#f7a8c8', '#cbbcf0')}
  </svg>`;

  // kue ulang tahun bertingkat; lilin angka usia (atau tiga lilin bila usia kosong)
  const CAKE = (id, age) => `<svg class="kp-cake" viewBox="0 0 170 190" aria-hidden="true">${DEFS(id)}
    <ellipse cx="85" cy="176" rx="74" ry="9" fill="#e7dcf8"/><ellipse cx="85" cy="172" rx="70" ry="8" fill="#fff" stroke="#d9c9f2" stroke-width="1.5"/>
    <rect x="22" y="124" width="126" height="48" rx="9" fill="#f6b6cf"/>
    <path d="M22 134Q22 124 32 124H138Q148 124 148 134V138Q140 146 132 138 124 150 114 138 104 148 94 138 84 150 74 138 64 148 54 138 44 150 36 138 28 146 22 138Z" fill="#fff4f8"/>
    <g fill="#fff">${[36, 58, 80, 102, 124].map((x, i) => `<circle cx="${x + 6}" cy="${157 - (i % 2) * 4}" r="3"/>`).join('')}</g>
    <rect x="38" y="88" width="94" height="40" rx="8" fill="#cbbcf0"/>
    <path d="M38 97Q38 88 46 88H124Q132 88 132 97V100Q125 107 118 100 110 110 102 100 94 108 85 100 76 110 68 100 60 108 52 100 45 107 38 100Z" fill="#fff4f8"/>
    <g fill="#f7d488">${[52, 70, 88, 106, 120].map((x) => `<circle cx="${x}" cy="116" r="2.6"/>`).join('')}</g>
    <rect x="54" y="56" width="62" height="36" rx="8" fill="#bfe8d4"/>
    <path d="M54 64Q54 56 62 56H108Q116 56 116 64V67Q110 73 104 67 97 75 90 67 83 74 76 67 69 75 62 67 58 72 54 67Z" fill="#fff4f8"/>
    <path d="M80 80l5 5 5-5a3.5 3.5 0 0 0-5-5 3.5 3.5 0 0 0-5 5z" fill="#f08bb5"/>
    ${age ? `<g class="kp-candle"><path class="kp-flame" d="M85 6C91 14 92 20 85 24 78 20 79 14 85 6Z" fill="#ffc94d"/><path d="M85 14C88 18 88 21 85 23 82 21 82 18 85 14Z" fill="#fff3c2"/>
      <text x="85" y="56" text-anchor="middle" class="kp-cake__num">${age}</text></g>`
    : [70, 85, 100].map((x, i) => `<g class="kp-candle"><rect x="${x - 3}" y="${32 + (i % 2) * -4}" width="6" height="${24 + (i % 2) * 4}" rx="2" fill="${['#f7a8c8', '#cbbcf0', '#9fdcc4'][i]}"/><path class="kp-flame" d="M${x} ${18 + (i % 2) * -4}C${x + 5} ${24 + (i % 2) * -4} ${x + 5} ${29 + (i % 2) * -4} ${x} ${32 + (i % 2) * -4} ${x - 5} ${29 + (i % 2) * -4} ${x - 5} ${24 + (i % 2) * -4} ${x} ${18 + (i % 2) * -4}Z" fill="#ffc94d"/></g>`).join('')}
    <g class="kp-sparks">${SP(18, 40, 6)}${SP(154, 30, 5, 'kp-tw--b')}${SP(150, 96, 3.5, 'kp-tw--c')}</g>
  </svg>`;

  // segel tongkat peri untuk animasi buka (lingkaran digambar kilau, lalu bintang meletup)
  const SEAL = (id) => `<svg class="kp-seal" viewBox="0 0 200 200" aria-hidden="true">${DEFS(id)}
    <circle class="kp-seal__ring" cx="100" cy="100" r="78" fill="none" stroke="url(#${id}-gold)" stroke-width="4" stroke-linecap="round" pathLength="100"/>
    <circle class="kp-seal__ring2" cx="100" cy="100" r="66" fill="none" stroke="#fff" stroke-width="1.5" stroke-dasharray="2 6" opacity=".8"/>
    <g class="kp-seal__core"><path d="M100 64l9.5 19.4 21.4 3.1-15.5 15.1 3.7 21.3L100 112.8l-19.1 10.1 3.7-21.3-15.5-15.1 21.4-3.1z" fill="url(#${id}-gold)" stroke="#d29a3a" stroke-width="1.5" stroke-linejoin="round"/></g>
    <g class="kp-seal__tip"><circle cx="100" cy="22" r="7" fill="#fff"/><circle cx="100" cy="22" r="13" fill="#fff" opacity=".35"/></g>
  </svg>`;
  const BURST = Array.from({ length: 12 }, (_, i) => `<i style="--a:${i * 30}deg;--d:${i % 2 ? 120 : 160}px;--c:${['#f8e1a1', '#f7a8c8', '#cbbcf0', '#9fdcc4'][i % 4]}"></i>`).join('');

  window.UndanganTheme = {
    render(d, h) {
      const c = d.child || {}, g = d.groom || {}, b = d.bride || {}, e0 = d.events[0] || {};
      const nick = c.nick || (c.name || '').split(' ')[0] || 'Si Kecil';
      const age = (String(c.age || '').match(/\d{1,2}/) || [''])[0];
      const title = (e) => (!e.title || e.title === 'Akad Nikah' ? 'Pesta Ulang Tahun' : e.title === 'Resepsi' ? 'Ramah Tamah' : e.title);
      const t = (s) => h.time(s).replace(':', '.');
      const dt0 = h.parseDate(e0.start);
      const bornDate = c.born ? h.date(c.born) : '';
      const parents = [g.name ? `Bapak ${h.esc(g.name)}` : '', b.name ? `Ibu ${h.esc(b.name)}` : ''].filter(Boolean);
      const head = (shot, label, text) => `<header class="kp-head"><small${shot ? ` data-shot="${shot}"` : ''}>${label}</small><h2>${text}</h2><i class="kp-orn" aria-hidden="true">${I.spark}</i></header>`;

      const parent = (p, role) => p.name ? `
        <article class="kp-parent kp-card" data-reveal>
          ${p.photo ? `<div class="kp-parent__photo">${h.img(p.photo, p.name)}</div>` : `<span class="kp-parent__ini" aria-hidden="true">${h.esc(p.name.trim()[0] || '')}</span>`}
          <div><small>${role}</small><h3>${role === 'Ayah' ? 'Bapak' : 'Ibu'} ${h.esc(p.name)}</h3>
          ${p.ig ? `<a href="https://instagram.com/${h.esc(p.ig)}" target="_blank" rel="noopener">@${h.esc(p.ig)}</a>` : ''}</div>
        </article>` : '';

      const event = (e, i) => {
        const dt = h.parseDate(e.start);
        return `
        <article class="kp-event kp-card ${i % 2 ? 'kp-event--alt' : ''}" data-reveal>
          <span class="kp-event__ico" aria-hidden="true">${i % 2 ? CAKE('kpe' + i, '') : I.wand}</span>
          <h3 class="kp-event__title">${h.esc(title(e))}</h3>
          <div class="kp-event__date">
            <span>${h.esc(h.date(e.start).split(',')[0])}</span>
            <b>${dt ? dt.getDate() : ''}</b>
            <span>${h.esc(h.date(e.start).replace(/^\S+,?\s*\d+\s*/, ''))}</span>
          </div>
          <p class="kp-event__time">Pukul ${h.esc(t(e.start))}${e.end ? '–' + h.esc(t(e.end)) : ' – selesai'} ${h.esc(e.tz || 'WIB')}</p>
          <div class="kp-event__place"><b>${h.esc(e.place)}</b>${e.address ? `<span>${h.esc(e.address)}</span>` : ''}</div>
          <div class="kp-event__btns">
            ${e.maps ? `<a class="kp-btn kp-btn--sm" href="${h.esc(h.mapsUrl(e))}" target="_blank" rel="noopener">${I.pin}<span>Denah Lokasi</span></a>` : ''}
            <a class="kp-btn kp-btn--sm kp-btn--ghost" href="${h.esc(h.calendarUrl({ ...e, title: title(e) }, d))}" target="_blank" rel="noopener">${I.cal}<span>Simpan Tanggal</span></a>
          </div>
        </article>`;
      };

      const cell = (k, label) => `<div><span data-cd="${k}">00</span><small>${label}</small></div>`;
      const gift = (label, main, sub, copy) => `
        <article class="kp-gift kp-card" data-reveal>
          <i class="kp-gift__ico" aria-hidden="true">${I.gift}</i>
          <div><small>${label}</small>${main ? `<b>${main}</b>` : ''}${sub ? `<span>${sub}</span>` : ''}</div>
          <button type="button" class="kp-btn kp-btn--copy" data-copy="${h.esc(copy)}" data-copied="Tersalin!">Salin</button>
        </article>`;

      return `
<!-- Sampul: langit pastel, pelangi, kastil & peri kecil, angka usia di medali emas -->
<section class="kp-cover" id="cover">
  <div class="kp-sky" aria-hidden="true"></div>
  <div class="kp-c-top">
    <small>Kamu diundang ke</small>
    <p class="kp-c-title">Pesta Ulang Tahun</p>
  </div>
  <div class="kp-scene">
    ${SCENE('kpc', !!d.cover)}
    ${d.cover ? `<div class="kp-scene__photo">${h.img(d.cover, 'Foto ' + nick)}</div>` : ''}
    ${age ? `<div class="kp-age" aria-label="Ulang tahun ke-${age}"><small>ke</small><b>${age}</b><small>Tahun</small></div>` : ''}
  </div>
  <div class="kp-c-name">
    <h1>${h.esc(nick)}</h1>
    ${c.name && c.name !== nick ? `<p>${h.esc(c.name)}</p>` : ''}
  </div>
  <div class="kp-guest"><small>Kepada Yth.</small><b>${h.esc(h.guest || 'Bapak/Ibu/Saudara/i')}</b></div>
  ${dt0 ? `<p class="kp-c-date">${h.esc(h.date(e0.start))}</p>` : ''}
  <div class="kp-c-actions">
    <button type="button" class="kp-btn kp-btn--big" data-open>${I.wand}<span>Buka Undangan</span></button>
  </div>
  <div class="kp-gates" aria-hidden="true"><i class="kp-gate kp-gate--l"></i><i class="kp-gate kp-gate--r"></i></div>
  <div class="kp-magic" aria-hidden="true">${SEAL('kps')}<div class="kp-burst">${BURST}</div></div>
</section>

<main id="main">
  <!-- 1. Sapaan + profil si kecil -->
  <section class="kp-sec kp-sec--cream kp-kid" data-shot="couple">
    <p class="kp-hello" data-reveal>Hai, teman-teman!</p>
    <p class="kp-invite" data-reveal>Kamu diundang ke pesta ulang tahun!</p>
    <p class="kp-lead" data-reveal>Dengan penuh sukacita, kami mengundang Bapak/Ibu/Saudara/i serta adik-adik untuk ikut merayakan hari istimewa buah hati kami:</p>
    <article class="kp-profile kp-card" data-reveal>
      <div class="kp-profile__art">
        ${PORTRAIT('kpk')}
        ${c.photo ? `<div class="kp-profile__photo">${h.img(c.photo, 'Foto ' + nick)}</div>` : ''}
      </div>
      ${age ? `<div class="kp-bignum"><small>Ulang Tahun</small><p><span>ke-</span><b>${age}</b></p></div>` : '<p class="kp-bignum kp-bignum--plain"><small>Ulang Tahun</small></p>'}
      <h3 class="kp-profile__name">${h.esc(c.name || nick)}</h3>
      ${c.nick && c.name && c.nick !== c.name ? `<p class="kp-profile__nick">Panggil aku <b>${h.esc(c.nick)}</b></p>` : ''}
      ${c.info ? `<p class="kp-profile__info">${h.esc(c.info)}</p>` : ''}
      ${bornDate ? `<p class="kp-profile__born">${I.spark}<span>Lahir ${h.esc(bornDate)}</span></p>` : ''}
      ${parents.length ? `<div class="kp-profile__parents"><small>Buah hati tercinta</small><p>${parents.join(' <i>&amp;</i> ')}</p></div>` : ''}
    </article>
    ${c.meaning ? `<figure class="kp-meaning" data-reveal><small>Arti Nama &amp; Harapan</small><p>${h.esc(c.meaning)}</p></figure>` : ''}
  </section>

  ${d.couplephoto && d.couplephoto !== d.cover && parents.length ? `
  <!-- 2. Keluarga (bila ada foto keluarga) -->
  <section class="kp-sec kp-sec--mint kp-family">
    ${head('', 'Keluarga Kecil Kami', 'Ayah &amp; Bunda')}
    <div class="kp-family__photo" data-reveal>${h.img(d.couplephoto, 'Foto keluarga')}</div>
    <div class="kp-parents">${parent(g, 'Ayah')}${parent(b, 'Ibu')}</div>
  </section>` : ''}

  ${d.quote ? `
  <!-- 3. Kata-kata / doa (hanya bila kutipan diisi) -->
  <section class="kp-sec kp-sec--pink kp-pray">
    ${head('', 'Untuk Si Kecil', 'Sepenggal Harapan')}
    <figure class="kp-quote" data-reveal>
      <blockquote>${h.esc(d.quote)}</blockquote>${d.quoteSource ? `<figcaption>${h.esc(d.quoteSource)}</figcaption>` : ''}
    </figure>
  </section>` : ''}

  <!-- 4. Acara, lokasi & hitung mundur -->
  <section class="kp-sec kp-sec--lav kp-events">
    ${head('events', 'Waktu &amp; Tempat', 'Rangkaian Acara')}
    ${d.events.map(event).join('')}
    ${e0.start ? `<p class="kp-count__label" data-reveal>Menuju hari pesta</p>
    <div class="kp-count" data-countdown="${h.esc(e0.start)}" data-shot="countdown" data-reveal>${cell('d', 'Hari')}${cell('h', 'Jam')}${cell('m', 'Menit')}${cell('s', 'Detik')}</div>` : ''}
  </section>

  ${d.dishes.length ? `
  <section class="kp-sec kp-sec--pink kp-menu">
    ${head('', 'Jamuan Pesta', 'Hidangan &amp; Kue')}
    <div class="kp-menu__cake" data-reveal>${CAKE('kpm', age)}</div>
    <article class="kp-dishes kp-card" data-reveal>
      <ul>${d.dishes.map((x) => `<li>${I.spark}<span>${h.esc(x)}</span></li>`).join('')}</ul>
      <p>Ayo berpesta, tiup lilin, dan makan kue bersama ${h.esc(nick)}!</p>
    </article>
  </section>` : ''}

  ${d.story.length ? `
  <section class="kp-sec kp-sec--cream">
    ${head('story', 'Kisah Si Kecil', 'Dongeng ' + h.esc(nick))}
    <ol class="kp-story">${d.story.map((s, i) => `
      <li data-reveal><span class="kp-story__no" aria-hidden="true">${i + 1}</span><div class="kp-card"><small>${h.esc(s.date)}</small><h3>${h.esc(s.title)}</h3><p>${h.esc(s.text)}</p></div></li>`).join('')}
    </ol>
  </section>` : ''}

  ${d.gallery.length ? `
  <section class="kp-sec kp-sec--mint">
    ${head('gallery', 'Galeri', 'Momen Manis')}
    <div class="kp-gallery">${d.gallery.map((u, i) => `
      <button class="kp-shot" data-reveal data-zoom="${h.esc(u)}" aria-label="Perbesar foto ${i + 1}">${h.img(u, 'Foto ' + (i + 1))}</button>`).join('')}
    </div>
  </section>` : ''}

  <section class="kp-sec kp-sec--cream" id="kp-rsvp">
    ${head('rsvp', 'Datang, ya!', 'Konfirmasi Kehadiran')}
    <form class="kp-form kp-card" data-rsvp data-reveal>
      <label>Nama<input name="nama" maxlength="60" required autocomplete="name"></label>
      <fieldset class="kp-choice"><legend>Kehadiran</legend>
        <label><input type="radio" name="hadir" value="Hadir" checked><span>Hadir</span></label>
        <label><input type="radio" name="hadir" value="Tidak Hadir"><span>Tidak Hadir</span></label>
        <label><input type="radio" name="hadir" value="Masih Ragu"><span>Ragu</span></label>
      </fieldset>
      <label>Jumlah Tamu<select name="jumlah"><option>1</option><option>2</option><option>3</option><option>4</option><option>5</option></select></label>
      <label>Ucapan &amp; Doa<textarea name="ucapan" rows="3" maxlength="500" placeholder="Tulis ucapan ulang tahun untuk ${h.esc(nick)}"></textarea></label>
      <button type="submit" class="kp-btn">${I.send}<span>Kirim</span></button>
      <p class="kp-form__done" data-rsvp-done hidden>Terima kasih! Sampai jumpa di pesta ${h.esc(nick)}.</p>
    </form>
  </section>

  ${d.gifts.length || d.giftAddress ? `
  <section class="kp-sec kp-sec--mint kp-gifts">
    ${head('gift', 'Tanda Kasih', 'Kado untuk Si Kecil')}
    <p class="kp-lead" data-reveal>Kehadiran dan doa Anda adalah kado terindah bagi ${h.esc(nick)}. Bila ingin memberikan tanda kasih, dapat melalui:</p>
    ${d.gifts.map((x) => gift(h.esc(x.bank), `<span class="kp-num">${h.esc(x.number)}</span>`, x.name ? 'a.n. ' + h.esc(x.name) : '', x.number)).join('')}
    ${d.giftAddress ? gift('Kirim Kado', '', h.esc(d.giftAddress), d.giftAddress) : ''}
  </section>` : ''}

  <section class="kp-sec kp-sec--lav kp-wishes-sec">
    ${head('wishes', 'Dari Para Tamu', 'Ucapan &amp; Doa')}
    <div class="kp-wishes" data-wishes></div>
  </section>

  <footer class="kp-footer">
    <div class="kp-footer__art">${SCENE('kpf', false)}</div>
    <p class="kp-footer__bye">Sampai jumpa di pesta!</p>
    <p class="kp-closing" data-reveal>Merupakan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i dan adik-adik berkenan hadir dan memberikan doa terbaik untuk ${h.esc(nick)}.</p>
    <small>Kami yang berbahagia</small>
    ${parents.length ? `<p class="kp-footer__host">${parents.join(' &amp; ')}</p>` : ''}
    <p class="kp-footer__nick">beserta ${h.esc(nick)}</p>
    ${d.photoCredit ? `<small class="kp-footer__fine">Foto: ${h.esc(d.photoCredit)}</small>` : ''}
    ${h.brand ? `<small class="kp-footer__fine">Undangan digital oleh ${h.esc(h.brand)}</small>` : ''}
  </footer>
</main>

<div class="kp-lightbox" hidden><button class="kp-lightbox__close" aria-label="Tutup">×</button><img alt=""></div>
<button class="kp-music" data-music aria-label="Putar/hentikan musik">${I.note}</button>`;
    },

    renderWish(w, h) {
      return `<article class="kp-wish"><header><b>${h.esc(w.nama)}</b>${w.kehadiran ? `<span>${h.esc(w.kehadiran)}</span>` : ''}</header><p>${h.esc(w.ucapan)}</p></article>`;
    },

    mount(root) {
      const lb = root.querySelector('.kp-lightbox'), img = lb.querySelector('img');
      const close = () => { lb.hidden = true; img.src = ''; };
      root.querySelectorAll('[data-zoom]').forEach((b) => b.addEventListener('click', () => { if (!b.dataset.zoom) return; img.src = b.dataset.zoom; lb.hidden = false; }));
      lb.addEventListener('click', close);
      document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
    },

    onOpen(root) {
      // gerbang kastil menutup → kilau tongkat menggambar lingkaran emas → bintang meletup → gerbang terbuka
      const cover = root.querySelector('#cover');
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) { cover.classList.add('is-gone'); return Promise.resolve(); }
      cover.classList.add('is-opening');
      return new Promise((ok) => {
        setTimeout(() => cover.classList.add('is-burst'), 1500);
        setTimeout(() => cover.classList.add('is-entering'), 1850);
        setTimeout(() => { if (!document.body.classList.contains('u-slide')) cover.classList.add('is-gone'); ok(); }, 2700);
      });
    },
  };
})();
