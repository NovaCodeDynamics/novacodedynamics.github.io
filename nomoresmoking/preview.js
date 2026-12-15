const picker = document.querySelector(".language select");
const preview = document.querySelector(".preview");
const screenImage = preview.querySelector(".screen");
const previous = preview.querySelector(".prev");
const next = preview.querySelector(".next");
const badge = document.querySelector(".store img");
const fields = document.querySelectorAll("[data-copy]");

// Keep Turkish in the HTML so the download link and content work without JavaScript.
const messages = {
  tr: {
    ...Object.fromEntries([...fields].map(el => [el.dataset.copy, el.textContent])),
    title: "iPhone için sigara bırakma uygulaması",
    language: "Dil", store: badge.alt, preview: "Uygulama önizlemesi",
    previous: "Önceki ekran", next: "Sonraki ekran",
    quitAlt: screenImage.alt, programAlt: "Pusula ile kişisel azaltma planı örneği (Premium)",
    breathAlt: "Rehberli nefes egzersizi"
  },
  en: {
    title: "Quit smoking on iPhone",
    headline: "Quit smoking.", pace: "At your pace.",
    description: "Quit today or cut down gradually. Track your smoke-free time and try a breathing exercise when cravings hit.",
    device: "For iPhone", purchases: "In-app purchases",
    time: "Smoke-free time", timeText: "See the days, hours and minutes since your last cigarette.",
    plan: "Gradual reduction", planText: "Set a daily target, log each cigarette and see how your habits change.",
    breathing: "Guided breathing", breathingText: "When a craving hits, open Quick SOS and breathe along with the guide.",
    privacy: "Privacy policy", support: "Support",
    language: "Language", store: "Download on the App Store", preview: "App preview",
    previous: "Previous screen", next: "Next screen",
    quitAlt: "Days, hours and minutes since quitting", programAlt: "Example personal reduction plan (Premium)",
    breathAlt: "Guided breathing exercise"
  },
  es: {
    title: "Deja de fumar con tu iPhone",
    headline: "Deja de fumar.", pace: "A tu ritmo.",
    description: "Deja de fumar hoy o reduce tu consumo poco a poco. Lleva la cuenta del tiempo sin fumar y prueba los ejercicios de respiración.",
    device: "Para iPhone", purchases: "Compras dentro de la app",
    time: "Tiempo sin fumar", timeText: "Consulta cuántos días, horas y minutos han pasado desde tu último cigarrillo.",
    plan: "Reducción gradual", planText: "Fija una meta diaria, registra cada cigarrillo y sigue tu progreso.",
    breathing: "Respiración guiada", breathingText: "Cuando tengas ganas de fumar, abre SOS rápido y respira al ritmo de la guía.",
    privacy: "Política de privacidad", support: "Soporte",
    language: "Idioma", store: "Descárgalo en el App Store", preview: "Vista previa de la app",
    previous: "Pantalla anterior", next: "Pantalla siguiente",
    quitAlt: "Días, horas y minutos sin fumar", programAlt: "Ejemplo de un plan de reducción personalizado con Pusula (Premium)",
    breathAlt: "Ejercicio de respiración guiada"
  },
  pt: {
    title: "Pare de fumar com o iPhone",
    headline: "Pare de fumar.", pace: "No seu ritmo.",
    description: "Pare hoje ou reduza aos poucos. Acompanhe seu tempo sem fumar e experimente os exercícios de respiração quando a vontade bater.",
    device: "Para iPhone", purchases: "Compras no app",
    time: "Tempo sem fumar", timeText: "Veja quantos dias, horas e minutos se passaram desde o último cigarro.",
    plan: "Redução gradual", planText: "Defina uma meta diária, registre cada cigarro e acompanhe seu progresso.",
    breathing: "Respiração guiada", breathingText: "Quando sentir vontade de fumar, abra o SOS rápido e respire no ritmo indicado na tela.",
    privacy: "Política de privacidade", support: "Suporte",
    language: "Idioma", store: "Baixar na App Store", preview: "Prévia do app",
    previous: "Tela anterior", next: "Próxima tela",
    quitAlt: "Dias, horas e minutos sem fumar", programAlt: "Exemplo de plano de redução personalizado com o Pusula (Premium)",
    breathAlt: "Exercício de respiração guiada"
  },
  de: {
    title: "Mit dem iPhone rauchfrei werden",
    headline: "Rauchfrei.", pace: "In deinem Tempo.",
    description: "Hör heute auf oder rauche schrittweise weniger. Zähle deine rauchfreien Tage und nutze Atemübungen, wenn die Lust auf eine Zigarette kommt.",
    device: "Für iPhone", purchases: "In-App-Käufe",
    time: "Rauchfreie Zeit", timeText: "Sieh, wie viele Tage, Stunden und Minuten seit deiner letzten Zigarette vergangen sind.",
    plan: "Schritt für Schritt", planText: "Setze dir ein Tagesziel, erfasse jede Zigarette und verfolge deinen Fortschritt.",
    breathing: "Atemübungen", breathingText: "Wenn du Lust auf eine Zigarette hast, öffne SOS und folge dem Atemrhythmus auf dem Bildschirm.",
    privacy: "Datenschutz", support: "Support",
    language: "Sprache", store: "Im App Store laden", preview: "App-Vorschau",
    previous: "Vorherige Ansicht", next: "Nächste Ansicht",
    quitAlt: "Tage, Stunden und Minuten seit dem Rauchstopp", programAlt: "Beispiel eines persönlichen Plans mit Pusula (Premium)",
    breathAlt: "Geführte Atemübung"
  },
  fr: {
    title: "Arrête de fumer avec ton iPhone",
    headline: "Arrête de fumer.", pace: "À ton rythme.",
    description: "Arrête dès aujourd’hui ou réduis peu à peu. Suis ton temps sans tabac et essaie un exercice de respiration quand l’envie revient.",
    device: "Pour iPhone", purchases: "Achats intégrés",
    time: "Temps sans tabac", timeText: "Découvre les jours, les heures et les minutes écoulés depuis ta dernière cigarette.",
    plan: "Réduction progressive", planText: "Fixe ton objectif du jour, note chaque cigarette et suis tes progrès.",
    breathing: "Respiration guidée", breathingText: "Quand l’envie de fumer revient, ouvre le SOS rapide et respire au rythme indiqué à l’écran.",
    privacy: "Politique de confidentialité", support: "Assistance",
    language: "Langue", store: "Télécharger dans l’App Store", preview: "Aperçu de l’app",
    previous: "Écran précédent", next: "Écran suivant",
    quitAlt: "Jours, heures et minutes sans tabac", programAlt: "Exemple de programme personnalisé avec Pusula (Premium)",
    breathAlt: "Exercice de respiration guidée"
  }
};

