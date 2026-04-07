import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || '';

const api = axios.create({
  baseURL: API_URL,
  timeout: 30000,
  headers: { 'Content-Type': 'application/json' },
});

export const searchMovie = async (movieName) => {
  const response = await api.post('/api/movie/search', { movieName });
  return response.data;
};

export default api;
