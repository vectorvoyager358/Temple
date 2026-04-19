# Temple donation MVP

Production-style single-page site for supporting two temple construction projects in India. Built with **Next.js (App Router)**, **Tailwind CSS v4**, and a **dictionary-based** English / Telugu i18n layer (no heavy i18n libraries).

## Getting started

```bash
npm install
npm run dev
```

Open `http://localhost:3000`. Production bundle:

```bash
npm run build
npm start
```

## Project structure

- [`app/layout.tsx`](app/layout.tsx) — fonts (Lora + Noto Sans Telugu), global providers, base metadata.
- [`app/page.tsx`](app/page.tsx) — renders the client `HomePage` shell.
- [`app/globals.css`](app/globals.css) — Tailwind v4 theme tokens (cream / saffron / gold), smooth scrolling, focus styles.
- [`lib/translations.ts`](lib/translations.ts) — all user-visible strings for `en` and `te`.
- [`lib/i18n-context.tsx`](lib/i18n-context.tsx) — `LanguageProvider`, `useLanguage()`, and `document.documentElement.lang` sync.
- [`lib/constants.ts`](lib/constants.ts) — Razorpay placeholder URL (swap for your live link).
- [`components/`](components/) — layout primitives, sections, and UI helpers.

## Razorpay

Replace `RAZORPAY_DONATION_URL` in [`lib/constants.ts`](lib/constants.ts) with your real payment link when ready.

## License

See [`LICENSE`](LICENSE).
