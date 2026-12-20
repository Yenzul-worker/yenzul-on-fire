# Yenzul on Fire 🔥

**Explore the Andes. Understand the terrain. Fuel your performance.**

🌐 **Live site:** [yenzul-on-fire.vercel.app](https://yenzul-on-fire.vercel.app)

Yenzul on Fire is a bilingual (Spanish / English) trail running platform from Cusco, Peru (~3,400 m). It combines my story as a mountain runner with open-source tools for trail runners: a catalog of Andean routes, GPX analysis, and a fueling planner.

## Features

| Feature | What it does | Status |
|---|---|---|
| **My story** | Who I am, my races and my philosophy | 🚧 In progress |
| **Trail routes** | Routes around Cusco with map, GPX download, distance, elevation and how to get there | 📋 Planned |
| **Fuel planner** | Upload a GPX, enter your profile, and get an estimated carbohydrate and hydration plan, explained by AI | 📋 Planned |

> The fuel planner gives general, educational estimates. It is not medical advice.

## Architecture

A monorepo with one folder per application. Each app has a single responsibility:

| App | Stack | Responsibility | Status |
|---|---|---|---|
| `apps/web` | Next.js, TypeScript, Tailwind | Displays the story, routes and planner | ✅ Live |
| `apps/core-api` | ASP.NET Core, PostgreSQL | Owns the data: routes, descriptions, GPX files | 📋 Planned |
| `apps/analysis` | Python, FastAPI | Owns the calculations: GPX analysis, nutrition, AI | 📋 Planned |

**Key principle:** all numbers (distance, elevation, carbohydrates) are calculated by tested, deterministic code. The AI only explains the results; it never does the math.

## Architecture decisions

Every important decision is documented as an ADR in [`docs/adr`](docs/adr):

- [0001 — Monorepo with `apps/`](docs/adr/0001-monorepo.md)
- [0002 — Frontend hosting on Vercel](docs/adr/0002-hosting-frontend.md)
- [0003 — Bilingual site with the language in the URL](docs/adr/0003-web-bilingue.md)
- [0004 — English words in URLs](docs/adr/0004-urls-en-ingles.md)
- [0005 — Long content in MDX](docs/adr/0005-contenido-largo-en-mdx.md)
- [0006 — Design tokens and contrast rules](docs/adr/0006-design-tokens.md)

## Getting started

Requirements: Node.js LTS.

```bash
git clone https://github.com/Yenzul-worker/yenzul-on-fire.git
cd yenzul-on-fire/apps/web
npm install
npm run dev
```

Open [localhost:3000/es](http://localhost:3000/es) or [localhost:3000/en](http://localhost:3000/en).

## Roadmap

1. **Foundation:** bilingual skeleton ✅, my story, brand design
2. **Trail routes:** route catalog, map and elevation profile
3. **GPX analysis:** FastAPI service with tested calculations
4. **Fuel planner:** nutrition engine and AI explanations
5. **Quality:** CI with GitHub Actions, end-to-end tests

## Author

**Yennifer Calvo (Yenzul)**, full-stack engineer and mountain runner from Cusco, Peru.
Instagram: [@yenzul_runner](https://www.instagram.com/yenzul_runner)

## License

[MIT](LICENSE)

---

*Every journey begins with a direction. Every adventure begins with a decision.* 🔥