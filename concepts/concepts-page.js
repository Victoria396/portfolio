(() => {
  const copy = {
    ru: { back: "← На главную", heading: "Концепты", nav: "Концепты", switchLabel: "Switch language to English", language: "Russian", concepts: "Концепты", cases: "Кейсы", about: "Обо мне", experience: "Мой опыт", contacts: "Контакты", footerHeading: "Давайте обсудим ваш следующий проект →", emailMe: "Написать на почту" },
    en: { back: "← Home", heading: "Concepts", nav: "Concepts", switchLabel: "Переключить язык на русский", language: "English", concepts: "Concepts", cases: "Case studies", about: "About me", experience: "Experience", contacts: "Contact", footerHeading: "Let’s discuss your next project →", emailMe: "Email me" },
  };

  const switchButton = document.querySelector(".language-switch");
  const languageLabel = document.querySelector(".language-label");
  let language = localStorage.getItem("portfolio-language") || "ru";

  function setLanguage(nextLanguage) {
    language = nextLanguage;
    localStorage.setItem("portfolio-language", language);
    document.documentElement.lang = language;
    switchButton.setAttribute("aria-label", copy[language].switchLabel);
    languageLabel.textContent = copy[language].language;
    document.querySelectorAll("[data-page-copy]").forEach((element) => {
      element.textContent = copy[language][element.dataset.pageCopy];
    });
    document.querySelectorAll("[data-chrome]").forEach((element) => { element.textContent = copy[language][element.dataset.chrome]; });
    document.querySelector(".concepts-list").setAttribute("aria-label", copy[language].nav);
  }

  switchButton.addEventListener("click", () => setLanguage(language === "ru" ? "en" : "ru"));
  setLanguage(language);
  document.querySelectorAll("[data-current-year]").forEach((element) => { element.textContent = new Date().getFullYear(); });
})();
