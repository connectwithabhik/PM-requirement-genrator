# Deploy PM Requirements Generator to the Internet

Your app is a **Node.js server** (not just static files), so you need a host that can run Node. The API key goes in the host’s **environment variables**, not in code.

---

## Render: Click-by-click guide

### Part A: Put your code on GitHub (one-time)

1. **Create a new repo on GitHub**
   - Open: **[github.com/new](https://github.com/new)**
   - **Repository name:** e.g. `pm-requirements-generator`
   - Leave **Public** selected. Do **not** check “Add a README”.
   - Click **Create repository**.

2. **Push your project from your Mac**
   - Open **Terminal** (or Cursor’s terminal).
   - Run these commands one by one (replace `YOUR_USERNAME` and `YOUR_REPO_NAME` with your GitHub username and repo name):

   ```bash
   cd "/Users/abhiksmac/Desktop/PM - Complete System"
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
   git push -u origin main
   ```

   - If it asks for login, use your GitHub username and a **Personal Access Token** (not your password). You can create a token at: GitHub → **Settings** → **Developer settings** → **Personal access tokens**.
   - Your `.env` is in `.gitignore`, so it will **not** be pushed. You’ll add the API key on Render.

---

### Part B: Render – sign up and create the service

3. **Go to Render**
   - Open: **[render.com](https://render.com)**
   - Click **Get Started for Free** (or **Sign In** if you have an account).
   - Sign up with **GitHub** (easiest): click **Sign up with GitHub** and authorize Render.

4. **Create a new Web Service**
   - On the Render **Dashboard**, click the blue **New +** button (top right).
   - In the menu, click **Web Service**.

5. **Connect your GitHub repo**
   - You’ll see “Create a new Web Service” and a list of repos.
   - If you don’t see your repo, click **Configure account** and make sure Render has access to the right GitHub account/repos.
   - Find your repo (e.g. `pm-requirements-generator`) and click **Connect** next to it.

6. **Configure the service**
   - **Name:** Type a name (e.g. `pm-requirements-generator`). This will be in your URL.
   - **Region:** Leave default (e.g. Oregon).
   - **Branch:** Leave `main` (or the branch you pushed).
   - **Runtime:** Select **Node**.
   - **Build Command:** Type: `npm install`
   - **Start Command:** Type: `npm start`
   - **Instance type:** Select **Free**.

7. **Add your API key (Environment variables)**
   - Scroll down to the **Environment** section.
   - Click **Add Environment Variable**.
   - **Key:** Type exactly: `ANTHROPIC_API_KEY`
   - **Value:** Paste your Anthropic API key (the same value you have in your local `.env` file).
   - Click **Add** (or the +) to save that variable.

8. **Deploy**
   - Scroll to the bottom.
   - Click the blue **Create Web Service** button.
   - Render will clone your repo, run `npm install`, then `npm start`. This takes 1–3 minutes.
   - Watch the **Logs** tab for progress. Wait until you see something like “Your service is live at …”.

9. **Open your live site**
   - At the top of the page you’ll see a URL like: **https://pm-requirements-generator.onrender.com**
   - Click it (or copy and open in a new tab). That’s your app on the internet.

---

### Part C: After deploy (optional)

10. **Change settings or key later**
    - In Render Dashboard, click your **service name**.
    - **Environment** tab → add or edit `ANTHROPIC_API_KEY`.
    - **Settings** tab → change Build/Start commands or name.
    - After saving, Render will **auto-redeploy** (or click **Manual Deploy** → **Deploy latest commit**).

11. **Redeploy after you change code**
    - Push changes to GitHub: `git add .` → `git commit -m "Update"` → `git push`.
    - Render will redeploy automatically (or trigger **Manual Deploy** from the dashboard).

**Note:** On the free tier, the app may **sleep** after ~15 minutes of no traffic. The first visit after that can take 30–60 seconds to wake up; then it’s fast.

---

## Option 2: Railway

1. **Code on GitHub** (same as step 1 above).

2. **Railway account**
   - Go to [railway.app](https://railway.app) and sign up.

3. **New project**
   - **New Project** → **Deploy from GitHub repo** → select your repo.
   - Railway will detect Node and try to run it.

4. **Set the API key**
   - Click your service → **Variables** tab.
   - Add variable: `ANTHROPIC_API_KEY` = your key.

5. **Start command** (if needed)
   - **Settings** → ensure start command is `npm start` (or leave default).

6. **Get the URL**
   - **Settings** → **Generate Domain** (or use the one Railway gives you). You’ll get a URL like `https://your-app.up.railway.app`.

---

## Security checklist

- **Never** commit `.env` or paste your API key into the repo. (`.gitignore` already excludes `.env`.)
- Add the key only in the host’s **Environment Variables** / **Secrets**.
- If the site is public, anyone who has the URL can use your app (and your Anthropic usage). For private use, consider auth or a private link later.

---

## Quick reference

| Step              | What to do |
|------------------|------------|
| Code online      | Push project to GitHub (without `.env`). |
| Pick a host       | Render or Railway (both have free tiers). |
| Set API key       | In the host’s UI: add `ANTHROPIC_API_KEY`. |
| Build / start     | Build: `npm install`. Start: `npm start`. |
| Your live site   | Use the URL the host gives you (e.g. `https://...onrender.com`). |
