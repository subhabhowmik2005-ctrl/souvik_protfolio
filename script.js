/* ============================================================
   Souvik Bhowmik — Portfolio scripts
   All content (photo, CV, project & certificate links) is static
   and lives in the code / public folder. There is no upload or
   browser-storage system.
   ============================================================ */
(function () {
  'use strict';

  /* ------------------------- helpers ------------------------- */
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  /* =========================================================
     1. TYPING ANIMATION
     ========================================================= */
  var PHRASES = [
    'I turn raw data into clear insights and decisions.',
    'Python · SQL · Power BI · SAP BI',
    'Building clean, interactive dashboards.',
    'Turning business data into actionable insights.'
  ];
  function startTyping() {
    var el = $('#typed');
    if (!el) return;
    var p = 0, c = 0, deleting = false;
    (function tick() {
      var text = PHRASES[p];
      el.textContent = text.slice(0, c++);
      if (!deleting && c > text.length) {
        deleting = true;
        return setTimeout(tick, 1800);
      }
      if (deleting && c === 0) {
        deleting = false;
        p = (p + 1) % PHRASES.length;
        return setTimeout(tick, 400);
      }
      setTimeout(tick, deleting ? 34 : 62);
    })();
  }

  /* =========================================================
     2. SKILLS
     ========================================================= */
  var SKILLS = [
    'Python', 'SQL (PostgreSQL)', 'Excel (Advanced)', 'Power BI',
    'SAP BI', 'Data Cleaning', 'EDA', 'Data Visualization',
    'Statistical Analysis', 'Pandas', 'NumPy', 'Scikit-learn',
    'Matplotlib', 'Git', 'VS Code', 'pgAdmin', 'Flask'
  ];
  function renderSkills() {
    var grid = $('#skillsGrid');
    if (!grid) return;
    grid.innerHTML = SKILLS.map(function (name) {
      return '<div class="skill reveal"><span class="skill-dot"></span><span class="skill-name">' + name + '</span></div>';
    }).join('');
  }

  /* =========================================================
     3. SCROLL REVEAL + COUNTERS
     ========================================================= */
  function observeReveals() {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        en.target.classList.add('visible');
        io.unobserve(en.target);

        var nums = $$('.stat-num', en.target);
        nums.forEach(countUp);
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });
    $$('.reveal').forEach(function (el) { io.observe(el); });
  }

  function countUp(el) {
    var target = parseFloat(el.dataset.count);
    var dec = parseInt(el.dataset.decimals || '0', 10);
    var dur = 1400, start = performance.now();
    (function step(now) {
      var t = Math.min((now - start) / dur, 1);
      var eased = 1 - Math.pow(1 - t, 3);
      el.textContent = (target * eased).toFixed(dec);
      if (t < 1) requestAnimationFrame(step);
      else el.textContent = target.toFixed(dec);
    })(start);
  }

  /* =========================================================
     4. HEADER / NAV
     ========================================================= */
  function initHeader() {
    var header = $('#header');
    var nav = $('#nav');
    var toggle = $('#menuToggle');

    window.addEventListener('scroll', function () {
      header.classList.toggle('scrolled', window.scrollY > 30);
      var y = window.scrollY + 120;
      var current = '';
      $$('main section').forEach(function (sec) { if (sec.offsetTop <= y) current = sec.id; });
      $$('.nav a').forEach(function (a) { a.classList.toggle('active', a.getAttribute('href') === '#' + current); });
    }, { passive: true });

    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      toggle.classList.toggle('open', open);
      toggle.setAttribute('aria-expanded', open);
    });
    $$('.nav a').forEach(function (a) {
      a.addEventListener('click', function () { nav.classList.remove('open'); toggle.classList.remove('open'); });
    });
  }

  /* =========================================================
     5. CONTACT FORM
     ========================================================= */
  function initForm() {
    var form = $('#contactForm');
    if (!form) return;
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = $('#name').value.trim();
      var email = $('#email').value.trim();
      var msg = $('#message').value.trim();
      var note = $('#formNote');
      if (!name || !email || !msg) { note.textContent = 'Please fill in all fields.'; note.style.color = '#ff8aa6'; return; }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { note.textContent = 'Please enter a valid email.'; note.style.color = '#ff8aa6'; return; }

      var subject = encodeURIComponent('Portfolio message from ' + name);
      var body = encodeURIComponent(msg + '\n\n— ' + name + ' (' + email + ')');
      window.location.href = 'mailto:subhabhowmik2005@gmail.com?subject=' + subject + '&body=' + body;
      note.style.color = '';
      note.textContent = 'Opening your email app…';
      form.reset();
    });
  }

  /* =========================================================
     6. INIT
     ========================================================= */
  function init() {
    document.getElementById('year').textContent = new Date().getFullYear();
    renderSkills();
    startTyping();
    initHeader();
    initForm();
    observeReveals();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
