# Desk Journal (Vercel + Blob, your own login)

Your trades, notes and screenshots are saved in a private Vercel Blob store, so they survive browser cleanups and work on any device after you log in.

## Files
- `public/index.html`: the app
- `api/login.js`, `api/data.js`, `api/image.js`, `api/_auth.js`: the small server part
- `package.json`, `vercel.json`: project settings

## Setup (about 15 minutes)

### 1. Put the files on GitHub
1. github.com, click **+**, then **New repository**. Name it `desk-journal`. Public or private both work.
2. Unzip the download. On the repo page click **uploading an existing file** and drag in everything inside the folder (`api`, `public`, `package.json`, `vercel.json`, `README.md`). Keep the `api` and `public` folders intact.
3. Click **Commit changes**.

### 2. Create the Vercel project
1. vercel.com, **Add New**, then **Project**, and import your `desk-journal` repo.
2. Leave Framework as **Other** and don't add any build command. Click **Deploy**.
   The first deploy will load, but login won't work until steps 3 and 4 are done.

### 3. Create the private storage
1. Open your project, then the **Storage** tab.
2. **Create Storage**, choose **Blob**, click **Continue**, and set access to **Private**.
3. Create it and connect it to this project (all environments).

### 4. Set your username and password
1. Project, **Settings**, **Environment Variables**.
2. Add `JOURNAL_USER` (the username you want) and `JOURNAL_PASS` (a long password).
3. Go to **Deployments**, open the latest one's menu, and click **Redeploy**. Settings only apply after a redeploy.

### 5. Log in
Open your site, sign in, set your starting capital, and log a trade. The badge at the top should show "Synced".

## Moving your old local data
If you have trades saved in the older no-login version, use **Export backup** there. Then, on this site after logging in, click **Import backup**. Old screenshots are shrunk and uploaded automatically.

## How it behaves
- Changes save in your browser first and sync to the cloud a moment later. If you're offline, it retries.
- If you log in on two devices, trades are merged. Deleting a trade removes it everywhere.
- Screenshots are shrunk in your browser before upload, which keeps you well inside the free 1 GB.
- Logins last about 90 days. Changing `JOURNAL_PASS` logs out every device.

## Limits to know
- Free Vercel Blob has monthly operation and storage limits. If you pass them, Blob is paused for 30 days, with no charge.
- Vercel's free plan is for personal, non-commercial use.
- This is a simple single-user login. Use a long, unique password.
- Deleting a trade doesn't delete its screenshots from storage.
