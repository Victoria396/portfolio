(() => {
  const cases = {
    1: {
      ru: {
        title: "CRM-система для управления лидами",
        summary: "Количество потерянных обращений снизилось, а команда стала быстрее отвечать клиентам. Здесь появятся подробности проекта и результаты исследования.",
        overview: "Это временное описание кейса. Позже здесь появятся контекст проекта, команда, сроки и краткий рассказ о продукте.",
        challenge: "Здесь будет описана исходная проблема пользователей и бизнеса, а также ограничения, с которыми столкнулась команда.",
        approach: "Здесь появятся этапы исследования, основные гипотезы, варианты интерфейса и аргументы в пользу выбранного решения.",
        result: "В этом блоке будут реальные результаты проекта: изменения пользовательского опыта, метрики и выводы команды.",
      },
      en: {
        title: "CRM for lead management",
        summary: "The team reduced lost enquiries and started responding to customers faster. Project details and research findings will be added here.",
        overview: "This is placeholder copy. The project context, team, timeline, and a short product introduction will go here.",
        challenge: "This section will describe the user and business problem, along with the constraints the team faced.",
        approach: "Research steps, key hypotheses, interface explorations, and the reasoning behind the selected solution will go here.",
        result: "Real project outcomes, user experience changes, metrics, and team learnings will be added here.",
      },
    },
    2: {
      ru: {
        title: "Мобильное приложение для рецептов",
        summary: "Новый способ находить рецепты и планировать готовку. Описание задачи, процесса и итогов будет добавлено позже.",
        overview: "Здесь будет краткий обзор приложения, его аудитории и роли проекта в развитии продукта.",
        challenge: "Здесь будет описано, почему пользователям было сложно выбирать блюда и планировать покупки.",
        approach: "Здесь появятся пользовательские сценарии, структура приложения и ключевые решения в интерфейсе.",
        result: "Здесь будут указаны итоги запуска и показатели, которые подтвердили пользу решения.",
      },
      en: {
        title: "Recipe discovery mobile app",
        summary: "A new way to find recipes and plan meals. The challenge, process, and results will be added later.",
        overview: "A short introduction to the app, its audience, and the project's role in the product will go here.",
        challenge: "This section will explain why choosing meals and planning grocery shopping was difficult for users.",
        approach: "User journeys, app structure, and the key interface decisions will be added here.",
        result: "Launch outcomes and metrics that demonstrate the value of the solution will go here.",
      },
    },
    3: {
      ru: {
        title: "Личный кабинет сервиса здоровья",
        summary: "Концепция сервиса помогает пользователям лучше понимать свои привычки. Полный кейс с решениями и метриками появится здесь.",
        overview: "Здесь будет представлена идея сервиса, его аудитория и сценарии, которые легли в основу личного кабинета.",
        challenge: "Здесь будет описано, как помочь людям ориентироваться в данных о здоровье без лишней сложности.",
        approach: "Здесь появятся принципы навигации, визуализации данных и персональных рекомендаций.",
        result: "Здесь будут представлены выводы тестирования и дальнейшие направления развития продукта.",
      },
      en: {
        title: "Health service account",
        summary: "A service concept that helps people better understand their habits. The full case study and metrics will be added here.",
        overview: "This section will introduce the service idea, its audience, and the journeys behind the account.",
        challenge: "The challenge was to help people understand health data without adding unnecessary complexity.",
        approach: "Navigation principles, data visualisation, and personalised recommendations will be described here.",
        result: "Testing findings and possible next steps for the product will be presented here.",
      },
    },
  };

  const interfaceCopy = {
    ru: { back: "← Все кейсы", eyebrow: "Портфолио · продуктовый дизайн", overviewTitle: "Обзор проекта", challengeTitle: "Задача", approachTitle: "Подход", resultTitle: "Результат", switch: "Switch language to English", language: "Russian", missing: "Кейс не найден" },
    en: { back: "← All case studies", eyebrow: "Portfolio · product design", overviewTitle: "Project overview", challengeTitle: "Challenge", approachTitle: "Approach", resultTitle: "Outcome", switch: "Переключить язык на русский", language: "English", missing: "Case study not found" },
  };

  const id = new URLSearchParams(window.location.search).get("id") || "1";
  const page = document.querySelector(".case-page");
  const switchButton = document.querySelector(".language-switch");
  const languageLabel = document.querySelector(".language-label");
  let language = localStorage.getItem("portfolio-language") || "ru";

  if (!cases[id]) {
    document.querySelector(".case-page__title").textContent = interfaceCopy[language].missing;
    return;
  }

  function setLanguage(nextLanguage) {
    language = nextLanguage;
    localStorage.setItem("portfolio-language", language);
    document.documentElement.lang = language;
    switchButton.setAttribute("aria-label", interfaceCopy[language].switch);
    languageLabel.textContent = interfaceCopy[language].language;

    document.querySelectorAll("[data-case-copy]").forEach((element) => {
      element.textContent = interfaceCopy[language][element.dataset.caseCopy];
    });
    document.querySelectorAll("[data-case-field]").forEach((element) => {
      element.textContent = cases[id][language][element.dataset.caseField];
    });

    document.title = `${cases[id][language].title} — Victoria Portnova`;
    page.dataset.caseId = id;
  }

  switchButton.addEventListener("click", () => setLanguage(language === "ru" ? "en" : "ru"));
  setLanguage(language);
})();
