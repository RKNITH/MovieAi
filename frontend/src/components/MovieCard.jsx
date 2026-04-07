import { motion } from 'framer-motion';

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.08 } },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
};

const Badge = ({ children, color = 'default' }) => {
  const colors = {
    default: 'bg-white/5 border-white/10 text-cinema-dim',
    gold: 'bg-cinema-gold/10 border-cinema-gold/30 text-cinema-gold',
    red: 'bg-cinema-red/10 border-cinema-red/30 text-cinema-red',
    green: 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400',
  };
  return (
    <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-mono border ${colors[color]}`}>
      {children}
    </span>
  );
};

const Section = ({ label, children }) => (
  <div className="space-y-2">
    <p className="text-xs font-mono uppercase tracking-widest text-cinema-muted">{label}</p>
    {children}
  </div>
);

const MovieCard = ({ data }) => {
  const rating = parseFloat(data.imdbRating);
  const ratingColor = rating >= 8 ? 'gold' : rating >= 6.5 ? 'green' : 'default';

  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="show"
      className="w-full max-w-4xl mx-auto mt-10 space-y-4"
    >
      {/* ── HEADER CARD ── */}
      <motion.div variants={item}
        className="card-shine rounded-2xl border border-cinema-border bg-cinema-card p-6 md:p-8
          glow-gold relative overflow-hidden">
        {/* Decorative top bar */}
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cinema-gold/50 to-transparent" />

        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
          <div className="flex-1 min-w-0">
            {/* Tagline */}
            {data.tagline && (
              <p className="font-body text-cinema-muted text-sm italic mb-2 truncate">"{data.tagline}"</p>
            )}
            {/* Title */}
            <h1 className="font-display text-3xl md:text-4xl font-bold text-cinema-text text-glow leading-tight">
              {data.title}
            </h1>

            {/* Meta row */}
            <div className="flex flex-wrap items-center gap-2 mt-3">
              {data.year && <Badge>{data.year}</Badge>}
              {data.runtime && <Badge>{data.runtime}</Badge>}
              {data.language && <Badge>{data.language}</Badge>}
              {data.country && <Badge>{data.country}</Badge>}
            </div>

            {/* Genres */}
            {data.genre?.length > 0 && (
              <div className="flex flex-wrap gap-2 mt-3">
                {data.genre.map((g, i) => (
                  <Badge key={i} color="red">{g}</Badge>
                ))}
              </div>
            )}
          </div>

          {/* IMDb Rating */}
          {data.imdbRating && (
            <div className="flex-shrink-0 text-center">
              <div className={`w-20 h-20 rounded-2xl flex flex-col items-center justify-center border
                ${ratingColor === 'gold' ? 'bg-cinema-gold/10 border-cinema-gold/40' :
                  ratingColor === 'green' ? 'bg-emerald-500/10 border-emerald-500/30' :
                  'bg-white/5 border-white/10'}`}>
                <span className={`font-display font-bold text-2xl leading-none
                  ${ratingColor === 'gold' ? 'text-cinema-gold' :
                    ratingColor === 'green' ? 'text-emerald-400' : 'text-cinema-text'}`}>
                  {data.imdbRating.replace('/10', '')}
                </span>
                <span className="text-cinema-muted text-xs font-mono mt-1">/10</span>
              </div>
              <p className="text-cinema-muted text-xs font-mono mt-1.5">IMDb</p>
            </div>
          )}
        </div>

        {/* Director & Cast */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-6 pt-6 border-t border-cinema-border">
          {data.director && (
            <Section label="Director">
              <p className="font-body text-cinema-text font-medium">{data.director}</p>
            </Section>
          )}
          {data.cast?.length > 0 && (
            <Section label="Cast">
              <p className="font-body text-cinema-dim text-sm leading-relaxed">
                {data.cast.join(' · ')}
              </p>
            </Section>
          )}
        </div>
      </motion.div>

      {/* ── STORYLINE CARD ── */}
      {data.storyline && (
        <motion.div variants={item}
          className="rounded-2xl border border-cinema-border bg-cinema-card p-6 md:p-8">
          <Section label="Storyline">
            <p className="font-body text-cinema-dim leading-relaxed text-base">{data.storyline}</p>
          </Section>
        </motion.div>
      )}

      {/* ── HINDI SUMMARY ── */}
      {data.hindiSummary && (
        <motion.div variants={item}
          className="rounded-2xl border border-cinema-gold/25 bg-cinema-gold/5 p-6 md:p-8 relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cinema-gold/40 to-transparent" />
          <div className="flex items-start gap-4">
            <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-cinema-gold/15 border border-cinema-gold/30
              flex items-center justify-center text-cinema-gold text-lg">
              🇮🇳
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-mono uppercase tracking-widest text-cinema-gold/70 mb-3">हिंदी सारांश</p>
              <p className="hindi-text font-body text-cinema-text/90">{data.hindiSummary}</p>
            </div>
          </div>
        </motion.div>
      )}

      {/* ── FACTS & AWARDS ── */}
      <motion.div variants={item}
        className="grid grid-cols-1 md:grid-cols-2 gap-4">

        {/* Interesting Facts */}
        {data.interestingFacts?.length > 0 && (
          <div className="rounded-2xl border border-cinema-border bg-cinema-card p-6">
            <p className="text-xs font-mono uppercase tracking-widest text-cinema-muted mb-4">Interesting Facts</p>
            <ul className="space-y-3">
              {data.interestingFacts.map((fact, i) => (
                <li key={i} className="flex gap-3">
                  <span className="flex-shrink-0 w-5 h-5 rounded-full bg-cinema-gold/10 border border-cinema-gold/30
                    text-cinema-gold text-xs flex items-center justify-center font-mono mt-0.5">
                    {i + 1}
                  </span>
                  <p className="font-body text-cinema-dim text-sm leading-relaxed">{fact}</p>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Awards */}
        {data.awards && (
          <div className="rounded-2xl border border-cinema-border bg-cinema-card p-6 flex flex-col justify-between">
            <p className="text-xs font-mono uppercase tracking-widest text-cinema-muted mb-4">Awards & Recognition</p>
            <p className="font-body text-cinema-dim text-sm leading-relaxed">{data.awards}</p>
            <div className="mt-4 flex items-center gap-2 text-cinema-gold/60">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87L18.18 21 12 17.77 5.82 21 7 14.14l-5-4.87 6.91-1.01L12 2z"/>
              </svg>
              <span className="text-xs font-mono">Recognition</span>
            </div>
          </div>
        )}
      </motion.div>

      {/* Footer tag */}
      <motion.p variants={item}
        className="text-center text-xs text-cinema-muted/40 font-mono pb-8">
        ✦ Data generated by Google Gemini AI · May vary from official sources ✦
      </motion.p>
    </motion.div>
  );
};

export default MovieCard;
