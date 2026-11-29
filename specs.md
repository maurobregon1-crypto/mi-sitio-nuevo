# specs.md — Green Pro

Cada spec: qué cambia y "listo cuando". No se cambia nada fuera de lo que dice el spec.

## Spec 1 — Estructura y jerarquía de contenido
**Qué cambia:** orden de encabezados, etiquetas semánticas y menú.
**Listo cuando:**
- Hay un solo h1 que dice qué ofrece el negocio
- Las secciones usan h2 en orden lógico: qué ofrece, por qué elegirlo, servicios, contacto
- Los h3 están dentro de sus secciones, sin saltar niveles
- Se usan header, nav, main, section y footer
- Cada enlace del menú lleva a una sección existente
- El contenido sale de CONTEXTO.md, no es relleno

## Spec 2 — Llamado a la acción
**Qué cambia:** botón principal y botón final.
**Listo cuando:**
- Hay un botón principal visible sin scroll en laptop y en celular
- Su texto dice qué pasa al pulsarlo ("Pedir cotización por WhatsApp")
- Abre WhatsApp con el número real o el dato dice [PENDIENTE]
- El botón se repite al final de la página

## Spec 3 — Diseño visual
**Qué cambia:** estilos (styles.css).
**Listo cuando:**
- Título, subtítulo y texto tienen tamaños distintos
- Las secciones tienen espacio entre sí
- El texto contrasta con su fondo, incluidos los botones
- Hay máximo dos tipografías
- Los colores están en variables en :root y coinciden con CONTEXTO.md
- Las imágenes tienen proporción consistente

## Spec 4 — Responsivo
**Qué cambia:** reglas de media queries.
**Listo cuando:**
- No hay scroll horizontal en celular
- El menú se usa en celular
- El texto se lee sin zoom
- Columnas e imágenes se adaptan sin cortes
- Botones y enlaces miden al menos 44 px
- Se ve bien a 768 px de ancho

## Spec 5 — SEO técnico básico
**Qué cambia:** head de index.html, sitemap.xml y robots.txt.
**Listo cuando:**
- title único de unos 60 caracteres con negocio, servicio y ciudad
- meta description de unos 150 caracteres
- html lang="es"
- Todas las imágenes informativas tienen alt descriptivo
- Open Graph con título, descripción e imagen (URL absoluta)
- /sitemap.xml y /robots.txt abren en la dirección publicada

## Spec 6 — Rendimiento y accesibilidad
**Qué cambia:** peso de imágenes y scripts.
**Listo cuando:**
- PageSpeed en celular: Rendimiento 90 o más
- Accesibilidad 90 o más
- Las imágenes pesan poco y tienen el tamaño en que se muestran
- No hay librerías ni scripts sin usar

## Spec 7 — Sin datos inventados
**Qué cambia:** textos del sitio.
**Listo cuando:**
- Todo precio, teléfono, dirección, año, cifra o testimonio está en CONTEXTO.md o dice [PENDIENTE]
- Los datos sin respaldo se declaran en la nota de entrega
