const express = require("express");
const jwt = require("jsonwebtoken");
const User = require("../models/User");
const { protect } = require("../middleware/auth");

const router = express.Router();

const signToken = (id) =>
  jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: "7d" });


// ============================================================
// POST /api/auth/register
// ============================================================
router.post("/register", async (req, res) => {
  try {
    const {
      name,
      username,
      email,
      password,
      role,
    } = req.body;

    // Accept either username or name
    const finalUsername = username || name;

    // Validate required fields
    if (!name || !finalUsername || !email || !password) {
      return res.status(400).json({
        message: "Name, username, email and password are required",
      });
    }

    // Check email
    const emailExists = await User.findOne({ email });

    if (emailExists) {
      return res.status(400).json({
        message: "Email already registered",
      });
    }

    // Check username
    const usernameExists = await User.findOne({
      username: finalUsername,
    });

    if (usernameExists) {
      return res.status(400).json({
        message: "Username already taken",
      });
    }

    // Create user
    const user = await User.create({
      name,
      username: finalUsername,
      email,
      password,
      role: role || "student",
    });

    res.status(201).json({
      token: signToken(user._id),

      user: {
        id: user._id,
        name: user.name,
        username: user.username,
        email: user.email,
        role: user.role,
        bio: user.bio,
      },
    });

  } catch (err) {
    console.error("REGISTER ERROR:", err);

    res.status(500).json({
      message: err.message || "Registration failed",
    });
  }
});


// ============================================================
// POST /api/auth/login
// ============================================================
router.post("/login", async (req, res) => {
  try {
    const {
      email,
      password,
    } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        message: "Email and password are required",
      });
    }

    const user = await User.findOne({ email });

    if (!user || !(await user.matchPassword(password))) {
      return res.status(401).json({
        message: "Invalid email or password",
      });
    }

    res.json({
      token: signToken(user._id),

      user: {
        id: user._id,
        name: user.name,
        username: user.username,
        email: user.email,
        role: user.role,
        bio: user.bio,
      },
    });

  } catch (err) {
    console.error("LOGIN ERROR:", err);

    res.status(500).json({
      message: err.message || "Login failed",
    });
  }
});


// ============================================================
// GET /api/auth/me
// ============================================================
router.get("/me", protect, (req, res) => {
  res.json({
    user: req.user,
  });
});


module.exports = router;