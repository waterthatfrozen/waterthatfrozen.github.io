(function () {
  const storageKey = "paphana-portfolio-theme";
  const root = document.documentElement;
  const systemTheme = window.matchMedia("(prefers-color-scheme: dark)");

  function getSavedTheme() {
    try {
      return localStorage.getItem(storageKey);
    } catch (_error) {
      return null;
    }
  }

  function getTheme() {
    const savedTheme = getSavedTheme();
    if (savedTheme === "light" || savedTheme === "dark") {
      return savedTheme;
    }
    return systemTheme.matches ? "dark" : "light";
  }

  function setTheme(theme, shouldSave) {
    root.dataset.theme = theme;
    root.style.colorScheme = theme;

    if (shouldSave) {
      try {
        localStorage.setItem(storageKey, theme);
      } catch (_error) {
        // The selected theme still applies when storage is unavailable.
      }
    }

    const toggle = document.querySelector(".theme-toggle");
    if (toggle) {
      const isDark = theme === "dark";
      toggle.setAttribute("aria-pressed", String(isDark));
      toggle.setAttribute("aria-label", `Switch to ${isDark ? "light" : "dark"} mode`);
      toggle.setAttribute("title", `Switch to ${isDark ? "light" : "dark"} mode`);
      toggle.querySelector(".theme-toggle__label").textContent = isDark ? "Light" : "Dark";
      toggle.querySelector("i").className = isDark ? "bi bi-sun-fill" : "bi bi-moon-stars-fill";
    }
  }

  setTheme(getTheme(), false);

  function buildThemeToggle() {
    if (document.querySelector(".theme-toggle")) return;

    const toggle = document.createElement("button");
    toggle.type = "button";
    toggle.className = "theme-toggle";
    toggle.innerHTML = '<i aria-hidden="true"></i><span class="theme-toggle__label"></span>';
    toggle.addEventListener("click", function () {
      setTheme(root.dataset.theme === "dark" ? "light" : "dark", true);
    });

    const headerContainer = document.querySelector(".nav-header-bar .container");
    if (headerContainer) {
      let controls = headerContainer.querySelector(".site-controls");
      if (!controls) {
        controls = document.createElement("div");
        controls.className = "site-controls";
        const trailingLink = headerContainer.querySelector(":scope > a");
        if (trailingLink) controls.appendChild(trailingLink);
        headerContainer.appendChild(controls);
      }
      controls.appendChild(toggle);
    } else {
      toggle.classList.add("theme-toggle--floating");
      document.body.appendChild(toggle);
    }

    setTheme(root.dataset.theme, false);
  }

  function enableRevealMotion() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const selector = [
      ".box-link",
      ".box-danger-link",
      ".box-construct-link",
      ".list-group-item",
      "#project-list > div",
      "#profile-list > div",
      ".filter-section",
      ".image-container",
    ].join(",");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-revealed");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -24px" },
    );

    function registerElements(scope) {
      const elements = scope.matches && scope.matches(selector)
        ? [scope]
        : scope.querySelectorAll
          ? scope.querySelectorAll(selector)
          : [];

      elements.forEach((element, index) => {
        if (element.dataset.revealReady) return;
        if (document.body.classList.contains("home-page") && element.closest("#intro")) return;
        element.dataset.revealReady = "true";
        element.style.setProperty("--reveal-delay", `${Math.min(index, 6) * 45}ms`);
        observer.observe(element);
      });
    }

    registerElements(document);
    const main = document.querySelector("main");
    if (main) {
      const mutationObserver = new MutationObserver((mutations) => {
        mutations.forEach((mutation) => {
          mutation.addedNodes.forEach((node) => {
            if (node.nodeType === Node.ELEMENT_NODE) registerElements(node);
          });
        });
      });
      mutationObserver.observe(main, { childList: true, subtree: true });
    }
  }

  document.addEventListener("DOMContentLoaded", function () {
    buildThemeToggle();
    enableRevealMotion();
    requestAnimationFrame(() => document.body.classList.add("site-ready"));
  });

  systemTheme.addEventListener("change", function (event) {
    if (!getSavedTheme()) setTheme(event.matches ? "dark" : "light", false);
  });
})();
