import { Routes, Route, Navigate } from "react-router-dom";

import Navbar from "./components/Navbar.jsx";

import Home from "./pages/Home.jsx";
import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";
import ProblemDetail from "./pages/ProblemDetail.jsx";
import NewProblem from "./pages/NewProblem.jsx";
import NewSolution from "./pages/NewSolution.jsx";
import NotFound from "./pages/NotFound.jsx";
import Profile from "./pages/Profile.jsx";
import Bookmarks from "./pages/Bookmarks.jsx";

import ProtectedRoute from "./components/ProtectedRoute.jsx";

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-8 sm:py-12">
        <Routes>

          {/* ───────────────── HOME ───────────────── */}
          <Route path="/" element={<Home />} />

          {/* ───────────────── AUTH ───────────────── */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* ───────────────── PROBLEMS ───────────────── */}

          {/* Create problem */}
          <Route
            path="/problems/new"
            element={
              <ProtectedRoute>
                <NewProblem />
              </ProtectedRoute>
            }
          />

          {/* Problem details */}
          <Route
            path="/problems/:id"
            element={<ProblemDetail />}
          />

          {/* Submit solution */}
          <Route
            path="/problems/:id/solve"
            element={
              <ProtectedRoute>
                <NewSolution />
              </ProtectedRoute>
            }
          />

          {/* Compatibility route:
              if an old button uses /solution instead of /solve */}
          <Route
            path="/problems/:id/solution"
            element={
              <ProtectedRoute>
                <NewSolution />
              </ProtectedRoute>
            }
          />

          {/* Compatibility route:
              if an old button uses /solutions/new */}
          <Route
            path="/problems/:id/solutions/new"
            element={
              <ProtectedRoute>
                <NewSolution />
              </ProtectedRoute>
            }
          />

          {/* ───────────────── PROFILE ───────────────── */}
          <Route
            path="/profile/:id"
            element={<Profile />}
          />

          {/* ───────────────── BOOKMARKS ───────────────── */}
          <Route
            path="/bookmarks"
            element={
              <ProtectedRoute>
                <Bookmarks />
              </ProtectedRoute>
            }
          />

          {/* ───────────────── FALLBACK ───────────────── */}
          <Route
            path="/404"
            element={<NotFound />}
          />

          <Route
            path="*"
            element={<NotFound />}
          />

        </Routes>
      </main>

      {/* ───────────────── FOOTER ───────────────── */}
      <footer className="border-t border-ink-100 bg-white/50 backdrop-blur py-8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-ink-500">

          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-md bg-gradient-brand grid place-items-center text-white text-xs font-bold">
              S
            </div>

            <span className="font-semibold text-ink-700">
              SolveStack
            </span>

            <span>
              · Structured collaborative problem solving
            </span>
          </div>

          <span>
            © {new Date().getFullYear()} · Built with MERN
          </span>

        </div>
      </footer>
    </div>
  );
}