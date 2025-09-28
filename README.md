# Prixelart Documentation Portal

![React](https://img.shields.io/badge/React-18.x-61DAFB?style=for-the-badge\&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?style=for-the-badge\&logo=typescript)
![Material UI](https://img.shields.io/badge/Material--UI-5.x-007FFF?style=for-the-badge\&logo=mui)
![Vite](https://img.shields.io/badge/Vite-4.x-646CFF?style=for-the-badge\&logo=vite)

A modern, feature‑rich documentation portal for the **Prixelart API**, built with React, TypeScript, Vite, and Material UI. It serves both technical developers and business stakeholders through a clean, fast, and accessible UI.

---

## Table of Contents

* [Key Features](#key-features)
* [Technology Stack](#technology-stack)
* [Architecture & Design Patterns](#architecture--design-patterns)
* [Getting Started](#getting-started)
* [Project Structure](#project-structure)
* [How to Add a New Page](#how-to-add-a-new-page)
* [Internationalization (i18n)](#internationalization-i18n)
* [Theming & Appearance](#theming--appearance)
* [Accessibility](#accessibility)
* [Search](#search)
* [Environment & Configuration](#environment--configuration)
* [Scripts](#scripts)
* [Deployment](#deployment)
* [Contributing](#contributing)
* [FAQ](#faq)

---

## ✨ Key Features

* **Dual Documentation Modes** – Toggle between **Developer** and **Business** views to tailor tone and depth.
* **Multi‑language Support** – Fully internationalized (English & Spanish) via `i18next` / `react-i18next`.
* **Advanced Search** – Fast, client‑side fuzzy search powered by `Fuse.js`, open with **⌘K** / **Ctrl+K**.
* **Responsive & Accessible** – Mobile‑first layout with a collapsible sidebar and accessible UI patterns.
* **Light & Dark Themes** – Auto‑detect system preference; user can switch at runtime.
* **On‑Page Table of Contents** – Auto‑generating, scroll‑spying TOC for long pages.
* **Reusable Building Blocks** –

  * `CodeBlock` with syntax highlighting + one‑click copy.
  * `PageNavigation` (previous/next) derived from the sidebar tree.
  * `ScrollToTop` for long reads.
* **Content‑as‑Data** – Clear separation of content from presentation for easier authoring and translation.

> **Tip:** Press **⌘K** (macOS) or **Ctrl+K** (Windows/Linux) anywhere to search.

---

## 🚀 Technology Stack

| Category    | Technology                                                                                                |
| ----------- | --------------------------------------------------------------------------------------------------------- |
| **Core**    | [React](https://reactjs.org/), [TypeScript](https://www.typescriptlang.org/), [Vite](https://vitejs.dev/) |
| **UI**      | [Material UI](https://mui.com/)                                                                           |
| **Routing** | [React Router](https://reactrouter.com/)                                                                  |
| **State**   | [React Context API](https://reactjs.org/docs/context.html)                                                |
| **i18n**    | [i18next](https://www.i18next.com/) + [react‑i18next](https://react.i18next.com/)                         |
| **Search**  | [Fuse.js](https://fusejs.io/)                                                                             |
| **Code**    | [react‑syntax‑highlighter](https://github.com/react-syntax-highlighter/react-syntax-highlighter)          |

---

## 🏗️ Architecture & Design Patterns

### 1) Content‑as‑Data

Each documentation page is split into two files:

* `PageName.tsx` – Presentational React component (layout and structure only).
* `PageName.content.ts` – Export of all translatable strings and code snippets.

**Benefits**

* **Maintainability:** Update content without touching JSX.
* **Localization:** Centralized strings make adding languages straightforward.
* **Reuse:** Components remain generic and reusable.

### 2) Dual‑Content Rendering

* `DocModeContext` + `useDocMode()` provide the current mode (`'dev' | 'business'`).
* Content files contain `dev` and `business` blocks; components render per the active mode.
* Dev‑only routes are wrapped by `<DevOnlyRoute />` to gracefully redirect business users.

### 3) Client‑Side Search

* `src/searchIndex.ts` is a curated index of searchable pages.
* Opening the search modal initializes `Fuse.js` with that index.
* Results update instantly as the user types (titles, descriptions, keywords).

---

## 🏁 Getting Started

### Prerequisites

* Node.js **18+**
* Yarn (or npm/pnpm)
* Git

### Installation

```bash
# 1) Clone
git clone <your-repository-url>
cd prixelart-docs

# 2) Install deps
yarn install    # or: npm install / pnpm install

# 3) Run dev server
yarn dev        # Vite dev server at http://localhost:5173

# 4) (Optional) Type‑check
yarn typecheck  # if defined
```

> Vite may pick a different port if 5173 is taken. Check your terminal output.

---

## 📁 Project Structure

```
src/
├─ components/         # Reusable UI components (CodeBlock, Sidebar, etc.)
├─ pages/              # Page component + its content module
│  ├─ API/
│  │  ├─ ApiAdmin.tsx
│  │  └─ ApiAdmin.content.ts
│  └─ ...
├─ public/
│  └─ locales/        # i18next translation JSONs (en, es, ...)
├─ App.tsx             # Root (ThemeProvider, Router)
├─ DocModeContext.tsx  # Dev/Business mode context
├─ i18n.ts             # i18next configuration
├─ Layout.tsx          # AppBar, Sidebar, Routes
├─ main.tsx            # Entry point
├─ searchIndex.ts      # Client-side search data
└─ theme.ts            # Material UI theme tokens
```

---

## 📝 How to Add a New Page

1. **Create the content file** – `src/pages/<Section>/NewPage.content.ts`

   * Export all strings, lists, and code blocks. Include both `dev` and `business` variants if applicable.
2. **Create the component** – `src/pages/<Section>/NewPage.tsx`

   * Import the content + `useTranslation()` and render with MUI.
3. **Add the route** – in `src/Layout.tsx`, import the component and add a `<Route>`.
4. **Update the sidebar** – edit `src/components/Sidebar.tsx` and add a `menuItems` entry (with translation keys).
5. **Index for search** – append an entry to `src/searchIndex.ts` so it’s discoverable.
6. **Add translations** – update `public/locales/en/translation.json` and `public/locales/es/translation.json` with any new keys.

> **Consistency tip:** Keep page titles, sidebar labels, and search index titles in sync.

---

## 🌍 Internationalization (i18n)

* Base config lives in `src/i18n.ts`.
* Translation files live under `public/locales/<lang>/translation.json`.
* To add a new language:

  1. Duplicate `public/locales/en/translation.json` → `public/locales/<new>/translation.json`.
  2. Translate values; keep keys identical.
  3. Register the language in `i18n.ts` if needed.

> Avoid in‑line hard‑coded strings in components; prefer pulling from the content module or translation files.

---

## 🎨 Theming & Appearance

* Theme tokens and palettes are defined in `src/theme.ts`.
* The app respects system color scheme and provides a manual toggle.
* Prefer MUI `sx` props or theme variables over hard‑coded styles.

---

## ♿ Accessibility

* All interactive elements are keyboard reachable.
* Icons and images should include appropriate `aria-*` / `alt` attributes.
* Maintain color contrast (check against WCAG AA).
* Use semantic headings (`h1` → `h2` → `h3`) to keep the on‑page TOC accurate.

---

## 🔎 Search

* Press **⌘K** / **Ctrl+K** to open the modal.
* `searchIndex.ts` controls what appears in results and which fields are searched.
* Keep titles and descriptions concise—these surface directly in search.

---

## ⚙️ Environment & Configuration

This project is a static SPA; **do not** embed private secrets in the client bundle.

Common environment knobs (examples):

```
# .env.local (never commit)
VITE_APP_NAME=Prixelart Docs
VITE_DEFAULT_LOCALE=en
VITE_ENABLE_BUSINESS_MODE=true
```

> Vite only exposes variables prefixed with `VITE_` to the client.

---

## 📜 Scripts

```bash
yarn dev         # Start the Vite dev server
yarn build       # Production build to ./dist
yarn preview     # Preview the production build locally
# yarn lint      # (optional) Lint codebase if configured
# yarn typecheck # (optional) Run TypeScript in noEmit mode
```

---

## 🚢 Deployment

1. Build the app: `yarn build` (outputs to `dist/`).
2. Deploy the static `dist/` folder to your host of choice (e.g., Vercel, Netlify, Cloudflare Pages, GitHub Pages, S3 + CDN).
3. Ensure your host is configured for SPA routing (all routes fallback to `index.html`).

> If using a custom domain, configure DNS and set the correct base path if the app is served from a subdirectory.

---

## 🤝 Contributing

* Use clear commit messages and conventional PR titles.
* Keep components presentational; put copy in content files.
* For new pages, update **routes**, **sidebar**, **translations**, and **search index** together.

---

## ❓ FAQ

**Why client‑side search?**  It’s instant, works offline, and avoids extra infrastructure.

**Can I add more modes than Dev/Business?**  Yes—extend `DocModeContext` and the content schema to support additional personas.

**How do I keep translations in sync?**  Treat English as the source of truth; add keys in English first, then localize.

**Where should API examples live?**  In the page’s `*.content.ts` next to the component so they localize with the rest of the copy.

---

> This repository can serve as a template for building modern, maintainable documentation portals with a great authoring experience.