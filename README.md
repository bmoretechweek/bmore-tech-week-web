This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
# bmore-tech-week
# bmore-tech-week
# bmore-tech-week-web
# bmore-tech-week-web
# bmore-tech-week-web
# bmore-tech-week-web
# bmore-tech-week-web

## Event host requests

The Book a hosting call links on /partners open the Google Calendar schedule in components/HostBooking.tsx. Keep HOSTING_OPEN=false while using booking links only. The following setup is for the optional application API.

1. Run scripts/hosting.sql once in Supabase even if the legacy host_requests table exists. Existing reservations stay in that table. Review those separately before scheduling.
2. Configure NEXT_PUBLIC_SUPABASE_URL and server-only SUPABASE_SERVICE_ROLE_KEY. Test a submission in staging with HOSTING_OPEN=true before enabling production.
3. Review private host_applications records in Supabase. Tier 0 is Community Host, 1 is Event Host, and 2 is Featured Event Partner. Check registration plans and approve the topic and format before arranging the schedule, duration and payment manually.
4. When approving or confirming a featured application, set featured_position to an unused number from 1 through 5 in the same update. Clear it when declining or expiring the application. Pending applications do not reserve positions.

Run `node --test scripts/hosting.test.mjs` with Node 24.

## Photography

Food and beverage section — [Coffee and pastries by S O C I A L . C U T on Unsplash](https://unsplash.com/photos/a-breakfast-tray-with-coffee-croissants-and-croissants-hlkmA5Tw3Gk).
