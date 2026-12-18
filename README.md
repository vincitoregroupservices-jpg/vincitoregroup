This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://github.com/vercel/next.js/tree/canary/packages/create-next-app).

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

You can start editing the page by modifying `app/page.js`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## Admin panel

A secured admin panel lives at **`/admin`** for managing **Projects** and **Team Members**.

- **Auth:** NextAuth (Auth.js v5) credentials login, JWT sessions (8h). Admin users live in the `admin_users` table with bcrypt-hashed passwords. Routes are protected by `src/proxy.js` *and* re-checked server-side in every admin page and API route.
- **Database:** Neon Postgres via Drizzle ORM (`src/db/schema.js`).
- **Media:** Cloudinary. The browser uploads directly to Cloudinary using a signature from `/api/admin/upload-signature` (admin-only). Images go up as images; PDFs (brochures) as raw files. Replaced/deleted media is removed from Cloudinary automatically.

### First-time setup

1. Copy `.env.example` to `.env.local` and fill in `DATABASE_URL`, `AUTH_SECRET` (`npx auth secret`), and the `CLOUDINARY_*` keys.
2. Create the tables: `npm run db:push`
3. Import the existing projects and team: `npm run db:seed`
4. Create your admin login: `npm run admin:create -- you@example.com "a-long-password" "Your Name"`
5. Run the site and open `http://localhost:3000/admin`.

On Vercel, add the same env vars in Project → Settings → Environment Variables.

If `DATABASE_URL` is not set, the public site falls back to the bundled data in `src/data/projectData.js`, `src/lib/projectsData.js` and `public/teamMembers.js` (the admin panel needs the database).
