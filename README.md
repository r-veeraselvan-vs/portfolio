# Veeraselvan — Personal Portfolio

A modern, responsive personal portfolio website built with React, TypeScript, Vite, and Tailwind CSS, featuring a White + Peacock color theme.

## Tech Stack

- **Framework:** React 19 + TypeScript
- **Build Tool:** Vite 6
- **Styling:** Tailwind CSS v4
- **Icons:** Lucide React
- **Animations:** Framer Motion

## Project Structure

```text
├── public/
│   ├── images/
│   │   └── veeraselvan-profile.jpg   # Enhanced profile portrait
│   ├── _redirects                    # Cloudflare Pages SPA fallback routing
│   └── favicon.svg                   # VR Peacock monogram favicon
├── src/
│   ├── components/
│   │   ├── About.tsx
│   │   ├── BeyondCoding.tsx
│   │   ├── Contact.tsx
│   │   ├── Education.tsx
│   │   ├── Experience.tsx
│   │   ├── Footer.tsx
│   │   ├── Hero.tsx
│   │   ├── Navbar.tsx
│   │   ├── NotFound.tsx
│   │   ├── Projects.tsx
│   │   └── Skills.tsx
│   ├── data/
│   │   └── portfolio.ts              # Editable portfolio content (projects, skills, experience)
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## Updating Portfolio Content

All personal info, Infovenz projects (`PX Form`, `Hub Suite`, `Park Pass Booking`, `PX Event Suite`, `PX Marketplace`), previous ThulirSoft projects, skills, interests, and education are stored in `src/data/portfolio.ts`. Edit that file directly to update project descriptions, contributions, or verified technologies.

## Local Development

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production (outputs to dist/)
npm run build

# Preview production build locally
npm run preview
```

## Cloudflare Pages Deployment

### Option 1: GitHub Integration (Recommended)

1. Push this repository to GitHub (on the `main` branch).
2. Log in to the **Cloudflare Dashboard** → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**.
3. Select your GitHub repository and configure the build settings:
   - **Framework preset:** `React (Vite)`
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
   - **Production branch:** `main`
4. Click **Save and Deploy**. Every future push to `main` will automatically trigger a new deployment.

### Option 2: Wrangler CLI Deployment

If you prefer deploying directly from your terminal without GitHub integration:

```bash
# Build the production bundle
npm run build

# Deploy dist/ to Cloudflare Pages
npx wrangler pages deploy dist --project-name veeraselvan-portfolio
```

> **Note on Contact Form:** This is a static website with direct `mailto:` and `tel:` links. If you later want an interactive contact form, integrate a static-friendly form service (such as Web3Forms, Formspree, or a Cloudflare Pages Function with Resend/MailChannels).
