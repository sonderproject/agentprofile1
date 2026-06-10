# agent-template-1

A single-page, conversion-focused real estate agent landing page template built
with **Next.js 14 (App Router)**, **TypeScript**, and **Tailwind CSS**.

This is a **reusable client template**: every piece of agent-specific content is
pulled from one file — [`/config/agent.ts`](./config/agent.ts). To launch a new
client site, edit that one file and drop their images into `/public`. No
component or page edits required.

## Quick start

```bash
npm install
npm run dev      # http://localhost:3000
```

```bash
npm run build && npm run start   # production
```

## Setting up a new client

1. Open [`/config/agent.ts`](./config/agent.ts) — the file header documents
   every field.
2. Edit contact info, brand color, copy, listings, and testimonials.
3. Drop real images in `/public` (headshot `800×1000`, listings `800×600`).
   Until you do, exact-sized gray placeholders are shown automatically so you
   know what to hand off. Adding a real file requires **no code change**.

## Page sections

Hero (with the single primary CTA) → Trust bar → Featured listings → About →
Testimonials → Lead capture form → Footer. Every CTA on the page points to the
one conversion goal: the lead form.

## Lead form

The form posts to [`/app/api/lead/route.ts`](./app/api/lead/route.ts), which
currently validates and `console.log`s the submission, then returns success.
Replace the `TODO(client)` block with your CRM / email integration.

## Performance & accessibility notes

- `next/image` for all real images, `next/font` (Inter) for fonts.
- No carousel or animation libraries — scroll reveals are pure CSS and respect
  `prefers-reduced-motion`. First Load JS is ~94 kB.
- Inline SVG icons (no icon library), mobile-first layout, persistent
  click-to-call on mobile. Built to score 90+ on mobile Lighthouse.
