const header = document.querySelector(".site-header");
const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#site-nav");

header.classList.add("menu-ready");
menuButton.hidden = false;

function setMenuOpen(open) {
  menuButton.setAttribute("aria-expanded", String(open));
  navigation.classList.toggle("is-open", open);
}

menuButton.addEventListener("click", () => {
  setMenuOpen(menuButton.getAttribute("aria-expanded") === "false");
});

navigation.addEventListener("click", (event) => {
  const link = event.target.closest('a[href^="#"]');
  if (!link || !navigation.classList.contains("is-open")) return;

  if (menuButton.getClientRects().length) {
    const destination = document.querySelector(link.hash);
    destination.setAttribute("tabindex", "-1");
    destination.focus({ preventScroll: true });
  }
  setMenuOpen(false);
});

header.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && navigation.classList.contains("is-open")) {
    setMenuOpen(false);
    menuButton.focus();
  }
});

const leadsInput = document.querySelector("#leads");
const dealInput = document.querySelector("#deal");
const todayInput = document.querySelector("#today");
const targetInput = document.querySelector("#auto");
const closeInput = document.querySelector("#close");
const currencyInput = document.querySelector("#currency");
const decimal = new Intl.NumberFormat("en-US", { maximumFractionDigits: 1 });

function updateCalculator() {
  const leads = leadsInput.valueAsNumber;
  const deal = dealInput.valueAsNumber;
  const today = todayInput.valueAsNumber;
  const target = targetInput.valueAsNumber;
  const close = closeInput.valueAsNumber;
  const money = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: currencyInput.value,
    maximumFractionDigits: 0,
  });
  const extraLeads = Math.max(0, leads * (target - today) / 100);
  const extraCustomers = extraLeads * close / 100;
  const monthly = extraCustomers * deal;

  document.querySelector("#leadsOut").value = decimal.format(leads);
  document.querySelector("#dealOut").value = money.format(deal);
  document.querySelector("#todayOut").value = today + "%";
  document.querySelector("#autoOut").value = target + "%";
  document.querySelector("#closeOut").value = close + "%";
  document.querySelector("#monthly").textContent = money.format(monthly);
  document.querySelector("#yearly").textContent = money.format(12 * monthly);
  document.querySelector("#extraLeads").textContent = decimal.format(extraLeads);
  document.querySelector("#extraCustomers").textContent = decimal.format(extraCustomers);
}

document.querySelector(".calc-controls").addEventListener("input", updateCalculator);
updateCalculator();

const form = document.forms.namedItem("free-audit");
const formStatus = document.querySelector("#form-status");
const submitButton = form.querySelector('button[type="submit"]');

document.querySelectorAll("[data-service]").forEach((link) => {
  link.addEventListener("click", () => {
    form.elements.namedItem("service").value = link.dataset.service;
  });
});

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (submitButton.disabled) return;

  const body = new URLSearchParams(new FormData(form));
  submitButton.disabled = true;
  formStatus.dataset.state = "pending";
  formStatus.textContent = "Sending your request…";

  try {
    const response = await fetch("/", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body,
    });
    if (!response.ok) throw new Error("Submission failed");

    form.reset();
    formStatus.dataset.state = "success";
    formStatus.textContent = "Thanks. We’ll email you to arrange your strategy call.";
  } catch {
    formStatus.dataset.state = "error";
    formStatus.textContent = "We couldn’t send your request. Try again or use the email link.";
  } finally {
    submitButton.disabled = false;
  }
});

document.querySelector("#year").textContent = new Date().getFullYear();
