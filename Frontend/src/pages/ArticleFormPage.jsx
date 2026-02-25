import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import ReactQuill from 'react-quill';
import { createArticle, fetchArticleById, updateArticle } from '../api/articleApi';
import { improveWriting, suggestTags } from '../api/aiApi';

const categoryOptions = ['Tech', 'AI', 'Backend', 'Frontend', 'DevOps', 'Database', 'Other'];

const ArticleFormPage = ({ mode }) => {
  const isEdit = mode === 'edit';
  const { id } = useParams();
  const navigate = useNavigate();

  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Tech');
  const [tags, setTags] = useState('');
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(false);
  const [aiBusy, setAiBusy] = useState(false);

  useEffect(() => {
    if (isEdit && id) {
      const load = async () => {
        setLoading(true);
        try {
          const res = await fetchArticleById(id);
          const a = res.data;
          setTitle(a.title);
          setCategory(a.category);
          setContent(a.content);
          setTags(a.tags?.join(', ') || '');
        } catch (err) {
          console.error(err);
        } finally {
          setLoading(false);
        }
      };
      load();
    }
  }, [isEdit, id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = {
      title,
      category,
      content,
      tags
    };
    try {
      if (isEdit) {
        await updateArticle(id, payload);
      } else {
        await createArticle(payload);
      }
      navigate('/dashboard');
    } catch (err) {
      console.error(err);
      alert('Failed to save article');
    }
  };

  const handleImproveWithAI = async () => {
    setAiBusy(true);
    try {
      const res = await improveWriting({ title, content });
      if (res.data.improvedContent) {
        setContent(res.data.improvedContent);
      }
      if (res.data.improvedTitle) {
        setTitle(res.data.improvedTitle);
      }
    } catch (err) {
      console.error(err);
      alert('AI improvement failed');
    } finally {
      setAiBusy(false);
    }
  };

  const handleGenerateTags = async () => {
    setAiBusy(true);
    try {
      const res = await suggestTags({ content });
      if (Array.isArray(res.data.tags)) {
        setTags(res.data.tags.join(', '));
      }
    } catch (err) {
      console.error(err);
      alert('AI tag suggestion failed');
    } finally {
      setAiBusy(false);
    }
  };

  if (loading) return <div className="page">Loading...</div>;

  return (
    <div className="page">
      <h1>{isEdit ? 'Edit Article' : 'New Article'}</h1>
      <form className="form" onSubmit={handleSubmit}>
        <label>
          Title
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
        </label>
        <label>
          Category
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            required
          >
            {categoryOptions.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </label>
        <label>
          Tags (comma-separated)
          <input
            type="text"
            placeholder="react, hooks, javascript"
            value={tags}
            onChange={(e) => setTags(e.target.value)}
          />
        </label>
        <label>
          Content
          <div className="editor-container">
            <ReactQuill value={content} onChange={setContent} />
            <textarea
              className="editor-fallback"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="If the rich editor fails to load, you can still type here."
            />
          </div>
        </label>
        <div className="actions-row">
          <button
            type="button"
            className="btn btn-outline"
            onClick={handleImproveWithAI}
            disabled={aiBusy}
          >
            {aiBusy ? 'Improving...' : 'Improve with AI'}
          </button>
          <button
            type="button"
            className="btn btn-outline"
            onClick={handleGenerateTags}
            disabled={aiBusy}
          >
            {aiBusy ? 'Generating...' : 'Generate Tags'}
          </button>
          <div style={{ flex: 1 }} />
          <button type="submit" className="btn">
            {isEdit ? 'Update Article' : 'Publish Article'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default ArticleFormPage;

