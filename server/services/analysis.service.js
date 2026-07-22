async function analyzeText(text) {
  return {
    translation: "인공지능은 교육을 변화시키고 있다.",
    summary: "AI is changing education.",
    words: [
      {
        word: "artificial",
        meaning: "인공의",
        example: "Artificial intelligence is growing fast.",
      },
      {
        word: "education",
        meaning: "교육",
        example: "Education changes lives.",
      },
    ],
  };
}

module.exports = {
  analyzeText,
};