const express = require("express");
const router = express.Router();
 
// ---------------------------------------------------------------------------
// Rule-based hint engine — no external API required
// ---------------------------------------------------------------------------
 
const CATEGORY_HINTS = {
  Coding: [
    "Break the problem into smaller sub-problems and solve each independently.",
    "Think about what data structure best fits the access pattern (stack, queue, map, set…).",
    "Consider edge cases first: empty input, single element, duplicates, negatives.",
    "Can you solve a simpler version of the problem first, then generalise?",
    "Think about time and space trade-offs — can you trade memory for speed?",
  ],
  Math: [
    "Look for a pattern by trying small concrete examples (n=1, 2, 3…).",
    "Check whether the problem has symmetry or a known formula you can adapt.",
    "Try working backwards from the desired result.",
    "Is there a visual or geometric interpretation that makes it clearer?",
    "Consider modular arithmetic if the numbers grow very large.",
  ],
  Science: [
    "State your assumptions explicitly before trying to solve anything.",
    "Identify the known variables and the unknowns — which equations connect them?",
    "Think about conservation laws (energy, mass, momentum) that must hold.",
    "Simplify: ignore friction, ideal gases, point masses — then add complexity back.",
    "Does dimensional analysis confirm your formula makes physical sense?",
  ],
  Business: [
    "Define success clearly — what metric are you optimising for?",
    "Map the stakeholders: who is affected and what do they each want?",
    "Apply a simple framework: SWOT, cost-benefit, or first-principles breakdown.",
    "Consider short-term vs long-term trade-offs before committing to a solution.",
    "What is the minimum viable action you could take to test your hypothesis?",
  ],
  Logic: [
    "List all given constraints explicitly before making any deductions.",
    "Try proof by contradiction: assume the opposite is true and look for a clash.",
    "Draw a truth table or a diagram to make abstract relationships concrete.",
    "Eliminate impossible options first — often the answer reveals itself.",
    "Check whether the problem is equivalent to a known puzzle type (pigeonhole, graph colouring…).",
  ],
  Other: [
    "Restate the problem in your own words — misreading the question is the most common mistake.",
    "Divide and conquer: split into parts, solve each, then combine.",
    "Look for analogies — has a similar problem appeared in a different domain?",
    "Seek the simplest possible solution first; optimise only if necessary.",
    "Ask: what information am I missing, and how could I obtain it?",
  ],
};
 
const DIFFICULTY_HINTS = {
  Easy: [
    "This is a straightforward problem — focus on getting the basic logic right before worrying about efficiency.",
    "Read the problem statement twice to make sure you haven't missed a constraint.",
  ],
  Medium: [
    "A brute-force solution is a fine starting point — get it working, then look for optimisations.",
    "Think about whether a two-pointer, sliding window, or divide-and-conquer approach applies.",
  ],
  Hard: [
    "Hard problems usually require combining two or more standard techniques — identify each piece separately.",
    "Dynamic programming hint: define the state clearly, write the recurrence, then optimise space.",
    "If the search space is huge, look for a way to prune it (greedy choice, binary search on the answer…).",
  ],
};
 
const KEYWORD_HINTS = [
  { words: ["sort", "order", "rank", "arrange"],      hint: "Sorting the input first often simplifies the rest of the logic significantly." },
  { words: ["duplicate", "unique", "distinct"],        hint: "A hash set gives O(1) lookup — useful for detecting duplicates quickly." },
  { words: ["maximum", "minimum", "optimal", "best"],  hint: "Ask yourself: does a greedy choice work, or do you need to consider all possibilities?" },
  { words: ["path", "route", "graph", "network", "connected"], hint: "Model the problem as a graph. BFS finds shortest paths; DFS explores all reachable nodes." },
  { words: ["subsequence", "substring", "overlap"],    hint: "Overlapping sub-problems suggest dynamic programming — define your DP state carefully." },
  { words: ["tree", "binary", "hierarchy", "parent", "child"], hint: "Recursive tree traversal (pre/in/post-order) solves most tree problems naturally." },
  { words: ["probability", "chance", "random", "expected"], hint: "Work out the sample space first, then count favourable outcomes." },
  { words: ["money", "cost", "profit", "revenue", "price"], hint: "Check units: are you comparing like-with-like? Annualise or normalise figures before comparing." },
  { words: ["time", "schedule", "deadline", "interval"], hint: "Interval problems often benefit from sorting by start or end time, then a greedy sweep." },
  { words: ["string", "character", "word", "text", "parse"], hint: "Consider a two-pointer or sliding-window scan across the string before reaching for regex." },
];
 
const STRUCTURAL_HINTS = [
  "Before writing any code or formula, state the problem in one sentence in your own words.",
  "Identify your input, your output, and any constraints — write them down explicitly.",
  "Work through a small concrete example by hand before generalising.",
  "Think about what makes this problem hard, then ask whether that specific difficulty can be removed.",
  "Once you have a solution, test it against the simplest possible edge case.",
];
 
function pickHints(title, description, category, difficulty) {
  const hints = [];
  const text = `${title} ${description}`.toLowerCase();
 
  // 1. One difficulty-specific hint
  const diffList = DIFFICULTY_HINTS[difficulty] || DIFFICULTY_HINTS.Medium;
  hints.push(diffList[Math.floor(Math.random() * diffList.length)]);
 
  // 2. Keyword-matched hints (up to 2)
  const matched = KEYWORD_HINTS.filter((k) => k.words.some((w) => text.includes(w)));
  const picked = matched.sort(() => Math.random() - 0.5).slice(0, 2);
  picked.forEach((m) => hints.push(m.hint));
 
  // 3. Fill remaining slots with category hints
  const catList = CATEGORY_HINTS[category] || CATEGORY_HINTS.Other;
  const shuffledCat = [...catList].sort(() => Math.random() - 0.5);
  for (const h of shuffledCat) {
    if (hints.length >= 4) break;
    if (!hints.includes(h)) hints.push(h);
  }
 
  // 4. Always finish with one structural thinking hint
  const structural = STRUCTURAL_HINTS[Math.floor(Math.random() * STRUCTURAL_HINTS.length)];
  if (!hints.includes(structural)) hints.push(structural);
 
  return hints.slice(0, 5);
}
 
// POST /api/hint
router.post("/", (req, res) => {
  const { title = "", description = "", category = "Other", difficulty = "Medium" } = req.body;
  if (!title && !description)
    return res.status(400).json({ message: "title or description required" });
 
  const hints = pickHints(title, description, category, difficulty);
  const hint = hints.map((h, i) => `${i + 1}. ${h}`).join("\n");
  res.json({ hint });
});
 
module.exports = router;
