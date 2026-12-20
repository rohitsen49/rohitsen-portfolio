/* Display settings: color theme and text size.
   Loaded in <head> so the saved choice applies before the page paints. */
(function () {
  'use strict';

  var root = document.documentElement;
  var THEMES = ['dark', 'light', 'contrast'];
  var SIZES = ['standard', 'large'];

  function read(key) {
    try { return window.localStorage.getItem(key); } catch (e) { return null; }
  }
  function save(key, value) {
    try { window.localStorage.setItem(key, value); } catch (e) { /* storage unavailable: choice lasts for this page only */ }
  }

  var theme = read('rs-theme');
  var size = read('rs-text');
  if (THEMES.indexOf(theme) === -1) { theme = 'dark'; }
  if (SIZES.indexOf(size) === -1) { size = 'standard'; }

  root.classList.add('js');
  root.setAttribute('data-theme', theme);
  root.setAttribute('data-text', size);

  function sync() {
    var buttons = document.querySelectorAll('[data-set-theme], [data-set-text]');
    for (var i = 0; i < buttons.length; i++) {
      var b = buttons[i];
      var on = b.hasAttribute('data-set-theme')
        ? b.getAttribute('data-set-theme') === theme
        : b.getAttribute('data-set-text') === size;
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    }
  }

  document.addEventListener('click', function (event) {
    var b = event.target.closest ? event.target.closest('[data-set-theme], [data-set-text]') : null;
    if (!b) { return; }
    if (b.hasAttribute('data-set-theme')) {
      theme = b.getAttribute('data-set-theme');
      root.setAttribute('data-theme', theme);
      save('rs-theme', theme);
    } else {
      size = b.getAttribute('data-set-text');
      root.setAttribute('data-text', size);
      save('rs-text', size);
    }
    sync();
  });

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', sync);
  } else {
    sync();
  }
})();
