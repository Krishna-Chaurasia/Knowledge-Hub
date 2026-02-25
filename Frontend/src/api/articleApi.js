import client from './axiosClient';

export const fetchArticles = (params) => client.get('/articles', { params });

export const fetchArticleById = (id) => client.get(`/articles/${id}`);

export const createArticle = (payload) => client.post('/articles', payload);

export const updateArticle = (id, payload) =>
  client.put(`/articles/${id}`, payload);

export const deleteArticle = (id) => client.delete(`/articles/${id}`);

