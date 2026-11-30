# Alexander Arslan's portfolio

An interactive fold portfolio built with Next.js. Scrolling opens the cover, reveals selected projects and personal photos, and folds the sheet closed at the end.

## Development

Use Node.js 20.9 or newer.

```bash
npm ci
npm run dev
```

## Checks

```bash
npm run lint
npm run build
npm audit
```

## Content

- `site.config.ts` holds copy, links, project entries, and photo metadata.
- `public/` holds the project screenshots, photos, portrait, and `alexander-arslan-resume.pdf`.
- `styles/` holds the fold layout and animation styling.

## Deployment

Pushing to `main` builds the static export and deploys it to GitHub Pages using `.github/workflows/deploy-pages.yml`. The project is served at `https://alexarslan.github.io/alexander-arslan-portfolio/`.
