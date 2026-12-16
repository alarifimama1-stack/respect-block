# Respect Block

Initial website and Discord OAuth2 sign-in scaffold for deployment on Vercel.

## Vercel environment variables

Set these in Vercel Project Settings → Environment Variables:

- `DISCORD_CLIENT_ID`
- `DISCORD_CLIENT_SECRET`
- `DISCORD_REDIRECT_URI` (for example `https://YOUR-PROJECT.vercel.app/api/callback`)
- `SESSION_SECRET` (generate a long random secret; keep private)
- `ADMIN_DISCORD_ID` (the owner's Discord user ID)

Then add the exact `DISCORD_REDIRECT_URI` to Discord Developer Portal → OAuth2 → Redirects.

Never commit secrets to GitHub. The owner-only flag is exposed by `/api/me`; a persistent role-management database and protected admin actions must be added before using the admin panel in production.
