/* ═══════════════════════════════════════════════════════════════
   📝 UBAH SEMUA DATA UNDANGAN DI BLOK CONFIG INI SAJA
   (nama, orang tua, acara, link maps, medsos, WA, rekening)
   ═══════════════════════════════════════════════════════════════ */
const CONFIG = {
  couple: {
    groom: {
      nick: 'Supriyanto',
      full: 'Supriyanto, S.M.',
      parents: 'Bpk. Padmo Sumarno & Almh. Ibu Suginah',
      ig: ''   // ← besok isi, contoh: 'supriyanto.sm' atau URL lengkap. Kosong = tombol disembunyikan
    },
    bride: {
      nick: 'Betty',
      full: 'Betty Kusumadewi, S.T.',
      parents: 'Alm. Bpk. Sumat Mustopo & Ibu Heru Roro Setyowati',
      ig: ''   // ← besok isi
    }
  },
  dateRange: 'Minggu, 06 & 13 Desember 2026',
  locationLine: 'Karanganyar, Jawa Tengah',
  footerFamilies: 'Keluarga Bpk. Padmo Sumarno & Keluarga Alm. Bpk. Sumat Mustopo',
  giftAddress: 'Rumah Bpk. Padmo Sumarno — Mulyorejo RT 01/RW 09, Tegalgede, Karanganyar (a.n. Supriyanto)',

  events: {
    akad: {
      title: 'Akad Nikah',
      dateFull: 'Minggu Pahing, 06 Desember 2026',
      dateShort: 'Minggu, 06 Des 2026',
      time: '07.00 WIB – selesai',
      iso: '2026-12-06T07:00:00+07:00',          // target hitung mundur
      venue: 'Hotel Permata Sari Karanganyar',
      address: 'Jl. Jend. Gatot Subroto, Gaum, Kec. Tasikmadu, Kab. Karanganyar',
      maps: 'https://maps.app.goo.gl/aUwoXiLYXQhiTSYC8',
      qrImage: 'assets/images/qr-akad.png'        // cadangan bila QR otomatis gagal
    },
    resepsi: {
      title: 'Resepsi',
      dateFull: 'Minggu Wage, 13 Desember 2026',
      dateShort: 'Minggu, 13 Des 2026',
      time: '10.00 WIB – selesai',
      iso: '2026-12-13T10:00:00+07:00',
      venue: 'Rumah Bpk. Padmo Sumarno',
      address: 'Mulyorejo RT 01/RW 09, Tegalgede, Karanganyar',
      maps: 'https://maps.app.goo.gl/WRsRzLCaU2dALKik7',
      qrImage: 'assets/images/qr-resepsi.png'
    }
  },

  waNumber: '',   // ← WAJIB diisi agar RSVP terkirim ke mempelai, format: '628xxxxxxxxxx'

  // Rekening / e-wallet: hapus tanda // lalu isi data asli. Kosong = tampil kartu info sopan.
  accounts: [
    // { type:'bank',    label:'Bank BCA', number:'1234567890', holder:'Supriyanto, S.M.' },
    // { type:'ewallet', label:'DANA',     number:'0812xxxxxxx', holder:'Betty Kusumadewi, S.T.' },
  ],

  // Galeri: cukup taruh foto-1.jpg, foto-2.jpg, ... foto-N.jpg (atau .webp) di
  // assets/images/galeri/ — otomatis terbaca berurutan sampai nomor yang hilang.
  gallery: { maxProbe: 30, files: [] },  // kalau mau daftar manual, isi files: ['foto-1.jpg', ...]

  storageKey: 'sb_wishes_v1',
  maxWishes: 100
};

