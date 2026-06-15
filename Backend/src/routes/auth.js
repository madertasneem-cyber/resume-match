// const authenticate = require('../middleware/authenticate'); 
// const express = require("express");
// const router = express.Router();
// const bcrypt = require("bcryptjs");
// const jwt = require("jsonwebtoken");
// const pool = require("../config/db");

// // POST /api/auth/register
// router.post("/register", async (req, res) => {
//   const { email, password, full_name } = req.body;

//   try {
//     // Check if user exists
//     const existing = await pool.query(
//       "SELECT id FROM users WHERE email = $1",
//       [email]
//     );

//     if (existing.rows.length > 0) {
//       return res.status(400).json({ success: false, message: "Email already registered" });
//     }

//     // Hash password
//     const password_hash = await bcrypt.hash(password, 10);

//     // Insert user
//     const result = await pool.query(
//       "INSERT INTO users (email, password_hash, full_name) VALUES ($1, $2, $3) RETURNING id, email, full_name, plan",
//       [email, password_hash, full_name]
//     );

//     const user = result.rows[0];

//     // Generate JWT
//     const token = jwt.sign(
//       { id: user.id, email: user.email },
//       process.env.JWT_SECRET,
//       { expiresIn: "7d" }
//     );

//     res.json({ success: true, token, user });
//   } catch (error) {
//     res.status(500).json({ success: false, message: error.message });
//   }
// });

// // POST /api/auth/login
// router.post("/login", async (req, res) => {
//   const { email, password } = req.body;

//   try {
//     // Find user
//     const result = await pool.query(
//       "SELECT * FROM users WHERE email = $1",
//       [email]
//     );

//     if (result.rows.length === 0) {
//       return res.status(401).json({ success: false, message: "Invalid email or password" });
//     }

//     const user = result.rows[0];

//     // Check password
//     const valid = await bcrypt.compare(password, user.password_hash);
//     if (!valid) {
//       return res.status(401).json({ success: false, message: "Invalid email or password" });
//     }

//     // Generate JWT
//     const token = jwt.sign(
//       { id: user.id, email: user.email },
//       process.env.JWT_SECRET,
//       { expiresIn: "7d" }
//     );

//     res.json({
//       success: true,
//       token,
//       user: {
//         id: user.id,
//         email: user.email,
//         full_name: user.full_name,
//         plan: user.plan,
//       },
//     });
//   } catch (error) {
//     res.status(500).json({ success: false, message: error.message });
//   }
// });

// // GET /api/auth/me
// router.get("/me", authenticate, async (req, res) => {
//   try {
//     const result = await pool.query(
//       "SELECT id, email, full_name, plan, created_at FROM users WHERE id = $1",
//       [req.user.id]
//     );
//     res.json({ success: true, user: result.rows[0] });
//   } catch (error) {
//     res.status(500).json({ success: false, message: error.message });
//   }
// });

// module.exports = router;









require("dotenv").config();
const authenticate = require('../middleware/authenticate');
const express = require("express");
const router = express.Router();
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const pool = require("../config/db");
const nodemailer = require("nodemailer");
const crypto = require("crypto");

// In-memory store for pending registrations
const pendingRegistrations = new Map();

// Gmail transporter
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
  tls: {
    rejectUnauthorized: false,
  },
});

// POST /api/auth/register-intent
router.post("/register-intent", async (req, res) => {
  const { email, password, full_name } = req.body;

  if (!email || !password || !full_name) {
    return res.status(400).json({ success: false, message: "All fields are required" });
  }
  if (password.length < 8) {
    return res.status(400).json({ success: false, message: "Password must be at least 8 characters" });
  }

  try {
    // Check if email already registered
    const existing = await pool.query("SELECT id FROM users WHERE email = $1", [email]);
    if (existing.rows.length > 0) {
      return res.status(400).json({ success: false, message: "Email already registered" });
    }

    // Generate 6-digit OTP
    const otp = crypto.randomInt(100000, 999999).toString();
    const password_hash = await bcrypt.hash(password, 10);

    // Save to pending store (10 min expiry)
    pendingRegistrations.set(email, {
      password_hash,
      full_name,
      otp,
      expiresAt: Date.now() + 10 * 60 * 1000,
    });

    // Send OTP email
    await transporter.sendMail({
      from: `"ResuMatch" <${process.env.EMAIL_USER}>`,
      to: email,
      subject: "Your ResuMatch verification code",
      html: `
        <div style="font-family: sans-serif; max-width: 480px; margin: auto; padding: 24px;">
          <h2 style="color: #111;">Verify your email</h2>
          <p>Hi ${full_name}, use the code below to complete your signup. It expires in 10 minutes.</p>
          <div style="font-size: 36px; font-weight: bold; letter-spacing: 10px; text-align: center;
                      padding: 24px; background: #f5f5f5; border-radius: 8px; margin: 24px 0;">
            ${otp}
          </div>
          <p style="color: #888; font-size: 13px;">If you didn't request this, ignore this email.</p>
        </div>
      `,
    });

    res.json({ success: true, message: "Verification code sent to your email" });
  } catch (error) {
    console.error("register-intent error:", error);
    res.status(500).json({ success: false, message: "Failed to send verification email" });
  }
});

// POST /api/auth/register-verify
router.post("/register-verify", async (req, res) => {
  const { email, otp } = req.body;

  if (!email || !otp) {
    return res.status(400).json({ success: false, message: "Email and OTP are required" });
  }

  const pending = pendingRegistrations.get(email);

  if (!pending) {
    return res.status(400).json({ success: false, message: "No pending registration. Please sign up again." });
  }
  if (Date.now() > pending.expiresAt) {
    pendingRegistrations.delete(email);
    return res.status(400).json({ success: false, message: "Code expired. Please sign up again." });
  }
  if (pending.otp !== otp.trim()) {
    return res.status(400).json({ success: false, message: "Invalid verification code" });
  }

  try {
    const result = await pool.query(
      "INSERT INTO users (email, password_hash, full_name) VALUES ($1, $2, $3) RETURNING id, email, full_name, plan",
      [email, pending.password_hash, pending.full_name]
    );
    const user = result.rows[0];

    pendingRegistrations.delete(email);

    const token = jwt.sign(
      { id: user.id, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    res.json({ success: true, token, user });
  } catch (error) {
    console.error("register-verify error:", error);
    res.status(500).json({ success: false, message: error.message });
  }
});

// POST /api/auth/login
router.post("/login", async (req, res) => {
  const { email, password } = req.body;

  try {
    const result = await pool.query("SELECT * FROM users WHERE email = $1", [email]);

    if (result.rows.length === 0) {
      return res.status(401).json({ success: false, message: "Invalid email or password" });
    }

    const user = result.rows[0];
    const valid = await bcrypt.compare(password, user.password_hash);

    if (!valid) {
      return res.status(401).json({ success: false, message: "Invalid email or password" });
    }

    const token = jwt.sign(
      { id: user.id, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    res.json({
      success: true,
      token,
      user: { id: user.id, email: user.email, full_name: user.full_name, plan: user.plan },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// GET /api/auth/me
router.get("/me", authenticate, async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT id, email, full_name, plan, created_at FROM users WHERE id = $1",
      [req.user.id]
    );
    res.json({ success: true, user: result.rows[0] });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

module.exports = router;