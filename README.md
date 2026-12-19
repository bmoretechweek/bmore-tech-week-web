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

Open /partners in development to preview package selection, event times, proposal fields, and the planning call link. Without live configuration the preview uses an empty calendar and saves nothing. Production falls back to the planning call.

1. Run scripts/hosting.sql once in the intended Supabase project. Set NEXT_PUBLIC_SUPABASE_URL and the server-only SUPABASE_SERVICE_ROLE_KEY in the deployment environment.
2. Set HOSTING_OPEN=true and restart or redeploy. Verify that /api/hosting returns open=true. Test on a staging database first with two overlapping main-room requests.
3. Review host_requests in the Supabase dashboard. Tier 0 is Workshop, 1 is Session, and 2 is Featured. The proposal column contains contact information and event details. Keep access private.
4. Pending, approved, and confirmed requests block the room. Change status to declined or expired to release a hold. Review pending requests regularly, including requests from hosts who skip the call. Holds do not expire automatically. Calendar calls are separate from room inventory. Review, follow-up, and payment collection are manual.

Event times use hourly starts April 27–28, 2027, 9 AM to 5 PM Eastern, without setup buffers. Run `node --test scripts/hosting.test.mjs` with Node 24 to check availability and form validation.

## Photography

Food and beverage section — [Coffee and pastries by S O C I A L . C U T on Unsplash](https://unsplash.com/photos/a-breakfast-tray-with-coffee-croissants-and-croissants-hlkmA5Tw3Gk).
