## Knowledge Sharing Platform Backend

Node.js + Express + MySQL backend for the Knowledge Sharing Platform with AI-assisted authoring.

### 1️⃣ Architecture Overview

- **Pattern**: Simple MVC-style separation.
  - **Controllers** (`controllers/`): Request handling and HTTP concerns.
  - **Routes** (`routes/`): Define RESTful API endpoints and map to controllers.
  - **Config** (`config/db.js`): MySQL connection pool using `mysql2`.
  - **Middleware** (`middleware/`): Auth (JWT) and centralized error handling.
  - **Services** (`services/aiService.js`): AI abstraction layer (writing improvement, summary, tag suggestions).
  - **Utils** (`utils/generateSummary.js`): Thin wrapper around AI summary for articles.
- **Auth**: JWT-based auth using `jsonwebtoken`, passwords hashed via `bcryptjs`.
- **Database**: MySQL with a `users` table and `articles` table linked by foreign key.
- **AI Integration**: `aiService` is intentionally modular so a real OpenAI client can be plugged in without changing controllers.

#### Folder Structure

```text
backend/
  config/
    db.js
  controllers/
    authController.js
    articleController.js
    aiController.js
  middleware/
    authMiddleware.js
    errorMiddleware.js
  routes/
    authRoutes.js
    articleRoutes.js
    aiRoutes.js
  services/
    aiService.js
  utils/
    generateSummary.js
  .env.example
  server.js
  package.json
  README.md
```

### 2️⃣ API Overview

- **Auth**
  - `POST /api/auth/signup` – username, email, password → creates user, returns JWT.
  - `POST /api/auth/login` – email, password → returns JWT.
- **Articles**
  - `POST /api/articles` – (auth) create article; auto-generates AI summary.
  - `GET /api/articles` – list all articles; supports `?search=` and `?category=` and `?mine=true`.
  - `GET /api/articles/:id` – single article with author info.
  - `PUT /api/articles/:id` – (auth, author-only) update + re-summary.
  - `DELETE /api/articles/:id` – (auth, author-only) delete.
- **AI**
  - `POST /api/ai/improve` – (auth) returns `improvedContent`, `improvedTitle`.
  - `POST /api/ai/suggest-tags` – (auth) returns `{ tags: [...] }`.

### 3️⃣ AI Usage (How AI Helped)

- **Tools used**: Cursor AI / ChatGPT.
- **Where AI helped**:
  - **Boilerplate generation**: Initial Express app setup, middleware skeletons, and route wiring.
  - **API design**: Shaping REST endpoints for auth, articles, and AI tools; deciding on query params for search/filter.
  - **SQL schema design**: Drafting `users` and `articles` table structure and foreign-key relationship.
  - **Error handling patterns**: Centralized error middleware and JWT auth flow structure.
  - **AI abstraction layer**: Designing `aiService` with `improveWriting`, `generateSummary`, and `suggestTags` as pluggable functions.
- **Manual review and corrections**:
  - Tightened SQL queries to use parameterized inputs.
  - Ensured only authors can edit/delete their own articles.
  - Simplified AI implementations to be deterministic and offline-friendly while remaining ready for real OpenAI integration.

Example note:

> Used AI (Cursor/ChatGPT) to draft controllers and route structure, then manually refined authorization checks, summary behavior, and search/filter query logic.

### 4️⃣ Database Schema

Run the following SQL against your MySQL instance (adjust database name as needed):

```sql
CREATE DATABASE IF NOT EXISTS knowledge_platform
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE knowledge_platform;

CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(100) NOT NULL UNIQUE,
  email VARCHAR(255) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS articles (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  content LONGTEXT NOT NULL,
  summary TEXT,
  category VARCHAR(100) NOT NULL,
  tags TEXT,
  author_id INT NOT NULL,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_articles_author
    FOREIGN KEY (author_id) REFERENCES users(id)
    ON DELETE CASCADE
);
```

### 5️⃣ Setup Instructions

#### Prerequisites

- Node.js (LTS)
- MySQL server

#### Environment Variables

Copy `.env.example` to `.env` and fill in values:

- `PORT` – API port (default `5000`).
- `DB_HOST` – MySQL host.
- `DB_USER` – MySQL user.
- `DB_PASS` – MySQL password.
- `DB_NAME` – MySQL database name (e.g. `knowledge_platform`).
- `JWT_SECRET` – secret key for JWT signing.
- `OPENAI_API_KEY` – optional; only needed if you later wire a real OpenAI integration.

#### Install & Run

```bash
cd backend
npm install

# development (with nodemon)
npm run dev

# or production mode
npm start
```

The API will be available at `http://localhost:5000`.

