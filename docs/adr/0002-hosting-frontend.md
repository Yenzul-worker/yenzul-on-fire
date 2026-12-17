# 0002. Hosting del frontend en Vercel

- Fecha: 2026-12-17
- Estado: Aceptado

## Contexto

La web (`apps/web`) está hecha en Next.js. Mi historia se genera como páginas estáticas (SSG), y las rutas y la calculadora tienen partes interactivas. Para publicarla necesito:

- que se publique sola cada vez que hago push a GitHub;
- HTTPS y que cargue rápido desde cualquier lugar, porque la gente llega desde Instagram, casi siempre en el celular;
- que sea gratis o casi gratis, porque es un proyecto personal;
- poca configuración, porque soy una sola persona y prefiero dedicar el tiempo al producto y no a la infraestructura;
- que funcione con el monorepo: la app no está en la raíz, sino en `apps/web` (ver ADR 0001).

Alternativas consideradas:

1. Vercel
2. Azure Static Web Apps
3. Netlify o Cloudflare
4. Docker en Azure Container Apps

## Decisión

Publico el frontend en **Vercel**, con el plan Hobby (gratis), conectado a mi repositorio de GitHub.

Configuración:

- **Root Directory:** `apps/web`. Si no lo pongo, Vercel busca Next.js en la raíz del monorepo y el build falla.
- **Framework:** Next.js, detectado automáticamente.
- **Rama de producción:** `main`. Cada push a `main` publica la web.

## Consecuencias

**Lo que gano:**

- Vercel es la empresa que hace Next.js, así que todas sus funciones (SSG, SSR, imágenes optimizadas) funcionan sin configurar nada.
- Despliegue continuo (CD) sin escribir un pipeline: cada push a `main` hace build y publica.
- Cada rama o pull request tiene su propia URL de preview. Puedo probar un cambio en el celular antes de pasarlo a producción.
- HTTPS y CDN incluidos, gratis.
- Pasé de cero a una web publicada en minutos.

**Lo que me cuesta:**

- **Solo sirve para el frontend.** Las dos APIs (`core-api` y `analysis`) van en otro servicio, que decidiré en otro ADR. Son tres despliegues y dominios distintos, así que tengo que configurar CORS.
- **Vercel no corre mis tests.** Si un test falla, Vercel igual publica. Lo resolveré con integración continua (CI) en GitHub Actions: los tests correrán en cada pull request, y la protección de rama en `main` impedirá hacer merge si fallan. Esto cambia mi forma de trabajar: ya no haré push directo a `main`, sino ramas y pull requests. Esa decisión irá en su propio ADR.
- **El plan Hobby es solo para uso personal y no comercial.** Si llegan patrocinios o vendo algo desde la web, tengo que pasar al plan Pro (de pago) o mudarme a otro proveedor. Además, si me paso de los límites del plan, Vercel puede pausar el proyecto.
- **Dependo de un proveedor.** Para que salir sea fácil, no uso servicios propios de Vercel (sus bases de datos o almacenamiento). La app es Next.js estándar, así que se puede mover a Netlify, Cloudflare o un contenedor sin reescribir código.

**Por qué no las otras:**

- **Azure Static Web Apps:** funciona bien con sitios estáticos, pero su soporte de Next.js con renderizado en el servidor tiene limitaciones frente a Vercel, y necesita más configuración.
- **Netlify o Cloudflare:** son buenas opciones y gratis, pero Next.js funciona a través de adaptadores, así que las funciones nuevas llegan después. Quedan como plan B si tengo que salir de Vercel.
- **Docker en Azure Container Apps:** me da control total, pero tengo que mantener el Dockerfile, el registro de imágenes y el pipeline. Es demasiado para un frontend. Tiene más sentido para las APIs.

## Cuándo revisar esta decisión

- Si la web pasa a tener uso comercial (patrocinios, ventas).
- Si supero los límites del plan Hobby.
- Si decido tener toda la infraestructura en un solo proveedor.