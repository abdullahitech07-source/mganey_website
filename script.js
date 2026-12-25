const body = document.body;
const themeToggle = document.getElementById("themeToggle");
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (localStorage.getItem("mganey-theme") === "dark") body.classList.add("dark");
function updateThemeButton() {
  const dark = body.classList.contains("dark");
  themeToggle.setAttribute("aria-label", dark ? "Switch to light mode" : "Switch to dark mode");
  themeToggle.title = dark ? "Switch to light mode" : "Switch to dark mode";
}
updateThemeButton();

themeToggle.addEventListener("click", () => {
  body.classList.toggle("dark");
  localStorage.setItem("mganey-theme", body.classList.contains("dark") ? "dark" : "light");
  updateThemeButton();
});

menuToggle.addEventListener("click", () => {
  const open = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
});
navLinks.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  navLinks.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
}));

const filterButtons = [...document.querySelectorAll(".filter-chip")];
const cards = [...document.querySelectorAll(".product-card")];
const emptyState = document.getElementById("emptyState");

function filterProducts(category) {
  let visible = 0;
  cards.forEach(card => {
    const show = category === "All" || card.dataset.category === category;
    card.classList.toggle("hidden", !show);
    if (show) visible++;
  });
  filterButtons.forEach(button => {
    const active = button.dataset.filter === category;
    button.classList.toggle("selected", active);
    button.setAttribute("aria-pressed", String(active));
  });
  emptyState.hidden = visible !== 0;
}
filterButtons.forEach(button => button.addEventListener("click", () => filterProducts(button.dataset.filter)));
document.getElementById("year").textContent = new Date().getFullYear();
