import React from 'react';
import { Html, useProgress } from '@react-three/drei';
import './SaturnLoader.css';

/**
 * SaturnLoader Component
 * 
 * Displays loading progress while the Saturn GLTF model loads.
 * Shows percentage and provides visual feedback.
 * 
 * Uses @react-three/drei's useProgress hook to track loading state.
 */
const SaturnLoader = () => {
  const { progress, active } = useProgress();

  // Only show loader when actively loading
  if (!active) return null;

  return (
    <Html center>
      <div className="saturn-loader">
        <div className="loader-ring"></div>
        <div className="loader-content">
          <h2 className="loader-title">Loading Saturn</h2>
          <div className="loader-bar-container">
            <div 
              className="loader-bar"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
          <p className="loader-percentage">{progress.toFixed(0)}%</p>
        </div>
      </div>
    </Html>
  );
};

export default SaturnLoader;
