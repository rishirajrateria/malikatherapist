# Mindshift, Counselling & Well-being

One-page website for Malika Vasudeva, with a booking calendar and admin panel. Next.js, TypeScript and Postgres.

| Address | What it is |
|---|---|
| `/` | The whole public site, including booking |
| `/admin` | Dashboard, leads, calendar, photos, settings |

## Run it

```bash
npm install
cp .env.example .env.local   # then fill it in
npm run dev
```

The page works without a database: the forms then ask visitors to call or WhatsApp. Tables are created on the first request once `DATABASE_URL` is set.

## Put it live on Vercel

1. Import this repository at vercel.com/new.
2. In the project, open Storage and add Neon Postgres. This sets `DATABASE_URL`.
3. Add `ADMIN_PASSWORD`, `SESSION_SECRET` and `NEXT_PUBLIC_SITE_URL`. See `.env.example`.
4. Deploy, then connect the domain.

Keep preview deployments on a separate database, or test bookings will reach the real calendar.

## Wording rules

Use "Counselling & Well-being". Do not use "Counselling and Mental Health" or "Online Therapist".

## Where things are

- `src/app/(site)/page.tsx`: the page text
- `src/content/`: services and Gorakhpur localities
- `src/lib/defaults.ts`: launch values (phone, address, fees, hours). Admin > Settings overrides them.
