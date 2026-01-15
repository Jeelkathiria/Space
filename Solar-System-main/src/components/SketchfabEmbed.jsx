import React from 'react';

/**
 * SketchfabEmbed Component
 * Embeds the Sketchfab Solar System model
 */
const SketchfabEmbed = () => {
  return (
    <div style={styles.embedWrapper}>
      <iframe
        title="Solar System animation"
        frameBorder="0"
        allowFullScreen
        mozallowfullscreen="true"
        webkitallowfullscreen="true"
        allow="autoplay; fullscreen; xr-spatial-tracking"
        xr-spatial-tracking="true"
        execution-while-out-of-viewport="true"
        execution-while-not-rendered="true"
        web-share="true"
        src="https://sketchfab.com/models/b7c69a6b655b47c99f871d5ec5aee854/embed?autostart=1&ui_theme=dark&ui_hint=0"
        style={styles.iframe}
      />
    </div>
  );
};

const styles = {
  embedWrapper: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    overflow: 'hidden',
  },
  iframe: {
    width: '100%',
    height: '100%',
    border: 'none',
  },
};

export default SketchfabEmbed;
