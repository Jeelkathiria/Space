import React from 'react';

/**
 * Saturn Lighting Setup - Softer, Cinematic
 * 
 * This lighting is intentionally SOFTER than Sketchfab.
 * Goal: Emphasize depth and atmosphere, not realism.
 * 
 * Strategy:
 * - Lower ambient for mystery
 * - Two-point directional lighting (key + fill)
 * - Subtle rim light for ring definition
 * - No harsh shadows
 */
const SaturnLights = () => {
  return (
    <>
      {/* Low ambient - creates depth and mystery */}
      <ambientLight intensity={0.4} />

      {/* Key light - Main directional (softer than Sketchfab) */}
      <directionalLight
        position={[8, 6, 4]}
        intensity={1.8}
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-far={50}
        shadow-camera-left={-10}
        shadow-camera-right={10}
        shadow-camera-top={10}
        shadow-camera-bottom={-10}
      />

      {/* Fill light - Opposite side, softer */}
      <directionalLight
        position={[-6, -3, -5]}
        intensity={0.8}
        color="#ffffff"
      />

      {/* Rim light - Subtle ring illumination */}
      <pointLight
        position={[0, 2, -8]}
        intensity={0.4}
        color="#4a6fa5"
      />
    </>
  );
};

export default SaturnLights;
