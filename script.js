// Elementos principales de la interfaz
const root = document.documentElement;
const header = document.querySelector("#site-header");
const themeToggle = document.querySelector("#theme-toggle");
const menuToggle = document.querySelector("#menu-toggle");
const navLinks = document.querySelector("#nav-links");
const navAnchors = document.querySelectorAll(".nav-links a");

// Restaura el tema guardado o respeta la preferencia del sistema.
const savedTheme = localStorage.getItem("portfolio-theme");
const systemPrefersLight = window.matchMedia("(prefers-color-scheme: light)").matches;
const initialTheme = savedTheme || (systemPrefersLight ? "light" : "dark");
setTheme(initialTheme);

function setTheme(theme) {
  root.dataset.theme = theme;
  themeToggle.setAttribute("aria-label", theme === "dark" ? "Cambiar a modo claro" : "Cambiar a modo oscuro");
  document.querySelector('meta[name="color-scheme"]').content = theme === "dark" ? "dark light" : "light dark";
}

themeToggle.addEventListener("click", () => {
  const nextTheme = root.dataset.theme === "dark" ? "light" : "dark";
  setTheme(nextTheme);
  localStorage.setItem("portfolio-theme", nextTheme);
});

// Menú adaptable para pantallas pequeñas.
function closeMenu() {
  navLinks.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Abrir menú");
  document.body.classList.remove("menu-open");
}

menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  navLinks.classList.toggle("open", !isOpen);
  menuToggle.setAttribute("aria-expanded", String(!isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Abrir menú" : "Cerrar menú");
  document.body.classList.toggle("menu-open", !isOpen);
});

navAnchors.forEach((link) => link.addEventListener("click", closeMenu));
window.addEventListener("resize", () => {
  if (window.innerWidth > 820) closeMenu();
});

// Header y link activo según la sección visible.
const sections = [...document.querySelectorAll("main section[id]")];
function updateNavigation() {
  header.classList.toggle("scrolled", window.scrollY > 18);
  const scrollPosition = window.scrollY + 140;
  let current = "inicio";
  sections.forEach((section) => {
    if (scrollPosition >= section.offsetTop) current = section.id;
  });
  navAnchors.forEach((link) => link.classList.toggle("active", link.getAttribute("href") === `#${current}`));
}
window.addEventListener("scroll", updateNavigation, { passive: true });
updateNavigation();

// Aparición progresiva de bloques al hacer scroll.
const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));

// API pública sin key. Incluye fallback para conexión lenta o bloqueo CORS.
const insightCard = document.querySelector("#insight-card");
const insightBody = insightCard.querySelector(".insight-body");
const quoteText = document.querySelector("#quote-text");
const quoteAuthor = document.querySelector("#quote-author");
const insightButton = document.querySelector("#new-insight");
const fallbackQuotes = [
  { quote: "La simplicidad es la máxima sofisticación cuando resuelve el problema correcto.", author: "Insight local" },
  { quote: "Un buen sistema no solo funciona: también explica, conecta y permite decidir mejor.", author: "Insight local" },
  { quote: "La tecnología crea valor cuando reduce fricción y amplifica el criterio de las personas.", author: "Insight local" },
  { quote: "Construir es convertir incertidumbre en una solución útil, paso a paso.", author: "Insight local" }
];

async function loadInsight() {
  insightCard.classList.add("loading");
  insightBody.setAttribute("aria-busy", "true");
  insightButton.disabled = true;
  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 6000);
    const response = await fetch("https://dummyjson.com/quotes/random", { signal: controller.signal });
    clearTimeout(timeout);
    if (!response.ok) throw new Error("No fue posible obtener el insight");
    const data = await response.json();
    quoteText.textContent = data.quote;
    quoteAuthor.textContent = `— ${data.author}`;
  } catch (error) {
    const fallback = fallbackQuotes[Math.floor(Math.random() * fallbackQuotes.length)];
    quoteText.textContent = fallback.quote;
    quoteAuthor.textContent = `— ${fallback.author}`;
  } finally {
    insightCard.classList.remove("loading");
    insightBody.setAttribute("aria-busy", "false");
    insightButton.disabled = false;
  }
}
insightButton.addEventListener("click", loadInsight);
loadInsight();

// El formulario demuestra validación y feedback sin enviar información.
const contactForm = document.querySelector("#contact-form");
const formSuccess = document.querySelector("#form-success");
contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  formSuccess.classList.remove("show");
  requestAnimationFrame(() => formSuccess.classList.add("show"));
  contactForm.querySelector(".submit-button span").textContent = "Mensaje preparado";
});
contactForm.addEventListener("input", () => {
  formSuccess.classList.remove("show");
  contactForm.querySelector(".submit-button span").textContent = "Preparar mensaje";
});

// Los botones de proyectos entregan feedback visual sin requerir otra página.
const toast = document.querySelector("#project-toast");
const toastText = document.querySelector("#toast-text");
let toastTimeout;
document.querySelectorAll(".detail-link").forEach((button) => {
  button.addEventListener("click", () => {
    toastText.textContent = `${button.dataset.project}: caso destacado del portafolio.`;
    toast.classList.add("show");
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => toast.classList.remove("show"), 3000);
  });
});

document.querySelector("#current-year").textContent = new Date().getFullYear();
