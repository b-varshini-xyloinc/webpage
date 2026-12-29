# XYLO4AI

XYLO4AI is a React and Vite website for exploring AI services, estimating weekly time savings, and requesting a consultation. Express serves the API and the production build.

## Run locally

Use Node.js 22 or 24 and npm. From the project root, install the locked dependencies and start Express.

```sh
npm ci
npm run server
```

In a second terminal, start Vite.

```sh
npm run dev
```

Open the URL Vite prints, usually [localhost:5173](http://localhost:5173). Vite forwards `/api` to `http://localhost:5000`. If you change Express's `PORT`, update the proxy in `vite.config.js` too.

On Windows, use `npm.cmd` and `npx.cmd` if PowerShell blocks the script wrappers.

## Explore the site

- On [the homepage](http://localhost:5173/), choose **Enter AI World** when the 3D intro is available. Explore the solution previews, savings estimator, industry examples, and contact form.
- Open [the demo request](http://localhost:5173/request) for the three-step form.
- To check the lightweight view, enable reduced motion and reload. The site also skips the 3D scene for data saver, limited CPU or memory, and unavailable WebGL2.

## Find the right file

| Area | Location |
| --- | --- |
| Page selection and shared layout | `src/App.jsx`, `src/components/layout/` |
| Page composition and scroll behavior | `src/pages/` |
| Homepage sections, previews, and savings estimator | `src/components/home/` |
| Shared controls, styles, artwork, and icons | `src/components/common/`, `src/components/icons/` |
| Robot body, head, and preview | `src/components/robot/` |
| Site copy and solution loading | `src/data/siteContent.js`, `src/providers/SolutionsProvider.jsx` |
| Static artwork and video | `public/images/` |
| Express routes and local data | `server/index.js`, `server/data/` |
| Vercel solutions handler | `api/solutions.js` |
| Browser tests | `tests/e2e/immersive-experience.spec.js` |

### 3D scenes

In `src/components/experience/`, `ImmersiveExperience.jsx` checks device capabilities and lazy-loads `ExperienceCanvas.jsx`. The canvas hosts the React Three Fiber scene. `SceneEnvironment.jsx` assembles the rooms.

| Folder under `rooms/` | Entry point | Contents |
| --- | --- | --- |
| `lobby/` | `WelcomeLobby.jsx` | Entrance doors, pathway lights, and tiles |
| `reception/` | `ReceptionRoom.jsx` | Desk, displays, robot, furnishings, and lab doors |
| `lab/` | `InnovationLab.jsx` | Sales, automation, growth, and insights stations |
| `solutions/` | `SolutionsRoom.jsx` | Analytics, social media, website chat, and ecommerce stations |
| `industry/` | `IndustryRoom.jsx` | Real estate and EdTech stations |

Keep room-specific lighting, textures, and stations beside the room that renders them. For example, edit `rooms/industry/EdTechStation.jsx` to change the education station and `rooms/industry/IndustryRoom.jsx` to change its placement.

## API and storage

- `GET /api/solutions` reads `server/data/solutions.json`. The frontend bundles the same list as a fallback. Rebuild after editing it to refresh the bundled copy.
- `POST /api/leads` requires a name and valid email address. Express saves submissions in `server/data/leads.json`, which Git ignores. Keep this file private and use persistent storage for deployed submissions.

The Vercel handler only serves solutions. A deployment using that handler also needs a backend for lead submissions.

## Test and build

Keep Express running on port 5000. Install Chromium once, then run the browser suite.

```sh
npx playwright install chromium
npm run test:e2e
```

Playwright starts Vite on `127.0.0.1:4173` and uses Chromium with SwiftShader for WebGL. Tests cover scene rendering and fallback, touch and mouse interaction, responsive layouts, navigation, form steps, and savings estimates. Check `test-results/` for failure details.

To preview the production build, stop the development Express process first to free port 5000.

```sh
npm run build
npm start
```

Open [localhost:5000](http://localhost:5000). Express serves both `dist/` and the API.
