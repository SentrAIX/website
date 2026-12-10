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

  // Reveal on scroll. Anything already on screen shows at once, so nothing at the top waits for a scroll.
  var rv = Array.prototype.slice.call(document.querySelectorAll('.rv'));
  var show = function (el) { el.classList.add('in'); };
  rv.forEach(function (el) { if (el.getBoundingClientRect().top < window.innerHeight) show(el); });
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { show(en.target); io.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -5% 0px' });
    rv.forEach(function (el) { if (!el.classList.contains('in')) io.observe(el); });
  } else {
    rv.forEach(show);
  }

  var y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();

  // Contact page. ?interest=AppAIx shows the AppAIx version (headline, questions, next steps); otherwise the general one.
  // Netlify Forms: the form is registered at deploy time (data-netlify); a urlencoded POST to "/" with form-name delivers it.
  var form = document.getElementById('contact-form');
  if (form) {
    var params = new URLSearchParams(location.search);
    var interest = params.get('interest');
    var plan = params.get('plan');
    var appaix = interest === 'AppAIx';
    Array.prototype.forEach.call(document.querySelectorAll('[data-for]'), function (el) {
      var on = el.getAttribute('data-for') === (appaix ? 'appaix' : 'general');
      el.hidden = !on;
      Array.prototype.forEach.call(el.querySelectorAll('input,select,textarea'), function (f) { f.disabled = !on; });
    });
    var sel = form.querySelector('select[name="interest"]');
    if (sel && interest) Array.prototype.forEach.call(sel.options, function (o) { if (o.value === interest) sel.value = interest; });
    var generalMsg = form.querySelector('[data-for="general"] textarea[name="message"]');
    if (plan && generalMsg && !appaix) generalMsg.value = "We're interested in the " + plan + ' plan. ';
    var err = form.querySelector('[data-err]');
    var fail = form.querySelector('[data-fail]');
    var btn = form.querySelector('button[type="submit"]');
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      fail.hidden = true;
      if (!form.checkValidity()) { err.hidden = false; form.reportValidity(); return; }
      err.hidden = true;
      btn.disabled = true; btn.textContent = 'Sending…';
      fetch('/', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams(new FormData(form)).toString() })
        .then(function (r) {
          if (!r.ok) throw new Error(String(r.status));
          form.hidden = true;
          var t = document.getElementById(appaix ? 'thanks-appaix' : 'thanks');
          t.hidden = false; t.focus();
        })
        .catch(function () { fail.hidden = false; btn.disabled = false; btn.textContent = 'Send'; });
    });
  }
})();
