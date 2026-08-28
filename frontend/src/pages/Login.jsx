import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
 
export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [form, setForm] = useState({ email: "", password: "" });
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(false);
 
  const onSubmit = async (e) => {
    e.preventDefault();
    setErr(""); setLoading(true);
    try {
      await login(form.email, form.password);
      const dest = location.state?.from?.pathname || "/";
      navigate(dest, { replace: true });
    } catch (e2) {
      setErr(e2.response?.data?.message || "Login failed");
    } finally { setLoading(false); }
  };
 
  return (
    <div className="max-w-md mx-auto animate-fade-in-up">
      <div className="text-center mb-6">
        <div className="w-12 h-12 mx-auto mb-4 rounded-2xl bg-gradient-brand grid place-items-center text-white shadow-card">
          <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6"><path d="M6 18 L12 6 L18 18 M8.5 14 H15.5" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"/></svg>
        </div>
        <h1 className="font-display text-3xl font-bold mb-1">Welcome back</h1>
        <p className="text-ink-500">Sign in to continue solving.</p>
      </div>
 
      <div className="card">
        <form onSubmit={onSubmit} className="space-y-4">
          <div>
            <label className="label">Email</label>
            <input type="email" required autoComplete="email" className="input" value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="you@example.com" />
          </div>
          <div>
            <label className="label">Password</label>
            <input type="password" required autoComplete="current-password" className="input" value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })} placeholder="••••••••" />
          </div>
          {err && (
            <div className="px-3 py-2 rounded-lg bg-rose-50 border border-rose-200 text-sm text-rose-700">{err}</div>
          )}
          <button disabled={loading} className="btn-primary w-full btn-lg">
            {loading ? "Signing in…" : "Sign in"}
          </button>
        </form>
      </div>
      <p className="text-sm text-ink-500 mt-5 text-center">
        New here? <Link to="/register" className="text-brand-700 font-semibold hover:underline">Create an account</Link>
      </p>
    </div>
  );
}
