# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary: **yoga and meditation beginners**, mostly French-speaking. They are curious newcomers who don't yet have a practice. The Seranya universe draws them in, and they learn postures and practices through tutorials, encyclopedia entries and articles.

Secondary (internal): the solo maintainer, who uses the admin backoffice (`app/[locale]/admin`) to create and moderate units, classes, tutorials, posts, definitions, users and discussions.

## Product Purpose

Seranya is a yoga and meditation platform set in a narrative Buddhist/yogic fantasy universe. It exists to make starting a practice feel inviting and meaningful rather than clinical or intimidating.

Current success metric: **growing paying subscribers** (monthly subscription via Stripe). The project also supports the author's "Chef de projet web cybersécurité" certification, but subscriber growth is the stated priority.

## Positioning

The lore is a **teaching vehicle**, not decoration. Each unit and class in the universe maps to postures or practices to learn, so a beginner's progress through the world is also their progress through the practice. A generic yoga app can't truthfully claim this structure.

## Operating Context

- Public site: home, universe (`univers/units`, `univers/classes`), encyclopedia (definitions), video tutorials, articles/posts, Éveil (why yoga transforms body, mind and breath), subscription, account, contact, legal/GDPR pages.
- Member content is gated behind the subscription. Comments are attached to units, classes, posts and tutorials.
- Backoffice for full content CRUD, user management and moderation.
- French is the primary language; English is secondary (next-intl, `messages/fr.json`, `messages/en.json`).
- In production since 2026-07-05 (Vercel + Render + Neon). The final domain `seranya.fr` is not purchased yet, so the site runs on temporary URLs.

## Capabilities and Constraints

- Next.js 14 App Router, React 18, TypeScript, Tailwind CSS. Ant Design is used in the admin. Framer Motion, Axios, react-quill, recharts.
- Backend API: NestJS + Prisma/PostgreSQL, JWT auth, Cloudinary media, Stripe subscriptions + webhooks, Resend emails.
- Terminology: *univers*, *unités* (units), *classes*, *entités* (entities), *encyclopédie* / *définitions*, *tutoriels*, *articles*, *Éveil*.
- Pricing as currently shipped: monthly subscription at €5/month, covering all articles and member-exclusive resources. An "official T-shirt" is listed as *coming soon*, not available.
- `next-auth` is installed but disabled; there is no OAuth.
- GDPR obligations: cookie consent, a GDPR request form, a privacy policy separate from the legal notice.

## Brand Commitments

- Name: **Seranya**. Logo/icon variants live in `public/logos/` (`iconblack.png`, `icongreen.png`, `iconwhite.png`, `seranyaicon.png`).
- Voice (from shipped copy): calm, welcoming, a little contemplative. It talks about inner peace, serenity, and "fusing with your deeper self". The stated values are Serenity, Knowledge and Community.

## Evidence on Hand

- Real content comes from the API: units, classes, tutorials, posts, definitions. The home page shows live counts (posts, tutorials, definitions).
- Background imagery is in `public/images/backgrounds/`.
- **No testimonials, member counts, press or case studies exist.** Future work must not invent any.

## Product Principles

1. **Beginner first.** Every surface should lower the barrier to a first session. Assume no prior yoga knowledge.
2. **The lore teaches.** Universe elements must lead to practice: a unit or class should always point to something the user can learn or do.
3. **Calm over noise.** The product promises serenity, so interactions and copy should never feel pushy or frantic, even where they ask someone to subscribe.
4. **Earn the subscription honestly.** Show the real value of member content. No fabricated proof and no dark patterns.
5. **French first.** Write and check in French, then make sure English holds up.
