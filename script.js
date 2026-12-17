const copy = {
  ru: {
    language: "Russian",
    switchLabel: "Switch language to English",
    navLabel: "Основная навигация",
    socialsLabel: "Социальные сети",
    concepts: "Концепты",
    cases: "Кейсы",
    about: "Обо мне",
    experience: "Мой опыт",
    contacts: "Контакты",
    resume: "Скачать резюме",
    aboutLead: "Продуктовый UX/UI-дизайнер с опытом 4+ года",
    aboutText: "Проектирую web- и mobile-продукты для B2B, CRM и медиа — от исследования и пользовательских сценариев до дизайн-системы и handoff. Соединяю пользовательские задачи с бизнес-метриками, работаю в тесной связке с продуктом, разработкой и редакцией. Начинала с вёрстки, поэтому учитываю технические ограничения и готовлю макеты, которые можно реализовать без лишних доработок.",
    aboutNote: "Автоматизирую рутину команды AI-инструментами: редакция экономит около 30 часов в неделю.",
    footerHeading: "Давайте обсудим ваш следующий проект →",
    emailMe: "Написать на почту",
    conceptsHeading: "Концепты",
    viewConcepts: "Смотреть все концепты",
    casesHeading: "Кейсы",
    caseView: "Смотреть",
    caseTitle1: "Как объяснить ценность «Пакета» до оформления подписки",
    caseSummary1: "На UX-тесте условия подписки поняли 7 из 8 участников — в исходной версии их понимали 3 из 8. Данных о конверсии после запуска нет.",
    caseTitle2: "Мобильное приложение для рецептов",
    caseSummary2: "Новый способ находить рецепты и планировать готовку. Описание задачи, процесса и итогов будет добавлено позже.",
    caseTitle3: "Личный кабинет сервиса здоровья",
    caseSummary3: "Концепция сервиса помогает пользователям лучше понимать свои привычки. Полный кейс с решениями и метриками появится здесь.",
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
    experience: "Experience",
    contacts: "Contact",
    resume: "Download résumé",
    aboutLead: "Product UX/UI designer with 4+ years of experience",
    aboutText: "I design web and mobile products for B2B, CRM, and media, from research and user journeys to design systems and handoff. I connect user needs with business metrics and collaborate closely with product, engineering, and editorial teams. Having started in frontend development, I account for technical constraints and create designs that are ready to build.",
    aboutNote: "I automate team workflows with AI tools: the editorial team saves around 30 hours a week.",
    footerHeading: "Let’s discuss your next project →",
    emailMe: "Email me",
    conceptsHeading: "Concepts",
    viewConcepts: "See all concepts",
    casesHeading: "Case studies",
    caseView: "View case",
    caseTitle1: "Explaining the value of Paket before signup",
    caseSummary1: "In usability testing, 7 of 8 participants understood the subscription terms, compared with 3 of 8 before. Post-launch conversion data is unavailable.",
    caseTitle2: "Recipe discovery mobile app",
    caseSummary2: "A new way to find recipes and plan meals. The challenge, process, and results will be added later.",
    caseTitle3: "Health service account",
    caseSummary3: "A service concept that helps people better understand their habits. The full case study and metrics will be added here.",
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
document.querySelectorAll("[data-current-year]").forEach((element) => { element.textContent = new Date().getFullYear(); });

document.querySelectorAll("[data-placeholder-link]").forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    showPlaceholder();
  });
});
