# Portfolio website (www.sagarchaitanya.com)

Single-page React portfolio for Chaitanya Sagar. Static site, no backend.

## Stack
- React 19, Vite 8, Vitest 4 + Testing Library (jsdom)
- Bootstrap 5 / react-bootstrap, animate.css, react-multi-carousel
- `react-router-dom` is an npm alias for `react-router@8`
- Contact form posts to Web3Forms; newsletter uses Mailchimp. Keys come from
  `VITE_*` env vars (see `.env.example`). Never hardcode or commit keys.

## Commands
- `npm ci` – install
- `npm start` – dev server on http://localhost:3000
- `npm test` – Vitest, single run
- `npm run build` – production build into `build/`
- `npm run deploy` – publishes `build/` with gh-pages. Do not run this unless
  Chaitanya asks in the current session.

## Layout
- `src/App.jsx` – page composition
- `src/components/` – NavBar, Banner, Skills, Projects, ProjectCard, Contact,
  Newsletter, MailchimpForm, Footer
- `src/assets/` – images, fonts, resume PDF
- `public/` – CNAME (custom domain, keep it), manifest, robots.txt

## Rules for agents
- Work on a branch and open a pull request. Never push to `main`, never deploy.
- Before opening a PR: `npm test` and `npm run build` must both pass.
- Keep PRs small and single-purpose; say what changed and how you checked it.
- Do not change personal content (bio, resume, project descriptions, contact
  details) unless asked. Suggest such changes in the PR description instead.
- Do not delete `public/CNAME`.

## Known backlog
- Images are heavy: `protfolio.png` (~7.7 MB) and `banner-bg2.png` (~3.9 MB)
  dominate the bundle. Compress / convert to WebP, lazy-load below the fold.
- Only one smoke test exists (`src/App.test.jsx`).
- `index.html` has a generic meta description and no Open Graph tags.
- `.claude/launch.json` references a `server.js` that no longer exists.
- README is a placeholder.
