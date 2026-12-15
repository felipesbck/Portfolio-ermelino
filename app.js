(() => {
  "use strict";
  const doctor = window.DOCTOR;
  document.querySelectorAll("[data-field]").forEach(element => {
    const key = element.dataset.field;
    if (typeof doctor[key] !== "string") return;
    // Apenas estes campos admitem a marcação <em> do arquivo de configuração.
    if (key === "headline") renderEmphasis(element, doctor[key]);
    else element.textContent = doctor[key];
  });
  function renderEmphasis(element, value) {
    element.replaceChildren();
    const parts = value.split(/(<em>.*?<\/em>)/g);
    parts.forEach(part => {
      if (part.startsWith("<em>") && part.endsWith("</em>")) {
        const em = document.createElement("em");
        em.textContent = part.slice(4, -5);
        element.append(em);
      } else element.append(document.createTextNode(part));
    });
  }
  document.title = doctor.name + " | " + doctor.specialty;
  const portrait = document.getElementById("portrait");
  portrait.src = doctor.portrait;
  portrait.alt = doctor.portraitAlt;
  renderEmphasis(document.querySelector("#atuacao h2"), doctor.servicesTitle);
  const training = document.getElementById("training");
  doctor.training.forEach(item => {
    const li = document.createElement("li");
    li.textContent = item;
    training.append(li);
  });
  const services = document.getElementById("services");
  doctor.services.forEach((service, index) => {
    const card = document.createElement("article");
    card.className = "service-card";
    const number = document.createElement("span");
    number.className = "service-number";
    number.textContent = String(index + 1).padStart(2, "0");
    number.setAttribute("aria-hidden", "true");
    const heading = document.createElement("h3");
    heading.textContent = service.title;
    const description = document.createElement("p");
    description.textContent = service.description;
    card.append(number, heading, description);
    services.append(card);
  });
  const faq = document.getElementById("faq-list");
  doctor.faqs.forEach(item => {
    const details = document.createElement("details");
    const summary = document.createElement("summary");
    summary.textContent = item.question;
    const answer = document.createElement("p");
    answer.textContent = item.answer;
    details.append(summary, answer);
    faq.append(details);
  });
  const mapLink = document.getElementById("map-link");
  if (/^https:\/\//i.test(doctor.mapUrl)) {
    mapLink.href = doctor.mapUrl;
    mapLink.hidden = false;
  }
  const dialog = document.getElementById("booking");
  const whatsapp = document.getElementById("whatsapp-link");
  const email = document.getElementById("email-link");
  const phone = (doctor.whatsapp || "").replace(/\D/g, "");
  const validPhone = /^\d{10,15}$/.test(phone);
  const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(doctor.email || "");
  if (validPhone) {
    const message = "Olá! Gostaria de solicitar uma consulta com " + doctor.name + ".";
    whatsapp.href = "https://wa.me/" + phone + "?text=" + encodeURIComponent(message);
    whatsapp.hidden = false;
  }
  if (validEmail) {
    email.href = "mailto:" + doctor.email + "?subject=" + encodeURIComponent("Solicitação de consulta");
    email.hidden = false;
  }
  document.getElementById("demo-note").hidden = validPhone || validEmail;
  if (!validPhone && !validEmail) {
    document.getElementById("booking-description").textContent = "Os canais de contato ainda não foram configurados neste modelo.";
  }
  document.querySelectorAll("[data-book]").forEach(button => {
    button.addEventListener("click", () => dialog.showModal());
  });
  dialog.querySelector(".close").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", event => {
    if (event.target === dialog) {
      const rect = dialog.getBoundingClientRect();
      if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
    }
  });
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.getElementById("navigation");
  function closeMenu() {
    toggle.setAttribute("aria-expanded", "false");
    nav.classList.remove("open");
  }
  toggle.addEventListener("click", () => {
    const open = toggle.getAttribute("aria-expanded") !== "true";
    toggle.setAttribute("aria-expanded", String(open));
    nav.classList.toggle("open", open);
  });
  nav.addEventListener("click", event => {
    if (event.target.closest("a, button")) closeMenu();
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape") closeMenu();
  });
  window.matchMedia("(min-width: 681px)").addEventListener("change", closeMenu);
  document.getElementById("year").textContent = new Date().getFullYear();
})();
