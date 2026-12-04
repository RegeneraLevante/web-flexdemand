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
