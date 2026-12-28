# JOB HUNT – Frontend (HTML5 / CSS3 / Vanilla JS)

A complete, responsive frontend for the JOB HUNT job placement and interview assistance platform: public website, authentication pages, member dashboard and admin console.

**This is a front-end demonstration.** There is no server. Authentication, payments, commissions, withdrawals and database operations are *not* functional – they are simulated so the interface can be reviewed, and clearly labelled "demo" wherever a user could mistake them for real.

## Run it

No build step. Open `index.html` in a browser, or serve the folder:

```bash
cd job-hunt
python3 -m http.server 8000     # then visit http://localhost:8000
```

Third-party assets load from CDNs (needs internet): Lucide icons, Chart.js, Google Fonts.

### Demo sign-in
`auth/login.html` accepts any valid email and password.
- An email starting with `admin` (e.g. `admin@jobhunt.example`) opens the **admin console** preview.
- Anything else opens the **member dashboard** preview.

> The admin console is deliberately absent from the public navigation. Real access control **must** be enforced on the server (see below). Hiding a link is not security.

## Structure

```
job-hunt/
├── index.html, about.html, plans.html, contact.html
├── auth/        login, register, forgot-password
├── user/        dashboard, subscription, interviews, applications,
│                referrals, earnings, withdrawals, profile, settings
├── admin/       dashboard, members, subscriptions, payments, jobs,
│                interviews, applications, referrals, commissions,
│                withdrawals, reports, settings
└── assets/
    ├── css/  style.css (tokens + public + shared components)
    │         auth.css · dashboard.css (shell) · admin.css (admin theme)
    └── js/   main.js (JH namespace, UI helpers, API contract)
              auth.js · dashboard.js (shell + member pages) · admin.js
```

## Design system
Defined once in `assets/css/style.css` as CSS variables (`--navy-*`, `--gold-*`, `--blue-*`, status colours, radius, shadows). Shared components: buttons, badges, cards, forms, tables, tabs, modals, toasts, dropdowns. Dashboards add a sidebar/top-bar shell; the admin theme uses a darker sidebar and a navy top border so it is never confused with the member area.

## Editable placeholders
Edit in `assets/js/main.js` → `JH.config`:
- `stats` – homepage figures (currently `0`; replace with real, verified numbers)
- `plans` – plan names, price strings, interview counts
- `contact`, `socials`, `currency`

Sample dashboard figures are written directly in the HTML for the demo and will be replaced by server-rendered data.


## Personalisation
- **Theme:** Light, Dark or Auto (follows the device). **Accent colour:** gold, blue, emerald, rose or violet. Open the palette button in the header, dashboard top bar or the corner of the login pages. Choices are saved in `localStorage` (`jh_theme`, `jh_accent`) and applied before first paint by `assets/js/theme.js` (loaded in every page `<head>`).
- **Your name everywhere:** `JH.user()` in `main.js` supplies name, first name, initials, email and phone. Elements marked `data-user-name`, `data-user-first`, `data-user-initials`, `data-user-email`, `data-greeting` (time-of-day greeting), `data-today` and inputs marked `data-user-field` are filled automatically. Registering stores the details for the demo; logging in with any other email derives a name from it.
- **Signed-in state:** the public header swaps Login / Get Started for a Dashboard button with your initials, and the hero greets you by name.
- **Backend:** replace `JH.user()` with data from the PHP session; the rest of the UI needs no change.

## Implemented interactions
Mobile nav, dropdowns, sidebar toggle, password visibility, form validation (with live feedback and a password strength meter), copy referral link, tabs, search/filters, modals, toasts, notification panel, profile photo preview, CV upload preview, Chart.js charts, plan selection (`?plan=` is carried to registration), FAQ accordion, and admin add/edit/delete/assign for jobs and interviews plus approve/reject/mark-paid flows.

`localStorage` (keys prefixed `jh_`) is used **only** for demo state: the fake session, selected plan, profile photo preview and the admin job/interview lists. Clear it any time to reset.

## Backend integration guide (PHP + MySQL)

All actions that need a server go through `JH.api.request(name, payload)` in `main.js`. Today it logs and resolves a fake success. To go live, replace its body with `fetch()` to the endpoint below (the suggested paths are in `JH.api.endpoints`):

| Action | Method | Suggested endpoint |
|---|---|---|
| login | POST | `/api/auth/login.php` |
| register | POST | `/api/auth/register.php` |
| forgot password | POST | `/api/auth/forgot-password.php` |
| contact form | POST | `/api/contact.php` |
| create subscription | POST | `/api/subscriptions/create.php` |
| update profile / upload CV | POST | `/api/user/profile.php`, `/api/user/cv-upload.php` |
| request withdrawal | POST | `/api/user/withdrawals.php` |
| admin: jobs / interviews | POST | `/api/admin/jobs.php`, `/api/admin/interviews.php` |
| admin: member status | POST | `/api/admin/members-status.php` |
| admin: commission / withdrawal decisions | POST | `/api/admin/commissions.php`, `/api/admin/withdrawals.php` |

Suggested tables: `users`, `roles`, `plans`, `subscriptions`, `payments`, `jobs`, `job_assignments`, `interviews`, `applications`, `referral_clicks`, `referrals`, `commissions`, `withdrawals`, `notifications`, `audit_log`.

### Must be done server-side (never in the browser)
- **Authentication & roles:** hash passwords (`password_hash`), use secure sessions, check role on **every** `/admin` and `/user` request, add CSRF tokens and rate limiting.
- **Payments:** verify subscriptions through a payment gateway webhook, never from client-side state.
- **Commissions:** create a commission only after a verified successful subscription; prevent self-referral; admin decisions should be audit-logged.
- **Withdrawals:** validate against the real approved balance; marking "paid" should record the payout reference.
- **Interview status:** only admins set `Confirmed`, and only after employer verification. The UI shows Pending interviews as unconfirmed on purpose.
- **Uploads:** validate type/size/content on the server and store outside the web root.
- **Includes:** the public header/footer and dashboard sidebar/top bar are injected by JS for consistency; in PHP replace them with `include` partials (`#site-header`, `#site-footer`, `#sidebar`, `#topbar` mark the slots).

## Content notes
The platform provides placement assistance and interview access; **job offers are never guaranteed**, and the copy says so. Keep that wording, along with the placeholder labels, until real figures and terms are supplied.
