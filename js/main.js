/* FLEXDEMAND · comportamiento de la página.
   Lee el calendario y las novedades de data/actualizaciones.js */
(function () {
  "use strict";

  var D = window.FLEXDEMAND || {};
  var P = D.proyecto || { inicio: "2025-01-01", duracionMeses: 24 };
  var N = P.duracionMeses || 24;
  var start = new Date(P.inicio + "T00:00:00");
  var now = new Date();
  var MESES = ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"];

  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }

  /* --- Calendario ------------------------------------------------------- */
  function mesAnio(m) {
    var d = new Date(start.getFullYear(), start.getMonth() + m - 1, 1);
    return MESES[d.getMonth()] + " " + d.getFullYear();
  }
  function fechaLarga(d) {
    return d.toLocaleDateString("es-ES", { day: "numeric", month: "long", year: "numeric" });
  }
  /* Meses transcurridos (con decimales) desde el inicio: 0 = inicio, N = fin */
  function transcurrido() {
    var m = (now.getFullYear() - start.getFullYear()) * 12 + (now.getMonth() - start.getMonth());
    var dim = new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate();
    return m + (now.getDate() - 1) / dim;
  }
  var t = transcurrido();
  var fin = new Date(start.getFullYear(), start.getMonth() + N, 0);

  var PLAN = [
    { id: "a1",  tipo: "act",   n: "Actividad 1 · Sistema de transacción en el mercado", ini: 1,  fin: 12, uv: false },
    { id: "t11", tipo: "tarea", n: "T1.1 Funcionamiento y regulación del mercado",        ini: 1,  fin: 3,  uv: false },
    { id: "t12", tipo: "tarea", n: "T1.2 Definición de actores",                          ini: 1,  fin: 9,  uv: false },
    { id: "t13", tipo: "tarea", n: "T1.3 Definición del agregador y requisitos técnicos", ini: 3,  fin: 12, uv: true },
    { id: "a2",  tipo: "act",   n: "Actividad 2 · Sistema de gestión del agregador",      ini: 3,  fin: 24, uv: true },
    { id: "t21", tipo: "tarea", n: "T2.1 Sistema energético y caracterización de procesos", ini: 4, fin: 8,  uv: false },
    { id: "t22", tipo: "tarea", n: "T2.2 Software y módulos para cada actor",             ini: 3,  fin: 29, uv: true },
    { id: "t23", tipo: "tarea", n: "T2.3 Simulación de interacciones y transacciones",    ini: 3,  fin: 24, uv: true },
    { id: "a3",  tipo: "act",   n: "Actividad 3 · Simulación y viabilidad del modelo",    ini: 25, fin: 24, uv: false }
  ];
  /* El plan original es de 24 meses. Si se amplía el plazo (duracionMeses), las actividades
     que terminaban en el último mes (M24) se alargan hasta el nuevo final; el resto no cambia. */
  PLAN.forEach(function (p) { if (p.fin === 24) p.fin = N; });

  var ESTADOS = {
    "prevista":   "Prevista",
    "en-curso":   "En ejecución",
    "completada": "Completada",
    "finalizada": "Plazo previsto finalizado"
  };
  function estadoDe(p) {
    var forzado = (D.estadoActividades || {})[p.id];
    if (forzado && ESTADOS[forzado]) return forzado;
    if (t < p.ini - 1) return "prevista";
    if (t >= p.fin) return "finalizada";
    return "en-curso";
  }

  /* Chips de estado en las tarjetas de actividad */
  $$("[data-plan]").forEach(function (c) {
    var p = PLAN.filter(function (x) { return x.id === c.getAttribute("data-plan"); })[0];
    if (!p) return;
    var s = estadoDe(p);
    c.setAttribute("data-s", s);
    c.textContent = ESTADOS[s];
  });

  /* Duración y año de fin allí donde aparecen escritos en la página */
  $$(".nfin").forEach(function (s) { s.textContent = N; });
  var anyfin = $("#anyfin");
  if (anyfin) anyfin.textContent = fin.getFullYear();

  /* Etiquetas M-n con su fecha */
  $$(".mes[data-mes]").forEach(function (s) {
    var m = parseInt(s.getAttribute("data-mes"), 10);
    if (m === 24 && N !== 24) m = N;
    s.textContent = "M" + m + " (" + mesAnio(m) + ")";
  });

  /* Tarjeta de estado general */
  (function () {
    var mes = $("#fact-mes"), bar = $("#fact-bar"), fechas = $("#fact-fechas");
    if (!mes) return;
    var pct = Math.max(0, Math.min(100, (t / N) * 100));
    if (t < 0) {
      mes.textContent = "Próximo inicio";
    } else if (t >= N) {
      mes.textContent = "Ejecución finalizada";
    } else {
      mes.innerHTML = "Mes " + (Math.floor(t) + 1) + " <small>de " + N + "</small>";
    }
    fechas.textContent = "Del " + fechaLarga(start) + " al " + fechaLarga(fin);
    bar.parentNode.setAttribute("aria-valuenow", Math.round(pct));
    requestAnimationFrame(function () { bar.style.width = pct + "%"; });
  })();

  /* Diagrama de calendario */
  (function () {
    var g = $("#gantt");
    if (!g) return;
    g.style.setProperty("--n", N);

    var years = el("div", "g-row g-row--head years");
    years.appendChild(el("div"));
    var y0 = start.getFullYear() * 12 + start.getMonth();
    var i = 0;
    while (i < N) {
      var absM = y0 + i, yr = Math.floor(absM / 12);
      var span = Math.min(N - i, 12 - (absM % 12));
      var c = el("div", null, String(yr));
      c.style.gridColumn = "span " + span;
      years.appendChild(c);
      i += span;
    }
    g.appendChild(years);

    var months = el("div", "g-row g-row--head");
    months.appendChild(el("div"));
    for (var m = 1; m <= N; m++) {
      var d = new Date(start.getFullYear(), start.getMonth() + m - 1, 1);
      var c2 = el("div", null, MESES[d.getMonth()].charAt(0).toUpperCase());
      c2.setAttribute("title", "M" + m + " · " + mesAnio(m));
      months.appendChild(c2);
    }
    g.appendChild(months);

    PLAN.forEach(function (p) {
      var row = el("div", "g-row g-row--" + p.tipo);
      row.setAttribute("role", "row");
      var lab = el("div", "g-label", p.n);
      lab.setAttribute("role", "rowheader");
      row.appendChild(lab);
      var bar = el("div", "g-bar" + (p.uv ? " g-uv" : ""));
      bar.style.gridColumn = (p.ini + 1) + " / " + (p.fin + 2);
      bar.setAttribute("role", "cell");
      bar.setAttribute("title", "M" + p.ini + "–M" + p.fin + " · " + mesAnio(p.ini) + " – " + mesAnio(p.fin));
      bar.setAttribute("aria-label", ESTADOS[estadoDe(p)] + ", de " + mesAnio(p.ini) + " a " + mesAnio(p.fin));
      if (estadoDe(p) === "finalizada" || estadoDe(p) === "completada") bar.setAttribute("data-done", "1");
      row.appendChild(bar);
      g.appendChild(row);
    });

    if (t >= 0 && t <= N) {
      var mk = el("div", "g-today");
      mk.style.left = "calc(var(--label) + (100% - var(--label)) * " + (t / N).toFixed(4) + ")";
      mk.appendChild(el("span", null, "Hoy"));
      g.appendChild(mk);
    }
  })();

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
