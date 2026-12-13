# Senbagarajan S — Developer Portfolio

A premium, editorial personal portfolio for **Senbagarajan S** — Java Full-Stack
Developer (Spring Boot · AI Integration). Built with React, Vite, Tailwind CSS,
Framer Motion and Lucide icons.

- **Design:** deep charcoal / midnight navy, off-white editorial typography,
  muted teal accents, subtle scroll-in micro-interactions — no fake terminals,
  no fake skill bars.
- **Sections:** Hero · About · Skills · Featured Projects · Engineering Focus ·
  Education · Contact · Footer.
- **Responsive** across desktop, tablet and mobile, with accessible navigation,
  SEO + Open Graph metadata, and an optimized production build.

---

## Tech stack

| Area        | Choice                        |
| ----------- | ----------------------------- |
| Framework   | React 18                      |
| Build tool  | Vite 5                        |
| Styling     | Tailwind CSS 3                |
| Animation   | Framer Motion                 |
| Icons       | Lucide React                  |
| Fonts       | Fraunces · Inter · JetBrains Mono (Google Fonts) |

---

## Getting started

Requires **Node.js 18+**.

```bash
# 1. Install dependencies
npm install

# 2. Start the dev server (http://localhost:5173)
npm run dev

# 3. Create an optimized production build (outputs to /dist)
npm run build

# 4. Preview the production build locally
npm run preview
```

---

## Project structure

```
senbagarajan-portfolio/
├── index.html              # HTML shell + SEO / Open Graph meta + fonts
├── package.json
├── vite.config.js          # base:'./' for portable asset paths
├── tailwind.config.js      # design tokens (colors, fonts, spacing)
├── postcss.config.js
├── vercel.json             # Vercel (Vite) deploy config
├── public/
│   ├── favicon.svg
│   └── resume.pdf          # ← ADD YOUR RESUME HERE (see below)
└── src/
    ├── main.jsx
    ├── App.jsx             # section composition
    ├── index.css          # design system / base styles
    ├── assets/
    │   └── profile.jpg     # your headshot (already optimized)
    ├── data/
    │   └── content.js      # ← SINGLE SOURCE OF TRUTH for all content
    └── components/
        ├── Navbar.jsx      Hero.jsx        About.jsx
        ├── Skills.jsx      Projects.jsx    FlowDiagram.jsx
        ├── EngineeringFocus.jsx            Education.jsx
        ├── Contact.jsx     Footer.jsx
        ├── SectionHeading.jsx              Reveal.jsx
```

---

## Editing your content

**Almost everything lives in one file: `src/data/content.js`.** You don't need
to touch the components to update text, skills, projects or links.

### 1. Add your resume

Drop your resume PDF into `public/` and name it exactly **`resume.pdf`**.
Every "Download Resume" button already points to `/resume.pdf` — no code change
needed. (A helper note is in `public/resume-README.txt`; delete it after.)

### 2. Fill in your real project repo links

Each project in `content.js` has a `repo` field currently set to your GitHub
profile and marked with `// TODO: exact repo URL`. Replace each with the exact
repository URL, e.g.:

```js
repo: 'https://github.com/Senbagarajan2807/book-management-api',
```

If a project has a live deployment, set its `demo` field (currently `null`) to
the URL and a "Live demo" link appears automatically.

### 3. Keep project statuses honest

Each project has a `status` (`In Progress`, `Practice Project`, `Academic`,
`Project`). Update these as your work progresses — the badge and styling follow
automatically.

> **Note on the content:** project descriptions were written from the project
> scope, not from reading the live repositories (GitHub couldn't be accessed
> when this was generated). Please review each description against your actual
> implementation before publishing, and adjust wording where needed.

---

## Deploying to Vercel

**Option A — Dashboard (easiest)**

1. Push this project to a GitHub repository.
2. Go to [vercel.com/new](https://vercel.com/new) and import that repo.
3. Vercel auto-detects Vite. Confirm the defaults:
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. Click **Deploy**. Your site goes live at `your-project.vercel.app`.

**Option B — Vercel CLI**

```bash
npm i -g vercel
vercel          # preview deployment
vercel --prod   # production deployment
```

A `vercel.json` is already included with the correct Vite configuration.

> Other static hosts (Netlify, GitHub Pages, Cloudflare Pages) work too — just
> build with `npm run build` and serve the `/dist` folder.

---

## Accessibility & performance notes

- Semantic landmarks, a "skip to projects" link, and keyboard-reachable nav.
- `prefers-reduced-motion` is respected for scroll behaviour.
- Headshot is pre-optimized (~45 KB); JS/CSS are minified by Vite.
- No tracking, no backend, no fake contact-form submission — the contact
  section uses real `mailto:` and `tel:` links.

---

© Senbagarajan S. Built with React, Vite & Tailwind CSS.
