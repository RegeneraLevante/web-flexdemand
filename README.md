# Web de FLEXDEMAND

Web estática (HTML + CSS + JS, sin dependencias ni cookies). Se puede alojar en cualquier hosting: basta subir esta carpeta tal cual. Para verla en local: `python3 -m http.server` dentro de la carpeta y abrir http://localhost:8000.

## Cómo mantenerla actualizada
Todo lo que cambia con el avance del proyecto está en **`data/actualizaciones.js`** (con instrucciones dentro):
- **Novedades** (notas de prensa, eventos, publicaciones, vídeos…): copiar y pegar una entrada.
- **Resultados y entregables (R1–R7, E1–E3)**: marcar `disponible` y añadir el enlace al PDF.
- **Importe de la ayuda, inversión y contacto**: opcionales; solo se muestran si se rellenan.

## Infografías
Aparecen al final de la sección **Resultados**: con una sola infografía se muestra una tarjeta destacada; con varias, una cuadrícula. Cada tarjeta abre un visor a pantalla completa (con flechas para pasar de una a otra) y un botón para descargar el PDF.

Para añadir una nueva:
1. Crea una carpeta en `assets/infografias/`, p. ej. `02-nombre-corto/`, y guarda dentro la imagen horizontal (PNG, JPG o WebP de 1920 px de ancho) y, si hay, el PDF y la versión vertical para móvil.
2. Añade una entrada en `infografias` dentro de `data/actualizaciones.js` (copia la existente y cambia los datos). Se ordenan solas por fecha, la más reciente primero.

Mejor en WebP que en PNG: pesa bastante menos. Si se añaden `imagen2x` (3840 px) y `miniatura` (960 px), la web elige el tamaño según la pantalla. Si existe `imagenMovil` (versión vertical), es la que se ve en el visor desde el móvil; si no, se ve la horizontal y se recorre con el dedo.

## LinkedIn y newsletter
- El enlace a la página de LinkedIn del proyecto está en el pie (botón «Síguenos en LinkedIn») y al final de **Novedades**.
- La **newsletter** usa un formulario de **Microsoft Forms** de la cuenta de empresa: los botones de suscripción (cabecera, Novedades y pie) lo abren en una pestaña nueva. Las respuestas se consultan en Forms o en Excel.
- **Los botones de suscripción no aparecen hasta pegar el enlace del formulario** en `newsletter.formulario` de `data/actualizaciones.js`.
- Configuración necesaria en Forms: «Cualquier persona puede responder». Las preguntas (nombre, apellidos, correo, empresa, cargo, perfil y aceptación de la privacidad, con la información básica de protección de datos) deben coincidir con las que describe `politica-privacidad.html`.

### Cómo enviar los boletines
- Desde el buzón compartido **flexdemand@regeneraenergy.es** (campo «De»), con todos los suscriptores **en CCO** (nunca en Para o CC). Así las respuestas y las bajas llegan a ese buzón.
- Al final de cada boletín: «Si no quieres recibir más boletines, responde a este correo con la palabra BAJA». Cuando alguien lo pida, bórralo de la hoja.

### Antes de publicar el formulario
- Pon en la información básica del formulario de Forms el enlace a `politica-privacidad.html` de la web publicada.

## Cumplimiento del manual de imagen del IDAE
- Barra de logotipos oficiales en la cabecera y en el pie, en el orden del manual (UE · MITECO + IDAE · PRTR · Nuevos Modelos de Negocio), misma altura, sobre fondo blanco, sin deformar ni recolorear.
- El logo del proyecto va en una segunda línea (barra de navegación) y nunca supera la altura de los oficiales.
- Mención «Plan de Recuperación, Transformación y Resiliencia – Financiado por la Unión Europea – NextGenerationEU» en la portada, en la sección Financiación y en el pie, junto con la cláusula de exención de responsabilidad.
- Los logos oficiales proceden del PPT y del manual (`assets/logos/`). El de «Nuevos Modelos de Negocio» se ha extraído en vectorial del PDF del manual; si IDAE facilita el original (SVG/PNG de alta resolución), conviene sustituirlo.

## Pendiente de completar
- Contacto (`contacto` en el archivo de datos).
- Aviso legal (art. 10 de la LSSI). La web sigue sin usar cookies; si se añade analítica, hará falta política de cookies.
- Versión en inglés (la memoria compromete material en castellano e inglés).
- Cartelería física (cartel temporal A3 y placa permanente): el manual del IDAE ofrece plantillas editables.
