/* The Westin Surabaya - animasi & interaksi (Vanilla JS, tanpa library) */
(function () {
  'use strict';
  window.__wl = 1; /* penanda: script.js berhasil dimuat */
  var D = document.documentElement, B = document.body;
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return [].slice.call((c || document).querySelectorAll(s)); };

  /* 1. Loader -> hero entrance. Elemen yang menunggu "ready" masuk antrean. */
  var ready = false, queue = [];
  function whenReady(f) { ready ? f() : queue.push(f); }
  function go() {
    if (ready) return;
    ready = true; D.classList.add('ready');
    queue.splice(0).forEach(function (f) { f(); });
  }
  function start() {
    var l = $('.loader');
    if (l && !D.classList.contains('seen') && !reduce) { l.classList.add('out'); setTimeout(go, 550); }
    else go();
    try { sessionStorage.setItem('wl', '1'); } catch (e) {}
  }
  /* Mulai setelah gambar hero siap (maks 2,5 detik) dan loader tampil minimal 0,9 detik */
  var seen = D.classList.contains('seen'), hb = $('.hero-bg i'), m = hb && hb.style.backgroundImage.match(/url\(["']?(.*?)["']?\)/);
  var img = new Promise(function (res) { if (!m) return res(); var im = new Image(); im.onload = im.onerror = res; im.src = m[1]; });
  var min = new Promise(function (res) { setTimeout(res, seen ? 0 : 900); });
  Promise.all([img, min]).then(start);
  setTimeout(start, 2500); /* cadangan jika gambar sangat lambat */

  /* 2. Navbar sticky: berubah setelah scroll 80px */
  var nav = $('.nav'), tick = false;
  function onScroll() { nav.classList.toggle('scrolled', scrollY > 80); }
  addEventListener('scroll', function () {
    if (!tick) { tick = true; requestAnimationFrame(function () { onScroll(); tick = false; }); }
  }, { passive: true });
  onScroll();

  /* 3. Drawer menu mobile (dibuat dari link navbar) */
  var links = $$('.links a');
  links.forEach(function (a) { if (a.classList.contains('on')) a.setAttribute('aria-current', 'page'); });
  var drawer = document.createElement('div'), scrim = document.createElement('div'), burger = $('.burger');
  drawer.className = 'drawer'; scrim.className = 'scrim';
  drawer.innerHTML = '<button class="x" aria-label="Tutup menu">&times;</button>' +
    links.map(function (a, i) {
      return '<a href="' + a.getAttribute('href') + '" style="--i:' + i + '"' + (a.classList.contains('on') ? ' aria-current="page"' : '') + '>' + a.textContent + '</a>';
    }).join('') + '<a href="kontak.html" style="--i:' + links.length + '">Reservasi</a>';
  B.appendChild(scrim); B.appendChild(drawer);
  function menu(open) { B.classList.toggle('menu-open', open); burger.setAttribute('aria-expanded', open); }
  burger.onclick = function () { menu(!B.classList.contains('menu-open')); };
  scrim.onclick = $('.x', drawer).onclick = function () { menu(false); };
  addEventListener('resize', function () { if (innerWidth > 900) menu(false); });

  /* 4. Scroll reveal dengan IntersectionObserver + stagger 130ms */
  var items = $$(['.arches>*', '.feat>*', '.promo>*', '.rev>*', '.vals>*', '.stats>*', '.gal>*', '.bento>*', '.room', '.sp>*',
    '.mapcard', '.banner', '.cta .f', '.cols>*', '.acc', '.filt', 'section .wrap>h2', 'section .wrap>.sub', 'main>div[style]>h1'].join(','));
  items.forEach(function (e) { e.classList.add('rv'); });
  if (!('IntersectionObserver' in window)) items.forEach(function (e) { e.classList.add('in'); });
  else {
    var io = new IntersectionObserver(function (es) {
      es.filter(function (e) { return e.isIntersecting; })
        .sort(function (a, b) { return a.target.compareDocumentPosition(b.target) & 4 ? -1 : 1; })
        .forEach(function (e, i) {
          e.target.style.setProperty('--d', Math.min(i, 5) * 130 + 'ms');
          io.unobserve(e.target);
          whenReady(function () { e.target.classList.add('in'); });
        });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    items.forEach(function (e) { io.observe(e); });
  }

  /* 5. Tombol pil: tambah ikon panah */
  function arrows(c) {
    $$('.pill', c).forEach(function (p) {
      if ($('.ar', p) || /^(Kembali|Tutup)/.test(p.textContent.trim())) return;
      var s = document.createElement('i'); s.className = 'ar'; s.setAttribute('aria-hidden', 'true'); s.textContent = '\u2192'; p.appendChild(s);
    });
  }
  arrows();

  /* 6. FAQ accordion */
  $$('.acc-h').forEach(function (b) {
    b.onclick = function () { b.setAttribute('aria-expanded', b.parentNode.classList.toggle('open')); };
  });

  /* 7. Modal konfirmasi (pengganti alert) */
  var modal = document.createElement('div'), last;
  modal.className = 'modal';
  modal.innerHTML = '<div class="mbox" role="dialog" aria-modal="true" aria-labelledby="mt"><button class="mx" aria-label="Tutup">&times;</button><span class="tag"></span><h3 id="mt"></h3><p></p><div class="mact"></div></div>';
  B.appendChild(modal);
  function close() { modal.classList.remove('open'); if (last) last.focus(); }
  function show(o) {
    last = document.activeElement;
    $('.tag', modal).textContent = o.tag; $('h3', modal).textContent = o.title; $('p', modal).textContent = o.text;
    var act = $('.mact', modal); act.innerHTML = '';
    (o.href ? [{ t: o.cta, h: o.href, d: 1 }] : []).concat([{ t: 'Tutup' }]).forEach(function (a) {
      var el = document.createElement(a.h ? 'a' : 'button');
      el.className = 'pill' + (a.d ? ' dk' : ''); el.textContent = a.t;
      if (a.h) el.href = a.h; else el.onclick = close;
      act.appendChild(el);
    });
    arrows(act); modal.classList.add('open'); $('.mx', modal).focus();
  }
  $('.mx', modal).onclick = close;
  modal.addEventListener('click', function (e) { if (e.target === modal) close(); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { close(); menu(false); }
    if (e.key === 'Tab' && modal.classList.contains('open')) {
      var f = $$('button,a[href]', modal), a = f[0], z = f[f.length - 1];
      if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); }
      else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
    }
  });

  /* Cek Ketersediaan (booking bar di beranda) */
  var bar = $('form.bar');
  if (bar) bar.addEventListener('submit', function (e) {
    e.preventDefault();
    var v = $('input[type=date]', bar).value, s = $$('select', bar);
    if (!v) return show({ tag: 'Cek Ketersediaan', title: 'Pilih tanggal dulu', text: 'Silakan pilih tanggal check-in sebelum mengecek ketersediaan kamar.' });
    var d = new Date(v + 'T00:00').toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });
    show({ tag: 'Cek Ketersediaan', title: 'Kamar tersedia', text: 'Untuk ' + s[0].value + ' (' + s[1].value + ') mulai ' + d + '. Ini hanya simulasi tugas kuliah.', cta: 'Lanjut Reservasi', href: 'kontak.html' });
  });

  /* Klaim Promo */
  $$('.promo a.pill').forEach(function (a) {
    a.addEventListener('click', function (e) {
      e.preventDefault();
      var n = $('h3', a.closest('.card')).textContent, k = 'LITDIG-' + n.split(' ').map(function (w) { return w[0]; }).join('');
      show({ tag: 'Promo', title: n + ' diklaim', text: 'Kode promo simulasi: ' + k + '. Tunjukkan saat reservasi (tidak berlaku nyata).', cta: 'Lanjut Reservasi', href: 'kontak.html' });
    });
  });
})();