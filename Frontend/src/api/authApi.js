import client from './axiosClient';

export const signup = (payload) => client.post('/auth/signup', payload);

export const login = (payload) => client.post('/auth/login', payload);

