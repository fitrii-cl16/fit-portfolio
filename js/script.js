// ===================================================
//  script.js  |  FITRII Portfolio  |  IMD318
//  Clock, greeting, notification, light/dark mode (CSS variables),
//  grid background, floral corners, image-map fix,
//  back-to-top arrow, welcome toast
// ===================================================

// lokasi folder images (auto, jadi untuk semua page)
var IMG = '../images/';
try { IMG = new URL('../images/', document.currentScript.src).href; } catch (e) {}

// ---------- 1. Live clock + greeting ----------
function tick() {
  var n = new Date(), h = n.getHours();
  var c = document.getElementById('clock');
  var g = document.getElementById('greeting');
  var s = document.getElementById('sbclock');
  var t = n.toLocaleTimeString('en-US');
  if (c) c.textContent = t;
  if (s) s.textContent = t;
  if (g) g.textContent = (h < 12 ? 'Good morning!' : h < 18 ? 'Good afternoon!' : 'Good evening!');
}
tick();
setInterval(tick, 1000);

// ---------- 2. Notification button ----------
var nb = document.getElementById('notifBtn');
if (nb) nb.addEventListener('click', function () {
  alert('Thanks for visiting my portfolio!');
});

// ---------- 3. Image-map fix ----------
function fixMaps() {
  document.querySelectorAll('img[usemap]').forEach(function (img) {
    var m = document.querySelector('map[name="' + img.getAttribute('usemap').slice(1) + '"]');
    if (!m) return;
    var base = parseFloat(img.getAttribute('width')), k = img.clientWidth / base;
    m.querySelectorAll('area').forEach(function (a) {
      if (!a.dataset.o) a.dataset.o = a.coords;
      a.coords = a.dataset.o.split(',').map(function (v) { return Math.round(v * k); }).join(',');
    });
  });
}
window.addEventListener('load', fixMaps);
window.addEventListener('resize', fixMaps);

// ---------- 4. Injected styles ----------
// Only the floral corners stay here, because their image path depends on
// where this script lives. Colours, the page grid, the theme button, the
// back-to-top button and the toast are styled in css/style.css with the
// theme tokens, so light and dark mode stay in one place.
(function () {

  function fl(pos, dark) { return 'url("' + IMG + 'floral-' + pos + (dark ? '-d' : '') + '.png")'; }
  var floralLight = fl('tl') + ',' + fl('tr') + ',' + fl('bl') + ',' + fl('br');
  var floralDark  = fl('tl', 1) + ',' + fl('tr', 1) + ',' + fl('bl', 1) + ',' + fl('br', 1);

  var css =
    /* ===== Bunga kat 4 penjuru kad ===== */
    '.darkbox,.hero2{background-image:' + floralLight + '!important;' +
      'background-position:left top,right top,left bottom,right bottom!important;' +
      'background-size:120px auto!important;background-repeat:no-repeat!important}' +
    'html.dark .darkbox,html.dark .hero2{background-image:' + floralDark + '!important}' +
    '.darkbox{padding:60px 50px!important}' +
    '@media(max-width:600px){.darkbox{padding:50px 24px!important}.darkbox,.hero2{background-size:80px auto!important}}';

  var st = document.createElement('style');
  st.textContent = css;
  document.head.appendChild(st);

  // layer background corak kotak-kotak (paling belakang) - styled in style.css (#bg-grid)
  var bg = document.createElement('div');
  bg.id = 'bg-grid';
  bg.setAttribute('aria-hidden', 'true');
  document.body.insertBefore(bg, document.body.firstChild);
})();

// ---------- 5. Light / Dark mode ----------
// The toggle only switches the "dark" class on <html>; every colour comes
// from the CSS variables in style.css (:root = light, html.dark = dark).
(function () {
  var root = document.documentElement;

  var fb = document.createElement('button');
  fb.id = 'dm-toggle';
  fb.type = 'button';
  fb.title = 'Switch dark / light mode';
  fb.setAttribute('aria-label', 'Switch dark or light mode');
  document.body.appendChild(fb);
  var old = document.getElementById('themeBtn');

  function isDark() { return root.classList.contains('dark'); }
  function refresh() {
    var dark = isDark();
    fb.textContent = dark ? '☀️' : '🌙';
    fb.setAttribute('aria-pressed', dark ? 'true' : 'false');
    if (old) {
      old.textContent = dark ? 'Switch to light mode' : 'Switch to dark mode';
      old.setAttribute('aria-pressed', dark ? 'true' : 'false');
    }
  }
  function setDark(on) {
    root.classList.toggle('dark', on);
    try { localStorage.setItem('theme3', on ? 'dark' : 'light'); } catch (e) {}
    refresh();
  }
  function toggle() { setDark(!isDark()); }

  var start = false;
  try { start = localStorage.getItem('theme3') === 'dark'; } catch (e) {}
  setDark(start);

  fb.addEventListener('click', toggle);
  if (old) old.addEventListener('click', toggle);
})();

