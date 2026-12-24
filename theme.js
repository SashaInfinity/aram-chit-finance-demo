// Runs before first paint. A file, not inline, because the page's security policy blocks inline scripts.
(function () {
  var key = 'aram-finance.theme', root = document.documentElement, choice = null;
  try {
    choice = localStorage.getItem(key);
    if (['system', 'light', 'dark', 'contrast'].indexOf(choice) < 0) {
      // Themes from the earlier version: dusk was the dark one.
      var old = localStorage.getItem('aram-theme');
      choice = old === 'dusk' ? 'dark' : 'light';
      localStorage.setItem(key, choice);
      localStorage.removeItem('aram-theme');
    }
    // The first redesign stored 'system' without being asked, so that one value starts again at light.
    if (choice === 'system' && !localStorage.getItem('aram-finance.look')) localStorage.setItem(key, choice = 'light');
    localStorage.setItem('aram-finance.look', '2');
    if (localStorage.getItem('aram-finance.lang') === 'ta') root.lang = 'ta';
  } catch (e) { choice = 'light'; }
  var media = function (q) { return window.matchMedia && matchMedia(q).matches; };
  root.dataset.theme = choice !== 'system' ? choice : media('(prefers-contrast: more)') ? 'contrast' : media('(prefers-color-scheme: dark)') ? 'dark' : 'light';
})();
