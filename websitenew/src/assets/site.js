/* SentrAIx website v2: header menus, mobile nav, reveal on scroll, footer year. */
(function () {
  var header = document.querySelector('.site-header');
  var items = document.getElementById('nav-items');
  var menuBtn = document.getElementById('menu-btn');
  var triggers = Array.prototype.slice.call(document.querySelectorAll('.nav-trigger'));

  function closeAll(except) {
    triggers.forEach(function (t) {
      if (t === except) return;
      t.setAttribute('aria-expanded', 'false');
      var m = document.getElementById(t.getAttribute('aria-controls'));
      if (m) m.hidden = true;
    });
  }

  triggers.forEach(function (t) {
    t.addEventListener('click', function (e) {
      e.stopPropagation();
      var open = t.getAttribute('aria-expanded') === 'true';
      closeAll(t);
      t.setAttribute('aria-expanded', String(!open));
      var m = document.getElementById(t.getAttribute('aria-controls'));
      if (m) m.hidden = open;
    });
  });
  document.addEventListener('click', function (e) {
    if (!e.target.closest('.nav-group')) closeAll();
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      closeAll();
      if (items && items.classList.contains('open')) { items.classList.remove('open'); menuBtn.setAttribute('aria-expanded', 'false'); menuBtn.focus(); }
    }
  });

  if (menuBtn && items) {
    menuBtn.addEventListener('click', function () {
      var open = items.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', String(open));
      menuBtn.textContent = open ? 'Close' : 'Menu';
    });
  }

  function onScroll() { if (header) header.classList.toggle('scrolled', window.scrollY > 4); }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  var rv = document.querySelectorAll('.rv');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -8% 0px' });
    rv.forEach(function (el) { io.observe(el); });
  } else {
    rv.forEach(function (el) { el.classList.add('in'); });
  }

  var y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();

  // Contact page: preselect the interest from ?interest=
  var interest = new URLSearchParams(location.search).get('interest');
  var sel = document.querySelector('select[name="interest"]');
  if (interest && sel) Array.prototype.forEach.call(sel.options, function (o) { if (o.value === interest) sel.value = interest; });
})();
