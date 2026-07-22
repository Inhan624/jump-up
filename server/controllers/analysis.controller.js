const { analyzeText } = require("../services/analysis.service");

async function analyze(req, res) {
  try {
    const { text } = req.body;

    const result = await analyzeText(text);

    res.json(result);
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
}

module.exports = {
  analyze,
};