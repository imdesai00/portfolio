# Portfolio

Personal software-engineer portfolio, live at **https://harshdesai.in**. React + Vite + Tailwind CSS v4.

```bash
npm install
npm run dev      # local dev server
npm run build    # production build in dist/
```

## Editing content

Everything the site shows lives in `src/data/content.js`. No component changes needed.

## Résumé

`public/resume.pdf` is served at `/resume.pdf`. Replace the file to update it.

## Deployment

Docker container behind Nginx with Let's Encrypt HTTPS. Setup, publishing changes and rollback:
[`deploy/README.md`](deploy/README.md).
