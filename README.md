# XYLO4AI

XYLO4AI is a responsive website for exploring industry-focused AI solutions and requesting a consultation. It includes a React/Vite frontend and a small Express API.

## Features

- Landing page with benefits, solution listings, industry-specific services, consultation details, and contact form.
- Multi-step demo request form at `/request`.
- Animated robot watermarks with reduced-motion support.
- API-backed solution list and lead submissions stored in local JSON files.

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

## Project structure

```text
server/
  data/
    leads.json
    solutions.json
  index.js
src/
  App.jsx
  main.jsx
  style.css
index.html
vite.config.js
```
