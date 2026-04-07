# ROLE//READY

A brutalist resume builder with live preview, structured editing, and export-ready formatting.

---

## Overview

ROLE//READY is a modern resume builder designed for speed, clarity, and real-world usability. It combines a structured editor with a live preview system, allowing users to build and refine resumes in a focused, efficient workflow.

The application emphasizes strong UX, clean architecture, and practical output for actual job applications.

---

## Features

* Live editing with instant preview
* Multiple resume templates (Brutal Minimal, Editorial, Compact Professional)
* Section-based builder (Experience, Education, Projects, Skills)
* Bullet-based experience editing
* Collapsible editor sections for better usability
* Mobile editor/preview toggle
* Print + PDF export (optimized for standard letter format)
* Local autosave (persistent state)

---

## Tech Stack

* React + Vite
* TypeScript
* Tailwind CSS
* Context API (custom state management)

---

## Architecture

The project follows a feature-driven structure:

```
src/
├── app/                # App setup, providers, routing
├── components/         # Shared UI components (buttons, cards, inputs)
├── features/
│   ├── resume-builder/ # Editor logic & UI
│   ├── resume-preview/ # Template rendering system
│   ├── export-resume/  # Print / export utilities
│   └── template-gallery/
├── hooks/              # Custom hooks
├── pages/              # Route-level components
├── types/              # Shared TypeScript types
└── styles/             # Global + theme styles
```

---

## Key Highlights

* **Separation of concerns** between editing and rendering (builder vs preview)
* **Template system** with interchangeable layouts
* **Reusable UI components** with a consistent brutalist design system
* **Responsive workspace layout** with mobile-first improvements
* **Print-optimized output** for real resume use

---

## Running Locally

```bash
npm install
npm run dev
```

---

## Future Improvements

* Drag-and-drop section reordering
* AI-assisted bullet generation
* Multiple resume profiles
* Cloud saving / authentication
* Advanced template customization

---

## Author

Luis Fonseca
Software Engineering @ WGU
