# UNGDF Website

Official website for the **United Nations Global Development Fund (UNGDF)** — a The Hague-based multilateral development fund mobilizing global resources for sustainable development.

---

## Requirements

| Requirement | Version |
|-------------|---------|
| [Node.js](https://nodejs.org/) | v18 or higher |
| npm | comes with Node.js |

> **Tip:** The project declares `pnpm` as its package manager. Either `npm` or `pnpm` works fine.

---

## Running Locally

```bash
# 1. Install all dependencies
npm install

# 2. Start the development server
npm run dev
```

The site will open at **http://localhost:5173**

> If port 5173 is taken:
> ```bash
> npm run dev -- --port 5174
> ```

---

## Building for Production

```bash
npm run build
```

Output goes into `dist/`. A pre-built copy is also kept in `build/` — use that folder for deployment.

---

## Deploying to Hostinger (public_html)

1. Run `npm run build` (or use the existing `build/` folder)
2. In Hostinger File Manager, navigate to `public_html/`
3. Upload **all contents** of `build/` into `public_html/` (not the folder itself)
4. Make sure `.htaccess` is included — it handles React routing, caching, and security headers

> The `.htaccess` file ensures page refreshes and direct URL access work correctly on Apache.

---

## Pages

| Route | Page |
|-------|------|
| `/` | Home |
| `/about` | About UNGDF |
| `/programs` | Our Work (6 program areas) |
| `/grants` | Impact & Funding |
| `/careers` | Careers |
| `/contact` | Contact |

---

## Tech Stack

| Package | Version | Purpose |
|---------|---------|---------|
| `react` | ^19.1.0 | UI framework |
| `react-dom` | ^19.1.0 | DOM rendering |
| `react-router-dom` | ^7.7.1 | Client-side routing |
| `vite` | ^6.3.5 | Build tool & dev server |
| `tailwindcss` | ^4.1.7 | Utility-first CSS |
| `@tailwindcss/vite` | ^4.1.7 | Tailwind v4 Vite plugin |
| `lucide-react` | ^0.510.0 | Icons |
| `framer-motion` | ^12.15.0 | Animation library |
| `react-hook-form` | ^7.56.3 | Form handling |
| `zod` | ^3.24.4 | Schema validation |
| `@hookform/resolvers` | ^5.0.1 | Zod adapter for react-hook-form |
| `recharts` | ^2.15.3 | Charts |
| `sonner` | ^2.0.3 | Toast notifications |
| `class-variance-authority` | ^0.7.1 | Component variant styling |
| `clsx` | ^2.1.1 | Conditional classnames |
| `tailwind-merge` | ^3.3.0 | Tailwind class merging |
| `cmdk` | ^1.1.1 | Command palette |
| `date-fns` | ^4.1.0 | Date utilities |
| `embla-carousel-react` | ^8.6.0 | Carousel |
| `input-otp` | ^1.4.2 | OTP input |
| `next-themes` | ^0.4.6 | Theme switching |
| `react-day-picker` | 8.10.1 | Date picker |
| `react-resizable-panels` | ^3.0.2 | Resizable layout panels |
| `vaul` | ^1.1.2 | Drawer component |
| `@radix-ui/*` | various | Headless UI primitives (shadcn/ui) |

> Most Radix UI and utility packages are installed as part of the **shadcn/ui** component system. The site itself primarily uses Tailwind CSS, Lucide icons, and custom React components — the full list above is what `npm install` will pull in.

---

## Project Structure

```
src/
├── components/
│   ├── Navbar.jsx       # Fixed transparent → solid navbar
│   ├── Footer.jsx       # Dark footer with partner marquee
│   └── Reveal.jsx       # Scroll-triggered animation wrapper
├── hooks/
│   ├── useInView.js     # IntersectionObserver hook
│   └── useCountUp.js    # Animated number counter
├── pages/
│   ├── Home.jsx
│   ├── About.jsx
│   ├── Programs.jsx
│   ├── Grants.jsx
│   ├── Careers.jsx
│   └── Contact.jsx
└── index.css            # Global styles + animations
```

---

© 2025 UNGDF — United Nations Global Development Fund · The Hague, Netherlands
