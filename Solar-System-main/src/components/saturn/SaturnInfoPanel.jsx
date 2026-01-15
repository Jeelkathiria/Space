import React, { useEffect, useState } from 'react';
import { SATURN_DATA } from '../../data/saturnData';

/**
 * SaturnInfoPanel Component
 * 
 * Scroll-triggered information panels for Saturn data storytelling.
 * Overlays HTML content on top of Three.js scene.
 * 
 * Panels:
 * - Overview: Basic facts
 * - Rings: Composition and dimensions
 * - Atmosphere: Structure and weather
 * - Moons: Major satellites
 * 
 * Each panel animates in/out based on scroll position.
 */
const SaturnInfoPanel = () => {
  const [activePanel, setActivePanel] = useState(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const scrollPercent = (scrollTop / docHeight) * 100;
      
      setScrollProgress(scrollPercent);

      // Determine active panel based on scroll position
      // Hero is 0-20%, Transition is 20-25%
      // Three.js scene starts at 25%
      if (scrollPercent > 25 && scrollPercent <= 40) {
        setActivePanel('overview');
      } else if (scrollPercent > 40 && scrollPercent <= 60) {
        setActivePanel('rings');
      } else if (scrollPercent > 60 && scrollPercent <= 80) {
        setActivePanel('atmosphere');
      } else if (scrollPercent > 80) {
        setActivePanel('moons');
      } else {
        setActivePanel(null);
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Initial check

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      {/* Overview Panel */}
      <div className={`info-panel ${activePanel === 'overview' ? 'active' : ''}`}>
        <div className="panel-content">
          <h2>Overview</h2>
          <div className="data-grid">
            <div className="data-item">
              <span className="data-label">Type</span>
              <span className="data-value">{SATURN_DATA.overview.type}</span>
            </div>
            <div className="data-item">
              <span className="data-label">Diameter</span>
              <span className="data-value">{SATURN_DATA.overview.diameter}</span>
            </div>
            <div className="data-item">
              <span className="data-label">Distance from Sun</span>
              <span className="data-value">{SATURN_DATA.overview.distance}</span>
            </div>
            <div className="data-item">
              <span className="data-label">Day Length</span>
              <span className="data-value">{SATURN_DATA.overview.day}</span>
            </div>
            <div className="data-item">
              <span className="data-label">Year Length</span>
              <span className="data-value">{SATURN_DATA.overview.year}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Rings Panel */}
      <div className={`info-panel ${activePanel === 'rings' ? 'active' : ''}`}>
        <div className="panel-content">
          <h2>The Rings</h2>
          <div className="data-grid">
            <div className="data-item">
              <span className="data-label">Composition</span>
              <span className="data-value">{SATURN_DATA.rings.composition}</span>
            </div>
            <div className="data-item">
              <span className="data-label">Width</span>
              <span className="data-value">{SATURN_DATA.rings.width}</span>
            </div>
            <div className="data-item">
              <span className="data-label">Thickness</span>
              <span className="data-value">{SATURN_DATA.rings.thickness}</span>
            </div>
          </div>
          <p className="panel-description">
            Saturn's rings are made of billions of particles ranging from tiny grains to house-sized chunks.
          </p>
        </div>
      </div>

      {/* Atmosphere Panel */}
      <div className={`info-panel ${activePanel === 'atmosphere' ? 'active' : ''}`}>
        <div className="panel-content">
          <h2>Atmosphere</h2>
          <div className="data-grid">
            <div className="data-item">
              <span className="data-label">Main Component</span>
              <span className="data-value">{SATURN_DATA.atmosphere.main}</span>
            </div>
            <div className="data-item">
              <span className="data-label">Wind Speed</span>
              <span className="data-value">{SATURN_DATA.atmosphere.windSpeed}</span>
            </div>
            <div className="data-item">
              <span className="data-label">Temperature</span>
              <span className="data-value">{SATURN_DATA.atmosphere.temperature}</span>
            </div>
          </div>
          <p className="panel-description">
            Saturn's atmosphere features powerful jet streams and massive storm systems.
          </p>
        </div>
      </div>

      {/* Moons Panel */}
      <div className={`info-panel ${activePanel === 'moons' ? 'active' : ''}`}>
        <div className="panel-content">
          <h2>Major Moons</h2>
          <div className="moons-list">
            {SATURN_DATA.moons.map((moon, index) => (
              <div key={index} className="moon-item">
                <span className="moon-name">{moon.name}</span>
                <span className="moon-description">{moon.description}</span>
              </div>
            ))}
          </div>
          <p className="panel-description">
            Saturn has {SATURN_DATA.moons.length} major moons, with Titan being larger than Mercury.
          </p>
        </div>
      </div>
    </>
  );
};

export default SaturnInfoPanel;
