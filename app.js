
const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".desktop-nav");

menuButton?.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(open));
});

nav?.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuButton?.setAttribute("aria-expanded", "false");
  });
});

// تصفية السيارات
const filters = document.querySelectorAll(".filter");
const cards = document.querySelectorAll(".car-card");

filters.forEach(filter => {
  filter.addEventListener("click", () => {
    filters.forEach(item => item.classList.remove("active"));
    filter.classList.add("active");

    const category = filter.dataset.filter;

    cards.forEach(card => {
      card.hidden = category !== "all" && card.dataset.category !== category;
    });
  });
});

// نموذج التواصل التجريبي
document.querySelector("#lead-form")?.addEventListener("submit", event => {
  event.preventDefault();

  const note = document.querySelector("#form-note");

  note.textContent =
    "تم اختبار النموذج بنجاح. يلزم ربطه برقم التواصل أو نظام إدارة العملاء قبل استقبال طلبات حقيقية.";

  note.classList.add("form-success");
});

// حركة صورة الواجهة الرئيسية
const hero = document.querySelector(".hero");
const heroImage = document.querySelector(".hero-image");

let pointerX = 0;
let pointerY = 0;

hero?.addEventListener("pointermove", event => {
  if (
    event.pointerType === "touch" ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  ) return;

  const rect = hero.getBoundingClientRect();

  pointerX = (event.clientX - rect.left) / rect.width - 0.5;
  pointerY = (event.clientY - rect.top) / rect.height - 0.5;

  heroImage.style.transform =
    `scale(1.04) translate(${pointerX * -10}px, ${pointerY * -7}px)`;
});

hero?.addEventListener("pointerleave", () => {
  heroImage.style.transform = "";
});
