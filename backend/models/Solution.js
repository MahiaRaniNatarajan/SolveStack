const mongoose = require("mongoose");
 
const solutionSchema = new mongoose.Schema(
  {
    problem: { type: mongoose.Schema.Types.ObjectId, ref: "Problem", required: true },
    author: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    problemBreakdown: { type: String, required: true },
    assumptions: { type: String, required: true },
    stepByStep: { type: String, required: true },
    alternativeApproaches: { type: String, default: "" },
    finalInsight: { type: String, required: true },
    votes: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }],
  },
  { timestamps: true }
);
 
module.exports = mongoose.model("Solution", solutionSchema);
