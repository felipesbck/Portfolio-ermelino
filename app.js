(() => {
  "use strict";
  const doctor = window.DOCTOR;
  document.querySelectorAll("[data-field]").forEach(element => {
    const key = element.dataset.field;
    if (typeof doctor[key] === "string") element.textContent = doctor[key];
  });
  document.title = doctor.name + " | " + doctor.specialty;
  const heroName = document.querySelector(".hero-name h1");
  const nameParts = doctor.name.split(/\s+/);
  const surname = nameParts.splice(-2).join(" ");
  const surnameLine = document.createElement("span");
  surnameLine.textContent = surname;
  heroName.replaceChildren(document.createTextNode(nameParts.join(" ") + " "), surnameLine);

  const portrait = document.getElementById("portrait");
  portrait.src = doctor.portrait;
  portrait.alt = doctor.portraitAlt;

  const training = document.getElementById("training");
  doctor.training.forEach(item => {
    const li = document.createElement("li");
    if (item.logo) {
      const logo = document.createElement("img");
      logo.className = "institution-logo";
      logo.src = item.logo;
      logo.alt = "";
      logo.loading = "lazy";
      logo.decoding = "async";
      li.append(logo);
    }
    const copy = document.createElement("div");
    const heading = document.createElement("h3");
    heading.textContent = item.title;
    const detail = document.createElement("p");
    detail.textContent = [item.institution, item.detail].filter(Boolean).join(" · ");
    copy.append(heading, detail);
    li.append(copy);
    training.append(li);
  });

  const appointmentForm = document.getElementById("appointment-form");
  const appointmentName = document.getElementById("appointment-name");
  const appointmentNote = document.getElementById("appointment-note");
  const phone = (doctor.whatsapp || "").replace(/\D/g, "");
  const validPhone = /^\d{10,15}$/.test(phone);
  const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(doctor.email || "");
  if (!validPhone) {
    appointmentForm.querySelector("button[type=submit]").disabled = true;
    appointmentNote.textContent = validEmail
      ? "Para solicitar atendimento, use o link de e-mail."
      : "Os canais para solicitar atendimento ainda não foram configurados.";
  }
  const emailLink = document.getElementById("appointment-email");
  if (validEmail) {
    emailLink.href = "mailto:" + doctor.email + "?subject=" + encodeURIComponent("Solicitação de atendimento");
  } else {
    emailLink.hidden = true;
  }
  appointmentForm.addEventListener("submit", event => {
    event.preventDefault();
    if (!validPhone) return;
    const area = appointmentForm.querySelector('input[name="area"]:checked').value === "cirurgia" ? "cirurgia oncológica" : "perícia médica";
    const name = appointmentName.value.trim();
    const greeting = name ? "Olá, meu nome é " + name + "." : "Olá.";
    const message = greeting + " Gostaria de solicitar atendimento em " + area.toLowerCase() + " com " + doctor.name + ".";
    window.open("https://wa.me/" + phone + "?text=" + encodeURIComponent(message), "_blank", "noopener");
  });

  document.querySelectorAll("[data-area-choice]").forEach(link => {
    link.addEventListener("click", () => {
      const input = appointmentForm.querySelector('input[name="area"][value="' + link.dataset.areaChoice + '"]');
      if (input) input.checked = true;
    });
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

  const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
  if ("IntersectionObserver" in window && !motionPreference.matches) {
    const elements = document.querySelectorAll([
      ".practice-index-heading", ".practice-choices a",
      ".surgery-image", ".surgery-copy > *",
      ".expertise-heading > *", ".expertise-copy > *",
      "#formacao .formation-grid > *", "#agendamento .appointment-grid > *"
    ].join(","));
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.remove("reveal-pending");
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.08, rootMargin: "0px 0px -24px 0px" });
    elements.forEach((element, index) => {
      if (element.getBoundingClientRect().top < window.innerHeight - 24) return;
      element.classList.add("reveal-item", "reveal-pending");
      if (element.matches(".practice-choices a")) {
        element.style.setProperty("--reveal-delay", (index % 2) * 100 + "ms");
      }
      observer.observe(element);
    });
    motionPreference.addEventListener("change", event => {
      if (!event.matches) return;
      observer.disconnect();
      elements.forEach(element => element.classList.remove("reveal-pending"));
    });
  }

  const root = document.documentElement;
  const intro = document.querySelector(".site-intro");
  const emblem = document.querySelector(".hero .medical-emblem");
  if (root.classList.contains("intro-active")) {
    const finishIntro = () => {
      root.classList.remove("intro-active", "intro-revealing");
      if (intro) intro.replaceChildren();
    };
    if (!intro || !emblem || !Element.prototype.animate || motionPreference.matches) {
      finishIntro();
    } else {
      const moving = emblem.cloneNode(true);
      moving.classList.remove("medical-emblem");
      moving.classList.add("intro-emblem");
      const ids = new Map();
      moving.querySelectorAll("[id]").forEach(node => {
        const original = node.id;
        ids.set(original, "intro-copy-" + original);
        node.id = ids.get(original);
      });
      moving.querySelectorAll("*").forEach(node => {
        Array.from(node.attributes).forEach(attr => {
          let value = attr.value;
          ids.forEach((replacement, original) => {
            value = value.split("#" + original).join("#" + replacement);
          });
          if (value !== attr.value) node.setAttribute(attr.name, value);
        });
      });
      moving.querySelector(".emblem-snake").setAttribute("mask", "url(#intro-copy-emblem-snake-reveal)");
      intro.append(moving);
      moving.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 400, fill: "both" });
      window.setTimeout(() => {
        if (!root.classList.contains("intro-active") || motionPreference.matches) {
          finishIntro();
          return;
        }
        const from = moving.getBoundingClientRect();
        const to = emblem.getBoundingClientRect();
        const dx = to.left + to.width / 2 - (from.left + from.width / 2);
        const dy = to.top + to.height / 2 - (from.top + from.height / 2);
        const scale = to.width / from.width;
        root.classList.add("intro-revealing");
        const flight = moving.animate([
          { transform: "translate(-50%, -50%)" },
          { transform: `translate(-50%, -50%) translate(${dx}px, ${dy}px) scale(${scale})` }
        ], { duration: 900, easing: "cubic-bezier(.22,.7,.25,1)", fill: "forwards" });
        flight.finished.then(finishIntro, finishIntro);
      }, 1650);
      motionPreference.addEventListener("change", event => {
        if (event.matches) finishIntro();
      });
    }
  }
  document.getElementById("year").textContent = new Date().getFullYear();
})();
