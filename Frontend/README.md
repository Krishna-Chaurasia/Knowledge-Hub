## Knowledge Sharing Platform Frontend

React-based SPA frontend for the Knowledge Sharing Platform with AI-assisted authoring.

### 1️⃣ Architecture Overview

- **Tech stack**:
  - React (functional components + hooks)
  - React Router for client-side routing
  - Axios for API communication
  - Context API for authentication state
  - React-Quill as rich text editor (with `<textarea>` fallback)
- **AI integration**:
  - Uses `/api/ai/improve` to power the “Improve with AI” button.
  - Uses `/api/ai/suggest-tags` for the “Generate Tags” button.
  - Summary is generated on the backend and shown on article cards.

#### Folder Structure

```text
frontend/
  src/
    api/
      axiosClient.js
      authApi.js
      articleApi.js
      aiApi.js
      constants.js
    components/
      Navbar.jsx
      ArticleCard.jsx
    context/
      AuthContext.jsx
    pages/
      HomePage.jsx
      ArticleDetailPage.jsx
      ArticleFormPage.jsx
      DashboardPage.jsx
      LoginPage.jsx
      SignupPage.jsx
    App.jsx
    main.jsx
    styles.css
  index.html
  vite.config.js
  .env.example
  package.json
  README.md
```

### 2️⃣ Key Screens & Navigation

- **Home Page (`/`)**
  - Lists all public articles.
  - Search box (hits `?search=` on backend).
  - Category dropdown filter (hits `?category=`).
  - Cards show title, summary, author, category, created date.
- **Article Detail (`/articles/:id`)**
  - Shows full rich text content, author info, tags, created/updated times.
  - If current user is author, shows Edit/Delete actions.
- **Create / Edit Article (`/articles/new`, `/articles/:id/edit`)**
  - Title, category, tags (comma-separated).
  - React-Quill editor with `<textarea>` fallback.
  - **“Improve with AI”** calls backend AI endpoint to refine title + content.
  - **“Generate Tags”** calls backend AI endpoint to suggest tags.
- **User Dashboard (`/dashboard`)**
  - Lists only current user’s articles (`?mine=true`).
  - Edit/Delete buttons.
- **Auth Pages**
  - `/login` and `/signup` manage JWT-based auth.

### 3️⃣ Auth Flow

- On successful login/signup:
  - JWT token and user object are stored in `localStorage` (`kp_token`, `kp_user`).
  - `AuthContext` exposes `user`, `token`, `login`, `logout`.
- Axios interceptor (`axiosClient.js`) attaches `Authorization: Bearer <token>` automatically.
- Protected routes are wrapped in a `PrivateRoute` component inside `App.jsx`.
- Logout clears storage and redirects to login.

### 4️⃣ AI Usage (How AI Helped)

- **Tools used**: Cursor AI / ChatGPT.
- **Where AI helped**:
  - **UI layout ideas**: Navigation bar layout, card design, and dark-themed styling.
  - **Code generation**: Drafting React Router setup, page components, and Axios API layer.
  - **Form flow**: Wiring authentication forms and dashboard interactions.
  - **Editor integration**: Integrating `react-quill` cleanly with a `<textarea>` fallback.
  - **AI UX patterns**: Designing the “Improve with AI” and “Generate Tags” button behavior and loading states.
- **Manual review and corrections**:
  - Ensured navigation items match requirements (Home, New Article, My Articles, Login/Logout).
  - Simplified state and error handling for clarity.
  - Tuned styling for readability and responsive behavior.

Example note:

> Used AI to scaffold React routing and page skeletons, then manually refined data flow, auth context, and AI-assist UX.

### 5️⃣ Setup Instructions

#### Prerequisites

- Node.js (LTS)
- Backend running (default at `http://localhost:5000`)

#### Environment Variables

Copy `.env.example` to `.env` and adjust if needed:

- `VITE_API_BASE_URL` – base URL of the backend (e.g. `http://localhost:5000`).

#### Install & Run

```bash
cd frontend
npm install

# development
npm run dev
```

The app will be available at `http://localhost:3000`.

### 6️⃣ Demo Checklist

When recording your demo:

- **Signup**: Create a new account.
- **Login**: Log in with that account.
- **Create Article**:
  - Use the rich text editor.
  - Click **“Improve with AI”** to refine content.
  - Optionally click **“Generate Tags”**.
- **Edit/Delete**: From Dashboard or detail page.
- **Search & Filter**: On Home, search by title/content/tags and filter by category.

