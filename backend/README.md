# Multiplayer foundation (preliminary)
This is an undeployed Cloudflare Worker + SQLite Durable Object prototype. No player accounts, analytics, IP storage, names, email, device fingerprints, cookies or cross-event identifiers. Cloudflare may process network metadata for delivery/security under its own policies; application observability is disabled. Do not enable request logging or add analytics.

Only aggregate pet/feed counts, current world state, event totals and outcomes persist. During a vote, a random 256-bit event-specific token and choice are stored; tokens are deleted on resolution. Clients should generate a fresh token per event with crypto.getRandomValues, retain only in sessionStorage for that event, and discard it after closure. No token is required for pet/feed. This is not strong anti-abuse; users can generate multiple tokens or spam counters. Cosmetic counters do not affect alignment. No free text or artifact redemption yet.

## Deploy
From backend/ with Node installed:
```sh
npm install
npx wrangler login
npx wrangler secret put ADMIN_SECRET
npm run deploy
```
Choose a long random organizer secret, never commit it or put it in the public frontend. The Worker URL is printed by Wrangler. GitHub Pages remains the frontend. No custom domain needed.

## API
GET /state — shared state and current aggregate votes.
POST /action — {"action":"pet"} or {"action":"feed"}.
POST /vote — {"event":"current event id","token":"64 lowercase hex characters","choice":"local"} (or future/wait).
POST /admin/open — {"seconds":120}, organizer Bearer secret required.
POST /admin/resolve — {}, organizer Bearer secret required.
An alarm closes the event at its deadline; reads also resolve expired events. Ties/no votes preserve state. The sample Awakening outcome is only a technical test, not an approved game mechanic.

Frontend integration and live two-device testing are pending. Start with modest polling during a test, then add hibernating WebSockets before full school deployment. Review mode must stay local and separate from live state. No production deployment or quota verification has been performed.
