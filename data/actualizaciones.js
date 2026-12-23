/* ==========================================================================
   FLEXDEMAND · Contenido que se actualiza con el avance del proyecto
   --------------------------------------------------------------------------
   Este es el ÚNICO archivo que hay que tocar para mantener la web al día
   conforme al Plan de Comunicación. Cada bloque está explicado abajo.
   No hace falta saber programar: basta con copiar un bloque existente,
   pegarlo y cambiar los textos. Respeta las comas y las comillas.
   ========================================================================== */

window.FLEXDEMAND = {

  /* 1) DATOS DE LA AYUDA (opcionales)
     Se muestran en la sección "Financiación" solo si los rellenas. */
  ayuda: {
    importeConcedido: "",      // p. ej. "123.456 €"  (importe CONCEDIDO, no solicitado)
    inversionTotal: ""         // p. ej. "1.300.000 €"
  },

  /* 2) CONTACTO (opcional). Si lo dejas vacío, el bloque no aparece.
     El enlace a LinkedIn del proyecto ya está fijo en Novedades
     y en el pie; rellena "linkedin" solo si quieres repetirlo aquí. */
  contacto: {
    email: "",                 // p. ej. "flexdemand@..."
    linkedin: "",              // URL completa del perfil o página de LinkedIn
    web: ""
  },

  /* 2b) NEWSLETTER (con Microsoft Forms)
     Pega aquí el enlace para compartir el formulario de suscripción de
     Microsoft Forms (Recopilar respuestas → Copiar vínculo). Mientras esté
     vacío, los botones "Newsletter" / "Suscribirme al boletín" no aparecen. */
  newsletter: {
    formulario: "https://forms.cloud.microsoft/Pages/ResponsePage.aspx?id=0bhiZcNdVEO9jyWZP6JBVCqPzxXbWfRNsY0cbtLPM8VUNjhVNzhGNUE5R1pZVTJLUjQwRlM0QzIwSi4u"
  },

  /* 3) RESULTADOS Y ENTREGABLES
     Mientras no se indique nada, el resultado se muestra sin etiqueta de estado.
     Cuando esté disponible, pon estado: "disponible" y, si hay documento
     público, la url (PDF o página). También vale estado: "en-curso".
     Ids: R1.1 R1.2 R2 R3.1 R3.2 R4 R5 R6 R7  y entregables E1 E2 E3.
     Para varios documentos (p. ej. en dos idiomas), usa "enlaces" en lugar de "url":
       enlaces: [ { texto: "...", url: "..." }, { texto: "...", url: "...", idioma: "en" } ]
     Los documentos se guardan en assets/documentos/.  */
  resultados: {
    "E1": {
      estado: "disponible",
      enlaces: [
        { texto: "Resumen (PDF)", url: "assets/documentos/FLEXDEMAND_E1_Resumen_ES.pdf" },
        { texto: "Summary in English (PDF)", url: "assets/documentos/FLEXDEMAND_E1_Summary_EN.pdf", idioma: "en" }
      ]
    }
  },

  /* 3b) INFOGRAFÍAS (aparecen al final de Resultados)
     Una entrada por infografía. Se ordenan solas por fecha (la más reciente primero).
     Guarda los archivos de cada una en su propia carpeta dentro de assets/infografias/.
       fecha       : "AAAA-MM-DD" (se muestra como mes y año)
       titulo      : título de la infografía
       resumen     : 1–2 frases sobre lo que explica
       carpeta     : carpeta de sus archivos, terminada en /
       imagen      : imagen horizontal para la web (PNG, JPG o WebP; mejor 1920 px de ancho)
       imagen2x    : (opcional) la misma a doble tamaño, para pantallas de alta resolución
       miniatura   : (opcional) versión pequeña para la tarjeta (unos 960 px); si no, usa "imagen"
       imagenMovil : (opcional) versión vertical para móvil (p. ej. 1080 px de ancho)
       pdf         : (opcional) PDF para descargar
       pdfPeso     : (opcional) tamaño del PDF, p. ej. "1,8 MB"
       alt         : descripción breve de la imagen para quien no puede verla */
  infografias: [
    {
      fecha: "2026-12-14",
      titulo: "¿Qué es un agregador de demanda?",
      resumen: "Qué hace un agregador de demanda, por qué el sistema eléctrico necesita más flexibilidad, cómo funciona en cuatro pasos y qué pone a prueba FLEXDEMAND.",
      carpeta: "assets/infografias/01-agregador-demanda/",
      imagen: "web-1920.webp",
      imagen2x: "web-3840.webp",
      miniatura: "web-960.webp",
      imagenMovil: "",          // pendiente: la versión de 1080 px aún tiene "[dirección de la web]"
      pdf: "que-es-un-agregador-de-demanda.pdf",
      pdfPeso: "1,8 MB",
      alt: "Infografía «¿Qué es un agregador de demanda?». Explica que el agregador reúne la flexibilidad de muchos consumidores y la ofrece al sistema eléctrico como un único recurso; aporta datos sobre renovables y necesidades de flexibilidad, los equipos que pueden participar, cómo funciona en cuatro pasos (mide, calcula, ofrece y activa), el marco legal en España y el papel de FLEXDEMAND. El texto completo está en el PDF descargable."
    }
  ],

  /* 4) NOVEDADES Y ACTIVIDADES DE DIFUSIÓN
     Una entrada por noticia. Se ordenan solas por fecha (la más reciente arriba).
       fecha   : "AAAA-MM-DD", o "AAAA-MM" si solo se conoce el mes (se muestra "Agosto de 2026")
       tipo    : "hito" | "resultado" | "evento" | "publicacion" | "prensa" | "video"
       titulo  : titular corto
       resumen : 1–3 frases
       url     : (opcional) enlace a la nota, el artículo, el vídeo… Los que empiezan por #
                 llevan a una parte de esta misma web (p. ej. "#infografias")
       enlaceTexto : (opcional) texto del enlace; por defecto "Leer más"
     Plantilla para copiar:
       {
         fecha: "2026-03-15",
         tipo: "evento",
         titulo: "FLEXDEMAND en [nombre del congreso]",
         resumen: "Presentación de …",
         url: "https://…"
       },
     Recuerda: en jornadas y eventos hay que incluir la cláusula de exención de
     responsabilidad de la UE (aparece en el pie de esta web; cópiala de ahí). */
  novedades: [
    {
      fecha: "2026-12",
      tipo: "publicacion",
      titulo: "Sale el primer boletín de FLEXDEMAND",
      resumen: "Enviamos la primera newsletter del proyecto, con los avances y resultados de los últimos meses. Cualquier persona interesada puede suscribirse para recibir las próximas en su correo.",
      url: "#suscripcion",
      enlaceTexto: "Suscríbete al boletín"
    },
    {
      fecha: "2026-12",
      tipo: "publicacion",
      titulo: "Primera infografía: ¿qué es un agregador de demanda?",
      resumen: "Publicamos la primera infografía divulgativa del proyecto. Explica qué es un agregador de demanda, por qué el sistema eléctrico necesita más flexibilidad, cómo funciona en cuatro pasos y qué pone a prueba FLEXDEMAND.",
      url: "#infografias",
      enlaceTexto: "Ver la infografía"
    },
    {
      fecha: "2026-12",
      tipo: "resultado",
      titulo: "Resumen del primer entregable del proyecto",
      resumen: "Publicamos el resumen del entregable E1, el informe sobre el funcionamiento del sistema eléctrico: su situación actual y su perspectiva de futuro, punto de partida para definir el papel del agregador de demanda. Disponible en español y en inglés.",
      url: "assets/documentos/FLEXDEMAND_E1_Resumen_ES.pdf",
      enlaceTexto: "Descargar el resumen (PDF)"
    },
    {
      fecha: "2026-11",
      tipo: "hito",
      titulo: "Ensayos de flexibilidad en una bomba de ósmosis",
      resumen: "Realizamos ensayos de flexibilidad sobre una bomba de ósmosis para medir cuánto puede adelantar, retrasar o reducir su consumo, y durante cuánto tiempo, sin afectar a su funcionamiento."
    },
    {
      fecha: "2026-11",
      tipo: "hito",
      titulo: "Lanzamos la web del proyecto",
      resumen: "Publicamos la web de FLEXDEMAND, con información sobre el proyecto, sus actividades y el consorcio. En ella iremos compartiendo los resultados a medida que estén disponibles y las novedades del proyecto."
    },
    {
      fecha: "2026-08",
      tipo: "hito",
      titulo: "Campaña de pruebas de climatización en la oficina de REGENERA",
      resumen: "Durante agosto llevamos a cabo una campaña de pruebas sobre el sistema de climatización de la oficina de REGENERA para medir la flexibilidad que puede aportar: cuánto puede variar su consumo y durante cuánto tiempo, manteniendo el confort."
    },
    {
      fecha: "2025-11-07",
      tipo: "evento",
      titulo: "Reunión y visita en Arco Sur",
      resumen: "El equipo del proyecto se reúne y visita Arco Sur para avanzar en los trabajos de FLEXDEMAND."
    },
    {
      fecha: "2025-06-18",
      tipo: "evento",
      titulo: "Reunión de trabajo en la oficina de REGENERA",
      resumen: "El equipo del proyecto se reúne en la oficina de REGENERA para revisar el avance de los trabajos de FLEXDEMAND y planificar los siguientes pasos."
    },
    {
      fecha: "2025-01-01",
      tipo: "hito",
      titulo: "Arranca FLEXDEMAND",
      resumen: "El 1 de enero de 2025 comienza la ejecución del proyecto. REGENERA coordina el consorcio junto con la Universitat Politècnica de València. Según el plan de trabajo, las primeras líneas son el estudio del mercado eléctrico y la definición de sus actores y del agregador."
    }
  ]
};
