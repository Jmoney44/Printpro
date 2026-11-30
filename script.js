const WHATSAPP_NUMBER = "2348098138992";

function buildWhatsAppLink(message) {
  const text = encodeURIComponent(message);
  return WHATSAPP_NUMBER
    ? `https://wa.me/${WHATSAPP_NUMBER}?text=${text}`
    : `https://wa.me/?text=${text}`;
}

document.querySelectorAll(".whatsapp-link").forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    window.open(buildWhatsAppLink(link.dataset.message || "Hello Printpro, I would like to request a quotation."), "_blank", "noopener");
  });
});

document.querySelectorAll(".brand-logo-frame img").forEach((image) => {
  const showFallback = () => image.parentElement.classList.add("logo-missing");
  image.addEventListener("error", showFallback, { once: true });
  if (image.complete && image.naturalWidth === 0) showFallback();
});

const menuToggle = document.querySelector(".menu-toggle");
const navMenu = document.querySelector(".nav-menu");
menuToggle.addEventListener("click", () => {
  const open = navMenu.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
});
navMenu.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));

document.querySelectorAll(".portfolio-filters button").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".portfolio-filters button").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    const filter = button.dataset.filter;
    document.querySelectorAll(".portfolio-item").forEach((item) => {
      item.classList.toggle("hidden-project", filter !== "all" && item.dataset.category !== filter);
    });
  });
});

const contactForm = document.getElementById("contactForm");
if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const message = [
      "Hello Printpro, I would like to make an enquiry.",
      `Name: ${data.get("name")}`,
      `Contact: ${data.get("contact")}`,
      `Service: ${data.get("service")}`,
      `Project details: ${data.get("details")}`
    ].join("\n");
    const status = document.getElementById("formStatus");
    status.textContent = "Opening WhatsApp with your enquiry...";
    window.open(buildWhatsAppLink(message), "_blank", "noopener");
  });
}

document.querySelectorAll(".year").forEach((element) => {
  element.textContent = new Date().getFullYear();
});
const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();
