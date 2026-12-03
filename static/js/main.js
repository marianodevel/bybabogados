const navLinks = document.querySelectorAll(".site-header nav a");
const sections = document.querySelectorAll("main section[id]");

const supportsScrollTargetGroup = CSS.supports("scroll-target-group: auto");

if (supportsScrollTargetGroup) {
  const syncAriaCurrent = () => {
    const currentLink = document.querySelector(
      ".site-header nav a:target-current"
    );
    navLinks.forEach((link) => {
      link.classList.remove("target-current");
      link.setAttribute(
        "aria-current",
        link === currentLink ? "true" : "false"
      );
    });
  };

  syncAriaCurrent();
  document.addEventListener("scrollend", syncAriaCurrent);
  window.addEventListener("hashchange", syncAriaCurrent);
} else {
  const setActiveLink = (id) => {
    navLinks.forEach((link) => {
      const isActive = link.getAttribute("href") === `#${id}`;
      link.classList.toggle("target-current", isActive);
      link.setAttribute("aria-current", isActive ? "true" : "false");
    });
  };

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveLink(entry.target.getAttribute("id"));
        }
      });
    },
    {
      root: null,
      rootMargin: "-50% 0px -50% 0px",
      threshold: 0,
    }
  );

  sections.forEach((section) => observer.observe(section));

  window.addEventListener("hashchange", () => {
    const id = window.location.hash.slice(1);
    if (id) {
      setActiveLink(id);
    }
  });
}

/* Floating WhatsApp button fallback for browsers without container-type: scroll-state */
const floatingWhatsapp = document.querySelector(".floating-whatsapp");
const heroSection = document.getElementById("inicio");

if (floatingWhatsapp && heroSection) {
  if (!CSS.supports("container-type", "scroll-state")) {
    const heroObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          document.body.classList.toggle("scrolled", !entry.isIntersecting);
        });
      },
      { threshold: 0.15 }
    );

    heroObserver.observe(heroSection);
  }

  floatingWhatsapp.addEventListener("focusout", (event) => {
    if (!event.relatedTarget) {
      const main = document.getElementById("contenido-principal");
      if (main) {
        main.setAttribute("tabindex", "-1");
        main.focus({ preventScroll: true });
      }
    }
  });
}
