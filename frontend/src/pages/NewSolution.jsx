import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../lib/api";

const SECTIONS = [
  {
    key: "problemBreakdown",
    num: "01",
    label: "Problem Breakdown",
    description: "Understand what the problem is asking.",
    placeholder:
      "Restate the problem in your own words. Break it into smaller parts and identify exactly what needs to be solved.",
    required: true,
  },
  {
    key: "assumptions",
    num: "02",
    label: "Assumptions",
    description: "State the conditions you are working with.",
    placeholder:
      "What are you assuming about the inputs, constraints, data, or context?",
    required: true,
  },
  {
    key: "stepByStep",
    num: "03",
    label: "Step-by-Step Solution",
    description: "Explain how you reached your solution.",
    placeholder:
      "Walk through your reasoning step by step. Explain what you did and why.",
    required: true,
  },
  {
    key: "alternativeApproaches",
    num: "04",
    label: "Alternative Approaches",
    description: "Consider other possible solutions.",
    placeholder:
      "Are there other ways to solve this? Explain alternative approaches and their trade-offs if relevant.",
    required: false,
  },
  {
    key: "finalInsight",
    num: "05",
    label: "Final Insight",
    description: "Summarize the most important takeaway.",
    placeholder:
      "What is the key takeaway? What did this problem teach you?",
    required: true,
  },
];

const INITIAL_FORM = {
  problemBreakdown: "",
  assumptions: "",
  stepByStep: "",
  alternativeApproaches: "",
  finalInsight: "",
};

