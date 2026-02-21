# Prime Ecom — Deploy to GitHub & Vercel

## 1. Create GitHub repository

1. Go to [github.com/new](https://github.com/new)
2. Set **Repository name** to `Prime-Ecom`
3. Choose **Public**
4. Do **not** add a README, .gitignore, or license
5. Click **Create repository**

## 2. Push to GitHub

Open a terminal in the project folder (`c:\Users\condor\Desktop\Prime-ecom\app`) and run:

```powershell
# Initialize git (if not already)
git init

# Add all files
git add .

# First commit
git commit -m "Initial commit: Prime Ecom"

# Add your GitHub repo as remote (replace YOUR_USERNAME with your GitHub username)
git remote add origin https://github.com/YOUR_USERNAME/Prime-Ecom.git

# Rename branch to main and push
git branch -M main
git push -u origin main
```

## 3. Deploy on Vercel

1. Go to [vercel.com/new](https://vercel.com/new)
2. Click **Import** next to your **Prime-Ecom** repository
3. Vercel will use these settings:
   - **Framework Preset:** Vite
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. Click **Deploy**
5. Vercel will build and deploy; you’ll get a URL like `prime-ecom-xxx.vercel.app`

## 4. Future updates

Push changes to trigger new deployments:

```powershell
git add .
git commit -m "Your commit message"
git push
```

Vercel will create preview deployments for branches and production deployments for `main`.

---

## Fix: "Repository does not contain the requested branch or commit"

This happens when the GitHub repo is empty or Vercel is looking at the wrong branch. Fix it step by step:

### 1. Use the correct project folder

Open PowerShell and go to your project:

```powershell
cd "c:\Users\condor\Desktop\Prime-ecom\app"
```

Confirm you see `package.json` and `src` here.

### 2. Re-create git and push

```powershell
# Remove old git if it exists (optional, if something went wrong)
Remove-Item -Recurse -Force .git -ErrorAction SilentlyContinue

# Initialize fresh git repo
git init

# Add all files
git add .

# Verify files are staged (you should see many files)
git status

# Create first commit
git commit -m "Initial commit: Prime Ecom"

# Add remote (replace YOUR_USERNAME with your real GitHub username)
git remote add origin https://github.com/YOUR_USERNAME/Prime-Ecom.git

# Use main branch (Vercel expects "main" by default)
git branch -M main

# Push to GitHub (may ask for login)
git push -u origin main
```

### 3. Check GitHub

1. Open `https://github.com/YOUR_USERNAME/Prime-Ecom`
2. You should see your code (package.json, src/, etc.)
3. The default branch should be **main**

### 4. Try Vercel again

1. Go to [vercel.com/new](https://vercel.com/new)
2. Import **Prime-Ecom** again
3. Ensure **Production Branch** is set to `main`
4. Click **Deploy**

### If push asks for credentials

- Use a [Personal Access Token](https://github.com/settings/tokens) instead of a password
- Or install [GitHub CLI](https://cli.github.com/) and run `gh auth login`
