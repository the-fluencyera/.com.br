/* =========================================================
   Configurações editáveis
   ========================================================= */
const CONFIG = {
  whatsapp: "5582933005496",
  form: "https://the-fluencyera.github.io/form/",   // para quem ainda não escolheu um plano
};

/* ---------- Menu mobile ---------- */
const nav = document.getElementById("nav");
const toggle = document.getElementById("navToggle");
const menu = document.getElementById("navMenu");
const setMenu = (open) => {
  menu.classList.toggle("is-open", open);
  toggle.setAttribute("aria-expanded", open);
};
toggle.addEventListener("click", () => setMenu(!menu.classList.contains("is-open")));
menu.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setMenu(false)));
addEventListener("scroll", () => nav.classList.toggle("is-scrolled", scrollY > 10), { passive: true });

/* ---------- Link ativo no menu ---------- */
const links = [...menu.querySelectorAll('a[href^="#"]:not(.btn)')];
const spy = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (!e.isIntersecting) return;
    links.forEach((l) => l.classList.toggle("is-active", l.getAttribute("href") === "#" + e.target.id));
  });
}, { rootMargin: "-45% 0px -50% 0px" });
links.forEach((l) => { const s = document.querySelector(l.getAttribute("href")); if (s) spy.observe(s); });

/* ---------- Animação ao rolar ---------- */
const io = new IntersectionObserver((entries) => {
  entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); } });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

/* ---------- Depoimentos (carrossel) ---------- */
const items = [...document.querySelectorAll(".testi__item")];
const dots = document.getElementById("testiDots");
let cur = 0, auto;
items.forEach((_, i) => {
  const b = document.createElement("button");
  b.setAttribute("role", "tab"); b.setAttribute("aria-label", "Depoimento " + (i + 1));
  b.addEventListener("click", () => { show(i); restart(); });
  dots.appendChild(b);
});
function show(i) {
  cur = i;
  items.forEach((el, n) => el.classList.toggle("is-active", n === i));
  [...dots.children].forEach((b, n) => b.setAttribute("aria-selected", n === i));
}
const restart = () => { clearInterval(auto); auto = setInterval(() => show((cur + 1) % items.length), 7000); };
show(0); restart();

/* ---------- Contato ----------
   Sem plano escolhido  → os botões de contato levam ao formulário.
   Com plano escolhido  → eles levam ao WhatsApp com a mensagem pronta. */
const plans = [...document.querySelectorAll(".plan")];
const contactBtns = [...document.querySelectorAll(".js-contact")];
const finalPlan = document.getElementById("finalPlan");
const wa = (text) => `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(text)}`;
plans.forEach((p) => {
  p.querySelector(".plan__cta").addEventListener("click", () => {
    const name = p.dataset.plan;
    const price = p.querySelector(".opt__price").textContent + (p.dataset.note ? " " + p.dataset.note : "");
    const url = wa(`Olá! Tenho interesse no plano ${name} (${price}) da The Fluency Era e quero fazer parte. Podemos conversar?`);
    contactBtns.forEach((b) => (b.href = url));
    finalPlan.hidden = false;
    finalPlan.textContent = `${name} · ${price}`;
  });
});

/* ---------- Perguntas frequentes: abre uma por vez ---------- */
const faqs = [...document.querySelectorAll("#faq details")];
faqs.forEach((d) => d.addEventListener("toggle", () => {
  if (d.open) faqs.forEach((o) => { if (o !== d) o.open = false; });
}));
