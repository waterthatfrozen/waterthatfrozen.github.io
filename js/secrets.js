"use strict";

(() => {
  const form = document.getElementById("secret-unlock-form");
  const passwordInput = document.getElementById("secret-password");
  const unlockButton = document.getElementById("secret-unlock-button");
  const status = document.getElementById("secret-password-status");
  const lockScreen = document.getElementById("secret-lock");
  const protectedContent = document.getElementById("secret-content");
  const access = window.secretAccess;

  if (
    !form ||
    !passwordInput ||
    !unlockButton ||
    !status ||
    !lockScreen ||
    !protectedContent
  ) {
    return;
  }

  if (!access) {
    status.textContent = "The access configuration could not be loaded.";
    status.className = "mt-2 mb-0 text-danger";
    unlockButton.disabled = true;
    return;
  }

  const passwordConfig = access.config;

  const base64ToBytes = (value) =>
    Uint8Array.from(atob(value), (character) => character.charCodeAt(0));

  const expectedHash = base64ToBytes(passwordConfig.hash);

  const hashesMatch = (actualHash) => {
    if (actualHash.length !== expectedHash.length) {
      return false;
    }

    let difference = 0;
    actualHash.forEach((byte, index) => {
      difference |= byte ^ expectedHash[index];
    });
    return difference === 0;
  };

  const derivePasswordHash = async (password) => {
    const encoder = new TextEncoder();
    const passwordKey = await window.crypto.subtle.importKey(
      "raw",
      encoder.encode(password),
      "PBKDF2",
      false,
      ["deriveBits"],
    );
    const hash = await window.crypto.subtle.deriveBits(
      {
        name: "PBKDF2",
        salt: base64ToBytes(passwordConfig.salt),
        iterations: passwordConfig.iterations,
        hash: "SHA-256",
      },
      passwordKey,
      256,
    );

    return new Uint8Array(hash);
  };

  const getProtectedReturnPath = () => {
    const returnTo = new URLSearchParams(window.location.search).get(
      "returnTo",
    );
    if (!returnTo) {
      return null;
    }

    const destination = new URL(returnTo, window.location.origin);
    const allowedPaths = new Set([
      "/pdfs",
      "/pdfs.html",
      "/videos",
      "/videos.html",
    ]);

    if (
      destination.origin !== window.location.origin ||
      !allowedPaths.has(destination.pathname)
    ) {
      return null;
    }

    return `${destination.pathname}${destination.search}${destination.hash}`;
  };

  const revealProtectedContent = (moveFocus = false) => {
    const returnPath = getProtectedReturnPath();
    if (returnPath) {
      window.location.replace(returnPath);
      return;
    }

    lockScreen.hidden = true;
    protectedContent.hidden = false;
    if (moveFocus) {
      document.getElementById("secret-content-heading").focus();
    }
  };

  if (access.isGranted()) {
    revealProtectedContent();
    return;
  }

  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    if (!passwordInput.value) {
      status.textContent = "Enter the keyword to continue.";
      status.className = "mt-2 mb-0 text-danger";
      passwordInput.setAttribute("aria-invalid", "true");
      passwordInput.focus();
      return;
    }

    unlockButton.disabled = true;
    passwordInput.classList.remove("is-invalid");
    passwordInput.removeAttribute("aria-invalid");
    status.textContent = "Checking keyword...";
    status.className = "mt-2 mb-0 text-secondary";

    try {
      const enteredHash = await derivePasswordHash(passwordInput.value);

      if (!hashesMatch(enteredHash)) {
        passwordInput.value = "";
        passwordInput.classList.add("is-invalid");
        passwordInput.setAttribute("aria-invalid", "true");
        status.textContent = "Incorrect keyword. Please try again.";
        status.className = "mt-2 mb-0 text-danger";
        passwordInput.focus();
        return;
      }

      if (!access.grant()) {
        status.textContent =
          "Your browser blocked local storage, so access could not be saved.";
        status.className = "mt-2 mb-0 text-danger";
        return;
      }

      form.reset();
      revealProtectedContent(true);
    } catch (error) {
      status.textContent =
        "Password checking is unavailable in this browser. Please try a current browser over HTTPS.";
      status.className = "mt-2 mb-0 text-danger";
      console.error("Unable to verify the secret-page keyword.", error);
    } finally {
      unlockButton.disabled = false;
    }
  });
})();
