<div align="center">

# Pranav Deshmukh — Developer Portfolio

A Next.js portfolio with a real-time 3D mechanical keyboard you can click, type on, and recolour.

**Live:** [Pranav Deshmukh](https://pranav-deshmukh-port-folio.vercel.app/) · **Stack:** Next.js · Three.js · Framer Motion · Tailwind CSS

</div>

<br/>

## ✨ Features

- **3D keyboard hero** (`@react-three/fiber`): keys spell PRANAV and press when clicked or typed on a real keyboard, a small screen types out roles, and the knob changes the colours of the whole site
- **Skills keyboard**: press a skill to see which projects used it
- **Stacking 3D project panels** with tilting screenshots, live demo and GitHub links
- **7 deployed projects**, including PatchGuard, an autonomous AI code reviewer
- **Optional key sounds**, synthesized in the browser and off by default
- **Responsive and accessible**: mobile menu, visible focus, `prefers-reduced-motion` support, and flat keycaps where WebGL is missing

<br/>

## 🧱 Tech Stack

| Layer | Choice |
|---|---|
| Framework | Next.js 14 (App Router, JavaScript) |
| Styling | Tailwind CSS |
| 3D / WebGL | Three.js + `@react-three/fiber` + `@react-three/drei` |
| Animation | Framer Motion |
| Icons | lucide-react |
| Fonts | Bricolage Grotesque (display and text) · JetBrains Mono (key legends and code) |

<br/>

## 📁 Project Structure

```
app/                    Root layout, fonts, page, global CSS (CSS keycaps live here)
components/
  KeyboardScene.jsx     The Three.js keyboard
  SiteProvider.jsx      Colourway and sound state
  Tilt.jsx              Pointer-driven 3D tilt
  Navbar, Hero, About, Skills, Projects, Experience, Contact
lib/
  data.js               Profile, projects, skills, experience
  colorways.js          The three colour sets
  thock.js              Key sound
public/projects/        Project screenshots (1440 × 900)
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

Projects, skills, experience and links live in **`lib/data.js`**. To add a
project, add an entry there and a 1440 × 900 screenshot in `public/projects/`.
List extra skills under `uses` so the skills keyboard can find them. The hero
and About copy is in the component files.

<br/>

## ☁️ Deploying

Push to GitHub, then import the repo at [vercel.com/new](https://vercel.com/new) —
zero config required, Next.js is auto-detected.

<br/>

## ♿ Accessibility & Performance Notes

- All interactive elements have visible focus states (`.focus-ring`)
- `prefers-reduced-motion: reduce` disables/shortens animations site-wide
  (see `app/globals.css`)
- The 3D canvas is dynamically imported with `ssr: false` and stops rendering
  once it scrolls out of view

<br/>

## 📄 License

Personal portfolio — feel free to fork the structure, but please swap in
your own content before republishing.

---

<div align="center">
Built by Pranav Deshmukh · <a href="https://github.com/prn9v">GitHub</a> · <a href="https://linkedin.com/in/pranav-deshmukh-rcoem">LinkedIn</a>
</div>
