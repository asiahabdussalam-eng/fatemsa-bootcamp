const countdowns = document.querySelectorAll(".countdown");

function updateCountdown(element) {
  const targetDate = new Date(element.dataset.eventDate).getTime();
  const now = Date.now();
  const distance = Math.max(0, targetDate - now);

  const days = Math.floor(distance / 86400000);
  const hours = Math.floor((distance % 86400000) / 3600000);
  const minutes = Math.floor((distance % 3600000) / 60000);
  const seconds = Math.floor((distance % 60000) / 1000);

  const values = { days, hours, minutes, seconds };

  Object.entries(values).forEach(([unit, value]) => {
    const output = element.querySelector(`[data-${unit}]`);
    if (output) output.textContent = String(value).padStart(2, "0");
  });

  if (distance === 0) {
    element.setAttribute("aria-label", "Event has started");
  }
}

function refreshCountdowns() {
  countdowns.forEach(updateCountdown);
}

refreshCountdowns();
setInterval(refreshCountdowns, 1000);

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelectorAll(".nav-links a");

menuToggle.addEventListener("click", () => {
  const isOpen = document.body.classList.toggle("menu-open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
});

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    document.body.classList.remove("menu-open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open menu");
  });
});

const ticketForm = document.querySelector("#ticket-form");

ticketForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const name = new FormData(ticketForm).get("name").trim();
  document.querySelector("#ticket-confirmation").textContent =
    `Thanks, ${name}! Your ticket request has been received.`;
  ticketForm.reset();
});
