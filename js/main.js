const timeSpan = document.getElementById("time");
const copyrightSpan = document.getElementById("copyright");
copyrightSpan.innerHTML = `&copy; ${new Date().getFullYear()} Paphana Yiwsiw`;

const getCurrentTimeString = () => {
  let currentTime = new Date();
  let hour = currentTime.getHours().toString().padStart(2, "0");
  let minute = currentTime.getMinutes().toString().padStart(2, "0");
  let day = currentTime.getDate().toString().padStart(2, "0");
  let month = (currentTime.getMonth() + 1).toString().padStart(2, "0");
  let year = currentTime.getFullYear();
  timeSpan.innerHTML = `${year}-${month}-${day} / ${hour}:${minute}`;
};

getCurrentTimeString();
setInterval(() => {
  const currentTime = new Date();
  if (currentTime.getSeconds() === 0) {
    getCurrentTimeString();
  }
}, 1000);

const homeBrand = document.querySelector(".home-brand");

if (homeBrand) {
  const setHomeBrandExpanded = (isExpanded) => {
    homeBrand.classList.toggle("is-expanded", isExpanded);
    homeBrand.setAttribute("aria-expanded", String(isExpanded));
    homeBrand.setAttribute(
      "aria-label",
      isExpanded ? "Close enlarged profile image" : "Enlarge profile image"
    );
  };

  homeBrand.addEventListener("click", () => {
    setHomeBrandExpanded(!homeBrand.classList.contains("is-expanded"));
  });

  homeBrand.addEventListener("pointerleave", (event) => {
    if (event.pointerType === "mouse") {
      setHomeBrandExpanded(false);
    }
  });

  homeBrand.addEventListener("blur", () => {
    setHomeBrandExpanded(false);
  });

  document.addEventListener("pointerdown", (event) => {
    if (!homeBrand.contains(event.target)) {
      setHomeBrandExpanded(false);
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      setHomeBrandExpanded(false);
    }
  });
}
