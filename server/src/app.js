const express = require("express");
const cors = require("cors");

const analysisRoutes = require("../routes/analysis.routes");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/health", (req, res) => {
  res.json({ message: "WordMine server is running" });
});

app.use("/api/analysis", analysisRoutes);

module.exports = app;