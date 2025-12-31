require("dotenv").config();
const mongoose = require("mongoose");
const ApiKey = require("../src/models/apikey");
const crypto = require("crypto");

mongoose.connect(process.env.MONGO_URI)
  .then(async () => {
    const key = crypto.randomBytes(16).toString("hex");
    const apiKey = new ApiKey({ key });
    await apiKey.save();
    console.log("API Key created:", key);
    process.exit();
  })
  .catch(err => console.error(err));
