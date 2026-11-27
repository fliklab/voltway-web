// Voltway site — shared behavior (mobile nav close, scroll fade-in)

document.querySelectorAll(".mobile-nav a").forEach((link) => {
  link.addEventListener("click", () => {
    const menu = link.closest(".mobile-nav");
    if (menu) menu.open = false;
  });
});

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (!reduceMotion && "IntersectionObserver" in window) {
  const targets = document.querySelectorAll(".fade-in");
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  targets.forEach((el) => observer.observe(el));
} else {
  document.querySelectorAll(".fade-in").forEach((el) => el.classList.add("is-visible"));
}

// Contact form has no backend yet — prevent a dead submit and explain next steps.
const reserveForm = document.querySelector("#reserve-form");
if (reserveForm) {
  reserveForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const status = reserveForm.querySelector(".form-status");
    if (status) {
      status.hidden = false;
      status.focus();
    }
  });
}
