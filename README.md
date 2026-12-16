# FitTrack — Multi-user GitHub Pages + Supabase

FitTrack is a static PWA hosted on GitHub Pages. Supabase provides shared email/password authentication and a private database row for each user. Users do **not** enter backend credentials: the app administrator configures the public Supabase client settings once in `config.js`.

## One-time administrator setup

1. Create/use the Supabase project.
2. Run the complete `supabase-setup.sql` file in **Supabase → SQL Editor**. This creates the per-user data table and Row Level Security policies.
3. Open `config.js` and replace the two placeholders with the Supabase **Project URL** and public **anon / publishable key**. These are public browser-client values. **Never use the `service_role` key or any secret key.**
4. In Supabase **Authentication → URL Configuration**, set the Site URL to `https://tejsinghani-mohit.github.io/fittrack/` and add that URL (and its auth callback path if needed) to Redirect URLs.
5. In **Authentication → Providers → Email**, enable email/password sign-up. If email confirmation is enabled, configure custom SMTP for reliable delivery to ordinary users.
6. Commit the contents of this folder to the root of the GitHub repository and deploy via GitHub Pages.

## User experience

- Anyone can create their own account from the same sign-up screen.
- Users sign in on desktop or mobile with the same email/password; no per-device Supabase setup is required.
- Supabase Auth manages credentials. FitTrack stores only the username in auth metadata, not the password.
- `fittrack_data` is protected by RLS so each authenticated user can read/write only their own row.
- Browser local storage is an offline cache. Cloud data is associated with the signed-in account.

## Existing users and data

Existing accounts remain in Supabase. Existing device-only data remains in that browser's local storage. On first login, FitTrack offers the existing migration choice when a cloud record already exists; export a backup before switching devices or replacing data.

## Email delivery

Supabase's default email sender is intended for testing and has restrictive sending limits. Configure a custom SMTP provider before opening registration to the public.

## Security

The public anon/publishable key is expected in frontend code; RLS is the security boundary. Never embed a service-role/secret key. Keep Supabase Auth protections enabled, use strong passwords, and review RLS policies before public launch. Progress photos remain device-local in this version.


### Exercise image update (v9)
Exercise thumbnails now use exercise-specific search terms rather than one shared stock image. They are loaded from LoremFlickr, so an internet connection is required for thumbnails and image relevance can vary by search result.
