const ApiKey = require("../models/apikey");

module.exports = async (req, res, next) => {
  const key = req.headers["x-api-key"];
  if (!key) return res.status(401).json({ error: "API key required" });

  const apiKey = await ApiKey.findOne({ key });
  if (!apiKey) return res.status(401).json({ error: "Invalid API key" });

  if (apiKey.usageCount >= apiKey.dailyLimit)
    return res.status(429).json({ error: "Daily limit reached" });

  apiKey.usageCount += 1;
  await apiKey.save();

  next();
};
