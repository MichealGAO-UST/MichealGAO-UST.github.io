/* Minimal progressive enhancements: footer year + active nav highlight. */
(function () {
  "use strict";

  // Current year in the footer.
  var yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // Highlight the nav link of the section currently in view (home page only).
  var navLinks = Array.prototype.slice.call(
    document.querySelectorAll(".site-nav a[href^='#']")
  );
  if (navLinks.length === 0 || !("IntersectionObserver" in window)) {
    return;
  }

  var linkById = {};
  navLinks.forEach(function (link) {
    linkById[link.getAttribute("href").slice(1)] = link;
  });

  var sections = Object.keys(linkById)
    .map(function (id) {
      return document.getElementById(id);
    })
    .filter(Boolean);

  if (sections.length === 0) {
    return;
  }

  var setActive = function (id) {
    navLinks.forEach(function (link) {
      link.classList.toggle("is-active", link === linkById[id]);
    });
  };

  var observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          setActive(entry.target.id);
        }
      });
    },
    { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
  );

  sections.forEach(function (section) {
    observer.observe(section);
  });
})();
