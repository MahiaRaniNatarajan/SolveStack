const mongoose = require("mongoose");
 
const bookmarkSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    problem: { type: mongoose.Schema.Types.ObjectId, ref: "Problem", required: true },
  },
  { timestamps: true }
);
 
bookmarkSchema.index({ user: 1, problem: 1 }, { unique: true });
 
module.exports = mongoose.model("Bookmark", bookmarkSchema);
