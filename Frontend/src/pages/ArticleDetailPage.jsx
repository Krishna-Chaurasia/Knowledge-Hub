import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { fetchArticleById, deleteArticle } from '../api/articleApi';
import { useAuth } from '../context/AuthContext';

const ArticleDetailPage = () => {
  const { id } = useParams();
  const [article, setArticle] = useState(null);
  const [loading, setLoading] = useState(false);
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      try {
        const res = await fetchArticleById(id);
        setArticle(res.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [id]);

  const handleDelete = async () => {
    if (!window.confirm('Are you sure you want to delete this article?')) {
      return;
    }
    try {
      await deleteArticle(id);
      navigate('/dashboard');
    } catch (err) {
      console.error(err);
      alert('Failed to delete article');
    }
  };

  if (loading) return <div className="page">Loading...</div>;
  if (!article) return <div className="page">Article not found.</div>;

  const isAuthor = user && user.id === article.author?.id;

  return (
    <div className="page">
      <h1>{article.title}</h1>
      <p className="card-meta">
        <span>By {article.author?.username}</span> ·{' '}
        <span>{new Date(article.createdAt).toLocaleString()}</span> ·{' '}
        <span className="badge">{article.category}</span>
      </p>
      {article.updatedAt && (
        <p className="muted">
          Updated: {new Date(article.updatedAt).toLocaleString()}
        </p>
      )}
      {article.tags && article.tags.length > 0 && (
        <div className="card-tags">
          {article.tags.map((tag) => (
            <span key={tag} className="tag">
              {tag}
            </span>
          ))}
        </div>
      )}
      <hr />
      <div
        className="article-content"
        // Content is authored in rich text; assume safe in this controlled app.
        dangerouslySetInnerHTML={{ __html: article.content }}
      />
      {isAuthor && (
        <div className="actions-row">
          <Link to={`/articles/${article.id}/edit`} className="btn">
            Edit
          </Link>
          <button className="btn btn-danger" onClick={handleDelete}>
            Delete
          </button>
        </div>
      )}
    </div>
  );
};

export default ArticleDetailPage;

