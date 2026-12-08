# Deploy checklist: My Event by Pundit

## 1. Upload the website (this zip)
- Unzip and upload the whole folder to Vercel or Netlify, keeping the structure (index.html, assets/, icons/, sw.js, manifest.webmanifest, offline.html, vercel.json, netlify.toml).
- Vercel: `vercel --prod` from the folder, or import it. Netlify: drag the folder in.
- HTTPS is required (both providers give it). Clear the browser cache or bump sw.js after upload so installed apps update.

## 2. Database and server functions (already live, nothing to run)
- Project vkalhjtmqzjtglpmlnoo has every migration applied.
- Edge functions already deployed: manage-organisers (current version) and send-push.
- Only redeploy a function if its code changes.

## 3. Settings to check in the Supabase dashboard
- Authentication > Passwords: enable leaked password protection (HaveIBeenPwned check).
- Confirm the super admin account is the only super role (profiles table) and that no programme is owned by it.

## 4. Smoke test after deploy (about 10 minutes)
- Register on a programme link (Male or Female required), confirm the success message and seat count.
- Fill a test programme to its limit, check the waiting list appears and can be moved in after a removal.
- Sign in as the organiser: Attendance (sessions, Show code with QR, confirm check-in), Reports (CSV downloads, gender analysis).
- Give a staff account check-in access and confirm it can run check-in but cannot see attendees or change rules.
- On a phone: install the app, check the header and tabs fit, and check the QR display.

## Known limits (accepted, documented)
- Portal and check-in reveal whether an email is registered (needed for the "not found" message).
- Attendees are identified by email only; no email codes (email is out of scope).
- Push alerts need the app or browser open for attendees; organiser alerts use Web Push.
