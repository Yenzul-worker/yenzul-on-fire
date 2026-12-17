# 0003. Web bilingüe con el idioma en la URL

- Fecha: 2026-12-17
- Estado: Aceptado. El punto de URLs fue reemplazado por el ADR 0004.

## Contexto

La web la visitan tres tipos de personas, y no todas hablan español:

- **Mis seguidores de Instagram:** casi todos hablan español. Llegan
  desde un link en un video, desde el celular.
- **Corredores extranjeros en Cusco:** hay muchos turistas que buscan
  rutas para correr. Necesitan las rutas, el bus y las precauciones en
  inglés.
- **Reclutadores:** muchos trabajos remotos son con empresas de Estados
  Unidos, que leen en inglés.

Tengo que poder mandar un link que se abra directamente en el idioma
correcto. Por ejemplo, a un turista le mando la ruta en inglés.

Conviene decidirlo ahora, antes de crear las páginas. Agregar idiomas a
una web ya construida obliga a mover todos los archivos.

Alternativas consideradas:

1. **El idioma en la URL:** `/es/rutas` y `/en/rutas`.
2. **Un botón que guarda la preferencia:** la misma URL para todos.
3. **Un dominio por idioma:** por ejemplo, `.pe` y `.com`.

Y para implementarlo:

- a. **A mano**, como muestra la documentación oficial de Next.js:
  carpeta `app/[lang]/` y diccionarios JSON.
- b. **Una librería**, como `next-intl`.

## Decisión

La web es **bilingüe (español e inglés), con el idioma en la URL**, y
la implemento **a mano**, como en la documentación oficial de Next.js.

- **Idioma por defecto: español.** Es el idioma de la mayoría de mis
  seguidores.
- **URLs:** todas las páginas empiezan con el idioma: `/es/...` y
  `/en/...`. El resto de la ruta es igual en los dos idiomas
  (`/es/rutas` y `/en/rutas`), para no tener que traducir ni mantener
  dos nombres por página.
- **Raíz (`/`):** `proxy.ts` decide el idioma en este orden: 1) la
  cookie que guarda el selector, 2) el idioma del navegador, 3) español.
- **Textos de la interfaz** (menú, botones, títulos): en diccionarios
  `es.json` y `en.json`. Los componentes no tienen textos escritos
  dentro, solo claves como `nav.routes`.
- **Contenido largo** (mi historia, la descripción de cada ruta): tiene
  una versión por idioma. Dónde se guarda se decide en otro ADR.
- **Páginas estáticas:** `generateStaticParams` genera cada página en
  los dos idiomas al publicar, así que la historia sigue siendo SSG.
- **Un selector de idioma** en el menú cambia entre `/es/...` y
  `/en/...` sin salir de la página, y guarda la elección en una cookie.
- **SEO:** cada página declara su versión en el otro idioma (etiquetas
  `hreflang`, con `alternates.languages` en la metadata de Next.js), y
  `<html lang>` cambia según el idioma.

## Consecuencias

**Lo que gano:**

- Cada link abre en un idioma concreto. Puedo mandar la ruta en inglés
  a un turista y en español a un seguidor.
- Google indexa las dos versiones por separado, así que la web aparece
  en búsquedas en los dos idiomas.
- La web sirve como carta de presentación para reclutadores que no
  hablan español.
- Al hacerlo a mano, entiendo cómo funciona el ruteo por idioma en
  Next.js, y puedo explicarlo en una entrevista.
- No agrego dependencias.

**Lo que me cuesta:**

- **Doble trabajo de contenido:** cada texto se escribe y se mantiene
  dos veces. Si cambio una ruta en español, tengo que acordarme de
  cambiarla en inglés.
- **Riesgo de que falten traducciones:** si una clave existe en
  `es.json` y no en `en.json`, la página se rompe o muestra la clave.
  Lo cubro con TypeScript: el diccionario en inglés tiene el mismo tipo
  que el español, así que una clave faltante es un error de compilación.
- **La calculadora también tiene que ser bilingüe:** el frontend le
  manda el idioma a `analysis`, y el agente de IA responde en ese
  idioma.
- **Las URLs no están traducidas:** un turista ve `/en/rutas` y no
  `/en/routes`. Lo acepto para mantenerlo simple.
- **Hacerlo a mano tiene límites:** plurales, fechas y formatos de
  números los tengo que resolver yo.

**Por qué no las otras:**

- **Botón que guarda la preferencia:** Google solo ve un idioma y no
  puedo compartir un link en inglés.
- **Un dominio por idioma:** dos dominios que pagar y configurar. Es
  demasiado para un proyecto personal.
- **`next-intl` desde el inicio:** resuelve más casos, pero agrega una
  dependencia y esconde cómo funciona por dentro. Por ahora no la
  necesito.

## Cuándo revisar esta decisión

- Si necesito plurales, fechas o formatos de números complejos: paso a
  `next-intl` y lo anoto en un nuevo ADR.
- Si agrego un tercer idioma (por ejemplo, quechua o portugués).
- Si las URLs sin traducir afectan cómo aparece la web en Google en
  inglés.