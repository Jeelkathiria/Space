import React, { useState } from 'react';
import PlanetSelector from '../components/PlanetSelector';
import PlanetInfo from '../components/PlanetInfo';

/**
 * Home Page Component
 * Main page that renders the 3D Solar System canvas
 */
const Home = ({ onSaturnNavigate }) => {
  const [selectedPlanet, setSelectedPlanet] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  
  const handlePlanetSelect = (planetData) => {
    // Check if Saturn is double-clicked
    if (planetData.name.toLowerCase() === 'saturn' && onSaturnNavigate) {
      onSaturnNavigate();
      return;
    }
    setSelectedPlanet(planetData);
  };
  
  const handleClosePlanetInfo = () => {
    setSelectedPlanet(null);
  };
  
  const handleBackToOverview = () => {
    setSelectedPlanet(null);
  };

  // Handle iframe load
  const handleIframeLoad = () => {
    setTimeout(() => setIsLoading(false), 1000);
  };
  
  return (
    <div style={styles.container}>
      {/* Header */}
      <header style={styles.header}>
        <h1 style={styles.title}>Solar System Explorer</h1>
        <p style={styles.subtitle}>Explore the wonders of our solar system • Click any planet below (Double-click Saturn!)</p>
      </header>

      {/* Sketchfab 3D Model */}
      <div style={styles.modelContainer}>
        {isLoading && (
          <div style={styles.loaderContainer}>
            <div style={styles.spinner}></div>
            <p style={styles.loadingText}>Loading Solar System...</p>
          </div>
        )}
        <iframe
          title="Solar System animation"
          frameBorder="0"
          allowFullScreen
          mozallowfullscreen="true"
          webkitallowfullscreen="true"
          allow="autoplay; fullscreen; xr-spatial-tracking"
          src="https://sketchfab.com/models/b7c69a6b655b47c99f871d5ec5aee854/embed?autostart=1&ui_theme=dark&ui_hint=1&ui_infos=0&ui_watermark=0&preload=1"
          style={styles.iframe}
          onLoad={handleIframeLoad}
        />
      </div>

      {/* Planet Selector */}
      {!selectedPlanet && (
        <PlanetSelector 
          onPlanetSelect={handlePlanetSelect}
          selectedPlanet={selectedPlanet}
        />
      )}

      {/* Planet Information Panel */}
      {selectedPlanet && (
        <PlanetInfo 
          planet={selectedPlanet} 
          onClose={handleClosePlanetInfo}
        />
      )}

      {/* Back to Overview Button */}
      {selectedPlanet && (
        <button 
          style={styles.backButton}
          onClick={handleBackToOverview}
          aria-label="Back to Solar System Overview"
        >
          <span style={styles.backIcon}>←</span>
          <span>Back to Overview</span>
        </button>
      )}



      {/* Info Panel */}
      <div style={styles.infoPanel}>
        <h3 style={styles.infoPanelTitle}>
          {selectedPlanet ? `🔍 Viewing: ${selectedPlanet.name}` : '🌌 Interactive Solar System'}
        </h3>
        <p style={styles.infoPanelText}>
          {selectedPlanet 
            ? 'Reading detailed information. Click back to explore more planets.'
            : 'Click on any planet button below to explore detailed information, facts, and statistics.'
          }
        </p>
        {selectedPlanet?.highlight && (
          <div style={styles.highlightBadge}>
            ⭐ Featured Planet
          </div>
        )}
      </div>
    </div>
  );
};

