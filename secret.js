/* Private shortcut: typing "com" (outside any form field) opens the payment confirmation page,
   so the owner can preview it and copy its URL. Nothing on the site links to that page. */
(function () {
  'use strict';
  var CODE = 'com', typed = '', last = 0;
  document.addEventListener('keydown', function (e) {
    var t = e.target, tag = t && t.tagName;
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || (t && t.isContentEditable)) return;
    if (!e.key || e.key.length !== 1) return;
    var now = Date.now();
    if (now - last > 2000) typed = '';
    last = now;
    typed = (typed + e.key.toLowerCase()).slice(-CODE.length);
    if (typed === CODE) { typed = ''; window.location.href = 'payment-confirmed.html'; }
  });
})();
