(function () {
  var WHATSAPP_NUMBER = "524441308013"; // Privada Ankara — WhatsApp de ventas
  
  var MESSAGES = {
    general: "Hola, vengo de privadaankara.mx y me gustaría obtener información de Privada Ankara.",
    onix: "Hola, vengo de privadaankara.mx y me gustaría obtener información del modelo Onix.",
    onix3p: "Hola, vengo de privadaankara.mx y me gustaría obtener información del modelo Onix 3P.",
    agata: "Hola, vengo de privadaankara.mx y me gustaría obtener información del modelo Ágata."
  };

  function waLink(key) {
    var text = MESSAGES[key] || MESSAGES.general;
    return "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(text);
  }

  document.querySelectorAll("[data-wa-cta]").forEach(function (el) {
    el.setAttribute("href", waLink(el.getAttribute("data-wa-cta")));
    el.setAttribute("target", "_blank");
    el.setAttribute("rel", "noopener");
  });

  var waFloat = document.getElementById("waFloat");
  if (waFloat) {
    waFloat.addEventListener("click", function () {
      window.open(waLink("general"), "_blank", "noopener");
    });
  }

  var header = document.getElementById("siteHeader");
  function onScroll() {
    if (window.scrollY > 40) header.classList.add("scrolled");
    else header.classList.remove("scrolled");
  }
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  var navToggle = document.getElementById("navToggle");
  var nav = document.getElementById("mainNav");
  if (navToggle && nav) {
    navToggle.addEventListener("click", function () {
      nav.classList.toggle("open");
    });
    nav.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () { nav.classList.remove("open"); });
    });
  }

  document.querySelectorAll("[data-toggle]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var target = document.getElementById(btn.getAttribute("data-toggle"));
      if (!target) return;
      var isHidden = target.hasAttribute("hidden");
      if (isHidden) {
        target.removeAttribute("hidden");
        btn.textContent = "Ocultar plantas arquitectónicas";
      } else {
        target.setAttribute("hidden", "");
        btn.textContent = "Ver plantas arquitectónicas";
      }
    });
  });

  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();
})();
