import React, { useRef } from 'react';
import { OrbitControls } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';

/**
 * CameraController Component
 * Manages orbit controls with proper constraints for the solar system view
 * Allows rotation, zoom, and panning with limits
 */
const CameraController = ({ enableRotate = true, enableZoom = true, enablePan = true }) => {
  const controlsRef = useRef();

  // Optional: Smooth camera movements
  useFrame(() => {
    if (controlsRef.current) {
      controlsRef.current.update();
    }
  });

  return (
    <OrbitControls
      ref={controlsRef}
      // Enable/disable controls
      enableRotate={enableRotate}
      enableZoom={enableZoom}
      enablePan={enablePan}
      
      // Zoom constraints
      minDistance={5}        // Minimum zoom distance
      maxDistance={100}      // Maximum zoom distance
      
      // Rotation constraints (vertical limits)
      minPolarAngle={Math.PI * 0.1}  // Don't go below the solar system
      maxPolarAngle={Math.PI * 0.9}  // Don't go above the solar system
      
      // Rotation speed
      rotateSpeed={0.5}
      
      // Zoom speed
      zoomSpeed={0.8}
      
      // Pan speed
      panSpeed={0.5}
      
      // Damping for smooth movement
      enableDamping={true}
      dampingFactor={0.05}
      
      // Target point (center of solar system)
      target={[0, 0, 0]}
      
      // Mouse buttons
      mouseButtons={{
        LEFT: 0,   // Rotate
        MIDDLE: 1, // Zoom
        RIGHT: 2,  // Pan
      }}
    />
  );
};

export default CameraController;