export default function NewSolution() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [problem, setProblem] = useState(null);
  const [loadingProblem, setLoadingProblem] = useState(true);

  const [form, setForm] = useState(INITIAL_FORM);

  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(false);

  /* =========================================================
     LOAD PROBLEM
  ========================================================= */

  useEffect(() => {
    let mounted = true;

    const loadProblem = async () => {
      if (!id) {
        if (mounted) {
          setErr("Problem ID is missing.");
          setLoadingProblem(false);
        }
        return;
      }

      try {
        setLoadingProblem(true);
        setErr("");

        const response = await api.get(`/problems/${id}`);

        if (!mounted) return;

        /*
         * Your backend may return:
         *
         * {
         *   problem,
         *   solutions
         * }
         *
         * We only need problem here.
         */
        setProblem(response.data?.problem || null);
      } catch (error) {
        console.error("Failed to load problem:", error);

        if (mounted) {
          setErr(
            error.response?.data?.message ||
              "Unable to load this problem."
          );
        }
      } finally {
        if (mounted) {
          setLoadingProblem(false);
        }
      }
    };

    loadProblem();

    return () => {
      mounted = false;
    };
  }, [id]);

  /* =========================================================
     FORM UPDATE
  ========================================================= */

  const updateField = (key, value) => {
    setForm((previous) => ({
      ...previous,
      [key]: value,
    }));

    if (err) {
      setErr("");
    }
  };

  /* =========================================================
     SUBMIT SOLUTION
  ========================================================= */

  const onSubmit = async (e) => {
    e.preventDefault();

    if (loading) return;

    setErr("");

    if (!id) {
      setErr("Problem ID is missing.");
      return;
    }

    /* -------------------------------------------------------
       VALIDATE REQUIRED SECTIONS
    ------------------------------------------------------- */

    for (const section of SECTIONS) {
      if (
        section.required &&
        !form[section.key].trim()
      ) {
        setErr(`${section.label} is required.`);

        document
          .getElementById(`solution-${section.key}`)
          ?.focus();

        return;
      }
    }

    /* -------------------------------------------------------
       CREATE PAYLOAD
       
       IMPORTANT:
       These names MUST match backend routes/solutions.js
       
       problemId
       problemBreakdown
       assumptions
       stepByStep
       alternativeApproaches
       finalInsight
    ------------------------------------------------------- */

    const payload = {
      problemId: id,
      problemBreakdown: form.problemBreakdown.trim(),
      assumptions: form.assumptions.trim(),
      stepByStep: form.stepByStep.trim(),
      alternativeApproaches:
        form.alternativeApproaches.trim(),
      finalInsight: form.finalInsight.trim(),
    };

    console.log("Submitting solution:", payload);

    try {
      setLoading(true);

      const response = await api.post(
        "/solutions",
        payload
      );

      console.log(
        "Solution created successfully:",
        response.data
      );

      /*
       * IMPORTANT:
       *
       * Do NOT navigate to a solution route.
       * Go back to the problem page.
       *
       * ProblemDetail.jsx will reload:
       *
       * GET /api/problems/:id
       *
       * and display the newly-created solution.
       */

      navigate(`/problems/${id}`, {
        replace: true,
      });
    } catch (error) {
      console.error(
        "Solution submission error:",
        error
      );

      /*
       * Show the actual backend error when available.
       */
      const message =
        error.response?.data?.message ||
        error.response?.data?.error ||
        error.message ||
        "Failed to submit solution.";

      setErr(message);
    } finally {
      setLoading(false);
    }
  };

  /* =========================================================
     LOADING PROBLEM
  ========================================================= */

  if (loadingProblem) {
    return (
      <div className="max-w-3xl mx-auto animate-fade-in-up">
        <div className="skeleton h-4 w-32 mb-3" />

        <div className="skeleton h-10 w-72 mb-3" />

        <div className="skeleton h-5 w-full max-w-xl mb-8" />

        <div className="space-y-4">
          {[1, 2, 3].map((item) => (
            <div
              key={item}
              className="card"
            >
              <div className="skeleton h-6 w-48 mb-4" />
              <div className="skeleton h-32 w-full" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  /* =========================================================
     PROBLEM NOT FOUND
  ========================================================= */

  if (!problem) {
    return (
      <div className="max-w-3xl mx-auto text-center py-16">
        <div className="w-16 h-16 mx-auto mb-5 rounded-2xl bg-rose-50 dark:bg-rose-500/10 grid place-items-center text-rose-500 text-2xl font-bold">
          !
        </div>

        <h1 className="font-display text-2xl font-bold mb-2">
          Problem not found
        </h1>

        <p className="text-ink-500 mb-6">
          {err || "This problem does not exist."}
        </p>

        <button
          type="button"
          onClick={() => navigate("/")}
          className="btn-primary"
        >
          ← Back to problems
        </button>
      </div>
    );
  }

  /* =========================================================
     MAIN
  ========================================================= */

  return (
    <div className="max-w-3xl mx-auto animate-fade-in-up">

      {/* -----------------------------------------------------
          HEADER
      ----------------------------------------------------- */}

      <div className="mb-8">
        <p className="eyebrow mb-2">
          Structured response
        </p>

        <h1 className="font-display text-3xl sm:text-4xl font-bold mb-2">
          Submit Solution
        </h1>

        <p className="text-ink-500 text-lg">
          For:{" "}
          <strong className="text-ink-900">
            {problem.title}
          </strong>
        </p>
      </div>

      {/* -----------------------------------------------------
          ERROR
      ----------------------------------------------------- */}

      {err && (
        <div className="mb-5 px-4 py-3 rounded-xl bg-rose-50 border border-rose-200 text-sm text-rose-700 dark:bg-rose-500/10 dark:border-rose-500/30 dark:text-rose-300">
          <div className="flex items-start gap-3">
            <span className="font-bold">!</span>

            <div>
              <p className="font-semibold">
                Unable to submit solution
              </p>

              <p className="mt-0.5">
                {err}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* -----------------------------------------------------
          FORM
      ----------------------------------------------------- */}

      <form
        onSubmit={onSubmit}
        className="space-y-4 animate-stagger"
      >
        {SECTIONS.map((section) => (
          <div
            key={section.key}
            className="card"
          >
            {/* Section header */}

            <div className="flex items-start gap-3 mb-4">
              <div className="flex-shrink-0 w-9 h-9 rounded-xl bg-brand-50 dark:bg-brand-500/15 grid place-items-center font-display font-bold text-brand-700 dark:text-brand-300 text-sm">
                {section.num}
              </div>

              <div className="flex-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <label
                    htmlFor={`solution-${section.key}`}
                    className="text-base font-bold text-ink-900"
                  >
                    {section.label}
                  </label>

                  {!section.required && (
                    <span className="text-xs font-medium text-ink-400 uppercase tracking-wider">
                      Optional
                    </span>
                  )}
                </div>

                <p className="text-xs text-ink-500 mt-0.5">
                  {section.description}
                </p>
              </div>
            </div>

            {/* Textarea */}

            <textarea
              id={`solution-${section.key}`}
              rows={section.key === "stepByStep" ? 7 : 5}
              required={section.required}
              disabled={loading}
              className="input resize-y"
              placeholder={section.placeholder}
              value={form[section.key]}
              onChange={(e) =>
                updateField(
                  section.key,
                  e.target.value
                )
              }
            />

            {/* Character count */}

            <div className="flex justify-end mt-1.5">
              <span className="text-[11px] text-ink-400">
                {form[section.key].length} characters
              </span>
            </div>
          </div>
        ))}

        {/* ---------------------------------------------------
            ACTIONS
        --------------------------------------------------- */}

        <div className="flex flex-col-reverse sm:flex-row gap-3 justify-end pt-3">
          <button
            type="button"
            onClick={() => navigate(-1)}
            disabled={loading}
            className="btn-secondary"
          >
            Cancel
          </button>

          <button
            type="submit"
            disabled={loading}
            className="btn-primary btn-lg"
          >
            {loading ? (
              <>
                <span className="inline-block w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                Submitting…
              </>
            ) : (
              <>
                Submit Solution
                <span aria-hidden="true">
                  →
                </span>
              </>
            )}
          </button>
        </div>
      </form>

      {/* -----------------------------------------------------
          HELPER TEXT
      ----------------------------------------------------- */}

      <div className="mt-8 p-4 rounded-xl bg-ink-100/50 dark:bg-white/5 border border-ink-100 dark:border-white/10">
        <p className="text-xs text-ink-500 leading-relaxed">
          <strong className="text-ink-700">
            Tip:
          </strong>{" "}
          A strong solution explains not only the answer,
          but also the reasoning behind it. Be clear,
          structured, and specific.
        </p>
      </div>
    </div>
  );
}