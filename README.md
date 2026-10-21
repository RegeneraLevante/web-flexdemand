# Web de FLEXDEMAND

Web estática (HTML + CSS + JS, sin dependencias ni cookies). Se puede alojar en cualquier hosting: basta subir esta carpeta tal cual. Para verla en local: `python3 -m http.server` dentro de la carpeta y abrir http://localhost:8000.

## Cómo mantenerla actualizada
Todo lo que cambia con el avance del proyecto está en **`data/actualizaciones.js`** (con instrucciones dentro):
- **Novedades** (notas de prensa, eventos, publicaciones, vídeos…): copiar y pegar una entrada.
- **Resultados y entregables (R1–R7, E1–E3)**: marcar `disponible` y añadir el enlace al PDF.
- **Estado de actividades**: por defecto se deduce del calendario; se puede fijar a mano.
- **Importe de la ayuda, inversión y contacto**: opcionales; solo se muestran si se rellenan.
- **Calendario**: si se amplía el plazo, cambiar `duracionMeses`.

## Cumplimiento del manual de imagen del IDAE
- Barra de logotipos oficiales en la cabecera y en el pie, en el orden del manual (UE · MITECO + IDAE · PRTR · Nuevos Modelos de Negocio), misma altura, sobre fondo blanco, sin deformar ni recolorear.
- El logo del proyecto va en una segunda línea (barra de navegación) y nunca supera la altura de los oficiales.
- Mención «Plan de Recuperación, Transformación y Resiliencia – Financiado por la Unión Europea – NextGenerationEU» en la portada, en la sección Financiación y en el pie, junto con la cláusula de exención de responsabilidad.
- Los logos oficiales proceden del PPT y del manual (`assets/logos/`). El de «Nuevos Modelos de Negocio» se ha extraído en vectorial del PDF del manual; si IDAE facilita el original (SVG/PNG de alta resolución), conviene sustituirlo.

## Pendiente de completar
- Contacto y enlace a LinkedIn (`contacto` en el archivo de datos).
- Si se añaden analítica, formularios o newsletter con suscripción: aviso legal, política de privacidad y de cookies.
- Versión en inglés (la memoria compromete material en castellano e inglés).
- Cartelería física (cartel temporal A3 y placa permanente): el manual del IDAE ofrece plantillas editables.
