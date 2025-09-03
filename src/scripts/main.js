const COMPONENTS_BASE = `/src/pages/components/`;

document.addEventListener("DOMContentLoaded", () => {
  loadComponents();
  enableNavbarScrollEffect();
  highlightNavOnScroll();
});

function loadComponents() {
  const load = (id, file) =>
    fetch(COMPONENTS_BASE + file)
      .then(res => res.text())
      .then(html => {
        const el = document.getElementById(id);
        if (el) el.innerHTML = html;
      })
      .catch(() => {});

  load("navbar-placeholder",   "navbar.html");
  load("footer-placeholder",   "footer.html");
  load("socials-placeholder",  "socials.html");
  load("whatsapp-placeholder", "whatsapp.html");
}

function enableNavbarScrollEffect() {
  window.addEventListener("scroll", () => {
    const navbar = document.querySelector(".navbar");
    if (!navbar) return;
    navbar.classList.toggle("scrolled", window.scrollY > 50);
  });
}

function highlightNavOnScroll() {
  window.addEventListener("scroll", () => {
    const sections = document.querySelectorAll("section[id]");
    const navLinks = document.querySelectorAll("nav ul li a");

    let currentSection = "";

    sections.forEach(section => {
      const top = section.offsetTop - 50;
      const height = section.clientHeight;
      if (window.scrollY >= top && window.scrollY < top + height) {
        currentSection = section.getAttribute("id");
      }
    });

    navLinks.forEach(link => {
      const href = link.getAttribute("href") || "";
      link.classList.toggle("active", currentSection && href.includes(`#${currentSection}`));
    });
  });
}

function openModal(imageSrc) {
  const modal = document.getElementById("modal");
  const modalImage = document.getElementById("modal-image");
  if (!modal || !modalImage) return;
  modal.style.display = "block";
  modalImage.src = imageSrc;
}

function closeModal() {
  const modal = document.getElementById("modal");
  if (modal) modal.style.display = "none";
}

window.openModal = openModal;
window.closeModal = closeModal;
