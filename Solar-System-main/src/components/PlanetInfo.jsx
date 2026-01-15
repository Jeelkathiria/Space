import React from 'react';

/**
 * PlanetInfo Component
 * Displays detailed information about a selected planet
 */
const PlanetInfo = ({ planet, onClose }) => {
  if (!planet) return null;

  return (
    <div style={styles.overlay} onClick={onClose}>
      <div style={styles.panel} onClick={(e) => e.stopPropagation()}>
        {/* Close Button */}
        <button style={styles.closeButton} onClick={onClose} aria-label="Close">
          ✕
        </button>

        {/* Header */}
        <div style={styles.header}>
          <h2 style={{...styles.title, color: planet.color}}>
            {planet.name}
            {planet.highlight && <span style={styles.badge}>⭐ Featured</span>}
          </h2>
          <p style={styles.type}>{planet.type}</p>
        </div>

        {/* Scrollable Content */}
        <div style={styles.content}>
          {/* Description */}
          <section style={styles.section}>
            <p style={styles.description}>{planet.description}</p>
          </section>

          {/* Key Stats */}
          <section style={styles.section}>
            <h3 style={styles.sectionTitle}>Key Statistics</h3>
            <div style={styles.statsGrid}>
              {planet.diameter && (
                <StatItem icon="📏" label="Diameter" value={planet.diameter} />
              )}
              {planet.mass && (
                <StatItem icon="⚖️" label="Mass" value={planet.mass} />
              )}
              {planet.orbitalPeriod && (
                <StatItem icon="🔄" label="Orbital Period" value={planet.orbitalPeriod} />
              )}
              {planet.rotationPeriod && (
                <StatItem icon="🌀" label="Rotation Period" value={planet.rotationPeriod} />
              )}
              {planet.distanceFromSun && (
                <StatItem icon="☀️" label="Distance from Sun" value={planet.distanceFromSun} />
              )}
              {planet.moons && (
                <StatItem icon="🌙" label="Moons" value={planet.moons} />
              )}
              {planet.temperature && (
                <StatItem icon="🌡️" label="Temperature" value={planet.temperature} />
              )}
            </div>
          </section>

          {/* Composition/Atmosphere */}
          {(planet.composition || planet.atmosphere) && (
            <section style={styles.section}>
              <h3 style={styles.sectionTitle}>
                {planet.atmosphere ? 'Atmosphere' : 'Composition'}
              </h3>
              <p style={styles.compositionText}>
                {planet.atmosphere || planet.composition}
              </p>
            </section>
          )}

          {/* Saturn's Rings (Special) */}
          {planet.rings && (
            <section style={styles.section}>
              <h3 style={styles.sectionTitle}>🪐 Ring System</h3>
              <p style={styles.compositionText}>{planet.rings}</p>
            </section>
          )}

          {/* Fun Facts */}
          {planet.funFacts && planet.funFacts.length > 0 && (
            <section style={styles.section}>
              <h3 style={styles.sectionTitle}>✨ Fun Facts</h3>
              <ul style={styles.factsList}>
                {planet.funFacts.map((fact, index) => (
                  <li key={index} style={styles.factItem}>
                    {fact}
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>

        {/* Footer Actions */}
        <div style={styles.footer}>
          <button style={styles.exploreButton} onClick={onClose}>
            Back to Solar System
          </button>
        </div>
      </div>
    </div>
  );
};

/**
 * StatItem Component
 * Displays a single statistic with icon, label, and value
 */
const StatItem = ({ icon, label, value }) => (
  <div style={styles.statItem}>
    <span style={styles.statIcon}>{icon}</span>
    <div style={styles.statContent}>
      <span style={styles.statLabel}>{label}</span>
      <span style={styles.statValue}>{value}</span>
    </div>
  </div>
);

const styles = {
  overlay: {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.85)',
    backdropFilter: 'blur(8px)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1000,
    animation: 'fadeIn 0.3s ease-in-out',
    padding: '2rem 1rem',
  },
  panel: {
    position: 'relative',
    width: '100%',
    maxWidth: '700px',
    maxHeight: '90vh',
    backgroundColor: 'rgba(0, 3, 8, 0.95)',
    backdropFilter: 'blur(20px)',
    borderRadius: '24px',
    border: '1px solid rgba(102, 126, 234, 0.25)',
    boxShadow: '0 25px 50px rgba(102, 126, 234, 0.2), inset 0 0 40px rgba(102, 126, 234, 0.05)',
    display: 'flex',
    flexDirection: 'column',
    animation: 'scaleUp 0.3s ease-out',
    overflow: 'hidden',
  },
  closeButton: {
    position: 'absolute',
    top: '1.5rem',
    right: '1.5rem',
    width: '44px',
    height: '44px',
    borderRadius: '50%',
    border: '1.5px solid rgba(102, 126, 234, 0.3)',
    backgroundColor: 'rgba(102, 126, 234, 0.1)',
    color: '#ffffff',
    fontSize: '1.4rem',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    transition: 'all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)',
    zIndex: 10,
  },
  header: {
    padding: '2.5rem 2rem 1.5rem 2rem',
    borderBottom: '1px solid rgba(102, 126, 234, 0.15)',
    flexShrink: 0,
  },
  title: {
    fontSize: 'clamp(1.5rem, 4vw, 2.2rem)',
    fontWeight: '700',
    margin: '0 0 0.8rem 0',
    fontFamily: "'Inter', -apple-system, sans-serif",
    display: 'flex',
    alignItems: 'center',
    gap: '1rem',
    flexWrap: 'wrap',
  },
  badge: {
    fontSize: '0.75rem',
    fontWeight: '600',
    padding: '0.5rem 1rem',
    backgroundColor: 'rgba(255, 215, 0, 0.2)',
    border: '1px solid rgba(255, 215, 0, 0.5)',
    borderRadius: '20px',
    color: '#FFD700',
    animation: 'pulse 2.5s ease-in-out infinite',
  },
  type: {
    fontSize: '0.95rem',
    fontWeight: '500',
    margin: 0,
    color: 'rgba(255, 255, 255, 0.6)',
    fontFamily: "'Inter', -apple-system, sans-serif",
  },
  content: {
    flex: 1,
    overflowY: 'auto',
    padding: '1.5rem 2rem',
    fontFamily: "'Inter', -apple-system, sans-serif",
  },
  section: {
    marginBottom: '2rem',
  },
  sectionTitle: {
    fontSize: '1.15rem',
    fontWeight: '600',
    margin: '0 0 1.2rem 0',
    color: '#ffffff',
    fontFamily: "'Inter', -apple-system, sans-serif",
  },
  description: {
    fontSize: '1rem',
    lineHeight: '1.7',
    color: 'rgba(255, 255, 255, 0.8)',
    margin: 0,
  },
  statsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: '1rem',
  },
  statItem: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: '0.8rem',
    padding: '1.1rem',
    backgroundColor: 'rgba(102, 126, 234, 0.08)',
    borderRadius: '12px',
    border: '1px solid rgba(102, 126, 234, 0.15)',
    transition: 'all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)',
  },
  statIcon: {
    fontSize: '1.8rem',
    lineHeight: 1,
    flexShrink: 0,
  },
  statContent: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.4rem',
    flex: 1,
  },
  statLabel: {
    fontSize: '0.75rem',
    fontWeight: '500',
    color: 'rgba(255, 255, 255, 0.5)',
    textTransform: 'uppercase',
    letterSpacing: '0.5px',
  },
  statValue: {
    fontSize: '0.95rem',
    fontWeight: '600',
    color: '#ffffff',
  },
  compositionText: {
    fontSize: '0.95rem',
    lineHeight: '1.6',
    color: 'rgba(255, 255, 255, 0.75)',
    margin: 0,
    padding: '1.2rem',
    backgroundColor: 'rgba(102, 126, 234, 0.08)',
    borderRadius: '10px',
    border: '1px solid rgba(102, 126, 234, 0.15)',
  },
  factsList: {
    margin: 0,
    padding: '0 0 0 1.2rem',
    listStyle: 'none',
  },
  factItem: {
    fontSize: '0.95rem',
    lineHeight: '1.6',
    color: 'rgba(255, 255, 255, 0.8)',
    marginBottom: '1rem',
    paddingLeft: '1.5rem',
    position: 'relative',
  },
  footer: {
    padding: '1.5rem 2rem',
    borderTop: '1px solid rgba(102, 126, 234, 0.15)',
    display: 'flex',
    justifyContent: 'center',
    flexShrink: 0,
  },
  exploreButton: {
    padding: '1rem 2.5rem',
    fontSize: '1rem',
    fontWeight: '600',
    color: '#ffffff',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    border: 'none',
    borderRadius: '10px',
    cursor: 'pointer',
    transition: 'all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)',
    fontFamily: "'Inter', -apple-system, sans-serif",
    boxShadow: '0 8px 20px rgba(102, 126, 234, 0.3)',
  },
};

// Add custom scrollbar styles
const styleSheet = document.styleSheets[0];
const scrollbarStyles = `
  .planet-info-content::-webkit-scrollbar {
    width: 8px;
  }
  .planet-info-content::-webkit-scrollbar-track {
    background: rgba(255, 255, 255, 0.05);
    border-radius: 4px;
  }
  .planet-info-content::-webkit-scrollbar-thumb {
    background: rgba(255, 255, 255, 0.2);
    border-radius: 4px;
  }
  .planet-info-content::-webkit-scrollbar-thumb:hover {
    background: rgba(255, 255, 255, 0.3);
  }
  
  @keyframes slideUp {
    from {
      transform: translateY(30px);
      opacity: 0;
    }
    to {
      transform: translateY(0);
      opacity: 1;
    }
  }
  
  button:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(102, 126, 234, 0.4);
  }
  
  .close-button:hover {
    background-color: rgba(255, 255, 255, 0.2) !important;
  }
  
  .fact-item::before {
    content: '→';
    position: absolute;
    left: 0;
    color: rgba(102, 126, 234, 0.8);
    font-weight: bold;
  }
`;

try {
  styleSheet.insertRule(scrollbarStyles.replace(/\n/g, ''), styleSheet.cssRules.length);
} catch (e) {
  // Styles already exist or error
}

export default PlanetInfo;
