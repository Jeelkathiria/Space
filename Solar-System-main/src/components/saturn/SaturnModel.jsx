import { useGLTF } from "@react-three/drei";
import { useEffect, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

/**
 * Saturn 3D Model Component - Hybrid Custom Version
 * 
 * This version is for the Three.js scene (after Sketchfab hero).
 * Focus: Cinematic feel, slow rotation, depth over realism.
 * 
 * Features:
 * - Slow axial rotation
 * - Proper material setup (no overrides)
 * - Shadow casting
 * - Color space fixes
 */
export default function SaturnModel() {
  const { scene } = useGLTF("/solar_system_animation.glb");
  const groupRef = useRef();

  // 🔍 DEBUG: Log the scene structure
  useEffect(() => {
    console.log("🪐 SATURN SCENE LOADED:", scene);
    console.log("🪐 Scene children:", scene.children);
  }, [scene]);

  // Scale and position
  scene.scale.set(0.01, 0.01, 0.01);
  scene.position.set(0, -1, 0);
  scene.rotation.set(0, Math.PI, 0);

  // Fix materials (minimal intervention)
  scene.traverse((child) => {
    if (child.isMesh) {
      child.castShadow = true;
      child.receiveShadow = true;
      
      if (child.material) {
        // Only fix color space, don't override material type
        child.material.needsUpdate = true;
        child.material.side = THREE.DoubleSide;

        if (child.material.map) {
          child.material.map.colorSpace = THREE.SRGBColorSpace;
          child.material.map.needsUpdate = true;
        }

        // Subtle material adjustments
        if ("metalness" in child.material) {
          child.material.metalness = Math.min(child.material.metalness * 1.2, 1);
          child.material.roughness = Math.max(child.material.roughness * 0.9, 0);
        }
      }
    }
  });

  // Slow rotation animation
  useFrame((state, delta) => {
    if (groupRef.current) {
      // Very slow axial rotation (Saturn's day is ~10 hours)
      groupRef.current.rotation.y += delta * 0.05;
    }
  });

  return (
    <group ref={groupRef}>
      <primitive object={scene} />
    </group>
  );
}

// Preload the model
useGLTF.preload("/solar_system_animation.glb");
