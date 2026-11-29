// Оглавление кейса: подсвечивает пункт текущего шага (класс is-active).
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

  // Активен шаг, верх которого последним пересёк верхнюю треть экрана.
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) setActive(entry.target.id);
      });
    },
    { rootMargin: "0px 0px -66% 0px" }
  );

  sections.forEach((section) => observer.observe(section));
})();
