import React from 'react';

/**
 * SaturnTransition Component
 * 
 * Transition section between Sketchfab iframe and Three.js scene.
 * Critical for making the hybrid feel intentional, not jarring.
 * 
 * Features:
 * - Dark gradient background
 * - Scroll indicator animation
 * - Subtle text prompt
 * - Visual bridge between sections
 */
const SaturnTransition = () => {
  return (
    <section className="saturn-transition">
      <div className="transition-content">
        <div className="scroll-indicator">
          <div className="scroll-line" />
          <div className="scroll-dot" />
        </div>
        <p className="transition-text">Scroll to explore Saturn</p>
      </div>
    </section>
  );
};

export default SaturnTransition;
