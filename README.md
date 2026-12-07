# DEVINTCO — Experimental Future Lab

> **We build digital experiences that move businesses forward.**

DEVINTCO is a digital design and engineering studio focused on helping businesses establish, improve, and grow their digital presence. This repository contains the source code for the DEVINTCO studio website.

The website presents the studio's services, philosophy, workflow, selected work, and contact information through an immersive, experimental visual direction.

## Live Website

- **Production:** https://devintco-eight.vercel.app
- **GitHub Repository:** https://github.com/lakshmisairamk/devintco

## About the Project

DEVINTCO's website is designed as an interactive digital laboratory rather than a conventional agency template. Its visual language combines a dark, atmospheric interface with metallic 3D forms, restrained neon accents, motion, and clear editorial typography.

The experience is built around a simple idea: a business website should do more than look attractive. It should communicate value, build credibility, make information easy to understand, and help visitors take the next step.

### Design Direction

- **Identity:** DEVINTCO — Experimental Future Lab
- **Visual language:** Dark graphite and deep navy environments, reflective metallic surfaces, and cyan, blue, violet, and restrained magenta lighting
- **Typography:** Inter, Space Grotesk, and JetBrains Mono
- **Experience:** Immersive 3D hero, responsive page layouts, subtle motion, and scroll-triggered reveals
- **Approach:** Experimental visuals supported by practical navigation, readable content, and clear calls to action

## Website Pages

| Route | Page | Purpose |
| --- | --- | --- |
| `/` | Home | Introduces DEVINTCO, its visual identity, capabilities, and selected work |
| `/services` | Services | Presents the studio's services, starting packages, and workflow |
| `/about` | About | Explains the studio's positioning, philosophy, and approach |
| `/portfolio` | Portfolio | Showcases selected work and project information |
| `/contact` | Contact | Provides contact details and project enquiry options |

The application also contains experimental development routes for testing visual concepts. These routes are guarded by Vite's development-mode check and are not intended to be public production pages:

- `/hero-lab`
- `/preview-3d`
- `/preview-convergence`
- `/preview-nexus-core`
- `/preview-horizon`
- `/preview-v4/home`
- `/preview-v4/services`
- `/preview-v4/about`
- `/preview-v4/portfolio`
- `/preview-v4/contact`

## Features

- **Custom 3D Living Mark:** A purpose-built, extruded DEVINTCO mark rendered with Three.js and React Three Fiber.
- **Cinematic hero experience:** Reflective metallic materials, studio lighting, a controlled entrance animation, and subtle movement.
- **Responsive layouts:** Page structures designed to adapt across desktop and mobile screen sizes.
- **Scroll-based reveals:** Reusable reveal behaviour for sections and cards, with reduced-motion support.
- **Reusable UI components:** Shared navigation, footer, buttons, cards, section headers, backgrounds, and layout components.
- **Project showcase:** A structured portfolio presentation using reusable project-card components.
- **Client enquiry links:** Email, telephone, and WhatsApp contact actions.
- **Route-aware page metadata:** Page titles and descriptions are updated for the main routes.
- **Single-page application routing:** React Router handles page navigation, with a Vercel rewrite for direct route access.
- **Development-only visual experiments:** Separate routes allow 3D and layout explorations without exposing those experiments as production pages.

## Technology Stack

| Technology | Role |
| --- | --- |
| React 19 | Component-based user interface |
| Vite 8 | Development server and production build |
| JavaScript (ES modules) | Application logic |
| Tailwind CSS 4 | Utility-first styling |
| React Router 7 | Client-side routing |
| Three.js | 3D rendering |
| React Three Fiber | React renderer for Three.js |
| Drei | Helpers and abstractions for React Three Fiber |
| ESLint | Code-quality and lint checks |
| Vercel | Production hosting and deployment |

## Getting Started

### Prerequisites

Install the following before running the project:

