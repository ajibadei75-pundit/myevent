# My Event by Pundit

A multi-programme event platform: attendee registration, approvals, and downloadable "I will be attending" fliers and certificates. Static site (`index.html`) plus a Supabase backend (already live: database, security rules and the `manage-organisers` edge function).

## Roles
- **Super admin** (full control): creates and deletes programmes; sets each programme's attendee limit, enabled features (flier, certificate, platform watermark), status (active or suspended) and organiser; creates, suspends, resets and deletes organiser accounts; deletes attendees; sees every programme and the full audit log.
- **Organiser** (limited): manages only the programmes assigned to them: event details, their own logo, colours and font, flier and certificate designers, registration open or close, approvals, per-attendee access, CSV export, announcements and their activity log. Organisers cannot create or delete programmes, exceed their limit, use a disabled feature, delete attendees, see other programmes or manage accounts.
- **Attendees**: register on a programme link and use that programme's portal.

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
Install as an app: Chrome or Edge (Android, Windows, Mac, Linux): Install button in the header. iPhone and iPad: Safari, Share, Add to Home Screen. Mac Safari: File, Add to Dock. Firefox desktop cannot install web apps.

## Security notes
- Rules are enforced in the database. Every admin change to attendees, settings and programmes is logged by the database.
- Templates reach only approved attendees with access (certificates only after release).
- Attendees are identified by email only; anyone who knows an approved attendee's email can download their documents.
- The service key lives only inside the edge function. Enable leaked-password protection in Supabase (Authentication, Passwords).
- Database definitions: Supabase Dashboard, Database, Migrations.

## Limitations
- Not yet available: scheduled registration windows and CSV import.
- Alerts reach admins while the app or tab is open or in the background; alerts to a fully closed app need a push server (not included).
- No email sending (share organiser passwords yourself) and no rate limiting on public registration.
