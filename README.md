# Nhi Pham — Developer Portfolio

[![CI](https://github.com/hoangainhipham14/PersonalPortfolio/actions/workflows/ci.yml/badge.svg)](https://github.com/hoangainhipham14/PersonalPortfolio/actions/workflows/ci.yml)

Personal portfolio site for **Nhi Pham, Technical Lead and Full Stack Developer**: an introduction, skills, work experience, featured projects with case-study pages, and a contact form.

**Live site:** _add your deployed URL here_

## Tech stack

- **TypeScript** (strict) throughout: components, tests and the typed site content
- **React 18** with **React Router 6** (home page + `/project/:slug` case studies + 404)
- **Vite** for development and production builds
- **Vitest** + **Testing Library** for tests
- **ESLint** (typescript-eslint strict type-checked, React Hooks, jsx-a11y) and **Prettier**
- **GitHub Actions** CI: lint, formatting, type check, tests and build on every push and pull request
- Hand-written CSS with design tokens (no UI framework), Font Awesome icons
- Accessible by default: semantic landmarks, skip link, keyboard focus styles, labelled form controls, reduced-motion support

## Getting started

Requires Node.js 20+.

```bash
cd my-app
npm install
npm run dev        # http://localhost:5173
```

| Command             | What it does                                                    |
| ------------------- | --------------------------------------------------------------- |
| `npm run dev`       | Start the dev server with hot reload                            |
| `npm test`          | Run the test suite once                                         |
| `npm run lint`      | Lint with ESLint                                                |
| `npm run format`    | Format all files with Prettier                                  |
| `npm run typecheck` | Type-check the project                                          |
| `npm run check`     | Everything CI runs except the build: lint, format, types, tests |
| `npm run build`     | Type-check, then build into `my-app/dist`                       |
| `npm run preview`   | Serve the production build locally                              |

## Editing content

All site content lives in [`my-app/src/data/`](my-app/src/data) — you shouldn't need to touch components to update the site.

| File            | Contents                                                         |
| --------------- | ---------------------------------------------------------------- |
| `profile.ts`    | Name, role, bio, email, GitHub/LinkedIn, resume link, form setup |
| `skills.ts`     | Skill groups shown as cards                                      |
| `experience.ts` | Work history timeline                                            |
| `projects.ts`   | Projects list, case-study content and architecture diagrams      |

The shape of each item is defined in [`src/types.ts`](my-app/src/types.ts), so a missing field or typo (for example an unknown diagram node `kind`) fails `npm run typecheck` and the build instead of breaking a page.

- **Add a project:** add an object to `projects.ts`. Its `slug` becomes the URL (`/project/<slug>`). Set `image` to an imported screenshot, or leave it `null` for a generated cover. `liveUrl` and `repoUrl` buttons only appear when filled in.
- **Resume:** place your PDF at `my-app/public/resume.pdf`.
- **Contact form:** by default it opens the visitor's email app with the message pre-filled. To receive messages directly, create a free [Formspree](https://formspree.io) form and set `formEndpoint` in `profile.ts`.

## Project structure

```
my-app/
├── index.html            # HTML entry, SEO and social meta tags
├── public/               # Static files (favicon, manifest, resume.pdf, redirects)
└── src/
    ├── data/             # Site content (edit these)
    ├── components/       # Reusable sections and UI pieces
    ├── pages/            # Route-level pages (Home, Project, NotFound)
    ├── assets/images/    # Images bundled by Vite
    ├── types.ts          # Types for the site content
    ├── App.tsx           # Layout and routes
    ├── main.tsx          # App bootstrap
    └── index.css         # Design tokens and all styles
```

## Deployment

The site is a static single-page app; deploy the `my-app` folder with build command `npm run build` and output directory `dist`.

- **Vercel:** import the repo, set the root directory to `my-app`. `vercel.json` handles client-side routes.
- **Netlify:** set base directory `my-app`, build `npm run build`, publish `dist`. `public/_redirects` handles client-side routes.