// ---------- 6. Back-to-top arrow + welcome toast ----------
(function () {

  // false = keluar setiap kali page dibuka | true = sekali je setiap session
  var ONCE = false;

  var btn = document.createElement('button');
  btn.id = 'toTop';
  btn.type = 'button';
  btn.setAttribute('aria-label', 'Back to top');
  btn.title = 'Back to top';
  btn.innerHTML = '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V5M5 12l7-7 7 7"/></svg>';
  var ft = document.querySelector('footer');
  if (ft) { ft.insertBefore(btn, ft.firstChild); } else { document.body.appendChild(btn); }
  btn.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  if (ONCE) { try { if (sessionStorage.getItem('welcomed2')) return; } catch (e) {} }

  var h = new Date().getHours();
  var greet = h < 12 ? 'Good Morning' : h < 18 ? 'Good Afternoon' : 'Good Evening';
  var time = new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });

  var toast = document.createElement('div');
  toast.id = 'wa-toast';
  toast.setAttribute('role', 'status');
  toast.setAttribute('aria-live', 'polite');
  toast.innerHTML =
    '<div class="wa-ic">\uD83D\uDC4B</div>' +
    '<div class="wa-body">' +
      '<div class="wa-top"><b>Fitrii Portfolio</b><span>' + time + '</span></div>' +
      '<div class="wa-title">' + greet + ' &amp; Welcome!</div>' +
      '<div class="wa-msg">Thanks for stopping by my portfolio. Feel free to explore my work.</div>' +
    '</div>' +
    '<button type="button" class="wa-x" aria-label="Close">&times;</button>';

  var timer;
  function onKey(e) { if (e.key === 'Escape') closeToast(); }
  function closeToast() {
    clearTimeout(timer);
    document.removeEventListener('keydown', onKey);
    toast.classList.remove('open');
    setTimeout(function () { if (toast.parentNode) toast.parentNode.removeChild(toast); }, 500);
    try { sessionStorage.setItem('welcomed2', '1'); } catch (e) {}
  }
  function startTimer() { timer = setTimeout(closeToast, 7000); }

  setTimeout(function () {
    document.body.appendChild(toast);
    setTimeout(function () { toast.classList.add('open'); }, 30);
    startTimer();
    document.addEventListener('keydown', onKey);
  }, 500);

  toast.addEventListener('mouseenter', function () { clearTimeout(timer); });
  toast.addEventListener('mouseleave', startTimer);
  toast.addEventListener('click', closeToast);
})();
// ===== Typing effect on the hero chip =====
window.addEventListener('load', function () {
  var el = document.querySelector('.hero2 .chip.light');
  if (!el) return;

  // Phrases that will be typed (edit or add your own)
  var phrases = [
    'FUTURE CEO / INFORMATION SCIENCE STUDENT',
    'BUSINESS WOMAN IN THE MAKING',
    'FORMER SCHOOL FEMALE ATHLETE',
    'NETBALL & BADMINTON LOVER',
    'HAPPY-GO-LUCKY GAMER',
    'FINAL SEMESTER AT UITM SEGAMAT'
  ];

  // If the visitor prefers reduced motion, show the first phrase only
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    el.textContent = phrases[0];
    return;
  }

  // Lock the box width to the longest phrase so the layout does not jump
  var longest = phrases.reduce(function (a, b) { return b.length > a.length ? b : a; });
  el.textContent = longest;
  el.style.minWidth = el.offsetWidth + 'px';
  el.style.textAlign = 'left';
  el.textContent = '';

  var text = document.createElement('span');
  var cursor = document.createElement('span');
  cursor.className = 'type-cursor';
  cursor.textContent = '|';
  el.appendChild(text);
  el.appendChild(cursor);

  var st = document.createElement('style');
  st.textContent = '.type-cursor{margin-left:2px;animation:typeBlink 1s steps(1) infinite}' +
                   '@keyframes typeBlink{50%{opacity:0}}';
  document.head.appendChild(st);

  var i = 0, j = 0, deleting = false;
  function step() {
    var p = phrases[i];
    if (!deleting) {
      j++;
      text.textContent = p.slice(0, j);
      if (j === p.length) { deleting = true; return setTimeout(step, 1600); }  // pause when finished typing
      return setTimeout(step, 70);                                            // typing speed
    } else {
      j--;
      text.textContent = p.slice(0, j);
      if (j === 0) { deleting = false; i = (i + 1) % phrases.length; return setTimeout(step, 400); }
      return setTimeout(step, 35);                                            // deleting speed
    }
  }
  step();
});