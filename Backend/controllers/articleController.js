const pool = require('../config/db');
const generateSummary = require('../utils/generateSummary');

// Helper: map DB row to API response
const mapArticleRow = (row) => ({
  id: row.id,
  title: row.title,
  content: row.content,
  summary: row.summary,
  category: row.category,
  tags: row.tags ? row.tags.split(',').map((t) => t.trim()).filter(Boolean) : [],
  author: {
    id: row.author_id,
    username: row.author_username,
    email: row.author_email
  },
  createdAt: row.created_at,
  updatedAt: row.updated_at
});

// POST /api/articles
const createArticle = async (req, res, next) => {
  try {
    const { title, content, category, tags } = req.body;

    if (!title || !content || !category) {
      return res
        .status(400)
        .json({ message: 'Title, content and category are required' });
    }

    const summary = await generateSummary(content);
    const tagsString =
      Array.isArray(tags) ? tags.join(',') : (tags || '').toString();

    const conn = await pool.getConnection();
    try {
      const [result] = await conn.query(
        `INSERT INTO articles 
        (title, content, summary, category, tags, author_id, created_at, updated_at)
        VALUES (?, ?, ?, ?, ?, ?, NOW(), NOW())`,
        [title, content, summary, category, tagsString, req.user.id]
      );

      const [rows] = await conn.query(
        `SELECT a.*, u.username AS author_username, u.email AS author_email
         FROM articles a
         JOIN users u ON a.author_id = u.id
         WHERE a.id = ?`,
        [result.insertId]
      );

      res.status(201).json(mapArticleRow(rows[0]));
    } finally {
      conn.release();
    }
  } catch (err) {
    next(err);
  }
};

// GET /api/articles
// Optional: ?search=...&category=...&mine=true
const getArticles = async (req, res, next) => {
  try {
    const { search, category, mine } = req.query;
    const conditions = [];
    const params = [];

    if (search) {
      conditions.push(
        '(a.title LIKE ? OR a.content LIKE ? OR a.tags LIKE ?)'
      );
      const like = `%${search}%`;
      params.push(like, like, like);
    }

    if (category) {
      conditions.push('a.category = ?');
      params.push(category);
    }

    if (mine === 'true' && req.user) {
      conditions.push('a.author_id = ?');
      params.push(req.user.id);
    }

    const whereClause =
      conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : '';

    const conn = await pool.getConnection();
    try {
      const [rows] = await conn.query(
        `SELECT a.*, u.username AS author_username, u.email AS author_email
         FROM articles a
         JOIN users u ON a.author_id = u.id
         ${whereClause}
         ORDER BY a.created_at DESC`,
        params
      );

      res.json(rows.map(mapArticleRow));
    } finally {
      conn.release();
    }
  } catch (err) {
    next(err);
  }
};

// GET /api/articles/:id
const getArticleById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const conn = await pool.getConnection();
    try {
      const [rows] = await conn.query(
        `SELECT a.*, u.username AS author_username, u.email AS author_email
         FROM articles a
         JOIN users u ON a.author_id = u.id
         WHERE a.id = ?`,
        [id]
      );

      if (rows.length === 0) {
        return res.status(404).json({ message: 'Article not found' });
      }

      res.json(mapArticleRow(rows[0]));
    } finally {
      conn.release();
    }
  } catch (err) {
    next(err);
  }
};

// PUT /api/articles/:id
const updateArticle = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { title, content, category, tags } = req.body;

    const conn = await pool.getConnection();
    try {
      const [rows] = await conn.query(
        'SELECT * FROM articles WHERE id = ?',
        [id]
      );

      if (rows.length === 0) {
        return res.status(404).json({ message: 'Article not found' });
      }

      const article = rows[0];
      if (article.author_id !== req.user.id) {
        return res.status(403).json({ message: 'Not authorized to edit this article' });
      }

      const newTitle = title || article.title;
      const newContent = content || article.content;
      const newCategory = category || article.category;
      const newTagsString =
        Array.isArray(tags) ? tags.join(',') : (tags || article.tags || '').toString();

      const summary = await generateSummary(newContent);

      await conn.query(
        `UPDATE articles
         SET title = ?, content = ?, summary = ?, category = ?, tags = ?, updated_at = NOW()
         WHERE id = ?`,
        [newTitle, newContent, summary, newCategory, newTagsString, id]
      );

      const [updatedRows] = await conn.query(
        `SELECT a.*, u.username AS author_username, u.email AS author_email
         FROM articles a
         JOIN users u ON a.author_id = u.id
         WHERE a.id = ?`,
        [id]
      );

      res.json(mapArticleRow(updatedRows[0]));
    } finally {
      conn.release();
    }
  } catch (err) {
    next(err);
  }
};

// DELETE /api/articles/:id
const deleteArticle = async (req, res, next) => {
  try {
    const { id } = req.params;
    const conn = await pool.getConnection();
    try {
      const [rows] = await conn.query(
        'SELECT * FROM articles WHERE id = ?',
        [id]
      );

      if (rows.length === 0) {
        return res.status(404).json({ message: 'Article not found' });
      }

      const article = rows[0];
      if (article.author_id !== req.user.id) {
        return res.status(403).json({ message: 'Not authorized to delete this article' });
      }

      await conn.query('DELETE FROM articles WHERE id = ?', [id]);

      res.json({ message: 'Article deleted successfully' });
    } finally {
      conn.release();
    }
  } catch (err) {
    next(err);
  }
};

module.exports = {
  createArticle,
  getArticles,
  getArticleById,
  updateArticle,
  deleteArticle
};

