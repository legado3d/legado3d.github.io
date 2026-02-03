// Mobile menu
const toggle = document.querySelector(".nav__toggle");
const navList = document.getElementById("navList");

if (toggle && navList) {
  toggle.addEventListener("click", () => {
    const isOpen = navList.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(isOpen));
  });

  // Close menu when clicking a link
  navList.querySelectorAll("a").forEach(a => {
    a.addEventListener("click", () => {
      navList.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
    });
  });

  // Close on outside click
  document.addEventListener("click", (e) => {
    const clickedInside = navList.contains(e.target) || toggle.contains(e.target);
    if (!clickedInside) {
      navList.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
    }
  });
}

// Portfolio filter
const chips = document.querySelectorAll(".chip");
const items = document.querySelectorAll("#workGrid .work");

chips.forEach(chip => {
  chip.addEventListener("click", () => {
    chips.forEach(c => c.classList.remove("is-active"));
    chip.classList.add("is-active");

    const filter = chip.dataset.filter;

    items.forEach(it => {
      const cat = it.dataset.cat;
      const show = (filter === "all" || filter === cat);
      it.style.display = show ? "" : "none";
    });
  });
});

// Fake submit handlers (replace with your backend)
function wireForm(formId, statusId) {
  const form = document.getElementById(formId);
  const status = document.getElementById(statusId);
  if (!form || !status) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    status.textContent = "✅ Listo. Recibimos tu solicitud. Te responderemos pronto.";
    form.reset();
  });
}

wireForm("quoteForm", "formStatus");
wireForm("contactForm", "contactStatus");

// Footer year
const y = document.getElementById("year");
if (y) y.textContent = new Date().getFullYear();

