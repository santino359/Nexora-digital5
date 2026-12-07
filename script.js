
document.addEventListener("DOMContentLoaded", () => {

  // AÑO AUTOMÁTICO
  const year = document.getElementById("anio");

  if (year) {
    year.textContent = new Date().getFullYear();
  }

  // MENÚ PARA CELULARES
  const menuToggle = document.getElementById("menuToggle");
  const nav = document.getElementById("nav");

  if (menuToggle && nav) {

    menuToggle.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("active");

      menuToggle.textContent = isOpen ? "✕" : "☰";
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    nav.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => {
        nav.classList.remove("active");
        menuToggle.textContent = "☰";
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // SELECCIONAR UN PAQUETE
  const packageButtons = document.querySelectorAll("[data-plan]");
  const budgetSelect = document.getElementById("presupuesto");

  packageButtons.forEach(button => {
    button.addEventListener("click", () => {

      const plan = button.dataset.plan;

      if (budgetSelect) {
        const options = Array.from(budgetSelect.options);

        const selected = options.find(option =>
          option.textContent.startsWith(plan)
        );

        if (selected) {
          budgetSelect.value = selected.value;
        }
      }
    });
  });

  // FORMULARIO DE COTIZACIÓN POR WHATSAPP
  const contactForm = document.getElementById("contactForm");

  if (contactForm) {

    contactForm.addEventListener("submit", event => {

      event.preventDefault();

      if (!contactForm.reportValidity()) {
        return;
      }

      const name = document.getElementById("nombre").value.trim();
      const email = document.getElementById("email").value.trim();
      const service = document.getElementById("servicio").value;
      const budget = document.getElementById("presupuesto").value;
      const message = document.getElementById("mensaje").value.trim();

      const whatsappMessage = `
¡Hola, Nexora Digital!

Quiero solicitar información y una cotización.

Nombre: ${name}
Correo: ${email}
Servicio: ${service}
Paquete: ${budget}

Detalles de mi proyecto:
${message}

Espero su respuesta. ¡Gracias!
      `.trim();

      const whatsappURL =
        "https://wa.me/526145124186?text=" +
        encodeURIComponent(whatsappMessage);

      window.open(whatsappURL, "_blank", "noopener,noreferrer");

    });
  }

  console.log("Nexora Digital: sitio cargado correctamente.");

});
