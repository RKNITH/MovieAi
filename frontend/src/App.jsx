import { AnimatePresence } from 'framer-motion';
import { useMovieSearch } from './hooks/useMovieSearch.js';

import HeroBackground from './components/HeroBackground.jsx';
import Header from './components/Header.jsx';
import SearchBar from './components/SearchBar.jsx';
import SuggestedMovies from './components/SuggestedMovies.jsx';
import LoadingState from './components/LoadingState.jsx';
import ErrorState from './components/ErrorState.jsx';
import MovieCard from './components/MovieCard.jsx';

const App = () => {
  const { movieData, loading, error, search, reset } = useMovieSearch();

  const handleSelect = (name) => search(name);
  const showSuggestions = !loading && !error && !movieData;

  return (
    <div className="min-h-screen bg-cinema-black text-cinema-text relative">
      <HeroBackground />

      <main className="relative z-10 px-4 sm:px-6 lg:px-8 py-16 max-w-5xl mx-auto">
        <Header />

        <SearchBar
          onSearch={search}
          loading={loading}
          onReset={reset}
          hasResult={!!movieData || !!error}
        />

        <AnimatePresence mode="wait">
          {showSuggestions && (
            <SuggestedMovies key="suggestions" onSelect={handleSelect} />
          )}
          {loading && <LoadingState key="loading" />}
          {error && !loading && (
            <ErrorState key="error" message={error} onRetry={reset} />
          )}
          {movieData && !loading && (
            <MovieCard key="result" data={movieData} />
          )}
        </AnimatePresence>
      </main>
    </div>
  );
};

export default App;
