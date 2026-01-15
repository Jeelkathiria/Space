import React, { useRef } from 'react';
import { getAllPlanetNames, getPlanetData } from '../data/planetData';

/**
 * PlanetSelector Component
 * Interactive UI overlay for selecting planets
 * Double-click on Saturn to open the Saturn viewer
 */
const PlanetSelector = ({ onPlanetSelect, selectedPlanet }) => {
  const planetKeys = getAllPlanetNames(); // Returns lowercase keys like ['sun', 'mercury', ...]
  const clickTimers = useRef({});

  const handlePlanetClick = (planetKey) => {
    const planetData = getPlanetData(planetKey);
    if (!planetData) return;

    // Handle double-click for Saturn
    if (planetKey.toLowerCase() === 'saturn') {
      if (clickTimers.current[planetKey]) {
        // Double-click detected
        clearTimeout(clickTimers.current[planetKey]);
        delete clickTimers.current[planetKey];
        onPlanetSelect(planetData);
        return;
      }

      // Set timer for double-click detection (300ms)
      clickTimers.current[planetKey] = setTimeout(() => {
        delete clickTimers.current[planetKey];
      }, 300);
    } else {
      // Single click for other planets
      onPlanetSelect(planetData);
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.grid}>
        {planetKeys.map((planetKey) => {
          const planetData = getPlanetData(planetKey);
          if (!planetData) return null;

          const isSelected = selectedPlanet?.name === planetData.name;
          const isSaturn = planetKey.toLowerCase() === 'saturn';

          return (
            <button
              key={planetKey}
              onClick={() => handlePlanetClick(planetKey)}
              title={isSaturn ? 'Double-click to open Saturn Viewer' : ''}
              style={{
                ...styles.planetButton,
                ...(isSelected ? styles.planetButtonActive : {}),
                borderColor: planetData.color,
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = `linear-gradient(135deg, ${planetData.color}20, ${planetData.color}40)`;
                e.currentTarget.style.transform = 'translateY(-2px)';
                e.currentTarget.style.boxShadow = `0 6px 20px ${planetData.color}60`;
              }}
              onMouseLeave={(e) => {
                if (!isSelected) {
                  e.currentTarget.style.background = 'rgba(0, 0, 0, 0.6)';
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.5)';
                }
              }}
            >
              <span style={styles.planetIcon}>
                {getPlanetIcon(planetData.name)}
              </span>
              <span style={styles.planetName}>{planetData.name}</span>
              {isSaturn && <span style={styles.saturnBadge}>🔍</span>}
              {planetData.highlight && (
                <span style={styles.featuredBadge}>⭐</span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};

// Helper function to get planet emoji/icon
const getPlanetIcon = (planetName) => {
  const icons = {
    'Sun': '☀️',
    'Mercury': '☿',
    'Venus': '♀',
    'Earth': '🌍',
    'Mars': '♂',
    'Jupiter': '♃',
    'Saturn': '🪐',
    'Uranus': '♅',
    'Neptune': '♆',
  };
  return icons[planetName] || '🌑';
};

const styles = {
  container: {
    position: 'fixed',
    bottom: '1.5rem',
    left: '50%',
    transform: 'translateX(-50%)',
    zIndex: 100,
    maxWidth: 'calc(100vw - 3rem)',
    width: 'auto',
    animation: 'floatIn 0.8s ease-out 0.4s both',
  },
  grid: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '0.9rem',
    justifyContent: 'center',
    padding: '1.2rem',
    background: 'rgba(0, 3, 8, 0.6)',
    backdropFilter: 'blur(15px)',
    borderRadius: '24px',
    border: '1px solid rgba(102, 126, 234, 0.2)',
    boxShadow: '0 12px 40px rgba(102, 126, 234, 0.15)',
    maxHeight: '220px',
    overflowY: 'auto',
  },
  planetButton: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '0.3rem',
    padding: '0.85rem 1.1rem',
    background: 'rgba(0, 3, 8, 0.5)',
    backdropFilter: 'blur(10px)',
    border: '1.5px solid',
    borderRadius: '14px',
    color: '#ffffff',
    fontSize: '0.85rem',
    fontWeight: '600',
    fontFamily: "'Inter', -apple-system, sans-serif",
    cursor: 'pointer',
    transition: 'all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)',
    boxShadow: '0 4px 15px rgba(102, 126, 234, 0.2)',
    minWidth: '82px',
    position: 'relative',
    whiteSpace: 'nowrap',
  },
  planetButtonActive: {
    background: 'rgba(102, 126, 234, 0.5)',
    borderColor: '#667eea',
    boxShadow: '0 8px 25px rgba(102, 126, 234, 0.5)',
    transform: 'scale(1.05)',
  },
  planetIcon: {
    fontSize: '1.6rem',
    lineHeight: 1,
    animation: 'pulse 2.5s ease-in-out infinite',
  },
  planetName: {
    fontSize: '0.75rem',
    fontWeight: '600',
    letterSpacing: '0.3px',
  },
  featuredBadge: {
    position: 'absolute',
    top: '-10px',
    right: '-10px',
    fontSize: '1.1rem',
    animation: 'scaleUp 0.6s ease-out, pulse 2s ease-in-out 0.6s infinite',
  },
  saturnBadge: {
    position: 'absolute',
    bottom: '-10px',
    right: '-10px',
    fontSize: '1rem',
    animation: 'bounce 1.5s ease-in-out infinite',
  },
};

// Add animations
if (typeof document !== 'undefined') {
  const styleSheet = document.styleSheets[0];
  const animations = `
    @keyframes pulse {
      0%, 100% { transform: scale(1); opacity: 1; }
      50% { transform: scale(1.2); opacity: 0.8; }
    }
    @keyframes bounce {
      0%, 100% { transform: translateY(0); }
      50% { transform: translateY(-6px); }
    }
    @keyframes scaleUp {
      from { transform: scale(0.3); }
      to { transform: scale(1); }
    }
  `;
  try {
    styleSheet.insertRule(animations, styleSheet.cssRules.length);
  } catch (e) {
    // Animations already exist
  }
}

export default PlanetSelector;
