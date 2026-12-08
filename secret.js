/* Private shortcuts (nothing on the site links to these pages):
   - typing "com"  (outside any form field) opens the payment confirmation page.
   - typing "imb1" … "imb4" opens a bare image page (imb1.html … imb4.html) that shows only the
     photo, with no branding, so its image URL can be used in the HTML email. */
(function () {
  'use strict';
  var CODES = {
    'com':  'payment-confirmed.html',
    'imb1': 'imb1.html',
    'imb2': 'imb2.html',
    'imb3': 'imb3.html',
    'imb4': 'imb4.html'
  };
  var MAX = 4, typed = '', last = 0;
  document.addEventListener('keydown', function (e) {
    var t = e.target, tag = t && t.tagName;
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || (t && t.isContentEditable)) return;
    if (!e.key || e.key.length !== 1) return;
    var now = Date.now();
    if (now - last > 2000) typed = '';
    last = now;
    typed = (typed + e.key.toLowerCase()).slice(-MAX);
    for (var code in CODES) {
      if (typed.slice(-code.length) === code) { typed = ''; window.location.href = CODES[code]; return; }
    }
  });
})();
