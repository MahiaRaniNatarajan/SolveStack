import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import api from "../lib/api";
import { useAuth } from "../context/AuthContext.jsx";

const SECTIONS = [
  ["problemBreakdown", "Problem Breakdown", "01"],
  ["assumptions", "Assumptions", "02"],
  ["stepByStep", "Step-by-Step Solution", "03"],
  ["alternativeApproaches", "Alternative Approaches", "04"],
  ["finalInsight", "Final Insight", "05"],
];

const diffStyles = {
  Easy: "bg-emerald-50 text-emerald-700 ring-emerald-200/60",
  Medium: "bg-amber-50 text-amber-700 ring-amber-200/60",
  Hard: "bg-rose-50 text-rose-700 ring-rose-200/60",
};

/* =========================================================
   COMMENTS
========================================================= */

function CommentSection({ solutionId }) {
  const { user } = useAuth();

  const [comments, setComments] = useState([]);
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const loadComments = async () => {
    if (!solutionId) return;

    try {
      setLoading(true);
      setError("");

      const response = await api.get(
        `/comments?solutionId=${solutionId}`
      );

      const data = response.data;

      /*
       * Supports either:
       * [
       *   {...}
       * ]
       *
       * or:
       * {
       *   comments: [...]
       * }
       */
      if (Array.isArray(data)) {
        setComments(data);
      } else if (Array.isArray(data?.comments)) {
        setComments(data.comments);
      } else {
        setComments([]);
      }
    } catch (error) {
      console.error("Failed to load comments:", error);

      setError(
        error.response?.data?.message ||
          "Failed to load comments."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadComments();
  }, [solutionId]);

  const submitComment = async () => {
    const cleanText = text.trim();

    if (!cleanText || !user || !solutionId) {
      return;
    }

    try {
      setSubmitting(true);
      setError("");

      const response = await api.post("/comments", {
        solutionId,
        text: cleanText,
      });

      /*
       * Supports:
       * response.data = comment
       *
       * or:
       * response.data = { comment }
       */
      const newComment =
        response.data?.comment || response.data;

      if (newComment) {
        setComments((previous) => [
          ...previous,
          newComment,
        ]);
      }

      setText("");
    } catch (error) {
      console.error("Failed to post comment:", error);

      setError(
        error.response?.data?.message ||
          "Failed to post comment."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const deleteComment = async (commentId) => {
    if (!commentId) return;

    const confirmed = window.confirm(
      "Delete this comment?"
    );

    if (!confirmed) return;

    try {
      await api.delete(`/comments/${commentId}`);

      setComments((previous) =>
        previous.filter(
          (comment) => comment._id !== commentId
        )
      );
    } catch (error) {
      console.error("Failed to delete comment:", error);

      setError(
        error.response?.data?.message ||
          "Failed to delete comment."
      );
    }
  };

  return (
    <div className="mt-7 pt-6 border-t border-ink-100 dark:border-slate-700">
      <div className="flex items-center justify-between mb-4">
        <h4 className="text-sm font-bold text-ink-500 dark:text-slate-300 uppercase tracking-wider">
          Comments
          {comments.length > 0 && (
            <span className="ml-1 text-ink-400 dark:text-slate-500">
              ({comments.length})
            </span>
          )}
        </h4>
      </div>

      {loading ? (
        <div className="space-y-3">
          <div className="skeleton h-12 w-full rounded-xl" />
          <div className="skeleton h-12 w-5/6 rounded-xl" />
        </div>
      ) : (
        <>
          {comments.length > 0 ? (
            <div className="space-y-3">
              {comments.map((comment) => {
                const authorId =
                  comment.author?._id ||
                  comment.author?.id;

                const currentUserId =
                  user?.id || user?._id;

                const canDelete =
                  user &&
                  authorId &&
                  currentUserId &&
                  String(authorId) ===
                    String(currentUserId);

                return (
                  <div
                    key={comment._id}
                    className="flex gap-3 text-sm"
                  >
                    <Link
                      to={
                        authorId
                          ? `/profile/${authorId}`
                          : "#"
                      }
                      className="flex-shrink-0"
                    >
                      <div className="w-8 h-8 rounded-full bg-gradient-brand grid place-items-center text-white text-xs font-bold shadow-sm">
                        {comment.author?.name
                          ?.charAt(0)
                          ?.toUpperCase() || "?"}
                      </div>
                    </Link>

                    <div
                      className="
                        flex-1
                        rounded-xl
                        px-4
                        py-3
                        bg-ink-50
                        dark:bg-slate-800
                        border border-transparent
                        dark:border-slate-700
                      "
                    >
                      <div className="flex items-center justify-between gap-3 mb-1">
                        <div className="flex items-center gap-2 min-w-0">
                          <span className="font-semibold text-ink-800 dark:text-slate-100 truncate">
                            {comment.author?.name ||
                              "User"}
                          </span>

                          {comment.author?.role && (
                            <span className="text-xs text-ink-400 dark:text-slate-500 capitalize">
                              {comment.author.role}
                            </span>
                          )}
                        </div>

                        <div className="flex items-center gap-2 flex-shrink-0">
                          <span className="text-xs text-ink-400 dark:text-slate-500">
                            {comment.createdAt
                              ? new Date(
                                  comment.createdAt
                                ).toLocaleDateString(
                                  undefined,
                                  {
                                    month: "short",
                                    day: "numeric",
                                    year: "numeric",
                                  }
                                )
                              : ""}
                          </span>

                          {canDelete && (
                            <button
                              type="button"
                              onClick={() =>
                                deleteComment(
                                  comment._id
                                )
                              }
                              className="
                                text-xs
                                text-rose-500
                                hover:text-rose-700
                                dark:text-rose-400
                                dark:hover:text-rose-300
                                transition-colors
                              "
                            >
                              Delete
                            </button>
                          )}
                        </div>
                      </div>

                      <p className="text-ink-700 dark:text-slate-300 whitespace-pre-wrap leading-relaxed">
                        {comment.text}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div
              className="
                rounded-xl
                border
                border-dashed
                border-ink-200
                dark:border-slate-700
                bg-ink-50/50
                dark:bg-slate-800/50
                px-4
                py-4
              "
            >
              <p className="text-sm text-ink-400 dark:text-slate-500">
                No comments yet. Start the discussion.
              </p>
            </div>
          )}

          {error && (
            <div className="mt-3 px-3 py-2 rounded-lg bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900/60 text-sm text-rose-700 dark:text-rose-300">
              {error}
            </div>
          )}

          {user ? (
            <div className="flex gap-2 mt-4">
              <input
                className="
                  input
                  flex-1
                  text-sm
                  dark:bg-slate-900
                  dark:border-slate-700
                  dark:text-slate-100
                  dark:placeholder:text-slate-500
                "
                placeholder="Add a comment…"
                value={text}
                maxLength={1000}
                onChange={(e) =>
                  setText(e.target.value)
                }
                onKeyDown={(e) => {
                  if (
                    e.key === "Enter" &&
                    !e.shiftKey
                  ) {
                    e.preventDefault();
                    submitComment();
                  }
                }}
              />

              <button
                type="button"
                onClick={submitComment}
                disabled={
                  submitting || !text.trim()
                }
                className="btn-primary btn-sm"
              >
                {submitting ? "Posting…" : "Post"}
              </button>
            </div>
          ) : (
            <p className="text-xs text-ink-400 dark:text-slate-500 mt-4">
              <Link
                to="/login"
                className="text-brand-600 dark:text-brand-300 hover:underline font-semibold"
              >
                Log in
              </Link>{" "}
              to comment on this solution.
            </p>
          )}
        </>
      )}
    </div>
  );
}

/* =========================================================
   EDIT SOLUTION
========================================================= */

function EditSolutionModal({
  solution,
  onClose,
  onSaved,
}) {
  const [form, setForm] = useState({
    problemBreakdown:
      solution.problemBreakdown || "",
    assumptions:
      solution.assumptions || "",
    stepByStep:
      solution.stepByStep || "",
    alternativeApproaches:
      solution.alternativeApproaches || "",
    finalInsight:
      solution.finalInsight || "",
  });

  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const update = (key, value) => {
    setForm((previous) => ({
      ...previous,
      [key]: value,
    }));
  };

  const save = async () => {
    setError("");

    if (
      !form.problemBreakdown.trim() ||
      !form.assumptions.trim() ||
      !form.stepByStep.trim() ||
      !form.finalInsight.trim()
    ) {
      setError(
        "Please complete all required sections."
      );
      return;
    }

    try {
      setSaving(true);

      await api.put(
        `/solutions/${solution._id}`,
        {
          problemBreakdown:
            form.problemBreakdown.trim(),
          assumptions:
            form.assumptions.trim(),
          stepByStep:
            form.stepByStep.trim(),
          alternativeApproaches:
            form.alternativeApproaches.trim(),
          finalInsight:
            form.finalInsight.trim(),
        }
      );

      await onSaved();
      onClose();
    } catch (error) {
      console.error(
        "Failed to update solution:",
        error
      );

      setError(
        error.response?.data?.message ||
          "Failed to update solution."
      );
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div
        className="
          bg-white
          dark:bg-slate-900
          border
          border-transparent
          dark:border-slate-700
          rounded-2xl
          shadow-2xl
          w-full
          max-w-2xl
          max-h-[90vh]
          overflow-y-auto
        "
      >
        <div className="p-6 border-b border-ink-100 dark:border-slate-700 flex items-center justify-between">
          <h3 className="font-display text-xl font-bold text-ink-900 dark:text-slate-100">
            Edit Solution
          </h3>

          <button
            type="button"
            onClick={onClose}
            className="text-ink-400 hover:text-ink-700 dark:text-slate-500 dark:hover:text-slate-200 text-2xl transition-colors"
          >
            ×
          </button>
        </div>

        <div className="p-6 space-y-5">
          {SECTIONS.map(([key, label, num]) => (
            <div key={key}>
              <div className="flex items-center gap-2 mb-2">
                <span className="text-xs font-bold text-brand-600 dark:text-brand-300">
                  {num}
                </span>

                <label className="label">
                  {label}
                </label>
              </div>

              <textarea
                rows={5}
                className="
                  input
                  resize-y
                  dark:bg-slate-950
                  dark:border-slate-700
                  dark:text-slate-100
                  dark:placeholder:text-slate-500
                "
                value={form[key]}
                onChange={(e) =>
                  update(key, e.target.value)
                }
              />
            </div>
          ))}

          {error && (
            <div className="px-3 py-2 rounded-lg bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900/60 text-sm text-rose-700 dark:text-rose-300">
              {error}
            </div>
          )}

          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={save}
              disabled={saving}
              className="btn-primary flex-1"
            >
              {saving
                ? "Saving…"
                : "Save Changes"}
            </button>

            <button
              type="button"
              onClick={onClose}
              disabled={saving}
              className="btn-ghost flex-1"
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* =========================================================
   THINKING GUIDE
========================================================= */

function getThinkingTips(problem) {
  const title =
    problem?.title?.toLowerCase() || "";

  const description =
    problem?.description?.toLowerCase() || "";

  const category =
    problem?.category?.toLowerCase() || "";

  const tags = Array.isArray(problem?.tags)
    ? problem.tags.join(" ").toLowerCase()
    : "";

  const text = `${title} ${description} ${category} ${tags}`;

  const tips = [];

  const groups = [
    {
      keywords: [
        "algorithm",
        "complexity",
        "dynamic programming",
        "greedy",
        "recursion",
        "sorting",
        "array",
        "string",
      ],
      tips: [
        "Start with a simple brute-force idea before optimizing it.",
        "Identify the input size and think about time and space complexity.",
        "Work through a small example by hand before generalizing.",
        "Check edge cases such as empty input, duplicates, and single-element input.",
      ],
    },

    {
      keywords: [
        "tree",
        "binary tree",
        "graph",
        "dfs",
        "bfs",
      ],
      tips: [
        "Draw the structure before writing the final solution.",
        "Track each traversal or modification step carefully.",
        "Identify whether the problem is about traversal, connectivity, or paths.",
        "Check the parent-child or node-edge relationships after each step.",
      ],
    },

    {
      keywords: [
        "sql",
        "dbms",
        "database",
        "normalization",
        "transaction",
        "join",
        "schema",
      ],
      tips: [
        "Identify the entities, tables, keys, and relationships first.",
        "Determine whether the task involves querying, schema design, or normalization.",
        "If writing SQL, separate SELECT, JOIN, WHERE, GROUP BY, and HAVING logically.",
        "Check whether the database operation satisfies the stated constraints.",
      ],
    },

    {
      keywords: [
        "react",
        "component",
        "state",
        "props",
        "hook",
        "useeffect",
        "usestate",
      ],
      tips: [
        "Break the problem into component structure, state, props, and rendering flow.",
        "Trace what happens during the first render and subsequent state changes.",
        "Check whether asynchronous data is available when the component renders.",
        "Verify whether the issue comes from state, props, effects, or conditional rendering.",
      ],
    },

    {
      keywords: [
        "node",
        "express",
        "api",
        "backend",
        "route",
        "server",
        "middleware",
      ],
      tips: [
        "Trace the request from the frontend to the route and then to the database.",
        "Check the HTTP method, URL, request body, and response format.",
        "Verify validation and middleware before looking at business logic.",
        "Test the API endpoint independently from the frontend.",
      ],
    },

    {
      keywords: [
        "mongodb",
        "mongoose",
        "document",
        "collection",
        "model",
      ],
      tips: [
        "Identify the collection, schema fields, and operation being performed.",
        "Check required fields and their exact names.",
        "Verify ObjectId references and populate relationships.",
        "Test the database query independently from the UI.",
      ],
    },

    {
      keywords: [
        "business",
        "marketing",
        "finance",
        "profit",
        "revenue",
        "sales",
        "strategy",
      ],
      tips: [
        "Identify the main business objective first.",
        "List the stakeholders affected by the decision.",
        "Separate financial, operational, marketing, and strategic factors.",
        "Compare the available options before selecting the best approach.",
      ],
    },

    {
      keywords: [
        "math",
        "algebra",
        "calculus",
        "probability",
        "statistics",
        "equation",
        "matrix",
      ],
      tips: [
        "Write down the formula or theorem you need first.",
        "Separate known values, unknown values, and the required result.",
        "Solve step by step instead of jumping to the final result.",
        "Check signs, substitutions, units, and intermediate calculations.",
      ],
    },
  ];

  for (const group of groups) {
    if (
      group.keywords.some((keyword) =>
        text.includes(keyword)
      )
    ) {
      tips.push(...group.tips);
    }
  }

  if (tips.length === 0) {
    tips.push(
      "Read the problem carefully and identify the exact requirement.",
      "Break the problem into smaller parts before solving it.",
      "List the inputs, outputs, assumptions, and constraints clearly.",
      "Work through a small example before generalizing."
    );
  }

  if (problem?.difficulty === "Easy") {
    tips.unshift(
      "Start with the simplest direct approach before trying to optimize."
    );
  }

  if (problem?.difficulty === "Medium") {
    tips.unshift(
      "Break the problem into smaller parts and verify each step."
    );
  }

  if (problem?.difficulty === "Hard") {
    tips.unshift(
      "Divide the problem into smaller subproblems and validate each intermediate result."
    );
  }

  return [...new Set(tips)].slice(0, 5);
}

function ThinkingGuide({ problem }) {
  const tips = getThinkingTips(problem);

  return (
    <div
      className="
        mt-6
        p-5
        rounded-2xl
        bg-gradient-to-br
        from-brand-50
        to-amber-50
        dark:from-slate-800
        dark:to-slate-800
        border
        border-brand-200
        dark:border-slate-700
        shadow-sm
      "
    >
      <div className="flex items-center gap-2 mb-4">
        <div className="w-8 h-8 rounded-xl bg-gradient-brand grid place-items-center text-white shadow-sm">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            className="w-4 h-4"
          >
            <path
              d="M12 2a7 7 0 0 1 7 7c0 3-1.8 5.5-4.5 6.7V18h-5v-2.3C6.8 14.5 5 12 5 9a7 7 0 0 1 7-7zM9 21h6M10 18h4"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        <span className="font-display font-bold text-brand-800 dark:text-brand-200">
          Thinking Guide
        </span>
      </div>

      <ul className="space-y-2.5">
        {tips.map((tip, index) => (
          <li
            key={index}
            className="flex items-start gap-2.5 text-sm text-ink-700 dark:text-slate-300 leading-relaxed"
          >
            <span className="mt-2 w-1.5 h-1.5 rounded-full bg-brand-500 dark:bg-brand-400 flex-shrink-0" />

            <span>{tip}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* =========================================================
   MAIN PAGE
========================================================= */

export default function ProblemDetail() {
  const { id } = useParams();
  const { user } = useAuth();

  const [problem, setProblem] = useState(null);
  const [solutions, setSolutions] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [bookmarked, setBookmarked] = useState(false);
  const [editSolution, setEditSolution] =
    useState(null);

  /* -------------------------------------------------------
     LOAD PROBLEM + SOLUTIONS
  ------------------------------------------------------- */

  const loadProblem = async () => {
    if (!id) return;

    try {
      setLoading(true);
      setError("");

      const response = await api.get(
        `/problems/${id}`
      );

      setProblem(response.data.problem);

      setSolutions(
        Array.isArray(response.data.solutions)
          ? response.data.solutions
          : []
      );
    } catch (error) {
      console.error(
        "Failed to load problem:",
        error
      );

      setError(
        error.response?.data?.message ||
          "Failed to load problem."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProblem();
  }, [id]);

  /* -------------------------------------------------------
     BOOKMARK STATUS
  ------------------------------------------------------- */

  useEffect(() => {
    if (!user || !id) {
      setBookmarked(false);
      return;
    }

    api
      .get(`/bookmarks/check/${id}`)
      .then((response) => {
        setBookmarked(
          Boolean(response.data.bookmarked)
        );
      })
      .catch(() => {
        setBookmarked(false);
      });
  }, [id, user]);

  /* -------------------------------------------------------
     VOTE
  ------------------------------------------------------- */

  const vote = async (solutionId) => {
    if (!user) return;

    try {
      await api.post(
        `/solutions/${solutionId}/vote`
      );

      await loadProblem();
    } catch (error) {
      console.error(
        "Failed to vote:",
        error
      );
    }
  };

  /* -------------------------------------------------------
     BOOKMARK
  ------------------------------------------------------- */

  const toggleBookmark = async () => {
    if (!user) return;

    try {
      const response = await api.post(
        "/bookmarks/toggle",
        {
          problemId: id,
        }
      );

      setBookmarked(
        Boolean(response.data.bookmarked)
      );
    } catch (error) {
      console.error(
        "Failed to toggle bookmark:",
        error
      );
    }
  };

  /* -------------------------------------------------------
     DELETE SOLUTION
  ------------------------------------------------------- */

  const deleteSolution = async (solutionId) => {
    if (!solutionId) return;

    const confirmed = window.confirm(
      "Delete this solution and all its comments?"
    );

    if (!confirmed) return;

    try {
      await api.delete(
        `/solutions/${solutionId}`
      );

      await loadProblem();
    } catch (error) {
      console.error(
        "Failed to delete solution:",
        error
      );

      alert(
        error.response?.data?.message ||
          "Failed to delete solution."
      );
    }
  };

  /* -------------------------------------------------------
     LOADING
  ------------------------------------------------------- */

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="skeleton h-6 w-32" />

        <div className="card space-y-4">
          <div className="skeleton h-5 w-24" />
          <div className="skeleton h-10 w-3/4" />
          <div className="skeleton h-5 w-40" />
          <div className="skeleton h-24 w-full" />
        </div>

        <div className="card">
          <div className="skeleton h-6 w-48 mb-5" />
          <div className="skeleton h-32 w-full" />
        </div>
      </div>
    );
  }

  /* -------------------------------------------------------
     ERROR / NOT FOUND
  ------------------------------------------------------- */

  if (!problem) {
    return (
      <div className="text-center py-16">
        <div className="text-5xl mb-4">!</div>

        <h1 className="font-display text-3xl font-bold mb-2 text-ink-900 dark:text-slate-100">
          Problem not found
        </h1>

        <p className="text-ink-500 dark:text-slate-400 mb-6">
          {error || "This problem does not exist."}
        </p>

        <Link
          to="/"
          className="btn-primary"
        >
          ← Back to problems
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto animate-fade-in">

      {/* EDIT MODAL */}

      {editSolution && (
        <EditSolutionModal
          solution={editSolution}
          onClose={() =>
            setEditSolution(null)
          }
          onSaved={loadProblem}
        />
      )}

      {/* BACK */}

      <Link
        to="/"
        className="
          inline-flex
          items-center
          gap-1.5
          text-sm
          font-semibold
          text-ink-600
          dark:text-slate-400
          hover:text-brand-700
          dark:hover:text-brand-300
          transition-colors
          mb-4
        "
      >
        ← Back to problems
      </Link>

      {/* =====================================================
          PROBLEM
      ===================================================== */}

      <div className="card relative overflow-hidden">
        <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-brand opacity-[0.06] rounded-full blur-3xl" />

        <div className="relative">
          <div className="flex items-start justify-between gap-4 mb-4">
            <div className="flex flex-wrap items-center gap-2">

              {problem.category && (
                <span className="badge-brand">
                  {problem.category}
                </span>
              )}

              {problem.difficulty && (
                <span
                  className={`
                    badge
                    ring-1
                    ring-inset
                    ${
                      diffStyles[
                        problem.difficulty
                      ] ||
                      "bg-ink-50 text-ink-600"
                    }
                    dark:bg-slate-800
                    dark:text-slate-300
                    dark:ring-slate-600
                  `}
                >
                  {problem.difficulty}
                </span>
              )}

              {problem.tags?.map((tag) => (
                <span
                  key={tag}
                  className="
                    inline-flex
                    items-center
                    px-2.5
                    py-0.5
                    rounded-full
                    bg-ink-100
                    dark:bg-slate-800
                    text-ink-600
                    dark:text-slate-400
                    text-xs
                    font-medium
                    border
                    border-transparent
                    dark:border-slate-700
                  "
                >
                  #{tag}
                </span>
              ))}
            </div>

            {user && (
              <button
                type="button"
                onClick={toggleBookmark}
                title={
                  bookmarked
                    ? "Remove bookmark"
                    : "Bookmark this problem"
                }
                className={`
                  flex-shrink-0
                  p-2
                  rounded-xl
                  border
                  transition-all
                  ${
                    bookmarked
                      ? "bg-amber-50 border-amber-300 text-amber-600 dark:bg-amber-500/10 dark:border-amber-500/40 dark:text-amber-400"
                      : "border-ink-200 text-ink-400 hover:border-amber-300 hover:text-amber-500 dark:border-slate-700 dark:text-slate-500 dark:hover:border-amber-500/50 dark:hover:text-amber-400"
                  }
                `}
              >
                <svg
                  viewBox="0 0 24 24"
                  fill={
                    bookmarked
                      ? "currentColor"
                      : "none"
                  }
                  className="w-5 h-5"
                >
                  <path
                    d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
            )}
          </div>

          <h1 className="font-display text-3xl sm:text-4xl font-bold leading-tight mb-4 text-ink-900 dark:text-slate-100">
            {problem.title}
          </h1>

          <div className="flex items-center gap-2.5 text-sm text-ink-500 dark:text-slate-400 mb-6">
            <Link
              to={
                problem.author?._id
                  ? `/profile/${problem.author._id}`
                  : "#"
              }
              className="flex items-center gap-2 hover:text-brand-700 dark:hover:text-brand-300 transition-colors"
            >
              <div className="w-7 h-7 rounded-full bg-gradient-brand grid place-items-center text-white text-xs font-bold">
                {problem.author?.name
                  ?.charAt(0)
                  ?.toUpperCase() || "?"}
              </div>

              <span>
                posted by{" "}
                <strong className="text-ink-700 dark:text-slate-200">
                  {problem.author?.name ||
                    "Unknown user"}
                </strong>
              </span>
            </Link>
          </div>

          <p className="text-ink-700 dark:text-slate-300 whitespace-pre-wrap leading-relaxed text-[15px]">
            {problem.description}
          </p>

          <ThinkingGuide
            problem={problem}
          />
        </div>
      </div>

      {/* =====================================================
          SOLUTIONS HEADER
      ===================================================== */}

      <div className="flex items-center justify-between mt-10 mb-5">
        <div>
          <p className="eyebrow mb-1">
            Discussion
          </p>

          <h2 className="font-display text-2xl font-bold text-ink-900 dark:text-slate-100">
            {solutions.length} Solution
            {solutions.length === 1
              ? ""
              : "s"}
          </h2>
        </div>

        {user ? (
          <Link
            to={`/problems/${id}/solve`}
            className="btn-primary"
          >
            + Add Solution
          </Link>
        ) : (
          <Link
            to="/login"
            className="btn-secondary"
          >
            Login to solve
          </Link>
        )}
      </div>

      {/* =====================================================
          NO SOLUTIONS
      ===================================================== */}

      {solutions.length === 0 ? (
        <div className="card text-center py-14 bg-gradient-to-br from-white to-brand-50/40 dark:from-slate-900 dark:to-slate-800">
          <div className="w-14 h-14 mx-auto mb-3 rounded-2xl bg-brand-50 dark:bg-brand-500/15 grid place-items-center text-brand-600 dark:text-brand-300">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              className="w-7 h-7"
            >
              <path
                d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          <h3 className="font-display text-xl font-bold mb-1 text-ink-900 dark:text-slate-100">
            No solutions yet
          </h3>

          <p className="text-ink-500 dark:text-slate-400">
            Be the first to break it down.
          </p>
        </div>
      ) : (

        /* ===================================================
           SOLUTION LIST
        =================================================== */

        <div className="space-y-6 animate-stagger">
          {solutions.map((solution) => {
            const authorId =
              solution.author?._id ||
              solution.author?.id;

            const currentUserId =
              user?.id || user?._id;

            const isOwner =
              user &&
              authorId &&
              currentUserId &&
              String(authorId) ===
                String(currentUserId);

            const voted =
              user &&
              Array.isArray(solution.votes) &&
              solution.votes.some(
                (voteId) =>
                  String(
                    voteId?._id ||
                      voteId?.id ||
                      voteId
                  ) ===
                  String(currentUserId)
              );

            return (
              <article
                key={solution._id}
                className="card"
              >

                {/* SOLUTION HEADER */}

                <header className="flex items-center justify-between gap-4 mb-5 pb-5 border-b border-ink-100 dark:border-slate-700">
                  <div className="flex items-center gap-3">
                    <Link
                      to={
                        authorId
                          ? `/profile/${authorId}`
                          : "#"
                      }
                    >
                      <div className="w-10 h-10 rounded-xl bg-gradient-brand grid place-items-center text-white font-bold shadow-sm">
                        {solution.author?.name
                          ?.charAt(0)
                          ?.toUpperCase() || "?"}
                      </div>
                    </Link>

                    <div>
                      <Link
                        to={
                          authorId
                            ? `/profile/${authorId}`
                            : "#"
                        }
                        className="font-semibold text-ink-900 dark:text-slate-100 hover:text-brand-700 dark:hover:text-brand-300 transition-colors"
                      >
                        {solution.author?.name ||
                          "Unknown user"}
                      </Link>

                      <p className="text-xs text-ink-500 dark:text-slate-500 capitalize">
                        {solution.author?.role ||
                          "member"}{" "}
                        ·{" "}
                        {solution.createdAt
                          ? new Date(
                              solution.createdAt
                            ).toLocaleDateString(
                              undefined,
                              {
                                month:
                                  "short",
                                day: "numeric",
                                year: "numeric",
                              }
                            )
                          : ""}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    {isOwner && (
                      <>
                        <button
                          type="button"
                          onClick={() =>
                            setEditSolution(
                              solution
                            )
                          }
                          className="
                            btn-ghost
                            btn-sm
                            text-xs
                          "
                        >
                          Edit
                        </button>

                        <button
                          type="button"
                          onClick={() =>
                            deleteSolution(
                              solution._id
                            )
                          }
                          className="
                            text-xs
                            text-rose-500
                            hover:text-rose-700
                            dark:text-rose-400
                            dark:hover:text-rose-300
                            border
                            border-rose-200
                            dark:border-rose-900/60
                            rounded-lg
                            px-2.5
                            py-1.5
                            transition-colors
                          "
                        >
                          Delete
                        </button>
                      </>
                    )}

                    <button
                      type="button"
                      onClick={() =>
                        vote(solution._id)
                      }
                      disabled={!user}
                      className={`
                        flex
                        items-center
                        gap-1.5
                        px-3.5
                        py-2
                        rounded-xl
                        border
                        font-semibold
                        transition-all
                        ${
                          voted
                            ? "bg-gradient-brand text-white border-transparent"
                            : "bg-white dark:bg-slate-800 border-ink-200 dark:border-slate-700 text-ink-700 dark:text-slate-300 hover:border-brand-400 hover:text-brand-700 dark:hover:text-brand-300"
                        }
                        disabled:opacity-50
                      `}
                      title={
                        user
                          ? "Toggle upvote"
                          : "Login to vote"
                      }
                    >
                      ▲{" "}
                      {solution.votes?.length ||
                        0}
                    </button>
                  </div>
                </header>

                {/* SOLUTION SECTIONS */}

                <div className="space-y-6">
                  {SECTIONS.map(
                    ([key, label, number]) => {
                      const value =
                        solution[key];

                      if (
                        !value ||
                        !String(value).trim()
                      ) {
                        return null;
                      }

                      return (
                        <section
                          key={key}
                          className="relative pl-12"
                        >
                          <div className="absolute left-0 top-0 w-9 h-9 rounded-xl bg-brand-50 dark:bg-brand-500/15 grid place-items-center font-display font-bold text-brand-700 dark:text-brand-300 text-sm">
                            {number}
                          </div>

                          <h3 className="text-sm font-bold uppercase tracking-wider text-brand-700 dark:text-brand-300 mb-1.5 mt-1.5">
                            {label}
                          </h3>

                          <p className="text-ink-800 dark:text-slate-300 whitespace-pre-wrap leading-relaxed">
                            {value}
                          </p>
                        </section>
                      );
                    }
                  )}
                </div>

                {/* COMMENTS */}

                <CommentSection
                  solutionId={
                    solution._id
                  }
                />
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}