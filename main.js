/* Portfolio interactions - jQuery */
$(function () {
  var $win = $(window), $nav = $('#navbar');
  $('#year').text(new Date().getFullYear());

  /* hanging bulb theme toggle (Lights ON: Cozy Pinterest / Lights OFF: Dark Night Mode) */
  var $bulb = $('#bulbToggle'), $bulbLabel = $('#bulbLabel'), $themeMeta = $('#themeMeta');
  function applyTheme(isDark, animate) {
    $('body').toggleClass('dark-mode', isDark);
    $bulb.attr('aria-pressed', isDark ? 'true' : 'false');
    $bulb.attr('aria-label', isDark ? 'Switch light mode on' : 'Switch to dark mode');
    $bulbLabel.text(isDark ? 'Lights On' : 'Dark Mode');
    $themeMeta.attr('content', isDark ? '#0B1020' : '#FAF5EE');
    if (animate) {
      $bulb.removeClass('is-pulling');
      void $bulb[0].offsetWidth;
      $bulb.addClass('is-pulling');
      setTimeout(function () { $bulb.removeClass('is-pulling'); }, 600);
    }
    try { localStorage.setItem('portfolio-theme', isDark ? 'dark' : 'light'); } catch (e) {}
    window.dispatchEvent(new CustomEvent('themechange', { detail: { dark: isDark } }));
  }
  var savedTheme = null;
  try { savedTheme = localStorage.getItem('portfolio-theme'); } catch (e) {}
  applyTheme(savedTheme === 'dark', false);
  $bulb.on('click', function () {
    applyTheme(!$('body').hasClass('dark-mode'), true);
  });

  /* typing effect */
  var roles = ['CSE Student', 'Web Developer', 'Python Learner', 'AI / ML Enthusiast'];
  var r = 0, c = 0, del = false;
  function type() {
    var word = roles[r];
    $('#typed').text(word.substring(0, c));
    if (!del && c === word.length) { del = true; return setTimeout(type, 1500); }
    if (del && c === 0) { del = false; r = (r + 1) % roles.length; }
    c += del ? -1 : 1;
    setTimeout(type, del ? 45 : 90);
  }
  setTimeout(type, 1200);

  /* mobile menu */
  $('#menuToggle').on('click', function () {
    $(this).toggleClass('open'); $('#navLinks').toggleClass('open');
  });
  $('#navLinks a').on('click', function () {
    $('#menuToggle').removeClass('open'); $('#navLinks').removeClass('open');
  });

  /* smooth scrolling (works in every browser) */
  $('a[href^="#"]').on('click', function (e) {
    var t = $(this.getAttribute('href'));
    if (t.length) {
      e.preventDefault();
      $('html, body').stop().animate({ scrollTop: t.offset().top - 64 }, 700);
    }
  });

  /* scroll: navbar, progress bar, active link, back-to-top */
  var $sections = $('main section');
  function onScroll() {
    var y = $win.scrollTop(), h = $(document).height() - $win.height();
    $nav.toggleClass('scrolled', y > 40);
    $('#progress').css('width', (y / h * 100) + '%');
    $('#toTop').toggleClass('show', y > 500);
    var cur = '';
    $sections.each(function () { if (y + 140 >= $(this).offset().top) cur = this.id; });
    $('#navLinks a').removeClass('active').filter('[href="#' + cur + '"]').addClass('active');
  }
  $win.on('scroll resize', onScroll); onScroll();
  $('#toTop').on('click', function () { $('html, body').animate({ scrollTop: 0 }, 700); });

  /* reveal on scroll */
  $('.pin').addClass('reveal');
  var io = 'IntersectionObserver' in window ? new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { $(e.target).addClass('visible'); io.unobserve(e.target); } });
  }, { threshold: 0.12 }) : null;
  $('.reveal').each(function (i) {
    if (io) io.observe(this); else $(this).addClass('visible');
  });
  /* stagger siblings */
  $('.skills-grid .reveal, .projects-grid .reveal, .download-grid .reveal').each(function (i) {
    $(this).css('transition-delay', (i % 4) * 0.12 + 's');
  });

  /* 3D tilt on hover with specular glare tracking (desktop only) */
  if (window.matchMedia('(hover:hover) and (pointer:fine)').matches) {
    $('.tilt').not('.pin').on('mousemove', function (e) {
      var b = this.getBoundingClientRect();
      var px = (e.clientX - b.left) / b.width;
      var py = (e.clientY - b.top) / b.height;
      var x = px - 0.5, y = py - 0.5;
      var maxDeg = $(this).hasClass('photo-wrap') ? 16 : 13;
      this.style.setProperty('--mx', (px * 100) + '%');
      this.style.setProperty('--my', (py * 100) + '%');
      $(this).css({
        animationPlayState: 'paused',
        transition: 'transform .08s ease-out',
        transform: 'perspective(950px) rotateX(' + (-y * maxDeg) + 'deg) rotateY(' + (x * maxDeg) + 'deg) translateZ(14px)'
      });
    }).on('mouseleave', function () {
      $(this).css({
        animationPlayState: '',
        transition: 'transform .55s cubic-bezier(.2,.8,.24,1), opacity .8s, border-color .3s, box-shadow .3s',
        transform: ''
      });
    });
  }

  /* certificate lightbox with prev / next + download */
  var idx = 0;
  function visibleCerts() { return $('.cert').not('.hide'); }
  function showCert(i) {
    var list = visibleCerts(); idx = (i + list.length) % list.length;
    var $c = list.eq(idx);
    var full = $c.data('full');
    var fname = $c.data('file') || full.split('/').pop();
    var title = $c.find('h4').text();
    $('#lightbox img').attr({ src: full, alt: title + ' certificate' });
    $('#lbDownload').attr({ href: full, download: fname });
    $('#lbCaption').text(title);
    $('#lightbox').addClass('show');
  }
  $('.cert').on('click', function (e) {
    if ($(e.target).closest('.download-btn').length) return;
    showCert(visibleCerts().index(this));
  });
  $('.js-open-cert').on('click', function (e) {
    e.stopPropagation();
    showCert(visibleCerts().index($(this).closest('.cert')));
  });
  $('.download-btn').on('click', function (e) { e.stopPropagation(); });
  $('.js-preview-cert').on('click', function () {
    var src = $(this).data('full');
    var list = visibleCerts();
    var found = -1;
    list.each(function (k) { if ($(this).data('full') === src) found = k; });
    if (found >= 0) {
      showCert(found);
    } else {
      var title = $(this).data('title') || 'Certificate';
      var fname = $(this).data('file') || src.split('/').pop();
      $('#lightbox img').attr({ src: src, alt: title + ' certificate' });
      $('#lbDownload').attr({ href: src, download: fname });
      $('#lbCaption').text(title);
      $('#lightbox').addClass('show');
    }
  });
  $('.lb-nav.prev').on('click', function (e) { e.stopPropagation(); showCert(idx - 1); });
  $('.lb-nav.next').on('click', function (e) { e.stopPropagation(); showCert(idx + 1); });
  $('#lightbox').on('click', function (e) {
    if ($(e.target).is('#lightbox, .lb-close')) $(this).removeClass('show');
  });
  $(document).on('keyup', function (e) {
    if (!$('#lightbox').hasClass('show')) return;
    if (e.key === 'Escape') $('#lightbox').removeClass('show');
    if (e.key === 'ArrowLeft') showCert(idx - 1);
    if (e.key === 'ArrowRight') showCert(idx + 1);
  });

  /* certificate filter */
  $('.filter').on('click', function () {
    var f = $(this).data('f');
    $('.filter').removeClass('active'); $(this).addClass('active');
    $('.pin.cert').each(function () {
      var match = f === 'all' || $(this).find('.tag').text() === f;
      $(this).toggleClass('hide', !match);
      if (match) $(this).addClass('visible');
    });
    $('.note').toggleClass('hide', f !== 'all');
  });

  /* cursor glow */
  var $glow = $('#cursorGlow');
  $win.on('mousemove', function (e) { $glow.css({ left: e.clientX, top: e.clientY, opacity: 1 }); });

  /* button ripple */
  $('.btn, .social-btn, .filter, .nav-cta').on('click', function (e) {
    var b = this.getBoundingClientRect(), d = Math.max(b.width, b.height);
    $('<span class="ripple"></span>').css({ width: d, height: d, left: e.clientX - b.left - d / 2, top: e.clientY - b.top - d / 2 })
      .appendTo($(this).css('position', $(this).css('position') === 'static' ? 'relative' : '')).delay(600).queue(function () { $(this).remove(); });
  });

  /* animated counters */
  var cio = 'IntersectionObserver' in window ? new IntersectionObserver(function (es) {
    es.forEach(function (en) {
      if (!en.isIntersecting) return; cio.unobserve(en.target);
      var $el = $(en.target), end = +$el.data('count'), suf = $el.data('suffix') || '';
      $({ n: 0 }).animate({ n: end }, { duration: 1400, step: function () { $el.text(Math.floor(this.n) + suf); }, complete: function () { $el.text(end + suf); } });
    });
  }, { threshold: 0.6 }) : null;
  if (cio) $('[data-count]').each(function () { cio.observe(this); });
});
