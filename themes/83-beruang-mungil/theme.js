/* Tema 83 — Beruang Mungil (Tasyakuran Tujuh Bulanan / Baby Shower)
 * Kamar bayi yang hangat & nyaman, netral untuk semua agama. Palet krem, oat, karamel/madu, sage lembut & sentuhan biru
 * berdebu, teks cokelat tua. Motif: boneka beruang mungil orisinal yang tertidur berselimut rajut di atas bulan sabit,
 * mainan gantung (mobile) boks bayi berisi bintang bertali, tekstur rajutan, toples madu, balok kayu "B-A-B-Y", jejak kaki
 * mungil & kancing jahit. Semua ilustrasi digambar orisinal sebagai SVG/CSS di file ini (tanpa karakter / merek komersial).
 * Sampul: mainan gantung bintang berputar pelan di atas beruang yang tidur di bulan, balok kayu B-A-B-Y, nama calon Ayah &
 * Bunda, label gantung "Untuk" bernama tamu.
 * "Buka Undangan": mainan gantung turun dari atas & berputar pelan, bintang menyala satu per satu, bulan & beruang naik,
 * beruang menguap lalu kembali meringkuk tidur (Zzz), kemudian nama calon Ayah & Bunda muncul.
 *
 * Kolom data (tab Tujuh Bulanan):
 *   pria_* = calon Ayah (d.groom) · wanita_* = calon Ibu (d.bride) · anak_panggilan = nama panggilan calon bayi (opsional)
 *   anak_usia = usia kandungan · anak_keterangan = perkiraan lahir · anak_angkatan = "Kehamilan pertama" · anak_arti = harapan
 *   foto_berdua / foto_sampul (opsional) · dress_code · narahubung · susunan_acara ("09.00|Doa Bersama" per baris) (semua opsional)
 *   akad_* = acara 1 (bawaan "Tasyakuran Tujuh Bulanan") · resepsi_* = acara 2 (opsional, bawaan "Ramah Tamah")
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
    heart: svg('<path d="M12 20s-7-4.4-9.2-8.9A5 5 0 0 1 12 6a5 5 0 0 1 9.2 5.1C19 15.6 12 20 12 20z"/>'),
    gift: svg('<rect x="3.5" y="9" width="17" height="11" rx="1.5"/><path d="M2.5 9h19M12 9v11M12 9S10.5 4 7.8 4.6C5.4 5.2 7 9 12 9zm0 0s1.5-5 4.2-4.4C18.6 5.2 17 9 12 9z"/>'),
    cake: svg('<path d="M4 20h16v-7a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2z"/><path d="M4 15.5c1.3 1 2.7 1 4 0s2.7-1 4 0 2.7 1 4 0 2.7-1 4 0"/><path d="M12 11V7.5M12 4.5c.8.9.8 1.8 0 2.4-.8-.6-.8-1.5 0-2.4z"/>'),
    cam: svg('<path d="M4 8h3.2L9 5.5h6L16.8 8H20v11H4z"/><circle cx="12" cy="13.2" r="3.4"/>'),
    spoon: svg('<path d="M8 3v7a2 2 0 0 0 4 0V3M10 3v18"/><path d="M17 21V3c-2 1.5-3 4-3 7 0 1.6 1.2 2.6 3 2.6"/>'),
    star: svg('<path d="m12 3.5 2.5 5.3 5.8.7-4.3 4 1.1 5.7L12 16.4l-5.1 2.8L8 13.5l-4.3-4 5.8-.7z"/>'),
    moon: svg('<path d="M19.5 14.5A8 8 0 0 1 9.5 4.5a8 8 0 1 0 10 10z"/>'),
    honey: svg('<path d="M7 8h10l1 3v6.5a3 3 0 0 1-3 3H9a3 3 0 0 1-3-3V11z"/><path d="M6.5 5.5h11V8h-11z"/><path d="M9.5 13.5h5"/>'),
    hand: svg('<path d="M7 11.5V6.8a1.4 1.4 0 0 1 2.8 0V11M9.8 10.5V5.4a1.4 1.4 0 0 1 2.8 0v5.1M12.6 10.5V6.2a1.4 1.4 0 0 1 2.8 0v5.6M15.4 11.5V8.6a1.4 1.4 0 0 1 2.8 0v5.2c0 4-2.6 6.7-6.2 6.7-2.8 0-4.4-1.5-5.8-3.8L4.4 13a1.4 1.4 0 0 1 2.4-1.4L7 12"/>'),
    shirt: svg('<path d="M9 3.5c.6 1.4 1.7 2 3 2s2.4-.6 3-2l4.5 2.5-1.6 3.6-2.4-.8V20H7.5V8.8l-2.4.8L4.5 6z"/>'),
    paw: svg('<ellipse cx="12" cy="15.6" rx="4.8" ry="3.9"/><circle cx="6.4" cy="10.2" r="2.1"/><circle cx="9.9" cy="6.7" r="2.1"/><circle cx="14.1" cy="6.7" r="2.1"/><circle cx="17.6" cy="10.2" r="2.1"/>'),
    note: svg('<path fill="currentColor" stroke="none" d="M12 3v10.55A4 4 0 1 0 14 17V7h4V3z"/>'),
  };
  const C = { cream: '#fbf4e8', oat: '#ead9bf', oatD: '#d6bd97', caramel: '#b97a48', caramelL: '#d49a62', honey: '#e8b04e', honeyL: '#f6d58e', ink: '#5a3f2e', ink2: '#8a6b56',
    sage: '#a8bf9f', sageD: '#6e8e68', sageL: '#dfe8d8', blue: '#a9bfd3', blueD: '#6d89a5', blueL: '#e2eaf2', blush: '#e6a088' };

  // bintang lima sudut berpusat di 0,0
  const starD = (r, ir = r * 0.5) => { let s = ''; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + (i * Math.PI) / 5, rr = i % 2 ? ir : r; s += (i ? 'L' : 'M') + (Math.cos(a) * rr).toFixed(1) + ' ' + (Math.sin(a) * rr).toFixed(1); } return s + 'Z'; };
  const SPARK = 'M0 -6C.8 -1.6 1.6 -.8 6 0C1.6 .8 .8 1.6 0 6C-.8 1.6 -1.6 .8 -6 0C-1.6 -.8 -.8 -1.6 0 -6Z';

  /* ---------- ilustrasi ---------- */
  // mainan gantung: kait + simpai kayu + 5 bintang bertali yang berputar (ilusi 3D lewat CSS)
  const ORB = [[40, 12], [60, 10], [34, 13.5], [54, 11], [46, 10]];
  const MOBILE = () => `<g class="bm-mob">
      <g class="bm-mob__sway">
        <path d="M200 6V30M200 30L84 44M200 30L316 44M200 30L160 34M200 30L240 34" fill="none" stroke="${C.ink}" stroke-width="1.1" opacity=".5"/>
        <circle cx="200" cy="6" r="4.5" fill="none" stroke="${C.caramel}" stroke-width="2.4"/>
        <ellipse cx="200" cy="44" rx="118" ry="13" fill="none" stroke="${C.caramel}" stroke-width="5.5"/>
        <ellipse cx="200" cy="43" rx="118" ry="13" fill="none" stroke="${C.honeyL}" stroke-width="1.4" opacity=".8"/>
        <circle cx="82" cy="44" r="6.5" fill="${C.sage}" stroke="${C.sageD}" stroke-width="1.4"/><circle cx="318" cy="44" r="6.5" fill="${C.blue}" stroke="${C.blueD}" stroke-width="1.4"/>
        <circle cx="200" cy="30" r="5" fill="${C.honey}" stroke="${C.caramel}" stroke-width="1.4"/>
        ${ORB.map(([L, r], i) => { const a = (2 * Math.PI * i) / ORB.length; return `<g transform="translate(200 44)"><g class="bm-ox" style="--k:${i};transform:translateX(${(112 * Math.cos(a)).toFixed(1)}px)"><g class="bm-oy" style="--k:${i};transform:translateY(${(12 * Math.sin(a)).toFixed(1)}px) scale(${(0.93 + 0.14 * Math.sin(a)).toFixed(3)})">
          <path d="M0 0V${L}" stroke="${C.ink}" stroke-width="1" opacity=".55"/>
          <path class="bm-star" style="--k:${i}" d="${starD(r)}" transform="translate(0 ${L + r})" fill="${C.honey}" stroke="${C.caramel}" stroke-width="1.6" stroke-linejoin="round"/>
        </g></g></g>`; }).join('')}
      </g>
    </g>`;

  // beruang orisinal tidur berselimut rajut di atas bulan sabit (kotak ±40..360 × 120..240)
  const MOONBEAR = () => `<g class="bm-moon">
      <g class="bm-bear">
        <ellipse cx="212" cy="186" rx="60" ry="28" fill="${C.caramelL}" stroke="${C.caramel}" stroke-width="2"/>
        <path d="M168 162C196 150 246 150 278 166C284 182 280 200 270 212L176 214C166 196 164 178 168 162Z" fill="${C.sage}" stroke="${C.sageD}" stroke-width="2" stroke-linejoin="round"/>
        <path d="M171 179C200 170 248 170 281 183M172 197C200 190 248 190 278 200" fill="none" stroke="${C.blue}" stroke-width="5" stroke-linecap="round"/>
        <path d="M170 167C198 157 246 157 276 171M171 188C200 180 248 180 280 192M174 206C202 200 246 200 274 208" fill="none" stroke="${C.cream}" stroke-width="1.3" stroke-dasharray="2.5 3" opacity=".85"/>
        <g fill="none" stroke="${C.sageD}" stroke-width="1.6" stroke-linecap="round"><path d="M168 165l-5 3M166 176l-5 2M166 188l-5 1M168 200l-5 0"/></g>
        <ellipse cx="285" cy="198" rx="11.5" ry="9" fill="${C.caramelL}" stroke="${C.caramel}" stroke-width="2" transform="rotate(-18 285 198)"/>
        <ellipse cx="287" cy="198" rx="5.5" ry="4.5" fill="${C.oat}" transform="rotate(-18 287 198)"/>
        <ellipse cx="180" cy="203" rx="13" ry="8" fill="${C.caramelL}" stroke="${C.caramel}" stroke-width="2"/>
        <g class="bm-head">
          <circle cx="117" cy="146" r="12" fill="${C.caramelL}" stroke="${C.caramel}" stroke-width="2"/><circle cx="117" cy="146" r="6" fill="${C.oat}"/>
          <circle cx="165" cy="143" r="11" fill="${C.caramelL}" stroke="${C.caramel}" stroke-width="2"/><circle cx="165" cy="143" r="5.5" fill="${C.oat}"/>
          <circle cx="142" cy="172" r="34" fill="${C.caramelL}" stroke="${C.caramel}" stroke-width="2"/>
          <path d="M120 152c6-8 18-11 28-8" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".35"/>
          <ellipse cx="141" cy="185" rx="16" ry="12" fill="${C.oat}"/>
          <circle cx="124" cy="182" r="5" fill="${C.blush}" opacity=".45"/><circle cx="160" cy="180" r="5" fill="${C.blush}" opacity=".45"/>
          <path d="M121 169q5 5 10 0M151 167q5 5 10 0" fill="none" stroke="${C.ink}" stroke-width="2.2" stroke-linecap="round"/>
          <path d="M135 178q6-4 12 0q-2 5-6 5t-6-5z" fill="${C.ink}"/>
          <path class="bm-smile" d="M137 188q4 3 8 0" fill="none" stroke="${C.ink}" stroke-width="1.7" stroke-linecap="round"/>
          <ellipse class="bm-yawn" cx="141" cy="191" rx="5" ry="6" fill="#7a4636"/>
        </g>
      </g>
      <path d="M66 160C74 262 326 262 334 160C306 226 94 226 66 160Z" fill="${C.honeyL}" stroke="${C.honey}" stroke-width="2.4" stroke-linejoin="round"/>
      <path d="M84 178C110 220 170 232 210 232" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".55"/>
      <circle cx="150" cy="217" r="4" fill="${C.honey}" opacity=".4"/><circle cx="206" cy="224" r="5" fill="${C.honey}" opacity=".4"/><circle cx="258" cy="217" r="3.5" fill="${C.honey}" opacity=".4"/>
    </g>
    <g class="bm-zzz" fill="${C.blueD}"><text x="182" y="132" font-size="15">z</text><text x="194" y="118" font-size="19">z</text><text x="210" y="100" font-size="24">Z</text></g>`;

  // gabungan: mainan gantung + bulan & beruang + kerlip. Kotak 0 0 400 292.
  const ART = (cls = '') => `<svg class="bm-art ${cls}" viewBox="0 0 400 292" aria-hidden="true">
      ${[[44, 150, 1], [356, 140, .8], [30, 252, .7], [372, 248, 1], [100, 112, .6], [302, 106, .7]].map(([x, y, s], i) => `<path class="bm-twk" style="--k:${i}" d="${SPARK}" transform="translate(${x} ${y}) scale(${s})" fill="${i % 2 ? C.blue : C.honey}"/>`).join('')}
      <g transform="translate(0 38)">${MOONBEAR()}</g>
      ${MOBILE()}
    </svg>`;

  // bulan & beruang saja (kartu bayi & penutup)
  const BEAR_ONLY = (cls = '') => `<svg class="bm-art ${cls}" viewBox="44 76 316 172" aria-hidden="true">
      ${[[70, 120, 1], [338, 112, .8], [318, 236, .7]].map(([x, y, s], i) => `<path class="bm-twk" style="--k:${i}" d="${SPARK}" transform="translate(${x} ${y}) scale(${s})" fill="${i % 2 ? C.blue : C.honey}"/>`).join('')}
      ${MOONBEAR()}
    </svg>`;

  // toples madu dengan tutup kain & sendok madu kayu
  const HONEY = `<svg class="bm-honey" viewBox="0 0 120 120" aria-hidden="true">
    <path d="M86 18L104 4" stroke="${C.caramel}" stroke-width="5" stroke-linecap="round"/>
    <g transform="rotate(32 84 24)"><rect x="76" y="14" width="16" height="22" rx="5" fill="${C.caramelL}" stroke="${C.caramel}" stroke-width="2"/><path d="M76 21h16M76 28h16" stroke="${C.caramel}" stroke-width="1.6"/></g>
    <path d="M22 44C22 36 30 34 60 34S98 36 98 44V96C98 108 86 114 60 114S22 108 22 96Z" fill="${C.honey}" stroke="${C.caramel}" stroke-width="2.4"/>
    <path d="M30 52V96c0 6 6 10 14 11" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".4"/>
    <path d="M16 38C16 28 36 24 60 24S104 28 104 38C104 44 98 48 92 46C88 50 80 50 76 46C72 50 64 50 60 46C56 50 48 50 44 46C40 50 32 50 28 46C22 48 16 44 16 38Z" fill="${C.sage}" stroke="${C.sageD}" stroke-width="2"/>
    <path d="M24 37C40 33 80 33 96 37" fill="none" stroke="${C.cream}" stroke-width="1.4" stroke-dasharray="3 3"/>
    <path d="M20 42C40 46 80 46 100 42" fill="none" stroke="${C.ink}" stroke-width="2" opacity=".5"/>
    <rect x="36" y="62" width="48" height="30" rx="6" fill="${C.cream}" stroke="${C.caramel}" stroke-width="1.6"/>
    <text x="60" y="83" text-anchor="middle" font-size="15" font-weight="700" fill="${C.ink}">MADU</text>
    <path d="M40 46C40 54 46 56 46 50M70 46C70 58 77 60 77 52" fill="${C.honey}" stroke="${C.caramel}" stroke-width="1.6"/>
  </svg>`;

  // kepala beruang kecil (ikon ucapan)
  const BEAR_HEAD = `<svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="9" cy="11" r="6" fill="${C.caramelL}" stroke="${C.caramel}" stroke-width="1.6"/><circle cx="31" cy="11" r="6" fill="${C.caramelL}" stroke="${C.caramel}" stroke-width="1.6"/><circle cx="9" cy="11" r="3" fill="${C.oat}"/><circle cx="31" cy="11" r="3" fill="${C.oat}"/><circle cx="20" cy="22" r="14" fill="${C.caramelL}" stroke="${C.caramel}" stroke-width="1.6"/><ellipse cx="20" cy="27" rx="7" ry="5.4" fill="${C.oat}"/><path d="M17 25q3-2 6 0q-1 2.6-3 2.6T17 25z" fill="${C.ink}"/><circle cx="14" cy="20" r="1.7" fill="${C.ink}"/><circle cx="26" cy="20" r="1.7" fill="${C.ink}"/><circle cx="11.5" cy="25" r="2.2" fill="${C.blush}" opacity=".5"/><circle cx="28.5" cy="25" r="2.2" fill="${C.blush}" opacity=".5"/></svg>`;

  // tali rami label gantung RSVP
  const TWINE = `<svg class="bm-twine" viewBox="0 0 120 70" aria-hidden="true"><path d="M60 66C52 50 20 40 26 22C30 10 48 8 52 20C56 32 40 38 34 30" fill="none" stroke="${C.oatD}" stroke-width="3" stroke-linecap="round"/><path d="M60 66C68 48 98 42 94 24C91 12 74 10 70 22C66 33 82 38 88 30" fill="none" stroke="${C.oatD}" stroke-width="3" stroke-linecap="round"/><path d="M60 66C52 50 20 40 26 22M60 66C68 48 98 42 94 24" fill="none" stroke="${C.caramel}" stroke-width="1" stroke-dasharray="2 3" opacity=".6"/></svg>`;

  const BLOCK_COLORS = ['honey', 'sage', 'blue', 'caramel'];
  const BLOCKS = (word, cls = '') => `<div class="bm-blocks ${cls}" aria-label="${word}">${[...word].map((ch, i) => `<span class="bm-block bm-block--${BLOCK_COLORS[i % 4]}" style="--i:${i}"><b>${ch}</b></span>`).join('')}</div>`;

  const progIcon = (t) => {
    const s = String(t).toLowerCase();
    if (/pembukaan|sambutan|\bmc\b/.test(s)) return I.honey;
    if (/datang|registrasi|ramah sapa|welcome/.test(s)) return I.hand;
    if (/doa|pengajian|tahlil|ibadah|syukur|tausiyah|siraman/.test(s)) return I.heart;
    if (/kue|cake|tumpeng|potong|tiup/.test(s)) return I.cake;
    if (/foto|photo|dokumentasi/.test(s)) return I.cam;
    if (/makan|hidang|lunch|santap|snack|minum|ramah tamah/.test(s)) return I.spoon;
    if (/kado|hadiah|souvenir/.test(s)) return I.gift;
    if (/game|permainan|tebak|kuis|lomba/.test(s)) return I.star;
    return I.paw;
  };

  window.UndanganTheme = {
    render(d, h) {
      const c = d.child, g = d.groom, b = d.bride, e0 = d.events[0] || {};
      const names = [g.nick, b.nick].filter(Boolean).join(' & ') || 'Ayah & Bunda';
      const baby = c.nick || 'Si Kecil';
      const title = (e) => (!e.title || e.title === 'Akad Nikah' ? 'Tasyakuran Tujuh Bulanan' : e.title === 'Resepsi' ? 'Ramah Tamah' : e.title);
      const t = (s) => h.time(s).replace(':', '.');
      const photo = d.noPhoto ? '' : d.couplephoto || d.cover;
      const dt0 = h.parseDate(e0.start);
      const head = (shot, tag, text) => `<header class="bm-head"><span class="bm-kick"${shot ? ` data-shot="${shot}"` : ''}>${tag}</span><h2>${text}</h2><i class="bm-head__st" aria-hidden="true"><b></b>${I.paw}<b></b></i></header>`;
      const digits = String(d.contact || '').replace(/\D/g, '');
      const wa = digits.length >= 9 ? 'https://wa.me/' + (digits.startsWith('0') ? '62' + digits.slice(1) : digits) : '';
      const facts = [c.age ? ['Usia kandungan', c.age] : null, c.info ? ['Perkiraan lahir', c.info] : null, c.year ? ['Kabar bahagia', c.year] : null].filter(Boolean);
      const TONE = ['sage', 'blue', 'honey', 'caramel'];

      const parent = (p, role, cls, ch) => p.name ? `
        <article class="bm-patch bm-patch--${cls}" data-reveal>
          <span class="bm-block bm-block--${cls === 'blue' ? 'blue' : 'honey'} bm-patch__blk" aria-hidden="true"><b>${h.esc(h.initials(p.nick || p.name))}</b></span>
          <small>${role}</small>
          <h3>${h.esc(p.name)}</h3>
          ${p.parents ? `<p>${h.esc(p.parents)}</p>` : ''}
          ${p.ig ? `<a class="bm-ig" href="https://instagram.com/${h.esc(p.ig)}" target="_blank" rel="noopener">@${h.esc(p.ig)}</a>` : ''}
          <i class="bm-patch__x bm-patch__x--l" aria-hidden="true">${ch}</i><i class="bm-patch__x bm-patch__x--r" aria-hidden="true">${ch}</i>
        </article>` : '';

      const event = (e, i) => {
        const dt = h.parseDate(e.start);
        const full = h.date(e.start);
        const month = full.replace(/^\S+,?\s*\d+\s*/, '');
        return `
        <article class="bm-label bm-label--${TONE[i % 4]}" data-reveal>
          <i class="bm-label__loop" aria-hidden="true"></i>
          <p class="bm-label__no">Acara ${i + 1}</p>
          <h3 class="bm-label__title">${h.esc(title(e))}</h3>
          <div class="bm-label__date"><b>${dt ? dt.getDate() : ''}</b><div><span>${h.esc(full.split(',')[0])}</span><em>${h.esc(month)}</em></div></div>
          <p class="bm-label__line">${I.clock}<span>Pukul ${h.esc(t(e.start))}${e.end ? '–' + h.esc(t(e.end)) : ' – selesai'} ${h.esc(e.tz || 'WIB')}</span></p>
          ${e.place || e.address ? `<div class="bm-label__place">${I.pin}<div>${e.place ? `<b>${h.esc(e.place)}</b>` : ''}${e.address ? `<span>${h.esc(e.address)}</span>` : ''}</div></div>` : ''}
          <div class="bm-label__btns">
            <a class="bm-btn bm-btn--sm" href="${h.esc(h.mapsUrl(e))}" target="_blank" rel="noopener">${I.pin}<span>Lihat Lokasi</span></a>
            <a class="bm-btn bm-btn--sm bm-btn--line" href="${h.esc(h.calendarUrl({ ...e, title: title(e) }, d))}" target="_blank" rel="noopener">${I.cal}<span>Simpan Tanggal</span></a>
          </div>
        </article>`;
      };
      const cell = (k, label, i) => `<div class="bm-cd__cell" style="--i:${i}"><span class="bm-block bm-block--${BLOCK_COLORS[i]} bm-cd__blk"><b data-cd="${k}">00</b></span><small>${label}</small></div>`;
      const gift = (label, main, sub, copy, i) => `
        <article class="bm-gift bm-gift--${TONE[i % 4]}" data-reveal>
          <i class="bm-gift__ribbon" aria-hidden="true"></i>
          <i class="bm-gift__bow" aria-hidden="true">${I.gift}</i>
          <div><small>${label}</small>${main}${sub ? `<span>${sub}</span>` : ''}</div>
          <button type="button" class="bm-btn bm-btn--sm bm-btn--copy" data-copy="${h.esc(copy)}" data-copied="Tersalin!">Salin</button>
        </article>`;

      return `
<!-- Sampul: mainan gantung bintang di atas beruang yang tidur di bulan sabit, balok B-A-B-Y -->
<section class="bm-cover" id="cover" data-shot="cover">
  <div class="bm-bg" aria-hidden="true"><i class="bm-bg__glow"></i></div>
  <p class="bm-c-kick"><span>${h.esc(title(e0))}</span>${c.age ? `<i></i><span>${h.esc(c.age)}</span>` : ''}</p>
  <div class="bm-c-art">${ART()}</div>
  ${BLOCKS('BABY', 'bm-c-blocks')}
  <div class="bm-c-names">
    <h1>${h.esc(names)}</h1>
    <p>dengan penuh cinta menanti <b>${h.esc(baby)}</b></p>
  </div>
  <div class="bm-c-guest">
    <i class="bm-eyelet" aria-hidden="true"></i>
    <small>Untuk</small>
    <b>${h.esc(h.guest || 'Bapak/Ibu/Saudara/i')}</b>
    <span>dengan peluk hangat</span>
  </div>
  ${dt0 ? `<p class="bm-c-date">${I.cal}<span>${h.esc(h.date(e0.start))}</span></p>` : ''}
  <div class="bm-c-actions"><button type="button" class="bm-btn bm-btn--big" data-open>${I.moon}<span>Buka Undangan</span></button></div>

  <!-- animasi buka: mainan gantung turun & berputar → bintang menyala satu per satu → beruang menguap & tidur di bulan → nama -->
  <div class="bm-op" aria-hidden="true">
    <div class="bm-op__stage">${ART('bm-art--op')}</div>
    <p class="bm-op__names">${h.esc(names)}</p>
    <p class="bm-op__sub">menanti ${h.esc(baby)}</p>
  </div>
</section>

<main id="main">
  <!-- 1. Salam + calon bayi -->
  <section class="bm-sec bm-sec--cream bm-hello" data-shot="couple">
    <p class="bm-hi" data-reveal>Halo, Bapak/Ibu/Saudara/i</p>
    <p class="bm-lead" data-reveal>Dengan hati yang penuh syukur, kami ingin berbagi kabar bahagia: buah hati kami sedang tumbuh di dalam kandungan${c.age ? ` dan kini memasuki usia <b>${h.esc(c.age)}</b>` : ''}. Kami mengundang Anda untuk hadir dan mendoakan bersama.</p>
    <article class="bm-baby" data-reveal>
      <div class="bm-hoop">
        <i class="bm-hoop__clasp" aria-hidden="true"></i>
        <div class="bm-hoop__in">${photo ? h.img(photo, 'Foto ' + names) : BEAR_ONLY('bm-art--hoop')}</div>
      </div>
      <p class="bm-baby__kick">sedang tumbuh dengan nyaman</p>
      <h2 class="bm-baby__name">${h.esc(baby)}</h2>
      ${facts.length ? `<ul class="bm-facts">${facts.map(([k, v], i) => `<li class="bm-facts--${TONE[i]}"><small>${k}</small><b>${h.esc(v)}</b></li>`).join('')}</ul>` : ''}
    </article>
  </section>

  ${g.name || b.name ? `
  <section class="bm-sec bm-sec--knit bm-parents-sec">
    ${head('', 'Dengan penuh syukur', 'Calon Ayah &amp; Bunda')}
    <div class="bm-parents">
      ${parent(g, 'Calon Ayah', 'blue', '×')}
      ${g.name && b.name ? `<span class="bm-button" aria-hidden="true"><i></i><i></i><i></i><i></i></span>` : ''}
      ${parent(b, 'Calon Bunda', 'honey', '×')}
    </div>
    ${c.meaning ? `<figure class="bm-hope" data-reveal><small>Harapan kami untukmu, ${h.esc(baby)}</small><p>${h.esc(c.meaning)}</p><figcaption>— ${h.esc(names)}</figcaption></figure>` : ''}
    <p class="bm-pray" data-reveal>Mohon doa restu agar ibu dan calon buah hati diberi kesehatan dan kelancaran hingga persalinan.</p>
  </section>` : ''}

  ${d.quote ? `
  <section class="bm-sec bm-sec--sage bm-quote-sec">
    ${HONEY}
    <figure class="bm-quote" data-reveal><blockquote>${h.esc(d.quote)}</blockquote>${d.quoteSource ? `<figcaption>${h.esc(d.quoteSource)}</figcaption>` : ''}</figure>
  </section>` : ''}

  <!-- 2. Acara: label kain berjahit + dress code + hitung mundur di balok kayu -->
  <section class="bm-sec bm-sec--cream bm-events">
    ${head('events', 'Simpan tanggalnya, ya', 'Waktu &amp; Tempat')}
    <div class="bm-events__list">${d.events.map(event).join('')}</div>
    ${d.dress ? `<div class="bm-note" data-reveal>
      <span class="bm-note__ico">${I.shirt}</span>
      <div><small>Dress code</small><b>${h.esc(d.dress)}</b><span class="bm-note__sw" aria-hidden="true"><i style="--c:${C.oat}"></i><i style="--c:${C.caramelL}"></i><i style="--c:${C.sage}"></i><i style="--c:${C.blue}"></i></span></div>
    </div>` : ''}
    ${d.contact ? `<div class="bm-contact" data-reveal>
      <p>${I.chat}<span><small>Narahubung</small>${h.esc(d.contact)}</span></p>
      ${wa ? `<a class="bm-btn bm-btn--sm bm-btn--sage" href="${h.esc(wa)}" target="_blank" rel="noopener">${I.chat}<span>Chat Narahubung</span></a>` : ''}
    </div>` : ''}
    ${e0.start ? `<div class="bm-cd" data-countdown="${h.esc(e0.start)}" data-shot="countdown" data-reveal>
      <p class="bm-cd__cap">Menghitung hari bersama ${h.esc(baby)}</p>
      <div class="bm-cd__row">${cell('d', 'Hari', 0)}${cell('h', 'Jam', 1)}${cell('m', 'Menit', 2)}${cell('s', 'Detik', 3)}</div>
    </div>` : ''}
  </section>

  ${d.program.length ? `
  <section class="bm-sec bm-sec--blue bm-prog-sec">
    ${head('', 'Rangkaian yang hangat', 'Susunan Acara')}
    <ol class="bm-prog">${d.program.map((p, i) => `
      <li class="bm-prog--${TONE[i % 4]}" data-reveal>
        <span class="bm-prog__ico">${progIcon(p.title)}</span>
        <div>${p.time ? `<small>${h.esc(p.time)}</small>` : `<small>${i + 1}</small>`}<b>${h.esc(p.title)}</b></div>
      </li>`).join('')}
    </ol>
  </section>` : ''}

  ${d.dishes.length ? `
  <section class="bm-sec bm-sec--knit bm-menu-sec">
    ${head('', 'Sambil bercengkerama', 'Hidangan')}
    <article class="bm-menu" data-reveal>
      <ul>${d.dishes.map((x) => `<li>${I.honey}<b>${h.esc(x)}</b></li>`).join('')}</ul>
    </article>
  </section>` : ''}

  ${d.story.length ? `
  <section class="bm-sec bm-sec--cream bm-story-sec">
    ${head('story', 'Langkah kecil yang kami nanti', 'Cerita Menanti')}
    <ol class="bm-story">${d.story.map((s, i) => `
      <li data-reveal>
        <span class="bm-story__dot bm-story__dot--${TONE[i % 4]}">${I.paw}</span>
        <div class="bm-story__card">${s.date ? `<small>${h.esc(s.date)}</small>` : ''}<h3>${h.esc(s.title)}</h3>${s.text ? `<p>${h.esc(s.text)}</p>` : ''}</div>
      </li>`).join('')}
    </ol>
  </section>` : ''}

  ${d.gallery.length && !d.noPhoto ? `
  <section class="bm-sec bm-sec--sage">
    ${head('gallery', 'Momen manis', 'Galeri')}
    <div class="bm-gallery">${d.gallery.map((u, i) => `
      <button class="bm-shot" data-reveal data-zoom="${h.esc(u)}" aria-label="Perbesar foto ${i + 1}">${h.img(u, 'Foto ' + (i + 1))}</button>`).join('')}
    </div>
  </section>` : ''}

  <!-- RSVP: label gantung -->
  <section class="bm-sec bm-sec--knit bm-rsvp">
    ${head('rsvp', 'Konfirmasi kehadiran', 'Ikut Mendoakan?')}
    <div class="bm-hang" data-reveal>
      ${TWINE}
      <form class="bm-form" data-rsvp>
        <i class="bm-eyelet bm-eyelet--form" aria-hidden="true"></i>
        <p class="bm-form__h">${BEAR_HEAD}<span>Kabari kami, ya. Kehadiranmu membuat hari ${h.esc(baby)} makin hangat.</span></p>
        <label>Nama<input name="nama" maxlength="60" required autocomplete="name" placeholder="Nama kamu"></label>
        <fieldset class="bm-choice"><legend>Kehadiran</legend>
          <label><input type="radio" name="hadir" value="Hadir" checked><span>Hadir</span></label>
          <label><input type="radio" name="hadir" value="Tidak Hadir"><span>Berhalangan</span></label>
          <label><input type="radio" name="hadir" value="Masih Ragu"><span>Ragu</span></label>
        </fieldset>
        <label>Jumlah tamu<select name="jumlah">${[1, 2, 3, 4, 5, 6].map((n) => `<option value="${n}">${n} orang</option>`).join('')}</select></label>
        <label>Doa untuk Bunda &amp; ${h.esc(baby)}<textarea name="ucapan" rows="3" maxlength="500" placeholder="Tulis doa & harapan terbaikmu"></textarea></label>
        <button type="submit" class="bm-btn">${I.send}<span>Kirim Konfirmasi</span></button>
        <p class="bm-form__done" data-rsvp-done hidden>Terima kasih! Konfirmasimu sudah kami terima.</p>
      </form>
    </div>
  </section>

  ${d.gifts.length || d.giftAddress ? `
  <section class="bm-sec bm-sec--cream bm-gifts">
    ${head('gift', 'Tanda kasih', 'Kado untuk Si Kecil')}
    <p class="bm-lead" data-reveal>Doa dan kehadiranmu sudah menjadi kado terindah. Bila ingin mengirim tanda kasih untuk ${h.esc(baby)}, bisa melalui:</p>
    ${d.gifts.map((x, i) => gift(h.esc(x.bank), `<b class="bm-num">${h.esc(x.number)}</b>`, x.name ? 'a.n. ' + h.esc(x.name) : '', x.number, i)).join('')}
    ${d.giftAddress ? gift('Kirim kado ke', '', h.esc(d.giftAddress), d.giftAddress, d.gifts.length) : ''}
  </section>` : ''}

  <!-- Ucapan -->
  <section class="bm-sec bm-sec--sage bm-wishes-sec">
    ${head('wishes', 'Pesan untuk Bunda &amp; si kecil', 'Doa &amp; Ucapan')}
    <div class="bm-wishes" data-wishes data-reveal></div>
  </section>

  <footer class="bm-footer">
    <div class="bm-footer__art">${BEAR_ONLY('bm-art--foot')}</div>
    <p class="bm-footer__big">Terima kasih</p>
    <p class="bm-closing" data-reveal>Terima kasih atas doa dan kasih sayang untuk Bunda dan ${h.esc(baby)}. Semoga persalinan nanti lancar dan si kecil lahir sehat, membawa kehangatan bagi kita semua.</p>
    ${BLOCKS('BABY', 'bm-f-blocks')}
    <small class="bm-footer__cap">Dengan sayang, kami yang menanti</small>
    <p class="bm-footer__names">${h.esc(names)}</p>
    ${d.photoCredit ? `<small class="bm-footer__fine">Foto: ${h.esc(d.photoCredit)}</small>` : ''}
    ${h.brand ? `<small class="bm-footer__fine">Undangan digital oleh ${h.esc(h.brand)}</small>` : ''}
  </footer>
</main>

<div class="bm-lightbox" hidden><button class="bm-lightbox__close" aria-label="Tutup">×</button><img alt=""></div>
<button class="bm-music" data-music aria-label="Putar/hentikan musik">${I.note}</button>`;
    },

    renderWish(w, h) {
      return `<article class="bm-wish"><span class="bm-wish__ico">${BEAR_HEAD}</span><div><header><b>${h.esc(w.nama)}</b>${w.kehadiran ? `<span>${h.esc(w.kehadiran)}</span>` : ''}</header><p>${h.esc(w.ucapan)}</p></div></article>`;
    },

    mount(root) {
      const lb = root.querySelector('.bm-lightbox'), img = lb.querySelector('img');
      const close = () => { lb.hidden = true; img.src = ''; };
      root.querySelectorAll('[data-zoom]').forEach((b) => b.addEventListener('click', () => { if (!b.dataset.zoom) return; img.src = b.dataset.zoom; lb.hidden = false; }));
      lb.addEventListener('click', close);
      document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
    },

    onOpen(root) {
      // isi sampul memudar → mainan gantung turun dari atas & berputar pelan → bintang menyala satu per satu
      // → bulan & beruang naik → beruang menguap lalu meringkuk tidur (Zzz) → nama calon Ayah & Bunda → undangan terbuka
      const cover = root.querySelector('#cover');
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) { cover.classList.add('is-gone'); return Promise.resolve(); }
      cover.classList.add('is-opening');
      return new Promise((ok) => {
        setTimeout(() => cover.classList.add('is-leaving'), 5400);
        setTimeout(() => cover.classList.add('is-reveal'), 5700);
        setTimeout(() => { if (!document.body.classList.contains('u-slide')) cover.classList.add('is-gone'); ok(); }, 6100);
      });
    },
  };
})();
