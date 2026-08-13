# Saqib Shahzad Qazi — 3D Portfolio

An interactive, fully responsive portfolio built around a real-time WebGL neural-network scene.
Written from scratch with **React 18 + TypeScript + Vite**, **React Three Fiber**, **Framer Motion**, and **Tailwind CSS**.

---

## What's in it

| Section        | Highlights                                                                    |
| -------------- | ----------------------------------------------------------------------------- |
| **Hero**       | Live 3D neural network — instanced nodes, synapse lines, distorted glass core, pointer-reactive parallax, drifting dust |
| **Marquee**    | Seamless infinite tech ticker, pauses on hover                                |
| **About**      | Narrative + animated `engineer.json` terminal card with a blinking cursor      |
| **Expertise**  | Hand-projected rotating 3D tag sphere + 9 tilt-reactive capability cards       |
| **Experience** | Scroll-driven timeline with a spine that fills as you read                     |
| **Work**       | 5 case studies as 3D tilt cards, each opening a full detail modal              |
| **Education**  | Degree cards with oversized ghost typography                                   |
| **Contact**    | Validated form that composes an email, plus copy-to-clipboard and direct links |

### Engineering notes

- **Performance** — `three` is code-split into its own chunk and the canvas only mounts on `requestIdleCallback`, so the hero text paints first. Geometry density and DPR scale down on mobile.
- **Accessibility** — full keyboard navigation, visible focus rings, a skip link, `aria-current` on the active nav item, Escape closes the modal and mobile menu, and every decorative layer is `aria-hidden`.
- **Reduced motion** — `prefers-reduced-motion` is respected everywhere: the preloader is skipped, reveals become plain fades, the 3D scene drops to a slow drift, and the tag sphere renders one static frame.
- **Graceful degradation** — if WebGL is unavailable the hero falls back to a CSS gradient orb instead of crashing.
- **One source of truth** — all copy lives in [`src/data/profile.ts`](src/data/profile.ts). No component hard-codes content.

---

## Run it locally

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build -> dist/
npm run preview  # preview the production build
```

Requires Node 18+ (Node 20 recommended).

---

## Deploy

### Vercel (easiest)

1. Push this folder to a GitHub repo.
2. On [vercel.com](https://vercel.com) → **Add New → Project** → import the repo.
3. Vercel reads `vercel.json` and detects Vite automatically. Click **Deploy**.

> If this project lives in a subfolder of a larger repo, set **Root Directory** to that folder in the project settings.

### Netlify

1. Push to GitHub.
2. On [netlify.com](https://netlify.com) → **Add new site → Import an existing project**.
3. `netlify.toml` already sets the build command (`npm run build`), publish directory (`dist`), and the SPA redirect. Click **Deploy**.

Or via CLI:

```bash
npm i -g netlify-cli
netlify deploy --prod
```

### GitHub Pages

`.github/workflows/deploy.yml` handles this automatically.

1. Push this folder to a repo, with the workflow at `.github/workflows/deploy.yml` in the **repo root**.
2. In the repo: **Settings → Pages → Source → GitHub Actions**.
3. Push to `main`. The workflow builds and publishes.

The workflow sets Vite's `base` for you — `/<repo-name>/` for a project site, `/` for a `<username>.github.io` user site. To build a Pages-ready bundle by hand:

```bash
BASE_PATH="/your-repo-name/" npm run build
```

---

## Customising

| Change              | Where                                                        |
| ------------------- | ------------------------------------------------------------ |
| Any text, any link  | `src/data/profile.ts`                                        |
| Colours, fonts      | `tailwind.config.js` and the `:root` tokens in `src/index.css` |
| 3D scene            | `src/three/NeuralScene.tsx` (node count, radius, colours)     |
| Section order       | `src/App.tsx`, and `navItems` in `src/data/profile.ts`        |
| Page title / social | `index.html`                                                 |

### Wiring the contact form to a real backend

The form currently opens the visitor's mail client with a pre-filled message — no backend, works on any static host. To collect submissions instead, sign up for [Formspree](https://formspree.io) and replace `handleSubmit` in `src/components/Contact.tsx` with:

```ts
async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
  event.preventDefault();
  await fetch("https://formspree.io/f/YOUR_FORM_ID", {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify(form)
  });
}
```

On Netlify you can instead add `data-netlify="true"` to the `<form>` and let Netlify Forms capture it.

---

## Stack

React 18 · TypeScript · Vite 5 · Tailwind CSS 3 · Framer Motion 11 · Three.js · React Three Fiber 8 · Drei
