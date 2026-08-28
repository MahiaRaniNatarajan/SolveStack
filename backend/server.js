require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
 
const authRoutes     = require("./routes/auth");
const problemRoutes  = require("./routes/problems");
const solutionRoutes = require("./routes/solutions");
const commentRoutes  = require("./routes/comments");
const bookmarkRoutes = require("./routes/bookmarks");
const profileRoutes  = require("./routes/profile");
const hintRoutes     = require("./routes/hint");
 
const app = express();
connectDB();
 
app.use(cors({ origin: process.env.CLIENT_URL || "http://localhost:5173", credentials: true }));
app.use(express.json());
 
app.get("/", (_req, res) => res.json({ message: "SolveStack API is running 🚀" }));
app.use("/api/auth",      authRoutes);
app.use("/api/problems",  problemRoutes);
app.use("/api/solutions", solutionRoutes);
app.use("/api/comments",  commentRoutes);
app.use("/api/bookmarks", bookmarkRoutes);
app.use("/api/profile",   profileRoutes);
app.use("/api/hint",      hintRoutes);
 
app.use((_req, res) => res.status(404).json({ message: "Route not found" }));
app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(err.status || 500).json({ message: err.message || "Server error" });
});
 
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(` Server running on port ${PORT}`));
