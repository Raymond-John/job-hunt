/* JOB HUNT – theme.js
   Tiny, render-blocking loader (in <head>) so the saved theme and accent are
   applied BEFORE first paint (no light/dark flash). The full personalisation UI
   lives in main.js (JH.personalize). Preferences are stored in localStorage:
   jh_theme = "light" | "dark" | "auto"   jh_accent = "gold" | "blue" | ... */
(function () {
  try {
    var get = function (k, d) { try { var v = localStorage.getItem('jh_' + k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } };
    var theme = get('theme', 'auto'), accent = get('accent', 'gold');
    var dark = theme === 'dark' || (theme === 'auto' && window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches);
    var root = document.documentElement;
    root.setAttribute('data-theme', dark ? 'dark' : 'light');
    root.setAttribute('data-accent', accent);
  } catch (e) { /* storage blocked: stay on the default light theme */ }
})();
