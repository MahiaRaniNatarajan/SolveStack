const express = require("express");
const Solution = require("../models/Solution");
const Problem = require("../models/Problem");
const Comment = require("../models/Comment");
const { protect } = require("../middleware/auth");
 
const router = express.Router();
 
// POST /api/solutions
router.post("/", protect, async (req, res) => {
  try {
    const { problemId, problemBreakdown, assumptions, stepByStep, alternativeApproaches, finalInsight } = req.body;
    if (!problemId || !problemBreakdown || !assumptions || !stepByStep || !finalInsight)
      return res.status(400).json({ message: "All required sections must be filled" });
 
    const problem = await Problem.findById(problemId);
    if (!problem) return res.status(404).json({ message: "Problem not found" });
 
    const solution = await Solution.create({
      problem: problemId, author: req.user._id,
      problemBreakdown, assumptions, stepByStep, alternativeApproaches, finalInsight,
    });
    const populated = await solution.populate("author", "name email role");
    res.status(201).json(populated);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});
 
// PUT /api/solutions/:id — edit own solution
router.put("/:id", protect, async (req, res) => {
  try {
    const sol = await Solution.findById(req.params.id);
    if (!sol) return res.status(404).json({ message: "Not found" });
    if (sol.author.toString() !== req.user._id.toString())
      return res.status(403).json({ message: "Not authorized" });
 
    const { problemBreakdown, assumptions, stepByStep, alternativeApproaches, finalInsight } = req.body;
    Object.assign(sol, { problemBreakdown, assumptions, stepByStep, alternativeApproaches, finalInsight });
    await sol.save();
    const populated = await sol.populate("author", "name email role");
    res.json(populated);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});
 
// DELETE /api/solutions/:id
router.delete("/:id", protect, async (req, res) => {
  try {
    const sol = await Solution.findById(req.params.id);
    if (!sol) return res.status(404).json({ message: "Not found" });
    if (sol.author.toString() !== req.user._id.toString())
      return res.status(403).json({ message: "Not authorized" });
    await Comment.deleteMany({ solution: sol._id });
    await sol.deleteOne();
    res.json({ message: "Deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});
 
// POST /api/solutions/:id/vote
router.post("/:id/vote", protect, async (req, res) => {
  try {
    const sol = await Solution.findById(req.params.id);
    if (!sol) return res.status(404).json({ message: "Not found" });
    const idx = sol.votes.findIndex((u) => u.toString() === req.user._id.toString());
    if (idx === -1) sol.votes.push(req.user._id);
    else sol.votes.splice(idx, 1);
    await sol.save();
    res.json({ votes: sol.votes.length, voted: idx === -1 });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});
 
module.exports = router;
