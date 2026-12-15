const lang = document.documentElement.lang;
const english = lang === "en";
const preview = document.querySelector(".preview");
const screenImage = preview.querySelector(".screen");
const previous = preview.querySelector(".prev");
const next = preview.querySelector(".next");
const slides = [
  ["quit", "Sigarasız geçen gün, saat ve dakika sayacı", "Days, hours and minutes since quitting"],
  ["program", "Pusula ile kişisel azaltma planı örneği (Premium)", "Example personal reduction plan (Premium)"],
  ["breath", "Rehberli nefes egzersizi", "Guided breathing exercise"]
];
let current = 0;

if (english) {
  document.title = "No More Smoking · Quit smoking on iPhone";
  document.querySelector('meta[name="description"]').content = document.querySelector(".intro p:lang(en)").textContent;
  preview.ariaLabel = "App preview";
  previous.ariaLabel = "Previous screen";
  next.ariaLabel = "Next screen";
}
document.querySelector('nav a[lang="' + lang + '"]').setAttribute("aria-current", "page");

function showSlide(index) {
  current = (index + slides.length) % slides.length;
  const [name, tr, en] = slides[current];
  preview.dataset.slide = name;
  const src = name + "-" + lang + ".webp";
  if (screenImage.getAttribute("src") !== src) screenImage.src = src;
  screenImage.alt = english ? en : tr;
  preview.querySelectorAll(".dots i").forEach((dot, i) => dot.classList.toggle("active", i === current));
}

showSlide(0);
preview.querySelectorAll("[hidden]").forEach(el => el.hidden = false);
previous.addEventListener("click", () => showSlide(current - 1));
next.addEventListener("click", () => showSlide(current + 1));

let start;
screenImage.addEventListener("pointerdown", event => {
  start = { x: event.clientX, y: event.clientY };
  screenImage.setPointerCapture(event.pointerId);
});
screenImage.addEventListener("pointerup", event => {
  if (!start) return;
  const dx = event.clientX - start.x;
  const dy = event.clientY - start.y;
  if (Math.abs(dx) > Math.max(36, Math.abs(dy))) showSlide(current + (dx < 0 ? 1 : -1));
  start = null;
});
screenImage.addEventListener("pointercancel", () => { start = null; });
