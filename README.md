# My Website

React frontend and Express/Mongoose API. The frontend is built from the repository root; the API lives in `backend/` and uses MongoDB Atlas.

## Run locally

1. Copy `backend/.env.example` to `backend/.env` and set the Atlas URI and a private JWT secret.
2. In one terminal, run `cd backend` and `npm install`, then `npm run dev`.
3. In another terminal from the repository root, run `npm install` and `npm run dev`.
4. Open the Vite URL (usually `http://localhost:5173`). The API health endpoint is `http://localhost:5000/health`.

## Production configuration

Deploy the frontend as a static Vite site and the backend as a Node.js service. Set these environment variables in the hosting providers' secret/configuration panels; do not commit `.env` files.

Use Node.js 20.19 or newer in the 20.x line, or 22.12 or newer, for the Vite build.

Backend:

- `MONGO_URI`: MongoDB Atlas connection string, with a production database user and a narrowly scoped Atlas network access rule.
- `JWT_SECRET`: a long, random secret unique to this deployment.
- `CLIENT_URLS`: comma-separated exact frontend origins, such as `https://www.example.com,https://preview.example.com` (origins only, no paths). For this Vercel deployment, include `https://my-website-k-k-2afe.vercel.app`.
- `NODE_ENV=production`
- `PORT`: supplied by most Node hosting services.

Frontend build-time variable:

- `VITE_API_URL`: public backend origin, such as `https://api.example.com` (no path or trailing slash). For this Render service, use `https://my-website-1-txxl.onrender.com`.

Build the frontend with `npm run build` and publish `dist/`. Configure the static host to serve `index.html` for application routes such as `/login`, `/register`, and `/details`. Run the API with `npm start`; the host can use `/health` for its health check.

## Checks

- `npm run lint`
- `npm run build`
- `cd backend && npm start`
