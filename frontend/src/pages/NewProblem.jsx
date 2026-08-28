import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../lib/api";
 
const CATEGORIES = ["Coding", "Math", "Science", "Business", "Logic", "Other"];
const DIFFICULTIES = ["Easy", "Medium", "Hard"];
 
export default function NewProblem() {
  const nav = useNavigate();
  const [form, setForm] = useState({ title: "", description: "", category: "Other", difficulty: "Medium", tagInput: "", tags: [] });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
 
  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));
 
  const addTag = () => {
    const t = form.tagInput.trim().toLowerCase();
    if (t && !form.tags.includes(t) && form.tags.length < 8) {
      set("tags", [...form.tags, t]);
      set("tagInput", "");
    }
  };
 
  const removeTag = (t) => set("tags", form.tags.filter((x) => x !== t));
 
  const submit = async (e) => {
    e.preventDefault();
    if (!form.title || !form.description) return setError("Title and description are required.");
    setLoading(true); setError("");
    try {
      const { data } = await api.post("/problems", {
        title: form.title, description: form.description,
        category: form.category, difficulty: form.difficulty, tags: form.tags,
      });
      nav(`/problems/${data._id}`);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to post problem.");
    } finally {
      setLoading(false);
    }
  };
 
  return (
    <div className="max-w-2xl mx-auto animate-fade-in">
      <div className="mb-8">
        <p className="eyebrow mb-1">New</p>
        <h1 className="font-display text-3xl font-bold text-ink-900">Post a Problem</h1>
        <p className="text-ink-500 mt-2">Describe the challenge clearly so others can craft structured solutions.</p>
      </div>
      <form onSubmit={submit} className="card space-y-6">
        {error && <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-sm">{error}</div>}
 
        <div>
          <label className="label">Title</label>
          <input className="input" placeholder="A clear, concise title…" value={form.title} onChange={(e) => set("title", e.target.value)} required />
        </div>
 
        <div>
          <label className="label">Description</label>
          <textarea className="input min-h-[140px] resize-y" placeholder="Describe the problem in detail…" value={form.description} onChange={(e) => set("description", e.target.value)} required />
        </div>
 
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="label">Category</label>
            <select className="input" value={form.category} onChange={(e) => set("category", e.target.value)}>
              {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
            </select>
          </div>
          <div>
            <label className="label">Difficulty</label>
            <select className="input" value={form.difficulty} onChange={(e) => set("difficulty", e.target.value)}>
              {DIFFICULTIES.map((d) => <option key={d}>{d}</option>)}
            </select>
          </div>
        </div>
 
        {/* Tags */}
        <div>
          <label className="label">Tags <span className="text-ink-400 font-normal">(optional, up to 8)</span></label>
          <div className="flex gap-2">
            <input
              className="input flex-1"
              placeholder="e.g. arrays, greedy, oop…"
              value={form.tagInput}
              onChange={(e) => set("tagInput", e.target.value)}
              onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); addTag(); } }}
            />
            <button type="button" onClick={addTag} className="btn-secondary btn-sm whitespace-nowrap">Add Tag</button>
          </div>
          {form.tags.length > 0 && (
            <div className="flex flex-wrap gap-2 mt-3">
              {form.tags.map((t) => (
                <span key={t} className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-brand-50 text-brand-700 text-xs font-semibold border border-brand-200">
                  #{t}
                  <button type="button" onClick={() => removeTag(t)} className="text-brand-400 hover:text-brand-700">×</button>
                </span>
              ))}
            </div>
          )}
        </div>
 
        <button type="submit" disabled={loading} className="btn-primary w-full">
          {loading ? "Posting…" : "Post Problem"}
        </button>
      </form>
    </div>
  );
}
