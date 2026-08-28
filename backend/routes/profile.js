const express = require("express");
const User = require("../models/User");
const Problem = require("../models/Problem");
const Solution = require("../models/Solution");
const { protect } = require("../middleware/auth");
 
const router = express.Router();
 
// GET /api/profile/:id
router.get("/:id", async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select("-password");
    if (!user) return res.status(404).json({ message: "User not found" });
 
    const [problems, solutions] = await Promise.all([
      Problem.find({ author: user._id }).sort({ createdAt: -1 }).limit(10),
      Solution.find({ author: user._id }).populate("problem", "title").sort({ createdAt: -1 }).limit(10),
    ]);
 
    const totalVotes = solutions.reduce((acc, s) => acc + (s.votes?.length || 0), 0);
 
    res.json({ user, problems, solutions, stats: { totalVotes, problemCount: problems.length, solutionCount: solutions.length } });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});
 
// PUT /api/profile/me — update bio
router.put("/me", protect, async (req, res) => {
  try {
    const { bio, name } = req.body;
    const user = await User.findByIdAndUpdate(
      req.user._id,
      { ...(bio !== undefined && { bio }), ...(name && { name }) },
      { new: true }
    ).select("-password");
    res.json({ user });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});
 
module.exports = router;
