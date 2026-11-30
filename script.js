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

const faviconLink = document.getElementById("printpro-favicon");
if (faviconLink) {
  const favicon = document.createElement("canvas");
  favicon.width = 64;
  favicon.height = 64;
  const context = favicon.getContext("2d");
  if (context) {
    const renderFavicon = (logo) => {
      context.fillStyle = "#ed1c24";
      context.beginPath();
      context.arc(32, 32, 30, 0, Math.PI * 2);
      context.fill();
      context.fillStyle = "#fff";
      context.font = "bold 42px Arial, sans-serif";
      context.fillText("P", 13, 47);
      context.fillStyle = "#ffd800";
      context.fillRect(43, 9, 7, 7);
      context.fillStyle = "#21a8e0";
      context.fillRect(51, 9, 7, 7);
      if (logo && logo.naturalWidth > 0) {
        context.fillStyle = "#fff";
        context.fillRect(0, 0, 64, 64);
        context.drawImage(logo, logo.naturalWidth * 0.06, logo.naturalHeight * 0.73, logo.naturalWidth * 0.3, logo.naturalHeight * 0.14, 2, 17, 60, 30);
      }
      faviconLink.href = favicon.toDataURL("image/png");
    };
    const logo = document.querySelector(".brand-logo-frame img");
    renderFavicon(logo && logo.complete ? logo : null);
    if (logo && !logo.complete) logo.addEventListener("load", () => renderFavicon(logo), { once: true });
  }
}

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

const portfolioGallery = document.getElementById("portfolioGallery");
if (portfolioGallery) {
  const portfolioCards = [...portfolioGallery.querySelectorAll(".portfolio-card")];
  const pageSize = 9;
  const pageCount = Math.ceil(portfolioCards.length / pageSize);
  const previousButton = document.getElementById("portfolioPrevious");
  const nextButton = document.getElementById("portfolioNext");
  const pageStatus = document.getElementById("portfolioPageStatus");
  const currentPageLabel = document.getElementById("portfolioCurrentPage");
  const totalPagesLabel = document.getElementById("portfolioTotalPages");
  const progressBar = document.getElementById("portfolioProgress");
  let currentPage = 1;

  const showPage = () => {
    const firstItem = (currentPage - 1) * pageSize;
    const lastItem = Math.min(firstItem + pageSize, portfolioCards.length);
    portfolioCards.forEach((card, index) => {
      card.hidden = index < firstItem || index >= lastItem;
    });
    previousButton.disabled = currentPage === 1;
    nextButton.disabled = currentPage === pageCount;
    currentPageLabel.textContent = String(currentPage).padStart(2, "0");
    totalPagesLabel.textContent = String(pageCount).padStart(2, "0");
    pageStatus.textContent = `Showing designs ${firstItem + 1}–${lastItem} of ${portfolioCards.length}`;
    progressBar.style.width = `${(currentPage / pageCount) * 100}%`;
  };

  previousButton.addEventListener("click", () => {
    if (currentPage > 1) {
      currentPage -= 1;
      showPage();
      portfolioGallery.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });
  nextButton.addEventListener("click", () => {
    if (currentPage < pageCount) {
      currentPage += 1;
      showPage();
      portfolioGallery.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });
  showPage();
}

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
