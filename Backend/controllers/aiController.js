const aiService = require('../services/aiService');

// POST /api/ai/improve
const improveWriting = async (req, res, next) => {
  try {
    const { title, content } = req.body;
    if (!content && !title) {
      return res
        .status(400)
        .json({ message: 'At least content or title is required' });
    }

    const result = await aiService.improveWriting({ title, content });
    res.json(result);
  } catch (err) {
    next(err);
  }
};

// POST /api/ai/suggest-tags
const suggestTags = async (req, res, next) => {
  try {
    const { content } = req.body;
    if (!content) {
      return res.status(400).json({ message: 'Content is required' });
    }
    const tags = await aiService.suggestTags({ content });
    res.json({ tags });
  } catch (err) {
    next(err);
  }
};

module.exports = {
  improveWriting,
  suggestTags
};

