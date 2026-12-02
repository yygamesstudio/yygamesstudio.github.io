/* YY Games Studio site: header shadow on scroll, reveal-on-scroll, screenshot lightbox.
   Tiny, dependency-free, and the pages work fine without it. */
(function () {
  "use strict";
  var doc = document.documentElement;
  doc.classList.add("js");

  var header = document.querySelector(".site-header");
  if (header) {
    var onScroll = function () { header.classList.toggle("scrolled", window.scrollY > 8); };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var items = document.querySelectorAll(".reveal");
  if (!reduce && "IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px" });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add("in"); });
  }

  var year = document.querySelectorAll("[data-year]");
  year.forEach(function (el) { el.textContent = String(new Date().getFullYear()); });

  // Lightbox for .shots galleries (buttons wrapping images).
  var shots = Array.prototype.slice.call(document.querySelectorAll(".shots button"));
  if (!shots.length) return;
  var box = document.createElement("div");
  box.className = "lightbox";
  box.setAttribute("role", "dialog");
  box.setAttribute("aria-modal", "true");
  box.setAttribute("aria-label", "Screenshot viewer");
  box.innerHTML = '<img alt=""><button class="lb-btn lb-prev" aria-label="Previous screenshot">&#8249;</button>' +
    '<button class="lb-btn lb-next" aria-label="Next screenshot">&#8250;</button>' +
    '<button class="lb-btn lb-close" aria-label="Close">&times;</button>';
  document.body.appendChild(box);
  var img = box.querySelector("img");
  var idx = 0;
  var last = null;
  function show(i) {
    idx = (i + shots.length) % shots.length;
    var src = shots[idx].querySelector("img");
    img.src = src.getAttribute("data-full") || src.src;
    img.alt = src.alt;
  }
  function open(i) { last = document.activeElement; show(i); box.classList.add("open"); box.querySelector(".lb-close").focus(); }
  function close() { box.classList.remove("open"); if (last) last.focus(); }
  shots.forEach(function (b, i) { b.addEventListener("click", function () { open(i); }); });
  box.querySelector(".lb-prev").addEventListener("click", function (e) { e.stopPropagation(); show(idx - 1); });
  box.querySelector(".lb-next").addEventListener("click", function (e) { e.stopPropagation(); show(idx + 1); });
  box.querySelector(".lb-close").addEventListener("click", close);
  box.addEventListener("click", function (e) { if (e.target === box) close(); });
  document.addEventListener("keydown", function (e) {
    if (!box.classList.contains("open")) return;
    if (e.key === "Escape") close();
    else if (e.key === "ArrowLeft") show(idx - 1);
    else if (e.key === "ArrowRight") show(idx + 1);
  });
})();
