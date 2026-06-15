// const express = require("express");
// const router = express.Router();
// const Razorpay = require("razorpay");
// const crypto = require("crypto");

// const razorpay = new Razorpay({
//   key_id: process.env.RAZORPAY_KEY_ID,
//   key_secret: process.env.RAZORPAY_KEY_SECRET,
// });

// // POST /api/payment/create-order
// router.post("/create-order", async (req, res) => {
//   const { plan } = req.body;

//   const plans = {
//     basic: 49900,
//     pro: 99900,
//     premium: 199900,
//   };

//   try {
//     const order = await razorpay.orders.create({
//       amount: plans[plan],
//       currency: "INR",
//       receipt: `receipt_${Date.now()}`,
//     });
//     res.json({ success: true, order });
//   } catch (error) {
//     res.status(500).json({ success: false, message: error.message });
//   }
// });

// // POST /api/payment/verify
// router.post("/verify", (req, res) => {
//   const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body;

//   const body = razorpay_order_id + "|" + razorpay_payment_id;
//   const expectedSignature = crypto
//     .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
//     .update(body)
//     .digest("hex");

//   if (expectedSignature === razorpay_signature) {
//     res.json({ success: true });
//   } else {
//     res.status(400).json({ success: false, message: "Verification failed" });
//   }
// });

// module.exports = router;

const express = require("express");
const router = express.Router();
const Razorpay = require("razorpay");
const crypto = require("crypto");
const pool = require("../config/db");  // ✅ PostgreSQL connection

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET,
});

const plans = {
  basic: 49900,   // ₹499
  pro: 99900,     // ₹999
  team: 199900,   // ₹1999
};

// POST /api/payment/create-order
router.post("/create-order", async (req, res) => {
  const { plan, user_id } = req.body;

  if (!plans[plan]) {
    return res.status(400).json({ success: false, message: "Invalid plan" });
  }

  try {
    // 1. Create Razorpay order
    const order = await razorpay.orders.create({
      amount: plans[plan],
      currency: "INR",
      receipt: `receipt_${Date.now()}`,
    });

    // 2. Save to PostgreSQL
    await pool.query(
      `INSERT INTO payments (user_id, razorpay_order_id, plan, amount, status)
       VALUES ($1, $2, $3, $4, $5)`,
      [user_id || null, order.id, plan, plans[plan], "created"]
    );

    res.json({ success: true, order });
  } catch (error) {
    console.error("Create order error:", error);
    res.status(500).json({ success: false, message: error.message });
  }
});

// POST /api/payment/verify
router.post("/verify", async (req, res) => {
  const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body;

  const body = razorpay_order_id + "|" + razorpay_payment_id;
  const expectedSignature = crypto
    .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
    .update(body)
    .digest("hex");

  if (expectedSignature === razorpay_signature) {
    try {
      // ✅ Update payment as paid in PostgreSQL
      await pool.query(
        `UPDATE payments
         SET razorpay_payment_id = $1,
             razorpay_signature = $2,
             status = 'paid'
         WHERE razorpay_order_id = $3`,
        [razorpay_payment_id, razorpay_signature, razorpay_order_id]
      );

      res.json({ success: true });
    } catch (error) {
      console.error("Verify update error:", error);
      res.status(500).json({ success: false, message: error.message });
    }
  } else {
    try {
      // ❌ Mark as failed in PostgreSQL
      await pool.query(
        `UPDATE payments SET status = 'failed' WHERE razorpay_order_id = $1`,
        [razorpay_order_id]
      );
    } catch (error) {
      console.error("Failed status update error:", error);
    }

    res.status(400).json({ success: false, message: "Verification failed" });
  }
});

module.exports = router;