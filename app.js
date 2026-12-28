
// MOBILE MENU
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

// CAR FILTERS
const filters = document.querySelectorAll(".filter");
const cards = document.querySelectorAll(".car-card");

filters.forEach(filter => {
  filter.addEventListener("click", () => {
    filters.forEach(item => item.classList.remove("active"));
    filter.classList.add("active");

    const category = filter.dataset.filter;

    cards.forEach(card => {
      card.hidden =
        category !== "all" &&
        card.dataset.category !== category;
    });
  });
});

// DEMO CONTACT FORM
document.querySelector("#lead-form")?.addEventListener("submit", event => {
  event.preventDefault();

  const note = document.querySelector("#form-note");

  note.textContent =
    "تم اختبار النموذج بنجاح. يلزم ربطه برقم التواصل أو نظام إدارة العملاء قبل استقبال طلبات حقيقية.";

  note.classList.add("form-success");
});

// HERO IMAGE MOVEMENT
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

// CINEMATIC INTRO
(() => {
  const intro = document.querySelector("#cinematicIntro");
  const skip = document.querySelector("#introSkip");

  if (!intro) return;

  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  const finishIntro = () => {
    intro.classList.add("is-hidden");
    document.body.style.overflow = "";
  };

  if (reducedMotion) {
    finishIntro();
    return;
  }

  // لا تعرض المقدمة أكثر من مرة في الجلسة نفسها
  try {
    if (sessionStorage.getItem("kiaIntroPlayed")) {
      finishIntro();
      return;
    }

    sessionStorage.setItem("kiaIntroPlayed", "true");
  } catch (error) {
    // إذا تعذر استخدام sessionStorage تستمر المقدمة بشكل طبيعي
  }

  document.body.style.overflow = "hidden";

  // تشغيل كشحة الأنوار البيضاء بعد توقف السيارة
  const lightTimer = setTimeout(() => {
    intro.classList.add("lights-on");
  }, 3900);

  // الانتقال إلى الموقع
  const endTimer = setTimeout(() => {
    finishIntro();
  }, 6200);

  // زر تخطي المقدمة
  skip?.addEventListener("click", () => {
    clearTimeout(lightTimer);
    clearTimeout(endTimer);
    finishIntro();
  });
})();
