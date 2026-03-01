# Push to GitHub — run these ONE AT A TIME

Open Terminal, go to the project folder, then run each line below **by itself** (press Enter after each). Wait for it to finish before running the next.

```bash
cd "/Users/abhiksmac/Desktop/PM - Complete System"
```

```bash
git init
```

```bash
git add .
```

```bash
git commit -m "Initial commit"
```

```bash
git branch -M main
```

```bash
git remote add origin https://github.com/connectwithabhik/PM-requirement-genrator.git
```

```bash
git push -u origin main
```

**If `git push` asks for login:** use your GitHub username and a Personal Access Token (not your password). Create one at: GitHub → Settings → Developer settings → Personal access tokens → Generate new token (classic). Give it `repo` scope.
