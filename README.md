# Tanuj Agrawal — Personal Developer Portfolio (`tanuj.exe`)

> A clean, responsive, and SEO-ready developer portfolio built with **React 19**, **Vite 8**, **Tailwind CSS v4**, **React Router 7**, and **Lenis**.

[![React](https://img.shields.io/badge/React-19-blue.svg)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-8-purple.svg)](https://vite.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-v4-38bdf8.svg)](https://tailwindcss.com/)
[![Linted with oxlint](https://img.shields.io/badge/Linter-oxlint-orange.svg)](https://oxc.rs/)

---

## Highlights

- **Dual Theme System**: Monochrome dark theme (`#000000`) and warm alabaster light theme (`#FAF7F2`) with synchronized theme-color meta tags.
- **Typography**: `Outfit` for headings and titles, `Inter` for readable body copy and UI controls, `Great Vibes` for hero greetings, and `ui-monospace` reserved for code blocks and developer labels.
- **Interactive Companions & Mascots**:
  - `CuteCreature` greeting companion alongside time-of-day greetings.
  - `HelloCompanion` in the hero header with ear-perk animations and a 1-minute + interactive emote cycle.
  - Custom `PageLoader` (`Suspense` fallback + `/loader`) and `NotFoundPage` (`404`) featuring animated mascot illustrations.
- **Responsive & Low-End Device Ready**: Desktop smooth scrolling via **Lenis**, native touch scrolling on mobile, and automatic reduced-motion / `low-end` optimizations.
- **Command Palette (`Cmd + K` / `Ctrl + K`)**: Quick navigation, email copying, and résumé/theme actions.
- **SEO & Metadata**: Route-level `useSEO` hook (`title`, `description`, Open Graph, Twitter cards, canonical URLs, `robots` / `noindex`), JSON-LD structured data, `sitemap.xml`, and `robots.txt`.

---

## Tech Stack

| Layer | Technology |
|---|---|
| **Frontend** | React 19, JavaScript (ES6+ / JSX), Vite 8 |
| **Styling** | Tailwind CSS v4 (`@tailwindcss/vite`), CSS custom properties |
| **Routing** | React Router DOM 7 (`/`, `/about`, `/projects`, `/projects/:slug`, `/blog`, `/contact`, `/loader`) |
| **Scrolling & UX** | Lenis smooth scroll, Canvas Confetti, custom clipboard & IST clock hooks |
| **Icons** | `lucide-react`, `react-icons`, custom brand SVGs |
| **Tooling** | `oxlint`, Vite production bundler |

---

## Project Structure

```text
├── public/
│   ├── hero-companion*.png     # Hero companion layers (body + animated ears)
│   ├── mascot-404.png          # 404 page mascot
│   ├── mascot-loader-*.png     # Route loader mascots
│   ├── robots.txt              # Crawler directives
│   ├── sitemap.xml             # XML sitemap for SEO
│   └── resume.pdf              # Downloadable résumé
├── src/
│   ├── components/
│   │   ├── layout/             # Navbar, Footer
│   │   ├── projects/           # ProjectCard, ProjectPreviewMockup
│   │   └── ui/                 # CuteCreature, HelloCompanion, PageLoader, CommandPalette,
│   │                           # TechnicalNoteModal, TerminalWidget, RecruiterDrawer, ResumeModal, Icons
│   ├── data/
│   │   ├── personalInfo.js     # Profile, education (MITS Gwalior), experience, links
│   │   ├── projects.js         # CreatoKite, NirogyaSathi, E-Commerce & Inventory System
│   │   ├── technicalNotes.js   # Engineering blog posts
│   │   ├── skills.js           # Categorized skills
│   │   └── achievements.js     # Hacksagon 2026, DSA & delivery highlights
│   ├── hooks/
│   │   ├── useSEO.js           # Dynamic document title, meta, OG, canonical & robots tags
│   │   ├── useCopyToClipboard.js
│   │   └── useLocalTime.js     # Live Gwalior, India (IST) clock
│   ├── pages/                  # HomePage, AboutPage, ProjectsPage, ProjectDetailPage, BlogPage, ContactPage, NotFoundPage
│   ├── sections/               # Hero, AboutSection, AboutBento, ExperienceSection, ProjectsSection, EducationSection
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```

---

## Getting Started

### Prerequisites
- **Node.js** v18+
- **npm** v9+

### Install Dependencies
```bash
npm install
```

### Run Development Server
```bash
npm run dev
```

### Lint & Production Build
```bash
npm run lint
npm run build
npm run preview
```

---

## Contact

- **Name**: Tanuj Agrawal
- **GitHub**: [github.com/tanujexe](https://github.com/tanujexe)
- **LinkedIn**: [linkedin.com/in/tanuj-agrawal-19b609378](https://www.linkedin.com/in/tanuj-agrawal-19b609378/)
- **Email**: `tanujagrawal1432@gmail.com`
