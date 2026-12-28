# Changes and setup notes

## Coodley Orbit (paid plan)
- Internal ids are unchanged (`plan: 'cloud'`, `isCloud`, `/cloud-sync/`), so existing members and links keep working.
- Netlify env: `CLOUD_PLAN_PRICE_INR=39` (server, the amount charged) and `VITE_CLOUD_PLAN_PRICE_INR=39` (display). Keep them equal.
- `VITE_CLOUD_PLAN_REGULAR_PRICE_INR` (default 299) is the struck-through monthly price. Set `0` to hide it. Show it only if that price is genuine.
- Orders store `months` and `days`. 12 months = 365 days.
- Deploy the site and the Netlify functions together, then make one Cashfree sandbox payment for 2 or more months.

## Card components
- `src/components/ui/course-card.jsx`: two-face card with fanned sheets.
- `src/components/ui/card-fan-carousel.jsx`: featured courses fan (uses `gsap`).
- They are JSX + plain CSS ports of the two supplied TSX designs, to match this project.

## If you later want TypeScript, Tailwind and shadcn
Not installed: Tailwind's base reset can change the current design, so try it on a branch.
1. `npm i -D typescript @types/react @types/react-dom`, then add a `tsconfig.json` with `"allowJs": true` and the `@/*` -> `src/*` path alias (also add the alias in `vite.config.js`).
2. `npm i tailwindcss @tailwindcss/vite`, add the plugin in `vite.config.js`, and add `@import "tailwindcss";` to a CSS file.
3. `npx shadcn@latest init`, and set the components path to `src/components/ui` (already used here), so `shadcn add` writes next to your existing components.
