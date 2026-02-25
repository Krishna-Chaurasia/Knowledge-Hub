import React from 'react';
import { Link } from 'react-router-dom';

const ArticleCard = ({ article }) => {
  return (
    <div className="card">
      <h3 className="card-title">
        <Link to={`/articles/${article.id}`}>{article.title}</Link>
      </h3>
      <p className="card-meta">
        <span>By {article.author?.username}</span> ·{' '}
        <span>{new Date(article.createdAt).toLocaleDateString()}</span> ·{' '}
        <span className="badge">{article.category}</span>
      </p>
      <p className="card-summary">{article.summary}</p>
      {article.tags && article.tags.length > 0 && (
        <div className="card-tags">
          {article.tags.map((tag) => (
            <span key={tag} className="tag">
              {tag}
            </span>
          ))}
        </div>
      )}
    </div>
  );
};

export default ArticleCard;

