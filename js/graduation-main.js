function initializeClock() {
  const time = document.getElementById("time");
  const copyright = document.getElementById("copyright");

  function updateTime() {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, "0");
    const day = String(now.getDate()).padStart(2, "0");
    const hour = String(now.getHours()).padStart(2, "0");
    const minute = String(now.getMinutes()).padStart(2, "0");
    time.textContent = `${year}-${month}-${day} / ${hour}:${minute}`;
  }

  copyright.innerHTML = `&copy; ${new Date().getFullYear()} Paphana Yiwsiw`;
  updateTime();
  window.setInterval(updateTime, 30000);
}

initializeClock();

requestAnimationFrame(() => {
  document.body.classList.add("site-ready");
});
