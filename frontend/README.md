# InstaStay Frontend

React + Vite frontend for the InstaStay hotel booking platform.
See the [root README](../README.md) for the live demo, features and API.

## Run locally
Requires Node.js 20+ and the backend running (see root README).

```bash
npm install
cp .env.example .env   # VITE_BASE_URL=http://localhost:3000 (backend origin, no /api suffix)
npm run dev            # http://localhost:5173
```

Other scripts: `npm run build`, `npm run preview`, `npm run lint`.
There are no frontend tests yet.
