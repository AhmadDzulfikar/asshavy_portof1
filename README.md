# Portfolio of Ahmad Dzulfikar As Shavy

A desktop-style portfolio: a maple tree video background, a dock and draggable windows. Built with Next.js, TypeScript, Tailwind CSS, Motion and Zustand.

## Run

Needs Node.js 22. Version 22.18 or newer avoids an install warning.

```bash
npm install
npm run dev        # http://localhost:3000
```

Before you deploy:

```bash
npm run typecheck
npm run lint
npm run build
npm start          # serves the production build
```

## Deploy to Vercel

1. Push this folder to a GitHub repository.
2. Import the repository on vercel.com. The default settings work.
3. If you use your own domain, add the environment variable `NEXT_PUBLIC_SITE_URL`, for example `https://example.com`, and deploy again. Link previews and the canonical address use it.

`_source/` holds the original video. Git ignores it and it must not be deployed.

## Edit the content

| What | File |
|---|---|
| Name, About text, focus areas, email and links, search description | `src/content/profile.ts` |
| Experience, training, leadership, community, education, certifications | `src/content/resume.ts` |
| Skills | `src/content/skills.ts` |
| Projects | `src/content/projects.ts` |
| Achievements | `src/content/achievements.ts` |

## Add or replace an image

1. Put the file in `public/images/`, or in `public/logos/` for a logo.
2. Change one path in the content file:
   - Project: `image: "/images/projects/name.webp"`
   - Achievement: `images: ["/images/awards/name.webp"]`
   - Resume logo: `logo: "/logos/name.webp"`, a square file with a transparent background
   - Community row: `images: ["/images/community/name.webp"]`

An entry without an image shows a maple leaf placeholder. Before you add a certificate, make sure that no home address, ID number, date of birth or phone number can be read in it.

## Other settings

- `OPEN_ABOUT_ON_LOAD` in `src/components/desktop/WindowManager.tsx`: open the About window after the loader.
- `src/lib/ambientSound.ts`: volume of the wind and the chime, fades, and the time between chimes. The files are in `public/audio/`.
- `src/app/globals.css`: colors, fonts and sizes.
- `public/background/`: `scene.mp4`, its first frame `poster.jpg`, and `poster-blur.webp` for the loader.
