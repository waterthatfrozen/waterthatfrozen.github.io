"use strict";

(() => {
  const config = Object.freeze({
    salt: "vfqtm+Lh2OHubfq4dX7v5w==",
    hash: "3w07UzimQfTwmlBckJyw/xs0FXWmu+k6j8XbHTn2KCk=",
    iterations: 210000,
    storageKey: "secret-page-access-version",
  });

  const readStoredVersion = () => {
    try {
      return window.localStorage.getItem(config.storageKey);
    } catch (error) {
      console.warn("Unable to read the secret-page access grant.", error);
      return null;
    }
  };

  const removeStoredVersion = () => {
    try {
      window.localStorage.removeItem(config.storageKey);
    } catch (error) {
      console.warn("Unable to remove the secret-page access grant.", error);
    }
  };

  const isGranted = () => readStoredVersion() === config.hash;

  const grant = () => {
    try {
      window.localStorage.setItem(config.storageKey, config.hash);
      return isGranted();
    } catch (error) {
      console.warn("Unable to save the secret-page access grant.", error);
      return false;
    }
  };

  const storedVersion = readStoredVersion();
  if (storedVersion && storedVersion !== config.hash) {
    removeStoredVersion();
  }

  window.secretAccess = Object.freeze({ config, grant, isGranted });
})();
