// Menu mobilne
document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.getElementById("menu-toggle");
  const menu = document.getElementById("mobile-menu");

  if (toggle && menu) {
    toggle.addEventListener("click", () => {
      const isOpen = !menu.classList.contains("hidden");
      menu.classList.toggle("hidden");
      toggle.setAttribute("aria-expanded", String(!isOpen));
    });

    menu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        menu.classList.add("hidden");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Formularz newslettera (Web3Forms) - status bez przeładowania strony
  const form = document.querySelector(".newsletter-form");
  const status = document.querySelector("[data-form-status]");
  if (!form || !status) return;

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const formData = new FormData(form);
    const submitBtn = form.querySelector("button[type=submit]");

    submitBtn.disabled = true;
    status.hidden = false;
    status.textContent = "Wysyłanie…";

    try {
      const response = await fetch(form.action, {
        method: "POST",
        body: formData,
        headers: { Accept: "application/json" }
      });
      const result = await response.json();

      if (result.success) {
        status.textContent = "Dzięki! Odezwiemy się, gdy tylko ruszymy.";
        form.reset();
      } else {
        status.textContent = "Coś poszło nie tak. Spróbuj ponownie za chwilę.";
      }
    } catch (err) {
      status.textContent = "Brak połączenia. Sprawdź internet i spróbuj ponownie.";
    } finally {
      submitBtn.disabled = false;
    }
  });
});
