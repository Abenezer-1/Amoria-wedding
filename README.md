<<<<<<< HEAD
# AMORIA — Multi-Wedding Digital Invitation Platform

A production-ready, multi-tenant digital wedding invitation platform built with **React 19**, **TypeScript**, **Vite**, **Tailwind CSS**, **Framer Motion**, and **Supabase** (PostgreSQL, Auth, Storage, and Row Level Security).

One centralized administrator dashboard manages unlimited independent weddings, each published to its own unique public URL (`/w/:slug`).

---

## Key Features

- **Multi-Wedding Architecture**: Manage unlimited weddings from `/admin`, each strictly isolated by `wedding_id` and `admin_id` with PostgreSQL Row Level Security.
- **Guided 7-Section Wedding Studio**:
  1. Couple Information (names, descriptions, love story, verse/quote, family names, custom messages)
  2. Date & Time (local timezone support including `Africa/Addis_Ababa`, custom date formatting)
  3. Event Locations (ceremony, reception, after-party with Google Maps links and coordinates)
  4. Photo Management (client-side canvas image optimization, Supabase Storage uploads, primary cover selection, reordering, captions)
  5. Background Music (MP3 upload, predefined classical tracks, custom audio URL, volume & loop configuration)
  6. Design & Themes (4 distinct themes: *Classic Royal Wedding*, *Modern Minimalist*, *Romantic Floral*, *Luxury Dark* + custom colors, fonts, buttons, and ornaments)
  7. Settings & SEO (slug availability check, module toggles, expiration date, SEO/OG metadata)
- **Live Unsaved Preview & Draft/Publish Lifecycle**: Preview invitations in real time before publishing, save drafts, duplicate weddings (without copying slugs or RSVPs), and publish/unpublish anytime.
- **Premium Public Invitation (`/w/:slug`)**:
  - Animated envelope opening card that unlocks background music on user gesture
  - Parallax-inspired hero & couple profile cards
  - Live timezone-accurate countdown (`Months | Days | Hours | Minutes | Seconds`) handling leap years and varying month lengths
  - Responsive masonry photo gallery with keyboard-navigable lightbox
  - Vertical schedule timeline + embedded Google Maps & "Get Directions" links
  - Floating music player with Play/Pause, Mute/Unmute, session preference memory, and graceful fallback
  - Private RSVP submission with honeypot & cooldown protection
- **RSVP Management & CSV Export**: Admin dashboard metrics, searchable guest list, and formula-safe CSV export.
- **WhatsApp & Web Share Integration**: One-click invitation link copy, prefilled WhatsApp sharing, and native Web Share API fallback.

---

## Project Structure

```text
src/
  components/
    admin/           # StatCard, StatusBadge, ShareModal
    common/          # ProtectedRoute, ConfirmDialog, LoadingSkeleton, SupabaseConfigBanner
    forms/           # 7-section WeddingWizardForm and section subforms
    invitation/      # Public invitation sections (OpeningEnvelope, Countdown, Gallery, Schedule/Map, MusicPlayer, RSVP)
  context/           # AuthContext, ToastContext
  hooks/             # useCountdown, useDocumentMeta
  layouts/           # AdminLayout, PublicLayout
  pages/
    admin/           # AdminLoginPage, AdminDashboardPage, WeddingEditorPage, WeddingPreviewPage, RsvpManagementPage
    public/          # HomePage, PublicInvitationPage, NotFoundPage
  schemas/           # Zod validation schemas
  services/          # Supabase client + weddingService, photoService, musicService, rsvpService
  styles/            # Tailwind CSS & typography classes
  types/             # TypeScript domain interfaces
  utils/             # Theme presets, timezone countdown math, image optimization, CSV export, sharing
supabase/
  migrations/
    001_initial_schema.sql
    002_rls_policies.sql
    003_storage_setup.sql
  seed.sql           # Optional demo wedding seed script
```

---

## Local Development Setup

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment Variables

Copy `.env.example` to `.env` and fill in your Supabase project credentials:

```bash
cp .env.example .env
```

```env
VITE_SUPABASE_URL=https://your-project-ref.supabase.co
VITE_SUPABASE_ANON_KEY=your-supabase-anon-public-key
VITE_APP_URL=http://localhost:5173
```

> **Security Note**: Never place a Supabase `service_role` key in frontend environment variables or source files.

### 3. Run the App

```bash
npm run dev
```

---

## Supabase Database & Security Setup

### 1. Run SQL Migrations

Open the **SQL Editor** in your Supabase Dashboard (or use the Supabase CLI) and execute the migrations in order:

1. [`supabase/migrations/001_initial_schema.sql`](supabase/migrations/001_initial_schema.sql) — Creates all 7 tables (`invitation_templates`, `weddings`, `wedding_photos`, `wedding_events`, `wedding_music`, `wedding_rsvps`, `wedding_page_views`), indexes, constraints, triggers, and seeds the 4 built-in themes.
2. [`supabase/migrations/002_rls_policies.sql`](supabase/migrations/002_rls_policies.sql) — Enables Row Level Security across all tables, isolates each admin's weddings, restricts public reads to published non-expired weddings, and locks down `wedding_rsvps` so public guests can submit but never read other guests' responses.
3. [`supabase/migrations/003_storage_setup.sql`](supabase/migrations/003_storage_setup.sql) — Creates the `wedding-media` Storage bucket and scopes write/delete policies to `{auth.uid()}/...`.

### 2. Provision Administrator Accounts Securely

This platform intentionally provides **no public admin registration**.

1. In Supabase Dashboard, go to **Authentication → Providers → Email**.
2. **Disable** "Allow new users to sign up" (or disable public signups under **Authentication → Settings**) so external visitors cannot self-register as administrators.
3. Go to **Authentication → Users → Add user → Create new user** to provision your administrator email & password.
4. Sign in at `/admin/login`.

### 3. Optional Demo Seed Data

After creating at least one administrator user in Supabase Auth, you may optionally run [`supabase/seed.sql`](supabase/seed.sql) in the SQL Editor to populate two sample published weddings (`/w/abebe-and-almaz` and `/w/dawit-and-hana`).

---

## Production Deployment

This application uses client-side routing (`/admin`, `/w/:slug`). Hosting platforms must rewrite all routes to `/index.html` so refreshing `/w/abebe-and-almaz` never returns a 404.

Configuration files are already included:
- **Vercel**: [`vercel.json`](vercel.json)
- **Netlify**: [`netlify.toml`](netlify.toml) & [`public/_redirects`](public/_redirects)

### Build for Production

```bash
npm run build
```

Set `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`, and `VITE_APP_URL` in your hosting provider's environment variables before deploying.
=======
# Amoria-wedding
>>>>>>> 37a49ef1c93f6da8eecad8451e2b112a8b502806
