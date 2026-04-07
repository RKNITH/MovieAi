import { useState } from 'react';
import { motion } from 'framer-motion';

const SearchBar = ({ onSearch, loading, onReset, hasResult }) => {
  const [query, setQuery] = useState('');
  const [focused, setFocused] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (query.trim()) onSearch(query);
  };

  const handleClear = () => {
    setQuery('');
    onReset();
  };

  return (
    <motion.form
      onSubmit={handleSubmit}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="w-full max-w-2xl mx-auto"
    >
      <div className={`relative flex items-center rounded-2xl border transition-all duration-300 ${
        focused
          ? 'border-cinema-gold/60 bg-cinema-card'
          : 'border-cinema-border bg-cinema-card/80'
      }`}>
        {/* Search icon */}
        <div className="pl-5 pr-3 text-cinema-muted">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
              d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607z" />
          </svg>
        </div>

        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          placeholder="Search any movie... e.g. Inception, Sholay, The Dark Knight"
          disabled={loading}
          className="search-input flex-1 bg-transparent py-4 pr-4 text-cinema-text placeholder-cinema-muted/60
            font-body text-base focus:outline-none disabled:opacity-50"
        />

        {/* Clear button */}
        {(query || hasResult) && !loading && (
          <motion.button
            type="button"
            onClick={handleClear}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mr-2 p-1.5 rounded-lg text-cinema-muted hover:text-cinema-text hover:bg-white/5 transition-colors"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </motion.button>
        )}

        {/* Search button */}
        <motion.button
          type="submit"
          disabled={loading || !query.trim()}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.97 }}
          className="m-2 px-6 py-2.5 rounded-xl bg-cinema-gold text-cinema-black font-body font-semibold
            text-sm transition-all duration-200 disabled:opacity-40 disabled:cursor-not-allowed
            hover:bg-amber-400 active:bg-amber-500 shrink-0"
        >
          {loading ? (
            <span className="flex items-center gap-2">
              <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
              </svg>
              Searching...
            </span>
          ) : 'Search'}
        </motion.button>
      </div>

      <p className="mt-3 text-center text-xs text-cinema-muted/60 font-body">
        Powered by Google Gemini AI · Supports Bollywood, Hollywood & World Cinema
      </p>
    </motion.form>
  );
};

export default SearchBar;
