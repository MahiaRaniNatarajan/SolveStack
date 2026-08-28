import { useEffect, useState } from "react";
import api from "../lib/api";
import ProblemCard from "../components/ProblemCard.jsx";
import { Link } from "react-router-dom";
 
export default function Bookmarks() {
  const [problems, setProblems] = useState([]);
  const [loading, setLoading] = useState(true);
 
  useEffect(() => {
    api.get("/bookmarks").then((r) => setProblems(r.data)).finally(() => setLoading(false));
  }, []);
 
  return (
    <div className="animate-fade-in">
      <div className="mb-8">
        <p className="eyebrow mb-1">Saved</p>
        <h1 className="font-display text-3xl font-bold text-ink-900">Your Bookmarks</h1>
        <p className="text-ink-500 mt-1">Problems you've saved to revisit.</p>
      </div>
      {loading ? (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {[...Array(3)].map((_, i) => <div key={i} className="card skeleton h-40" />)}
        </div>
      ) : problems.length === 0 ? (
        <div className="card text-center py-16">
          <div className="w-14 h-14 mx-auto mb-4 rounded-2xl bg-brand-50 grid place-items-center text-brand-500">
            <svg viewBox="0 0 24 24" fill="none" className="w-7 h-7"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </div>
          <h3 className="font-display text-xl font-bold mb-2">No bookmarks yet</h3>
          <p className="text-ink-500 mb-5 text-sm">Bookmark problems to find them here later.</p>
          <Link to="/" className="btn-primary">Browse Problems</Link>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 animate-stagger">
          {problems.map((p) => <ProblemCard key={p._id} problem={p} />)}
        </div>
      )}
    </div>
  );
}
