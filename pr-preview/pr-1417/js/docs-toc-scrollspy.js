// Lightweight scrollspy for the "On this page" table of contents (#TableOfContents)
// on docs pages. Sets aria-current="location" on the active heading link.
(function () {
  var toc = document.getElementById('TableOfContents');
  if (!toc || typeof IntersectionObserver !== 'function') return;

  var links = Array.prototype.slice.call(toc.querySelectorAll('a[href^="#"]'));
  if (!links.length) return;

  var pairs = [];
  links.forEach(function (link) {
    var rawId = link.getAttribute('href').slice(1);
    if (!rawId) return;
    var id;
    try { id = decodeURIComponent(rawId); } catch (e) { return; }
    var heading = document.getElementById(id);
    if (heading) pairs.push({ heading: heading, link: link });
  });
  if (!pairs.length) return;

  function setActive(activeLink) {
    links.forEach(function (link) {
      if (link === activeLink) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  }

  var intersecting = new Map();

  var observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) intersecting.set(e.target, e);
        else intersecting.delete(e.target);
      });
      if (!intersecting.size) return;
      var visible = Array.from(intersecting.values());
      visible.sort(function (a, b) {
        return a.boundingClientRect.top - b.boundingClientRect.top;
      });
      var topHeading = visible[0].target;
      var match = pairs.find(function (p) { return p.heading === topHeading; });
      if (match) setActive(match.link);
    },
    { rootMargin: '-80px 0px -65% 0px', threshold: 0 }
  );

  pairs.forEach(function (p) { observer.observe(p.heading); });
})();
