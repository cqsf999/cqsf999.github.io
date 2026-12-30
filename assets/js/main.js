(function () {
  "use strict";

  // Mobile navigation toggle
  const toggle = document.getElementById("navToggle");
  const nav = document.getElementById("siteNav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      const open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.textContent = open ? "收起" : "目录";
    });
  }

  // Reading progress bar & back-to-top button
  const progress = document.getElementById("readProgress");
  const toTop = document.getElementById("toTop");

  function onScroll() {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    const docHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    if (progress) {
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
      progress.style.width = pct + "%";
    }
    if (toTop) {
      toTop.classList.toggle("is-show", scrollTop > 360);
    }
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  if (toTop) {
    toTop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  // Filter buttons on version comparison page (banben.html)
  const filterBtns = document.querySelectorAll("[data-filter]");
  const filterItems = document.querySelectorAll("[data-category]");
  if (filterBtns.length && filterItems.length) {
    filterBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        const target = btn.getAttribute("data-filter");
        filterBtns.forEach(function (b) {
          b.classList.toggle("is-active", b === btn);
          b.setAttribute("aria-pressed", b === btn ? "true" : "false");
        });
        filterItems.forEach(function (item) {
          const cat = item.getAttribute("data-category") || "";
          const show = target === "all" || cat.split(/\s+/).indexOf(target) !== -1;
          item.hidden = !show;
        });
      });
    });
  }
})();
