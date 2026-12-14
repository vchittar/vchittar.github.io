# vchittar.github.io

Personal website — live at **https://vchittar.github.io**.

Built with Next.js (static export) and Tailwind CSS, deployed to GitHub Pages by
`.github/workflows/nextjs.yml` on every push to `master`.

## Editing content

All text, skills, and projects live in [`src/data/site.ts`](src/data/site.ts).
Projects marked `private: true` show a "private repo" tag instead of a link.

## Local development

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # static site written to ./out
```
