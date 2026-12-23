(() => {
  if ("scrollRestoration" in history) history.scrollRestoration = "manual";
  if (window.location.hash) history.replaceState(null, "", window.location.pathname + window.location.search);
  const resetScroll = () => window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  resetScroll();
  window.addEventListener("pagehide", resetScroll);
  window.addEventListener("pageshow", () => {
    resetScroll();
    window.requestAnimationFrame(resetScroll);
  });
  window.addEventListener("load", resetScroll);
  const catalog = window.GreenPubCatalog;
  const ui = {
    categoryGrid: document.querySelector("#category-grid"),
    categoryNav: document.querySelector("#category-nav"),
    sections: document.querySelector("#menu-sections"),
    search: document.querySelector("#menu-search"),
    clear: document.querySelector("#clear-search"),
    status: document.querySelector("#search-status")
  };
  const messages = {
    it: {
      brandTagline: "PUB · FOOD · DRINKS", brandLabel: "Green Pub, torna all’inizio", languageLabel: "Lingua", established: "DAL 1991",
      heroEyebrow: "IL MENU, A MODO TUO", heroTitleLine1: "Vivi il gusto.", heroTitleLine2: "Assapora il momento.",
      heroIntro: "Dai un’occhiata, trova il tuo preferito e scopri cosa c’è dentro. Per ordinare, basta dirlo al nostro staff.",
      exploreMenu: "Esplora il menu", heroFootnote: "IL TUO PIATTO PREFERITO È QUI",
      overviewEyebrow: "SCEGLI DA DOVE COMINCIARE", categoriesTitle: "Le nostre proposte",
      menuEyebrow: "QUALCOSA DI BUONO", menuTitle: "Il menu",
      searchPlaceholder: "Cerca un piatto o un ingrediente", clearSearch: "Cancella la ricerca",
      footerLine: "Scegli con calma. Quando hai deciso, ci trovi qui.", footerOrderNote: "ORDINA A VOCE ALLO STAFF",
      comingSoon: "Catalogo in aggiornamento", showDetails: "Ingredienti e dettagli", allergensLabel: "Allergeni", frozen: "Prodotto surgelato",
      spicy: "Piccante", noResults: "Nessun prodotto trovato.",
      selectOption: "Seleziona", detailsLabel: "Ingredienti",
      listItem: "Voce {name}", searchCount: "{count} risultati"
    },
    en: {
      brandTagline: "PUB · FOOD · DRINKS", brandLabel: "Green Pub, back to top", languageLabel: "Language", established: "SINCE 1991",
      heroEyebrow: "THE MENU, YOUR WAY", heroTitleLine1: "Live the flavour.", heroTitleLine2: "Savour the moment.",
      heroIntro: "Have a look, find your favourite and see what’s in it. Just tell our staff when you’re ready to order.",
      exploreMenu: "Explore the menu", heroFootnote: "YOUR FAVOURITE DISH IS HERE",
      overviewEyebrow: "CHOOSE WHERE TO START", categoriesTitle: "What we have for you",
      menuEyebrow: "SOMETHING GOOD", menuTitle: "The menu",
      searchPlaceholder: "Search for a dish or ingredient", clearSearch: "Clear search",
      footerLine: "Take your time. When you’ve decided, we’re right here.", footerOrderNote: "ORDER WITH OUR STAFF",
      comingSoon: "Catalog being updated", showDetails: "Ingredients and details", allergensLabel: "Allergens", frozen: "Frozen product",
      spicy: "Spicy", noResults: "No products found.",
      selectOption: "Select", detailsLabel: "Ingredients",
      listItem: "Item {name}", searchCount: "{count} results"
    }
  };
  let language = "it";
  let query = "";
  const selectedChoices = new Map();
  const categories = catalog.categories;
  const items = [...catalog.items, ...catalog.extensions.flatMap((module) => module.items || [])];

  const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
  const t = (key) => messages[language][key] || key;
  const localized = (value) => typeof value === "string" ? value : value?.[language] || value?.it || "";
  const normalized = (value) => String(value).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLocaleLowerCase();
  const formatPrice = (price) => new Intl.NumberFormat(language === "it" ? "it-IT" : "en-IE", { style: "currency", currency: "EUR" }).format(price);
  const resultMessage = (count) => language === "it"
    ? `${count} ${count === 1 ? "prodotto trovato" : "prodotti trovati"}.`
    : `${count} ${count === 1 ? "product found" : "products found"}.`;

  function applyLanguage() {
    document.documentElement.lang = language;
    document.querySelectorAll("[data-i18n]").forEach((node) => {
      const message = messages[language][node.dataset.i18n];
      if (message) node.textContent = message;
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach((node) => {
      node.placeholder = t(node.dataset.i18nPlaceholder);
    });
    document.querySelectorAll(".language-button").forEach((button) => {
      const active = button.dataset.language === language;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", String(active));
    });
    document.querySelector(".brand").setAttribute("aria-label", t("brandLabel"));
    document.querySelector(".language-switch").setAttribute("aria-label", language === "it" ? "Seleziona la lingua" : "Choose a language");
    ui.clear.setAttribute("aria-label", t("clearSearch"));
    render();
  }

  function renderCategories(activeCategories, searching) {
    const categoryCards = searching ? activeCategories : categories;
    ui.categoryGrid.innerHTML = categoryCards.map((category) => {
      const index = categories.indexOf(category);
      const name = escapeHtml(localized(category.name));
      const number = String(index + 1).padStart(2, "0");
      const active = activeCategories.includes(category);
      return active
        ? `<a class="category-card is-available" href="#section-${escapeHtml(category.id)}"><span class="category-number">${number}</span><strong>${name}</strong><span class="category-arrow" aria-hidden="true">↘</span></a>`
        : `<div class="category-card is-unavailable" aria-disabled="true"><span class="category-number">${number}</span><strong>${name}</strong><span class="category-note">${t("comingSoon")}</span></div>`;
    }).join("");
    ui.categoryNav.innerHTML = activeCategories.map((category) =>
      `<a class="category-pill is-active" href="#section-${escapeHtml(category.id)}">${escapeHtml(localized(category.name))}</a>`
    ).join("");
    document.querySelector("#category-count").textContent = `${String(activeCategories.length).padStart(2, "0")} / ${String(categories.length).padStart(2, "0")}`;
    ui.categoryNav.setAttribute("aria-label", language === "it" ? "Navigazione categorie" : "Category navigation");
  }

  function itemMatches(item) {
    if (!query) return true;
    const searchable = [localized(item.name), item.name?.it, item.name?.en, localized(item.details), item.details?.it, item.details?.en,
      localized(item.allergens), item.allergens?.it, item.allergens?.en,
      localized(item.choices?.label), item.choices?.label?.it, item.choices?.label?.en,
      localized(item.choices?.note), item.choices?.note?.it, item.choices?.note?.en,
      ...(item.choices?.options || []).flatMap((option) => [localized(option.label), option.label?.it, option.label?.en, localized(option.name), option.name?.it, option.name?.en])].filter(Boolean).join(" ");
    const searchableWords = new Set(normalized(searchable).match(/[a-z0-9]+/g) || []);
    const aliases = { patatina: ["patate"], patatine: ["patate"], patata: ["patate"] };
    const queryWords = normalized(query).match(/[a-z0-9]+/g) || [];
    return queryWords.length > 0 && queryWords.every((word) =>
      [word, ...(aliases[word] || [])].some((variant) =>
        [...searchableWords].some((searchableWord) => searchableWord.startsWith(variant))
      )
    );
  }

  function selectedOption(item) {
    const selectedId = selectedChoices.get(item.id);
    return item.choices?.options?.find((option) => option.id === selectedId);
  }

  function itemPrice(item) {
    const option = selectedOption(item);
    return item.choices?.priceMode === "replace" && option?.price != null ? option.price : item.price;
  }

  function renderItem(item) {
    const ingredients = item.details ? `<p class="item-ingredients"><span class="details-label">${t("detailsLabel")}</span>${escapeHtml(localized(item.details))}</p>` : "";
    const allergens = item.allergens ? `<p class="item-allergens"><span class="details-label">${t("allergensLabel")}</span>${escapeHtml(localized(item.allergens))}</p>` : "";
    const detail = item.details || item.allergens ? `<details class="item-details"><summary>${t("showDetails")}<span aria-hidden="true">+</span></summary>${ingredients}${allergens}</details>` : "";
    const badges = [item.spicy ? `<span class="item-badge badge-spicy"><span aria-hidden="true">♨</span>${t("spicy")}</span>` : "", item.frozen ? `<span class="item-badge badge-frozen"><span aria-hidden="true">❄</span>${t("frozen")}</span>` : ""].filter(Boolean).join("");
    let choice = "";
    if (item.choices?.options?.length) {
      const currentChoice = selectedChoices.get(item.id) || "";
      const opts = item.choices.options.map((option) => `<option value="${escapeHtml(option.id)}"${currentChoice === option.id ? " selected" : ""}>${escapeHtml(localized(option.label || option.name))}${option.price != null ? ` — ${formatPrice(option.price)}` : ""}</option>`).join("");
      const note = item.choices.note ? `<p>${escapeHtml(localized(item.choices.note))}</p>` : "";
      choice = `<div class="consultative-choice"><label for="choice-${escapeHtml(item.id)}">${escapeHtml(localized(item.choices.label))}</label><select id="choice-${escapeHtml(item.id)}" data-choice-item="${escapeHtml(item.id)}"><option value="">${t("selectOption")}</option>${opts}</select>${note}</div>`;
    }
    return `<article class="menu-card" data-item="${escapeHtml(item.id)}"><div class="item-topline"><h3>${escapeHtml(localized(item.name))}</h3><span class="item-price">${formatPrice(itemPrice(item))}</span></div>${detail}${badges ? `<div class="item-badges">${badges}</div>` : ""}${choice}</article>`;
  }

  function render() {
    const matches = items.filter(itemMatches);
    const availableCategories = categories.filter((category) => category.available || items.some((item) => item.category === category.id));
    const matchingCategories = categories.filter((category) => matches.some((item) => item.category === category.id));
    const visibleCategories = query ? matchingCategories : availableCategories;
    renderCategories(visibleCategories, Boolean(query));
    ui.sections.innerHTML = visibleCategories.map((category) => {
      const categoryIndex = categories.findIndex((entry) => entry.id === category.id);
      const categoryItems = matches.filter((item) => item.category === category.id);
      return `<section class="menu-section" id="section-${escapeHtml(category.id)}" aria-labelledby="title-${escapeHtml(category.id)}"><div class="menu-section-heading"><div><span class="section-kicker">${String(categoryIndex + 1).padStart(2, "0")} / ${String(categories.length).padStart(2, "0")}</span><h2 id="title-${escapeHtml(category.id)}">${escapeHtml(localized(category.name))}</h2></div></div><div class="menu-card-grid">${categoryItems.map(renderItem).join("")}</div></section>`;
    }).join("");
    ui.status.textContent = query ? (matches.length ? resultMessage(matches.length) : t("noResults")) : "";
    ui.clear.hidden = !query;
  }

  document.querySelectorAll(".language-button").forEach((button) => button.addEventListener("click", () => {
    language = button.dataset.language;
    applyLanguage();
  }));
  ui.sections.addEventListener("change", (event) => {
    const select = event.target.closest("[data-choice-item]");
    if (!select) return;
    if (select.value) selectedChoices.set(select.dataset.choiceItem, select.value);
    else selectedChoices.delete(select.dataset.choiceItem);
    const item = items.find((entry) => entry.id === select.dataset.choiceItem);
    const price = select.closest(".menu-card")?.querySelector(".item-price");
    if (item && price) price.textContent = formatPrice(itemPrice(item));
  });
  ui.search.addEventListener("input", () => { query = ui.search.value.trim(); render(); });
  ui.clear.addEventListener("click", () => { ui.search.value = ""; query = ""; render(); ui.search.focus(); });
  applyLanguage();
})();
