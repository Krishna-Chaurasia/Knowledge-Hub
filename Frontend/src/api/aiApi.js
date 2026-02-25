import client from './axiosClient';

export const improveWriting = (payload) => client.post('/ai/improve', payload);

export const suggestTags = (payload) => client.post('/ai/suggest-tags', payload);

