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

// Contact form submits to Google Forms. Split the native date input into the
// separate year/month/day fields Google Forms expects, then let the submit proceed.
const reserveForm = document.querySelector("#reserve-form");
if (reserveForm) {
  const startDate = reserveForm.querySelector("#start-date");
  reserveForm.addEventListener("submit", () => {
    if (startDate && startDate.value) {
      const [year, month, day] = startDate.value.split("-");
      reserveForm.querySelector('[name="entry.439443397_year"]').value = year;
      reserveForm.querySelector('[name="entry.439443397_month"]').value = String(Number(month));
      reserveForm.querySelector('[name="entry.439443397_day"]').value = String(Number(day));
    }
    const status = reserveForm.querySelector(".form-status");
    if (status) {
      status.hidden = false;
      status.focus();
    }
  });
}
