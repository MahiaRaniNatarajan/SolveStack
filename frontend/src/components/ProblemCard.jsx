import { Link } from "react-router-dom";
 
const diffStyles = {
  Easy: "bg-emerald-50 text-emerald-700",
  Medium: "bg-amber-50 text-amber-700",
  Hard: "bg-rose-50 text-rose-700",
};
 
export default function ProblemCard({ problem: p }) {
  return (
    <article className="card flex flex-col group hover:border-brand-300 hover:shadow-cardHover transition-all">
      <div className="flex items-start justify-between gap-2 mb-3">
        <div className="flex flex-wrap gap-1.5">
          <span className="badge-brand text-xs">{p.category}</span>
          <span className={`badge text-xs font-semibold ${diffStyles[p.difficulty]}`}>{p.difficulty}</span>
        </div>
        {p.solutionCount != null && (
          <span className="text-xs text-ink-400 whitespace-nowrap">
            {p.solutionCount} solution{p.solutionCount !== 1 ? "s" : ""}
          </span>
        )}
      </div>
 
      <h3 className="font-display text-lg font-bold text-ink-900 mb-2 group-hover:text-brand-700 transition-colors line-clamp-2">
        {p.title}
      </h3>
      <p className="text-ink-600 text-sm leading-relaxed line-clamp-2 flex-1 mb-4">
        {p.description}
      </p>
 
      {/* Tags */}
      {p.tags?.length > 0 && (
        <div className="flex flex-wrap gap-1.5 mb-4">
          {p.tags.slice(0, 4).map((t) => (
            <span key={t} className="inline-flex items-center px-2 py-0.5 rounded-full bg-ink-100 text-ink-500 text-xs">
              #{t}
            </span>
          ))}
          {p.tags.length > 4 && <span className="text-xs text-ink-400">+{p.tags.length - 4}</span>}
        </div>
      )}
 
      <div className="flex items-center justify-between mt-auto pt-4 border-t border-ink-100">
        <div className="flex items-center gap-2 text-xs text-ink-400">
          <div className="w-5 h-5 rounded-full bg-gradient-brand grid place-items-center text-white text-[10px] font-bold">
            {p.author?.name?.[0]?.toUpperCase()}
          </div>
          <span>{p.author?.name}</span>
          {p.totalVotes > 0 && <span className="ml-1">· ▲ {p.totalVotes}</span>}
        </div>
        <Link to={`/problems/${p._id}`} className="btn-primary btn-sm text-xs">
          View →
        </Link>
      </div>
    </article>
  );
}
