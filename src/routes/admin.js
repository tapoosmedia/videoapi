const express = require("express");
const router = express.Router();
const ApiKey = require("../models/apikey");
const crypto = require("crypto");

// Admin key from .env
const ADMIN_KEY = process.env.ADMIN_KEY;

// Middleware to check admin key
router.use((req, res, next) => {
  const key = req.headers["x-admin-key"];
  if (!key || key !== ADMIN_KEY) {
    return res.status(401).json({ error: "Unauthorized" });
  }
  next();
});

// GET all API keys
router.get("/keys", async (req, res) => {
  try {
    const keys = await ApiKey.find();
    res.json(keys);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST create new API key
router.post("/keys", async (req, res) => {
  try {
    const { dailyLimit } = req.body;
    const key = crypto.randomBytes(16).toString("hex");
    const apiKey = new ApiKey({ key, dailyLimit });
    await apiKey.save();
    res.json({ key });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE an API key
router.delete("/keys/:id", async (req, res) => {
  try {
    await ApiKey.findByIdAndDelete(req.params.id);
    res.json({ status: "deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;

