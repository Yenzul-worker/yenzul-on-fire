# 0004. Nombres de las URLs en inglés

- Fecha: 2026-12-17
- Estado: Aceptado
- Reemplaza: el punto de URLs del ADR 0003

## Contexto

El ADR 0003 decidió que todas las páginas empiezan con el idioma (`/es/...` y `/en/...`) y que el resto de la ruta es igual en los dos idiomas, con palabras en español: `/es/rutas` y `/en/rutas`.

Antes de crear la primera página con nombre propio (mi historia), revisé esa decisión y encontré dos problemas:

- **Un visitante en inglés ve palabras en español** (`/en/historia`, `/en/rutas`). Para un turista o un reclutador, la web parece sin terminar.
- **En Next.js, los nombres de las carpetas son las URLs.** Con palabras en español, tendría carpetas como `historia/` y `rutas/` dentro de un código que está todo en inglés (`getDictionary`, `hasLocale`). Las carpetas también son código, y mezclar idiomas en el código se ve inconsistente.

Alternativas consideradas:

| Opción | Español | Inglés |
|---|---|---|
| A. Palabras en español (ADR 0003) | `/es/historia` | `/en/historia` |
| B. Palabras en inglés | `/es/story` | `/en/story` |
| C. Palabras traducidas | `/es/historia` | `/en/story` |

## Decisión

Uso **palabras en inglés en todas las URLs (opción B)**. El idioma sigue al inicio de la URL, como decidió el ADR 0003:

- `/es/story` y `/en/story`
- `/es/routes` y `/en/routes`
- `/es/fuel` y `/en/fuel`

Cada página es **una sola carpeta** con nombre en inglés: `src/app/[lang]/story/`, `src/app/[lang]/routes/`, etc.

El resto del ADR 0003 sigue vigente.

## Consecuencias

**Lo que gano:**

- Igual de simple que la opción A: una carpeta por página, sin traducciones ni reescrituras de URL.
- El código queda todo en inglés, incluidos los nombres de las carpetas. Es el estándar en proyectos profesionales.
- Los visitantes en inglés (turistas, reclutadores) ven URLs que se entienden.
- Si algún día traduzco las URLs (opción C), las carpetas ya están en inglés: solo agrego las versiones en español.

**Lo que me cuesta:**

- Un visitante en español ve palabras en inglés (`/es/story`, `/es/routes`). La mayoría no se fija en la URL, pero no es perfecto.
- El selector de idioma sigue siendo simple: solo cambia `es` por `en`, porque el resto de la URL es igual.

**Por qué no las otras:**

- **A. Palabras en español:** las URLs en inglés se ven sin terminar, y las carpetas mezclan idiomas con el código.
- **C. Palabras traducidas:** es la mejor experiencia, pero necesita una tabla de traducciones, reescrituras en `proxy.ts` y un selector de idioma que traduzca la URL. Es mucho código para un beneficio pequeño, porque Google le da poco peso a las palabras de la URL.

## Cuándo revisar esta decisión

- Si veo que los visitantes en español se confunden con las URLs en inglés.
- Si las URLs en inglés afectan cómo aparece la web en búsquedas en español. En ese caso, paso a la opción C.
