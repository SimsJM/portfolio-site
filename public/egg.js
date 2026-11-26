// Easter eggs: type the test card number 4242 4242 4242 4242 anywhere; and a note for console readers.
(function () {
  var CARD = '4242424242424242';
  // Keeps the last 16 digits typed; anything that isn't a digit (spaces included) is ignored.
  function feed(buf, key) { return /^\d$/.test(key) ? (buf + key).slice(-CARD.length) : buf; }
  if (typeof module !== 'undefined') { module.exports = { feed: feed, CARD: CARD }; return; }

  console.log('%cYou read the source. So do I.\nEverything is on GitHub: https://github.com/SimsJM', 'font: 13px ui-monospace, monospace');

  var buf = '';
  var open = null;
  function close() { if (open) { open.remove(); open = null; } }
  function show() {
    close();
    var el = document.createElement('div');
    el.className = 'receipt receipt-pop';
    el.setAttribute('role', 'status');
    el.title = 'Click to dismiss';
    el.innerHTML = '<div class="status">APPROVED</div><dl>' +
      '<dt>Response</dt><dd>00</dd><dt>Card</dt><dd>•••• 4242</dd>' +
      '<dt>Amount</dt><dd>£0.00</dd><dt>Note</dt><dd>Thanks for testing</dd></dl>';
    el.addEventListener('click', close);
    document.body.appendChild(el);
    open = el;
    setTimeout(function () { if (open === el) close(); }, 8000);
  }
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') return close();
    if (e.target.closest && e.target.closest('input, textarea, [contenteditable]')) return;
    buf = feed(buf, e.key);
    if (buf === CARD) { buf = ''; show(); }
  });
})();
