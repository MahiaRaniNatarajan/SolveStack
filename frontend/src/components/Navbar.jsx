import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import ThemeToggle from "./ThemeToggle.jsx";
 
export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
 
  const linkCls = ({ isActive }) =>
    `px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
      isActive
        ? "text-brand-700 bg-brand-50"
        : "text-ink-600 hover:text-ink-900 hover:bg-ink-100"
    }`;
 
  return (
    <header className="sticky top-0 z-40 glass border-b border-ink-100/80">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2.5 group">
          <div className="w-9 h-9 rounded-xl bg-gradient-brand grid place-items-center text-white font-bold shadow-card group-hover:shadow-cardHover transition-shadow">
            <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5">
              <path d="M6 18 L12 6 L18 18 M8.5 14 H15.5" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <span className="font-display text-xl font-bold text-ink-900">SolveStack</span>
        </Link>
 
        <nav className="hidden sm:flex items-center gap-1">
          <NavLink to="/" end className={linkCls}>Problems</NavLink>
          {user && <NavLink to="/problems/new" className={linkCls}>Post Problem</NavLink>}
          {user && <NavLink to="/bookmarks" className={linkCls}>
            <span className="flex items-center gap-1.5">
              <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
              Bookmarks
            </span>
          </NavLink>}
        </nav>
 
        <div className="flex items-center gap-2">
          <ThemeToggle />
          {user ? (
            <>
              <Link
                to={`/profile/${user.id}`}
                className="hidden sm:flex items-center gap-2.5 pl-2 pr-3 py-1.5 rounded-full bg-ink-100 hover:bg-ink-200 transition-colors"
              >
                <div className="w-7 h-7 rounded-full bg-gradient-brand grid place-items-center text-white text-xs font-bold">
                  {user.name?.[0]?.toUpperCase() || "U"}
                </div>
                <span className="text-sm font-medium text-ink-800">{user.name}</span>
              </Link>
              <button onClick={() => { logout(); navigate("/"); }} className="btn-ghost btn-sm">Logout</button>
            </>
          ) : (
            <>
              <Link to="/login" className="btn-ghost">Login</Link>
              <Link to="/register" className="btn-primary btn-sm">Sign up</Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
