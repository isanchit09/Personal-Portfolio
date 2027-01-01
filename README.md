# Personal portfolio

React portfolio application built with Vite and Tailwind CSS.

## Development

```sh
npm install
npm run dev
npm test
```

## Project structure

```text
src/
  assets/      Static images and other imported assets
  components/  Reusable interface components
  data/        Editable portfolio content
  hooks/       Shared React hooks and theme context
  sections/    Page-level portfolio sections
  styles/      Additional stylesheets and design tokens
  App.jsx      Application composition
  index.css    Tailwind import and global styles
  main.jsx     React application entry point
```

Update the provided portfolio details in `src/data/portfolio.js`. Unprovided details use clearly labelled prompts or empty lists; no project or career claims have been added.

The hero, about, projects, skills, education, certifications, experience, and contact sections are composed in `src/App.jsx`. Replace the clearly marked starter project in `portfolioData.projects` with your own details; each project accepts `title`, `description`, `technologies`, `image`, `imageAlt`, `githubUrl`, and `liveDemoUrl`. Skills are strings; each experience entry uses `title`, `organization`, `period`, `description`, and an optional `location`. Education entries use `qualification`, `institution`, `period`, and optional `field` and `description` values. Certification entries use `name`, `issuer`, and optional `date` and `credentialUrl` values. Social links use `label` and `url`.

Place a profile image or project screenshots in `public/` and set their paths in `profilePhoto` and the project `image` fields. A resume download button appears automatically when `resumeUrl` is set to a valid file path.

The contact form sends messages through the Vercel serverless endpoint in `api/contact.js` using Resend. Set these environment variables in Vercel project settings:

- `RESEND_API_KEY`: Resend API key; keep it server-side and never commit it.
- `CONTACT_TO_EMAIL`: inbox that should receive portfolio messages.
- `CONTACT_FROM_EMAIL`: sender address on a domain verified with Resend, for example `Portfolio <contact@your-verified-domain.com>`.

For local serverless development, copy `.env.example` to `.env.local` and run the project with the Vercel CLI (`vercel dev`). `npm run dev` starts only Vite, so its contact endpoint is unavailable. Set the same variables in Vercel before deploying; without them the endpoint returns a configuration error and the form shows a direct email fallback.

Run `npm test` for the contact validation and delivery tests. A resume download button appears automatically when `resumeUrl` in `src/data/portfolio.js` points to a file in `public/`.

## Design system

The Cloud White + Royal Blue light palette, matching Midnight Navy dark palette, typography, focus treatment, shared card styles, and reduced-motion behavior are defined in `src/index.css`. The header theme toggle uses the shared `useTheme` hook and context. First visits start in light mode; an explicitly saved selection is restored from local storage. An early script in `index.html` applies the stored preference before the app loads to prevent a flash of the wrong theme.

`ScrollReveal.jsx` adds one-time viewport entrance transitions using `IntersectionObserver`; the header tracks the active section, and `ScrollEffects.jsx` provides scroll progress and a floating back-to-top button. Project filters are generated from real project technology tags when there are multiple projects. Animations are disabled or simplified when the visitor requests reduced motion.

Shared UI building blocks live in `src/components/`:

- `Container.jsx` provides consistent responsive page gutters.
- `Button.jsx` provides primary and secondary action styles.
- `ProjectCard.jsx` displays project details and optional external links.
- `SkillCard.jsx` displays categorized technology cards.
- `SocialLinks.jsx` renders configured social profiles consistently.
- `ScrollReveal.jsx` reveals content as it enters the viewport.
- `ScrollEffects.jsx` shows page progress and a floating back-to-top control.
- `SiteHeader.jsx` provides accessible desktop and mobile navigation.
- `ThemeToggle.jsx` switches between dark and light color modes.
- `SiteFooter.jsx` provides the site footer and back-to-top link.

Edit section labels and anchor targets in `src/data/navigation.js`.
