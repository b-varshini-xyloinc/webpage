# XYLO4AI

XYLO4AI is a responsive website for exploring industry-focused AI solutions and requesting a consultation. It includes a React/Vite frontend and a small Express API.

## Features

- Landing page with benefits, solution listings, industry-specific services, consultation details, and contact form.
- Multi-step demo request form at `/request`.
- Animated robot watermarks with reduced-motion support.
- Lucide icons and XYLO4AI robot artwork across the homepage.
- API-backed solution list and lead submissions stored in local JSON files.

## Homepage animations

- The hero robot floats and nods automatically. Floating rings and softly shaded spheres add depth behind the homepage content.
- In **Industry-Specific AI Solutions**, the robot animation loops when the section is visible, and a cyan pulse expands from its chest. The video pauses when the section leaves view.
- The decorative pointing guide gestures beside the calls to action while it is in view. It runs automatically and does not receive clicks.
- Cards and artwork use pointer tilt and scroll effects. Reduced-motion settings keep the robot artwork, pointing guide, and background shapes still.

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
