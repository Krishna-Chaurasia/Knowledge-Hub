const { generateSummary: aiGenerateSummary } = require('../services/aiService');

/**
 * Wrapper around the AI service to generate an article summary.
 * Keeps controllers decoupled from AI implementation details.
 */
const generateSummary = async (content) => {
  return aiGenerateSummary({ content, maxSentences: 3 });
};

module.exports = generateSummary;

