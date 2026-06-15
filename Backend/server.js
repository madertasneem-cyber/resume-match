// require('dotenv').config();
// const express = require('express');
// const cors = require('cors');
// const resumeRoutes = require('./src/routes/resume');

// const app = express();
// const PORT = process.env.PORT || 3001;
// const paymentRoutes = require("./routes/payment");      // 👈 add this

// app.use("/api/payment", paymentRoutes);                 // 👈 add this

// // app.use(cors({ origin: 'http://localhost:3000' }));
// app.use(cors({ origin: ['http://localhost:8080', 'http://localhost:3000', 'http://localhost:5173'] }));
// app.use(express.json());

// app.use('/api/resume', resumeRoutes);

// app.get('/health', (req, res) => res.json({ status: 'ok' }));

// app.listen(PORT, () => {
//   console.log(`Server running on port ${PORT}`);
// });


// require('dotenv').config();
// const express = require('express');
// const cors = require('cors');
// const resumeRoutes = require('./src/routes/resume');
// const paymentRoutes = require('./src/routes/payment');  // ✅ fixed path

// const app = express();
// const PORT = process.env.PORT || 3001;

// app.use(cors({ origin: ['http://localhost:8080', 'http://localhost:3000', 'http://localhost:5173'] }));
// app.use(express.json());

// app.use('/api/resume', resumeRoutes);
// app.use('/api/payment', paymentRoutes);  // ✅ moved after middleware

// app.get('/health', (req, res) => res.json({ status: 'ok' }));

// app.listen(PORT, () => {
//   console.log(`Server running on port ${PORT}`);
// });

require("dotenv").config();
const express = require("express");
const cors = require("cors");

const resumeRoutes = require("./src/routes/resume");
const paymentRoutes = require("./src/routes/payment");
const authRoutes = require("./src/routes/auth");        // ✅ new

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors({ origin: ["http://localhost:8080", "http://localhost:3000", "http://localhost:5173"] }));
app.use(express.json());

app.use("/api/auth", authRoutes);                       // ✅ new
app.use("/api/resume", resumeRoutes);
app.use("/api/payment", paymentRoutes);

app.get("/health", (req, res) => res.json({ status: "ok" }));

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});                                                                                                                  