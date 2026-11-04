/* ==========================================================================
   FLEXDEMAND · Contenido que se actualiza con el avance del proyecto
   --------------------------------------------------------------------------
   Este es el ÚNICO archivo que hay que tocar para mantener la web al día
   conforme al Plan de Comunicación. Cada bloque está explicado abajo.
   No hace falta saber programar: basta con copiar un bloque existente,
   pegarlo y cambiar los textos. Respeta las comas y las comillas.
   ========================================================================== */

window.FLEXDEMAND = {

  /* 1) CALENDARIO
     Fecha de inicio (AAAA-MM-DD) y duración en meses. De aquí salen el
     "Mes X de N", el diagrama de calendario y los estados de cada actividad.
     OJO: la memoria técnica preveía el inicio el 1/07/2024; aquí se usa el
     inicio real (1/01/2025). Plazo ampliado a 36 meses (fin: 31/12/2027). Si
     vuelve a cambiar, modifica duracionMeses y el calendario, las fechas y los
     textos de duración se ajustan solos. */
  proyecto: {
    inicio: "2025-01-01",
    duracionMeses: 36
  },

  /* 2) DATOS DE LA AYUDA (opcionales)
     Se muestran en la sección "Financiación" solo si los rellenas. */
  ayuda: {
    importeConcedido: "",      // p. ej. "123.456 €"  (importe CONCEDIDO, no solicitado)
    inversionTotal: ""         // p. ej. "1.300.000 €"
  },

  /* 3) CONTACTO (opcional). Si lo dejas vacío, el bloque no aparece. */
  contacto: {
    email: "",                 // p. ej. "flexdemand@..."
    linkedin: "",              // URL completa del perfil o página de LinkedIn
    web: ""
  },

  /* 4) ESTADO DE LAS ACTIVIDADES (opcional)
     Por defecto el estado se deduce del calendario ("En ejecución", "Prevista",
     "Plazo previsto finalizado"). Si quieres fijarlo a mano, indica el id de la
     actividad/tarea (a1, t11, t12, t13, a2, t21, t22, t23, a3) y uno de estos
     valores: "prevista" | "en-curso" | "completada".
     Ejemplo:  a1: "completada",  t22: "completada"  */
  estadoActividades: {
  },

  /* 5) RESULTADOS Y ENTREGABLES
     Mientras no se indique nada, cada resultado aparece como "Esperado".
     Cuando esté disponible, pon estado: "disponible" y, si hay documento
     público, la url (PDF o página). También vale estado: "en-curso".
     Ids: R1.1 R1.2 R2 R3.1 R3.2 R4 R5 R6 R7  y entregables E1 E2 E3.
     Ejemplo:
       "E1": { estado: "disponible", url: "docs/E1-informe-sistema-electrico.pdf" }  */
  resultados: {
  },

  /* 6) NOVEDADES Y ACTIVIDADES DE DIFUSIÓN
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
      resumen: "El 1 de enero de 2025 comienza la ejecución del proyecto, REGENERA coordina el consorcio junto con la Universitat Politècnica de València. Según el plan de trabajo, las primeras líneas son el estudio del mercado eléctrico y la definición de sus actores y del agregador."
    }
  ]
};
