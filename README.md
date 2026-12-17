# Rainy Bhatt — portfolio

Next.js 16 (App Router), static export. No UI libraries; one stylesheet (`app/globals.css`).

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # static site in ./out — deploy to Vercel, Netlify or GitHub Pages
```

- Content (projects, jobs, toolkit, contact): `lib/content.ts`
- The "Try to break the bot" runner and its test suites: `lib/bot.ts`, `components/Runner.tsx`
- Interface panels (Cypress, Postman, JMeter, tickets…): `components/Fragments.tsx`; their figures are illustrative samples
- Photographs and the footer clip: `public/media/`, with sources and licences in `public/media/credits.json` (credited in the footer)
- CV download: `public/Rainy_Bhatt_CV.pdf`
