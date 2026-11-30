(function () {
  "use strict";

  var nav = document.querySelector("[data-nav]");
  var toggle = document.querySelector("[data-nav-toggle]");
  if (nav && toggle) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    nav.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("is-open")) {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.focus();
      }
    });
  }


  var dd = document.querySelector("[data-lang-dd]");
  if (dd) {
    var btn = dd.querySelector("[data-lang-toggle]");
    var menu = dd.querySelector(".lang-dd-menu");
    function setOpen(open) {
      if (!btn || !menu) return;
      btn.setAttribute("aria-expanded", open ? "true" : "false");
      if (open) menu.removeAttribute("hidden");
      else menu.setAttribute("hidden", "");
    }
    function isOpen() { return btn && btn.getAttribute("aria-expanded") === "true"; }
    btn.addEventListener("click", function (e) {
      e.stopPropagation();
      setOpen(!isOpen());
    });
    document.addEventListener("click", function (e) {
      if (isOpen() && !dd.contains(e.target)) setOpen(false);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && isOpen()) {
        setOpen(false);
        btn.focus();
      }
    });
  }

  var items = Array.prototype.slice.call(document.querySelectorAll("[data-lightbox]"));
  if (!items.length) return;

  var box = document.createElement("div");
  box.className = "lb";
  box.setAttribute("hidden", "");
  box.setAttribute("role", "dialog");
  box.setAttribute("aria-modal", "true");
  var lbLang = (document.documentElement.lang || "pl").toLowerCase();
  if (lbLang.indexOf("zh") === 0) lbLang = "zh";
  var lbI18n = {
    pl: {label:"Podgląd zdjęcia", close:"Zamknij", prev:"Poprzednie zdjęcie", next:"Następne zdjęcie"},
    en: {label:"Image preview", close:"Close", prev:"Previous photo", next:"Next photo"},
    de: {label:"Bildvorschau", close:"Schließen", prev:"Vorheriges Foto", next:"Nächstes Foto"},
    fr: {label:"Aperçu de la photo", close:"Fermer", prev:"Photo précédente", next:"Photo suivante"},
    zh: {label:"图片预览", close:"关闭", prev:"上一张", next:"下一张"}
  };
  var L = lbI18n[lbLang] || lbI18n.pl;
  box.setAttribute("aria-label", L.label);
  box.innerHTML =
    '<button class="lb-close" type="button" aria-label="' + L.close + '">&times;</button>' +
    '<button class="lb-prev" type="button" aria-label="' + L.prev + '">&#8249;</button>' +
    '<figure class="lb-stage"><img alt=""><figcaption></figcaption></figure>' +
    '<button class="lb-next" type="button" aria-label="' + L.next + '">&#8250;</button>';
  document.body.appendChild(box);

  var img = box.querySelector("img");
  var cap = box.querySelector("figcaption");
  var i = 0;
  var lastFocus = null;

  function show(idx) {
    i = (idx + items.length) % items.length;
    var el = items[i];
    img.src = el.getAttribute("data-full") || el.getAttribute("src");
    img.alt = el.getAttribute("alt") || "";
    var label = el.getAttribute("data-caption") || el.getAttribute("alt") || "";
    cap.textContent = label;
    cap.hidden = !label;
  }

  function open(idx) {
    lastFocus = document.activeElement;
    show(idx);
    box.removeAttribute("hidden");
    document.body.classList.add("lb-lock");
    box.querySelector(".lb-close").focus();
  }

  function close() {
    box.setAttribute("hidden", "");
    document.body.classList.remove("lb-lock");
    img.removeAttribute("src");
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  items.forEach(function (el, idx) {
    el.addEventListener("click", function (e) {
      e.preventDefault();
      open(idx);
    });
    if (el.tagName === "A") {
      el.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          open(idx);
        }
      });
    }
  });

  box.querySelector(".lb-close").addEventListener("click", close);
  box.querySelector(".lb-prev").addEventListener("click", function () { show(i - 1); });
  box.querySelector(".lb-next").addEventListener("click", function () { show(i + 1); });
  // tło nie zamyka — jak w galeriach na e-offroad.com
  document.addEventListener("keydown", function (e) {
    if (box.hasAttribute("hidden")) return;
    if (e.key === "Escape") close();
    else if (e.key === "ArrowLeft") show(i - 1);
    else if (e.key === "ArrowRight") show(i + 1);
  });
})();
