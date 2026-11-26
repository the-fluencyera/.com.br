/* =========================================================
   Configurações editáveis
   ========================================================= */
const CONFIG = {
  whatsapp: "5582933005496",
  form: "https://the-fluencyera.github.io/form/",   // para quem ainda não escolheu um plano
  // Fim da promoção: 30/11/2026 às 23h59 (horário de Brasília)
  deadline: "2026-11-30T23:59:00-03:00",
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

/* ---------- Contagem regressiva ---------- */
const cd = document.getElementById("countdown");
const deadline = new Date(CONFIG.deadline).getTime();
const pad = (n) => String(n).padStart(2, "0");
function tick() {
  const diff = deadline - Date.now();
  if (diff <= 0) { cd.innerHTML = '<p class="eyebrow">Reservas encerradas</p>'; return clearInterval(timer); }
  const v = { d: Math.floor(diff / 864e5), h: Math.floor(diff / 36e5) % 24, m: Math.floor(diff / 6e4) % 60, s: Math.floor(diff / 1e3) % 60 };
  for (const k in v) cd.querySelector(`[data-u="${k}"]`).textContent = pad(v[k]);
}
const timer = setInterval(tick, 1000); tick();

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

/* ---------- Valores: escolher 3x ou 8x em cada plano ---------- */
const plans = [...document.querySelectorAll(".plan")];
plans.forEach((p) => {
  const opts = [...p.querySelectorAll(".opt")];
  opts.forEach((o) => o.addEventListener("click", () => {
    opts.forEach((x) => { x.classList.toggle("is-on", x === o); x.setAttribute("aria-checked", x === o); });
  }));
});

/* ---------- Contato ----------
   Sem plano escolhido  → botões "Falar com a teacher" levam ao formulário.
   Com plano escolhido  → o botão final vira WhatsApp com mensagem pronta. */
const contactBtns = [...document.querySelectorAll(".js-contact")];
const finalPlan = document.getElementById("finalPlan");
const wa = (text) => `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(text)}`;
plans.forEach((p) => {
  p.querySelector(".plan__cta").addEventListener("click", () => {
    const name = p.dataset.plan;
    const o = p.querySelector(".opt.is-on");
    const price = `${o.dataset.price} (${o.dataset.label})`;
    const url = wa(`Oi, Laura! Vi a condição de Black Friday da The Fluency Era e tenho interesse no ${name} — ${price}. Podemos conversar?`);
    contactBtns.forEach((b) => (b.href = url));
    document.getElementById("waBtn").textContent = "Chamar no WhatsApp";
    finalPlan.hidden = false;
    finalPlan.textContent = `${name} · ${price}`;
  });
});

/* ---------- Perguntas frequentes: abre uma por vez ---------- */
const faqs = [...document.querySelectorAll("#faq details")];
faqs.forEach((d) => d.addEventListener("toggle", () => {
  if (d.open) faqs.forEach((o) => { if (o !== d) o.open = false; });
}));
