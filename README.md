# Tanuja Gurudatt Maske — Developer Portfolio

Personal portfolio website built with **React**, **Vite**, **Tailwind CSS**, and **Lucide React** using a modern Bento Grid layout.

## Tech Stack

- **Frontend:** React 18, HTML5, CSS3, JavaScript (ES6+)
- **Styling:** Tailwind CSS
- **Icons:** Lucide React
- **Build Tool:** Vite

## Folder Structure

```text
├── public/
│   ├── favicon.svg
│   └── resume/
│       └── Tanuja_Maske_Resume_Updated.pdf
├── src/
│   ├── assets/
│   │   ├── certificates/
│   │   ├── images/
│   │   └── resume/
│   ├── components/
│   │   ├── About.jsx
│   │   ├── CertificateModal.jsx
│   │   ├── Certifications.jsx
│   │   ├── Contact.jsx
│   │   ├── Education.jsx
│   │   ├── Experience.jsx
│   │   ├── Footer.jsx
│   │   ├── Hero.jsx
│   │   ├── Navbar.jsx
│   │   ├── ProjectModal.jsx
│   │   ├── Projects.jsx
│   │   ├── Reveal.jsx
│   │   └── Skills.jsx
│   ├── data/
│   │   ├── certificates.js
│   │   ├── profile.js
│   │   ├── projects.js
│   │   └── skills.js
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
├── tailwind.config.js
└── vite.config.js
```

## Run Locally

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Updating Assets

- **Resume PDF:** Replace `public/resume/Tanuja_Maske_Resume_Updated.pdf` with your final resume file (keep the exact filename).
- **Profile Photo:** Add your photo in `src/assets/images/` and replace the photo placeholder block in `src/components/Hero.jsx`.
- **Project Screenshots & Links:** Add screenshots in `src/assets/images/` and update `image`, `githubUrl`, and `liveUrl` in `src/data/projects.js`.
- **Certificates:** Add scanned certificate images or PDFs in `src/assets/certificates/` (or `public/certificates/`) and update `src/data/certificates.js`.

## Deployment (Vercel / Netlify)

- **Build command:** `npm run build`
- **Output directory:** `dist`
