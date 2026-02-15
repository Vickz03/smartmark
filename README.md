# SmartMark - Smart Bookmark App

A production-ready bookmark management application built with **Next.js 14**, **Supabase**, and **Tailwind CSS**.

## ✨ Features
- **Google OAuth**: Fast and secure authentication.
- **Real-time Sync**: Bookmarks update instantly across all open tabs.
- **Row Level Security (RLS)**: Your bookmarks are private and secure.
- **Modern UI**: Clean, responsive, and aesthetic design using Tailwind CSS.
- **SSR Support**: Fast initial page loads with Next.js App Router.

## 🚀 Tech Stack
- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Database**: Supabase (Postgres)
- **Auth**: Supabase Auth
- **Realtime**: Supabase Realtime
- **Styling**: Tailwind CSS
- **Icons**: Lucide React

---

## 🛠️ Step-by-Step Local Setup

### 1. Clone & Install
```bash
git clone <your-repo-ur>
cd BookMark
npm install
```

### 2. Supabase Setup
1. Create a new project on [Supabase.com](https://supabase.com).
2. Go to **SQL Editor** and run the contents of `database.sql` to setup your tables and RLS policies.
3. Enabling Realtime:
   - Go to **Database > Replication**.
   - Ensure the `supabase_realtime` publication includes the `bookmarks` table (already in `database.sql`).
4. Enabling Google Auth:
   - Go to **Authentication > Providers > Google**.
   - Follow the instructions to get your Client ID and Client Secret from [Google Cloud Console](https://console.cloud.google.com/).
   - Add the Redirect URL provided by Supabase back to Google's "Authorized redirect URIs".

### 3. Environment Variables
1. Rename `.env.example` to `.env.local`.
2. Fill in your `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` from **Project Settings > API**.

### 4. Run Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) to see the app.

---

## 🌎 Deployment to Vercel

1. Push your code to a GitHub repository.
2. Connect your repository to [Vercel](https://vercel.com).
3. Add the following environment variables in Vercel:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
4. Update the **Redirect URLs** in Supabase and Google:
   - In Supabase Auth: Add `https://your-vercel-domain.vercel.app/auth/callback` to the Allow List.
   - In Google Cloud Console: Add the same URL to Authorized redirect URIs.

---

## ⚠️ Common Errors & Fixes

- **"RLS Permission Denied"**: Make sure you ran the `database.sql` script. Ensure `user_id` is passed correctly when inserting.
- **"Auth Redirect Mismatch"**: Ensure the `redirectTo` URL in `login/page.tsx` matches the one configured in Supabase and Google.
- **"Realtime Not Working"**: Verify that the `bookmarks` table is added to the `supabase_realtime` publication in the Supabase Dashboard.
- **"Cookie Error on Server"**: If you see `setAll` errors in logs, it's usually fine as long as the middleware is handling the session refresh correctly.

---

## 📂 Folder Structure
```text
BookMark/
├── app/                  # Next.js App Router
│   ├── (auth)/login/     # Login Page
│   ├── auth/callback/    # OAuth Callback Handler
│   ├── dashboard/        # Main App View
│   └── layout.tsx        # Root Layout
├── components/           # UI Components
├── types/                # TS Interfaces
├── utils/                # Utility logic
│   └── supabase/         # Supabase client factory (SSR)
├── database.sql          # SQL setup script
└── middleware.ts         # Session handling & protection
```
