import { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import api from "../lib/api";
import { useAuth } from "../context/AuthContext.jsx";
 
export default function Profile() {
  const { id } = useParams();
  const { user: me } = useAuth();
  const nav = useNavigate();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);
  const [bio, setBio] = useState("");
  const [saving, setSaving] = useState(false);
 
  const isMe = me && me.id === id;
 
  useEffect(() => {
    setLoading(true);
    api.get(`/profile/${id}`)
      .then((r) => { setData(r.data); setBio(r.data.user.bio || ""); })
      .catch(() => nav("/"))
      .finally(() => setLoading(false));
  }, [id]);
 
  const saveBio = async () => {
    setSaving(true);
    try {
      await api.put("/profile/me", { bio });
      setData((d) => ({ ...d, user: { ...d.user, bio } }));
      setEditing(false);
    } finally {
      setSaving(false);
    }
  };
 
  if (loading) return (
    <div className="max-w-3xl mx-auto space-y-5">
      <div className="skeleton h-32 w-full rounded-3xl" />
      <div className="skeleton h-48 w-full rounded-2xl" />
    </div>
  );
  if (!data) return null;
 
  const { user, problems, solutions, stats } = data;
  const roleColors = { student: "bg-sky-50 text-sky-700", developer: "bg-violet-50 text-violet-700", professional: "bg-emerald-50 text-emerald-700" };
 
  return (
    <div className="max-w-3xl mx-auto animate-fade-in space-y-6">
      {/* Hero card */}
      <div className="card relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-brand-600/10 to-accent-500/10" />
        <div className="relative flex flex-col sm:flex-row gap-5 items-start sm:items-center">
          <div className="w-20 h-20 rounded-2xl bg-gradient-brand grid place-items-center text-white font-display text-3xl font-bold shadow-card flex-shrink-0">
            {user.name?.[0]?.toUpperCase()}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex flex-wrap items-center gap-2 mb-1">
              <h1 className="font-display text-2xl font-bold text-ink-900">{user.name}</h1>
              <span className={`badge text-xs font-semibold capitalize ${roleColors[user.role] || ""}`}>{user.role}</span>
            </div>
            <p className="text-sm text-ink-500 mb-3">{user.email}</p>
            {editing ? (
              <div className="space-y-2">
                <textarea className="input text-sm min-h-[80px] resize-none" value={bio} onChange={(e) => setBio(e.target.value)} placeholder="Write a short bio…" maxLength={300} />
                <div className="flex gap-2">
                  <button onClick={saveBio} disabled={saving} className="btn-primary btn-sm">{saving ? "Saving…" : "Save"}</button>
                  <button onClick={() => setEditing(false)} className="btn-ghost btn-sm">Cancel</button>
                </div>
              </div>
            ) : (
              <p className="text-ink-600 text-sm leading-relaxed">
                {user.bio || <span className="text-ink-400 italic">No bio yet.</span>}
                {isMe && <button onClick={() => setEditing(true)} className="ml-2 text-brand-600 hover:text-brand-800 text-xs font-semibold">Edit</button>}
              </p>
            )}
          </div>
        </div>
 
        {/* Stats */}
        <div className="relative mt-6 pt-6 border-t border-ink-100 grid grid-cols-3 gap-4 text-center">
          {[
            { v: stats.problemCount, l: "Problems" },
            { v: stats.solutionCount, l: "Solutions" },
            { v: stats.totalVotes, l: "Votes earned" },
          ].map((s) => (
            <div key={s.l}>
              <div className="font-display text-3xl font-bold text-ink-900">{s.v}</div>
              <div className="text-xs text-ink-500 uppercase tracking-wider mt-0.5">{s.l}</div>
            </div>
          ))}
        </div>
      </div>
 
      {/* Recent Problems */}
      <div>
        <h2 className="font-display text-xl font-bold text-ink-900 mb-3">Recent Problems</h2>
        {problems.length === 0 ? (
          <div className="card text-center py-10 text-ink-400 text-sm">No problems posted yet.</div>
        ) : (
          <div className="space-y-3">
            {problems.map((p) => (
              <Link key={p._id} to={`/problems/${p._id}`} className="card flex items-center justify-between gap-4 hover:border-brand-300 transition-colors group">
                <div>
                  <p className="font-semibold text-ink-900 group-hover:text-brand-700 transition-colors">{p.title}</p>
                  <div className="flex gap-2 mt-1">
                    <span className="badge-brand text-xs">{p.category}</span>
                    <span className="text-xs text-ink-400">{new Date(p.createdAt).toLocaleDateString()}</span>
                  </div>
                </div>
                <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4 text-ink-400 flex-shrink-0"><path d="M5 12h14M13 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
              </Link>
            ))}
          </div>
        )}
      </div>
 
      {/* Recent Solutions */}
      <div>
        <h2 className="font-display text-xl font-bold text-ink-900 mb-3">Recent Solutions</h2>
        {solutions.length === 0 ? (
          <div className="card text-center py-10 text-ink-400 text-sm">No solutions posted yet.</div>
        ) : (
          <div className="space-y-3">
            {solutions.map((s) => (
              <Link key={s._id} to={`/problems/${s.problem?._id}`} className="card flex items-center justify-between gap-4 hover:border-brand-300 transition-colors group">
                <div>
                  <p className="text-xs text-ink-400 mb-0.5">Solution for:</p>
                  <p className="font-semibold text-ink-900 group-hover:text-brand-700 transition-colors">{s.problem?.title || "Unknown problem"}</p>
                  <div className="flex items-center gap-2 mt-1 text-xs text-ink-400">
                    <span>▲ {s.votes?.length || 0} votes</span>
                    <span>· {new Date(s.createdAt).toLocaleDateString()}</span>
                  </div>
                </div>
                <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4 text-ink-400 flex-shrink-0"><path d="M5 12h14M13 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
