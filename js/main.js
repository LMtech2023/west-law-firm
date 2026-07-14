(function () {
  "use strict";

  var NAV_BREAKPOINT = 1320;

  var body = document.body;
  var toggle = document.querySelector(".header__toggle");
  var nav = document.querySelector(".header__nav");
  var overlay = document.querySelector(".header__overlay");
  var topbar = document.querySelector(".topbar");
  var header = document.querySelector(".header");

  function isMobileNav() {
    return window.matchMedia("(max-width: " + NAV_BREAKPOINT + "px)").matches;
  }

  function setMenuOpen(open) {
    if (!toggle || !nav || !overlay) return;

    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    nav.classList.toggle("is-open", open);
    nav.setAttribute("aria-hidden", open ? "false" : String(isMobileNav()));
    overlay.classList.toggle("is-visible", open);
    overlay.setAttribute("aria-hidden", open ? "false" : "true");
    body.classList.toggle("is-menu-open", open);
  }

  function closeMenu() {
    setMenuOpen(false);
  }

  function openMenu() {
    setMenuOpen(true);
  }

  function toggleMenu() {
    var expanded = toggle.getAttribute("aria-expanded") === "true";
    setMenuOpen(!expanded);
  }

  function updateChromeHeight() {
    var height = 0;
    if (topbar) height += topbar.offsetHeight;
    if (header) height += header.offsetHeight;
    document.documentElement.style.setProperty(
      "--site-chrome-height",
      height + "px"
    );
  }

  function syncNavAria() {
    if (!nav) return;
    if (!isMobileNav()) {
      closeMenu();
      nav.setAttribute("aria-hidden", "false");
    } else if (toggle.getAttribute("aria-expanded") !== "true") {
      nav.setAttribute("aria-hidden", "true");
    }
  }

  if (toggle) {
    toggle.addEventListener("click", toggleMenu);
  }

  if (overlay) {
    overlay.addEventListener("click", closeMenu);
  }

  if (nav) {
    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", closeMenu);
    });
  }

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") closeMenu();
  });

  window.addEventListener("resize", function () {
    syncNavAria();
    updateChromeHeight();
  });

  var chromeTargets = [topbar, header].filter(Boolean);
  if (typeof ResizeObserver !== "undefined" && chromeTargets.length) {
    var observer = new ResizeObserver(updateChromeHeight);
    chromeTargets.forEach(function (el) {
      observer.observe(el);
    });
  }

  updateChromeHeight();
  syncNavAria();

  window.addEventListener("load", updateChromeHeight);

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(updateChromeHeight);
  }
})();
