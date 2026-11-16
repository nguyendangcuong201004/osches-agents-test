# NOEMA®

A fictional creative studio built as an original, immersive frontend experience. NOEMA is a design-and-technology studio for the senses: cinematic pacing, editorial typography, tactile motion, and a live WebGL sculpture.

This is a frontend-only portfolio project. It is not affiliated with, and does not copy the source, branding, or assets of, any existing studio.

## Stack

- **React 19** + **TypeScript**
- **Vite 8**
- **Tailwind CSS 4**
- **GSAP 3** with ScrollTrigger for reveals, parallax, menu choreography, and page transitions
- **Lenis** for smooth scrolling
- **Three.js** for the procedural chrome torus-knot hero
- **Web Audio API** for the optional generated ambient soundscape
- Locally hosted fonts via Fontsource: Bricolage Grotesque, Instrument Serif, DM Mono

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # type-check + production build
npm run preview  # preview the production build
npm run lint     # TypeScript check only
```

## Routes

| Route | Page |
| --- | --- |
| `/` | Home — hero, selected work, capabilities, studio teaser, CTA |
| `/work` | Filterable project index |
| `/work/:slug` | Six fictional case studies |
| `/studio` | Studio story, process, recognition |
| `/contact` | Project brief form |
| `*` | Custom 404 |

## Design system

- Near-black `#090909`, warm ivory `#f0ede5`, signal lime `#d7ff3f`
- Display: Bricolage Grotesque; editorial italic: Instrument Serif; labels: DM Mono
- A thin editorial grid, mono metadata, oversized headlines, and generous negative space
- Light and dark sections alternate to pace the experience
- Custom cursor and magnetic controls on fine-pointer devices only

## Interaction and accessibility notes

- **WebGL hero** — mouse parallax, procedural reflection environment, DPR cap, pause when offscreen, static fallback if WebGL is unavailable
- **Reduced motion** — preloader, custom cursor, and heavy motion are disabled; page content remains fully visible
- **Menu** — animated full-screen navigation with focus trap, Escape to close, focus restoration, and accessible names
- **Page transitions** — a curtain wipe with route-aware labels, plus a visible loading fallback for lazy routes
- **Contact** — inline validation with focus to the first invalid field, focus announcement of success, mailto draft, and copy-to-clipboard brief
- **Sound** — off by default; a synthesized ambient pad starts only on user action
- **Performance** — Three.js and secondary routes are code-split; images are local and lazy-loaded below the fold; fonts are self-hosted

## Structure

```
src/
  components/     Shell, navigation, hero object, cards, controls
  contexts/       Experience, sound, and page-transition state
  data/           Fictional project content
  hooks/          Media queries and shared scroll choreography
  lib/            Lenis setup and time helpers
  pages/          Route-level views
  App.tsx         Router, providers, global shell
  index.css       Theme tokens, base styles, typography, utilities
public/assets/
  images/         Local project and studio imagery
```

## Content and credits

All studio and project copy is fictional. Project and studio photography is sourced from [Unsplash](https://unsplash.com/) and stored locally in `public/assets/images`. The WebGL sculpture and ambient audio are generated in the browser. No third-party brand assets are used.

Photography: Unsplash.
