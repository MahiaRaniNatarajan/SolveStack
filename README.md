# SolveStack

A MERN-stack app (Express + MongoDB backend, React + Vite frontend) for structured, collaborative problem solving.

```
solvestack/
├── backend/     # Express API (Node, MongoDB via Mongoose, JWT auth)
└── frontend/    # React app (Vite, React Router, Tailwind CSS)
```

## Prerequisites

- Node.js 18+ and npm
- MongoDB running locally (or a MongoDB Atlas connection string)
- Git

## 1. Backend setup

```bash
cd backend
npm install
cp .env.example .env
```

Edit `.env` and set at minimum:
- `MONGO_URI` — your MongoDB connection string
- `JWT_SECRET` — any long random string

Start the backend:

```bash
npm run dev      # nodemon, auto-restarts on changes
# or
npm start        # plain node
```

The API runs at `http://localhost:5000` by default.

## 2. Frontend setup

Open a second terminal:

```bash
cd frontend
npm install
npm run dev
```

The app runs at `http://localhost:5173` by default and talks to the backend at `http://localhost:5000/api` (override with a `VITE_API_URL` env var in `frontend/.env` if needed).

## 3. Verify it's working

- Visit `http://localhost:5000/` — should return `{"message": "SolveStack API is running 🚀"}`
- Visit `http://localhost:5173/` — should load the SolveStack UI
- Register a user, log in, create a problem, and post a solution to confirm the full flow.

## Pushing this project to GitHub

From the `solvestack/` root folder:

```bash
git init
git add .
git commit -m "Initial commit: SolveStack MERN app"
git branch -M main
git remote add origin https://github.com/<your-username>/<your-repo>.git
git push -u origin main
```

Notes:
- Create the empty repo on GitHub first (github.com → New repository), don't initialize it with a README there, then use the URL it gives you in place of `<your-username>/<your-repo>`.
- `.env` files are already git-ignored in both `backend/` and `frontend/` — never commit real secrets. Only `.env.example` is tracked.
- If you're prompted for a password on push, GitHub requires a Personal Access Token (not your account password) — create one under GitHub → Settings → Developer settings → Personal access tokens.
