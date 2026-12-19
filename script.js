const body = document.body;
const nav = document.querySelector("nav");
const overlay = document.querySelector(".overlay");
const openMenu = document.querySelector(".open-menu");
const closeMenu = document.querySelector(".close-menu");
const dropdowns = document.querySelectorAll(".dropdown");

const ARROW_DOWN = "./assets/images/icon-arrow-down.svg";
const ARROW_UP = "./assets/images/icon-arrow-up.svg";

/* ---------- Mobile menu ---------- */
function setMenu(open) {
  nav.classList.toggle("active", open);
  overlay.classList.toggle("active", open);
  body.classList.toggle("menu-open", open);
}

openMenu.addEventListener("click", () => setMenu(true));
closeMenu.addEventListener("click", () => setMenu(false));
overlay.addEventListener("click", () => setMenu(false));

[openMenu, closeMenu].forEach((icon) => {
  icon.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      icon.click();
    }
  });
});

/* ---------- Dropdowns (click only, not hover) ---------- */
function setDropdown(dropdown, open) {
  dropdown.classList.toggle("open", open);
  const button = dropdown.querySelector(".nav-link");
  button.classList.toggle("link-open", open);
  button.setAttribute("aria-expanded", String(open));
  button.querySelector(".arrow").src = open ? ARROW_UP : ARROW_DOWN;
}

dropdowns.forEach((dropdown) => {
  dropdown.querySelector(".nav-link").addEventListener("click", (event) => {
    event.stopPropagation();
    const willOpen = !dropdown.classList.contains("open");
    // On desktop keep only one dropdown open at a time
    if (window.innerWidth > 768) dropdowns.forEach((d) => setDropdown(d, false));
    setDropdown(dropdown, willOpen);
  });
});

document.addEventListener("click", (event) => {
  if (window.innerWidth > 768 && !event.target.closest(".dropdown")) {
    dropdowns.forEach((d) => setDropdown(d, false));
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    dropdowns.forEach((d) => setDropdown(d, false));
    setMenu(false);
  }
});
