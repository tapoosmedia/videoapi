const express = require("express");
const router = express.Router();
const extract = require("../services/ytdlp");
const auth = require("../middleware/auth"); // import middleware

router.post("/", auth, async (req, res) => {
  const { url } = req.body;
  if (!url) return res.status(400).json({ error: "URL required" });

  try {
    const data = await extract(url);
    res.json({ status: "success", data });
  } catch (err) {
    res.status(500).json({ status: "error", message: err });
  }
});

module.exports = router;

