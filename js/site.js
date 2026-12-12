/* Progressive enhancement: mobile nav, publication filters, consortium author toggles, copy-to-clipboard, scrollspy & subtle reveal */
(function () {
  'use strict';

  // 1. Mobile navigation toggle
  var navToggle = document.querySelector('.nav-toggle');
  var navLinks = document.querySelector('.nav-links');
  if (navToggle && navLinks) {
    navToggle.addEventListener('click', function () {
      var expanded = navToggle.getAttribute('aria-expanded') === 'true';
      navToggle.setAttribute('aria-expanded', String(!expanded));
      navLinks.classList.toggle('is-open', !expanded);
    });
    navLinks.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        navToggle.setAttribute('aria-expanded', 'false');
        navLinks.classList.remove('is-open');
      });
    });
  }

  // 2. Publication category filters
  var filterButtons = document.querySelectorAll('.filter-btn');
  var pubItems = document.querySelectorAll('.pub-item');
  var pubGroups = document.querySelectorAll('.pub-group');

  function applyFilter(filterKey) {
    pubItems.forEach(function (item) {
      var tags = (item.getAttribute('data-tags') || '').split(/\s+/);
      var show = filterKey === 'all' || tags.indexOf(filterKey) !== -1;
      item.classList.toggle('is-hidden', !show);
    });

    pubGroups.forEach(function (group) {
      var visibleInGroup = group.querySelectorAll('.pub-item:not(.is-hidden)').length;
      group.style.display = visibleInGroup > 0 ? '' : 'none';
    });
  }

  filterButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      filterButtons.forEach(function (b) {
        b.classList.remove('is-active');
        b.setAttribute('aria-pressed', 'false');
      });
      btn.classList.add('is-active');
      btn.setAttribute('aria-pressed', 'true');
      applyFilter(btn.getAttribute('data-filter') || 'all');
    });
  });

  // 3. Expandable consortium author lists
  document.querySelectorAll('.author-expand-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var container = btn.closest('.pub-authors');
      if (!container) return;
      var shortEl = container.querySelector('.authors-short');
      var fullEl = container.querySelector('.authors-full');
      if (!shortEl || !fullEl) return;

      var isExpanded = !fullEl.hidden;
      fullEl.hidden = isExpanded;
      shortEl.hidden = !isExpanded;
      btn.setAttribute('aria-expanded', String(!isExpanded));
      btn.textContent = isExpanded
        ? btn.getAttribute('data-label-more') || 'Show all authors'
        : 'Collapse';
    });
  });

  // 4. Click-to-copy install commands
  document.querySelectorAll('.install-cmd[data-copy]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var cmd = btn.getAttribute('data-copy') || '';
      if (!cmd) return;
      var original = btn.textContent;
      function flash() {
        btn.classList.add('is-copied');
        btn.textContent = 'Copied';
        setTimeout(function () {
          btn.classList.remove('is-copied');
          btn.textContent = original;
        }, 1200);
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(cmd).then(flash).catch(function () {});
      }
    });
  });

  // 5. Lightweight scrollspy for sticky navigation
  var sections = Array.prototype.slice.call(document.querySelectorAll('main section[id]'));
  var navAnchors = Array.prototype.slice.call(document.querySelectorAll('.nav-links a[href^="#"]'));
  if ('IntersectionObserver' in window && sections.length && navAnchors.length) {
    var navObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            var id = entry.target.getAttribute('id');
            navAnchors.forEach(function (a) {
              a.classList.toggle('active', a.getAttribute('href') === '#' + id);
            });
          }
        });
      },
      { rootMargin: '-22% 0px -68% 0px', threshold: 0 }
    );
    sections.forEach(function (sec) {
      navObserver.observe(sec);
    });
  }

  // 6. Subtle Apple-style scroll reveal
  var revealEls = Array.prototype.slice.call(document.querySelectorAll('[data-reveal]'));
  if ('IntersectionObserver' in window && revealEls.length && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.documentElement.classList.add('js-ready');
    var revealObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -40px 0px', threshold: 0.05 }
    );
    revealEls.forEach(function (el) {
      revealObserver.observe(el);
    });
  }
})();
