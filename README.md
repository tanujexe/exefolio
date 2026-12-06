# Tanuj Agrawal — Personal Developer Portfolio (tanuj.exe)

> **Recruiter-first, technically credible, visually distinctive developer portfolio** built with **React**, **Vite**, **Tailwind CSS**, and **React Router**.

[![React](https://img.shields.io/badge/React-19-blue.svg)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-8-purple.svg)](https://vite.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-v4-38bdf8.svg)](https://tailwindcss.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

---

## ⚡ Overview

Designed and built specifically around **Tanuj Agrawal's verified resume** (B.Tech in Artificial Intelligence @ MITS Gwalior) and inspired by top-tier developer portfolios ([Arman Singh](https://armansingh.me), [Kartikey Verma](https://kartikeyverma.com), [Priyansh Soni](https://priyanshsoni.me)).

### Key Highlights
- **Recruiter Fast Mode (`30s Brief`)**: Dedicated modal giving recruiters role fit, verifiable proof points, 1-click email copy, and instant PDF download in under 30 seconds.
- **Interactive Developer Terminal (`tanuj.exe`)**: Live terminal supporting `tanuj.exe --info`, `cat stack.json`, `cat projects.md`, and `npx tanujagrawal` with interactive copy.
- **Bento Grid Architecture**: Asymmetrical cards showcasing Education at **MITS Gwalior** (2025–Present), **CreatoKite** live platform proof, **Hacksagon 2026 Hackathon** Top 15 Finalist, and **150+ Algorithmic Problems Solved (C++)**.
- **Case-Study Deep Dives (`/projects/:slug`)**: Comprehensive architectural breakdowns separating Problem, Personal Contributions, Shipped Features, Technical Decisions, and Prototype Disclaimers.
- **Command Palette (`Cmd + K` / `Ctrl + K`)**: Power-user navigation for instant searches, section jumps, and actions.
- **Web-Readable & Downloadable Résumé**: In-browser formatted view + PDF download button + Print to PDF support.

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| **Frontend Core** | React 19, JavaScript (ES6+ / JSX), Vite |
| **Styling & Design System** | Tailwind CSS v4, Custom CSS Tokens, Glassmorphism, Responsive Grid |
| **Icons** | Lucide React + Custom Brand SVGs |
| **Routing** | React Router DOM (`/`, `/projects`, `/projects/:slug`) |
| **Interactions** | Canvas Confetti, Custom Clipboard Hooks, Live Gwalior IST Clock |

---

## 📂 Project Structure

```
├── public/
│   ├── favicon.svg             # Tech brand vector icon
│   ├── resume.pdf              # Downloadable verified PDF résumé
│   ├── robots.txt              # Search engine directives
│   └── sitemap.xml             # XML sitemap for SEO
├── src/
│   ├── components/
│   │   ├── layout/             # Navbar, Footer
│   │   ├── projects/           # ProjectCard, CaseStudyModal
│   │   └── ui/                 # CommandPalette, RecruiterDrawer, ResumeModal, TerminalWidget, TechBadge, Toast, Icons
│   ├── data/
│   │   ├── personalInfo.js     # Contact, Education, verified metrics
│   │   ├── projects.js         # CreatoKite, NirogyaSathi, E-Commerce Suite
│   │   ├── skills.js           # Categorized technical ecosystem
│   │   └── achievements.js     # Hacksagon 2026, 150+ DSA Problems Solved, Production Delivery
│   ├── hooks/
│   │   ├── useCopyToClipboard.js # 1-click copy with toast & confetti
│   │   └── useLocalTime.js       # Live Gwalior, India (IST) clock
│   ├── pages/
│   │   ├── HomePage.jsx
│   │   ├── ProjectsPage.jsx
│   │   ├── ProjectDetailPage.jsx
│   │   └── NotFoundPage.jsx
│   ├── sections/
│   │   ├── Hero.jsx
│   │   ├── AboutBento.jsx
│   │   ├── ProjectsSection.jsx
│   │   ├── SkillsSection.jsx
│   │   ├── AchievementsSection.jsx
│   │   └── ContactSection.jsx
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```

---

## 🚀 Getting Started

### 1. Prerequisites
- **Node.js** v18+ (tested on Node v24.14.0)
- **npm** v9+

### 2. Installation
```bash
npm install
```

### 3. Run Development Server
```bash
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) in your browser.

### 4. Build for Production
```bash
npm run build
```
The optimized bundle will be generated in `dist/`.

---

## 🌐 Deployed Projects & Links

- **CreatoKite**: [https://creatokite.in/](https://creatokite.in/) (Live Production Agency Platform)
- **GitHub**: [https://github.com/tanujexe](https://github.com/tanujexe)
- **LinkedIn**: [https://www.linkedin.com/in/tanuj-agrawal-19b609378/](https://www.linkedin.com/in/tanuj-agrawal-19b609378/)
- **Contact**: `tanujagrawal1432@gmail.com`

---

## 📜 License
Created by **Tanuj Agrawal** &copy; 2026. All rights reserved.
