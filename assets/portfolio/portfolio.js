const menu = document.querySelector(".menu");
const nav = document.querySelector("nav");
const sections = [...nav.querySelectorAll('.links a[href^="#"]')].map((link) => ({
  link,
  section: document.querySelector(link.hash),
}));

function expand(open) {
  menu.setAttribute("aria-expanded", String(open));
}

menu.hidden = false;
menu.addEventListener("click", () => expand(menu.getAttribute("aria-expanded") !== "true"));
nav.addEventListener("focusout", (event) => {
  if (event.relatedTarget && !nav.contains(event.relatedTarget)) expand(false);
});
document.addEventListener("click", (event) => {
  if (!nav.contains(event.target) || event.target.closest("a")) expand(false);
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menu.getAttribute("aria-expanded") === "true") {
    expand(false);
    menu.focus();
  }
});

function highlightSection() {
  const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 3;
  let current = sections.filter(({ section }) => section.getBoundingClientRect().top <= 112).pop();
  // Two short sections may share the same scroll position at the end of the page.
  if (atBottom) {
    current = sections.find(({ section }) => section === document.activeElement) || sections.at(-1);
  }
  for (const entry of sections) {
    if (entry === current) entry.link.setAttribute("aria-current", "location");
    else entry.link.removeAttribute("aria-current");
  }
}

window.addEventListener("scroll", highlightSection, { passive: true });
window.addEventListener("resize", highlightSection);
window.addEventListener("hashchange", highlightSection);
highlightSection();