- [Node.js](https://nodejs.org/) — use a current LTS release
- npm — included with Node.js
- Git

Check that Node.js and npm are available:

```bash
node --version
npm --version
```

### 1. Clone the repository

```bash
git clone https://github.com/lakshmisairamk/devintco.git
cd devintco
```

### 2. Install dependencies

```bash
npm install
```

### 3. Start the development server

```bash
npm run dev
```

Vite will print a local development URL in the terminal, usually:

```text
http://localhost:5173
```

Open that address in your browser. The development server supports hot module replacement, so most source changes appear without a full page reload.

## Available Scripts

Run these commands from the project root:

| Command | Description |
| --- | --- |
| `npm run dev` | Starts the Vite development server |
| `npm run build` | Creates the optimized production build in `dist/` |
| `npm run preview` | Serves the production build locally for verification |
| `npm run lint` | Runs ESLint across the project |

To verify a production build locally:

```bash
npm run build
npm run preview
```

## Project Structure

The main application is organized by responsibility:

```text
devintco/
├── public/
│   ├── favicon.svg
│   └── icons.svg
├── src/
│   ├── assets/
│   │   └── devintco-mark.svg
│   ├── components/
│   │   ├── cards/
│   │   │   ├── ExperimentCard.jsx
│   │   │   ├── OfficialProjectCard.jsx
│   │   │   └── ServiceCard.jsx
│   │   ├── home/
│   │   ├── mark/
│   │   │   ├── LivingMark.jsx
│   │   │   ├── LivingMarkHero.jsx
│   │   │   ├── LivingMarkScene.jsx
│   │   │   └── ...
│   │   ├── ui/
│   │   │   ├── Button.jsx
│   │   │   ├── Reveal.jsx
│   │   │   ├── ScrollToTop.jsx
│   │   │   └── ...
│   │   ├── Footer.jsx
│   │   └── Navbar.jsx
│   ├── data/
│   │   └── officialContent.js
│   ├── layouts/
│   │   ├── MainLayout.jsx
│   │   └── PreviewV4Layout.jsx
│   ├── pages/
│   │   ├── previewV4/
│   │   │   ├── PreviewHomeV4.jsx
│   │   │   ├── PreviewServicesV4.jsx
│   │   │   ├── PreviewAboutV4.jsx
│   │   │   ├── PreviewPortfolioV4.jsx
│   │   │   └── PreviewContactV4.jsx
│   │   └── ...
│   ├── utils/
│   │   └── usePageMeta.js
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
├── package-lock.json
├── vercel.json
└── vite.config.js
```

### Key areas

- `src/App.jsx` — Defines application routes and separates development-only experiments from production routes.
- `src/pages/previewV4/` — Contains the five page components currently used by the production website.
- `src/components/mark/` — Contains the custom 3D Living Mark, geometry generation, lighting, scene, layout, and fallback components.
- `src/components/ui/` — Contains reusable interface behaviour such as buttons, scroll handling, and reveal animations.
- `src/components/cards/` — Contains reusable service and project presentation components.
- `src/data/officialContent.js` — Central source for studio copy, capabilities, workflow, packages, and official project information.
- `src/layouts/` — Shared page layouts, including the main site shell.
- `src/utils/` — Shared utility logic, including page metadata handling.

## 3D Experience and Motion

The Living Mark is a custom 3D treatment of the DEVINTCO identity. Its geometry is generated from the studio's SVG mark and rendered in a React Three Fiber scene.

The experience includes:

- Extruded geometry with bevelled surfaces
- Reflective metallic materials and layered studio lighting
- A controlled entrance animation followed by subtle movement
- Colour and lighting variation as the page scrolls
- A fallback presentation for cases where the 3D experience cannot run
- Reduced-motion considerations for visitors who prefer less animation

The site also uses an Intersection Observer-based reveal component to bring selected content into view as visitors scroll.

## Content and Portfolio Notes

The studio website describes services including website design and development, business websites, e-commerce development, UI/UX design, custom web applications, website redesign, integrations and automation, and maintenance and support.

The portfolio page is intended to present selected work. The current official project content includes the Scalez Icecream project. Experimental visuals and development concepts should not be presented as completed client projects unless they have been formally approved as portfolio work.

## Contact

For project enquiries and studio communication:

- **Email:** [devintcolabs@gmail.com](mailto:devintcolabs@gmail.com)
- **Phone:** [+91 7702 325 934](tel:+917702325934)
- **WhatsApp:** [Start a conversation](https://wa.me/917702325934)
- **Location:** Amaravati, Andhra Pradesh, India
- **Engagement:** Global client enquiries

## Deployment

The production website is hosted on Vercel:

https://devintco-eight.vercel.app

The repository includes a `vercel.json` rewrite that directs application routes to `index.html`, allowing React Router pages to load when opened directly or refreshed.

The project is configured for Git-based deployment. When the connected production branch is updated, Vercel can automatically create a new deployment.

For a manual production build:

```bash
npm run build
```

The generated static site is written to the `dist/` directory.

## Important Implementation Notes

- The contact form UI is currently a frontend demonstration. It does not, by itself, deliver submissions to an email inbox or database. Email, telephone, and WhatsApp links are separate contact actions.
- No environment variables are required for the currently documented local setup.
- Keep experimental routes development-only unless they are intentionally reviewed and approved for production.
- Keep official portfolio entries accurate and distinguish completed client work from internal explorations.
- Do not commit private credentials, API keys, or local environment files.

## Contributing and Development

This repository is the codebase for the DEVINTCO studio website. If you are working on it:

1. Create a focused branch for a change.
2. Keep shared components reusable and page content consistent.
3. Check responsive behaviour at desktop and mobile widths.
4. Respect reduced-motion preferences when adding animation.
5. Run the production build before proposing a change:

   ```bash
   npm run build
   ```

6. Review the changed files before committing or pushing.

## License

No open-source license has been specified in this repository yet. Unless a license is added, the source remains subject to the repository owner's rights and should not be assumed to be available for unrestricted reuse.

---

**DEVINTCO — Experimental Future Lab**  
*Ideas. Design. Develop. Grow.*
