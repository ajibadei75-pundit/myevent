# Event Pass: multi-programme registration, flier and certificate platform

Static site (`index.html`) + Supabase backend (already live: database, security rules and the `manage-organisers` edge function).

## Roles
**Super admin** (ajibadei75@gmail.com): full control. Creates and deletes programmes, sets each programme's attendee limit, enabled features (flier / certificate), status (active / suspended) and organiser; creates, suspends, resets and deletes organiser accounts; deletes attendees; sees every programme and the full audit log; can manage any programme.
**Organiser (admin)**: sees and manages only the programmes assigned to them: event details, branding, flier and certificate designers, registration open/close, approving, revoking and setting access for attendees, CSV export, announcements and their programme's activity log. Organisers cannot: create or delete programmes, exceed the limit set by the super admin, use a feature the super admin turned off, delete attendees, see other programmes, or manage accounts.
**Attendees**: register on a programme link and use that programme's portal.

## Links
- Platform home: `/`  |  Admin sign-in (both roles): `/admin`
- Each programme: registration `/e/<link-name>` and attendee portal `/e/<link-name>/portal`

## First steps (super admin)
1. Sign in at `/admin` with ajibadei75@gmail.com (temporary password `Synalyx#Admin2026`) and change it on a programme's Overview tab.
2. Organisers tab: create an organiser (name, email, temporary password) and share the details with them.
3. Programmes tab: create a programme, pick its organiser, limit and features. Share the registration link.
4. A demo programme `synalyx-demo` exists (delete it when not needed).

## Deploy
Vercel: `vercel --prod` (uses `vercel.json`). Netlify: drag the folder in (uses `netlify.toml`). Install as an app (HTTPS is required, which Vercel and Netlify provide):
- Android (Chrome, Edge, Samsung Internet) and Windows/Mac/Linux Chrome or Edge: tap the Install button in the header or the install card shown on a return visit.
- iPhone/iPad: open in Safari, Share, Add to Home Screen. Mac Safari: File, Add to Dock.
- Opening a programme link and installing from there creates an app that opens that programme (best effort; iOS always uses the page you are on).
- Firefox on desktop does not support installing web apps; the site still works in the browser.

## Security notes
- Rules are enforced in the database (row level security), not only in the page. Every change to attendees, settings and programmes by an admin is recorded in the audit log by the database.
- Templates are served only to approved attendees with access and, for certificates, only after release.
- Attendees are identified by email only. Anyone who knows an approved attendee's email can download their documents.
- The service key lives only inside the edge function. Enable leaked-password protection in Supabase (Authentication > Passwords).
- Database definitions are in Supabase Dashboard > Database > Migrations.

## Limitations
- Alerts reach admins while the app or tab is open or in the background; alerts to a fully closed app need a push server (not included).
- No built-in email sending (invites are by sharing the password); no rate limiting on public registration.
- Branding of the platform home and install icon is fixed; branding is per programme.
