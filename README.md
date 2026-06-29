# Veillance — Website V2 (Next.js)

The next-generation rebuild of veillancesecurity.com. **V1 (the static site in
`../Website_Files/`) stays live and frozen** until V2 is ready.

- **Stack:** Next.js 16 (App Router) · JavaScript · React 19 · your original
  `styles.css` ported as the global stylesheet (so it looks like V1).
- **Why V2:** reusable Header/Footer components (edit once, not 14 files), a
  clean git -> Hostinger deploy, and a foundation for the future logged-in
  **portal** (tablet quoting + database).

## STATUS — first cut (milestone 1)

- [x] Project scaffolded and **builds cleanly** (`npm run build` passes, 14 routes).
- [x] Shared **Header** (active-link + working mobile hamburger), **Footer**, and
      the **Request-a-Callback** widget (FAB + modal) as components.
- [x] **Home page** ported — 7-slide hero **carousel (2s, auto, pause on hover)**
      + testimonials (Metzger / Hoeme / Ellis) + CTA.
- [x] All brand CSS + images carried over (`app/globals.css`, `public/assets/`).

TODO (next milestones):
- Port the remaining pages (currently friendly stubs): services, ajax, about,
  portfolio, blog + posts, contact, quote, login, ajax-store.
- Implement `app/api/lead/route.js` for real (stub now): send email + Pushover,
  mirroring V1 `process-quote.php` (nodemailer + Pushover API; keys in
  PUSHOVER_SETUP.md / SITE_BUILD_SPEC section 7).
- Build the portal (logins + database) after the marketing pages.
- Swap default `app/favicon.ico` for the Veillance icon.

## RUN LOCALLY (after installing Node.js)

    cd Website_V2_Next
    npm install        # one-time: installs dependencies
    npm run dev        # dev server -> http://localhost:3000

Other: `npm run build` (production build), `npm run start` (run prod locally).

## STRUCTURE

    app/layout.js          wraps every page: Header + content + Footer + Callback
    app/page.js            Home (hero carousel + testimonials + CTA)
    app/globals.css        your V1 styles.css (the whole brand look)
    app/<route>/page.js    services, ajax, about, portfolio, blog, contact,
                           quote, login, ajax-store  (stubs for now)
    app/api/lead/route.js  form handler (STUB - wire up email+Pushover next)
    components/Header.js    shared nav (ONE place to edit the menu)
    components/Footer.js
    components/CallbackWidget.js   floating callback button + modal
    components/CallbackButton.js   drop-in button that opens the modal
    components/HeroCarousel.js     home hero slideshow
    lib/callback.js         openCallback() helper
    public/assets/          all images & videos (served at /assets/)

node_modules/ and .next/ are git-ignored and rebuilt by npm install / build.

## DEPLOY: git -> Hostinger Node.js app (Business plan supports it)

1. Make this a git repo and push to GitHub:

       cd Website_V2_Next
       git init && git add . && git commit -m "Veillance V2 - first cut"
       git branch -M main
       git remote add origin https://github.com/<you>/veillance-v2.git
       git push -u origin main

2. In Hostinger hPanel -> Websites (or the Node.js section), create/Deploy a
   Node.js app and connect your GitHub repo (branch main).
3. Settings (Hostinger usually auto-detects Next.js):
   - Install: npm install
   - Build:   npm run build
   - Start:   npm run start
   - Node version: 18+
4. Point it at a SUBDOMAIN first (e.g. v2.veillancesecurity.com). Keep V1 live on
   the main domain while you test V2, then switch the main domain to V2 when ready.
5. After every change: git push -> Hostinger rebuilds & redeploys.

WARNING: don't put V2 on the live root until the stub pages are ported and the
lead form (email + Pushover) is implemented, or visitors hit "coming shortly"
pages and the contact form won't actually send.
