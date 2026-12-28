"use strict";

(() => {
  const setupArchiveHeaderFade = () => {
    const header = document.querySelector(".archive-header");
    if (!header) return;

    const contentScroller = document.querySelector(".archive-stage__content");
    let updateQueued = false;

    const updateHeader = () => {
      updateQueued = false;
      const scrollOffset = Math.max(
        window.scrollY || document.documentElement.scrollTop || 0,
        contentScroller?.scrollTop || 0,
      );
      header.classList.toggle("is-scrolled", scrollOffset > 32);
    };

    const queueHeaderUpdate = () => {
      if (updateQueued) return;
      updateQueued = true;
      window.requestAnimationFrame(updateHeader);
    };

    window.addEventListener("scroll", queueHeaderUpdate, { passive: true });
    contentScroller?.addEventListener("scroll", queueHeaderUpdate, { passive: true });
    updateHeader();
  };

  const revealPage = () => {
    setupArchiveHeaderFade();
    window.requestAnimationFrame(() => {
      document.body.classList.add("red-page-ready");
    });
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", revealPage, { once: true });
  } else {
    revealPage();
  }
})();
