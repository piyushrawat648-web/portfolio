# Piyush Rawat Portfolio

A 3D-inspired MERN portfolio organized as a Vite frontend and a Node.js backend.

## Project structure

- `frontend/` contains the React/Vite app, static images, and Vercel configuration.
- `backend/` contains the Express contact API and its separate package manifest.

## Run locally

Install dependencies in each app directory:

```bash
cd backend
npm install
npm run dev
```

In a second terminal:

```bash
cd frontend
npm install
npm run dev
```

The frontend runs on `http://localhost:5173` and proxies `/api` requests to the local backend on port `3001`. Configure email and optional MongoDB variables in `backend/.env`.

## Deploy frontend and backend to Vercel

Create two Vercel projects from the same GitHub repository:

1. **Frontend:** Set **Root Directory** to `frontend`. Its `vercel.json` builds with `npm run build` and publishes `dist`.
2. **Backend:** Set **Root Directory** to `backend`. Vercel deploys `api/contact.js` as the `/api/contact` function; `server.js` is only for local Express development.

Set `VITE_API_URL` in the frontend project's environment variables to the backend project's Vercel origin. Set `CORS_ORIGIN` in the backend project to the frontend project's origin.

Set `EMAIL_USER`, `PASS` (a Google App Password), and optional `MONGODB_URI` in the backend project's environment variables. Vercel does not upload the local `backend/.env`.

The backend uses Gmail SMTP. SMTP may work from a Vercel Function, but connections can time out or be blocked depending on the SMTP provider and port. Test delivery after deployment. Never commit `.env` or share an App Password.
