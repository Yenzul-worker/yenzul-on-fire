# 0005. Contenido largo en archivos MDX

- Fecha: 2026-12-19
- Estado: Aceptado

## Contexto

La web tiene tres tipos de información, y cada uno necesita su propio lugar:

| Tipo | Ejemplo | Lugar |
|---|---|---|
| Textos de la interfaz | "Rutas", "Fuente" | Diccionarios JSON (ADR 0003) |
| Datos | tiempos, fechas, distancias | Por decidir |
| **Contenido largo** | mi historia | **Esta decisión** |

Mi historia tiene varias secciones con párrafos largos, en español y en inglés. Cambia pocas veces, la escribo solo yo y debe cargar rápido, como página estática (SSG).

En la primera versión guardé la historia dentro de los diccionarios JSON. Escribir textos largos en JSON resultó incómodo: todo va en una sola línea, las comillas hay que escaparlas y no se pueden usar títulos ni formato.

Alternativas consideradas:

1. **Diccionarios JSON:** ya están configurados.
2. **Archivos MDX:** Markdown con la opción de usar componentes de React.
3. **Un CMS** (Contentful, Sanity): un editor visual en la web.
4. **La base de datos de `core-api`:** todavía no existe.

## Decisión

El contenido largo vive en **archivos MDX, uno por idioma**, dentro de `src/content/`:

```
src/content/story/
├── es.mdx
└── en.mdx
```

- Uso `@next/mdx`, el soporte oficial de Next.js para MDX. Su versión es siempre **la misma que la de `next`**.
- La página `src/app/[lang]/story/page.tsx` carga el archivo del idioma con un import dinámico. **Primero valida el idioma con `hasLocale`**, y solo después arma la ruta del archivo. Nunca armo la ruta de un archivo con un dato de la URL sin validarlo.
- `src/mdx-components.tsx` define cómo se ve cada elemento de Markdown (títulos, párrafos) en toda la web.
- `content/` está fuera de `app/`: el contenido no es una página, así que no debe convertirse en URL.

## Consecuencias

**Lo que gano:**

- Escribo la historia como un documento normal, con `## Títulos` y párrafos, sin pelear con comillas ni con JSON.
- El contenido queda versionado en git: cada cambio tiene su historial y se puede recuperar.
- Next.js convierte el MDX en HTML al publicar, así que la historia sigue siendo estática (SSG).
- Más adelante puedo insertar componentes de React dentro del texto, como una galería de fotos o una tabla de resultados.
- No agrego servicios externos ni cuentas nuevas.

**Lo que me cuesta:**

- **Para corregir algo, tengo que editar código:** cambiar el archivo, hacer commit y push. No puedo arreglar un error de tipeo desde el celular sin abrir el proyecto.
- **TypeScript no protege las traducciones del contenido.** Con los diccionarios, una clave faltante en inglés es un error de compilación. Con MDX, si agrego una sección en español y me olvido de agregarla en inglés, nada me avisa. Por ahora lo reviso a mano en cada pull request.
- **Una dependencia más:** `@next/mdx` debe tener la misma versión que `next`. Cada vez que actualice Next.js, también actualizo `@next/mdx`.

**Por qué no las otras:**

- **Diccionarios JSON:** sirven para textos cortos de la interfaz, no para párrafos largos.
- **Un CMS:** agrega un servicio externo, una cuenta y otra dependencia para un contenido que escribo solo yo y que cambia poco.
- **La base de datos de `core-api`:** todavía no existe. Además, la historia no necesita editarse desde el celular.

**Las rutas no van en MDX.** Se agrega una por semana, con su GPX, y quiero poder subirlas sin tocar el código. Por eso irán en la base de datos de `core-api`, como dice el ADR 0001.

## Cuándo revisar esta decisión

- Si otra persona, que no programa, necesita editar el contenido.
- Si necesito editar la historia seguido desde el celular.
- Si las versiones en español y en inglés empiezan a quedar desincronizadas. En ese caso, agrego un test que compare los títulos de los dos archivos.
