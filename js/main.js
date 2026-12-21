// Оглавление кейса: подсвечивает пункт текущего раздела (класс is-active).
// Несколько разделов могут вести к одному пункту: data-toc-section="<id пункта>".
// Без JS оглавление остаётся обычным списком якорей.
(function initToc() {
  const toc = document.querySelector("[data-toc]");
  const sections = document.querySelectorAll("[data-toc-section]");
  if (!toc || !sections.length || !("IntersectionObserver" in window)) return;

  const links = new Map();
  toc.querySelectorAll('a[href^="#"]').forEach((link) => {
    links.set(link.getAttribute("href").slice(1), link);
  });

  function setActive(id) {
    links.forEach((link, key) => {
      const isActive = key === id;
      link.classList.toggle("is-active", isActive);
      if (isActive) {
        link.setAttribute("aria-current", "true");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }

  // Активен самый нижний из разделов, что сейчас в верхней трети экрана.
  const visible = new Set();
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) visible.add(entry.target);
        else visible.delete(entry.target);
      });
      const current = [...sections].filter((section) => visible.has(section)).pop();
      if (current) setActive(current.dataset.tocSection || current.id);
    },
    { rootMargin: "0px 0px -66% 0px" }
  );

  sections.forEach((section) => observer.observe(section));
})();

// Видео-обложка: играет с начала, пока курсор над ней; без наведения стоит на кадре покоя.
// Кадр покоя задаётся в src фрагментом #t=<секунды> (по умолчанию первый кадр),
// так он виден и без JS. При prefers-reduced-motion видео не запускается.
(function initHoverVideo() {
  const videos = document.querySelectorAll("[data-hover-video]");
  if (!videos.length) return;

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  videos.forEach((video) => {
    const match = video.getAttribute("src").match(/#t=([\d.]+)/);
    const restTime = match ? Number(match[1]) : 0;

    video.addEventListener("mouseenter", () => {
      if (reducedMotion.matches) return;
      video.currentTime = 0;
      video.play().catch(() => {});
    });

    video.addEventListener("mouseleave", () => {
      video.pause();
      video.currentTime = restTime;
    });
  });
})();

// Выпадающие панели шапки (Projects, Contact). По наведению открывает CSS;
// скрипт добавляет открытие по клику (класс is-open), закрытие по Esc и клику мимо,
// и держит aria-expanded в соответствии с тем, что видно.
(function initDropdowns() {
  const dropdowns = document.querySelectorAll("[data-dropdown]");
  if (!dropdowns.length) return;

  const canHover = window.matchMedia("(hover: hover)");

  function setOpen(dropdown, isOpen) {
    dropdown.classList.toggle("is-open", isOpen);
    dropdown.querySelector("button").setAttribute("aria-expanded", String(isOpen));
  }

  function closeAll(except) {
    dropdowns.forEach((dropdown) => {
      if (dropdown !== except) setOpen(dropdown, false);
    });
  }

  dropdowns.forEach((dropdown) => {
    const button = dropdown.querySelector("button");

    // На устройствах с курсором панель и так открыта наведением — клик её не закрывает
    button.addEventListener("click", () => {
      const isOpen = canHover.matches || !dropdown.classList.contains("is-open");
      closeAll(dropdown);
      setOpen(dropdown, isOpen);
    });

    // Наведение: панель уже видна через CSS, синхронизируем состояние
    dropdown.addEventListener("mouseenter", () => {
      if (!canHover.matches) return;
      closeAll(dropdown);
      setOpen(dropdown, true);
    });

    dropdown.addEventListener("mouseleave", () => {
      if (canHover.matches) setOpen(dropdown, false);
    });

    dropdown.addEventListener("focusout", (event) => {
      if (!dropdown.contains(event.relatedTarget)) setOpen(dropdown, false);
    });
  });

  document.addEventListener("click", (event) => {
    if (!event.target.closest("[data-dropdown]")) closeAll();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    const open = document.querySelector("[data-dropdown].is-open, [data-dropdown]:focus-within");
    closeAll();
    if (open) open.querySelector("button").focus();
  });
})();

// Email в Contact: ссылка открывает почту как обычный mailto, а скрипт
// заодно копирует адрес и показывает подсказку из HTML ([data-toast]) —
// на случай, если почтовой программы у посетителя нет.
(function initCopyEmail() {
  const links = document.querySelectorAll("[data-copy-email]");
  const toast = document.querySelector("[data-toast]");
  if (!links.length || !toast || !navigator.clipboard) return;

  let timer;

  links.forEach((link) => {
    link.addEventListener("click", () => {
      const address = link.getAttribute("href").replace("mailto:", "");

      navigator.clipboard
        .writeText(address)
        .then(() => {
          toast.classList.add("is-visible");
          clearTimeout(timer);
          timer = setTimeout(() => toast.classList.remove("is-visible"), 1600);
        })
        .catch(() => {});
    });
  });
})();

// Согласие на аналитику (Microsoft Clarity, Consent API v2).
// Пока посетитель не ответил, Clarity не ставит cookie. Ответ хранится в localStorage,
// полоса показывается один раз. Без JS полоса остаётся скрытой, cookie не ставятся.
(function initConsent() {
  const bar = document.querySelector("[data-consent]");
  const KEY = "analytics-consent";

  function tellClarity(choice) {
    if (typeof window.clarity !== "function") return;
    window.clarity("consentv2", { ad_Storage: "denied", analytics_Storage: choice });
  }

  let saved = null;
  try {
    saved = localStorage.getItem(KEY);
  } catch (error) {
    saved = null;
  }

  if (saved === "granted" || saved === "denied") {
    tellClarity(saved);
    return;
  }
  if (!bar) return;

  bar.hidden = false;
  bar.querySelectorAll("[data-consent-choice]").forEach((button) => {
    button.addEventListener("click", () => {
      const choice = button.dataset.consentChoice;
      try {
        localStorage.setItem(KEY, choice);
      } catch (error) {
        // Без хранилища выбор действует только на этой странице.
      }
      tellClarity(choice);
      bar.hidden = true;
    });
  });
})();
