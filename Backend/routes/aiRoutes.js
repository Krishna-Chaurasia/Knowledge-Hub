const express = require('express');
const { improveWriting, suggestTags } = require('../controllers/aiController');
const authMiddleware = require('../middleware/authMiddleware');

const router = express.Router();

// Require auth so usage is tied to a user account
router.post('/improve', authMiddleware, improveWriting);
router.post('/suggest-tags', authMiddleware, suggestTags);

module.exports = router;

