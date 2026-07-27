const express = require("express");

const router = express.Router();

// @route   POST /api/login
router.post("/login", async (req, res, next) => {
  try {
    const { email, password } = req.body;

    // Fail fast on missing input before touching the DB
    if (!email || !password) {
      return res.status(400).json({ message: "Email and password are required" });
    }
    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    // Minimal payload — just enough to identify the user later.
    // Never put the password or other sensitive fields in here;
    // JWTs are base64-encoded, not encrypted, so anyone can decode them.
    const token = jwt.sign(
      { id: user._id },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN || "7d" }
    );

    res.status(200).json({
      token,
      user: {
        id: user._id,
        username: user.username,
        email: user.email,
      },
    });
  } catch (err) {
    console.error("Login error:", err.message);
    res.status(500).json({ message: "Server error" });
  }
});
router.post("/login", async (req, res, next) => {});

module.exports = router;
