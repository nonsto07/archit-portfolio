# Archit Singh Bhadouriya — Portfolio

A responsive personal portfolio built with Next.js App Router, TypeScript, Tailwind CSS, GSAP, and a lightweight Canvas particle field. The Dark Sunset palette comes from the supplied reference. The site exports as static files for Vercel and Sites hosting.

## Run locally

```bash
npm install
npm run dev
```

Open the local URL shown by Next.js.

## Check and build

```bash
npm run lint
npm run typecheck
npm run build
```

The production build is written to `out/`.

## Update portfolio content

- Edit the identity, featured project, education, skills, and contribution records in `src/data/portfolio.ts`.
- Replace `public/archit-portrait.jpg` with a new portrait and update its alt text in `src/components/portfolio.tsx`.
- Keep pull request status and the technical verification note aligned with the current GitHub records.
- Adjust the Dark Sunset color tokens in `src/app/globals.css`.

## Deploy to Vercel

Import the repository into Vercel and use the Next.js framework preset. The project uses static export, so the build output is `out/`. Vercel can build the repository with its standard `npm run build` command. Set `NEXT_PUBLIC_SITE_URL` only when a canonical custom domain is configured; Vercel's deployment URL is otherwise used for metadata and the sitemap.

The portfolio does not require runtime environment variables, a server, a database, or a contact form service. The contact action uses `mailto:` and the copy button writes the email address to the clipboard.

## Accessibility and motion

The page includes a skip link, semantic sections, keyboard-operable navigation and contribution disclosures, visible focus styling, responsive layouts, and reduced-motion support. The particle field keeps scroll-driven transitions on small screens with fewer particles and a capped canvas resolution.
