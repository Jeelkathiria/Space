import React from 'react';
import { Html, useProgress } from '@react-three/drei';

/**
 * Loader Component
 * Displays loading progress with percentage while assets are being loaded
 */
const Loader = () => {
  const { progress, active } = useProgress();

  return (
    <Html center>
      <div style={styles.container}>
        <div style={styles.spinner}></div>
        <p style={styles.text}>
          Loading Solar System
        </p>
        <p style={styles.percentage}>
          {progress.toFixed(0)}%
        </p>
      </div>
    </Html>
  );
};

const styles = {
  container: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '1rem',
    fontFamily: "'Inter', -apple-system, sans-serif",
    color: '#ffffff',
    textAlign: 'center',
  },
  spinner: {
    width: '50px',
    height: '50px',
    border: '3px solid rgba(255, 255, 255, 0.1)',
    borderTop: '3px solid #ffffff',
    borderRadius: '50%',
    animation: 'spin 1s linear infinite',
  },
  text: {
    fontSize: '1.2rem',
    fontWeight: '500',
    margin: '0',
    letterSpacing: '0.5px',
  },
  percentage: {
    fontSize: '2rem',
    fontWeight: '700',
    margin: '0',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    backgroundClip: 'text',
  }
};

// Add keyframe animation for spinner
const styleSheet = document.styleSheets[0];
const keyframes = `
  @keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
  }
`;

try {
  styleSheet.insertRule(keyframes, styleSheet.cssRules.length);
} catch (e) {
  // Keyframes already exist
}

export default Loader;
