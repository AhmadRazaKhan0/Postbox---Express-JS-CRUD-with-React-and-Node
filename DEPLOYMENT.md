# Deployment Guide

I can't log into your GitHub, Vercel, or Surge accounts for you, but everything
is already set up — just run these commands in order from your own terminal.

---

## 1. Push to GitHub

The local repo is already initialized and committed. From the `project` folder:

```bash
cd project
git remote add origin https://github.com/AhmadRazaKhan0/Postbox---Express-JS-CRUD-with-React-and-Node.git
git push -u origin main
```

Git will ask for your GitHub username and a **Personal Access Token** (not
your password — GitHub removed password auth). If you don't have a token:
GitHub → Settings → Developer settings → Personal access tokens → generate
one with `repo` scope, and paste it when prompted for the password.

---

## 2. Deploy the backend to Vercel

```bash
cd backend
npm install -g vercel      # if you don't have it already
vercel login               # opens a browser to authenticate
vercel                     # deploy — answer the prompts (link to a new project)
vercel --prod               # promote to your production URL
```

Vercel will print a URL like `https://postbox-backend.vercel.app`. Test it:

```bash
curl https://postbox-backend.vercel.app/api/posts
```

**Important limitation:** Vercel's serverless filesystem is read-only except
for `/tmp`, and `/tmp` is wiped on every cold start / redeploy. I've already
made `backend/data/db.mjs` write to `/tmp` automatically when it detects it's
running on Vercel, so CRUD will work, but **posts won't survive a redeploy or
long idle period** the way they do when you run the backend locally. For
real persistent storage in production, swap the JSON-file storage for a real
database — Vercel Postgres, MongoDB Atlas, or Supabase all have generous
free tiers and would drop into `data/db.mjs` without touching your routes.

---

## 3. Deploy the frontend to Surge

First, point the frontend at your **live** backend instead of localhost:

```bash
cd frontend
```

Edit `.env.production` and replace the placeholder with your real Vercel URL:

```
VITE_API_URL=https://postbox-backend.vercel.app/api
```

Then build and deploy:

```bash
npm install
npm run build:deploy        # builds + adds 200.html so page refreshes on
                             # routes like /posts/:id don't 404 on Surge
npm install -g surge         # if you don't have it already
surge dist postbox-app.surge.sh   # pick any free *.surge.sh subdomain you like
```

First time you use Surge it'll ask you to create an account (just an email +
password, right there in the terminal).

---

## 4. Sanity check

Open your Surge URL, create a post, refresh the page — it should still be
there (localStorage), and it should also show up if you `curl` the Vercel
`/api/posts` endpoint (confirming the two are actually connected).

If posts save locally but the "Synced" badge in the header never appears,
double check `VITE_API_URL` in `.env.production` matches your real Vercel URL
exactly, and that you ran `npm run build:deploy` (not just `dev`) before
deploying to Surge — Vite bakes env vars in at build time.
