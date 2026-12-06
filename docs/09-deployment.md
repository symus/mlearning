# 9. Deployment (learn.musfirplay.com)

Musfir Learn runs on [Render](https://render.com) next to Musfir Play, under the same brand and domain:
**musfirplay.com** for games, **learn.musfirplay.com** for the adaptive learning path.

It uses Musfir Play's **paid** PostgreSQL server (`learnplay-db`), with its **own database and user** inside it.
(Never a free Render database: those expire after 30 days and are deleted 14 days later.)

## 1. Create the database (once)

1. Render → **learnplay-db** → **Connect** → copy the **External Database URL**.
2. Connect with any PostgreSQL client (e.g. TablePlus, or `psql "<external URL>"`) and run, with a new long random password:
   ```sql
   CREATE ROLE musfirlearn LOGIN PASSWORD '<new long random password>';
   CREATE DATABASE musfirlearn OWNER musfirlearn;
   ```
3. Your `DATABASE_URL` is then
   `postgresql://musfirlearn:<that password>@<learnplay-db INTERNAL hostname>:5432/musfirlearn?schema=public`
   (the internal hostname starts with `dpg-` and is shown under **Connections**). Keep the password only in Render.

## 2. Create the web service

1. Render → **New → Blueprint** → choose the `mlearning` repository and its default branch (`ccr-36c59038-mxcfxv`, shown first).
2. Fill in `DATABASE_URL` (above) and `ADMIN_EMAILS` (your email). Create.
3. The container applies the database migrations on every start, then serves the app. Wait until `/api/health` shows `{"status":"UP"}`.

## 3. Add the learning content (once, and after content changes)

Content lives in `content/` and is imported with the project's script, from your own computer (Node 22):

```bash
npm ci
DATABASE_URL="<learnplay-db EXTERNAL url, with user musfirlearn and database musfirlearn>" npm run content:import
```

New activities arrive **in review**: sign up on the site with your `ADMIN_EMAILS` address, open **/admin** and approve them.
(`npm run content:import -- --publish` publishes everything at once; only use it for content you have already reviewed.)

Never run `npm run db:seed` against the live database: it creates demo accounts with published passwords.

## 4. The address learn.musfirplay.com

1. Render → **musfir-learn → Settings → Custom Domains → Add**: `learn.musfirplay.com`. Render shows a CNAME target
   (`musfir-learn.onrender.com`).
2. Cloudflare → **musfirplay.com → DNS → Add record**: type **CNAME**, name **learn**, target that value,
   **Proxy status: DNS only** (grey cloud) so Render can issue the HTTPS certificate. Save.
3. Back in Render, wait until the domain shows **Certificate issued**.
4. In Musfir Play's Render service (**learnplay → Environment**), set `LEARN_URL=https://learn.musfirplay.com` so its
   menu shows the **Learn** link.

## Environment variables

| Name | Value |
|---|---|
| `DATABASE_URL` | the musfirlearn connection string (secret) |
| `APP_URL` | `https://learn.musfirplay.com` (used in QR login cards) |
| `MUSFIR_PLAY_URL` | `https://musfirplay.com` (header and footer links) |
| `ADMIN_EMAILS` | comma-separated admin emails |
| `SESSION_TTL_DAYS` | `30` |
