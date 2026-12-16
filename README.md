# FitTrack — GitHub Pages + Supabase Cloud Sync

FitTrack remains a static website/PWA hosted on GitHub Pages. Supabase provides email/password authentication and a private PostgreSQL JSON record for each user. New accounts store the chosen username in Supabase Auth user metadata.

## 1. Create the Supabase backend

1. Create a project at https://supabase.com/.
2. In the Supabase dashboard, open **SQL Editor → New query**.
3. Run the complete contents of `supabase-setup.sql`.
4. Open **Project Settings → API** (or **Connect**) and copy the Project URL and the public `anon` / `publishable` key. Never use or publish the `service_role` / secret key.
5. In **Authentication → URL Configuration**, add your GitHub Pages URL to **Redirect URLs**, for example `https://YOUR-USERNAME.github.io/fittrack/`. Set the Site URL to the same URL if desired.
6. In **Authentication → Providers → Email**, ensure email/password sign-up is enabled. If email confirmation is enabled, new users must confirm their email once before signing in with their password. Configure SMTP for reliable production confirmation emails; Supabase's default email service has sending limits.

## 2. Deploy the website

Upload the contents of this folder (including `supabase-setup.sql`) to the root of your `fittrack` GitHub repository and commit to `main`. Keep GitHub Pages configured to deploy from the repository root.

## 3. Connect FitTrack

1. Open the deployed website and go to **More → Cloud sync & account**.
2. Paste the Supabase **Project URL** and public **anon / publishable key**, then select **Save connection settings**.
3. Select **Create account**, enter a username, email and password. Confirm your email if Supabase requests it. After that, use **Sign in** with your email and password; you do not need a magic link for routine sign-ins.
4. On the first sign-in, if the account has no cloud record, FitTrack uploads the current device's data automatically. If a cloud record already exists, choose **Use cloud data** or **Upload this device**. The choice is explicit to avoid silently overwriting either copy.

## Data and privacy

- Workout completion, exercise checks, cardio sessions, body measurements, food logs and targets sync to `public.fittrack_data`.
- Row Level Security is enabled. The policies restrict each authenticated user to their own `user_id` row.
- Supabase Auth manages passwords and stores password hashes; FitTrack never stores plaintext passwords. Usernames are stored in the authenticated user metadata. The public anon/publishable key is intended for browser use; the SQL policies are the security boundary. Never put a Supabase service-role/secret key in this website.
- Local browser storage remains an offline cache. Changes are queued and uploaded shortly after edits when online and signed in. If a sync error appears, the local copy is still saved; reconnect and retry by making a change or reloading while online.
- Progress photos remain local to the browser in this version and are not uploaded.
- Use **Export backup** before switching devices or making major changes. Existing device data is not automatically merged with an existing cloud record; the first sign-in asks which copy to use.

## Important

This is a single-user-per-account sync design, not a multi-user sharing feature. Do not share your account. Supabase project usage, email delivery and retention are subject to your Supabase plan and settings.
