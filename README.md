# My Event by Pundit

A multi-programme event platform: attendee registration, approvals, and downloadable "I will be attending" fliers and certificates. Static site (`index.html`) plus a Supabase backend (already live: database, security rules and the `manage-organisers` edge function).

## Project structure
```
index.html              page shell (loads the files below)
assets/css/app.css      all styles
assets/js/app.js        all application code
sw.js                   service worker (offline, caching, push, badges)
manifest.webmanifest    PWA manifest
offline.html            shown when there is no connection
icons/                  app icons, maskable icon, notification badge, logo
vercel.json netlify.toml  hosting config (rewrites all paths to index.html)
```
Backend (already live in Supabase): database with row level security, edge functions `manage-organisers` (accounts) and `send-push` (notifications).

## Roles
- **Super admin** (one only, full control): creates and deletes programmes; sets each programme's attendee limit, enabled features (flier, certificate, platform watermark), status and organiser; creates accounts and sets, resets or renews their passwords (generate button, require-change-at-next-sign-in flag, optional validity period in days); suspends, reactivates and deletes organisers; deletes attendees; sees every programme and the full audit log. The database allows only one super admin, who cannot be demoted, suspended or deleted.
- **Organiser** (limited): manages only the programmes assigned to them: event details, their own logo, colours and font, flier and certificate designers, registration open or close, approvals, per-attendee access, CSV export, announcements and their activity log. Organisers cannot create or delete programmes, exceed their limit, use a disabled feature, delete attendees, see other programmes or manage accounts.
- **Attendees**: register on a programme link and use that programme's portal.

## Passwords
Super admins set or renew any organiser's password in Accounts. By default the person must choose a new password at their next sign-in. If a validity period is set, they are asked for a new password when it expires. Everyone can change their own password under My account. Account changes are written to the audit log.

## Links
Home `/`  |  Admin sign-in (both roles) `/admin`  |  Programme registration `/e/<link-name>`  |  Attendee portal `/e/<link-name>/portal`

## First steps
1. Sign in at `/admin` with the super admin email and the temporary password you were given, then change it (open a programme, Overview, Change password).
2. Organisers tab: add organisers (name, email, temporary password) and share the details with them.
3. Programmes tab: create a programme, choose its organiser, limit and features, then share its link. A `demo-event` programme exists for trying things out; delete it when done.
4. Organisers upload their logo and choose colours and font in the Event tab, then design their flier and certificate.

## Branding
The platform name is "My Event by Pundit" and appears as a faint page watermark, a "Powered by" footer and a small line at the bottom of generated fliers and certificates. The super admin can switch the document watermark off per programme (Programmes, Edit). Each programme's own logo and colours apply to its pages and documents. The platform name and default palette are set by `BRAND` and the CSS variables at the top of `index.html`.

## Configuration
In `index.html`, `CFG` holds the Supabase URL and the public anon key (public by design; protection comes from database rules) and an optional default WhatsApp number (each programme can set its own in the Event tab).

## Deploy
Vercel: `vercel --prod` (uses `vercel.json`). Netlify: drag the folder in (uses `netlify.toml`). HTTPS is required for installing; both provide it.
Progressive Web App: installable, works offline after the first visit (an offline page shows when there is no connection), updates itself and tells you when a new version is ready. Install: Chrome or Edge (Android, Windows, Mac, Linux): Install button in the header. iPhone and iPad: Safari, Share, Add to Home Screen. Mac Safari: File, Add to Dock. Firefox desktop cannot install web apps.

## Security notes
- Rules are enforced in the database. Every admin change to attendees, settings and programmes is logged by the database.
- Templates reach only approved attendees with access (certificates only after release).
- Attendees are identified by email only; anyone who knows an approved attendee's email can download their documents.
- The service key lives only inside the edge function. Enable leaked-password protection in Supabase (Authentication, Passwords).
- Database definitions: Supabase Dashboard, Database, Migrations.

## Limitations
- Not yet available: scheduled registration windows and CSV import.
- Push alerts go to organisers and the super admin only.
- No email sending (share organiser passwords yourself) and no rate limiting on public registration.

## Fonts
Organisers choose from 19 fonts (Inter, Roboto, Open Sans, Lato, Nunito, Montserrat, Poppins, Raleway, DM Sans, Space Grotesk, Playfair Display, Merriweather, Lora, Cormorant Garamond, Oswald, Bebas Neue, Great Vibes, Dancing Script, Pacifico) for their pages, flier and certificate text. Script and display fonts are used for headings and documents while body text stays in Inter for readability. Fonts load from Google Fonts.

## Android install and notifications
- Open the site in Chrome on Android over HTTPS. Tap Install app in the header, the install card, or Chrome's menu (three dots), Install app. The app then appears in the app drawer and opens full screen.
- Organisers and the super admin: sign in, then tap Enable notifications. Each new registration sends a push notification (even when the app is closed) and updates the app icon badge with the number waiting for approval. Opening the app also refreshes the badge. Sign-out turns alerts off for that device.
- Attendees: a badge and message appear when they open or return to the app after approval or certificate release. Push to attendees is not included.
- iPhone and iPad need iOS 16.4 or newer, the app added to the Home Screen, and notifications allowed.
- The app icon badge may appear as a dot on some Android launchers rather than a number.

## Check-in staff and attendance
- Organisers open Attendance, then Check-in staff, and give a staff member a login (email and temporary password). Staff sign in at /admin and go straight to Attendance.
- Staff can show the QR code and PIN, confirm or reject check-ins and mark people present. They cannot approve registrations, edit sessions, change rules or see other programmes.
- Codes change every 30 seconds and check-in closes at the end of the grace period.

## Privacy model
- The super admin manages the platform: creates and suspends programmes and organisers, sets limits and features, resets passwords and removes accounts. The super admin cannot open a programme's attendees, sessions, check-ins, documents or event activity. The database enforces this.
- Organisers see only their own programmes. Check-in staff see only the programme they were given, and can't change settings.
- Attendees see only the sessions and check-in times they need. Public session listings show titles and times only.
- The audit log records account and programme changes for the super admin, and event activity for the organiser of that programme.

## Setting up a session so attendees can check in
1. Attendance tab: add a session with its start and end time. Mark it mandatory if the certificate requires it.
2. Check-in opens 10 minutes before the start and closes when the grace period ends. Set the grace period in Attendance rules.
3. Attendees open the check-in page. Upcoming sessions show when they open. Only sessions that are open can be chosen.
4. On the day, press Show code on the session. Attendees scan the QR code or type the 6-digit code.

## Least-privilege and brute-force protection (current design)
- Check-in staff never read attendee records. They see only the email and status of people who checked in to their programme, so phone numbers and approval data are not exposed to them.
- Attendees see only sessions that are open or upcoming within the next 24 hours. Closed and future-far sessions are hidden.
- After 5 wrong codes for one email, check-in for that email is locked for 10 minutes. This limits guessing a 6-digit code during a session.
- Codes expire every 30 seconds and are accepted for about a minute, so a screenshot is useless once the window passes.
