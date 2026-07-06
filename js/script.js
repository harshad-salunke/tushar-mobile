// Shared interaction layer for all pages.
const $ = (selector, scope = document) => scope.querySelector(selector);
const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];

document.body.classList.add("loading");

window.addEventListener("load", () => {
  $(".loader")?.classList.add("is-hidden");
  document.body.classList.remove("loading");
});

const navLinks = $(".nav__links");
$(".menu-toggle")?.addEventListener("click", () => navLinks?.classList.toggle("open"));

const currentPage = location.pathname.split("/").pop() || "index.html";
$$(".nav__links a, .footer a").forEach((link) => {
  if (link.getAttribute("href") === currentPage) link.classList.add("active");
});

const savedTheme = localStorage.getItem("tms-theme");
if (savedTheme) document.documentElement.dataset.theme = savedTheme;

$(".theme-toggle")?.addEventListener("click", () => {
  const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  document.documentElement.dataset.theme = next;
  localStorage.setItem("tms-theme", next);
});

window.addEventListener("scroll", () => {
  const height = document.documentElement.scrollHeight - innerHeight;
  const progress = height > 0 ? (scrollY / height) * 100 : 0;
  $(".progress")?.style.setProperty("width", `${progress}%`);
});

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) entry.target.classList.add("visible");
    });
  },
  { threshold: 0.12 }
);

$$(".reveal, .card, .section__head, .split").forEach((item) => revealObserver.observe(item));

const counterObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting || entry.target.dataset.done) return;
      entry.target.dataset.done = "true";
      const target = Number(entry.target.dataset.count || 0);
      const suffix = entry.target.dataset.suffix || "";
      const start = performance.now();
      const duration = 1300;
      const tick = (now) => {
        const progress = Math.min((now - start) / duration, 1);
        entry.target.textContent = `${Math.floor(target * progress)}${suffix}`;
        if (progress < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
  },
  { threshold: 0.45 }
);

$$("[data-count]").forEach((counter) => counterObserver.observe(counter));

$(".back-top")?.addEventListener("click", () => scrollTo({ top: 0, behavior: "smooth" }));

$$(".faq-item button").forEach((button) => {
  button.addEventListener("click", () => button.closest(".faq-item").classList.toggle("open"));
});

const lightbox = $(".lightbox");
$$(".gallery-item img").forEach((image) => {
  image.addEventListener("click", () => {
    $(".lightbox img").src = image.src;
    lightbox?.classList.add("open");
  });
});
lightbox?.addEventListener("click", () => lightbox.classList.remove("open"));

const productGrid = $(".product-grid");
const filterInputs = $$(".product-filter");
const applyFilters = () => {
  if (!productGrid) return;
  const query = ($("#productSearch")?.value || "").toLowerCase();
  const brand = $("#brandFilter")?.value || "all";
  const category = $("#categoryFilter")?.value || "all";
  const price = $("#priceFilter")?.value || "all";

  $$(".product-card", productGrid).forEach((card) => {
    const matchesQuery = card.dataset.name.toLowerCase().includes(query);
    const matchesBrand = brand === "all" || card.dataset.brand === brand;
    const matchesCategory = category === "all" || card.dataset.category === category;
    const cardPrice = Number(card.dataset.price);
    const matchesPrice =
      price === "all" ||
      (price === "under15000" && cardPrice < 15000) ||
      (price === "15000to30000" && cardPrice >= 15000 && cardPrice <= 30000) ||
      (price === "above30000" && cardPrice > 30000);
    card.style.display = matchesQuery && matchesBrand && matchesCategory && matchesPrice ? "" : "none";
  });
};
filterInputs.forEach((input) => input.addEventListener("input", applyFilters));

$(".contact-form")?.addEventListener("submit", (event) => {
  event.preventDefault();
  const message = $(".form-message");
  if (message) {
    message.textContent = "Thank you. We will call you shortly with the best available option.";
    message.style.color = "#22c55e";
  }
  event.currentTarget.reset();
});
