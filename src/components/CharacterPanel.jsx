const STATUS_COLORS = { Alive: '#7ef0c8', Dead: '#ff7a8a' };

export default function CharacterPanel({ character, index }) {
  const statusColor = STATUS_COLORS[character.status] || '#a9b0d0';
  const reverse = index % 2 === 1;
  const glow = reverse ? 'rgba(168,130,255,.30)' : 'rgba(126,240,200,.28)';
  return (
    <section className={`panel${reverse ? ' reverse' : ''}`}>
      <div className="details">
        <div className="status">
          <span className="dot" style={{ background: statusColor, boxShadow: `0 0 12px ${statusColor}` }} />
          <span className="label" style={{ color: statusColor }}>{character.status}</span>
        </div>
        <h1>{character.name}</h1>
        <div className="traits">
          <span>{character.species}</span>
          <span className="diamond">◆</span>
          <span>{character.gender}</span>
          {character.type && (
            <>
              <span className="diamond">◆</span>
              <span>{character.type}</span>
            </>
          )}
        </div>
        <div className="rule" />
        <div className="facts">
          <span className="key">Origin</span><span>{character.origin?.name || 'unknown'}</span>
          <span className="key">Last seen</span><span>{character.location?.name || 'unknown'}</span>
          <span className="key">Episodes</span><span>{character.episode?.length || 0}</span>
        </div>
        <div className="subject-id">Subject #{character.id} · Citadel Records</div>
      </div>
      <div className="portrait">
        <div className="glow" style={{ background: `radial-gradient(circle, ${glow} 0%, transparent 68%)` }} />
        <img src={character.image} alt={character.name} loading="lazy" />
      </div>
    </section>
  );
}
