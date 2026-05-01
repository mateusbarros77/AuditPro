# AuditPro — Lovable Import Guide

## Option A: Import via GitHub (Recommended)

1. Create a free GitHub account at github.com (if you don't have one)
2. Create a new repository called `auditpro`
3. Upload all the files from this zip — keep the folder structure exactly as-is
4. Go to lovable.dev and sign up / log in
5. Click **"Import from GitHub"**
6. Select your `auditpro` repository
7. Lovable will auto-detect it as a Vite + React project and deploy it

---

## Option B: Paste into Lovable Chat (Fastest)

1. Go to lovable.dev and start a **new project**
2. Paste the following prompt into the Lovable chat:

---

### LOVABLE PROMPT — COPY & PASTE THIS:

```
I have an existing React app called AuditPro — a Restaurant Audit Management 
Platform for Regional Directors. Please set up a new Vite + React project with 
the following file structure and code. Do NOT change the logic or styling — 
just import it exactly as provided.

The app uses:
- React 18 with hooks (useState, useRef)
- Custom CSS-in-JS via a style tag (no Tailwind needed)
- Google Fonts: Sora + JetBrains Mono (loaded via @import in CSS)
- No external UI libraries

File structure:
src/
  main.jsx          ← React entry point
  App.jsx           ← Main app with routing and state
  data/
    restaurants.js  ← 10 restaurant records + director/VP config
    categories.js   ← 7 audit categories with all KPI items and SOP guidance
  lib/
    utils.js        ← Helper functions (genId, today, fmtDate, etc.)
    styles.js       ← Global CSS string exported as `globalStyles`
  components/
    Dashboard.jsx   ← Dashboard with stats and restaurant roster
    AuditWizard.jsx ← 5-step audit wizard
    Pages.jsx       ← AuditsList, AuditDetail, ActionPlans, FollowUps, Export

[Paste each file content after this prompt]
```

---

## Option C: Manual Setup in Lovable

1. Start a new project in Lovable
2. In the file explorer, create the folder structure above
3. Copy-paste each file from this zip into the corresponding Lovable file
4. Click **Run** — the app should start immediately

---

## After Import: Connect Supabase (5 minutes)

1. In Lovable, click the **Supabase** button in the top toolbar
2. Create a new Supabase project (free tier)
3. Lovable will auto-connect — your data will now persist between sessions
4. Add these tables in Supabase:
   - `audits` — id, date, restaurant_id, categories, compliance, flags
   - `action_plans` — id, audit_id, issue, corrective, owner, due_date, status
   - `restaurants` — id, name, manager, email

---

## After Import: Connect Custom Domain

1. In Lovable, go to **Settings → Custom Domain**
2. Enter your domain (e.g. auditpro.io)
3. Add the DNS records Lovable gives you to your domain registrar (Namecheap/GoDaddy)
4. Done — your app is live at your custom domain in ~10 minutes

---

## Project File Structure

```
auditpro-lovable/
├── index.html
├── package.json
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── data/
    │   ├── restaurants.js
    │   └── categories.js
    ├── lib/
    │   ├── utils.js
    │   └── styles.js
    └── components/
        ├── Dashboard.jsx
        ├── AuditWizard.jsx
        └── Pages.jsx          ← AuditsList, AuditDetail, ActionPlans, FollowUps, Export
```

---

## Need Help?

- Lovable docs: docs.lovable.dev
- Supabase docs: supabase.com/docs
- n8n docs: docs.n8n.io
