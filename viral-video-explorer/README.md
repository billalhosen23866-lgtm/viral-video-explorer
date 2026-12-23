# Viral Video Explorer

A free-plan-friendly Cloudflare Pages starter for a clean website directory.

## Included
- Responsive homepage with search, light/dark toggle, website cards and Telegram footer link.
- Cloudflare Pages Functions API backed by D1.
- Admin sign-in using a password hash stored as a Cloudflare secret.
- Admin page to add/edit/remove directory entries.
- Click counter for outbound visits (not the destination site's actual visitor analytics).

## Deploy outline
1. Create a new GitHub repository and upload this project.
2. Create a Cloudflare D1 database and run `migrations/0001_init.sql`.
3. Connect the repository to Cloudflare Pages.
4. Add the D1 binding named `DB` in Pages > Settings > Functions.
5. Set Pages environment variables/secrets:
   - `ADMIN_PASSWORD_HASH` (SHA-256 hex hash of a strong password)
   - `SESSION_SECRET` (long random secret)
   - `TELEGRAM_URL` (your Telegram invite URL)
6. Deploy. Open `/admin/login` to sign in.

No paid service is required for the basic setup; Cloudflare/GitHub free-plan limits apply.

## Important
This starter intentionally ships with no sample websites and no default admin password.
Do not put passwords or secrets in GitHub files. Generate `ADMIN_PASSWORD_HASH` locally:
`printf '%s' 'YOUR-STRONG-PASSWORD' | shasum -a 256`
Use the 64-character hash as the Cloudflare secret. Set a long random `SESSION_SECRET` in Cloudflare.
