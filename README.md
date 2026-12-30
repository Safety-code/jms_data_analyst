# Joseph Mensah — Portfolio Website

Personal portfolio of **Joseph Mensah**, focused on **Computer Networking (CCNA Track)**, **Distributed Systems & Blockchain (Hyperledger Fabric & IPFS)**, **Linux & Security**, **Data Analytics**, and **Software Engineering (Python, Go, SQL, C# / .NET, React)**.

Live on Vercel: [https://jms-data-analyst.vercel.app](https://jms-data-analyst.vercel.app)

## Features

- **Home (`/`)**: Computer Networking hero positioning, full-color portrait, direct Proton Drive resume PDF link, enlarged social links (LinkedIn, GitHub, Medium, X, Contact), and categorized technical skills.
- **About (`/about`)**: Background across Computer Networking, Hyperledger Fabric/IPFS thesis work, Linux security, data analytics, and software development, paired with highlight metrics and Areas of Expertise.
- **Projects (`/projects`)**: Real networking labs, blockchain thesis repository, and in-progress C# / .NET architecture with 16:9 glassmorphic preview cards and external links to Medium walkthroughs and GitHub.
- **Blog (`/blog`)**: All 8 published stories from [Medium (@jomens136)](https://medium.com/@jomens136) with 16:9 preview artwork, topic tags, and interactive category filtering (`All`, `Networking`, `Linux`, `Security & CTF`).
- **Contact Form (`#contact`)**: Footer contact section wired to FormSubmit (`safetymens98@gmail.com`) with loading/success/error states and spam honeypot protection.
- **Vercel SPA Routing**: `vercel.json` catch-all rewrite ensures direct visits and refreshes on `/about`, `/projects`, and `/blog` resolve cleanly without 404 errors.

## Tech Stack

- **Framework**: React 19 + Vite 8
- **Routing**: React Router 7 (`BrowserRouter`)
- **Styling**: Tailwind CSS v4 (`@tailwindcss/vite` + `@theme` design tokens in `src/index.css`)
- **Typography**: `Hanken Grotesk` & `Geist` (Google Fonts)
- **Deployment**: Vercel

## Project Structure

```text
├── public/
│   └── favicon.svg
├── src/
│   ├── assets/
│   │   ├── safety.jpg
│   │   └── previews/          # 16:9 project & blog preview artwork
│   ├── components/
│   │   ├── Navbar.jsx
│   │   └── Footer.jsx
│   ├── data/
│   │   └── posts.js           # Medium stories & categories
│   ├── pages/
│   │   ├── HomePage.jsx
│   │   ├── AboutPage.jsx
│   │   ├── ProjectsPage.jsx
│   │   └── BlogPage.jsx
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── vercel.json                # SPA fallback rewrites
└── vite.config.js
```

## Local Development

```bash
npm install
npm run dev
```

## Lint & Production Build

```bash
npm run lint
npm run build
npm run preview
```
