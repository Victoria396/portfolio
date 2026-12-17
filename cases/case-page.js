(() => {
  const cases = {
    1: {
      ru: {
        title: "Как объяснить ценность «Пакета» до оформления подписки",
        eyebrow: "UX/UI-кейс · интеграция в медиапродукт приложения «Пятёрочка»",
        summary: "Я спроектировала знакомство с подпиской X5 «Пакет» внутри медиапродукта приложения «Пятёрочки»: от объяснения выгод до сравнения и оформления подписки.",
        sections: [
          ["Мой вклад", "Я изучила бенчмарки и вопросы поддержки, спроектировала трёхшаговый user flow и экраны, подготовила калькулятор выгоды, оформление и состояния оплаты. Тексты согласовала с маркетологом X5, спецификации передала разработке."],
          ["Результаты", "На UX-тесте условия подписки поняли 7 из 8 участников — в исходной версии их понимали 3 из 8. Экраны были переданы в разработку за две недели. На старте до оформления доходили 1,2% пользователей приложения; данных о конверсии после запуска в моём распоряжении нет."],
          ["Как работает решение", "1. Выгоды — пользователь видит преимущества «Пакета» и оценивает их применимость к своим покупкам.\n2. Сравнение — калькулятор показывает выгоду в рублях, чтобы соотнести условия подписки с собственными расходами.\n3. Оформление — пользователь переходит к оплате, заранее видит условия подписки и отмены. Макеты также учитывают ошибки оплаты и состояние «подписка уже есть»."],
          ["1. Discovery · Бенчмарки и обращения показали, чего не хватало в объяснении", "Я изучила бенчмарки и разобрала 30 вопросов пользователей в поддержку. Люди спрашивали, что входит в подписку и как её отменить.\nЭти вопросы подсказали, что до оплаты нужно показать выгоду в рублях и заранее объяснить условия отмены."],
          ["2. Продуктовая проблема · До оформления доходили 1,2% пользователей приложения", "Исходная конверсия в оформление подписки составляла 1,2% пользователей приложения. Одновременно поддержка получала вопросы о составе подписки и отмене.\nЗадача интеграции — помочь человеку понять ценность предложения и условия до того, как он решит оформить подписку."],
          ["3. JTBD · Понять выгоду и условия до оплаты", "Когда я встречаю предложение «Пакета» в приложении, я хочу понять, что входит в подписку и сколько она может сэкономить, чтобы решить, подходит ли она мне.\nКогда я собираюсь оплатить подписку, я хочу заранее знать условия и как её отменить, чтобы оформить её осознанно."],
          ["4. Продуктовая стратегия · Провести пользователя от ценности к решению за три шага", "Я выстроила путь как «выгоды → сравнение → оформление». Сначала пользователь знакомится с преимуществами, затем оценивает потенциальную экономию в рублях, после чего переходит к оплате с понятными условиями.\nТакой порядок отвечает на два вопроса, которые следовали из обращений в поддержку: что входит в подписку и оправдана ли она для меня."],
          ["5. User Flow · От знакомства с преимуществами до оплаты", "Пользователь открывает истории о «Пакете» в медиапродукте приложения → изучает преимущества → сравнивает выгоду через калькулятор → переходит к оформлению и оплате.\nВ макетах предусмотрены состояния ошибок оплаты и случай, когда подписка уже подключена. Они помогают учесть разные исходы на завершающем шаге."],
          ["6. UX/UI-решения · Калькулятор связывает преимущества с личной выгодой", "Я спроектировала экраны с выгодами и калькулятор, который показывает потенциальную экономию в рублях. Пользователь может оценить предложение через понятную ему сумму, а не только через перечень процентов и преимуществ.\nПеред оплатой я предусмотрела показ условий подписки и отмены. На UX-тесте после изменений условия поняли 7 из 8 участников; в исходной версии — 3 из 8.\nТакже я подготовила экраны оплаты, ошибки и состояние «подписка уже есть». Для визуального оформления создала иллюстрации в стилистике X5 с помощью генерации."],
          ["7. Системный подход · Состояния оплаты и единая логика объяснения", "Я описала состояния успешного перехода к оплате, ошибки и уже активной подписки, чтобы разработчики могли учесть основные ситуации в реализации.\nСтруктура из трёх шагов поддерживает единый порядок: сначала объяснить преимущества, затем дать оценить выгоду и только после этого предложить оплату."],
          ["8. Работа с командой · Дизайн интеграции в команде из пяти специалистов", "В проекте участвовали продакт, два разработчика, маркетолог X5 и я как дизайнер интеграции. Проект занял три недели.\nЯ согласовала тексты с маркетологом X5, подготовила спецификации и состояния для разработки. Экраны передала в разработку через проджекта за две недели."],
          ["9. Результаты · Понимание условий выросло с 3 из 8 до 7 из 8 на UX-тесте", "На UX-тесте доля участников, понявших условия подписки, изменилась с 3 из 8 в исходной версии до 7 из 8 после изменений. Это результат проверки понимания условий на тесте, а не метрика запуска.\nЭкраны передали в разработку за две недели; проектная работа заняла три недели. Исходная конверсия в оформление была 1,2% пользователей приложения. Данных о конверсии после запуска у меня нет, поэтому влияние решения на оформление подписки пока не подтверждено."],
        ],
      },
      en: {
        title: "How to explain the value of Paket before signup",
        eyebrow: "UX/UI case study · integration into Pyaterochka app media product",
        summary: "I designed the introduction to X5’s Paket subscription within Pyaterochka’s media product, from explaining the benefits to comparing and signing up.",
        sections: [
          ["My contribution", "I reviewed benchmarks and support questions, designed a three-step user flow and screens, and prepared a savings calculator, signup flow, and payment states. I aligned the copy with an X5 marketer and handed specifications to development."],
          ["Results", "In usability testing, 7 of 8 participants understood the subscription terms, compared with 3 of 8 in the original version. Screens were handed to development in two weeks. Initially, 1.2% of app users reached signup; I do not have post-launch conversion data."],
          ["How the solution works", "1. Benefits — users see what Paket offers and whether it applies to their shopping.\n2. Comparison — a calculator shows savings in rubles, making the subscription easier to compare with personal spending.\n3. Signup — users proceed to payment after seeing subscription and cancellation terms. Designs also cover payment errors and an existing subscription."],
          ["1. Discovery · Benchmarks and support questions revealed what the explanation lacked", "I reviewed benchmarks and analysed 30 support questions. People asked what the subscription included and how to cancel it.\nThis showed that users needed to see savings in rubles and understand cancellation terms before paying."],
          ["2. Product problem · 1.2% of app users reached signup", "The initial subscription signup conversion was 1.2% of app users. At the same time, support received questions about what was included and how to cancel.\nThe integration needed to help people understand the offer and its terms before deciding to subscribe."],
          ["3. JTBD · Understand the value and terms before paying", "When I see the Paket offer in the app, I want to understand what is included and how much I could save so I can decide whether it suits me.\nWhen I am about to pay, I want to know the terms and how to cancel so I can make an informed decision."],
          ["4. Product strategy · Guide users from value to a decision in three steps", "I structured the journey as benefits → comparison → signup. Users first explore the benefits, then estimate potential savings in rubles, and finally proceed to payment with clear terms.\nThis order answers two questions raised in support requests: what is included, and is it worthwhile for me?"],
          ["5. User flow · From discovering the benefits to payment", "Users open Paket stories in the app’s media product → explore the benefits → compare savings with the calculator → continue to signup and payment.\nThe designs include payment error states and an already-subscribed state to cover different outcomes at the final step."],
          ["6. UX/UI decisions · The calculator connects benefits to personal savings", "I designed benefit screens and a calculator that shows potential savings in rubles. Users can assess the offer through a familiar amount, rather than a list of percentages and benefits alone.\nBefore payment, I made subscription and cancellation terms visible. After the changes, 7 of 8 test participants understood the terms, compared with 3 of 8 in the original version.\nI also prepared payment, error, and already-subscribed screens. I created illustrations in X5’s visual style using generative tools."],
          ["7. System thinking · Payment states and a consistent explanation", "I documented successful payment transitions, errors, and an active subscription so developers could account for the main scenarios.\nThe three-step structure keeps the logic consistent: explain the benefits, let users estimate savings, and only then offer payment."],
          ["8. Teamwork · Integration designed by a five-person team", "The project team included a product manager, two developers, an X5 marketer, and me as the integration designer. The project took three weeks.\nI aligned copy with the X5 marketer, prepared specifications and states, and handed the screens to development through the project manager in two weeks."],
          ["9. Results · Understanding improved from 3 of 8 to 7 of 8 in usability testing", "The share of participants who understood the subscription terms increased from 3 of 8 in the original version to 7 of 8 after the changes. This measures comprehension in testing, not launch performance.\nScreens were handed to development in two weeks; the design project took three weeks. Initial signup conversion was 1.2% of app users. I do not have post-launch conversion data, so the solution’s impact on signups is not yet confirmed."],
        ],
      },
    },
    2: {
      ru: { title: "Мобильное приложение для рецептов", eyebrow: "UX/UI-кейс · концепт", summary: "Новый способ находить рецепты и планировать готовку. Описание задачи, процесса и итогов будет добавлено позже.", sections: [["Обзор проекта", "Здесь будет краткий обзор приложения, его аудитории и роли проекта в развитии продукта."], ["Задача", "Здесь будет описано, почему пользователям было сложно выбирать блюда и планировать покупки."], ["Подход", "Здесь появятся пользовательские сценарии, структура приложения и ключевые решения в интерфейсе."], ["Результат", "Здесь будут указаны итоги запуска и показатели, которые подтвердили пользу решения."]] },
      en: { title: "Recipe discovery mobile app", eyebrow: "UX/UI case study · concept", summary: "A new way to find recipes and plan meals. The challenge, process, and results will be added later.", sections: [["Project overview", "A short introduction to the app, its audience, and the project's role in the product will go here."], ["Challenge", "This section will explain why choosing meals and planning grocery shopping was difficult for users."], ["Approach", "User journeys, app structure, and the key interface decisions will be added here."], ["Outcome", "Launch outcomes and metrics that demonstrate the value of the solution will go here."]] },
    },
    3: {
      ru: { title: "Личный кабинет сервиса здоровья", eyebrow: "UX/UI-кейс · концепт", summary: "Концепция сервиса помогает пользователям лучше понимать свои привычки. Полный кейс с решениями и метриками появится здесь.", sections: [["Обзор проекта", "Здесь будет представлена идея сервиса, его аудитория и сценарии, которые легли в основу личного кабинета."], ["Задача", "Здесь будет описано, как помочь людям ориентироваться в данных о здоровье без лишней сложности."], ["Подход", "Здесь появятся принципы навигации, визуализации данных и персональных рекомендаций."], ["Результат", "Здесь будут представлены выводы тестирования и дальнейшие направления развития продукта."]] },
      en: { title: "Health service account", eyebrow: "UX/UI case study · concept", summary: "A service concept that helps people better understand their habits. The full case study and metrics will be added here.", sections: [["Project overview", "This section will introduce the service idea, its audience, and the journeys behind the account."], ["Challenge", "The challenge was to help people understand health data without adding unnecessary complexity."], ["Approach", "Navigation principles, data visualisation, and personalised recommendations will be described here."], ["Outcome", "Testing findings and possible next steps for the product will be presented here."]] },
    },
  };

  const id = new URLSearchParams(window.location.search).get("id") || "1";
  const page = document.querySelector(".case-page");
  const languageButton = document.querySelector(".language-switch");
  const languageLabel = document.querySelector(".language-label");
  const language = { value: localStorage.getItem("portfolio-language") || "ru" };

  function render() {
    const data = cases[id]?.[language.value];
    if (!data) return;

    document.documentElement.lang = language.value;
    document.title = `${data.title} — Victoria Portnova`;
    page.dataset.caseId = id;
    document.querySelector(".case-page__title").textContent = data.title;
    document.querySelector(".case-page__eyebrow").textContent = data.eyebrow;
    document.querySelector(".case-page__lead").textContent = data.summary;
    document.querySelector(".case-page__back").textContent = language.value === "ru" ? "← Все кейсы" : "← All case studies";
    languageLabel.textContent = language.value === "ru" ? "Russian" : "English";
    languageButton.setAttribute("aria-label", language.value === "ru" ? "Switch language to English" : "Переключить язык на русский");
    const chrome = language.value === "ru"
      ? { concepts: "Концепты", cases: "Кейсы", about: "Обо мне", experience: "Мой опыт", contacts: "Контакты", footerHeading: "Давайте обсудим ваш следующий проект →", emailMe: "Написать на почту" }
      : { concepts: "Concepts", cases: "Case studies", about: "About me", experience: "Experience", contacts: "Contact", footerHeading: "Let’s discuss your next project →", emailMe: "Email me" };
    document.querySelectorAll("[data-chrome]").forEach((element) => { element.textContent = chrome[element.dataset.chrome]; });

    const content = document.querySelector("#case-content");
    content.replaceChildren();
    data.sections.forEach(([heading, body], index) => {
      const section = document.createElement("section");
      if (heading === "Результаты" || heading.startsWith("9. Результаты") || heading === "Outcome") section.className = "case-page__result";
      const title = document.createElement("h2");
      title.textContent = heading;
      section.append(title);
      body.split("\n").forEach((paragraph) => {
        const text = document.createElement("p");
        text.textContent = paragraph;
        section.append(text);
      });
      content.append(section);
    });
  }

  languageButton.addEventListener("click", () => {
    language.value = language.value === "ru" ? "en" : "ru";
    localStorage.setItem("portfolio-language", language.value);
    render();
  });

  if (!cases[id]) {
    document.querySelector(".case-page__title").textContent = language.value === "ru" ? "Кейс не найден" : "Case study not found";
  } else {
    render();
  }
  document.querySelectorAll("[data-current-year]").forEach((element) => { element.textContent = new Date().getFullYear(); });
})();
