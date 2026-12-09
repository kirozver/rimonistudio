(function () {
  "use strict";

  var header = document.querySelector("[data-header]");
  var menuToggle = document.querySelector(".menu-toggle");
  var nav = document.querySelector(".nav");
  var body = document.body;

  function onScroll() {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 24);
  }

  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  function closeMenu() {
    body.classList.remove("menu-open");
    header.classList.remove("menu-open");
    if (menuToggle) {
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Открыть меню");
    }
  }

  function openMenu() {
    body.classList.add("menu-open");
    header.classList.add("menu-open");
    if (menuToggle) {
      menuToggle.setAttribute("aria-expanded", "true");
      menuToggle.setAttribute("aria-label", "Закрыть меню");
    }
  }

  if (menuToggle) {
    menuToggle.addEventListener("click", function () {
      if (body.classList.contains("menu-open")) {
        closeMenu();
      } else {
        openMenu();
      }
    });
  }

  if (nav) {
    nav.addEventListener("click", function (event) {
      if (event.target.closest("a")) closeMenu();
    });
  }

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && body.classList.contains("menu-open")) {
      closeMenu();
      if (menuToggle) menuToggle.focus();
    }
  });

  document.addEventListener("click", function (event) {
    if (!body.classList.contains("menu-open")) return;
    if (header && !header.contains(event.target)) closeMenu();
  });

  window.addEventListener("resize", function () {
    if (window.innerWidth > 820) closeMenu();
  });

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var revealItems = document.querySelectorAll(".reveal");

  if (reduceMotion || !("IntersectionObserver" in window)) {
    revealItems.forEach(function (item) {
      item.classList.add("is-visible");
    });
  } else {
    var revealObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -6% 0px" }
    );

    revealItems.forEach(function (item) {
      revealObserver.observe(item);
    });
  }

  // Preselect the package from pricing cards.
  var planSelect = document.getElementById("field-plan");
  var planLinks = document.querySelectorAll("[data-plan]");

  planLinks.forEach(function (link) {
    link.addEventListener("click", function () {
      var plan = link.getAttribute("data-plan");
      if (!planSelect || !plan) return;

      var hasOption = Array.prototype.some.call(planSelect.options, function (option) {
        return option.value === plan;
      });

      if (hasOption) planSelect.value = plan;
    });
  });

  var form = document.getElementById("order-form");
  var status = document.getElementById("form-status");
  var phone = "79140078409";

  function setStatus(message, isError) {
    if (!status) return;
    status.textContent = message;
    status.classList.toggle("is-error", Boolean(isError));
  }

  if (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();

      var nameField = document.getElementById("field-name");
      var contactField = document.getElementById("field-contact");
      var name = nameField ? nameField.value.trim() : "";
      var contact = contactField ? contactField.value.trim() : "";
      var occasion = document.getElementById("field-occasion");
      var story = document.getElementById("field-story");

      if (!name) {
        setStatus("Пожалуйста, укажите ваше имя.", true);
        if (nameField) nameField.focus();
        return;
      }

      if (!contact) {
        setStatus("Пожалуйста, оставьте телефон или мессенджер для связи.", true);
        if (contactField) contactField.focus();
        return;
      }

      var message = [
        "Здравствуйте! Хочу заказать песню в Rimoni Studio.",
        "",
        "Имя: " + name,
        "Контакт: " + contact,
        "Событие: " + (occasion ? occasion.value : "Не указано"),
        "Формат: " + (planSelect ? planSelect.value : "Не указано"),
        "История: " + (story && story.value.trim() ? story.value.trim() : "Расскажу при общении."),
        "",
        "Отправлено с сайта rimoni.studio"
      ].join("\n");

      var url = "https://wa.me/" + phone + "?text=" + encodeURIComponent(message);
      setStatus("Открываю WhatsApp с готовым сообщением… Если он не открылся, позвоните: 8 914 007-84-09.", false);

      var link = document.createElement("a");
      link.href = url;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      document.body.appendChild(link);
      link.click();
      link.remove();
    });
  }

  var year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());
})();
