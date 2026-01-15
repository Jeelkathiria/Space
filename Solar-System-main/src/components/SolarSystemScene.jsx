import React, { useEffect, useRef, useMemo, useState } from 'react';
import { useGLTF, useAnimations } from '@react-three/drei';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import CameraController from './CameraController';
import PlanetLabel from './PlanetLabel';
import { useCameraAnimation, useRaycaster, useDoubleClick } from '../hooks/useCameraAnimation';
import { getPlanetData, isPlanet } from '../data/planetData';

/**
 * SolarSystemScene Component
 * Loads and renders the solar system 3D model with animations and lighting
 * Supports planet selection via double-click
 */
const SolarSystemScene = ({ onPlanetSelect, selectedPlanet, onResetView }) => {
  const modelRef = useRef();
  const [hoveredPlanet, setHoveredPlanet] = useState(null);
  const [clickableObjects, setClickableObjects] = useState([]);
  const [planetPositions, setPlanetPositions] = useState({});
  const { camera, gl } = useThree();
  
  // Load the GLTF model
  const { scene, animations } = useGLTF('/solar_system_animation.glb');
  
  // Setup animations
  const { actions, mixer } = useAnimations(animations, modelRef);
  
  // Camera animation hook
  const { animateTo, resetCamera, isAnimating } = useCameraAnimation();
  
  // Raycaster for click detection
  const { cast } = useRaycaster(clickableObjects, camera, gl.domElement);

  // Expose resetCamera function to parent
  useEffect(() => {
    if (onResetView) {
      onResetView(resetCamera);
    }
  }, [onResetView, resetCamera]);

  // Auto-play all animations on mount
  useEffect(() => {
    if (actions) {
      Object.keys(actions).forEach((key) => {
        const action = actions[key];
        if (action) {
          action.reset();
          action.play();
          action.setLoop(THREE.LoopRepeat, Infinity);
        }
      });
    }
    
    // Cleanup on unmount
    return () => {
      if (mixer) {
        mixer.stopAllAction();
      }
    };
  }, [actions, mixer]);

  // Configure model properties (shadows, materials) and collect clickable objects
  useEffect(() => {
    if (scene) {
      const objects = [];
      const positions = {};
      
      scene.traverse((child) => {
        if (child.isMesh) {
          // Enable shadows
          child.castShadow = true;
          child.receiveShadow = true;
          
          // Ensure materials render correctly
          if (child.material) {
            child.material.needsUpdate = true;
          }
          
          // Check if this mesh represents a planet
          if (child.name && isPlanet(child.name)) {
            objects.push(child);
            // Store original material for hover effect
            child.userData.originalEmissive = child.material.emissive ? child.material.emissive.clone() : new THREE.Color(0x000000);
            child.userData.originalEmissiveIntensity = child.material.emissiveIntensity || 0;
            
            // Get planet world position for label
            const worldPos = new THREE.Vector3();
            child.getWorldPosition(worldPos);
            
            // Store position with offset for label (above planet)
            positions[child.name.toLowerCase()] = [
              worldPos.x,
              worldPos.y + 2, // Offset above planet
              worldPos.z
            ];
          }
        }
      });
      
      setClickableObjects(objects);
      setPlanetPositions(positions);
    }
  }, [scene]);

  // Optional: Rotate the entire solar system slowly for visual effect
  useFrame((state, delta) => {
    if (modelRef.current) {
      // Subtle rotation for dynamic feel
      // modelRef.current.rotation.y += delta * 0.01;
    }
    
    // Update hover effect
    if (hoveredPlanet && hoveredPlanet.material) {
      const planetData = getPlanetData(hoveredPlanet.name);
      if (planetData && planetData.color) {
        hoveredPlanet.material.emissive = new THREE.Color(planetData.color);
        hoveredPlanet.material.emissiveIntensity = 0.3 + Math.sin(state.clock.elapsedTime * 3) * 0.1;
      }
    }
  });
  
  // Handle mouse move for hover effects
  const handlePointerMove = (event) => {
    const intersects = cast(event);
    
    if (intersects.length > 0) {
      const object = intersects[0].object;
      
      if (object !== hoveredPlanet) {
        // Reset previous hovered planet
        if (hoveredPlanet && hoveredPlanet.material) {
          hoveredPlanet.material.emissive = hoveredPlanet.userData.originalEmissive;
          hoveredPlanet.material.emissiveIntensity = hoveredPlanet.userData.originalEmissiveIntensity;
        }
        
        // Set new hovered planet
        if (isPlanet(object.name)) {
          setHoveredPlanet(object);
          gl.domElement.style.cursor = 'pointer';
        }
      }
    } else {
      // No intersection, reset
      if (hoveredPlanet && hoveredPlanet.material) {
        hoveredPlanet.material.emissive = hoveredPlanet.userData.originalEmissive;
        hoveredPlanet.material.emissiveIntensity = hoveredPlanet.userData.originalEmissiveIntensity;
      }
      setHoveredPlanet(null);
      gl.domElement.style.cursor = 'auto';
    }
  };
  
  // Handle double-click on planets
  const handleDoubleClick = useDoubleClick(
    (event) => {
      // Double click handler
      const intersects = cast(event);
      
      if (intersects.length > 0) {
        const clickedObject = intersects[0].object;
        
        if (isPlanet(clickedObject.name)) {
          const planetData = getPlanetData(clickedObject.name);
          
          if (planetData) {
            // Get planet's world position
            const planetPosition = new THREE.Vector3();
            clickedObject.getWorldPosition(planetPosition);
            
            // Calculate camera position relative to planet
            const cameraOffset = new THREE.Vector3(
              planetData.cameraPosition[0],
              planetData.cameraPosition[1],
              planetData.cameraPosition[2]
            );
            
            const targetCameraPos = planetPosition.clone().add(cameraOffset);
            
            // Animate camera to planet
            animateTo(targetCameraPos, planetPosition, 2000);
            
            // Notify parent component
            if (onPlanetSelect) {
              onPlanetSelect(planetData);
            }
          }
        }
      }
    },
    null, // Single click handler (none for now)
    300 // Double-click delay
  );
  
  // Reset hover when planet is deselected
  useEffect(() => {
    if (!selectedPlanet && hoveredPlanet && hoveredPlanet.material) {
      hoveredPlanet.material.emissive = hoveredPlanet.userData.originalEmissive;
      hoveredPlanet.material.emissiveIntensity = hoveredPlanet.userData.originalEmissiveIntensity;
      setHoveredPlanet(null);
    }
  }, [selectedPlanet]);
  
  // Add event listeners
  useEffect(() => {
    const element = gl.domElement;
    
    element.addEventListener('pointermove', handlePointerMove);
    element.addEventListener('click', handleDoubleClick);
    
    return () => {
      element.removeEventListener('pointermove', handlePointerMove);
      element.removeEventListener('click', handleDoubleClick);
    };
  }, [clickableObjects, hoveredPlanet, gl.domElement]);

  return (
    <>
      {/* Camera Controls */}
      <CameraController 
        enableRotate={true}
        enableZoom={true}
        enablePan={true}
      />

      {/* Lighting Setup */}
      <Lighting />

      {/* Solar System Model */}
      <primitive 
        ref={modelRef}
        object={scene} 
        scale={1}           // Adjust scale as needed
        position={[0, 0, 0]} // Center the model
      />

      {/* Planet Labels */}
      {Object.entries(planetPositions).map(([planetName, position]) => {
        const planetData = getPlanetData(planetName);
        if (!planetData) return null;
        
        // Hide label if planet is selected (focused)
        const isSelected = selectedPlanet?.name.toLowerCase() === planetName.toLowerCase();
        
        return (
          <PlanetLabel
            key={planetName}
            planetName={planetData.name}
            position={position}
            visible={!isSelected}
          />
        );
      })}

      {/* Background Stars/Space */}
      <Stars />
    </>
  );
};

