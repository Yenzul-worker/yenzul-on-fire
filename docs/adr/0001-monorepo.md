# 0001. Monorepo con carpeta apps/

Fecha: 2026-12-17
Estado: Aceptado

## Contexto

YenzulOnFire es mi web personal de trail running: mi historia, rutas
desde Cusco y una calculadora de hidratación y nutrición a partir de
un GPX (el detalle del producto está en el README).

Las rutas son expediciones, viajes y fondos largos que hago. Se agrega
una nueva más o menos cada semana, con su GPX, cómo llegar, dónde
empezar, una descripción, los kilómetros y el desnivel. Necesitan
guardarse en una base de datos y poder agregarse sin tocar el código.

El sistema tiene tres piezas con tecnologías distintas:

- un **frontend** en Next.js para la historia, las rutas y el formulario
  de la calculadora;
- una **API en ASP.NET Core** con PostgreSQL, dueña de los datos: las
  rutas, su información y sus GPX;
- un **servicio en Python (FastAPI)**, dueño de los cálculos: análisis
  de GPX, nutrición y conexión con el modelo de IA.

Trabajo sola en el proyecto. Necesito que el código crezca ordenado y
que alguien que no me conoce, como un reclutador, entienda el sistema
completo desde un solo link.

Alternativas consideradas:

1. **Monorepo:** un solo repositorio con todas las apps.
2. **Polyrepo:** un repositorio por app.

## Decisión

Uso **un solo repositorio (monorepo)** con una carpeta por aplicación
dentro de `apps/`. Nombro cada carpeta por lo que hace, no por la capa
(no uso `frontend/` ni `backend/`, porque hay dos backends):

```
yenzul-on-fire/
├── apps/
│   ├── web/        ← Next.js
│   ├── core-api/   ← ASP.NET Core + PostgreSQL
│   └── analysis/   ← FastAPI
├── docs/adr/       ← decisiones de arquitectura
└── README.md
```

Una carpeta nace solo cuando tiene código. `core-api/` y `analysis/`
se crean cuando empiece su trabajo, no antes.

## Consecuencias

**Lo que gano:**

- Un solo link muestra todo el sistema: el código, el README y estas
  decisiones.
- Un cambio que toca varias apps queda en un solo commit y en un solo
  pull request.
- Cada app tiene un dueño claro (mostrar, datos, cálculos), así que es
  fácil saber dónde va cada cambio.

**Lo que me cuesta:**

- **Despliegue por app:** cada aplicación se configura aparte. En Vercel
  uso `Root Directory = apps/web`, y las dos APIs necesitan su propio
  servicio. Como quedan en dominios distintos, tengo que configurar CORS.
- **Tres ecosistemas en un repo:** npm, dotnet y pip o uv. En CI, cada
  pipeline se filtra por carpeta para que un cambio en una app no
  ejecute las pruebas de las otras.
- **Comunicación entre servicios:** `core-api` llama a `analysis` para
  calcular los datos de cada GPX. Si `analysis` falla, subir una ruta
  también falla, y hay que manejar ese error.
- **El repo crece:** las fotos, los videos y los GPX de las rutas van a
  almacenamiento externo, no a git. En el repo solo quedan algunos GPX
  de ejemplo para las pruebas.

**Por qué no polyrepo:** separar repos tiene sentido cuando hay equipos
distintos que despliegan a ritmos distintos. Trabajo sola, así que
mantener tres repos solo me daría más configuración y dejaría las
decisiones de arquitectura repartidas en varios lugares.