# Stretch · stretchiberia.es

Web bilingüe (castellano e inglés) de Stretch Organic Structures, hecha con Astro (HTML estático).

## Estructura

- `src/i18n/site.ts`: datos de empresa (teléfono, email, fábrica, oficina), rutas de cada página en los dos idiomas y textos comunes. Los teléfonos se cambian **solo aquí** (España para WhatsApp y contacto; Portugal solo en el pie y en Contacto).
- `src/i18n/products.ts`: contenido de las cuatro familias de producto.
- `src/i18n/projects.ts`: proyectos (un montaje por ficha, con todas sus fotos).
- `src/i18n/photos.ts`: fotos y sus textos alternativos. Los originales están en `src/assets/fotos`; Astro genera copias WebP optimizadas al compilar.
- `src/i18n/videos.ts`: vídeos de YouTube (vacío hasta que se suban).
- `src/templates/`: plantillas de página. `src/pages/es` y `src/pages/en`: una entrada por URL.

## Trabajar en local

```
npm install
npm run dev          # http://localhost:4321
npm run build        # vista previa: avisos "Pendiente" visibles y noindex
npm run build:prod   # versión publicable: sin avisos e indexable
```

Variables (copiar `.env.example` como `.env`): `PUBLIC_FORM_ENDPOINT`, `PUBLIC_GA4_ID`, `PUBLIC_GSC_VERIFICATION`.

## Publicar en GitHub Pages

1. Repositorio en GitHub con este proyecto en la rama `main`.
2. Settings > Pages > Source: **GitHub Actions**. El flujo `.github/workflows/deploy.yml` compila la versión de producción (`npm run build:prod`) y la publica en cada push a `main`.
3. Formulario: va a FormSubmit (`https://formsubmit.co/ajax/stretchiberiaes@gmail.com`), configurado en `src/templates/Quote.astro`. La primera solicitud que llegue envía un correo de activación a stretchiberiaes@gmail.com: hay que pulsar el enlace una vez. Si falla, el formulario abre el correo del visitante con la solicitud ya escrita.
4. Dominio: `public/CNAME` ya contiene `stretchiberia.es`. En Settings > Pages > Custom domain escribir `stretchiberia.es`. En IONOS, zona DNS del dominio: registros A de `@` hacia 185.199.108.153, 185.199.109.153, 185.199.110.153 y 185.199.111.153, y CNAME de `www` hacia `<usuario>.github.io`. Quitar antes los registros A/AAAA de `@` que apunten a IONOS. Activar "Enforce HTTPS" cuando GitHub emita el certificado.
5. Search Console: añadir la propiedad `stretchiberia.es`, verificar (variable `PUBLIC_GSC_VERIFICATION` o registro DNS) y enviar `https://stretchiberia.es/sitemap-index.xml`.
6. Analítica (opcional): ID de GA4 como variable `PUBLIC_GA4_ID`. Solo se carga si el visitante acepta las cookies.

## stretch.pt

Esta web no toca stretch.pt, que sigue en portugués y francés con su propio dominio. Si en el futuro se quiere unir todo en un solo dominio, hay que planificar redirecciones 301 página a página para no perder su posicionamiento.
