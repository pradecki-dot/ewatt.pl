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

  var items = Array.prototype.slice.call(document.querySelectorAll("[data-lightbox]"));
  if (!items.length) return;

  var box = document.createElement("div");
  box.className = "lb";
  box.setAttribute("hidden", "");
  box.setAttribute("role", "dialog");
  box.setAttribute("aria-modal", "true");
  box.setAttribute("aria-label", "Podgląd zdjęcia");
  box.innerHTML =
    '<button class="lb-close" type="button" aria-label="Zamknij">&times;</button>' +
    '<button class="lb-prev" type="button" aria-label="Poprzednie zdjęcie">&#8249;</button>' +
    '<figure class="lb-stage"><img alt=""><figcaption></figcaption></figure>' +
    '<button class="lb-next" type="button" aria-label="Następne zdjęcie">&#8250;</button>';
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
