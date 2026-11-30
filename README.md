# Le Quan Hoang Nam — Interactive CV & Engineering Portfolio

Interactive, recruiter-friendly online CV built with **ReactJS + Vite + Tailwind CSS**.

## Features
- **Bilingual (EN / VI)** instant switch with saved preference
- **Light & Dark Mode** with automatic OS preference detection
- **A4 Print / Export PDF** (`@media print` layout optimized for HR)
- **One-click Copy** for Email & Phone with toast feedback
- **Interactive Experience & Filterable Projects** (`All`, `Full-Stack`, `Backend & APIs`, `Frontend & AI`)
- **Zero-config GitHub Pages CI/CD** via `.github/workflows/deploy.yml`

## Local Development
```bash
npm install
npm run dev
```

## Custom Profile Photo (Optional)
By default, the avatar uses your GitHub avatar (`https://github.com/LEQUANHOANGNAM.png`) and falls back cleanly to your initials (`LN`).
To use your exact CV portrait photo, save it to `public/avatar.jpg` and add `'./avatar.jpg'` as the first entry of `avatarSources` in `src/data/cvData.js`.

## Deploy Free to GitHub Pages
1. Create a public repository on GitHub:
   - Recommended short URL: `LEQUANHOANGNAM.github.io` -> live at `https://lequanhoangnam.github.io/`
   - Or named `CV_Profile` -> live at `https://lequanhoangnam.github.io/CV_Profile/`
2. Push this folder:
   ```bash
   git remote add origin https://github.com/LEQUANHOANGNAM/CV_Profile.git
   git push -u origin main
   ```
3. In your GitHub repo: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
Every push to `main` automatically builds and publishes your public CV!
