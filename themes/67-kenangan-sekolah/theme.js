/* Tema 67 — Kenangan Sekolah (Reuni Akbar / Reuni Angkatan)
 * Nostalgia sekolah retro: papan tulis hijau bertulisan kapur dengan bingkai kayu & baki kapur, meja kayu, motif
 * seragam putih abu-abu (kerah, dasi abu-abu & lencana), halaman "Buku Kenangan", bingkai polaroid berselotip
 * (ilustrasi, tanpa foto pun lengkap), lonceng sekolah, pesawat kertas, garis buku tulis & "Daftar Hadir".
 * Semua ilustrasi digambar orisinal sebagai SVG/CSS di file ini (tanpa nama/logo/lambang sekolah sungguhan).
 *
 * Buka undangan: lonceng sekolah berdentang (bergoyang + gelombang bunyi), penghapus papan menyapu papan tulis,
 * lalu "Reuni Akbar" + nama penyelenggara ditulis dengan kapur huruf demi huruf, debu kapur berjatuhan, undangan terbuka.
 *
 * Netral untuk semua agama: tanpa bismillah / ayat. Kutipan hanya tampil bila kolom `kutipan` diisi.
 *
 * Kolom data (tab Reuni → kolom data):
 *   anak_nama = penyelenggara (judul utama) · anak_panggilan = nama singkat · anak_angkatan = angkatan / tahun
 *   anak_keterangan = tagline acara (opsional) · anak_arti = sambutan panitia (opsional)
 *   pria_nama = ketua panitia (opsional) · narahubung · dress_code · foto_sampul / anak_foto = foto bersama (opsional)
 *   akad_* = acara 1 (bawaan "Reuni Akbar") · resepsi_* = acara 2 (opsional, bawaan "Ramah Tamah")
 *   kutipan · jamuan · cerita (kenangan) · galeri · rekening = Iuran Reuni (hanya tampil bila diisi)
 */
