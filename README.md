# FitTrack — GitHub Pages website

A mobile-first, installable 8-week home fitness tracker. It runs as a static website and stores your logs in this browser on this device.

## Publish with GitHub Pages

1. Create a **new public GitHub repository** named `fittrack` (or any name you prefer).
2. Upload **all files in this folder** to the repository root. Make sure `index.html`, `manifest.webmanifest`, `sw.js`, and `.nojekyll` are at the top level.
3. In the repository, open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select branch `main`, folder `/(root)`, then click **Save**.
6. Wait for GitHub Pages to publish. Your site URL will look like `https://YOUR-USERNAME.github.io/fittrack/`.
7. Open that HTTPS URL in Safari on iPhone, tap **Share → Add to Home Screen**.

If you name the repository `YOUR-USERNAME.github.io`, GitHub Pages uses the root URL `https://YOUR-USERNAME.github.io/`.

## Local preview

Run `python3 -m http.server 8000` from this folder and open `http://localhost:8000`.

## Included features

- Four-day strength programme across 8 weeks
- Workout completion by week/day/exercise
- Cardio log for treadmill, cycling, EFX and outdoor walking, including treadmill speed, calories, peak/average incline and interval notes
- Weekly weight and waist measurements with charts
- Nutrition log for calories and protein
- Progress photo gallery
- JSON backup export/import and reset
- PWA manifest and offline app-shell caching

## Data and privacy

Workout, cardio, nutrition, measurements and photos are stored in the browser's local storage on the device where you use the site. They are not automatically synced to GitHub or another device. Export a JSON backup regularly. Clearing browser data may erase your logs.

Images and video demonstrations require an internet connection. Exercise image tiles currently use a general fitness image; video links open targeted YouTube search results rather than curated embedded lessons.

This is a self-tracking tool, not medical advice.
