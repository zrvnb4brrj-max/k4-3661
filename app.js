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
      card.hidden = category !== "all" && card.dataset.category !== category;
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

hero?.addEventListener("pointermove", event => {
  if (
    event.pointerType === "touch" ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  ) return;

  const rect = hero.getBoundingClientRect();
  const x = (event.clientX - rect.left) / rect.width - 0.5;
  const y = (event.clientY - rect.top) / rect.height - 0.5;

  heroImage.style.transform =
    `scale(1.04) translate(${x * -10}px, ${y * -7}px)`;
});

hero?.addEventListener("pointerleave", () => {
  if (heroImage) heroImage.style.transform = "";
});

// CINEMATIC INTRO
(() => {
  const intro = document.querySelector("#cinematicIntro");
  const skip = document.querySelector("#introSkip");
  const video = document.querySelector("#introVideo");

  if (!intro) return;

  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  let endTimer;
  let lightTimer;

  const finishIntro = () => {
    clearTimeout(endTimer);
    clearTimeout(lightTimer);
    intro.classList.add("is-hidden");
    document.body.style.overflow = "";
    video?.pause();
  };

  if (reducedMotion) {
    finishIntro();
    return;
  }

  try {
    if (sessionStorage.getItem("kiaIntroPlayed")) {
      finishIntro();
      return;
    }
    sessionStorage.setItem("kiaIntroPlayed", "true");
  } catch (error) {
    // Continue without session storage.
  }

  document.body.style.overflow = "hidden";

  // Attempt muted autoplay for mobile and desktop browsers.
  if (video) {
    video.muted = true;
    video.playsInline = true;

    const playPromise = video.play();
    if (playPromise && typeof playPromise.catch === "function") {
      playPromise.catch(() => {
        // If autoplay is blocked, the poster remains visible.
      });
    }

    video.addEventListener("error", () => {
      intro.classList.add("video-unavailable");
    }, { once: true });
  }

  // Headlight flash effect near the end of the intro.
  lightTimer = setTimeout(() => {
    intro.classList.add("lights-on");
  }, 5200);

  // Keep the intro brief; then reveal the website.
  endTimer = setTimeout(() => {
    finishIntro();
  }, 8500);

  skip?.addEventListener("click", finishIntro, { once: true });
})();