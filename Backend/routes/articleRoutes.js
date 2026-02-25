const express = require('express');
const {
  createArticle,
  getArticles,
  getArticleById,
  updateArticle,
  deleteArticle
} = require('../controllers/articleController');
const authMiddleware = require('../middleware/authMiddleware');

const router = express.Router();

// Public: list and view
router.get('/', getArticles);
router.get('/:id', getArticleById);

// Protected: create, update, delete
router.post('/', authMiddleware, createArticle);
router.put('/:id', authMiddleware, updateArticle);
router.delete('/:id', authMiddleware, deleteArticle);

module.exports = router;

