// The lamp: switches between dark (off) and light (on). Loaded in <head> without defer so a saved
// choice applies before the first paint. With no saved choice, the site follows the device setting.
(function () {
  var KEY = 'theme', root = document.documentElement;
  var light = window.matchMedia ? matchMedia('(prefers-color-scheme: light)') : { matches: false };
  try { var saved = localStorage.getItem(KEY); if (saved === 'light' || saved === 'dark') root.dataset.theme = saved; } catch (e) {}

  function current() { return root.dataset.theme || (light.matches ? 'light' : 'dark'); }
  function sync() {
    var on = current() === 'light';
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.content = getComputedStyle(root).getPropertyValue('--bg').trim() || (on ? '#f6f5f1' : '#111111');
    var b = document.querySelector('.lamp');
    if (b) { b.setAttribute('aria-pressed', String(on)); b.setAttribute('aria-label', on ? 'Turn the lamp off (dark theme)' : 'Turn the lamp on (light theme)'); }
  }
  document.addEventListener('DOMContentLoaded', function () {
    var b = document.querySelector('.lamp');
    if (!b) return;
    b.hidden = false; // the button only appears when this script runs
    b.addEventListener('click', function () {
      var next = current() === 'light' ? 'dark' : 'light';
      root.dataset.theme = next;
      try { localStorage.setItem(KEY, next); } catch (e) {}
      sync();
    });
    sync();
  });
  if (light.addEventListener) light.addEventListener('change', sync);
})();
