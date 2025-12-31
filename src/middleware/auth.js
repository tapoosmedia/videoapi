const ApiKey = require("../models/apikey"); // make sure it matches the filename

module.exports = async (req, res, next) => {
  try {
    const key = req.headers["x-api-key"];
    if (!key) return res.status(401).json({ error: "API key required" });

    const apiKey = await ApiKey.findOne({ key });
    if (!apiKey) return res.status(401).json({ error: "Invalid API key" });

    if (apiKey.usageCount >= apiKey.dailyLimit)
      return res.status(429).json({ error: "Daily limit reached" });

    apiKey.usageCount += 1;
    await apiKey.save();

    next(); // proceed to the actual API route
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
};