/* ═══════════════ JANGAN UBAH DI BAWAH INI KECuali PAHAM ═══════════════ */
(() => {
'use strict';
const $  = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];
const pad2 = n => String(n).padStart(2, '0');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const getPath = (obj, path) => path.split('.').reduce((o, k) => (o == null ? undefined : o[k]), obj);

function toast(msg, icon = 'i-check') {
  const t = document.createElement('div');
  t.className = 'flex items-center gap-2 rounded-full border border-gold/40 bg-espresso px-4 py-2 text-xs text-cream shadow-glow';
  t.style.animation = 'toastIn .35s ease';
  const ic = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  ic.setAttribute('class', 'h-4 w-4 shrink-0 text-gold-light');
  const use = document.createElementNS('http://www.w3.org/2000/svg', 'use');
  use.setAttribute('href', '#' + icon); ic.appendChild(use);
  const span = document.createElement('span'); span.textContent = msg;
  t.append(ic, span); $('#toastWrap').appendChild(t);
  setTimeout(() => { t.style.transition = 'opacity .4s'; t.style.opacity = '0'; }, 2300);
  setTimeout(() => t.remove(), 2800);
}

async function copyText(text) {
  try { await navigator.clipboard.writeText(text); return true; }
  catch (_) {
    const ta = document.createElement('textarea');
    ta.value = text; ta.style.cssText = 'position:fixed;opacity:0';
    document.body.appendChild(ta); ta.select();
    let ok = false; try { ok = document.execCommand('copy'); } catch (e) {}
    ta.remove(); return ok;
  }
}

function timeAgo(ts) {
  const d = Date.now() - ts;
  if (d < 60e3) return 'baru saja';
  if (d < 3600e3) return Math.floor(d / 60e3) + ' menit lalu';
  if (d < 86400e3) return Math.floor(d / 3600e3) + ' jam lalu';
  if (d < 7 * 86400e3) return Math.floor(d / 86400e3) + ' hari lalu';
  return new Date(ts).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' });
}

const FALLBACK_IMG = 'data:image/svg+xml;utf8,' + encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 400"><rect width="300" height="400" fill="#F3EDE3"/><path d="M150 90C170 120 205 135 205 185a55 55 0 0 1-110 0C95 135 130 120 150 90Z" fill="none" stroke="#B89758" stroke-width="3"/><circle cx="150" cy="185" r="10" fill="#D9BC85"/><text x="150" y="300" text-anchor="middle" font-family="Georgia,serif" font-size="18" fill="#8C6D33">Foto Menyusul</text></svg>`
);

