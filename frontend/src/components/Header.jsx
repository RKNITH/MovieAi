import { motion } from 'framer-motion';

const Header = () => (
  <motion.header
    initial={{ opacity: 0, y: -20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.7 }}
    className="text-center mb-10"
  >
    {/* Logo mark */}
    <div className="inline-flex items-center justify-center mb-5">
      <div className="relative">
        <div className="w-14 h-14 rounded-2xl bg-cinema-gold/10 border border-cinema-gold/30 flex items-center justify-center">
          <svg className="w-7 h-7 text-cinema-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
              d="M3.375 19.5h17.25m-17.25 0a1.125 1.125 0 0 1-1.125-1.125M3.375 19.5h1.5C5.496 19.5 6 18.996 6 18.375m-3.75 0V5.625m0 12.75v-1.5c0-.621.504-1.125 1.125-1.125m18.375 2.625V5.625m0 12.75c0 .621-.504 1.125-1.125 1.125m1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125m0 3.75h-1.5A1.125 1.125 0 0 1 18 18.375M20.625 4.5H3.375m17.25 0c.621 0 1.125.504 1.125 1.125M20.625 4.5h-1.5C18.504 4.5 18 5.004 18 5.625m3.75 0v1.5c0 .621-.504 1.125-1.125 1.125M3.375 4.5c-.621 0-1.125.504-1.125 1.125M3.375 4.5h1.5C5.496 4.5 6 5.004 6 5.625m-3.75 0v1.5c0 .621.504 1.125 1.125 1.125m0 0h1.5m-1.5 0c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125m1.5-3.75C5.496 8.25 6 8.754 6 9.375v1.5m0-5.25v5.25m0-5.25C6 5.004 6.504 4.5 7.125 4.5h9.75c.621 0 1.125.504 1.125 1.125m1.125 2.625h1.5m-1.5 0A1.125 1.125 0 0 1 18 8.25v1.5m1.5-3.75C19.496 5.004 19 4.5 18.375 4.5M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
          </svg>
        </div>
        {/* Pulse dot */}
        <span className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-cinema-gold animate-pulse-slow" />
      </div>
    </div>

    <h1 className="font-display text-5xl md:text-6xl font-bold tracking-tight">
      <span className="text-cinema-text">Cine</span>
      <span className="text-cinema-gold text-glow">AI</span>
    </h1>

    <p className="mt-3 font-body text-cinema-muted text-base max-w-md mx-auto leading-relaxed">
      Discover any movie's world — plot, cast, ratings, and a{' '}
      <span className="text-cinema-gold/80">हिंदी सारांश</span>, powered by Gemini AI
    </p>

    {/* Decorative line */}
    <div className="mt-6 flex items-center justify-center gap-3">
      <div className="h-px w-16 bg-gradient-to-r from-transparent to-cinema-gold/40" />
      <div className="w-1.5 h-1.5 rounded-full bg-cinema-gold/60" />
      <div className="h-px w-16 bg-gradient-to-l from-transparent to-cinema-gold/40" />
    </div>
  </motion.header>
);

export default Header;
