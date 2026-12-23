# Jyothsna Manthena — Developer Portfolio

A modern, responsive dark developer portfolio built exclusively with **HTML5**, **CSS3**, and **Vanilla JavaScript** — zero frameworks, zero CSS libraries, and centralized data management.

## Project Structure

```text
portfolio/
├── index.html          # Semantic HTML5 layout and SEO metadata
├── style.css           # Dark glassmorphism theme, animations, and responsive styles
├── script.js           # Centralized portfolioData object + dynamic rendering & UI logic
├── assets/
│   ├── README.txt      # Instructions for adding your real assets
│   ├── profile.jpg     # (Add yours) Professional profile photo
│   └── resume.pdf      # (Add yours) Resume PDF for the Download Resume button
└── README.md
```

## Quick Setup

1. **Add your assets** inside the `assets/` folder:
   - Save your real photo as `assets/profile.jpg`. (Until added, the site gracefully displays a clean `JM` placeholder card.)
   - Save your resume PDF as `assets/resume.pdf` so the **Download Resume** buttons work immediately.
2. **Open the site**:
   - Double-click `index.html`, or run a local static server (for example, `npx serve .` or VS Code Live Server) inside the `portfolio/` directory.

## Easy Customization (`script.js`)

All personal details and section content live inside the `portfolioData` object at the top of `script.js`:

- **Social Links**: Add your real profile URLs to `portfolioData.socialLinks` (`linkedin` and `github`). While empty, clicking those buttons displays a helpful reminder toast instead of navigating to a fake URL.
- **Project Links**: Add real `githubUrl` and/or `liveUrl` values inside `portfolioData.projects`. Buttons only appear when valid `https://` URLs are provided.
- **Skills, Projects, Education, Certifications, Achievements**: Edit, reorder, or add entries directly in their arrays — the UI updates automatically without editing `index.html`.
- **Contact Form Backend**: By default, `portfolioData.contact.formEndpoint` is empty. The form clearly communicates that no backend is connected yet and offers one-click **Open in Email App (`mailto:`)** and **Copy Message** buttons. When you are ready to send messages directly from the page, paste a Formspree (or compatible JSON POST) endpoint URL into `portfolioData.contact.formEndpoint`.

## Features

- Futuristic midnight-navy dark theme (`#080B16`) with electric purple (`#8B5CF6`) and neon blue (`#38BDF8`) accents
- Glassmorphism cards with subtle gradient borders and pointer-follow spotlight glow
- Sticky glassmorphic navigation bar with active section highlighting and mobile hamburger menu
- Hero typing animation cycling through key roles
- Custom inline SVG illustrations for all four projects
- Animated vertical education timeline
- Animated `200+` LeetCode achievement counter
- Scroll reveal animations and minimal page loader
- Circular scroll-progress back-to-top button
- Copy-to-clipboard buttons for email and phone with toast feedback
- Accessible keyboard navigation, skip link, semantic landmarks, and full `prefers-reduced-motion` support
- Responsive layout tested for desktop, laptop, tablet, and mobile viewports

## Note on Assets & Resume Data

No resume PDF file was present in the workspace when this project was generated, so all personal details, projects, education entries, certifications, achievements, and contact details were populated directly from the information provided in the prompt without fabricating any additional facts, URLs, certificate IDs, or skill percentages.
