const express = require("express");
const Comment = require("../models/Comment");
const Solution = require("../models/Solution");
const { protect } = require("../middleware/auth");
 
const router = express.Router();
 
// GET /api/comments?solutionId=xxx
router.get("/", async (req, res) => {
  try {
    const { solutionId } = req.query;
    if (!solutionId) return res.status(400).json({ message: "solutionId required" });
    const comments = await Comment.find({ solution: solutionId })
      .populate("author", "name role")
      .sort({ createdAt: 1 });
    res.json(comments);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});
 
// POST /api/comments
router.post("/", protect, async (req, res) => {
  try {
    const { solutionId, text } = req.body;
    if (!solutionId || !text) return res.status(400).json({ message: "solutionId and text required" });
    const sol = await Solution.findById(solutionId);
    if (!sol) return res.status(404).json({ message: "Solution not found" });
    const comment = await Comment.create({ solution: solutionId, author: req.user._id, text });
    const populated = await comment.populate("author", "name role");
    res.status(201).json(populated);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});
 
// DELETE /api/comments/:id
router.delete("/:id", protect, async (req, res) => {
  try {
    const comment = await Comment.findById(req.params.id);
    if (!comment) return res.status(404).json({ message: "Not found" });
    if (comment.author.toString() !== req.user._id.toString())
      return res.status(403).json({ message: "Not authorized" });
    await comment.deleteOne();
    res.json({ message: "Deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});
 
module.exports = router;
