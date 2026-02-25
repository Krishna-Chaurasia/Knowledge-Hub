import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { fetchArticles, deleteArticle } from '../api/articleApi';

const DashboardPage = () => {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(false);

  const loadArticles = async () => {
    setLoading(true);
    try {
      const res = await fetchArticles({ mine: true });
      setArticles(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadArticles();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this article?')) return;
    try {
      await deleteArticle(id);
      loadArticles();
    } catch (err) {
      console.error(err);
      alert('Failed to delete article');
    }
  };

  return (
    <div className="page">
      <h1>My Articles</h1>
      {loading ? (
        <p>Loading...</p>
      ) : articles.length === 0 ? (
        <p>You have not created any articles yet.</p>
      ) : (
        <table className="table">
          <thead>
            <tr>
              <th>Title</th>
              <th>Category</th>
              <th>Created</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {articles.map((a) => (
              <tr key={a.id}>
                <td>
                  <Link to={`/articles/${a.id}`}>{a.title}</Link>
                </td>
                <td>{a.category}</td>
                <td>{new Date(a.createdAt).toLocaleDateString()}</td>
                <td>
                  <Link to={`/articles/${a.id}/edit`} className="btn btn-small">
                    Edit
                  </Link>
                  <button
                    className="btn btn-small btn-danger"
                    onClick={() => handleDelete(a.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default DashboardPage;

