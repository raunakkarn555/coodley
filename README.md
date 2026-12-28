<div align="center">

# Coodley

**India's free, honest Full Stack + DSA learning platform.**
No paywall on lessons. No fake guarantees.

![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)
![Firebase](https://img.shields.io/badge/Firebase-Auth%20%2B%20Firestore-FFCA28?logo=firebase&logoColor=black)
![Netlify](https://img.shields.io/badge/Netlify-Functions-00C7B7?logo=netlify&logoColor=white)
![Node](https://img.shields.io/badge/Node-22-339933?logo=nodedotjs&logoColor=white)

[Quick start](#quick-start) · [Deploy](#deploy-on-netlify) · [Developer docs](docs/DEVELOPMENT.md)

</div>

---

## Highlights

- **35 courses, 17 units, 2,200+ topics**: Full Stack, DSA, Python, OOP, Gen AI and RAG, DevOps and Cloud, Data Analytics, English and more.
- **Progress Tracker** and My courses, with enroll and leave confirmation.
- **Cloud plan** (Cashfree): sync across devices and course completion certificates.
- **Admin panel**: content, blog, ebooks, users, inbox and analytics.
- **SEO friendly**: public pages are pre-rendered to static HTML.

## Tech stack

| Layer | Tools |
|---|---|
| Frontend | React 18, React Router, Vite, vite-react-ssg, plain CSS |
| Backend | Netlify Functions, firebase-admin |
| Auth and data | Firebase Authentication, Firestore |
| Services | Cashfree, Resend, Cloudflare Turnstile and Workers AI |

## Quick start

Requires **Node.js 22 or newer**.

```bash
npm ci
cp .env.example .env     # fill in your values
npm run dev              # React site only
```

Login, payment and admin need the functions too:

```bash
npm i -g netlify-cli
npm run dev:full         # http://localhost:8888
```

## Scripts

| Command | What it does |
|---|---|
| `npm run build` | Production build into `dist/` |
| `npm run study` | Regenerate reading pages and syllabus |
| `npm run lint` | Lint the code |
| `npm run test:rules` | Firestore rules tests (needs the emulator) |
| `npm run make-owner -- you@example.com` | Create the first owner |

## Environment variables

See [`.env.example`](.env.example) for the full list. Never commit `.env`.

| Group | Keys |
|---|---|
| Firebase (browser) | `VITE_FIREBASE_API_KEY`, `VITE_FIREBASE_AUTH_DOMAIN`, `VITE_FIREBASE_PROJECT_ID`, `VITE_FIREBASE_APP_ID` |
| Firebase (server) | `FIREBASE_PROJECT_ID`, `FIREBASE_CLIENT_EMAIL`, `FIREBASE_PRIVATE_KEY` |
| Site | `IP_HASH_SALT`, `AWS_LAMBDA_JS_RUNTIME=nodejs22.x` |
| Payments | `CASHFREE_APP_ID`, `CASHFREE_SECRET_KEY`, `CASHFREE_ENV`, `VITE_CASHFREE_MODE`, `CLOUD_PLAN_PRICE_INR`, `VITE_CLOUD_PLAN_PRICE_INR`, `VITE_CLOUD_PLAN_REGULAR_PRICE_INR`, `CLOUD_PLAN_DAYS` |
| Email and spam check | `RESEND_API_KEY`, `EMAIL_FROM`, `EMAIL_NOTIFY_TO`, `VITE_TURNSTILE_SITE_KEY`, `TURNSTILE_SECRET_KEY` |
| Optional | `CF_ACCOUNT_ID`, `CF_AI_TOKEN`, `CF_AI_MODEL`, `AI_DAILY_LIMIT`, `NETLIFY_BUILD_HOOK_URL` |

> Set `VITE_CLOUD_PLAN_REGULAR_PRICE_INR` only to a price you really charge. Use `0` to hide the struck-through price.

## Deploy on Netlify

1. Push this repository to GitHub.
2. In Netlify, choose **Add new project → Import an existing project**.
3. Build settings come from `netlify.toml` (`npm run build`, publish `dist`).
4. Add the environment variables above, then deploy. Leave `SITE_URL` and `VITE_SITE_URL` unset: the build uses your Netlify address, and your custom domain once it is the primary one.
5. Deploy Firestore rules and indexes separately:

```bash
npx firebase-tools deploy --only firestore:rules,firestore:indexes --project YOUR_PROJECT_ID
```

6. Add your domain in Firebase **Authorized domains**.
7. Set the Cashfree webhook to `https://<domain>/.netlify/functions/cashfree-webhook`.

> Drag-and-drop upload does not run the Netlify Functions. Deploy through Git or the Netlify CLI.

## Project structure

```
src/                 React app (pages, components, config, styles)
netlify/functions/   Server-side API
public/              Static files, Progress Tracker, reading pages
scripts/             Build steps and content generators
tests/               Firestore rules tests
docs/                Developer documentation
```

## More documentation

- [Developer guide](docs/DEVELOPMENT.md)
- [Security testing checklist](SECURITY_TESTING.md)
- [SEO audit](SEO_AUDIT.md)
