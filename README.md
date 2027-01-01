# Mohamed Ayari's portfolio

A one-page portfolio with a page for each project. Dark and light themes.

Built with React, TypeScript, Vite and Tailwind CSS.

## Run it

```bash
npm install
npm run dev
```

Other commands: `npm run build` (type check and production build in `dist/`), `npm run preview` (serve that build), `npm run lint`.

## Change the content

Everything shown on the site is in `src/content/`. No component needs to change.

| File | What it holds |
| --- | --- |
| `profile.ts` | Name, role, about text, email, social links, phone, resume |
| `projects.ts` | The projects and their pages |
| `skills.ts` | The skill groups |
| `experience.ts` | Jobs, internships and education |

- **Experience and Education** are hidden until `experience.ts` has an entry. There is an example in the file.
- **Resume:** put the PDF in `public/` and set `resumeUrl` in `profile.ts`. The buttons then appear.
- **LinkedIn and phone:** set them in `profile.ts`.
- **Project pictures** go in `public/projects/<project id>/`. The first one is the cover.
- **Colours** are at the top of `src/index.css`.

## Put it online

It is a single-page app, so the host must send every address to `index.html` (Vercel and Netlify have a setting for this).