const slides = ["quit", "program", "breath"];
let current = 0;

function showSlide(index) {
  current = (index + slides.length) % slides.length;
  const name = slides[current];
  const lang = picker.value;
  preview.dataset.slide = name;
  screenImage.src = name + "-" + lang + ".webp";
  screenImage.alt = messages[lang][name + "Alt"];
  preview.querySelectorAll(".dots i").forEach((dot, i) => dot.classList.toggle("active", i === current));
}

function setLanguage(lang) {
  const copy = messages[lang];
  picker.value = lang;
  document.documentElement.lang = picker.selectedOptions[0].lang;
  document.querySelector(".language span").textContent = lang.toUpperCase();
  document.title = "No More Smoking · " + copy.title;
  document.querySelector('meta[name="description"]').content = copy.description;
  fields.forEach(el => el.textContent = copy[el.dataset.copy]);
  picker.setAttribute("aria-label", copy.language);
  preview.setAttribute("aria-label", copy.preview);
  previous.setAttribute("aria-label", copy.previous);
  next.setAttribute("aria-label", copy.next);
  badge.src = "store-" + lang + ".svg";
  badge.alt = copy.store;
  showSlide(current);
}

const requested = new URLSearchParams(location.search).get("lang");
const languages = [requested, ...(navigator.languages || []), navigator.language];
const preferred = languages.filter(Boolean).map(tag => tag.toLowerCase().split(/[-_]/)[0])
  .find(code => Object.prototype.hasOwnProperty.call(messages, code));
setLanguage(preferred || "en");
document.querySelector(".language").hidden = false;
picker.addEventListener("change", () => {
  setLanguage(picker.value);
  const url = new URL(location.href);
  url.searchParams.set("lang", picker.value);
  history.replaceState(null, "", url);
});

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
