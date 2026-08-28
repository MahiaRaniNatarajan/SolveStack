import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "student",
  });

  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(false);

  const onSubmit = async (e) => {
    e.preventDefault();

    setErr("");
    setLoading(true);

    try {
      await register({
        name: form.name,
        username: form.name,
        email: form.email,
        password: form.password,
        role: form.role,
      });

      navigate("/", { replace: true });
    } catch (e2) {
      setErr(
        e2.response?.data?.message ||
        e2.response?.data?.error ||
        "Registration failed"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto animate-fade-in-up">
      <div className="text-center mb-6">
        <div className="w-12 h-12 mx-auto mb-4 rounded-2xl bg-gradient-brand grid place-items-center text-white shadow-card">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            className="w-6 h-6"
          >
            <path
              d="M6 18 L12 6 L18 18 M8.5 14 H15.5"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        <h1 className="font-display text-3xl font-bold mb-1">
          Join SolveStack
        </h1>

        <p className="text-ink-500">
          Share structured solutions, learn the process.
        </p>
      </div>

      <div className="card">
        <form onSubmit={onSubmit} className="space-y-4">
          {/* Name */}
          <div>
            <label className="label">Name</label>

            <input
              required
              className="input"
              value={form.name}
              placeholder="Ada Lovelace"
              onChange={(e) =>
                setForm({
                  ...form,
                  name: e.target.value,
                })
              }
            />
          </div>

          {/* Email */}
          <div>
            <label className="label">Email</label>

            <input
              type="email"
              required
              className="input"
              value={form.email}
              placeholder="you@example.com"
              onChange={(e) =>
                setForm({
                  ...form,
                  email: e.target.value,
                })
              }
            />
          </div>

          {/* Password */}
          <div>
            <label className="label">Password</label>

            <input
              type="password"
              required
              minLength={6}
              className="input"
              value={form.password}
              placeholder="At least 6 characters"
              onChange={(e) =>
                setForm({
                  ...form,
                  password: e.target.value,
                })
              }
            />
          </div>

          {/* Role */}
          <div>
            <label className="label">I am a…</label>

            <div className="grid grid-cols-3 gap-2">
              {[
                {
                  v: "student",
                  l: "Student",
                },
                {
                  v: "developer",
                  l: "Developer",
                },
                {
                  v: "professional",
                  l: "Pro",
                },
              ].map((r) => (
                <button
                  key={r.v}
                  type="button"
                  onClick={() =>
                    setForm({
                      ...form,
                      role: r.v,
                    })
                  }
                  className={`py-2.5 rounded-xl text-sm font-semibold border transition-all ${
                    form.role === r.v
                      ? "bg-brand-50 border-brand-500 text-brand-700 ring-2 ring-brand-500/20"
                      : "bg-white border-ink-200 text-ink-600 hover:border-ink-300"
                  }`}
                >
                  {r.l}
                </button>
              ))}
            </div>
          </div>

          {/* Error */}
          {err && (
            <div className="px-3 py-2 rounded-lg bg-rose-50 border border-rose-200 text-sm text-rose-700">
              {err}
            </div>
          )}

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className="btn-primary w-full btn-lg"
          >
            {loading ? "Creating…" : "Create account"}
          </button>
        </form>
      </div>

      <p className="text-sm text-ink-500 mt-5 text-center">
        Already a member?{" "}
        <Link
          to="/login"
          className="text-brand-700 font-semibold hover:underline"
        >
          Login
        </Link>
      </p>
    </div>
  );
}