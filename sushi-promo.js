(() => {
  const ORDER_URL = "https://booxit.it/app/orasushi?utm_source=ig&utm_medium=social&utm_content=link_in_bio";
  const root = document.querySelector("#sushi-promo-root");
  if (!root) return;

  const currentScript = document.currentScript;
  const stylesheetHref = new URL("sushi-promo.css?v=welcome-sequence-4", currentScript?.src || document.baseURI).href;
  document.head.querySelector('link[data-sushi-promo-style]')?.remove();
  const stylesheet = document.createElement("link");
  stylesheet.rel = "stylesheet";
  stylesheet.href = stylesheetHref;
  stylesheet.dataset.sushiPromoStyle = "";
  document.head.append(stylesheet);

  const messages = {
    it: {
      eyebrow: "Ordina · Ora Sushi",
      title: "Sushi al Green Pub",
      schedule: "Ordina il sushi martedì e giovedì entro le 18:30.",
      slots: "Scegli l’orario 20:30 o 21:30, con Green Pub come destinazione.",
      cta: "Ordina su Ora Sushi",
      externalNote: "Ora Sushi si apre in una nuova scheda.",
      close: "Chiudi la promozione sushi",
      iconLabel: "Apri Ora Sushi in una nuova scheda. Trascina l’icona per spostarla.",
      iconText: "Sushi"
    },
    en: {
      eyebrow: "Order · Ora Sushi",
      title: "Sushi at Green Pub",
      schedule: "Order sushi on Tuesday and Thursday by 18:30.",
      slots: "Choose the 20:30 or 21:30 time slot, with Green Pub as the destination.",
      cta: "Order on Ora Sushi",
      externalNote: "Ora Sushi opens in a new tab.",
      close: "Close the sushi promotion",
      iconLabel: "Open Ora Sushi in a new tab. Drag the icon to move it.",
      iconText: "Sushi"
    }
  };

  root.innerHTML = `
    <section class="sushi-promo__banner" role="region" aria-labelledby="sushi-promo-title">
      <button type="button" class="sushi-promo__close" data-promo-label="close"><span aria-hidden="true">×</span></button>
      <div class="sushi-promo__photo" data-photo-slot="banner"><img src="sushi-promo-photo.jpeg" alt="" /></div>
      <div class="sushi-promo__body">
        <p class="sushi-promo__eyebrow" data-promo-text="eyebrow"></p>
        <h2 class="sushi-promo__title" id="sushi-promo-title" data-promo-text="title"></h2>
        <p class="sushi-promo__text" data-promo-text="schedule"></p>
        <p class="sushi-promo__text" data-promo-text="slots"></p>
        <div class="sushi-promo__actions">
          <a class="sushi-promo__cta" href="${ORDER_URL}" target="_blank" rel="noopener noreferrer" data-promo-text="cta"></a>
          <span class="sushi-promo__note" data-promo-text="externalNote"></span>
        </div>
      </div>
    </section>
    <a class="sushi-promo__icon" href="${ORDER_URL}" target="_blank" rel="noopener noreferrer" data-promo-label="iconLabel" hidden>
      <span class="sushi-promo__icon-visual"><img src="nigiri-icon.png" alt="" /></span>
      <span class="sushi-promo__icon-label" data-promo-text="iconText"></span>
    </a>`;

  const banner = root.querySelector(".sushi-promo__banner");
  const closeButton = root.querySelector(".sushi-promo__close");
  const icon = root.querySelector(".sushi-promo__icon");

  function showBanner() {
    banner.classList.add("is-entering");
    banner.hidden = false;
    requestAnimationFrame(() => banner.classList.remove("is-entering"));
  }

  banner.hidden = true;
  if (document.querySelector("#welcome-splash")) {
    window.addEventListener("greenpub:welcome-finished", showBanner, { once: true });
  } else {
    showBanner();
  }

  const language = () => {
    const value = (document.documentElement.lang || "it").toLowerCase();
    return value.startsWith("en") ? "en" : "it";
  };

  function applyLanguage() {
    const text = messages[language()];
    root.querySelectorAll("[data-promo-text]").forEach((node) => {
      node.textContent = text[node.dataset.promoText] || "";
    });
    root.querySelectorAll("[data-promo-label]").forEach((node) => {
      node.setAttribute("aria-label", text[node.dataset.promoLabel] || "");
    });
  }

  const EDGE_MARGIN = 16;
  const DRAG_THRESHOLD = 5;
  const DEFAULT_ICON_SIZE = 78;
  let position = { left: 0, top: 0 };
  let drag = null;
  let suppressActivation = false;

  const clamp = (value, min, max) => Math.min(Math.max(value, min), Math.max(min, max));

  function iconBounds() {
    const rect = icon.getBoundingClientRect();
    const width = rect.width || DEFAULT_ICON_SIZE;
    const height = rect.height || DEFAULT_ICON_SIZE;
    return {
      width,
      height,
      maxLeft: Math.max(0, window.innerWidth - width),
      maxTop: Math.max(0, window.innerHeight - height)
    };
  }

  function setPosition(left, top) {
    const bounds = iconBounds();
    position = { left: clamp(left, 0, bounds.maxLeft), top: clamp(top, 0, bounds.maxTop) };
    icon.style.left = `${position.left}px`;
    icon.style.top = `${position.top}px`;
  }

  function resetPosition() {
    const bounds = iconBounds();
    setPosition(window.innerWidth - bounds.width - EDGE_MARGIN, window.innerHeight - bounds.height - EDGE_MARGIN);
  }

  function closeBanner() {
    banner.hidden = true;
    icon.hidden = false;
    resetPosition();
    icon.focus({ preventScroll: true });
  }

  closeButton.addEventListener("click", closeBanner);

  icon.addEventListener("pointerdown", (event) => {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    suppressActivation = false;
    const rect = icon.getBoundingClientRect();
    drag = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      originLeft: rect.left,
      originTop: rect.top,
      moved: false
    };
    try {
      icon.setPointerCapture(event.pointerId);
    } catch {}
  });

  icon.addEventListener("pointermove", (event) => {
    if (!drag || event.pointerId !== drag.pointerId) return;
    const dx = event.clientX - drag.startX;
    const dy = event.clientY - drag.startY;
    if (!drag.moved && Math.hypot(dx, dy) > DRAG_THRESHOLD) {
      drag.moved = true;
      icon.classList.add("is-dragging");
    }
    if (!drag.moved) return;
    event.preventDefault();
    setPosition(drag.originLeft + dx, drag.originTop + dy);
  });

  function endDrag(event) {
    if (!drag || event.pointerId !== drag.pointerId) return;
    const wasDragged = drag.moved && event.type === "pointerup";
    drag = null;
    icon.classList.remove("is-dragging");
    try {
      if (icon.hasPointerCapture(event.pointerId)) icon.releasePointerCapture(event.pointerId);
    } catch {}
    if (wasDragged) suppressActivation = true;
  }

  icon.addEventListener("pointerup", endDrag);
  icon.addEventListener("pointercancel", endDrag);

  icon.addEventListener("click", (event) => {
    if (!suppressActivation) return;
    event.preventDefault();
    suppressActivation = false;
  });

  window.addEventListener("resize", () => {
    if (!icon.hidden) setPosition(position.left, position.top);
  });

  stylesheet.addEventListener("load", () => {
    if (!icon.hidden) setPosition(position.left, position.top);
  });

  new MutationObserver(applyLanguage).observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["lang"]
  });

  applyLanguage();
})();
