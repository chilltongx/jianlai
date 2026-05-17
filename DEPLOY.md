# Deployment

This project is a React + Vite static site. The production output directory is `dist`.

## Vercel

1. Push this repository to GitHub.
2. Create a new Vercel project from the repository.
3. Keep the default Vite settings:
   - Build Command: `npm run build`
   - Output Directory: `dist`
4. `vercel.json` is configured for SPA fallback, so character and event detail routes can be refreshed directly.

## Netlify

1. Push this repository to GitHub.
2. Create a new Netlify site from the repository.
3. Use these settings:
   - Build command: `npm run build`
   - Publish directory: `dist`
4. `netlify.toml` is configured for SPA fallback.

## Manual Static Hosting

```bash
npm install
npm run build
```

Upload the generated `dist` directory to any static hosting service.

## Local Production Preview

```bash
npm run build
npm run preview
```
