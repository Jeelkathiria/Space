import React, { Suspense, useRef, useEffect } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls, Center, Environment } from '@react-three/drei';
import * as THREE from 'three';
import SaturnModel from './SaturnModel';
import SaturnLights from './SaturnLights';
import SaturnLoader from './SaturnLoader';

/**
 * ScrollCamera Component
 * 
 * Handles scroll-based camera movement for cinematic storytelling.
 * Camera starts far and moves closer as user scrolls.
 */
const ScrollCamera = () => {
  const { camera } = useThree();
  const controlsRef = useRef();

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const scrollPercent = (scrollTop / docHeight) * 100;

      // Only apply camera movement in Three.js section (after 25%)
      if (scrollPercent > 25) {
        // Normalize scroll for Three.js section (25% - 100% becomes 0 - 1)
        const normalized = (scrollPercent - 25) / 75;
        
        // Camera starts far [0, 3, 10] and moves to [0, 2, 5]
        const startPos = new THREE.Vector3(0, 3, 10);
        const endPos = new THREE.Vector3(0, 2, 5);
        
        camera.position.lerpVectors(startPos, endPos, normalized);
        
        // Orbit controls become more restrictive as we get closer
        if (controlsRef.current) {
          controlsRef.current.minDistance = 3 + (1 - normalized) * 4; // 7 -> 3
          controlsRef.current.maxDistance = 12 + (1 - normalized) * 6; // 18 -> 12
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Initial position

    return () => window.removeEventListener('scroll', handleScroll);
  }, [camera]);

  return (
    <OrbitControls
      ref={controlsRef}
      enableRotate={true}
      enableZoom={true}
      enablePan={false}
      minDistance={3}
      maxDistance={12}
      enableDamping={true}
      dampingFactor={0.05}
      rotateSpeed={0.3}
      zoomSpeed={0.5}
    />
  );
};

/**
 * Saturn 3D Scene Component - Custom Three.js Experience
 * 
 * Features:
 * - Scroll-driven camera animation
 * - Softer lighting than Sketchfab
 * - Slow Saturn rotation
 * - Controlled interactions
 * - Environment lighting
 * 
 * This scene focuses on depth and cinematic feel,
 * not trying to replicate Sketchfab's visual fidelity.
 */
const SaturnScene = () => {
  return (
    <Canvas
      shadows
      dpr={[1, 2]}
      gl={{
        antialias: true,
        alpha: false,
        powerPreference: 'high-performance',
        physicallyCorrectLights: true,
        outputColorSpace: THREE.SRGBColorSpace,
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.0, // Slightly lower for softer look
      }}
      camera={{
        position: [0, 3, 10],  // Start farther away
        fov: 45,
        near: 0.1,
        far: 1000
      }}
    >
      {/* Deep space background */}
      <color attach="background" args={['#020409']} />

      {/* Subtle environment lighting */}
      <Environment preset="night" environmentIntensity={0.3} />

      {/* Custom lighting */}
      <SaturnLights />

      {/* Scroll-based camera controls */}
      <ScrollCamera />

      {/* Saturn Model */}
      <Suspense fallback={<SaturnLoader />}>
        <Center>
          <SaturnModel />
        </Center>
      </Suspense>
    </Canvas>
  );
};

export default SaturnScene;
