# DayFlow

A JSON-driven daily planner with dependency-based task unlocking.

## Stack
- React + TypeScript + Vite
- GitHub Pages hosting
- Daily plan: `public/data/current-day.json`
- Completion state: browser local storage
- JSON refresh: every 30 seconds

## Development
```bash
npm install
npm run dev
```

## Build
```bash
npm run build
```

## GitHub Pages
The workflow in `.github/workflows/deploy.yml` builds and deploys on pushes to `main`. In repository Settings → Pages, choose **GitHub Actions** as the deployment source.

## Daily plan format
Tasks have a stable `id`, `title`, optional `description`, `category`, `priority`, `dependencies`, and `availability`. Availability types are `always`, `event`, and `dependencies`. Unlocking is calculated by the website, not manually stored in JSON.

Completion is currently device-local and is not committed to GitHub on each checkbox click.
