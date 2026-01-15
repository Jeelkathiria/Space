import React from 'react';
import { Html } from '@react-three/drei';

/**
 * PlanetLabel Component
 * Displays planet name as HTML overlay in 3D space
 */
const PlanetLabel = ({ planetName, position, visible = true }) => {
  if (!visible) return null;

  return (
    <Html
      position={position}
      center
      distanceFactor={15}
      style={{
        pointerEvents: 'none',
        userSelect: 'none',
        transition: 'opacity 0.3s ease',
      }}
    >
      <div style={styles.labelContainer}>
        <div style={styles.labelText}>
          {planetName}
        </div>
        <div style={styles.labelPointer}></div>
      </div>
    </Html>
  );
};

const styles = {
  labelContainer: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '4px',
    animation: 'fadeIn 0.5s ease-in-out',
  },
  labelText: {
    padding: '6px 12px',
    background: 'rgba(0, 0, 0, 0.7)',
    backdropFilter: 'blur(10px)',
    border: '1px solid rgba(255, 255, 255, 0.3)',
    borderRadius: '12px',
    color: '#ffffff',
    fontSize: '14px',
    fontWeight: '600',
    fontFamily: "'Inter', -apple-system, sans-serif",
    whiteSpace: 'nowrap',
    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.5)',
    textShadow: '0 1px 2px rgba(0, 0, 0, 0.8)',
    letterSpacing: '0.5px',
  },
  labelPointer: {
    width: '2px',
    height: '20px',
    background: 'linear-gradient(to bottom, rgba(255, 255, 255, 0.6), rgba(255, 255, 255, 0))',
  },
};

export default PlanetLabel;