const styles = {
  container: {
    width: '100vw',
    height: '100vh',
    margin: 0,
    padding: 0,
    overflow: 'hidden',
    position: 'relative',
    background: 'radial-gradient(ellipse at bottom, #1B2735 0%, #090A0F 100%)',
  },
  modelContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    zIndex: 1,
  },
  iframe: {
    width: '100%',
    height: '100%',
    border: 'none',
    display: 'block',
  },
  loaderContainer: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '1.5rem',
    zIndex: 200,
  },
  spinner: {
    width: '60px',
    height: '60px',
    border: '3px solid rgba(102, 126, 234, 0.2)',
    borderTop: '3px solid #667eea',
    borderRadius: '50%',
    animation: 'spin 1s linear infinite',
  },
  loadingText: {
    color: '#ffffff',
    fontSize: '1.2rem',
    fontWeight: '500',
    fontFamily: "'Inter', -apple-system, sans-serif",
    margin: 0,
    animation: 'pulse 2s ease-in-out infinite',
  },
  header: {
    position: 'fixed',
    top: '1.5rem',
    left: '1.5rem',
    right: 'auto',
    zIndex: 100,
    color: '#ffffff',
    fontFamily: "'Inter', -apple-system, sans-serif",
    maxWidth: 'calc(100vw - 40rem)',
    animation: 'slideInLeft 0.8s ease-out',
  },
  title: {
    fontSize: 'clamp(1.5rem, 3vw, 2.5rem)',
    fontWeight: '700',
    margin: '0 0 0.5rem 0',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    backgroundClip: 'text',
    letterSpacing: '-0.5px',
    textShadow: '0 0 30px rgba(102, 126, 234, 0.3)',
  },
  subtitle: {
    fontSize: 'clamp(0.75rem, 1.5vw, 1rem)',
    fontWeight: '400',
    margin: 0,
    color: 'rgba(255, 255, 255, 0.7)',
    letterSpacing: '0.5px',
  },
  controls: {
    position: 'fixed',
    bottom: 'calc(5.5rem + 2rem)',
    left: '1.5rem',
    zIndex: 100,
    display: 'flex',
    flexDirection: 'column',
    gap: '0.8rem',
    background: 'rgba(0, 3, 8, 0.6)',
    backdropFilter: 'blur(15px)',
    padding: '1.5rem',
    borderRadius: '16px',
    border: '1px solid rgba(102, 126, 234, 0.2)',
    maxWidth: '260px',
    boxShadow: '0 8px 32px rgba(102, 126, 234, 0.15)',
    animation: 'slideInLeft 0.8s ease-out 0.2s both',
  },
  controlItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.8rem',
    color: '#ffffff',
    fontFamily: "'Inter', -apple-system, sans-serif",
    transition: 'all 0.3s ease',
  },
  controlIcon: {
    fontSize: '1.5rem',
    flexShrink: 0,
    animation: 'pulse 2s ease-in-out infinite',
  },
  controlText: {
    fontSize: '0.9rem',
    fontWeight: '400',
    color: 'rgba(255, 255, 255, 0.8)',
  },
  infoPanel: {
    position: 'fixed',
    top: '1.5rem',
    right: '1.5rem',
    zIndex: 100,
    background: 'rgba(0, 3, 8, 0.6)',
    backdropFilter: 'blur(15px)',
    padding: '1.5rem',
    borderRadius: '16px',
    border: '1px solid rgba(102, 126, 234, 0.2)',
    maxWidth: 'calc(100vw - 3rem)',
    width: '340px',
    fontFamily: "'Inter', -apple-system, sans-serif",
    boxShadow: '0 8px 32px rgba(102, 126, 234, 0.15)',
    animation: 'slideInRight 0.8s ease-out 0.3s both',
  },
  infoPanelTitle: {
    fontSize: '1.1rem',
    fontWeight: '600',
    margin: '0 0 0.5rem 0',
    color: '#ffffff',
  },
  infoPanelText: {
    fontSize: '0.85rem',
    fontWeight: '400',
    margin: 0,
    color: 'rgba(255, 255, 255, 0.7)',
    lineHeight: '1.5',
  },
  highlightBadge: {
    marginTop: '0.8rem',
    padding: '0.5rem 1rem',
    backgroundColor: 'rgba(255, 215, 0, 0.15)',
    border: '1px solid rgba(255, 215, 0, 0.4)',
    borderRadius: '8px',
    fontSize: '0.85rem',
    fontWeight: '600',
    color: '#FFD700',
    textAlign: 'center',
    transition: 'all 0.3s ease',
  },
  backButton: {
    position: 'fixed',
    top: '1.5rem',
    left: '50%',
    transform: 'translateX(-50%)',
    zIndex: 1001,
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    padding: '0.9rem 1.8rem',
    background: 'rgba(0, 3, 8, 0.7)',
    backdropFilter: 'blur(15px)',
    border: '1.5px solid rgba(102, 126, 234, 0.3)',
    borderRadius: '30px',
    color: '#ffffff',
    fontSize: '1rem',
    fontWeight: '600',
    fontFamily: "'Inter', -apple-system, sans-serif",
    cursor: 'pointer',
    transition: 'all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)',
    boxShadow: '0 8px 25px rgba(102, 126, 234, 0.25)',
    animation: 'floatIn 0.6s ease-out',
  },
  backIcon: {
    fontSize: '1.2rem',
    fontWeight: '700',
  },
};

export default Home;
