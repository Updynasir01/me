# Portfolio (Next.js)

Your portfolio has been migrated to Next.js in this folder. The original Vite app remains in the parent `src/` directory as a backup.

## Stack

- **Next.js 16** (App Router, TypeScript)
- **Tailwind CSS v4**
- **Vercel Postgres** (Neon) + Drizzle ORM
- **NextAuth** (Google sign-in, admin only)
- **Vercel Blob** (project image uploads)
- **Resend** (contact form emails)

## Local development

```bash
cd portfolio
cp .env.example .env.local
npm install
npm run db:push
npm run db:seed
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) for the public site.  
Admin dashboard: [http://localhost:3000/admin](http://localhost:3000/admin)

## Environment variables

Copy `.env.example` to `.env.local` and fill in:

| Variable | Purpose |
|----------|---------|
| `POSTGRES_URL` | From Vercel Storage → Postgres |
| `AUTH_SECRET` | Run `openssl rand -base64 32` |
| `ADMIN_EMAIL` | `abdinasirisse19@gmail.com` |
| `GOOGLE_CLIENT_ID` / `GOOGLE_CLIENT_SECRET` | Google Cloud OAuth |
| `CONTACT_EMAIL` | `abdinasirisse19@gmail.com` |
| `RESEND_API_KEY` | From [resend.com](https://resend.com) |
| `BLOB_READ_WRITE_TOKEN` | From Vercel Blob storage |

## Google OAuth setup

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create OAuth 2.0 credentials (Web application)
3. Authorized redirect URI: `http://localhost:3000/api/auth/callback/google`
4. For production add: `https://your-domain.vercel.app/api/auth/callback/google`

## Deploy to Vercel

1. Push the `portfolio/` folder to GitHub (or deploy the monorepo with root directory set to `portfolio`)
2. Import project in Vercel
3. Add **Postgres** and **Blob** from Vercel Storage
4. Add all env vars from `.env.example`
5. Run `npm run db:push` and `npm run db:seed` locally once your production DB URL is ready, or use Vercel CLI

## Admin dashboard

- `/admin` — overview
- `/admin/settings` — hero, about, social links, quotes
- `/admin/projects` — CRUD + image upload
- `/admin/skills` — CRUD + icon picker
- `/admin/experience` — CRUD timeline entries

Only `abdinasirisse19@gmail.com` can sign in via Google.

## Scripts

```bash
npm run dev        # Start dev server
npm run build      # Production build
npm run db:push    # Push schema to Postgres
npm run db:seed    # Seed default portfolio data
```
