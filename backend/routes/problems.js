const express = require("express");
const Problem = require("../models/Problem");
const Solution = require("../models/Solution");
const { protect } = require("../middleware/auth");
 
const router = express.Router();
 
// GET /api/problems
router.get("/", async (req, res) => {
  try {
    const { category, difficulty, q, tag, sort } = req.query;
    const filter = {};
    if (category) filter.category = category;
    if (difficulty) filter.difficulty = difficulty;
    if (tag) filter.tags = tag;
    if (q) filter.title = { $regex: q, $options: "i" };
 
    const problems = await Problem.find(filter)
      .populate("author", "name email")
      .sort({ createdAt: -1 });
 
    let withCounts = await Promise.all(
      problems.map(async (p) => {
        const count = await Solution.countDocuments({ problem: p._id });
        const votes = await Solution.aggregate([
          { $match: { problem: p._id } },
          { $project: { voteCount: { $size: "$votes" } } },
          { $group: { _id: null, total: { $sum: "$voteCount" } } },
        ]);
        return { ...p.toObject(), solutionCount: count, totalVotes: votes[0]?.total || 0 };
      })
    );
 
    if (sort === "solutions") withCounts.sort((a, b) => b.solutionCount - a.solutionCount);
    else if (sort === "votes") withCounts.sort((a, b) => b.totalVotes - a.totalVotes);
 
    res.json(withCounts);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});
 
// GET /api/problems/:id
router.get("/:id", async (req, res) => {
  try {
    const problem = await Problem.findById(req.params.id).populate("author", "name email role _id");
    if (!problem) return res.status(404).json({ message: "Problem not found" });
 
    const solutions = await Solution.find({ problem: problem._id })
      .populate("author", "name email role _id")
      .sort({ createdAt: -1 });
 
    res.json({ problem, solutions });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});
 
// POST /api/problems
router.post("/", protect, async (req, res) => {
  try {
    const { title, description, category, difficulty, tags } = req.body;
    if (!title || !description)
      return res.status(400).json({ message: "Title and description are required" });
 
    const problem = await Problem.create({
      title, description, category, difficulty,
      tags: (tags || []).map((t) => t.toLowerCase().trim()).filter(Boolean).slice(0, 8),
      author: req.user._id,
    });
    res.status(201).json(problem);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});
 
// DELETE /api/problems/:id
router.delete("/:id", protect, async (req, res) => {
  try {
    const problem = await Problem.findById(req.params.id);
    if (!problem) return res.status(404).json({ message: "Not found" });
    if (problem.author.toString() !== req.user._id.toString())
      return res.status(403).json({ message: "Not authorized" });
    await Solution.deleteMany({ problem: problem._id });
    await problem.deleteOne();
    res.json({ message: "Deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});
 
module.exports = router;
