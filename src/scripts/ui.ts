// Mobile menu (burger, Esc, close on choice) and the sticky call bar on phones.
// Without scripts the menu is an open row of links and the bar stays hidden; the page works either way.

const header = document.querySelector<HTMLElement>("[data-header]");
const burger = document.querySelector<HTMLButtonElement>("[data-burger]");
const navEl = document.querySelector<HTMLElement>("[data-nav]");

function setMenu(open: boolean, restoreFocus = true): void {
  if (!header || !burger) return;
  burger.setAttribute("aria-expanded", String(open));
  burger.setAttribute("aria-label", open ? "Закрити меню" : "Відкрити меню");
  header.toggleAttribute("data-open", open);
  if (open) navEl?.querySelector<HTMLElement>("a")?.focus();
  else if (restoreFocus) burger.focus();
}

burger?.addEventListener("click", () => setMenu(burger.getAttribute("aria-expanded") !== "true"));
navEl?.querySelectorAll<HTMLAnchorElement>("[data-nav-link]").forEach((link) =>
  link.addEventListener("click", () => {
    if (burger?.getAttribute("aria-expanded") === "true") setMenu(false, false);
  }),
);
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && burger?.getAttribute("aria-expanded") === "true") setMenu(false);
});
window.matchMedia("(min-width: 1200px)").addEventListener("change", (e) => {
  if (e.matches && burger?.getAttribute("aria-expanded") === "true") setMenu(false, false);
});

// Sticky call bar: shown after the hero leaves the screen, hidden again in the contacts block.
const bar = document.querySelector<HTMLElement>("[data-callbar]");
const hero = document.getElementById("hero");
const contacts = document.getElementById("contacts");
if (bar && hero && contacts && "IntersectionObserver" in window) {
  let heroVisible = true;
  let contactsVisible = false;
  const update = (): void => {
    const show = !heroVisible && !contactsVisible;
    bar.classList.toggle("is-shown", show);
    bar.toggleAttribute("inert", !show);
  };
  new IntersectionObserver(([e]) => { heroVisible = e.isIntersecting; update(); }).observe(hero);
  new IntersectionObserver(([e]) => { contactsVisible = e.isIntersecting; update(); }, { rootMargin: "0px 0px -20% 0px" }).observe(contacts);
}
