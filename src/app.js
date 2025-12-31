require("dotenv").config();
const mongoose = require("mongoose");
const express = require("express");
const cors = require("cors");
const rateLimit = require("express-rate-limit");
const helmet = require("helmet");
const morgan = require("morgan");

const app = express();

// MongoDB Connection
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.error("MongoDB connection error:", err));

// Middlewares
app.use(cors());
app.use(helmet());
app.use(morgan("combined"));
app.use(express.json({ limit: "5mb" }));

// Global rate limit: 60 requests/minute per IP
app.use(rateLimit({
  windowMs: 60 * 1000,
  max: 60
}));

// Routes
app.use("/api/v1/extract", require("./routes/extract"));

// Error handling
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: "Internal Server Error" });
});

// Start Server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`API running on port ${PORT}`);
});

app.use("/api/v1/admin", require("./routes/admin"));

const path = require("path");

// Serve frontend
app.use(express.static(path.join(__dirname, "../frontend/build")));

app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "../frontend/build", "index.html"));
});


// old
app.listen(3000, () => {
  console.log("API running on port 3000");
});

// new — bind to all interfaces
app.listen(3000, '0.0.0.0', () => {
  console.log("API running on port 3000");
});