/**
 * Lighting Component
 * Provides realistic lighting for space environment
 */
const Lighting = () => {
  return (
    <>
      {/* Ambient Light - Soft overall illumination */}
      <ambientLight intensity={0.3} />

      {/* Directional Light - Main sun light */}
      <directionalLight
        position={[10, 10, 5]}
        intensity={2}
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-far={50}
        shadow-camera-left={-10}
        shadow-camera-right={10}
        shadow-camera-top={10}
        shadow-camera-bottom={-10}
      />

      {/* Point Light - Additional sun glow */}
      <pointLight 
        position={[0, 0, 0]} 
        intensity={1.5} 
        color="#FDB813"
        distance={50}
        decay={2}
      />

      {/* Hemisphere Light - Sky/ground color variation */}
      <hemisphereLight
        skyColor="#ffffff"
        groundColor="#080820"
        intensity={0.2}
      />

      {/* Spotlight for dramatic effect (optional) */}
      <spotLight
        position={[15, 20, 10]}
        angle={0.3}
        penumbra={1}
        intensity={0.5}
        castShadow
      />
    </>
  );
};

/**
 * Stars Component
 * Creates a starfield background
 */
const Stars = () => {
  const starsRef = useRef();

  // Generate star positions
  const starPositions = useMemo(() => {
    const positions = new Float32Array(5000 * 3);
    for (let i = 0; i < 5000; i++) {
      const radius = 100 + Math.random() * 100;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      
      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = radius * Math.cos(phi);
    }
    return positions;
  }, []);

  // Animate stars (subtle twinkle)
  useFrame((state) => {
    if (starsRef.current) {
      starsRef.current.rotation.y = state.clock.elapsedTime * 0.01;
    }
  });

  return (
    <points ref={starsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={starPositions.length / 3}
          array={starPositions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.15}
        color="#ffffff"
        sizeAttenuation={true}
        transparent={true}
        opacity={0.8}
      />
    </points>
  );
};

// Preload the model for better performance
useGLTF.preload('/solar_system_animation.glb');

export default SolarSystemScene;
