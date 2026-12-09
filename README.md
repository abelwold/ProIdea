# Abel Nerea | Freelance Web Development

A bilingual freelance site with service pricing, project examples, eight playable project demos, and one shared project inquiry form. The demos cover loyalty, budgeting, a personal archive, a time capsule, an asset inventory, a milestone timeline, a family tree, and a simulated private file library. The demos run entirely in the browser and do not save visitor inputs or use real customer data.

## Develop and verify

- `npm ci`
- `npm run dev` for local development
- `npm run lint`, `npm run build`, and `node scripts/check-site.mjs` before pushing
- `npm run generate-sitemap` after changing public routes

The contact form uses EmailJS. Optional deployment variables are `VITE_EMAILJS_SERVICE_ID`, `VITE_EMAILJS_TEMPLATE_ID`, and `VITE_EMAILJS_PUBLIC_KEY`. These are browser configuration values, not server secrets. Existing public configuration remains the fallback. The template receives `user_name`, `user_email`, `requested_service`, and `message`. Test with a mock before sending a real inquiry.

Vercel builds production from `main`. Review changes on a branch preview before merging. Do not put CVs, customer records, or internal project data into public assets.
