const express = require("express");
const Bookmark = require("../models/Bookmark");
const Problem = require("../models/Problem");
const Solution = require("../models/Solution");
const { protect } = require("../middleware/auth");
 
const router = express.Router();
 
// GET /api/bookmarks — get current user's bookmarked problems
router.get("/", protect, async (req, res) => {
  try {
    const bookmarks = await Bookmark.find({ user: req.user._id })
      .populate({ path: "problem", populate: { path: "author", select: "name" } })
      .sort({ createdAt: -1 });
 
    const withCounts = await Promise.all(
      bookmarks.map(async (b) => {
        if (!b.problem) return null;
        const count = await Solution.countDocuments({ problem: b.problem._id });
        return { ...b.problem.toObject(), solutionCount: count, bookmarked: true };
      })
    );
    res.json(withCounts.filter(Boolean));
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});
 
// POST /api/bookmarks/toggle
router.post("/toggle", protect, async (req, res) => {
  try {
    const { problemId } = req.body;
    if (!problemId) return res.status(400).json({ message: "problemId required" });
    const existing = await Bookmark.findOne({ user: req.user._id, problem: problemId });
    if (existing) {
      await existing.deleteOne();
      return res.json({ bookmarked: false });
    }
    await Bookmark.create({ user: req.user._id, problem: problemId });
    res.json({ bookmarked: true });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});
 
// GET /api/bookmarks/check/:problemId
router.get("/check/:problemId", protect, async (req, res) => {
  try {
    const bm = await Bookmark.findOne({ user: req.user._id, problem: req.params.problemId });
    res.json({ bookmarked: !!bm });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});
 
module.exports = router;
