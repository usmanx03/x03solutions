/* Mobile menu, header line on scroll, and copy buttons. No other script on the site. */
(function () {
  var header = document.querySelector('.site-header');
  if (header) {
    var onScroll = function () { header.classList.toggle('scrolled', window.scrollY > 8); };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }
  var toggle = document.querySelector('.menu-toggle');
  var nav = document.getElementById('site-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggle.querySelector('span').textContent = open ? 'Close' : 'Menu';
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('open')) { toggle.click(); toggle.focus(); }
    });
  }
  document.querySelectorAll('[data-copy]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var src = document.getElementById(btn.getAttribute('data-copy'));
      var status = document.getElementById(btn.getAttribute('data-status'));
      var text = src ? src.textContent.trim() : '';
      function done(msg) { if (status) status.textContent = msg; }
      try {
        navigator.clipboard.writeText(text).then(function () { done('Copied'); }, function () { done('Select the text and copy it'); });
      } catch (err) { done('Select the text and copy it'); }
    });
  });
})();
