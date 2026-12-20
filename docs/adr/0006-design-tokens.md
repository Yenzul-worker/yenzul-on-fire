# 0006. Tokens de diseño y reglas de contraste

- Fecha: 2026-12-19
- Estado: Aceptado

## Contexto

Yenzul On Fire tiene un manual de marca con 8 colores, cada uno con un propósito, y 2 tipografías:

| Color | Hex | Uso en el manual |
|---|---|---|
| Vino claro | `#A3243B` | Logo, acentos |
| Vino oscuro | `#5E1220` | Fondos, nombre |
| Brasa | `#C8442B` | Títulos, "Fuego lento" |
| Ocre andino | `#D9963B` | "Leña para el fuego", quechua |
| Café tostado | `#4A2E21` | Texto, "Café de llegada" |
| Lana | `#F3E9DC` | Fondos, subtítulos |
| Arena | `#E3C3A0` | Logo sobre vino |
| Verde puna | `#56653B` | "Corre conmigo" |

Tipografías: **Bebas Neue** para títulos y números, siempre en mayúsculas, y **Montserrat** para el texto.

Necesito llevar el manual al código de forma que:

- cada color exista en **un solo lugar**, para poder ajustarlo sin buscarlo en todo el proyecto;
- el texto se pueda leer bien, incluso en el celular y bajo el sol de Cusco.

Medí el contraste de cada color contra los dos fondos principales. El estándar de accesibilidad WCAG pide **4.5:1** para texto normal y **3:1** para texto grande:

| Color del texto | Sobre Lana | Sobre Vino oscuro |
|---|---|---|
| Café tostado | ✅ 10.3 | ❌ 1.1 |
| Vino oscuro | ✅ 11.1 | — |
| Vino claro | ✅ 6.1 | ❌ 1.8 |
| Verde puna | ✅ 5.3 | ❌ 2.1 |
| Brasa | 🟡 4.1, solo texto grande | ❌ 2.7 |
| Ocre andino | ❌ 2.1 | ✅ 5.3 |
| Arena | ❌ 1.4 | ✅ 8.0 |
| Lana | — | ✅ 11.1 |

Tres combinaciones del manual no se leen bien: el quechua en ocre sobre Lana (2.1), la etiqueta "Leña para el fuego" con texto blanco sobre ocre (2.5) y la etiqueta "Fuego lento" con texto Lana sobre Brasa (4.1).

Alternativas consideradas:

1. **Tokens en `@theme` de Tailwind v4:** Tailwind crea las clases automáticamente (`bg-wool`, `text-wine`).
2. **Escribir los colores directamente en cada componente:** `text-[#A3243B]`.
3. **Variables CSS sueltas, sin Tailwind.**

## Decisión

**Los colores y las tipografías son tokens en `@theme`**, dentro de `src/app/globals.css`.

- **Nombres en inglés**, como todo el código (ADR 0004), con el nombre de la marca en un comentario: `--color-wine-dark: #5e1220; /* Vino oscuro */`.
- **Tipografías con `next/font`:** se descargan una vez al publicar y se sirven desde mi propia web. `next/font` crea `--font-bebas` y `--font-montserrat`, y `@theme` las convierte en `font-display` y `font-sans`.
- **Solo tema claro:** fondo Lana y texto Café tostado. Quité el modo oscuro que venía con Next.js.

**Reglas de contraste:**

- **Ocre y Arena solo sobre fondos oscuros** (Vino oscuro), o como decoración (líneas, íconos). Nunca como texto sobre Lana.
- **Brasa solo en títulos grandes** sobre Lana.
- **Etiquetas:** "Leña para el fuego" usa texto Café tostado sobre ocre (4.9). "Fuego lento" usa texto blanco sobre Brasa (4.9).
- **Texto normal sobre Lana:** Café tostado, Vino oscuro, Vino claro o Verde puna.
- **Texto sobre Vino oscuro:** Lana, Arena u Ocre.

## Consecuencias

**Lo que gano:**

- Una sola fuente de verdad: si ajusto un color, cambio una línea y se actualiza toda la web.
- El código habla el idioma de la marca: `bg-wool` y `text-wine` se entienden mejor que códigos hexadecimales.
- El texto se puede leer para todas las personas, también con poca visión o con el celular al sol.
- Las tipografías cargan rápido, sin saltos de texto y sin que el navegador de mis visitantes se conecte a Google.

**Lo que me cuesta:**

- **Algunas combinaciones del manual cambian en la web:** el quechua en ocre solo va sobre fondo vino, y dos etiquetas cambian el color de su texto. El manual y la web tienen que mantenerse alineados.
- **Sin modo oscuro:** quien use el celular en modo oscuro verá igual la web en Lana.
- **El build necesita internet** para descargar las tipografías la primera vez.

**Por qué no las otras:**

- **Colores escritos en cada componente:** el mismo código hexadecimal terminaría copiado en decenas de lugares, y cambiarlo sería buscar y reemplazar a mano.
- **Variables CSS sin Tailwind:** funcionan, pero tendría que escribir yo las clases que Tailwind ya genera.

## Cuándo revisar esta decisión

- Si cambia el manual de marca.
- Si agrego un modo oscuro.
- Si agrego un color nuevo: primero mido su contraste y después lo agrego a la tabla.
