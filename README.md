# RME Society Website

Website for RME Samudai Bal Vikas Society, built with Next.js, React, and TypeScript.

## Getting started

Requirements: Node.js and npm.

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the local development server |
| `npm run build` | Create a production build |
| `npm start` | Run the production build |
| `npm run typecheck` | Check TypeScript types |

## Project structure

```text
app/                  Next.js App Router, layout, and global styles
components/           Site layout, pages, and reusable UI
content/site-data.ts  Organisation, programme, and navigation content
public/               Static images, fonts, and brand assets
```

Most page routes are rendered through the catch-all route in `app/[[...slug]]/page.tsx`; available routes and programme content are maintained in `content/site-data.ts`.

## Configuration

The site uses `https://www.rmesociety.com` as its default metadata URL. Set `NEXT_PUBLIC_SITE_URL` in your local environment to override it when needed.
