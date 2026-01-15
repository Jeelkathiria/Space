import React from 'react';
import SaturnHeroEmbed from '../components/saturn/SaturnHeroEmbed';
import SaturnTransition from '../components/saturn/SaturnTransition';
import SaturnScene from '../components/saturn/SaturnScene';
import SaturnInfoPanel from '../components/saturn/SaturnInfoPanel';
import '../styles/saturn.css';

/**
 * Saturn Page Component - Hybrid Experience
 * 
 * Architecture:
 * 1. Sketchfab Hero - Visual authority (100vh)
 * 2. Transition Section - Intentional bridge (30vh)
 * 3. Three.js Scene - Custom interactions (300vh scrollable)
 * 4. Info Panels - Data storytelling (scroll-triggered overlays)
 */
const SaturnPage = ({ onBackNavigate }) => {
  return (
    <div className="saturn-page">
      {/* Back Button */}
      <button
        onClick={onBackNavigate}
        style={styles.backButton}
        aria-label="Back to Solar System Explorer"
      >
        <span style={styles.backIcon}>←</span>
        <span>Back to Explorer</span>
      </button>

      {/* 1. Sketchfab Hero Section */}
      <SaturnHeroEmbed />

      {/* 2. Transition Section */}
      <SaturnTransition />

      {/* 3. Three.js Custom Scene */}
      <div className="saturn-scene-container">
        <div className="saturn-canvas-wrapper">
          <SaturnScene />
        </div>
      </div>

      {/* 4. Info Panels (Scroll-triggered overlays) */}
      <SaturnInfoPanel />
    </div>
  );
};

const styles = {
  backButton: {
    position: 'fixed',
    top: '1.5rem',
    left: '1.5rem',
    zIndex: 1001,
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    padding: '0.8rem 1.5rem',
    background: 'rgba(0, 0, 0, 0.8)',
    backdropFilter: 'blur(10px)',
    border: '1px solid rgba(255, 255, 255, 0.2)',
    borderRadius: '25px',
    color: '#ffffff',
    fontSize: '1rem',
    fontWeight: '600',
    fontFamily: "'Inter', -apple-system, sans-serif",
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    boxShadow: '0 4px 20px rgba(102, 126, 234, 0.3)',
  },
  backIcon: {
    fontSize: '1.2rem',
    fontWeight: '700',
  },
};

export default SaturnPage;
