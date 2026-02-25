const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const pool = require('../config/db');

const generateToken = (user) => {
  const payload = {
    id: user.id,
    email: user.email,
    username: user.username
  };
  const secret = process.env.JWT_SECRET || 'dev_secret';
  const expiresIn = '7d';
  return jwt.sign(payload, secret, { expiresIn });
};

// POST /api/auth/signup
const signup = async (req, res, next) => {
  try {
    const { username, email, password } = req.body;

    if (!username || !email || !password) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    const conn = await pool.getConnection();
    try {
      const [existing] = await conn.query(
        'SELECT id FROM users WHERE email = ? OR username = ?',
        [email, username]
      );

      if (existing.length > 0) {
        return res
          .status(409)
          .json({ message: 'User with this email or username already exists' });
      }

      const hashedPassword = await bcrypt.hash(password, 10);

      const [result] = await conn.query(
        'INSERT INTO users (username, email, password, created_at) VALUES (?, ?, ?, NOW())',
        [username, email, hashedPassword]
      );

      const user = { id: result.insertId, username, email };
      const token = generateToken(user);

      res.status(201).json({
        user,
        token
      });
    } finally {
      conn.release();
    }
  } catch (err) {
    next(err);
  }
};

// POST /api/auth/login
const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required' });
    }

    const conn = await pool.getConnection();
    try {
      const [rows] = await conn.query('SELECT * FROM users WHERE email = ?', [
        email
      ]);

      if (rows.length === 0) {
        return res.status(401).json({ message: 'Invalid credentials' });
      }

      const user = rows[0];
      const isMatch = await bcrypt.compare(password, user.password);

      if (!isMatch) {
        return res.status(401).json({ message: 'Invalid credentials' });
      }

      const token = generateToken(user);

      res.json({
        user: {
          id: user.id,
          username: user.username,
          email: user.email
        },
        token
      });
    } finally {
      conn.release();
    }
  } catch (err) {
    next(err);
  }
};

module.exports = {
  signup,
  login
};

