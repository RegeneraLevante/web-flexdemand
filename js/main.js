/* FLEXDEMAND · comportamiento de la página.
   Lee los resultados, las novedades y los datos opcionales de data/actualizaciones.js */
(function () {
  "use strict";

  var D = window.FLEXDEMAND || {};

  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }

  function fechaLarga(d) {
    return d.toLocaleDateString("es-ES", { day: "numeric", month: "long", year: "numeric" });
  }

  /* Año actual en el pie */
  var anyfin = $("#anyfin");
  if (anyfin) anyfin.textContent = "2025–" + new Date().getFullYear();

  /* --- Resultados: estado y enlaces ------------------------------------- */
  (function () {
    var R = D.resultados || {};
    $$("[data-r]").forEach(function (li) {
      var id = li.getAttribute("data-r");
      var info = R[id] || {};
      var s = info.estado === "disponible" || info.estado === "en-curso" ? info.estado : "";
      var host = li.tagName === "LI" ? li.lastElementChild : li;
      if (s) {
        var chip = el("span", "chip", s === "disponible" ? "Disponible" : "En elaboración");
        chip.setAttribute("data-s", s);
        host.appendChild(document.createTextNode(" "));
        host.appendChild(chip);
      }
      if (info.url) {
        var a = el("a", null, "Ver documento");
        a.href = info.url;
        a.target = "_blank"; a.rel = "noopener";
        host.appendChild(document.createTextNode(" "));
        host.appendChild(a);
      }
    });
  })();

  /* --- Ayuda y contacto (opcionales) ------------------------------------ */
  (function () {
    var A = D.ayuda || {};
    [["#ayuda-importe", A.importeConcedido], ["#ayuda-inversion", A.inversionTotal]].forEach(function (x) {
      var n = $(x[0]);
      if (n && x[1]) { n.hidden = false; $("dd", n).textContent = x[1]; }
    });

    var C = D.contacto || {}, box = $("#contacto");
    if (!box || !(C.email || C.linkedin || C.web)) return;
    box.hidden = false;
    box.appendChild(el("strong", null, "Contacto"));
    if (C.email) { var a1 = el("a", null, C.email); a1.href = "mailto:" + C.email; box.appendChild(a1); }
    if (C.linkedin) { var a2 = el("a", null, "LinkedIn"); a2.href = C.linkedin; a2.target = "_blank"; a2.rel = "noopener"; box.appendChild(a2); }
    if (C.web) { var a3 = el("a", null, C.web.replace(/^https?:\/\//, "")); a3.href = C.web; a3.target = "_blank"; a3.rel = "noopener"; box.appendChild(a3); }
  })();

  /* --- Novedades --------------------------------------------------------- */
  (function () {
    var list = $("#news"), bar = $("#filters");
    if (!list) return;
    var TIPOS = { hito: "Hito", resultado: "Resultado", evento: "Evento", publicacion: "Publicación", prensa: "Prensa", video: "Vídeo" };
    var items = (D.novedades || []).slice().sort(function (a, b) { return a.fecha < b.fecha ? 1 : -1; });
    var activo = "todas";

    function pinta() {
      list.textContent = "";
      var vis = items.filter(function (n) { return activo === "todas" || n.tipo === activo; });
      vis.forEach(function (n) {
        var li = el("li", "card new");
        var d = new Date(n.fecha + "T00:00:00");
        var time = el("time", null, fechaLarga(d));
        time.setAttribute("datetime", n.fecha);
        time.appendChild(el("small", null, TIPOS[n.tipo] || "Novedad"));
        var body = el("div");
        body.appendChild(el("h3", null, n.titulo));
        if (n.resumen) body.appendChild(el("p", null, n.resumen));
        if (n.url) {
          var a = el("a", "more", (n.enlaceTexto || "Leer más") + " →");
          a.href = n.url; a.target = "_blank"; a.rel = "noopener";
          body.appendChild(a);
        }
        li.appendChild(time); li.appendChild(body);
        list.appendChild(li);
      });
    }

    /* Los filtros solo aparecen cuando hay suficientes entradas */
    var tiposUsados = Object.keys(TIPOS).filter(function (k) { return items.some(function (n) { return n.tipo === k; }); });
    if (items.length > 4 && tiposUsados.length > 1) {
      bar.hidden = false;
      [["todas", "Todas"]].concat(tiposUsados.map(function (k) { return [k, TIPOS[k]]; })).forEach(function (f) {
        var b = el("button", null, f[1]);
        b.type = "button";
        b.setAttribute("aria-pressed", String(f[0] === activo));
        b.addEventListener("click", function () {
          activo = f[0];
          $$("button", bar).forEach(function (x) { x.setAttribute("aria-pressed", String(x === b)); });
          pinta();
        });
        bar.appendChild(b);
      });
    }
    pinta();
  })();

  /* --- Newsletter ---------------------------------------------------------
     Los botones abren el formulario de Microsoft Forms en una pestaña nueva.
     Solo aparecen si data/actualizaciones.js tiene newsletter.formulario. */
  (function () {
    var url = (D.newsletter || {}).formulario;
    if (!url) return;
    $$("[data-newsletter]").forEach(function (a) { a.href = url; });
    $$("[data-newsletter], [data-newsletter-text], [data-newsletter-item]").forEach(function (n) { n.hidden = false; });
  })();

  /* --- Menú móvil y sección activa -------------------------------------- */
  (function () {
    var btn = $(".nav__toggle"), menu = $("#menu");
    if (btn && menu) {
      btn.addEventListener("click", function () {
        var open = menu.classList.toggle("open");
        btn.setAttribute("aria-expanded", String(open));
        btn.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
      });
      $$("a", menu).forEach(function (a) {
        a.addEventListener("click", function () {
          menu.classList.remove("open");
          btn.setAttribute("aria-expanded", "false");
        });
      });
    }
    if (!("IntersectionObserver" in window)) return;
    var links = $$("#menu a");
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        links.forEach(function (a) {
          a.setAttribute("aria-current", String(a.getAttribute("href") === "#" + e.target.id));
        });
      });
    }, { rootMargin: "-40% 0px -55% 0px" });
    links.forEach(function (a) {
      var s = $(a.getAttribute("href"));
      if (s) io.observe(s);
    });
  })();
})();
