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
     Ejemplo:
       "E1": { estado: "disponible", url: "docs/E1-informe-sistema-electrico.pdf" }  */
  resultados: {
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
       fecha   : "AAAA-MM-DD"
       tipo    : "hito" | "resultado" | "evento" | "publicacion" | "prensa" | "video"
       titulo  : titular corto
       resumen : 1–3 frases
       url     : (opcional) enlace a la nota, el artículo, el vídeo…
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
      fecha: "2025-01-01",
      tipo: "hito",
      titulo: "Arranca FLEXDEMAND",
      resumen: "El 1 de enero de 2025 comienza la ejecución del proyecto. REGENERA coordina el consorcio junto con la Universitat Politècnica de València. Según el plan de trabajo, las primeras líneas son el estudio del mercado eléctrico y la definición de sus actores y del agregador."
    }
  ]
};
