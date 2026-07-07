<div align="center">

# Pranav Deshmukh — Developer Portfolio

A Next.js portfolio with a Three.js hero (a 3D laptop live-typing real deploy code), Framer Motion animations, and a dark "code editor" visual identity throughout.

**Live:** [Pranav Deshmukh](https://pranav-deshmukh-port-folio.vercel.app/) · **Stack:** Next.js · Three.js · Framer Motion · Tailwind CSS

</div>

<br/>

## ✨ Features

- **3D animated hero** — a procedurally-built laptop (`@react-three/fiber`) whose screen is a live `CanvasTexture` that "types" real project code (PayFlow's circuit breaker, Creatora's RAG grounding logic) line by line, with a blinking cursor and color-coded output
- **Floating coding illustration** layered beside the 3D scene for extra motion and warmth
- **Typed-role headline** cycling through actual roles (Full-Stack Developer, GenAI/RAG Engineer, etc.)
- **Editor-styled UI language** — nav as browser tabs, sections numbered like file paths (`about.md`, `skills.json`, `projects/`), traffic-light window dots used as real section markers
- **6 real, deployed projects** with live demo + GitHub links, tech stack tags, and difficulty ratings
- **Scroll-triggered reveals** throughout via Framer Motion (`whileInView`)
- **Fully responsive** — mobile-first layout, collapsing nav, scaled 3D canvas
- **Accessible by default** — visible keyboard focus rings, `prefers-reduced-motion` respected site-wide

<br/>

## 🧱 Tech Stack

| Layer | Choice |
|---|---|
| Framework | Next.js 14 (App Router, JavaScript) |
| Styling | Tailwind CSS |
| 3D / WebGL | Three.js + `@react-three/fiber` + `@react-three/drei` |
| Animation | Framer Motion |
| UI Primitives | Hand-written shadcn-style `Button` / `Card` |
| Icons | lucide-react |
| Fonts | Space Grotesk (display) · Inter (body) · JetBrains Mono (code) |

<br/>

## 📁 Project Structure

```
.
├── app/
│   ├── layout.js          # Root layout, font loading, metadata
│   ├── page.js            # Assembles all sections
│   └── globals.css        # Design tokens, editor-frame utilities
├── components/
│   ├── Navbar.jsx
│   ├── Hero.jsx            # Typed headline + 3D scene + coding GIF
│   ├── LaptopScene.jsx      # The Three.js hero visual
│   ├── About.jsx
│   ├── Skills.jsx
│   ├── Projects.jsx
│   ├── ProjectCard.jsx
│   ├── Experience.jsx
│   ├── Contact.jsx
│   └── ui/
│       ├── button.jsx
│       └── card.jsx
├── lib/
│   ├── data.js              # ALL site content lives here — edit this file
│   └── utils.js             # cn() class-merging helper
└── public/
    └── profile.png          # (currently unused by the hero — see note below)
```

<br/>

## 🚀 Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Build for production

```bash
npm run build
npm start
```

<br/>

## ✏️ Editing Content

Everything factual — projects, skills, experience, links, the hero's typed
role list — lives in **`lib/data.js`**. Update it there and the change
propagates to every section automatically. No content is hardcoded inside
component files.

<br/>

## 🎨 The Hero, Explained

`components/LaptopScene.jsx` builds a laptop from primitive Three.js
geometry (`RoundedBox`), then paints a real `<canvas>` element every frame —
drawing a fake `deploy.js` terminal session character-by-character — and
streams that canvas onto the laptop's screen mesh as a `CanvasTexture`. It
reacts to cursor position for a subtle parallax tilt (`useFrame` + `pointer`
from `@react-three/fiber`).

Beside it, `components/Hero.jsx` layers a small floating coding
illustration (currently an external GIF) with a Framer Motion bob animation.

**To swap the illustration:** download your preferred GIF/image into
`public/`, then update the `src` in `Hero.jsx` to the local path (e.g.
`/coding.gif`) — this avoids depending on a third-party CDN in production.

<br/>

## 🧩 Upgrading to real shadcn/ui

`components/ui/button.jsx` and `card.jsx` are hand-written to match shadcn's
conventions so the project runs standalone. To pull in the CLI-managed
versions with more components:

```bash
npx shadcn@latest init
npx shadcn@latest add button card dialog tabs
```

Reconnect any custom classes afterward.

<br/>

## ☁️ Deploying

Push to GitHub, then import the repo at [vercel.com/new](https://vercel.com/new) —
zero config required, Next.js is auto-detected.

<br/>

## ♿ Accessibility & Performance Notes

- All interactive elements have visible focus states (`.focus-ring`)
- `prefers-reduced-motion: reduce` disables/shortens animations site-wide
  (see `app/globals.css`)
- The 3D canvas is dynamically imported with `ssr: false` and a lightweight
  loading placeholder, so it never blocks first paint

<br/>

## 📄 License

Personal portfolio — feel free to fork the structure, but please swap in
your own content before republishing.

---

<div align="center">
Built by Pranav Deshmukh · <a href="https://github.com/prn9v">GitHub</a> · <a href="https://linkedin.com/in/pranav-deshmukh-rcoem">LinkedIn</a>
</div>
