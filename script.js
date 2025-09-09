// Ano automático no rodapé
document.getElementById("year").textContent = new Date().getFullYear();

// Menu responsivo
const toggle = document.querySelector(".nav-toggle");
const menu = document.getElementById("menu");
if (toggle) {
  toggle.addEventListener("click", () => {
    const open = toggle.getAttribute("aria-expanded") === "true";
    toggle.setAttribute("aria-expanded", String(!open));
    menu.classList.toggle("open");
  });
}

// Lightbox simples para a galeria
const lightbox = document.getElementById("lightbox");
const lbImg = lightbox.querySelector(".lightbox-img");
const lbCap = lightbox.querySelector(".lightbox-caption");
const lbClose = lightbox.querySelector(".lightbox-close");

document.querySelectorAll(".gallery img").forEach(img => {
  img.addEventListener("click", () => {
    lbImg.src = img.src;
    lbImg.alt = img.alt;
    lbCap.textContent = img.closest("figure")?.querySelector("figcaption")?.textContent || "";
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
  });
});

lbClose.addEventListener("click", () => {
  lightbox.classList.remove("open");
  lightbox.setAttribute("aria-hidden", "true");
});
lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox) lbClose.click();
});

// Melhoria: fechar com ESC
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && lightbox.classList.contains("open")) lbClose.click();
});

// Acessibilidade
const accBtn = document.getElementById("accessibility-btn");
const accMenu = document.getElementById("accessibility-menu");
accBtn.addEventListener("click", () => {
  const hidden = accMenu.hasAttribute("hidden");
  if (hidden) {
    accMenu.removeAttribute("hidden");
  } else {
    accMenu.setAttribute("hidden", "");
  }
});

// Alto contraste
document.getElementById("toggle-contrast").addEventListener("click", () => {
  document.body.classList.toggle("high-contrast");
});

// Aumentar letras
document.getElementById("toggle-font").addEventListener("click", () => {
  document.body.classList.toggle("large-font");
});

// Descrição das imagens
document.getElementById("toggle-descriptions").addEventListener("click", () => {
  document.querySelectorAll(".gallery figcaption").forEach(caption => {
    caption.classList.toggle("desc-visible");
  });
});
