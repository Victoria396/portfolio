const copy = {
  ru: {
    language: "Russian",
    switchLabel: "Switch language to English",
    navLabel: "Основная навигация",
    socialsLabel: "Социальные сети",
    concepts: "Концепты",
    cases: "Кейсы",
    about: "Обо мне",
    contacts: "Контакты",
    resume: "Скачать резюме",
    conceptsHeading: "Концепты",
    viewConcepts: "Смотреть все концепты",
    intro: "Проектирую понятные интерфейсы для [тип продуктов или сфера]. Помогаю пользователям решать задачи, а командам — превращать сложные сценарии в последовательный продуктовый опыт",
    placeholder: "Ссылка скоро появится",
  },
  en: {
    language: "English",
    switchLabel: "Переключить язык на русский",
    navLabel: "Main navigation",
    socialsLabel: "Social links",
    concepts: "Concepts",
    cases: "Case studies",
    about: "About me",
    contacts: "Contact",
    resume: "Download résumé",
    conceptsHeading: "Concepts",
    viewConcepts: "See all concepts",
    intro: "I design clear interfaces for [product types or industry]. I help people get things done and teams turn complex flows into a consistent product experience.",
    placeholder: "This link will be added soon",
  },
};

const languageSwitch = document.querySelector(".language-switch");
const languageLabel = document.querySelector(".language-label");
const toast = document.querySelector(".toast");
const portraitVideo = document.querySelector(".portrait-video");
let language = localStorage.getItem("portfolio-language") || "ru";
let toastTimer;

if (portraitVideo) {
  const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
  const syncPortraitMotion = () => {
    if (motionPreference.matches) {
      portraitVideo.pause();
      portraitVideo.removeAttribute("autoplay");
    } else {
      portraitVideo.setAttribute("autoplay", "");
      portraitVideo.play().catch(() => {});
    }
  };
  syncPortraitMotion();
  motionPreference.addEventListener("change", syncPortraitMotion);
}

function setLanguage(nextLanguage) {
  language = nextLanguage;
  localStorage.setItem("portfolio-language", language);
  const strings = copy[language];
  document.documentElement.lang = language;
  languageLabel.textContent = strings.language;
  languageSwitch.setAttribute("aria-label", strings.switchLabel);
  document.querySelector(".primary-nav").setAttribute("aria-label", strings.navLabel);
  document.querySelector(".socials").setAttribute("aria-label", strings.socialsLabel);
  document.querySelector("#hero-name").textContent = language === "ru" ? "Виктория Портнова" : "Victoria Portnova";
  document.querySelector(".intro-card").textContent = strings.intro;

  document.querySelectorAll("[data-copy]").forEach((element) => {
    element.textContent = strings[element.dataset.copy];
  });

  document.querySelectorAll(".socials a").forEach((link, index) => {
    const names = language === "ru"
      ? ["HeadHunter", "Сетка", "LinkedIn", "Telegram"]
      : ["HeadHunter", "Setka", "LinkedIn", "Telegram"];
    link.setAttribute("aria-label", `${names[index]} — ${strings.placeholder.toLowerCase()}`);
  });
}

function showPlaceholder() {
  toast.textContent = copy[language].placeholder;
  toast.classList.add("is-visible");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove("is-visible"), 2400);
}

languageSwitch.addEventListener("click", () => setLanguage(language === "ru" ? "en" : "ru"));
setLanguage(language);

document.querySelectorAll("[data-placeholder-link]").forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    showPlaceholder();
  });
});
