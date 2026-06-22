# Job Portal (React + Vite)

A responsive job listing detail page built with React, cloned from an apna.co job posting.

## Setup

```bash
npm install
npm run dev
```

Open the printed local URL (usually http://localhost:5173) in your browser.

## Build for production

```bash
npm run build
npm run preview
```

## Structure

- `src/JobPortal.jsx` — main page component (header, job details, similar jobs, FAQs, footer)
- `src/main.jsx` — React entry point
- `src/index.css` — base/reset styles

## Notes

- Icons from `lucide-react`
- Fully responsive: desktop, tablet (≤1024px), and mobile (≤640px) breakpoints
- All styling is inline JS objects + a `<style>` tag for media queries — no Tailwind/CSS framework required
