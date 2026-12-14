# ADELA ROCKS · 65 Years Strong

Official web invitation & event program site for **Adela Serra Ty Memorial Medical Center's 65th Anniversary & 2026 Year-End Celebration**.

## Features
- **Rock-Gala Hero & Live Countdown** showcasing the official `ADELA ROCKS: 65 Years Strong` banner
- **Official Invitation & Event Details** with `.ics` Add-to-Calendar export
- **Timed Program Flow** (Part I Performance Review & Part II Acts I–IV) with category tabs and print/PDF support
- **Our History (1961–2026)** covering the Old & New ASTMMC Buildings, milestones, and highlights
- **Dress Code & FAQ Accordion**
- **Zero-build static setup** using relative paths (`./`), ready for **GitHub Pages**, **Vercel**, or **Laragon**

## Customizing Event Details
Edit `data.js` to update:
- Event date/time (`targetDateISO`, `displayDate`, `gatesOpen`, `showTime`)
- Venue name and campus/hall address
- Program acts, speakers, and performers
- Milestones, highlights, and FAQs

## Hosting on GitHub & Vercel

### 1. Push to GitHub
```bash
git init
git add .
git commit -m "Initial commit: Adela Rocks 65 web invitation & program site"
git branch -M main
git remote add origin https://github.com/<your-username>/adelarocks65.git
git push -u origin main
```

### 2. Deploy on Vercel
1. Go to [vercel.com/new](https://vercel.com/new) and import your `adelarocks65` GitHub repository.
2. Leave **Framework Preset** as `Other`, **Build Command** empty, and **Output Directory** as `./`.
3. Click **Deploy** — every `git push` to `main` will automatically redeploy.

### Optional: GitHub Pages
In your GitHub repository, open **Settings → Pages**, choose **Deploy from a branch**, select `main` and `/ (root)`, and save.
