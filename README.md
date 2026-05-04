# Resume Builder

A free, browser-based resume builder. Type in the form on the left, watch a polished resume update live on the right, then download a print-ready PDF.

Built for non-technical users — no accounts, no sign-up, no cloud upload. Your data lives only in your browser.

## Features

- **Live preview** — every keystroke updates an A4-sized preview of your resume.
- **3 professional templates** — Modern (sidebar), Classic (serif), Minimal (timeline).
- **7 accent colors** — switch the look with one click.
- **Six sections** — Personal Info, Professional Summary, Work Experience, Education, Skills, Projects.
- **Reorder & delete** — move bullets, jobs, and entries up and down freely.
- **One-click PDF** — exports through the browser's print dialog at native A4 quality.
- **Autosave** — your work is stored in localStorage; refreshing the page keeps everything.
- **Save / Load JSON** — back up your resume to a file, or move it between browsers/devices.
- **Friendly inline tips** — short writing hints in each section help you fill it in well.
- **Mobile-friendly** — Edit / Preview tab switcher on small screens.

## Tech stack

- [React 18](https://react.dev/) + [Vite](https://vitejs.dev/) — fast dev server and build
- [Tailwind CSS](https://tailwindcss.com/) — utility styling
- [Zustand](https://github.com/pmndrs/zustand) — small state store with localStorage persistence
- [Lucide](https://lucide.dev/) — icons

No backend required. Everything runs client-side.

## Getting started

Requirements: Node.js 18+ and npm.

```bash
npm install      # install dependencies
npm run dev      # start the dev server at http://localhost:5173
npm run build    # production build to ./dist
npm run preview  # serve the production build locally
```

## Deploying

The `npm run build` output in `dist/` is fully static. Drop it on any host:

- **Vercel / Netlify** — point at the repo, set build command `npm run build`, publish directory `dist`.
- **GitHub Pages** — push the `dist/` folder to the `gh-pages` branch.
- **Any static file server** — just serve `dist/`.

## How to export a PDF

1. Click **Download PDF** in the top-right of the toolbar.
2. The browser print dialog opens with only the resume page visible.
3. Choose **Save as PDF** as the destination, then **Save**.

For best results: use Chrome, Edge, or Safari, set margins to **None**, and turn off "headers and footers".

## How "Save JSON" / "Load JSON" works

- **Save JSON** downloads your resume data as a small `.json` file. Treat it as a backup.
- **Load JSON** opens a file picker; pick the file you saved earlier and your resume is restored.
- This is the easiest way to move your resume between browsers, devices, or laptops.

## Project structure

```
src/
├── App.jsx                    # Top-level layout (toolbar + sidebar + preview)
├── main.jsx                   # React entry point
├── index.css                  # Tailwind base + print styles
├── store.js                   # Zustand store with localStorage persistence
├── data/
│   └── sampleData.js          # Default sample resume + empty resume
└── components/
    ├── Toolbar.jsx            # Top bar: template, color, save/load, PDF
    ├── Sidebar.jsx            # Form sections wrapper
    ├── Preview.jsx            # Auto-scaling A4 preview
    ├── sections/              # One file per editable section
    │   ├── PersonalSection.jsx
    │   ├── SummarySection.jsx
    │   ├── ExperienceSection.jsx
    │   ├── EducationSection.jsx
    │   ├── SkillsSection.jsx
    │   └── ProjectsSection.jsx
    ├── templates/             # One file per resume design
    │   ├── ModernTemplate.jsx
    │   ├── ClassicTemplate.jsx
    │   └── MinimalTemplate.jsx
    └── ui/                    # Shared form primitives
        ├── Field.jsx
        └── Section.jsx
```

## Privacy

The app does not send your data anywhere. Everything is stored in your own browser's localStorage. Clearing your browser data (or clicking **Clear**) removes it permanently — that's why **Save JSON** exists.

## License

MIT
