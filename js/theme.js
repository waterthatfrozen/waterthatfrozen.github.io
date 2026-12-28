(function () {
  const storageKey = "paphana-portfolio-theme";
  const root = document.documentElement;

  root.dataset.theme = "light";
  root.style.colorScheme = "light";
  try {
    localStorage.removeItem(storageKey);
  } catch (_error) {
    // The site remains light when storage is unavailable.
  }

  document.addEventListener("DOMContentLoaded", function () {
    requestAnimationFrame(() => document.body.classList.add("site-ready"));
  });
})();
