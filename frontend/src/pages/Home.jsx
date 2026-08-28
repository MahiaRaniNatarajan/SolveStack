import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../lib/api";
import ProblemCard from "../components/ProblemCard.jsx";
import { useAuth } from "../context/AuthContext.jsx";
 
const CATEGORIES = ["All", "Coding", "Math", "Science", "Business", "Logic", "Other"];
const DIFFICULTIES = ["All", "Easy", "Medium", "Hard"];
const SORTS = [
  { value: "newest", label: "Newest" },
  { value: "solutions", label: "Most Solutions" },
  { value: "votes", label: "Most Votes" },
];
 
function CardSkeleton() {
  return (
    <div className="card space-y-3">
      <div className="flex justify-between"><div className="skeleton h-5 w-20" /><div className="skeleton h-5 w-16" /></div>
      <div className="skeleton h-6 w-3/4" />
      <div className="skeleton h-4 w-full" />
      <div className="skeleton h-4 w-2/3" />
      <div className="skeleton h-8 w-full mt-4" />
    </div>
  );
}
 
export default function Home() {
  const { user } = useAuth();
  const [problems, setProblems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [cat, setCat] = useState("All");
  const [diff, setDiff] = useState("All");
  const [sort, setSort] = useState("newest");
  const [q, setQ] = useState("");
 
  useEffect(() => {
    const params = {};
    if (cat !== "All") params.category = cat;
    if (diff !== "All") params.difficulty = diff;
    if (sort !== "newest") params.sort = sort;
    if (q) params.q = q;
    setLoading(true);
    const t = setTimeout(() => {
      api.get("/problems", { params }).then((r) => setProblems(r.data)).finally(() => setLoading(false));
    }, 200);
    return () => clearTimeout(t);
  }, [cat, diff, sort, q]);
 
  return (
    <div className="animate-fade-in">
      {/* Hero */}
      <section className="relative overflow-hidden rounded-3xl mb-12 border border-ink-100 shadow-card">
        <div className="absolute inset-0 bg-gradient-to-br from-brand-700 via-brand-600 to-accent-600" />
        <div className="absolute inset-0 opacity-30" style={{ backgroundImage: "radial-gradient(circle at 25% 20%, hsl(0 0% 100% / 0.25) 0px, transparent 40%), radial-gradient(circle at 80% 80%, hsl(280 100% 70% / 0.4) 0px, transparent 40%)" }} />
        <div className="absolute inset-0 opacity-[0.07]" style={{ backgroundImage: "linear-gradient(white 1px, transparent 1px), linear-gradient(90deg, white 1px, transparent 1px)", backgroundSize: "32px 32px" }} />
        <div className="relative px-6 sm:px-12 py-14 sm:py-20 text-white max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 backdrop-blur border border-white/20 text-xs font-semibold mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            STRUCTURED · COLLABORATIVE · LOGICAL
          </div>
          <h1 className="font-display text-4xl sm:text-6xl font-bold leading-[1.05] mb-5">
            Don't just answer.<br />
            <span className="bg-gradient-to-r from-white to-brand-200 bg-clip-text text-transparent">Think it through.</span>
          </h1>
          <p className="text-brand-50/90 text-lg sm:text-xl mb-8 leading-relaxed max-w-2xl">
            SolveStack turns every solution into a 5-step structured walkthrough — so others learn the <em className="font-display font-semibold">process</em>, not just the answer.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link to={user ? "/problems/new" : "/register"} className="btn btn-lg bg-white text-brand-700 hover:bg-brand-50 shadow-card hover:shadow-cardHover hover:-translate-y-0.5 font-semibold">
              {user ? "Post a Problem" : "Get Started — it's free"}
              <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4"><path d="M5 12h14M13 5l7 7-7 7" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </Link>
            <a href="#problems" className="btn btn-lg bg-white/10 hover:bg-white/20 text-white border border-white/25 backdrop-blur">Browse Problems</a>
          </div>
          <div className="mt-10 grid grid-cols-3 gap-6 max-w-md">
            {[{ n: "5", l: "Structured sections" }, { n: "∞", l: "Approaches" }, { n: "1", l: "Better thinker" }].map((s) => (
              <div key={s.l}><div className="font-display text-3xl font-bold">{s.n}</div><div className="text-xs text-brand-100/80 uppercase tracking-wider">{s.l}</div></div>
            ))}
          </div>
        </div>
      </section>
 
      {/* Section header */}
      <div id="problems" className="flex items-end justify-between mb-6 gap-4">
        <div><p className="eyebrow mb-1">Browse</p><h2 className="font-display text-3xl font-bold text-ink-900">Open Problems</h2></div>
        {user && (
          <Link to="/problems/new" className="btn-primary btn-sm hidden sm:inline-flex">
            <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4"><path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/></svg>
            New Problem
          </Link>
        )}
      </div>
 
      {/* Filters */}
      <div className="mb-8 space-y-4">
        {/* Category pills */}
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((c) => (
            <button key={c} onClick={() => setCat(c)}
              className={`px-3.5 py-1.5 rounded-full text-sm font-semibold transition-all ${cat === c ? "bg-ink-900 text-white shadow-card" : "bg-white border border-ink-200 text-ink-600 hover:border-ink-300 hover:text-ink-900"}`}>
              {c}
            </button>
          ))}
        </div>
 
        {/* Difficulty + Sort + Search row */}
        <div className="flex flex-col sm:flex-row gap-3">
          {/* Difficulty */}
          <div className="flex gap-2">
            {DIFFICULTIES.map((d) => (
              <button key={d} onClick={() => setDiff(d)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all border ${diff === d ? "bg-ink-900 text-white border-ink-900" : "bg-white text-ink-600 border-ink-200 hover:border-ink-400"}`}>
                {d}
              </button>
            ))}
          </div>
 
          {/* Sort */}
          <select className="input text-sm py-1.5 sm:w-48" value={sort} onChange={(e) => setSort(e.target.value)}>
            {SORTS.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}
          </select>
 
          {/* Search */}
          <div className="relative flex-1">
            <svg viewBox="0 0 24 24" fill="none" className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-ink-400"><circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="2"/><path d="m21 21-4.3-4.3" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg>
            <input className="input pl-10" placeholder="Search problems…" value={q} onChange={(e) => setQ(e.target.value)} />
          </div>
        </div>
      </div>
 
      {/* Grid */}
      {loading ? (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">{[...Array(6)].map((_, i) => <CardSkeleton key={i} />)}</div>
      ) : problems.length === 0 ? (
        <div className="card text-center py-16 bg-gradient-to-br from-white to-brand-50/40">
          <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-brand grid place-items-center text-white">
            <svg viewBox="0 0 24 24" fill="none" className="w-8 h-8"><path d="M9.663 17h4.673M12 3v1M5.6 5.6l.7.7M3 12h1M20 12h1M18.4 5.6l-.7.7M12 7a5 5 0 0 0-3.5 8.5c.5.5 1 1.5 1 2.5h5c0-1 .5-2 1-2.5A5 5 0 0 0 12 7z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </div>
          <h3 className="font-display text-2xl font-bold mb-2">No problems found</h3>
          <p className="text-ink-500 mb-6 max-w-sm mx-auto">Try adjusting your filters or be the first to post one.</p>
          <Link to={user ? "/problems/new" : "/register"} className="btn-primary">{user ? "Post a Problem" : "Sign up to post"}</Link>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 animate-stagger">
          {problems.map((p) => <ProblemCard key={p._id} problem={p} />)}
        </div>
      )}
    </div>
  );
}
