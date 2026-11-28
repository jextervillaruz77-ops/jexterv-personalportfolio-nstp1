const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const revealTargets = document.querySelectorAll(
  "main > section, .portfolio-reflection-card, .module-card, .module-page-content"
);

document.querySelectorAll(".module-nav-button").forEach((link) => {
  link.addEventListener("click", (event) => {
    if (
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }

    const destination = link.href;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      window.location.href = destination;
      return;
    }

    event.preventDefault();
    document.body.classList.add("page-out");
    window.setTimeout(() => {
      window.location.href = destination;
    }, 420);
  });
});

window.addEventListener("pageshow", () => {
  document.body.classList.remove("page-out");
});

if (!reduceMotion && "IntersectionObserver" in window && revealTargets.length > 0) {
  document.body.classList.add("scroll-reveal-ready");

  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );

  revealTargets.forEach((target) => {
    target.classList.add("scroll-reveal");
    revealObserver.observe(target);
  });
}
