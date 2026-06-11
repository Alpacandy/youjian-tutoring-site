const currentYear = document.querySelector("#currentYear");
const navLinks = Array.from(document.querySelectorAll(".nav-links a"));

if (currentYear) {
  currentYear.textContent = new Date().getFullYear();
}

if (navLinks.length > 0 && "IntersectionObserver" in window) {
  const sections = navLinks
    .map((link) => {
      const target = link.getAttribute("href");
      return target && target.startsWith("#") ? document.querySelector(target) : null;
    })
    .filter(Boolean);

  const linkBySectionId = new Map(
    navLinks.map((link) => [link.getAttribute("href")?.slice(1), link]),
  );

  const observer = new IntersectionObserver(
    (entries) => {
      let activeId = null;

      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          activeId = entry.target.id;
        }
      });

      if (!activeId) {
        return;
      }

      linkBySectionId.forEach((link) => link.classList.remove("is-active"));
      linkBySectionId.get(activeId)?.classList.add("is-active");
    },
    {
      rootMargin: "-35% 0px -55% 0px",
      threshold: 0.08,
    },
  );

  sections.forEach((section) => observer.observe(section));
}
