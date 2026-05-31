# Own-portfolio

Portfolio personal de **Mario Elvey Ccallo Luque** — Ingeniero de Sistemas, desarrollador web y especialista en redes.

Sitio bilingüe (ES/EN) con estética _glassmorphism_ opulenta (oro + esmeralda) y fondos animados interactivos.

## Stack

- **React 18** + **TypeScript** + **Vite**
- **Tailwind CSS** (estructura compatible con shadcn/ui)
- **Three.js** (shader WebGL de fondo) + canvas 2D (flow-field)
- **react-icons** (logos de stack)

## Características

- Toggle de idioma Español / Inglés (persistido en `localStorage`)
- Tres fondos animados con _perf gating_ (se pausan fuera de viewport y con la pestaña oculta)
- Reveal on-scroll, contadores y efecto typing
- Totalmente responsive y respeta `prefers-reduced-motion`

## Desarrollo

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # build de producción en dist/
npm run preview  # previsualiza el build
```

## Estructura

```
src/
  components/        Navbar, Hero, About, Experience, Skills, Projects, Contact, Footer
  components/ui/     Fondos (cybernetic-grid, flow-field, unicorn) + demos
  context/           LangContext (ES/EN)
  hooks/             useReveal (IntersectionObserver)
  lib/               data (contenido + i18n), utils (cn)
```

---

© 2026 Mario Elvey Ccallo Luque
