# XYLO4AI

XYLO4AI is a responsive website for exploring industry-focused AI solutions and requesting a consultation. It includes a React/Vite frontend and a small Express API.

## Features

- Landing page with benefits, solution listings, industry-specific services, consultation details, and contact form.
- Multi-step demo request form at `/request`.
- Animated robot watermarks on the demo request page, with reduced-motion support.
- Lucide icons and XYLO4AI robot artwork across the homepage.
- API-backed solution list and lead submissions stored in local JSON files.

## Immersive homepage

The existing site used CSS tilt and scroll reveals, layered mascot images, a prerecorded industry robot loop, and animated backgrounds. The upgrade keeps the original artwork available in the lightweight view and reuses one scroll-driven WebGL scene on the homepage and demo request page.

| Section | 3D experience |
| --- | --- |
| Hero | The original XYLO4AI robot floats, nods, lifts both arms, and waves against the page background. |
| Benefits | The camera pulls back through the particle field while the benefit cards keep their existing tilt. |
| Solution Stack | Hover or focus a card to animate its original photograph in the side preview. The photo edges blend into the page background. Hover also tilts the card toward the pointer. On touchscreens, use **Preview**. |
| Industries | The original industry robot video plays in view with an animated cyan chest pulse. |
| Consultation and contact | The camera settles behind the existing illustration and forms. The demo request route uses the same scene behind its three-step form. |

Three.js and React Three Fiber render the background. Drei supplies the reflection environment and perspective grid. A GLSL aurora shader blends purple and blue energy; cursor-reactive particles form a connected neural network, with lightweight faceted shapes and holographic rings adding depth. GSAP ScrollTrigger moves the camera through the page, while the shader colors and section glows shift with scroll. The scene stays behind page content and does not intercept pointer input.

The 3D background starts automatically on the homepage and demo request page. Small screens and reduced-performance devices use fewer particles and a lower pixel ratio; the scene also pauses when the page is not visible. Reduced-motion preferences, data-saving mode, or unavailable WebGL use the lightweight CSS background instead. The industry video pauses when its section leaves view. Both pages include the same footer with hover and keyboard focus effects on its cards.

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

## Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run server` | Start the Express API server |
| `npm run build` | Create a production frontend build in `dist/` |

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
```
