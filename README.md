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

## "I will attend" flier: photos and standards
- **Who can upload a photo:** the flier designer has "Who can upload their photo". Choose every approved attendee, or only the people you allow. In the Attendees tab, the Photo upload column (or Allow photo / Block photo for selected people) overrides the default for each person.
- **Placeholder:** an attendee without photo permission still downloads the flier with the placeholder area and their name.
- **Photo rules shown to attendees:** JPEG, PNG or WebP; at least 600 by 600 pixels; under 15 MB; clear, front-facing, good light. The photo is processed on the device and never uploaded.
- **Public events:** only the attendee's own photo is used. Do not allow photos of other people, and keep the default on "Only attendees I allow" if you're unsure. Keep fliers unlisted; they are downloadable only by approved attendees.
- **Print:** the flier is generated at the template's size. Use a template of at least 2000 pixels on the long side for good print quality.
- **Consent:** the portal's photo guidance tells attendees the photo is theirs to use. Keep your own event consent notice on the registration page.

## Approval mode
- **Default: approve everyone automatically.** Anyone who registers on the link is approved at once, so organisers don't have to approve each person. Their flier and certificate (if eligible) are available straight after registration.
- **Manual approval:** untick "Approve everyone automatically" in the Event tab to approve each person yourself, in the Attendees tab. Use this for private or restricted events.
- Approval is set by the server, so an attendee can't approve themselves in either mode.
- Switching modes affects new registrations only. Use "Approve all pending" to approve people who registered while manual mode was on.

## Attendee limit and waiting list
- **Limit:** the number of places is the lower of the organiser's limit (Event tab) and the platform limit set by the super admin. Registration closes automatically when the limit is reached.
- **Race-safe:** the database serialises sign-ups per programme, so two people registering at the same moment cannot take the last place.
- **Full event:** the registration page shows how many places are left, and when full it offers a waiting list instead of the form.
- **Waiting list:** organisers see it in Overview or Attendees. Removing a registration frees a place; then press Move to attendees. The person is approved according to the approval setting, and the limit is checked again.
- **Removing registrations:** organisers can remove registrations in their own programme. The super admin cannot see or remove event data.

## Gender and analysis
- **Optional:** the registration form has a gender field (Female, Male, Other, or Prefer not to say, which is the default). Only these values are accepted by the database.
- **Who sees it:** only the organiser of that programme, in Reports. Staff and attendees don't see gender, and the super admin cannot see event data.
- **Analysis:** Reports shows registrations, approvals, people who attended at least one session, average attendance and certificate eligibility for each group, plus attendance by gender for each session.
- **Privacy:** any group with fewer than 5 people is hidden (shown as "<5") in the screen views and the gender CSV, so an individual can't be picked out from small numbers.
- **Use:** gender statistics are for planning and reporting. Don't use them to decide who may attend, get a certificate or receive any benefit.

## Gender (required)
- Registration requires Male or Female. The database refuses registrations without one of those values.
- People registered before this change may have no gender or another value. They appear as "Not stated" or "Other" in the analysis.

## Check-in codes: how long each code lasts
- The code changes every 10 minutes by default. Set 1 to 15 minutes in Attendance rules, under "Code changes every".
- A code stays valid for its own window and the one before it, so people who scan just before a change are not turned away.
- Keep the code on screen only during check-in. Shorter windows make a shared code useless sooner; longer windows make sharing easier.
- Wrong codes lock that person's check-in for 10 minutes after 5 attempts.

## Security headers
- Vercel and Netlify send these on every page: HSTS, no framing (X-Frame-Options DENY), no MIME sniffing, a strict referrer policy, disabled camera, microphone, location and payment access, and a Content Security Policy that only loads scripts and styles from this site, the Supabase project, jsDelivr, cdnjs and Google Fonts.
- Any new external script or font must be added to the Content-Security-Policy in vercel.json and netlify.toml before it will load.
- For abuse from the internet (flooding registrations), add rate limiting at the host (Vercel Firewall or Cloudflare) as well as the database limits.
