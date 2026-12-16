# FitTrack — GitHub Pages

A mobile-first, installable personal fitness tracker for an 8-week home workout programme.

## Deploy / update
1. Extract the ZIP.
2. Upload the contents of `fittrack_github_pages` to the root of your `fittrack` GitHub repository (replace the older files).
3. Commit to the `main` branch and allow GitHub Pages to finish deploying.
4. Open `https://tejsinghani-mohit.github.io/fittrack/` and refresh. If an older version remains cached, close and reopen the installed PWA or refresh after the service worker updates.

## Progress dashboard
- 7-day, 30-day and 8-week cardio summaries: minutes, sessions, distance and logged calories.
- Weekly cardio minutes compared with a 150-minute reference target.
- Strength programme completion based on workouts marked complete.
- Weight and waist check-ins with trend charts.

## Data and privacy
- Records are stored locally in the browser on the device using `localStorage` (`fittrack_v1`). There is no account, backend or automatic cross-device sync.
- Updating the app files does not intentionally clear existing FitTrack records. Export a JSON backup before replacing files as a precaution.
- Cardio calorie values are estimates entered by the user or treadmill; they are not precise measurements.
- Exercise photos/video search links require an internet connection.
