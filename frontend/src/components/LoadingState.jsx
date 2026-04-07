import { motion } from 'framer-motion';

const LoadingState = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="w-full max-w-4xl mx-auto mt-10 space-y-5"
    >
      {/* Top info row */}
      <div className="flex items-center gap-4">
        <div className="skeleton h-10 w-10 rounded-full" />
        <div className="space-y-2 flex-1">
          <div className="skeleton h-6 w-48 rounded" />
          <div className="skeleton h-4 w-32 rounded" />
        </div>
      </div>

      {/* Main card */}
      <div className="rounded-2xl border border-cinema-border bg-cinema-card p-6 space-y-5">
        {/* Title */}
        <div className="space-y-2">
          <div className="skeleton h-9 w-3/4 rounded" />
          <div className="skeleton h-5 w-1/3 rounded" />
        </div>

        {/* Badges row */}
        <div className="flex gap-3 flex-wrap">
          {[80, 96, 72, 64].map((w, i) => (
            <div key={i} className={`skeleton h-7 rounded-full`} style={{ width: `${w}px` }} />
          ))}
        </div>

        {/* Story */}
        <div className="space-y-2">
          <div className="skeleton h-4 w-full rounded" />
          <div className="skeleton h-4 w-full rounded" />
          <div className="skeleton h-4 w-5/6 rounded" />
          <div className="skeleton h-4 w-4/6 rounded" />
        </div>

        {/* Hindi block */}
        <div className="rounded-xl border border-cinema-gold/20 bg-cinema-gold/5 p-4 space-y-2">
          <div className="skeleton h-4 w-28 rounded" />
          <div className="skeleton h-4 w-full rounded" />
          <div className="skeleton h-4 w-full rounded" />
          <div className="skeleton h-4 w-3/4 rounded" />
        </div>

        {/* Cast / facts */}
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <div className="skeleton h-4 w-20 rounded" />
            <div className="skeleton h-4 w-full rounded" />
            <div className="skeleton h-4 w-5/6 rounded" />
          </div>
          <div className="space-y-2">
            <div className="skeleton h-4 w-24 rounded" />
            <div className="skeleton h-4 w-full rounded" />
            <div className="skeleton h-4 w-4/5 rounded" />
          </div>
        </div>
      </div>

      {/* Animated film reel */}
      <div className="flex justify-center pt-2">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
          className="w-8 h-8 text-cinema-gold/30"
        >
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm0-12.5c-2.49 0-4.5 2.01-4.5 4.5S9.51 16.5 12 16.5s4.5-2.01 4.5-4.5-2.01-4.5-4.5-4.5zm0 5.5c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1z"/>
          </svg>
        </motion.div>
        <p className="ml-3 text-cinema-muted text-sm font-body self-center animate-pulse">
          Fetching cinematic details via Gemini AI…
        </p>
      </div>
    </motion.div>
  );
};

export default LoadingState;