(function () {
  const svg = (p, vb = '0 0 24 24') => `<svg viewBox="${vb}" aria-hidden="true">${p}</svg>`;
  const I = {
    pin: svg('<path d="M12 21s-6.5-6.2-6.5-11a6.5 6.5 0 0 1 13 0c0 4.8-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.3"/>'),
    cal: svg('<rect x="3.5" y="5" width="17" height="15" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/>'),
    clock: svg('<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>'),
    send: svg('<path d="M4 12l16-8-6 16-3-6z"/><path d="M11 14l9-10"/>'),
    shirt: svg('<path d="M8 3l4 3 4-3 5 3-2 5-3-1v11H8V10l-3 1-2-5z"/><path d="M12 6v4"/>'),
    phone: svg('<path d="M6.5 3.5h3l1.5 4-2 1.2a11 11 0 0 0 6.3 6.3l1.2-2 4 1.5v3a2 2 0 0 1-2.2 2A16.5 16.5 0 0 1 4.5 5.7a2 2 0 0 1 2-2.2z"/>'),
    star: svg('<path d="M12 2.8l2.8 5.8 6.3.9-4.6 4.4 1.1 6.3L12 17.2l-5.6 3 1.1-6.3-4.6-4.4 6.3-.9z"/>'),
    bell: svg('<path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4z"/><path d="M10 20a2 2 0 0 0 4 0M12 3v2"/>'),
    note: svg('<path fill="currentColor" stroke="none" d="M12 3v10.55A4 4 0 1 0 14 17V7h4V3z"/>'),
  };
  const C = { board: '#2f4a3a', boardD: '#22372b', chalk: '#f4f1e8', wood: '#8a5a34', woodD: '#5e3b20', kraft: '#d9bf94', pencil: '#f2c230', pencilD: '#d9a514',
    pink: '#e8899a', grey: '#8d9399', greyD: '#6b7177', ink: '#2b2a26', red: '#d2604f', sky: '#bcd6e6', paper: '#fbf7ec' };
  const K = C.ink;
  const rnd = (i, k) => { const x = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453; return x - Math.floor(x); };
  const f1 = (n) => Number(n).toFixed(1);
  const inner = (s) => s.replace(/^<svg[^>]*>|<\/svg>\s*$/g, '');

  // lonceng tangan sekolah (gagang kayu, kubah kuningan) + gelombang bunyi; kotak 0 0 100 110
  const BELL = (cls = 'ks-bell') => `<svg class="${cls}" viewBox="0 0 100 110" aria-hidden="true">
    <g class="ks-bell__waves" fill="none" stroke="${C.chalk}" stroke-width="3.2" stroke-linecap="round">
      <path d="M14 52c-5 8-5 18 0 26"/><path d="M5 46c-8 12-8 26 0 38"/><path d="M86 52c5 8 5 18 0 26"/><path d="M95 46c8 12 8 26 0 38"/>
    </g>
    <g class="ks-bell__body">
      <rect x="44" y="4" width="12" height="30" rx="6" fill="${C.wood}" stroke="${K}" stroke-width="2.6"/>
      <path d="M47 9v20" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".25"/>
      <rect x="41" y="32" width="18" height="7" rx="2.5" fill="${C.woodD}" stroke="${K}" stroke-width="2.4"/>
      <path d="M50 39c-14 0-20 10-21 24-1 12-4 18-9 22h60c-5-4-8-10-9-22-1-14-7-24-21-24z" fill="${C.pencil}" stroke="${K}" stroke-width="2.8" stroke-linejoin="round"/>
      <path d="M38 52c-2 6-3 14-3 20" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".55"/>
      <path d="M18 85h64v5c0 2-2 3-4 3H22c-2 0-4-1-4-3z" fill="${C.pencilD}" stroke="${K}" stroke-width="2.6" stroke-linejoin="round"/>
      <circle class="ks-bell__clap" cx="50" cy="99" r="6.5" fill="${C.greyD}" stroke="${K}" stroke-width="2.4"/>
    </g>
  </svg>`;

  // pesawat kertas + jejak putus-putus
  const PLANE = (cls = '', trail = true) => `<svg class="ks-plane ${cls}" viewBox="0 0 120 60" aria-hidden="true">
    ${trail ? `<path d="M2 54c18-4 26-20 44-16s20 12 34 4" fill="none" stroke="currentColor" stroke-width="2" stroke-dasharray="4 5" stroke-linecap="round" opacity=".7"/>` : ''}
    <path d="M78 34L118 6 92 46 86 36z" fill="#fff" stroke="${K}" stroke-width="2.2" stroke-linejoin="round"/>
    <path d="M78 34l40-28-32 30z" fill="#e7e2d4" stroke="${K}" stroke-width="2.2" stroke-linejoin="round"/>
    <path d="M86 36l-2 12 8-2" fill="#d6d0bf" stroke="${K}" stroke-width="2.2" stroke-linejoin="round"/>
  </svg>`;

  // penghapus papan tulis (atas kayu, bawah busa abu)
  const ERASER = (cls = '') => `<svg class="ks-eraser ${cls}" viewBox="0 0 120 54" aria-hidden="true">
    <rect x="4" y="6" width="112" height="26" rx="6" fill="${C.wood}" stroke="${K}" stroke-width="3"/>
    <path d="M14 14h92M14 22h70" stroke="${C.woodD}" stroke-width="2" stroke-linecap="round" opacity=".5"/>
    <rect x="4" y="30" width="112" height="18" rx="4" fill="#b9b5ab" stroke="${K}" stroke-width="3"/>
    <path d="M12 39h96" stroke="#fff" stroke-width="2" stroke-dasharray="3 4" opacity=".7"/>
  </svg>`;

  // kerah seragam putih + dasi abu-abu + lencana perisai generik
  const UNIFORM = (year) => `<svg class="ks-uniform" viewBox="0 0 160 120" aria-hidden="true">
    <path d="M10 120V60c0-14 18-24 40-30l30 22 30-22c22 6 40 16 40 30v60z" fill="#fff" stroke="${K}" stroke-width="3" stroke-linejoin="round"/>
    <path d="M80 52v68" stroke="${K}" stroke-width="2" opacity=".35"/>
    <circle cx="80" cy="80" r="2.6" fill="${K}" opacity=".4"/><circle cx="80" cy="100" r="2.6" fill="${K}" opacity=".4"/>
    <path d="M50 30l-12 26 26-6 16 2zM110 30l12 26-26-6-16 2z" fill="#f6f4ee" stroke="${K}" stroke-width="3" stroke-linejoin="round"/>
    <path d="M72 50h16l-3 9h-10z" fill="${C.greyD}" stroke="${K}" stroke-width="2.6" stroke-linejoin="round"/>
    <path d="M75 59h10l6 44-11 12-11-12z" fill="${C.grey}" stroke="${K}" stroke-width="2.6" stroke-linejoin="round"/>
    <path d="M76 70l9 8M74 84l11 9" stroke="${C.greyD}" stroke-width="2.4" opacity=".7"/>
    <rect x="106" y="74" width="32" height="30" rx="3" fill="none" stroke="${K}" stroke-width="2" opacity=".35"/>
    <path d="M110 66h24v12c0 9-6 14-12 17-6-3-12-8-12-17z" fill="${C.board}" stroke="${K}" stroke-width="2.4" stroke-linejoin="round"/>
    <path d="M122 70l2 4.4 4.8.6-3.5 3.2 1 4.7-4.3-2.4-4.3 2.4 1-4.7-3.5-3.2 4.8-.6z" fill="${C.pencil}"/>
    ${year ? `<text x="122" y="91" text-anchor="middle" font-family="'Nunito', sans-serif" font-weight="900" font-size="7.5" fill="${C.chalk}">${year}</text>` : ''}
  </svg>`;

  // ilustrasi gedung sekolah (isi polaroid bila tanpa foto)
  const SCHOOL = (id) => `<svg class="ks-pol__art" viewBox="0 0 200 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <defs><linearGradient id="${id}-s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9cc7dc"/><stop offset="1" stop-color="#e3eef0"/></linearGradient></defs>
    <rect width="200" height="200" fill="url(#${id}-s)"/>
    <circle cx="162" cy="36" r="14" fill="${C.pencil}" opacity=".9"/>
    <path d="M20 40c8-6 18-6 24 0 6-4 14-2 16 4H18c0-2 1-3 2-4zM120 28c6-5 14-5 19 0 5-3 11-1 12 3h-33z" fill="#fff" opacity=".9"/>
    <rect y="150" width="200" height="50" fill="#9fb27a"/>
    <path d="M0 150h200" stroke="${K}" stroke-width="2"/>
    <path d="M30 150V92l70-34 70 34v58z" fill="#f3ede0" stroke="${K}" stroke-width="2.6" stroke-linejoin="round"/>
    <path d="M22 96l78-42 78 42" fill="none" stroke="${C.red}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M22 96l78-42 78 42" fill="none" stroke="${K}" stroke-width="1.6" opacity=".5"/>
    <circle cx="100" cy="84" r="11" fill="#fff" stroke="${K}" stroke-width="2.2"/><path d="M100 77v7l5 3" stroke="${K}" stroke-width="2" stroke-linecap="round" fill="none"/>
    ${[44, 66, 122, 144].map((x) => `<rect x="${x}" y="104" width="14" height="14" fill="${C.sky}" stroke="${K}" stroke-width="2"/><rect x="${x}" y="126" width="14" height="14" fill="${C.sky}" stroke="${K}" stroke-width="2"/>`).join('')}
    <path d="M88 150v-30a12 12 0 0 1 24 0v30" fill="${C.wood}" stroke="${K}" stroke-width="2.4"/>
    <path d="M100 120v30" stroke="${K}" stroke-width="1.6"/>
    <path d="M100 168v-8" stroke="${K}" stroke-width="2"/>
    <rect x="70" y="150" width="60" height="6" fill="#d8cfbd" stroke="${K}" stroke-width="1.6"/>
    <path d="M14 150V60" stroke="${K}" stroke-width="2.4"/><rect x="15" y="60" width="22" height="7" fill="${C.red}"/><rect x="15" y="67" width="22" height="7" fill="#fff" stroke="${K}" stroke-width=".8"/>
    <circle cx="184" cy="132" r="16" fill="#6f9a5a" stroke="${K}" stroke-width="2.2"/><path d="M184 148v4" stroke="${K}" stroke-width="3"/>
  </svg>`;

  // ikon kenangan untuk halaman buku kenangan: papan nama MOS, bus study tour, topi & ijazah, buku
  const MEMO_ART = [
    (y) => `<svg viewBox="0 0 120 100" aria-hidden="true"><rect width="120" height="100" fill="#f1e6cd"/><path d="M40 6L60 30 80 6" fill="none" stroke="${K}" stroke-width="2.4"/>
      <rect x="22" y="28" width="76" height="58" rx="4" fill="${C.kraft}" stroke="${K}" stroke-width="2.6" transform="rotate(-4 60 57)"/>
      <text x="60" y="54" text-anchor="middle" font-family="'Schoolbell', cursive" font-size="15" fill="${K}" transform="rotate(-4 60 57)">PESERTA</text>
      <text x="60" y="74" text-anchor="middle" font-family="'Schoolbell', cursive" font-size="17" fill="${C.red}" transform="rotate(-4 60 57)">MOS ${y}</text></svg>`,
    () => `<svg viewBox="0 0 120 100" aria-hidden="true"><rect width="120" height="100" fill="#cfe3ec"/><path d="M0 82h120" stroke="${K}" stroke-width="2"/><rect y="82" width="120" height="18" fill="#b9b5ab"/>
      <rect x="12" y="34" width="96" height="42" rx="8" fill="${C.pencil}" stroke="${K}" stroke-width="2.6"/>
      ${[20, 40, 60, 80].map((x) => `<rect x="${x}" y="42" width="14" height="13" rx="2" fill="${C.sky}" stroke="${K}" stroke-width="2"/>`).join('')}
      <rect x="96" y="42" width="8" height="20" rx="2" fill="${C.sky}" stroke="${K}" stroke-width="2"/>
      <path d="M12 62h84" stroke="${C.red}" stroke-width="4"/><circle cx="32" cy="78" r="8" fill="${K}"/><circle cx="88" cy="78" r="8" fill="${K}"/><circle cx="32" cy="78" r="3" fill="#ddd"/><circle cx="88" cy="78" r="3" fill="#ddd"/></svg>`,
    () => `<svg viewBox="0 0 120 100" aria-hidden="true"><rect width="120" height="100" fill="#efe1c4"/>
      <rect x="24" y="58" width="72" height="22" rx="11" fill="#fff" stroke="${K}" stroke-width="2.6" transform="rotate(-8 60 69)"/><path d="M58 60l-4 22" stroke="${C.red}" stroke-width="5" transform="rotate(-8 60 69)"/>
      <path d="M60 12L102 30 60 48 18 30z" fill="${K}" stroke="${K}" stroke-width="2"/><path d="M36 38v12c14 8 34 8 48 0V38" fill="#3a3935" stroke="${K}" stroke-width="2.4"/>
      <path d="M60 30l30 6v18" fill="none" stroke="${C.pencil}" stroke-width="3" stroke-linecap="round"/><circle cx="90" cy="57" r="3.4" fill="${C.pencil}"/></svg>`,
    () => `<svg viewBox="0 0 120 100" aria-hidden="true"><rect width="120" height="100" fill="#e6efe3"/><path d="M20 28c14-6 28-4 40 4 12-8 26-10 40-4v52c-14-6-28-4-40 4-12-8-26-10-40-4z" fill="#fff" stroke="${K}" stroke-width="2.6" stroke-linejoin="round"/><path d="M60 32v52" stroke="${K}" stroke-width="2"/><path d="M28 42h22M28 52h22M70 42h22M70 52h18" stroke="${C.sky}" stroke-width="3" stroke-linecap="round"/></svg>`,
  ];

  // bingkai polaroid berselotip
  const POLAROID = (photo, alt, caption, cls, id, h) => `<figure class="ks-pol ${cls}">
      <i class="ks-tape ks-tape--l" aria-hidden="true"></i><i class="ks-tape ks-tape--r" aria-hidden="true"></i>
      <div class="ks-pol__pic">${photo ? h.img(photo, alt) : SCHOOL(id)}</div>
      ${caption ? `<figcaption>${caption}</figcaption>` : ''}
    </figure>`;

  // coretan kapur samar di papan (rumus, bintang, centang)
  const DOODLES = () => `<div class="ks-doodles" aria-hidden="true">
      <span style="left:6%;top:14%;--r:-8deg">a² + b² = c²</span>
      <span style="right:6%;top:30%;--r:6deg">H₂O</span>
      <span style="left:8%;top:62%;--r:-4deg">✓ hadir</span>
      <span style="right:8%;top:68%;--r:8deg">☆ ☆</span>
    </div>`;

  // lapisan animasi buka: penghapus menyapu, tulisan kapur, debu kapur
  const OPENING = (line1, line2, line3) => {
    const letters = (s, y, size, base, step) => {
      const chars = [...s];
      return `<text x="50%" y="${y}" text-anchor="middle" font-size="${size}">${chars.map((ch, i) => `<tspan style="--del:${f1(base + i * step)}s">${ch === ' ' ? '&#160;' : h_esc(ch)}</tspan>`).join('')}</text>`;
    };
    const n2 = [...line2].length;
    const size2 = Math.max(16, Math.min(34, Math.round(620 / Math.max(n2, 1))));
    const t1 = 1.9, step1 = Math.min(.09, .9 / Math.max(1, [...line1].length));
    const t2 = t1 + [...line1].length * step1 + .15, step2 = Math.min(.06, 1.1 / Math.max(1, n2));
    const dust = Array.from({ length: 34 }, (_, i) => `<i style="left:${f1(8 + rnd(i, 31) * 84)}%;top:${f1(30 + rnd(i, 32) * 22)}%;--del:${f1(2.3 + rnd(i, 33) * 1.6)}s;--dx:${Math.round((rnd(i, 34) - .5) * 40)}px;--s:${f1(2 + rnd(i, 35) * 4)}px"></i>`).join('');
    return `<div class="ks-open" aria-hidden="true">
      <div class="ks-open__smudge"></div>
      <div class="ks-open__eraser">${ERASER()}</div>
      <svg class="ks-open__write" viewBox="0 0 360 220">
        <g class="ks-w1">${letters(line1, 82, 54, t1, step1)}</g>
        <g class="ks-w2">${letters(line2, 136, size2, t2, step2)}</g>
        ${line3 ? `<g class="ks-w3" style="--del:${f1(t2 + n2 * step2 + .1)}s"><text x="50%" y="180" text-anchor="middle" font-size="20">${h_esc(line3)}</text><path d="M110 192c40-6 100-6 140 0" fill="none"/></g>` : ''}
      </svg>
      <div class="ks-open__dust">${dust}</div>
    </div>`;
  };
  const h_esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  // dentang lonceng kecil (Web Audio), pelan; diam bila tidak didukung
  const ding = () => {
    try {
      const A = window.AudioContext || window.webkitAudioContext; if (!A) return;
      const ac = new A(), now = ac.currentTime;
      [0, .32, .64].forEach((t) => [1318, 1975, 2637].forEach((f, k) => {
        const o = ac.createOscillator(), g = ac.createGain();
        o.type = 'sine'; o.frequency.value = f;
        g.gain.setValueAtTime(0, now + t); g.gain.linearRampToValueAtTime(.05 / (k + 1), now + t + .01); g.gain.exponentialRampToValueAtTime(.0001, now + t + .7);
        o.connect(g).connect(ac.destination); o.start(now + t); o.stop(now + t + .75);
      }));
      setTimeout(() => ac.close && ac.close(), 1800);
    } catch (e) { /* abaikan */ }
  };

  window.UndanganTheme = {
    render(d, h) {
      const c = d.child, g = d.groom, e0 = d.events[0] || {};
      const org = c.name || c.nick || 'Panitia Reuni';
      const nick = c.nick || org.split(' ')[0];
      const year = String(c.year || '').trim();
      const yearNum = (year.match(/\d{4}/) || [''])[0];
      const title = (e) => (!e.title || e.title === 'Akad Nikah' ? 'Reuni Akbar' : e.title === 'Resepsi' ? 'Ramah Tamah' : e.title);
      const acara = title(e0);
      const t = (s) => h.time(s).replace(':', '.');
      const dt0 = h.parseDate(e0.start);
      const coverPhoto = d.noPhoto ? '' : d.cover || c.photo;
      const mainPhoto = d.noPhoto ? '' : c.photo || d.cover;
      const head = (shot, tag, text, cls = '') => `<header class="ks-head ${cls}"><span class="ks-tag"${shot ? ` data-shot="${shot}"` : ''}>${tag}</span><h2>${text}</h2></header>`;
      const contact = String(d.contact || '').trim();
      const phone = (contact.match(/(\+?\d[\d\s-]{7,}\d)/) || [''])[0];
      const wa = phone ? 'https://wa.me/' + phone.replace(/\D/g, '').replace(/^0/, '62') : '';

      const event = (e, i) => {
        const dt = h.parseDate(e.start);
        const full = h.date(e.start);
        return `
        <article class="ks-lesson" data-reveal>
          <div class="ks-lesson__jam"><small>Jam ke</small><b>${i + 1}</b></div>
          <div class="ks-lesson__body">
            <p class="ks-lesson__day">${h.esc(full.split(',')[0])}${dt ? ` · ${dt.getDate()} ${h.esc(full.replace(/^\S+,?\s*\d+\s*/, ''))}` : ''}</p>
            <h3>${h.esc(title(e))}</h3>
            <p class="ks-lesson__time">${I.clock}<span>${h.esc(t(e.start))}${e.end ? '–' + h.esc(t(e.end)) : ' – selesai'} ${h.esc(e.tz || 'WIB')}</span></p>
            ${e.place || e.address ? `<div class="ks-lesson__place">${I.pin}<div>${e.place ? `<b>${h.esc(e.place)}</b>` : ''}${e.address ? `<span>${h.esc(e.address)}</span>` : ''}</div></div>` : ''}
            <div class="ks-lesson__btns">
              ${e.maps ? `<a class="ks-btn ks-btn--sm" href="${h.esc(h.mapsUrl(e))}" target="_blank" rel="noopener">${I.pin}<span>Lihat Lokasi</span></a>` : ''}
              <a class="ks-btn ks-btn--sm ks-btn--paper" href="${h.esc(h.calendarUrl({ ...e, title: title(e) }, d))}" target="_blank" rel="noopener">${I.cal}<span>Simpan Tanggal</span></a>
            </div>
          </div>
        </article>`;
      };
      const cell = (k, label) => `<div class="ks-cd__cell"><span data-cd="${k}">00</span><small>${label}</small></div>`;
      const gift = (x) => `
        <article class="ks-gift" data-reveal>
          <div><small>${h.esc(x.bank)}</small><b class="ks-num">${h.esc(x.number)}</b>${x.name ? `<span>a.n. ${h.esc(x.name)}</span>` : ''}</div>
          <button type="button" class="ks-btn ks-btn--copy" data-copy="${h.esc(x.number)}" data-copied="Tersalin!">Salin</button>
        </article>`;
      const rules = [
        d.dress ? `<li>${I.shirt}<div><small>Seragam hari ini</small><b>${h.esc(d.dress)}</b></div></li>` : '',
        contact ? `<li>${I.phone}<div><small>Tanya panitia</small><b>${h.esc(contact)}</b>${wa ? `<a class="ks-btn ks-btn--sm" href="${h.esc(wa)}" target="_blank" rel="noopener">Chat WhatsApp</a>` : ''}</div></li>` : '',
      ].filter(Boolean);

      return `
<!-- Sampul: papan tulis berbingkai kayu, tulisan kapur, lonceng sekolah, kertas buku tulis berselotip -->
<section class="ks-cover" id="cover" data-shot="cover">
  <div class="ks-board">
    ${DOODLES()}
    <div class="ks-c-bell">${BELL()}</div>
    <p class="ks-c-kicker"><span>${h.esc(acara)}</span>${year ? `<i>·</i><span>${h.esc(year)}</span>` : ''}</p>
    ${coverPhoto ? `<div class="ks-c-photo">${POLAROID(coverPhoto, 'Foto ' + nick, '', 'ks-pol--cover', 'ksc', h)}</div>` : ''}
    <h1 class="ks-c-nick">${h.esc(nick)}</h1>
    <p class="ks-c-org">${h.esc(org)}</p>
    ${c.info ? `<p class="ks-c-info">${h.esc(c.info)}</p>` : ''}
    ${dt0 ? `<p class="ks-c-date">${h.esc(h.date(e0.start))}</p>` : ''}
    <div class="ks-c-guest">
      <i class="ks-tape ks-tape--c" aria-hidden="true"></i>
      <small>Kepada Yth.</small><b>${h.esc(h.guest || 'Bapak/Ibu/Saudara/i')}</b>
    </div>
    <div class="ks-c-actions"><button type="button" class="ks-pencil" data-open><span>Buka Undangan</span></button></div>
    ${PLANE('ks-plane--cover')}
    ${OPENING(acara, org, year)}
  </div>
  <div class="ks-tray" aria-hidden="true"><i class="ks-chalk"></i><i class="ks-chalk ks-chalk--y"></i><span class="ks-tray__eraser">${ERASER()}</span></div>
</section>

<main id="main">
  <!-- 1. Sapaan + Angkatan (buku kenangan) -->
  <section class="ks-sec ks-sec--paper ks-hello" data-shot="couple">
    <p class="ks-greet" data-reveal>Halo, kawan-kawan!</p>
    <p class="ks-lead" data-reveal>Bel sudah berbunyi lagi. Dengan penuh rindu, kami mengundang Bapak/Ibu/Saudara/i untuk kembali berkumpul dalam <b>${h.esc(acara)}</b>:</p>
    <article class="ks-year" data-reveal>
      <span class="ks-year__label">Buku Kenangan</span>
      <div class="ks-year__pol">${POLAROID(mainPhoto, 'Foto ' + nick, `${h.esc(nick)}${yearNum ? ' ’' + yearNum.slice(2) : ''}`, 'ks-pol--main', 'ksm', h)}</div>
      <h3 class="ks-year__name">${h.esc(org)}</h3>
      ${year ? `<p class="ks-year__stamp">${h.esc(year)}</p>` : ''}
      ${c.info ? `<p class="ks-year__info">“${h.esc(c.info)}”</p>` : ''}
      <div class="ks-year__uni">${UNIFORM(h.esc(yearNum))}</div>
    </article>
    ${c.meaning ? `<figure class="ks-memo" data-reveal><i class="ks-tape ks-tape--c" aria-hidden="true"></i><small>Sambutan Panitia</small><p>${h.esc(c.meaning)}</p>${g.name ? `<figcaption><span>Ketua Panitia,</span><b>${h.esc(g.name)}</b></figcaption>` : ''}</figure>`
      : g.name ? `<p class="ks-ketua" data-reveal><small>Ketua Panitia</small><b>${h.esc(g.name)}</b></p>` : ''}
  </section>

  ${d.quote ? `
  <section class="ks-sec ks-sec--board ks-quote-sec">
    ${head('', 'Kata Mutiara', 'Pesan di Papan')}
    <figure class="ks-quote" data-reveal><blockquote>${h.esc(d.quote)}</blockquote>${d.quoteSource ? `<figcaption>— ${h.esc(d.quoteSource)}</figcaption>` : ''}</figure>
  </section>` : ''}

  <!-- 2. Acara = jadwal pelajaran + hitung mundur di papan -->
  <section class="ks-sec ks-sec--desk ks-events">
    ${head('events', 'Catat ya!', 'Jadwal Pelajaran')}
    <div class="ks-schedule" data-reveal>
      <p class="ks-schedule__top"><span>Kelas Reuni</span>${year ? `<span>${h.esc(year)}</span>` : ''}</p>
      ${d.events.map(event).join('')}
    </div>
    ${e0.start ? `<div class="ks-cd" data-countdown="${h.esc(e0.start)}" data-shot="countdown" data-reveal>
      <p class="ks-cd__cap">${I.bell}<span>Bel masuk berbunyi dalam</span></p>
      <div class="ks-cd__grid">${cell('d', 'Hari')}${cell('h', 'Jam')}${cell('m', 'Menit')}${cell('s', 'Detik')}</div>
      <i class="ks-cd__chalk" aria-hidden="true"></i>
    </div>` : ''}
  </section>

  ${rules.length ? `
  <section class="ks-sec ks-sec--board ks-rules-sec">
    ${head('', 'Papan Pengumuman', 'Tata Tertib Reuni')}
    <ol class="ks-rules" data-reveal>
      ${rules.join('')}
      <li>${I.star}<div><small>Wajib dibawa</small><b>Cerita, tawa &amp; kenangan sebanyak-banyaknya</b></div></li>
    </ol>
  </section>` : ''}

  ${d.dishes.length ? `
  <section class="ks-sec ks-sec--paper ks-menu-sec">
    ${head('', 'Jam Istirahat', 'Menu Kantin')}
    <article class="ks-menu" data-reveal>
      <p class="ks-menu__top">Kantin Reuni · <span>Gratis, tanpa antre!</span></p>
      <ul>${d.dishes.map((x) => `<li><span>${h.esc(x)}</span><i></i><b>✓</b></li>`).join('')}</ul>
    </article>
  </section>` : ''}

  ${d.story.length ? `
  <section class="ks-sec ks-sec--kraft ks-story-sec">
    ${head('story', 'Buka lembar lama', 'Buku Kenangan')}
    <ol class="ks-story">${d.story.map((s, i) => `
      <li class="ks-page" data-reveal>
        <span class="ks-page__art"><i class="ks-tape ks-tape--c" aria-hidden="true"></i>${MEMO_ART[i % MEMO_ART.length](h.esc(s.date))}</span>
        <div><small>${h.esc(s.date)}</small><h3>${h.esc(s.title)}</h3><p>${h.esc(s.text)}</p></div>
      </li>`).join('')}
    </ol>
  </section>` : ''}

  ${d.gallery.length && !d.noPhoto ? `
  <section class="ks-sec ks-sec--cork">
    ${head('gallery', 'Mading Kelas', 'Galeri Kenangan')}
    <div class="ks-gallery">${d.gallery.map((u, i) => `
      <button class="ks-shot" data-reveal data-zoom="${h.esc(u)}" aria-label="Perbesar foto ${i + 1}">${h.img(u, 'Foto ' + (i + 1))}</button>`).join('')}
    </div>
  </section>` : ''}

  <!-- 3. RSVP = absen hadir -->
  <section class="ks-sec ks-sec--board ks-rsvp" id="ks-rsvp">
    ${head('rsvp', 'Daftar Hadir', 'Absen Hadir')}
    <form class="ks-form" data-rsvp data-reveal>
      <p class="ks-form__top"><span>Daftar Hadir</span><span>${h.esc(nick)}${yearNum ? ' ' + h.esc(yearNum) : ''}</span></p>
      <label>Nama<input name="nama" maxlength="60" required autocomplete="name"></label>
      <fieldset class="ks-choice"><legend>Kehadiran</legend>
        <label><input type="radio" name="hadir" value="Hadir" checked><span>Hadir</span></label>
        <label><input type="radio" name="hadir" value="Tidak Hadir"><span>Izin</span></label>
        <label><input type="radio" name="hadir" value="Masih Ragu"><span>Ragu</span></label>
      </fieldset>
      <label>Jumlah Orang<select name="jumlah"><option>1</option><option>2</option><option>3</option><option>4</option><option>5</option></select></label>
      <label>Kesan &amp; Pesan<textarea name="ucapan" rows="3" maxlength="500" placeholder="Tulis kesan, pesan atau kangenmu untuk teman-teman"></textarea></label>
      <button type="submit" class="ks-btn">${I.send}<span>Kirim Absen</span></button>
      <p class="ks-form__done" data-rsvp-done hidden>Absen diterima! Sampai jumpa di ${h.esc(acara)}.</p>
    </form>
  </section>

  ${d.gifts.length ? `
  <section class="ks-sec ks-sec--paper ks-gifts">
    ${head('gift', 'Kas Kelas', 'Iuran Reuni')}
    <p class="ks-lead" data-reveal>Kehadiran kawan-kawan adalah yang utama. Bagi yang ingin menyalurkan iuran atau donasi untuk acara, dapat melalui:</p>
    ${d.gifts.map(gift).join('')}
  </section>` : ''}

  <section class="ks-sec ks-sec--desk ks-wishes-sec">
    ${head('wishes', 'Surat di kolong meja', 'Kesan &amp; Pesan')}
    <div class="ks-wishes" data-wishes></div>
  </section>

  <footer class="ks-footer">
    <div class="ks-footer__board">
      ${BELL('ks-bell ks-bell--foot')}
      <p class="ks-footer__big">Sampai jumpa<br>di ${h.esc(acara)}!</p>
      <p class="ks-closing" data-reveal>Terima kasih, kawan-kawan. Mari kembali duduk sebangku, berbagi cerita, dan menyambung tali persahabatan yang pernah kita rajut di sekolah.</p>
      <small class="ks-footer__cap">Salam hangat,</small>
      <p class="ks-footer__host">Panitia ${h.esc(acara)}</p>
      <p class="ks-footer__org">${h.esc(org)}${year ? ` · ${h.esc(year)}` : ''}</p>
      ${g.name ? `<p class="ks-footer__sub">Ketua Panitia: ${h.esc(g.name)}</p>` : ''}
      ${PLANE('ks-plane--foot')}
    </div>
    ${d.photoCredit ? `<small class="ks-footer__fine">Foto: ${h.esc(d.photoCredit)}</small>` : ''}
    ${h.brand ? `<small class="ks-footer__fine">Undangan digital oleh ${h.esc(h.brand)}</small>` : ''}
  </footer>
</main>

<div class="ks-lightbox" hidden><button class="ks-lightbox__close" aria-label="Tutup">×</button><img alt=""></div>
<button class="ks-music" data-music aria-label="Putar/hentikan musik">${I.note}</button>`;
    },

    renderWish(w, h) {
      const mark = /^hadir$/i.test(w.kehadiran || '') ? '✓ Hadir' : /tidak/i.test(w.kehadiran || '') ? 'Izin' : w.kehadiran ? 'Ragu' : '';
      return `<article class="ks-wish"><header><b>${h.esc(w.nama)}</b>${mark ? `<span>${mark}</span>` : ''}</header><p>${h.esc(w.ucapan)}</p></article>`;
    },

    mount(root) {
      const lb = root.querySelector('.ks-lightbox'), img = lb.querySelector('img');
      const close = () => { lb.hidden = true; img.src = ''; };
      root.querySelectorAll('[data-zoom]').forEach((b) => b.addEventListener('click', () => { if (!b.dataset.zoom) return; img.src = b.dataset.zoom; lb.hidden = false; }));
      lb.addEventListener('click', close);
      document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
    },

    onOpen(root) {
      // lonceng berdentang → penghapus menyapu papan → tulisan kapur huruf demi huruf → debu kapur → undangan terbuka
      const cover = root.querySelector('#cover');
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) { cover.classList.add('is-gone'); return Promise.resolve(); }
      cover.classList.add('is-opening');
      ding();
      const w = cover.querySelector('.ks-w3') || cover.querySelector('.ks-w2');
      const endWrite = w ? parseFloat(getComputedStyle(w).getPropertyValue('--del')) || 0 : 0;
      const last = [...cover.querySelectorAll('.ks-open__write tspan')].pop();
      const tEnd = Math.max(endWrite + .6, last ? parseFloat(last.style.getPropertyValue('--del')) + .7 : 3.6, 3.8);
      return new Promise((ok) => {
        setTimeout(() => cover.classList.add('is-leaving'), tEnd * 1000);
        setTimeout(() => { if (!document.body.classList.contains('u-slide')) cover.classList.add('is-gone'); ok(); }, tEnd * 1000 + 600);
      });
    },
  };
})();
