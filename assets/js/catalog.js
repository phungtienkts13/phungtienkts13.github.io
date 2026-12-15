/* Zero-.innerHTML Vanilla Filter & Search Controller */
(function () {
  var pills = document.querySelectorAll('[data-filter]');
  var search = document.getElementById('catalog-search');
  var cards = document.querySelectorAll('[data-plugin-card]');
  var proSec = document.getElementById('pro-section');
  var freeSec = document.getElementById('free-section');
  var countEl = document.getElementById('visible-count');
  var emptyEl = document.getElementById('catalog-empty');
  if (!cards.length) return;

  var activeFilter = 'all';

  function applyFilter() {
    var q = (search ? search.value : '').trim().toLowerCase();
    var totalVisible = 0;
    var proVisible = 0;
    var freeVisible = 0;

    cards.forEach(function (card) {
      var tier = card.dataset.tier || '';
      var cat = card.dataset.category || '';
      var hay = (card.dataset.search || '').toLowerCase();

      var matchFilter =
        activeFilter === 'all' ||
        activeFilter === tier ||
        activeFilter === cat;
      var matchQuery = !q || hay.indexOf(q) !== -1;

      var show = matchFilter && matchQuery;
      card.hidden = !show;
      if (show) {
        totalVisible += 1;
        if (tier === 'pro') proVisible += 1;
        if (tier === 'free') freeVisible += 1;
      }
    });

    if (proSec) proSec.hidden = proVisible === 0;
    if (freeSec) freeSec.hidden = freeVisible === 0;
    if (emptyEl) emptyEl.hidden = totalVisible > 0;
    if (countEl) {
      countEl.textContent = String(totalVisible) + ' of ' + String(cards.length) + ' plugins shown';
    }
  }

  pills.forEach(function (btn) {
    btn.addEventListener('click', function () {
      activeFilter = btn.dataset.filter || 'all';
      pills.forEach(function (b) {
        var isOn = b === btn;
        b.classList.toggle('active', isOn);
        b.setAttribute('aria-pressed', isOn ? 'true' : 'false');
      });
      applyFilter();
    });
  });

  if (search) {
    search.addEventListener('input', applyFilter);
  }
})();
