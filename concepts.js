(() => {
  // Animated GIFs work as images; switch type to "video" and set src + poster
  // when an MP4/WebM version of a concept is ready.
  const concepts = [
    {
      id: "dark-app",
      type: "image",
      src: "concept-01.png",
      alt: { ru: "Концепт мобильного приложения в тёмной теме", en: "Dark-themed mobile app concept" },
    },
    {
      id: "recipes-app",
      type: "image",
      src: "concept-02.png",
      alt: { ru: "Концепт приложения с рецептами", en: "Recipe app concept" },
    },
    {
      id: "mascot-app",
      type: "image",
      src: "concept-03.png",
      alt: { ru: "Концепт приложения с персонажем маскотом", en: "App concept with a mascot character" },
    },
  ];

  const language = localStorage.getItem("portfolio-language") || document.documentElement.lang || "ru";
  document.documentElement.lang = language;
  const assetRoot = document.body.dataset.assetRoot || "./public/assets/concepts/";
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function createMedia(concept) {
    if (concept.type === "video") {
      const video = document.createElement("video");
      video.muted = true;
      video.loop = true;
      video.autoplay = !reduceMotion;
      video.playsInline = true;
      video.preload = "metadata";
      video.poster = assetRoot + concept.poster;
      video.setAttribute("aria-label", concept.alt[language]);
      const source = document.createElement("source");
      source.src = assetRoot + concept.src;
      source.type = concept.src.endsWith(".webm") ? "video/webm" : "video/mp4";
      video.append(source);
      return video;
    }

    const image = document.createElement("img");
    image.src = assetRoot + concept.src;
    image.alt = concept.alt[language];
    image.loading = "lazy";
    image.decoding = "async";
    return image;
  }

  function createSet(isClone = false) {
    const set = document.createElement("div");
    set.className = "concepts-set";
    set.setAttribute("role", "list");
    if (isClone) set.setAttribute("aria-hidden", "true");

    concepts.forEach((concept) => {
      const card = document.createElement("div");
      card.className = "concept-card";
      card.dataset.conceptId = concept.id;
      card.setAttribute("role", "listitem");
      card.append(createMedia(concept));
      set.append(card);
    });

    return set;
  }

  document.querySelectorAll("[data-concepts-marquee]").forEach((track) => {
    const firstSet = createSet();
    const secondSet = createSet(true);
    track.append(firstSet, secondSet);

    const updateDuration = () => {
      const pixelsPerSecond = 42;
      track.style.setProperty("--marquee-duration", `${Math.max(18, firstSet.scrollWidth / pixelsPerSecond)}s`);
    };
    updateDuration();
    if ("ResizeObserver" in window) new ResizeObserver(updateDuration).observe(firstSet);
    else window.addEventListener("resize", updateDuration, { passive: true });
  });

  document.querySelectorAll("[data-concepts-list]").forEach((list) => {
    concepts.forEach((concept) => {
      const card = document.createElement("figure");
      card.className = "concepts-list__item";
      card.dataset.conceptId = concept.id;
      card.setAttribute("role", "listitem");
      card.append(createMedia(concept));
      list.append(card);
    });
  });

  window.portfolioConcepts = concepts;
})();
