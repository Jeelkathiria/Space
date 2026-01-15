import React from 'react';

/**
 * SaturnHeroEmbed Component
 * 
 * Fullscreen Sketchfab iframe showcase for visual authority.
 * This is the "wow" moment - perfect fidelity Saturn model.
 * 
 * Features:
 * - Sketchfab official embed
 * - No watermark
 * - Annotations enabled
 * - Title overlay
 * - Gradient fade for transition
 */
const SaturnHeroEmbed = () => {
  return (
    <section className="saturn-hero">
      {/* Sketchfab iframe - DO NOT MODIFY */}
      <div className="sketchfab-embed-wrapper">
        <iframe
          title="Saturn - High Fidelity"
          frameBorder="0"
          allowFullScreen
          mozallowfullscreen="true"
          webkitallowfullscreen="true"
          allow="autoplay; fullscreen; xr-spatial-tracking"
          src="https://sketchfab.com/models/c09a1970148c43ad99db134a9d6d00b5/embed?annotations_visible=1&ui_watermark=0&ui_watermark_link=0&autostart=1&ui_controls=1&ui_infos=0&ui_inspector=0&ui_stop=0&ui_animations=0"
        />
      </div>

      {/* Title Overlay */}
      <div className="hero-overlay">
        <div className="hero-content">
          <h1 className="hero-title">SATURN</h1>
          <p className="hero-subtitle">The Ringed Giant</p>
        </div>
      </div>

      {/* Bottom gradient fade for transition */}
      <div className="hero-fade" />
    </section>
  );
};

export default SaturnHeroEmbed;
