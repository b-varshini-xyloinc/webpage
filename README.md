# XYLO4AI

XYLO4AI is a responsive website for exploring industry-focused AI solutions and requesting a consultation. It includes a React/Vite frontend and a small Express API.

## Features

- Landing page with benefits, solution listings, industry-specific services, consultation details, and contact form.
- Multi-step demo request form at `/request`.
- Animated robot watermarks on the demo request page, with reduced-motion support.
- Lucide icons and XYLO4AI robot artwork across the homepage.
- Lazy-loaded, interactive Three.js background with CSS fallbacks for unsupported or reduced-capability environments.
- API-backed solution list and lead submissions stored in local JSON files.

## Immersive 3D experience

The homepage and demo request page share a lazy-loaded React Three Fiber scene. Existing page content, branding, forms, and artwork remain in place, with the original CSS backgrounds available as fallbacks.

| Section | 3D experience |
| --- | --- |
| Hero | The original XYLO4AI robot floats, nods, lifts both arms, and waves against the page background. |
| Benefits | The camera pulls back through the particle field. Benefit cards use 3D-tilted illustrations and pointer-driven card tilt. |
| Solution Stack | Hover or focus a card to animate its original photograph in the side preview. The photo edges blend into the page background. Hover also tilts the card toward the pointer. On touchscreens, use **Preview**. |
| Industries | The original industry robot video plays in view with an animated cyan chest pulse. |
| Consultation and contact | The camera settles behind the existing illustration and forms. The demo request route uses the same scene behind its three-step form. |

Three.js and React Three Fiber render a layered environment, with Drei providing the reflection environment and perspective grid. A GLSL shader blends aurora lighting, a cursor-following glow, and a subtle scanning wave. Floating particles form an interconnected neural network and gently move away from the pointer. Metallic, clear-coated geometry and holographic rings add depth. GSAP ScrollTrigger moves the camera through the page and shifts scene lighting with scroll progress to keep transitions continuous between sections.

The scene is decorative and does not intercept pointer input. Mouse movement drives the camera, lighting, and nearby particles; on touch devices, the scene continues with automatic motion. Small screens and reduced-performance devices use fewer particles and a lower pixel ratio, and rendering pauses when the page is not visible. Reduced-motion preferences, data-saving mode, limited device resources, unsupported WebGL, or WebGL context loss disable the 3D scene and leave the page's lightweight CSS experience available. The industry video pauses when its section leaves view.

The robot and guide artwork lives in `public/images/`. The industry robot uses `industry-robot.webm` for playback and `industry-robot.webp` as its poster.

## Requirements

- Node.js 18 or later
- npm

## Run locally

Install dependencies:

```bash
npm ci
```

Start the API in one terminal:

```bash
npm run server
```

The API listens on `http://localhost:5000`.

Start the frontend in a second terminal:

```bash
npm run dev
```

Open the URL printed by Vite (typically `http://localhost:5173`). Vite proxies `/api` requests to the local API server.

On Windows, if PowerShell blocks the `npm` script, use `npm.cmd` in place of `npm`.
If PowerShell blocks `npx`, use `npx.cmd`.

## Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run server` | Start the Express API server |
| `npm run build` | Create a production frontend build in `dist/` |
| `npm run test:e2e` | Run the Playwright end-to-end suite |

## End-to-end tests

The Playwright suite runs the site in Chromium and checks normal rendering, WebGL context loss and fallback, reduced motion, low-memory and low-CPU devices, data-saving mode, mouse and touch interaction, responsive widths, rapid scrolling, navigation, and request-form steps.

After installing project dependencies, install the Playwright Chromium browser once:

```bash
npx playwright install chromium
```

Run the end-to-end tests:

```bash
npm run test:e2e
```

The test runner starts a temporary Vite server on port `4173`. Chromium uses SwiftShader flags to exercise WebGL in headless environments. Failure context is written to `test-results/`; generated test output is excluded from version control.

## API

| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/api/solutions` | Return the solution list from `server/data/solutions.json` |
| `POST` | `/api/leads` | Validate and save a contact or demo request to `server/data/leads.json` |

Vercel serves `/api/solutions` through `api/solutions.js`; the local development setup continues to use the Express API server.

## Project structure

```text
index.html
package.json
playwright.config.js
vite.config.js
public/
  images/
    consultation-phone-scene.svg
    footer-ai-badge.png
    footer-support-badge.png
    industry-robot.webm
    industry-robot.webp
    pointing-guide.png
    solutions/
      analytics.webp
      chat.webp
      commerce.webp
      social.webp
    xylo-robot.png
server/
  data/
    leads.json
    solutions.json
  index.js
src/
  App.jsx
  main.jsx
  style.css
  components/
    common/
      AdvancedBackground.css
      AdvancedBackground.jsx
      BackgroundRobots.css
      BackgroundRobots.jsx
      BrandIcon.css
      BrandIcon.jsx
      Button.css
      FormControls.css
      PointingGuide.css
      PointingGuide.jsx
      Typography.css
      pointerTilt.js
    experience/
      ExperienceCanvas.jsx
      ImmersiveExperience.css
      ImmersiveExperience.jsx
      SceneEnvironment.jsx
    home/
      BenefitsSection.css
      BenefitsSection.jsx
      ConsultationSection.css
      ConsultationSection.jsx
      ContactSection.css
      ContactSection.jsx
      HeroSection.css
      HeroSection.jsx
      IndustrySection.css
      IndustrySection.jsx
      SolutionPhoto.css
      SolutionPhoto.jsx
      SolutionsSection.css
      SolutionsSection.jsx
    icons/
      FeatureIcons.jsx
    layout/
      SiteFooter.css
      SiteFooter.jsx
      SiteHeader.css
      SiteHeader.jsx
  data/
    siteContent.js
  pages/
    HomePage.css
    HomePage.jsx
    RequestPage.css
    RequestPage.jsx
    useHomeScrollMotion.js
  providers/
    SolutionsProvider.jsx
tests/
  e2e/
    immersive-experience.spec.js
```
