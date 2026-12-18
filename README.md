# Vishwa Solanki — Personal Developer Portfolio

An **Obsidian Minimal** personal portfolio website built with plain HTML, CSS, and JavaScript (no frameworks, no build step) for **Vishwa Solanki**, first-year B.Tech Computer Science & Engineering (AI & ML) student at **Newton School of Technology**.

---

## Project Structure

```text
vishwa-portfolio/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── assets/
│   ├── images/
│   │   └── profile.webp
│   ├── icons/
│   │   ├── code.svg
│   │   ├── neural.svg
│   │   ├── spark.svg
│   │   ├── terminal.svg
│   │   └── web.svg
│   └── resume.pdf
├── favicon.svg
├── sitemap.xml
├── robots.txt
└── README.md
```

---

## 1. Running the Website Locally

Because this is a static website with zero build tools, any static HTTP server works:

```bash
cd vishwa-portfolio
python3 -m http.server 8000
```

Then open `http://localhost:8000` in your browser.

*(Alternatively, with Node.js installed: `npx serve .`)*

---

## 2. Adding or Replacing Your Profile Photo

A clean obsidian monogram placeholder currently sits at `assets/images/profile.webp`.

1. Export or convert your portrait photo to `.webp` (recommended portrait aspect ratio `5:6`, e.g., `800×960` px).
2. Replace `assets/images/profile.webp` keeping the exact filename.
3. Update the `alt` attribute on `.portrait-img` in `index.html` to describe your photo accurately.

---

## 3. Updating Projects, Skills, Timeline & Achievements

- **Skills & Currently Learning:** Edit the lists inside `<section id="skills">` in `index.html`.
- **Projects (`VoiceShield AI` & future projects):** Edit `<section id="projects">` in `index.html`. When a GitHub repository becomes public, add a standard `<a href="..." target="_blank" rel="noopener noreferrer">` button inside `.project-repo-state` and update the status badge.
- **Currently Building (`Student Mental Wellbeing AI`):** Edit `<section id="building">` in `index.html`.
- **Learning Journey:** Edit the `<ol class="timeline">` items inside `<section id="journey">` in `index.html`.
- **Achievements & Milestones:** `<section id="achievements">` is hidden by default (`hidden aria-hidden="true"`) until you have verified entries. Remove `hidden` and `aria-hidden="true"`, then fill in your verified Hackathon, College Competition, or WorldQuant BRAIN Alpha entries.
- **Resume PDF:** Replace `assets/resume.pdf` whenever you update your resume. Keep the filename `resume.pdf` so all download links continue working.

---

## 4. Configuring the Contact Form

By default, `#contact-form` in `index.html` has an empty `data-formspree-endpoint=""` attribute. When submitted, `js/script.js` validates inputs and opens the visitor's default email client (`mailto:vissolanki121@gmail.com`) with the subject and message pre-filled.

To enable direct in-page submissions via **Formspree**:

1. Create a free form at [https://formspree.io](https://formspree.io) linked to `vissolanki121@gmail.com`.
2. Copy your endpoint URL (e.g., `https://formspree.io/f/yourFormId`).
3. Open `index.html`, find `<form id="contact-form" ... data-formspree-endpoint="">`, and paste your URL into `data-formspree-endpoint`.

---

## 5. Connecting GitHub to Vercel & Deploying

1. Push the `vishwa-portfolio` directory contents to a GitHub repository under `@vissolanki121-collab` (so `index.html` is at the repository root, or set Vercel's **Root Directory** to `vishwa-portfolio`).
2. Sign in to [https://vercel.com](https://vercel.com) with GitHub.
3. Click **Add New → Project** and import your portfolio repository.
4. Configure project settings:
   - **Framework Preset:** `Other`
   - **Build Command:** *(leave empty)*
   - **Output Directory:** `.` *(or `vishwa-portfolio` if the repo wraps the folder)*
5. Click **Deploy**.
6. Under **Project Settings → Domains**, check whether `vishwasolanki.vercel.app` is available:
   - Subdomain availability on `*.vercel.app` depends on whether another Vercel project already claims it and **must be checked during deployment**.
   - If `vishwasolanki.vercel.app` is taken, choose an available alternative (e.g., `vishwa-solanki.vercel.app`) or connect a custom domain, then update the canonical, Open Graph, `sitemap.xml`, and `robots.txt` URLs to match your live domain.
7. Every subsequent `git push` to your main branch will automatically redeploy the updated site on Vercel.
