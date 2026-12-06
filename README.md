# portfolio

Source for my personal site, [tomca.be](https://tomca.be).

Built with Next.js (App Router) and TypeScript. Styling with Tailwind CSS v4,
motion with Motion, and a few WebGL pieces with Three.js.

## Stack

- Next.js 15 / React 19
- TypeScript
- Tailwind CSS v4
- Three.js (signature shaders in `/lab`)
- Motion

## Running locally

```bash
npm install
npm run dev
```

The site runs at `http://localhost:3000`.

## Deploy

The site is a fully static export (`output: "export"`): `npm run build` writes
it to `out/`. It is hosted on Cloudflare Pages, project `tomca-portfolio`
(Direct Upload).

```bash
npm ci
npm run deploy    # next build, then wrangler pages deploy out
```

`deploy` needs `CLOUDFLARE_API_TOKEN` (and `CLOUDFLARE_ACCOUNT_ID`) in the
environment.

## Structure

- `app/` routes, layout, metadata
- `components/` UI, including `lab/` and `ink/` for the WebGL work
- `lib/` content
- `public/` static assets

## License

Code is under the [MIT License](LICENSE): reuse it freely, just keep the
copyright notice. A credit is appreciated.

Content is not. The text, design and images (including `public/me.jpg`) are
all rights reserved. Please do not pass the site off as your own.
