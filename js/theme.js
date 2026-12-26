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

  const primaryNavigation = [
    ["Profile", "/profile"],
    ["Projects", "/projects"],
    ["Gallery", "/gallery-main"],
    ["Contacts", "/contacts"],
  ];

  function buildContentNavigation() {
    if (document.body.classList.contains("home-page")) return;

    const headerContainer = document.querySelector(".nav-header-bar .container");
    if (!headerContainer) return;

    const currentPath = window.location.pathname.replace(/\.html$/, "");
    const homeLink = document.createElement("a");
    homeLink.className = "site-home-link";
    homeLink.href = "/";
    homeLink.setAttribute("aria-label", "Back to home");
    homeLink.innerHTML = '<i class="bi bi-arrow-left" aria-hidden="true"></i><span>Home</span>';

    const navigation = document.createElement("nav");
    navigation.className = "home-nav content-nav";
    navigation.setAttribute("aria-label", "Main navigation");

    primaryNavigation.forEach(([label, href]) => {
      const link = document.createElement("a");
      link.href = href;
      link.textContent = label;
      if (currentPath === href) link.setAttribute("aria-current", "page");
      navigation.appendChild(link);
    });

    headerContainer.replaceChildren(homeLink, navigation);
    headerContainer.classList.add("site-navigation");
  }

  function loadSiteRefinementStyles() {
    if (document.querySelector('link[data-site-refinement="true"]')) return;
    const stylesheet = document.createElement("link");
    stylesheet.rel = "stylesheet";
    stylesheet.href = "/css/site-refinement.css";
    stylesheet.dataset.siteRefinement = "true";
    document.head.appendChild(stylesheet);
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
    loadSiteRefinementStyles();
    buildContentNavigation();
    enableRevealMotion();
    requestAnimationFrame(() => document.body.classList.add("site-ready"));
  });
})();
