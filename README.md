# SubTrackr

Stop paying for subscriptions you forgot about. Track all your subscriptions in one place and get alerts before renewal.

## Features

- 📊 **Spending Dashboard** — See monthly and yearly totals at a glance
- ⏰ **Smart Alerts** — Get notified before any subscription renews
- 🔗 **Cancel Links** — Direct links to cancellation pages
- 🔒 **Private** — No bank linking, your data stays yours
- 💳 **All Billing Cycles** — Weekly, monthly, quarterly, yearly

## Quick Start

### 1. Clone and Install

```bash
cd subtrackr
npm install
```

### 2. Set Up Supabase

1. Create a new project at [supabase.com](https://supabase.com)
2. Go to SQL Editor and run the schema from `supabase/schema.sql`
3. Go to Authentication > Providers and enable Email and Google (optional)
4. Copy your project URL and anon key from Settings > API

### 3. Configure Environment

```bash
cp .env.local.example .env.local
```

Edit `.env.local`:
```
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
```

### 4. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Deployment

### Vercel (Recommended)

1. Push to GitHub
2. Import to [Vercel](https://vercel.com)
3. Add environment variables
4. Deploy

### Other Platforms

```bash
npm run build
npm start
```

## Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Styling:** Tailwind CSS
- **Database:** Supabase (PostgreSQL)
- **Auth:** Supabase Auth
- **Hosting:** Vercel

## Project Structure

```
src/
├── app/
│   ├── page.tsx          # Landing page
│   ├── login/            # Login page
│   ├── signup/           # Signup page
│   ├── dashboard/        # Main app
│   └── auth/callback/    # OAuth callback
├── components/
│   └── AddSubscriptionModal.tsx
└── lib/
    ├── supabase/         # Supabase clients
    ├── types.ts          # TypeScript types
    └── utils.ts          # Helper functions
```

## Adding Email Alerts (Optional)

For renewal alerts, you'll need:

1. A cron service (Vercel Cron, Supabase Edge Functions, or external)
2. Email service (Resend, SendGrid, etc.)

Example cron endpoint in `src/app/api/cron/check-renewals/route.ts`:

```typescript
// Hit this endpoint daily to send renewal alerts
// Query the `upcoming_renewals` view from schema.sql
```

## License

MIT
