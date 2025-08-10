# Tanmay Kadlag — Static Portfolio (GitHub Pages)

This repository contains a single-page, production-ready static portfolio for **Tanmay Kadlag**. Drop the files into a Git repository, add your resume and photo (names below), configure a contact form provider (Formspree or Netlify Forms is recommended), and publish with GitHub Pages.

---
## Files included in this repo
- `index.html` — main single-page site (semantic, accessible, responsive)
- `styles.css` — minimal modern styles with dark/light mode
- `script.js` — form handling, theme toggling, image load handling
- `manifest.json` — optional PWA metadata
- `robots.txt` — robots rules (optional)

> **Place these additional assets in the same folder (root of repo):**
> - `Tanmay_Kadlag_Resume.pdf` (the resume PDF)  — **required** for the "Download Resume" button to work
> - `tanmay_kadlag_photo.jpg` (headshot image)  — **required** for the hero photo

Make sure filenames match exactly (case-sensitive on some hosts). If you rename files, update `RESUME_FILENAME` in `script.js` and the `<img>` src in `index.html` accordingly.

---
## Quick local preview
1. Clone this directory or copy files into a folder.
2. Serve locally for form testing with a static server (recommended):

```bash
# If you have Node installed
npx http-server -p 8080
# then open http://localhost:8080
