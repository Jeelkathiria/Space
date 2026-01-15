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
 * 
 * Design Philosophy:
 * - Sketchfab = "See Saturn from afar"
 * - Three.js = "Enter and explore Saturn"
 * - No jarring transitions
 * - Scroll-driven narrative
 */
const Saturn = () => {
  return (
    <div className="saturn-page">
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

export default Saturn;
