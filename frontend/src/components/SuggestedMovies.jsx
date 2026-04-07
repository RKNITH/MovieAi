import { motion } from 'framer-motion';

const suggestions = [
  { name: 'Inception', year: '2010', emoji: '🌀' },
  { name: 'Sholay', year: '1975', emoji: '🔥' },
  { name: 'The Dark Knight', year: '2008', emoji: '🦇' },
  { name: 'Lagaan', year: '2001', emoji: '🏏' },
  { name: 'Interstellar', year: '2014', emoji: '🚀' },
  { name: 'Dangal', year: '2016', emoji: '🤼' },
];

const SuggestedMovies = ({ onSelect }) => (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    transition={{ delay: 0.4, duration: 0.6 }}
    className="mt-8 text-center"
  >
    <p className="text-xs font-mono uppercase tracking-widest text-cinema-muted/60 mb-4">
      Try these classics
    </p>
    <div className="flex flex-wrap justify-center gap-2">
      {suggestions.map((m, i) => (
        <motion.button
          key={m.name}
          onClick={() => onSelect(m.name)}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5 + i * 0.07 }}
          whileHover={{ scale: 1.05, y: -2 }}
          whileTap={{ scale: 0.97 }}
          className="flex items-center gap-1.5 px-4 py-2 rounded-full border border-cinema-border
            bg-cinema-card/60 text-cinema-dim hover:border-cinema-gold/40 hover:text-cinema-text
            hover:bg-cinema-gold/5 transition-all duration-200 text-sm font-body"
        >
          <span>{m.emoji}</span>
          <span>{m.name}</span>
          <span className="text-cinema-muted/50 text-xs font-mono">{m.year}</span>
        </motion.button>
      ))}
    </div>
  </motion.div>
);

export default SuggestedMovies;
