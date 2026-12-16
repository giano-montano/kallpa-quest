<div align="center">

# ⚔️ KallpaQuest

**En este reino, tu talento no es un papel, es tu poder real.**

Un RPG web en pixel art que convierte las habilidades blandas de jóvenes sin experiencia laboral<br>
en algo que un reclutador sí puede leer. Hecho para la Hackathon de Becas BCP 2026.

### [▶ Jugar](https://kallpa-quest-builder.gianomontanoc.workers.dev) · [🎥 Ver el pitch](https://www.youtube.com/watch?v=BLoUfS0cmUc) · [📑 Presentación](docs/KallpaQuest-pitch.pdf)

[![Pantalla de inicio de KallpaQuest](docs/img/inicio.png)](https://kallpa-quest-builder.gianomontanoc.workers.dev)

</div>

---

## 🧩 El problema

Te piden experiencia para darte tu primer trabajo. Lo que ya sabes hacer (un voluntariado, liderar un grupo, resolver una crisis) no cabe en un CV, así que para el mercado no existe.

*Kallpa* es «fuerza» en quechua.

## 🗺️ La aventura

| | Mundo | Qué haces | Con qué sales |
|:-:|---|---|---|
| 🪞 | **El Espejo** | Conversas con un guía sobre lo que has vivido | Tu **Canvas de Héroe**: un mapa de tus habilidades |
| ⚔️ | **Sala de Crisis** | Tomas decisiones de equipo bajo presión, con NPCs que reaccionan | Liderazgo, negociación y resolución de conflictos |
| 🏰 | **Portales Corporativos** | Enfrentas al boss final | Acceso a tu red de mentores |

## 🕵️ Y del otro lado, el reclutador

Cambias de pantalla y eres la empresa: ves a esos mismos jóvenes por lo que demostraron jugando, con filtros, *Edge Score* y porcentaje de match.

![Panel de reclutador con perfiles, Edge Score y porcentaje de match](docs/img/reclutador.png)

## 🛠️ Stack

- **TanStack Start** + React 19 + TypeScript
- **Tailwind CSS v4** + shadcn/ui
- **Framer Motion** para las animaciones y **Recharts** para el canvas
- **Zustand** con persistencia en `localStorage`
- Desplegado en **Cloudflare Workers**

Partió de un scaffold en Lovable y se desarrolló con agentes de IA sobre specs escritas: [v1.1](KALLPAQUEST_SPEC_v1.1.md) y [v1.2](KALLPAQUEST_SPEC_DELTA_v1.2.md).

## 🚧 Qué es real y qué no

Es un prototipo de hackathon, pensado para validar la idea:

- El guía «IA» sigue un guion (*Mago de Oz*): no llama a ningún modelo.
- Mentores, empresas, candidatos y métricas del panel son datos de ejemplo. No hay afiliación con las marcas que aparecen.
- No hay backend: el progreso se guarda en tu navegador.

## 🚀 Correrlo en local

```bash
bun install
bun run dev
```

## 👥 Equipo

| | |
|---|---|
| **[Giano Montaño](https://github.com/giano-montano)** | Full Stack Developer · el prototipo |
| **Daniela Rosas** | Product Owner & UX Research Lead |
| **Diana Izasiga** | Scrum Master & Operations Lead |
| **Imanolt Cholán** | Business Strategy Lead |

El pitch lo hicimos en equipo. Pontificia Universidad Católica del Perú, 2026.
