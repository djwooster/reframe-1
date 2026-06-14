@AGENTS.md

# reframe landing page

$149 one-time SaaS boilerplate landing page. Next.js (App Router, TS), Tailwind v4, shadcn/ui (nova preset), Framer Motion.

Brand tokens (app/globals.css): --background #ffffff, --foreground #15161a, --muted #f3f4f6, --border #e4e5e9, --accent #2e4b8f (deep navy), --accent-foreground #ffffff. Geist / Geist Mono fonts.

Style rules: all headings/nav/buttons/labels lowercase, body sentence case. Content max-width 90vw via `Container` (full-bleed only for marquee). No gradients/stock photos/emoji — UI/code-driven visuals only.

Shared primitives — reuse, don't duplicate: `components/site/container.tsx`, `components/motion/reveal.tsx`, `components/site/section-heading.tsx`, `hooks/use-count-up.ts`.

Verification: `npm run lint` + `npm run build` are the primary gates. Don't do continuous screenshot-and-verify loops — at most one visual pass at the end of a build.
