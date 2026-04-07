const HeroBackground = () => (
  <div className="fixed inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
    {/* Radial glow top center */}
    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px]
      bg-cinema-gold/5 rounded-full blur-[100px]" />

    {/* Radial glow bottom left */}
    <div className="absolute bottom-0 left-0 w-[400px] h-[300px]
      bg-cinema-red/5 rounded-full blur-[120px]" />

    {/* Radial glow bottom right */}
    <div className="absolute bottom-0 right-0 w-[400px] h-[300px]
      bg-blue-500/3 rounded-full blur-[120px]" />

    {/* Subtle grid */}
    <div
      className="absolute inset-0 opacity-[0.015]"
      style={{
        backgroundImage: `linear-gradient(rgba(245,200,66,0.5) 1px, transparent 1px),
          linear-gradient(90deg, rgba(245,200,66,0.5) 1px, transparent 1px)`,
        backgroundSize: '60px 60px',
      }}
    />

    {/* Film strip left */}
    <div className="absolute left-0 top-0 bottom-0 w-8 flex flex-col opacity-10 overflow-hidden">
      <div className="film-strip flex flex-col gap-2 p-1">
        {Array.from({ length: 40 }).map((_, i) => (
          <div key={i} className="w-6 h-8 rounded-sm border border-cinema-gold/30 bg-cinema-gold/5" />
        ))}
      </div>
    </div>

    {/* Film strip right */}
    <div className="absolute right-0 top-0 bottom-0 w-8 flex flex-col opacity-10 overflow-hidden">
      <div className="film-strip flex flex-col gap-2 p-1" style={{ animationDelay: '-6s' }}>
        {Array.from({ length: 40 }).map((_, i) => (
          <div key={i} className="w-6 h-8 rounded-sm border border-cinema-gold/30 bg-cinema-gold/5" />
        ))}
      </div>
    </div>
  </div>
);

export default HeroBackground;
