"use strict";

(() => {
  if (window.secretAccess && window.secretAccess.isGranted()) {
    return;
  }

  const returnTo = `${window.location.pathname}${window.location.search}${window.location.hash}`;
  const unlockUrl = new URL("/secrets", window.location.origin);
  unlockUrl.searchParams.set("returnTo", returnTo);
  window.location.replace(unlockUrl.href);
})();
