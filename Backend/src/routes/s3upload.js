const express = require("express");
const router = express.Router();
const multer = require("multer");
const { uploadToS3 } = require("../../s3Uploader");

// Multer memory storage
const upload = multer({ storage: multer.memoryStorage() });

// POST /api/upload
router.post("/upload", upload.single("file"), async (req, res) => {
  try {
    const file = req.file;
    if (!file) {
      return res.status(400).json({ error: "No file uploaded" });
    }

    // Upload file to S3
    const s3Url = await uploadToS3(file);

    res.json({ success: true, url: s3Url });
  } catch (err) {
    console.error("Attachment upload error:", err);
    res.status(500).json({ error: "Upload failed" });
  }
});

module.exports = router;