document.addEventListener('DOMContentLoaded', () => {

  /* ═══ 1. TERAPKAN CONFIG KE HTML ═══ */
  $$('[data-cfg]').forEach(el => {
    const v = getPath(CONFIG, el.dataset.cfg);
    if (v != null && v !== '') el.textContent = v;
  });
  $$('[data-cfg-href]').forEach(el => {
    const v = getPath(CONFIG, el.dataset.cfgHref);
    if (v) el.href = v;
  });
  $$('[data-copy-from]').forEach(el => { el.dataset.copy = getPath(CONFIG, el.dataset.copyFrom) || ''; });

  // Instagram (muncul hanya jika diisi)
  $$('[data-ig]').forEach(a => {
    const val = (CONFIG.couple[a.dataset.ig] || {}).ig || '';
    if (!val) return;
    const handle = val.replace(/^https?:\/\/(www\.)?instagram\.com\//, '').replace(/\/+$/, '');
    a.href = /^https?:/.test(val) ? val : 'https://instagram.com/' + handle;
    $('[data-ig-label]', a).textContent = '@' + handle;
    a.classList.remove('hidden'); a.classList.add('inline-flex');
  });

  // Link Google Calendar per acara
  function calUrl(ev, hours) {
    const s = new Date(ev.iso), e = new Date(s.getTime() + hours * 3600e3);
    const fmt = d => d.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
    return 'https://calendar.google.com/calendar/render?action=TEMPLATE'
      + '&text=' + encodeURIComponent(`Pernikahan ${CONFIG.couple.groom.nick} & ${CONFIG.couple.bride.nick} — ${ev.title}`)
      + '&dates=' + fmt(s) + '/' + fmt(e)
      + '&details=' + encodeURIComponent(ev.venue + ' — ' + ev.address)
      + '&location=' + encodeURIComponent(ev.venue + ', ' + ev.address);
  }
  $$('[data-cal]').forEach(a => {
    const key = a.dataset.cal;
    a.href = calUrl(CONFIG.events[key], key === 'akad' ? 2 : 4);
  });

  /* ═══ 2. NAMA TAMU ═══ */
  const guest = (new URLSearchParams(location.search).get('to') || '').trim().replace(/\s+/g, ' ').slice(0, 60);
  if (guest) { $('#guest-name-cover').textContent = guest; $('#input-name').value = guest; }

  /* ═══ 3. KELOPAK MELATI ═══ */
  function spawnPetals(container, n, mode) {
    if (!container || reducedMotion) return;
    const fill = mode === 'light' ? '#FFF6E6' : '#E4C98F';
    const line = mode === 'light' ? '#D9BC85' : '#B89758';
    const svg = `<svg viewBox="0 0 20 26" width="100%"><path d="M10 2C13 6 15 9 15 13a5 5 0 0 1-10 0C5 9 7 6 10 2Z" fill="${fill}" stroke="${line}" stroke-width="1"/><path d="M10 18v5" stroke="${line}" stroke-width="1"/></svg>`;
    for (let i = 0; i < n; i++) {
      const p = document.createElement('span');
      p.className = 'petal'; p.innerHTML = svg;
      p.style.left = (4 + Math.random() * 92) + '%';
      p.style.setProperty('--size', (10 + Math.random() * 7).toFixed(0) + 'px');
      p.style.setProperty('--sway', ((Math.random() * 120) - 60).toFixed(0) + 'px');
      p.style.setProperty('--dur', (9 + Math.random() * 8).toFixed(1) + 's');
      p.style.setProperty('--delay', (-Math.random() * 16).toFixed(1) + 's');
      container.appendChild(p);
    }
  }
  spawnPetals($('#coverPetals'), 9, 'light');
  spawnPetals($('#heroPetals'), 7, 'gold');

  /* ═══ 4. AUDIO ═══ */
  const audio = $('#bg-music'), btnMusic = $('#btn-music');
  const icPlay = $('#ic-play'), icPause = $('#ic-pause'), icMute = $('#ic-mute'), ring = $('#musicRing');
  let opened = false, audioMissing = false, wasPlaying = false;
  audio.addEventListener('error', () => { audioMissing = true; setPlaying(false); }, true);
  function setPlaying(playing) {
    icPause.classList.toggle('hidden', !playing || audioMissing);
    icPlay.classList.toggle('hidden', playing || audioMissing);
    icMute.classList.toggle('hidden', !audioMissing);
    ring.classList.toggle('hidden', !playing || audioMissing);
    btnMusic.setAttribute('aria-pressed', String(playing));
    btnMusic.setAttribute('aria-label', audioMissing ? 'Musik tidak tersedia' : (playing ? 'Jeda musik' : 'Putar musik'));
  }
  function tryPlay() {
    audio.volume = 0.55;
    return audio.play().then(() => setPlaying(true)).catch(() => { audioMissing = true; setPlaying(false); });
  }
  btnMusic.addEventListener('click', () => {
    if (audioMissing) { toast('Berkas assets/audio/backsound.mp3 belum tersedia', 'i-help'); return; }
    if (audio.paused) tryPlay(); else { audio.pause(); setPlaying(false); }
  });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) { if (!audio.paused) { audio.pause(); wasPlaying = true; setPlaying(false); } }
    else if (wasPlaying && opened && !audioMissing) { wasPlaying = false; tryPlay(); }
  });

  /* ═══ 5. BUKA COVER ═══ */
  const cover = $('#cover');
  let aosStarted = false;
  function initAOS() {
    if (aosStarted) return; aosStarted = true;
    if (window.AOS) AOS.init({ once: true, duration: 700, easing: 'ease-out-cubic', offset: 60, disable: reducedMotion });
    else document.documentElement.classList.add('no-aos');
  }
  $('#btn-open').addEventListener('click', () => {
    if (opened) return; opened = true;
    cover.classList.add('cover-open');
    document.body.classList.remove('overflow-hidden');
    window.scrollTo(0, 0);
    $('#dock').classList.remove('translate-y-24', 'opacity-0', 'pointer-events-none');
    $('#musicWrap').classList.remove('translate-y-4', 'opacity-0');
    if (!audioMissing) tryPlay(); else setPlaying(false);
    setTimeout(() => { cover.style.display = 'none'; initAOS(); $('#main-content').focus({ preventScroll: true }); }, 900);
  });

  /* ═══ 6. HITUNG MUNDUR GANDA (auto-hide saat lewat) ═══ */
  const cds = ['akad', 'resepsi'].map(key => {
    const wrap = $('#cd-' + key);
    return {
      key, wrap, done: false,
      target: new Date(CONFIG.events[key].iso).getTime(),
      units: {
        days: $('[data-unit="days"]', wrap), hours: $('[data-unit="hours"]', wrap),
        minutes: $('[data-unit="minutes"]', wrap), seconds: $('[data-unit="seconds"]', wrap)
      }
    };
  });
  function setVal(el, v) {
    if (el.textContent !== v) { el.textContent = v; el.classList.remove('tick'); void el.offsetWidth; el.classList.add('tick'); }
  }
  const cdTimer = setInterval(tickAll, 1000);
  function tickAll() {
    cds.forEach(d => {
      if (d.done) return;
      const diff = d.target - Date.now();
      if (diff <= 0) { d.done = true; d.wrap.classList.add('hidden'); return; }
      setVal(d.units.days,    pad2(Math.floor(diff / 86400e3)));
      setVal(d.units.hours,   pad2(Math.floor(diff % 86400e3 / 3600e3)));
      setVal(d.units.minutes, pad2(Math.floor(diff % 3600e3 / 60e3)));
      setVal(d.units.seconds, pad2(Math.floor(diff % 60e3 / 1e3)));
    });
    if (cds.every(d => d.done)) { $('#countdown').classList.add('hidden'); clearInterval(cdTimer); }
  }
  tickAll();

  /* ═══ 7. QR LOKASI (otomatis + cadangan gambar) ═══ */
  function renderQR(el, url, fallbackSrc) {
    const box = el.closest('[data-qr-box]');
    const useFallback = () => {
      const img = new Image();
      img.alt = 'QR lokasi'; img.className = 'h-full w-full object-contain';
      img.onload = () => { el.innerHTML = ''; el.appendChild(img); };
      img.onerror = () => box && box.classList.add('hidden');
      img.src = fallbackSrc;
    };
    try {
      if (typeof window.qrcode !== 'function') return useFallback();
      const q = window.qrcode(0, 'M');
      q.addData(url); q.make();
      el.innerHTML = q.createSvgTag({ cellSize: 4, margin: 0, scalable: true });
      const s = el.querySelector('svg');
      const n = q.getModuleCount() * 4;
      s.removeAttribute('width'); s.removeAttribute('height');
      if (!s.getAttribute('viewBox')) s.setAttribute('viewBox', `0 0 ${n} ${n}`);
      s.setAttribute('class', 'h-full w-full'); s.setAttribute('aria-hidden', 'true');
    } catch (e) { useFallback(); }
  }
  renderQR($('[data-qr="akad"]'), CONFIG.events.akad.maps, CONFIG.events.akad.qrImage);
  renderQR($('[data-qr="resepsi"]'), CONFIG.events.resepsi.maps, CONFIG.events.resepsi.qrImage);

  /* ═══ 8. AMPLOP DIGITAL (dari CONFIG.accounts) ═══ */
  function renderAccounts() {
    const wrap = $('#accounts-wrap');
    wrap.innerHTML = '';
    if (!CONFIG.accounts.length) {
      const d = document.createElement('div');
      d.className = 'rounded-2xl border border-gold/25 bg-white p-5 text-center shadow-card';
      d.setAttribute('data-aos', 'fade-up');
      d.innerHTML = '<svg class="mx-auto h-7 w-7" style="--petal:#EAD9B7" aria-hidden="true"><use href="#s-flower"/></svg>';
      const p = document.createElement('p');
      p.className = 'mt-2 text-sm leading-relaxed text-muted';
      p.textContent = 'Informasi amplop digital akan kami umumkan menyusul. Doa restu Anda sudah lebih dari cukup 🙏';
      d.appendChild(p); wrap.appendChild(d); return;
    }
    CONFIG.accounts.forEach((acc, i) => {
      const dark = acc.type !== 'ewallet';
      const card = document.createElement('div');
      card.setAttribute('data-aos', 'fade-up');
      card.setAttribute('data-aos-delay', String(i * 80));
      card.className = dark
        ? 'relative overflow-hidden rounded-2xl bg-gradient-to-br from-espresso-light to-espresso-deep p-5 text-cream shadow-soft'
        : 'relative rounded-2xl border border-sage/30 bg-white p-5 shadow-card';
      if (dark) card.innerHTML = '<svg class="absolute inset-0 h-full w-full opacity-[0.12]" aria-hidden="true"><rect width="100%" height="100%" fill="url(#pat-parang)"/></svg>';
      const inner = document.createElement('div'); inner.className = 'relative';
      const head = document.createElement('div');
      head.className = 'flex items-center justify-between ' + (dark ? 'text-gold-light' : 'text-sage');
      const lbl = document.createElement('span'); lbl.className = 'flex items-center gap-2 font-serif text-lg font-bold';
      if (!dark) lbl.innerHTML = '<svg class="h-5 w-5" aria-hidden="true"><use href="#i-wallet"/></svg>';
      const lt = document.createElement('span'); lt.textContent = acc.label; lbl.appendChild(lt);
      head.appendChild(lbl);
      if (dark) head.insertAdjacentHTML('beforeend', '<span class="h-6 w-8 rounded-md bg-gradient-to-br from-gold-light to-gold-deep" aria-hidden="true"></span>');
      const num = document.createElement('p');
      num.className = 'mt-4 text-xl font-semibold tracking-[0.15em] tabular-nums ' + (dark ? '' : 'text-espresso');
      num.textContent = acc.number;
      const foot = document.createElement('div'); foot.className = 'mt-4 flex items-end justify-between';
      const who = document.createElement('div');
      who.innerHTML = `<p class="text-[10px] uppercase tracking-widest ${dark ? 'text-cream/50' : 'text-muted'}">Atas Nama</p>`;
      const hn = document.createElement('p'); hn.className = 'text-sm font-semibold ' + (dark ? '' : 'text-charcoal'); hn.textContent = acc.holder;
      who.appendChild(hn);
      const btn = document.createElement('button');
      btn.dataset.copy = acc.number;
      btn.dataset.toast = 'Nomor ' + acc.label + ' tersalin';
      btn.className = 'flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold transition-transform hover:scale-105 ' +
        (dark ? 'bg-gold text-espresso-deep' : 'bg-sage text-cream');
      btn.innerHTML = '<svg class="h-3.5 w-3.5" aria-hidden="true"><use href="#i-copy"/></svg><span data-copy-label>Salin</span>';
      foot.append(who, btn); inner.append(head, num, foot); card.appendChild(inner); wrap.appendChild(card);
    });
  }
  renderAccounts();

  // Salin (delegated — jalan juga untuk tombol yang dibuat dinamis)
  document.addEventListener('click', async e => {
    const btn = e.target.closest('[data-copy]');
    if (!btn || !btn.dataset.copy) return;
    const ok = await copyText(btn.dataset.copy);
    if (!ok) { toast('Gagal menyalin — silakan salin manual', 'i-help'); return; }
    toast(btn.dataset.toast || 'Tersalin');
    const label = $('[data-copy-label]', btn);
    if (label && !btn.dataset.busy) {
      btn.dataset.busy = '1';
      const orig = label.textContent; label.textContent = 'Tersalin!';
      setTimeout(() => { label.textContent = orig; delete btn.dataset.busy; }, 2000);
    }
  });

  /* ═══ 9. GALERI OTOMATIS + LIGHTBOX ═══ */
  const grid = $('#gallery-grid');
  let photos = [], lbIndex = 0, lbOpen = false, touchX = null;
  const lb = $('#lightbox'), lbImg = $('#lb-img'), lbCap = $('#lb-cap'), lbCount = $('#lb-count');

  function probeGallery() {
    return new Promise(resolve => {
      if (CONFIG.gallery.files.length) return resolve(CONFIG.gallery.files.map(f => 'assets/images/galeri/' + f));
      const found = [];
      const tryIndex = i => {
        if (i > CONFIG.gallery.maxProbe) return resolve(found);
        const jpg = `assets/images/galeri/foto-${i}.jpg`;
        const webp = `assets/images/galeri/foto-${i}.webp`;
        const a = new Image();
        a.onload = () => { found.push(jpg); tryIndex(i + 1); };
        a.onerror = () => {
          const b = new Image();
          b.onload = () => { found.push(webp); tryIndex(i + 1); };
          b.onerror = () => resolve(found);
          b.src = webp;
        };
        a.src = jpg;
      };
      tryIndex(1);
    });
  }

  function renderGallery(srcs) {
    grid.innerHTML = '';
    $('#gallery-count').textContent = srcs.length + ' foto';
    if (!srcs.length) {
      grid.innerHTML = '<p class="col-span-2 py-8 text-center text-sm text-muted">Foto galeri belum tersedia — taruh foto-1.jpg dst. di assets/images/galeri/</p>';
      return;
    }
    const n = srcs.length;
    photos = srcs.map((src, i) => ({ src, cap: `${CONFIG.couple.groom.nick} & ${CONFIG.couple.bride.nick} · Momen ${pad2(i + 1)}` }));
    photos.forEach((p, i) => {
      const wide = (i % 3 === 0) || (i === n - 1 && i % 3 === 1); // foto sendirian di baris terakhir jadi lebar
      const fig = document.createElement('figure');
      fig.className = 'gallery-item group relative cursor-pointer overflow-hidden ring-1 ring-gold/20 transition-shadow hover:ring-2 hover:ring-gold ' +
        (wide ? 'col-span-2 rounded-xl' : 'rounded-xl rounded-t-full');
      fig.dataset.index = i;
      const img = document.createElement('img');
      img.src = p.src; img.alt = p.cap; img.loading = 'lazy'; img.decoding = 'async';
      img.className = 'w-full object-cover transition-transform duration-500 group-hover:scale-105 ' + (wide ? 'h-52' : 'h-48');
      const cap = document.createElement('figcaption');
      cap.className = 'absolute inset-x-0 bottom-0 bg-gradient-to-t from-espresso-deep/85 to-transparent px-3 pb-2 pt-8 text-left text-[11px] font-medium text-cream';
      cap.textContent = 'Momen ' + pad2(i + 1);
      fig.append(img, cap); grid.appendChild(fig);
    });
    if (window.AOS && aosStarted) AOS.refreshHard();
  }
  probeGallery().then(renderGallery);

  function lbShow(i) {
    if (!photos.length) return;
    lbIndex = (i + photos.length) % photos.length;
    lbImg.src = photos[lbIndex].src; lbImg.alt = photos[lbIndex].cap;
    lbCap.textContent = photos[lbIndex].cap;
    lbCount.textContent = (lbIndex + 1) + ' / ' + photos.length;
    lbImg.style.animation = 'none'; void lbImg.offsetWidth; lbImg.style.animation = 'lbIn .35s ease';
  }
  function lbOpenAt(i) { lbShow(i); lb.classList.remove('hidden'); lb.classList.add('flex'); document.body.classList.add('overflow-hidden'); lbOpen = true; }
  function lbClose() { lb.classList.add('hidden'); lb.classList.remove('flex'); document.body.classList.remove('overflow-hidden'); lbOpen = false; }
  grid.addEventListener('click', e => {
    const fig = e.target.closest('.gallery-item');
    if (fig) lbOpenAt(+fig.dataset.index);
  });
  $('#lb-close').addEventListener('click', lbClose);
  $('#lb-prev').addEventListener('click', () => lbShow(lbIndex - 1));
  $('#lb-next').addEventListener('click', () => lbShow(lbIndex + 1));
  lb.addEventListener('click', e => { if (e.target === lb) lbClose(); });
  lb.addEventListener('touchstart', e => { touchX = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener('touchend', e => {
    if (touchX === null) return;
    const dx = e.changedTouches[0].clientX - touchX;
    if (Math.abs(dx) > 40) lbShow(lbIndex + (dx < 0 ? 1 : -1));
    touchX = null;
  }, { passive: true });

  /* ═══ 10. UCAPAN — mulai KOSONG + bisa DIHAPUS ═══ */
  function loadStore() {
    let s = null;
    try { s = JSON.parse(localStorage.getItem(CONFIG.storageKey)); } catch (_) {}
    if (!s || !Array.isArray(s.items)) s = { items: [] };
    return s;
  }
  function saveStore(s) { try { localStorage.setItem(CONFIG.storageKey, JSON.stringify(s)); } catch (_) {} }

  const list = $('#wishes-list'), wishCount = $('#wish-count');
  const BADGE = {
    'Hadir': 'bg-emerald-100 text-emerald-800',
    'Tidak Hadir': 'bg-red-100 text-red-800',
    'Masih Ragu': 'bg-amber-100 text-amber-800'
  };
  function buildWish(w, animate) {
    const art = document.createElement('article');
    art.className = 'rounded-2xl border border-gold/20 bg-cream p-4' + (animate ? ' wish-enter' : '');
    const row = document.createElement('div'); row.className = 'flex items-start gap-3';
    const av = document.createElement('div');
    av.className = 'flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-gold-light to-gold font-serif text-sm font-bold text-espresso-deep';
    av.textContent = (w.name || '?').trim().charAt(0).toUpperCase();
    const body = document.createElement('div'); body.className = 'min-w-0 flex-1';
    const head = document.createElement('div'); head.className = 'flex flex-wrap items-center gap-x-2 gap-y-1';
    const nm = document.createElement('h4'); nm.className = 'text-sm font-bold text-espresso'; nm.textContent = w.name;
    const bd = document.createElement('span');
    bd.className = 'rounded-full px-2 py-0.5 text-[9px] font-bold ' + (BADGE[w.att] || BADGE['Masih Ragu']);
    bd.textContent = w.att;
    head.append(nm, bd);
    const tm = document.createElement('p'); tm.className = 'wish-time mt-0.5 text-[10px] text-muted';
    tm.dataset.ts = w.ts; tm.textContent = timeAgo(w.ts);
    const ms = document.createElement('p'); ms.className = 'mt-1.5 text-[13px] leading-relaxed text-charcoal';
    ms.textContent = '“' + w.msg + '”';
    body.append(head, tm, ms);
    const del = document.createElement('button');
    del.type = 'button'; del.dataset.del = w.id;
    del.title = 'Hapus ucapan'; del.setAttribute('aria-label', 'Hapus ucapan dari ' + w.name);
    del.className = 'shrink-0 rounded-full p-1.5 text-muted transition-colors hover:bg-red-50 hover:text-red-700';
    del.innerHTML = '<svg class="h-4 w-4" aria-hidden="true"><use href="#i-trash"/></svg>';
    row.append(av, body, del); art.appendChild(row);
    return art;
  }
  function renderWishes() {
    const s = loadStore();
    list.innerHTML = ''; wishCount.textContent = s.items.length;
    if (!s.items.length) {
      const p = document.createElement('p');
      p.className = 'py-6 text-center text-sm text-muted';
      p.textContent = 'Belum ada ucapan. Jadilah yang pertama mengirim doa 🌼';
      list.appendChild(p); return;
    }
    s.items.forEach(w => list.appendChild(buildWish(w, false)));
  }
  renderWishes();
  setInterval(() => $$('.wish-time').forEach(el => { el.textContent = timeAgo(+el.dataset.ts); }), 60e3);

  // Konfirmasi hapus
  const confirmModal = $('#confirm-modal');
  let pendingDeleteId = null;
  function openConfirm(id) {
    pendingDeleteId = id;
    confirmModal.classList.remove('hidden'); confirmModal.classList.add('flex');
    document.body.classList.add('overflow-hidden');
  }
  function closeConfirm() {
    confirmModal.classList.add('hidden'); confirmModal.classList.remove('flex');
    if (!lbOpen) document.body.classList.remove('overflow-hidden');
    pendingDeleteId = null;
  }
  list.addEventListener('click', e => {
    const b = e.target.closest('[data-del]');
    if (b) openConfirm(+b.dataset.del);
  });
  $('#confirm-no').addEventListener('click', closeConfirm);
  confirmModal.addEventListener('click', e => { if (e.target === confirmModal) closeConfirm(); });
  $('#confirm-yes').addEventListener('click', () => {
    if (pendingDeleteId == null) return closeConfirm();
    const s = loadStore();
    s.items = s.items.filter(w => w.id !== pendingDeleteId);
    saveStore(s); renderWishes(); closeConfirm();
    toast('Ucapan dihapus', 'i-trash');
  });

  document.addEventListener('keydown', e => {
    if (!confirmModal.classList.contains('hidden')) { if (e.key === 'Escape') closeConfirm(); return; }
    if (!lbOpen) return;
    if (e.key === 'Escape') lbClose();
    if (e.key === 'ArrowRight') lbShow(lbIndex + 1);
    if (e.key === 'ArrowLeft') lbShow(lbIndex - 1);
  });

  // Kirim ucapan
  const msgInput = $('#input-message'), msgCount = $('#msg-count'), btnSubmit = $('#btn-submit');
  msgInput.addEventListener('input', () => { msgCount.textContent = msgInput.value.length; });
  $('#rsvp-form').addEventListener('submit', e => {
    e.preventDefault();
    const name = ($('#input-name').value.trim() || 'Tamu Undangan').slice(0, 60);
    const att = ($('input[name="attendance"]:checked') || {}).value || 'Hadir';
    const msg = msgInput.value.trim();
    if (!msg) { toast('Mohon tulis ucapan terlebih dahulu', 'i-help'); msgInput.focus(); return; }

    const entry = { id: Date.now(), name, att, msg, ts: Date.now() };
    const s = loadStore();
    s.items.unshift(entry);
    s.items = s.items.slice(0, CONFIG.maxWishes);
    saveStore(s); renderWishes();
    list.firstChild && list.firstChild.classList.add('wish-enter');
    list.scrollTop = 0;

    if (CONFIG.waNumber) {
      const waText =
        `Assalamu'alaikum / Salam sejahtera 🙏\n\n` +
        `*KONFIRMASI KEHADIRAN — Pernikahan ${CONFIG.couple.groom.nick} & ${CONFIG.couple.bride.nick}*\n\n` +
        `👤 Nama: ${name}\n📅 ${CONFIG.dateRange}\n✅ Kehadiran: *${att}*\n\n` +
        `💬 Ucapan & Doa:\n"${msg}"\n\n_Dikirim melalui undangan digital_`;
      window.open('https://wa.me/' + CONFIG.waNumber + '?text=' + encodeURIComponent(waText), '_blank', 'noopener');
      toast('Matur nuwun, ucapan terkirim 🌼');
    } else {
      toast('Matur nuwun, ucapan tersimpan 🌼');
    }
    msgInput.value = ''; msgCount.textContent = '0';
    btnSubmit.disabled = true;
    setTimeout(() => { btnSubmit.disabled = false; }, 900);
  });

  /* ═══ 11. DOCK + SCROLLSPY ═══ */
  const dockBtns = $$('.dock-btn');
  function setActive(id) { dockBtns.forEach(b => b.classList.toggle('dock-active', b.dataset.target === id)); }
  dockBtns.forEach(b => b.addEventListener('click', () => {
    const sec = document.getElementById(b.dataset.target);
    if (sec) { setActive(b.dataset.target); sec.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' }); }
  }));
  const spy = new IntersectionObserver(entries => {
    entries.forEach(en => { if (en.isIntersecting) setActive(en.target.id); });
  }, { rootMargin: '-40% 0px -55% 0px', threshold: 0 });
  ['beranda', 'mempelai', 'acara', 'galeri', 'ucapan'].forEach(id => {
    const s = document.getElementById(id); if (s) spy.observe(s);
  });

  /* ═══ 12. FALLBACK GAMBAR ═══ */
  $$('img').forEach(img => {
    img.addEventListener('error', () => { if (img.src !== FALLBACK_IMG) img.src = FALLBACK_IMG; }, { once: true });
  });
});
})();