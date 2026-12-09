(() => {
  const copy = {
    ru: { back: "← На главную", heading: "Концепты", nav: "Концепты", switchLabel: "Switch language to English", language: "Russian" },
    en: { back: "← Home", heading: "Concepts", nav: "Concepts", switchLabel: "Переключить язык на русский", language: "English" },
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
    document.querySelector(".concepts-list").setAttribute("aria-label", copy[language].nav);
  }

  switchButton.addEventListener("click", () => setLanguage(language === "ru" ? "en" : "ru"));
  setLanguage(language);
})();
