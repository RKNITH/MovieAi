import { useState, useCallback } from 'react';
import { searchMovie } from '../utils/api.js';

export const useMovieSearch = () => {
  const [movieData, setMovieData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const search = useCallback(async (movieName) => {
    if (!movieName || movieName.trim().length < 2) {
      setError('Please enter a valid movie name (at least 2 characters).');
      return;
    }

    setLoading(true);
    setError(null);
    setMovieData(null);

    try {
      const result = await searchMovie(movieName.trim());
      if (result.success && result.data) {
        setMovieData(result.data);
      } else {
        setError('No data returned. Please try another movie.');
      }
    } catch (err) {
      const msg = err.response?.data?.error || err.message || 'Something went wrong. Please try again.';
      setError(msg);
    } finally {
      setLoading(false);
    }
  }, []);

  const reset = useCallback(() => {
    setMovieData(null);
    setError(null);
    setLoading(false);
  }, []);

  return { movieData, loading, error, search, reset };
};
