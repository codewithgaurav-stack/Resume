# Gaurav Kumar — Interactive MERN Resume Builder

A compact, single-page A4 MERN full-stack resume web application with live edit mode, category-based technical skill management, local caching, backend persistence, sharing, and print/PDF export.

## Live Demo & Repository

- **Live Application:** [https://gaurav-resume-frontend.onrender.com](https://gaurav-resume-frontend.onrender.com)
- **GitHub Repository:** [https://github.com/codewithgaurav-stack/Resume](https://github.com/codewithgaurav-stack/Resume)

## Features

- **Single-Page A4 Layout:** Clean typography, balanced spacing, and print-ready `@page` / `@media print` styling for one-page A4 exports.
- **Interactive Edit Mode:** Toggle editing to add/remove skills by category, manage projects and education details, and update resume content smoothly.
- **Persistence & Caching:** Supports `localStorage` caching alongside backend API persistence (`persistResume`) with MongoDB.
- **PDF Export & Sharing:** Built-in print/PDF support (`window.print`) and shareable resume links.

## Tech Stack

- **Frontend:** React (Vite), HTML5, CSS3
- **Backend:** Node.js, Express.js, REST APIs
- **Database & Hosting:** MongoDB Atlas, Render (Static Site & Web Service)

## Project Structure

```text
Resume/
├── frontend/        # React + Vite client
├── backend/         # Node.js + Express + MongoDB API
└── README.md
