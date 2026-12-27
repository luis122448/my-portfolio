# my-portfolio

Personal portfolio of Luis Calvo, DevOps & Cybersecurity Engineer. Live at **https://bbg.pe**.

> Before changing anything, read [GUIDELINES.md](GUIDELINES.md): the stack is frozen (security patches only).

## Stack

- Angular 18 with SSR + prerender (`@angular/ssr`, Express server in `server.ts`)
- Tailwind CSS 3, Flowbite, Swiper
- Docker image (`Dockerfile`) deployed to Kubernetes (`kubernetes/`) by GitLab CI (`.gitlab-ci.yml`)

## Development

```bash
npm install
npm start            # dev server at http://localhost:4200
npm run build        # production build (SSR + prerender) into dist/
npm run serve:ssr:my-portfolio   # serve the build at http://localhost:4000
```

## SEO and sharing

- Meta tags, Open Graph, Twitter card and JSON-LD live in `src/index.html`.
- Share preview image (WhatsApp, LinkedIn, etc.): `public/assets/images/og-image.jpg` (1200×630).
- Icons: `public/favicon.ico`, `public/assets/images/favicon.svg`, `apple-touch-icon.png`, `icon-192.png`, `icon-512.png`, `public/site.webmanifest`.
- `src/robots.txt` and `src/sitemap.xml`.

## Deploy

Push to `main` on GitLab (`git.bbg.pe`). The pipeline builds the image and deploys it to production.
