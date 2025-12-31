require("dotenv").config();
const mongoose = require("mongoose");
const ApiKey = require("../src/models/apikey");

mongoose.connect(process.env.MONGO_URI)
  .then(async () => {
    await ApiKey.updateMany({}, { usageCount: 0 });
    console.log("All API key usage counts reset to 0");
    process.exit();
  })
  .catch(err => console.error(err));
