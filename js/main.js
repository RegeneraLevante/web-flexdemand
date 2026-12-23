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
      var enlaces = info.enlaces || (info.url ? [{ texto: "Ver documento", url: info.url }] : []);
      enlaces.forEach(function (d) {
        if (!d || !d.url) return;
        var a = el("a", "doclink", d.texto || "Ver documento");
        a.href = d.url;
        a.target = "_blank"; a.rel = "noopener";
        if (d.idioma) { a.lang = d.idioma; a.hreflang = d.idioma; }
        host.appendChild(document.createTextNode(" "));
        host.appendChild(a);
      });
    });
  })();

  /* --- Infografías ------------------------------------------------------ */
  (function () {
    var lista = $("#infos-lista"), bloque = $("#infografias");
    var items = (D.infografias || []).filter(function (i) { return i && i.titulo && i.imagen; })
      .sort(function (a, b) { return (a.fecha || "") < (b.fecha || "") ? 1 : -1; });
    if (!lista || !items.length) return;

    function ruta(i, f) { return f ? (i.carpeta || "") + f : ""; }
    function mesAnyo(f) {
      if (!f) return "";
      var t = new Date(f + "T12:00:00").toLocaleDateString("es-ES", { month: "long", year: "numeric" });
      return t.charAt(0).toUpperCase() + t.slice(1);
    }
    function srcset(i) {
      var s = [];
      if (i.miniatura) s.push(ruta(i, i.miniatura) + " 960w");
      s.push(ruta(i, i.imagen) + " 1920w");
      if (i.imagen2x) s.push(ruta(i, i.imagen2x) + " 3840w");
      return s.join(", ");
    }

    if (items.length === 1) lista.classList.add("infos__grid--uno");

    items.forEach(function (i, n) {
      var li = el("li", "card info");
      var ver = el("button", "info__thumb");
      ver.type = "button";
      ver.setAttribute("aria-label", "Ver «" + i.titulo + "» a tamaño completo");
      var img = el("img");
      img.src = ruta(i, i.miniatura || i.imagen);
      img.srcset = srcset(i);
      img.sizes = items.length === 1 ? "(max-width: 900px) 100vw, 760px" : "(max-width: 900px) 100vw, 580px";
      img.alt = i.alt || i.titulo;
      img.loading = "lazy"; img.decoding = "async";
      ver.appendChild(img);
      ver.appendChild(el("span", "info__zoom", "Ver a tamaño completo"));
      li.appendChild(ver);

      var body = el("div", "info__body");
      if (i.fecha) {
        var t = el("time", "info__date", mesAnyo(i.fecha));
        t.dateTime = i.fecha;
        body.appendChild(t);
      }
      body.appendChild(el("h4", null, i.titulo));
      if (i.resumen) body.appendChild(el("p", null, i.resumen));
      var acts = el("div", "info__acts");
      var b = el("button", "btn btn--sm btn--navy", "Ver infografía");
      b.type = "button";
      acts.appendChild(b);
      if (i.pdf) {
        var a = el("a", "btn btn--sm btn--line", "Descargar PDF");
        a.href = ruta(i, i.pdf);
        a.setAttribute("download", "");
        if (i.pdfPeso) a.appendChild(el("small", null, " (" + i.pdfPeso + ")"));
        acts.appendChild(a);
      }
      body.appendChild(acts);
      li.appendChild(body);
      [ver, b].forEach(function (x) { x.addEventListener("click", function () { abrir(n, x); }); });
      lista.appendChild(li);
    });
    bloque.hidden = false;

    /* Visor a pantalla completa */
    var dlg = $("#visor"), caja = $("#visor-img"), tit = $("#visor-tit"), pdf = $("#visor-pdf");
    var navs = $$(".visor__nav", dlg), actual = 0, origen = null;
    var usaDialog = dlg && typeof dlg.showModal === "function";

    function pinta(n) {
      actual = (n + items.length) % items.length;
      var i = items[actual];
      tit.textContent = i.titulo;
      caja.innerHTML = "";
      var pic = el("picture");
      if (i.imagenMovil) {
        var so = el("source");
        so.media = "(max-width: 700px)";
        so.srcset = ruta(i, i.imagenMovil);
        pic.appendChild(so);
      }
      var im = el("img");
      im.src = ruta(i, i.imagen);
      im.srcset = ruta(i, i.imagen) + " 1920w" + (i.imagen2x ? ", " + ruta(i, i.imagen2x) + " 3840w" : "");
      im.sizes = "min(100vw, 1920px)";
      im.alt = i.alt || i.titulo;
      pic.appendChild(im);
      caja.appendChild(pic);
      caja.scrollTop = 0; caja.scrollLeft = 0;
      $("#visor-hint").hidden = !!i.imagenMovil;
      pdf.hidden = !i.pdf;
      if (i.pdf) pdf.href = ruta(i, i.pdf);
    }
    function abrir(n, desde) {
      if (!usaDialog) { window.open(ruta(items[n], items[n].pdf || items[n].imagen), "_blank"); return; }
      origen = desde;
      pinta(n);
      navs.forEach(function (x) { x.hidden = items.length < 2; });
      dlg.showModal();
      document.documentElement.classList.add("modal-open");
    }
    if (!usaDialog) return;
    $$("[data-close]", dlg).forEach(function (x) { x.addEventListener("click", function () { dlg.close(); }); });
    navs.forEach(function (x) {
      x.addEventListener("click", function () { pinta(actual + Number(x.getAttribute("data-dir"))); });
    });
    dlg.addEventListener("keydown", function (e) {
      if (items.length < 2) return;
      if (e.key === "ArrowRight") pinta(actual + 1);
      if (e.key === "ArrowLeft") pinta(actual - 1);
    });
    caja.addEventListener("click", function (e) { if (e.target === caja) dlg.close(); });
    dlg.addEventListener("close", function () {
      document.documentElement.classList.remove("modal-open");
      if (origen) origen.focus();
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
    var items = (D.novedades || []).slice().sort(function (a, b) { return a.fecha === b.fecha ? 0 : a.fecha < b.fecha ? 1 : -1; });
    var activo = "todas";

    function pinta() {
      list.textContent = "";
      var vis = items.filter(function (n) { return activo === "todas" || n.tipo === activo; });
      vis.forEach(function (n) {
        var li = el("li", "card new");
        var soloMes = /^\d{4}-\d{2}$/.test(n.fecha);      /* "AAAA-MM": se muestra solo mes y año */
        var d = new Date((soloMes ? n.fecha + "-15" : n.fecha) + "T12:00:00");
        var txt = soloMes ? d.toLocaleDateString("es-ES", { month: "long", year: "numeric" }) : fechaLarga(d);
        var time = el("time", null, txt.charAt(0).toUpperCase() + txt.slice(1));
        time.setAttribute("datetime", n.fecha);
        time.appendChild(el("small", null, TIPOS[n.tipo] || "Novedad"));
        var body = el("div");
        body.appendChild(el("h3", null, n.titulo));
        if (n.resumen) body.appendChild(el("p", null, n.resumen));
        if (n.url) {
          var a = el("a", "more", (n.enlaceTexto || "Leer más") + " →");
          a.href = n.url;
          if (n.url.charAt(0) !== "#") { a.target = "_blank"; a.rel = "noopener"; }   /* enlaces a otra web: pestaña nueva */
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
