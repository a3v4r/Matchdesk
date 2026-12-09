(function () {
  var REPO = 'a3v4r/Matchdesk';
  var WIKI = 'https://github.com/' + REPO + '/wiki';
  var root = document.documentElement;

  function apply(lang) {
    root.lang = lang;
    document.querySelectorAll('[data-set-lang]').forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.dataset.setLang === lang));
    });
    // The wiki has a home page per language.
    document.querySelectorAll('.wiki-link').forEach(function (a) {
      a.href = lang === 'ru' ? WIKI + '/' + encodeURIComponent('Главная') : WIKI;
    });
    document.querySelectorAll('.wiki-page').forEach(function (a) {
      a.href = WIKI + '/' + encodeURIComponent(a.dataset[lang]);
    });
  }

  document.querySelectorAll('[data-set-lang]').forEach(function (b) {
    b.addEventListener('click', function () {
      var lang = b.dataset.setLang;
      try { localStorage.setItem('matchdesk-site-lang', lang); } catch (e) {}
      apply(lang);
    });
  });

  apply(root.lang === 'en' ? 'en' : 'ru');

  // Latest release version; without it the page just shows no number.
  fetch('https://api.github.com/repos/' + REPO + '/releases/latest')
    .then(function (r) { return r.ok ? r.json() : null; })
    .then(function (rel) {
      if (rel && rel.tag_name) document.getElementById('version').textContent = rel.tag_name;
    })
    .catch(function () {});
})();
