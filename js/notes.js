(function () {
  var toggleBtn = document.getElementById('toggle-all-details');
  var detailBoxes = [].slice.call(document.querySelectorAll('details.detail-box'));

  if (toggleBtn && detailBoxes.length) {
    function syncButtonLabel() {
      var allOpen = detailBoxes.every(function (d) { return d.open; });
      toggleBtn.textContent = allOpen ? '全部收合細節' : '全部展開細節';
      toggleBtn.setAttribute('aria-expanded', allOpen ? 'true' : 'false');
    }

    toggleBtn.addEventListener('click', function () {
      var shouldOpen = !detailBoxes.every(function (d) { return d.open; });
      detailBoxes.forEach(function (d) { d.open = shouldOpen; });
      syncButtonLabel();
    });

    detailBoxes.forEach(function (d) {
      d.addEventListener('toggle', syncButtonLabel);
    });

    syncButtonLabel();
  }

  var tocLinks = [].slice.call(document.querySelectorAll('.toc-list a[href^="#"]'));
  var sections = tocLinks
    .map(function (link) {
      var id = link.getAttribute('href').slice(1);
      return { link: link, el: document.getElementById(id) };
    })
    .filter(function (item) { return item.el; });

  if (!sections.length) return;

  function setActive(targetEl) {
    sections.forEach(function (item) {
      item.link.classList.toggle('active', item.el === targetEl);
    });
  }

  if ('IntersectionObserver' in window) {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            setActive(entry.target);
          }
        });
      },
      { rootMargin: '-15% 0px -70% 0px', threshold: 0 }
    );

    sections.forEach(function (item) { observer.observe(item.el); });
  }

  setActive(sections[0].el);
})();
