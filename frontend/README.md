# Ajaz Ahmed — Security Operations & Detection Portfolio

Personal engineering portfolio for **Ajaz Ahmed**, styled around a restrained Linux / Omarchy tiling-window design: `1px` grid discipline, monospace CLI panes paired with crisp project summaries, documented architecture & trust boundaries, live theme switching (`[T]`), and a quick-jump launcher (`/` or `Ctrl+K`).

## Local Development

```bash
cd frontend
npm install
npm run dev      # http://127.0.0.1:5173
```

Other scripts:
- `npm run lint` — ESLint check across `src/`
- `npm run build` — Production build to `frontend/dist/`
- `npm run preview` — Preview built bundle locally

## Content Editing (`frontend/src/data/`)

All portfolio copy and entries live in one place:
- `src/data/profile.js` — Hero title, `fastfetch` sysinfo card, education, contact links
- `src/data/projects.js` — Flagship projects (pipelines, verified CLI commands, boundaries) & secondary cards
- `src/data/notes.js` — Condensed incident triage and host hardening logs
- `src/data/skills.js` — 4-column operational stack matrix
- `src/data/themes.js` — Live themes (`obsidian`, `tokyo`, `amber`, `paper`) synced with `src/index.css`

## GitHub Pages Deployment (Option A: `https://ajazahmed11.github.io`)

This repository includes `.github/workflows/deploy.yml` configured with `base: "/"` in `frontend/vite.config.js`:

1. Rename or host this GitHub repository as **`ajazahmed11.github.io`** (`<username>.github.io`).
2. In the GitHub repository settings, go to **Settings → Pages → Source** and select **GitHub Actions**.
3. Push to `main` — GitHub Actions installs, lints, builds `frontend/dist/`, and publishes automatically.
