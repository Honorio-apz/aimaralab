# AiMara Lab — sitio web

Desarrollado por Elmer Mermitas & Jamir Balcona (ft. Honorio Apaza)

AIMARA es un grupo interdisciplinario de investigadores de la UNAM y externos, conformado por profesores, estudiantes y egresados, que desarrollamos investigación en línea en el área de Inteligencia Artificial y áreas afines como Aprendizaje Automático y Procesamiento de Lenguaje Natural.

Sitio en producción: https://www.aimaralab.com

## Tecnología

- [Astro 5](https://astro.build) + Tailwind CSS. Las páginas se generan como HTML estático en el build.
- Desplegado en Vercel. Solo `/api/contact` (el formulario de contacto) corre como función del servidor.

## Estructura del proyecto

```
public/                  Imágenes y archivos que se sirven tal cual (fotos, logos, robots.txt)
src/
├── data/                Contenido del sitio: blogs.js, eventos.js, projects.js, miembros.js, galleryImages.js
├── layouts/
│   └── BaseLayout.astro Estructura común: <head> con SEO, navegación y footer
├── components/          Bloques reutilizables (global/, landing/, ui/, infopages/)
├── pages/               Una página por archivo; la ruta sale del nombre (pages/blogs.astro → /blogs)
│   └── api/contact.js   Envío del formulario de contacto por correo
└── utils/seo.js         Ayudas para las descripciones de las páginas
```

## Cómo agregar contenido

- **Blog, eventos, proyectos, miembros, galería:** edita el archivo correspondiente en `src/data/`.
  Los blogs, eventos y proyectos con página propia además necesitan su archivo en `src/pages/`.
- **Imágenes:** usa WebP de hasta 1600 px de ancho (480 px para fotos de perfil) y guárdalas en `public/`.
- **SEO:** cada página pasa `title` y `description` a `BaseLayout`. Si no se pasa descripción, se usa la del sitio.

## Variables de entorno

El formulario de contacto envía correo por Gmail. Crea un archivo `.env` (no se sube a git) con:

```
MAIL_USER=cuenta@gmail.com
MAIL_PASS=contraseña-de-aplicación
```

En Vercel se configuran en Settings → Environment Variables.

## Comandos

| Comando             | Acción                                                  |
| :------------------ | :------------------------------------------------------ |
| `npm install`       | Instala las dependencias                                |
| `npm run dev`       | Servidor de desarrollo en `http://localhost:4321`       |
| `npm run build`     | Genera el sitio para producción (`.vercel/output/`)     |
| `npm run astro ...` | Comandos de Astro, como `astro add` o `astro check`     |
