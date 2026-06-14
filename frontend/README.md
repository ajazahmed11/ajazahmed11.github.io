# AJAZ — Security Engineering Portfolio

A single-page portfolio site for **Ajaz Ahmed**, focused on security engineering, Linux, and forensics. Built with React and Vite, styled with Tailwind CSS, and driven by a central data file so content stays easy to update.

## Features

- **Single-page layout** — About, Work, Skills, and Contact sections with in-page navigation
- **Dark / light theme** — Toggle with system preference fallback and persisted choice
- **Terminal-inspired UI** — Status bar, monospace accents, and scroll-reveal animations
- **Data-driven content** — Projects, skills, and contact links live in one config file

## Tech Stack

- [React 19](https://react.dev/)
- [Vite 8](https://vite.dev/)
- [Tailwind CSS 4](https://tailwindcss.com/)
- [ESLint](https://eslint.org/)

## Prerequisites

- [Node.js](https://nodejs.org/) **18+** (20 LTS recommended)
- npm (included with Node.js)

## Installation

1. **Clone the repository** (or download the project) and open the frontend folder:

   ```bash
   cd frontend
   ```

2. **Install dependencies**:

   ```bash
   npm install
   ```

3. **Start the development server**:

   ```bash
   npm run dev
   ```

4. Open the URL shown in the terminal (usually `http://localhost:5173`).

## Available Scripts

| Command           | Description                          |
| ----------------- | ------------------------------------ |
| `npm run dev`     | Start dev server with hot reload     |
| `npm run build`   | Build for production (`dist/`)     |
| `npm run preview` | Preview the production build locally |
| `npm run lint`    | Run ESLint across the project        |

### Production build

```bash
npm run build
npm run preview
```

The `dist/` folder contains static files you can deploy to any static host (Netlify, Vercel, GitHub Pages, etc.).

## Project Structure

```
frontend/
├── index.html              # HTML shell, fonts, theme bootstrap
├── src/
│   ├── main.jsx            # App entry point
│   ├── App.jsx             # Root component
│   ├── index.css           # Global styles & Tailwind
│   ├── data/
│   │   └── portfolio.js    # Site copy, projects, skills, links
│   ├── pages/
│   │   ├── PortfolioPage.jsx
│   │   └── sections/       # About, Work, Skills, Contact
│   ├── components/         # Hero, Footer, cards, theme toggle, etc.
│   └── context/
│       └── ThemeProvider.jsx
└── vite.config.js
```

## Customization

Most visible content is defined in `src/data/portfolio.js`:

- **Site meta** — title, name, navigation links
- **Hero & about** — headline and bio text
- **Projects** — work section entries (title, description, links)
- **Skills** — grouped skill tags
- **Contact** — email, GitHub, LinkedIn

Update that file, save, and the site reflects your changes immediately in dev mode.

## License

Private project. All rights reserved unless otherwise noted.
