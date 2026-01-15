import { useRef, useState } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

/**
 * Custom hook for smooth camera animations
 * Handles camera transitions when focusing on planets
 */
export const useCameraAnimation = () => {
  const { camera, controls } = useThree();
  const [isAnimating, setIsAnimating] = useState(false);
  const animationRef = useRef({
    active: false,
    startPosition: new THREE.Vector3(),
    targetPosition: new THREE.Vector3(),
    startTarget: new THREE.Vector3(),
    targetTarget: new THREE.Vector3(),
    progress: 0,
    duration: 2000, // 2 seconds
  });

  /**
   * Animate camera to focus on a specific position
   * @param {THREE.Vector3} targetPos - Target camera position
   * @param {THREE.Vector3} lookAtPos - Point to look at (planet position)
   * @param {number} duration - Animation duration in ms
   */
  const animateTo = (targetPos, lookAtPos, duration = 2000) => {
    if (!camera || !controls) return;

    const anim = animationRef.current;
    
    // Store start positions
    anim.startPosition.copy(camera.position);
    anim.targetPosition.copy(targetPos);
    
    // Store control targets (what camera is looking at)
    if (controls.target) {
      anim.startTarget.copy(controls.target);
      anim.targetTarget.copy(lookAtPos);
    }
    
    anim.progress = 0;
    anim.duration = duration;
    anim.active = true;
    anim.startTime = Date.now();
    
    setIsAnimating(true);
  };

  /**
   * Reset camera to default position
   */
  const resetCamera = () => {
    const defaultPos = new THREE.Vector3(0, 5, 15);
    const defaultTarget = new THREE.Vector3(0, 0, 0);
    animateTo(defaultPos, defaultTarget, 1500);
  };

  // Update animation each frame
  useFrame(() => {
    const anim = animationRef.current;
    
    if (!anim.active || !camera || !controls) return;

    const elapsed = Date.now() - anim.startTime;
    const progress = Math.min(elapsed / anim.duration, 1);
    
    // Ease in-out cubic function for smooth animation
    const eased = progress < 0.5
      ? 4 * progress * progress * progress
      : 1 - Math.pow(-2 * progress + 2, 3) / 2;

    // Interpolate camera position
    camera.position.lerpVectors(
      anim.startPosition,
      anim.targetPosition,
      eased
    );

    // Interpolate control target (what camera looks at)
    if (controls.target) {
      controls.target.lerpVectors(
        anim.startTarget,
        anim.targetTarget,
        eased
      );
      controls.update();
    }

    // Check if animation is complete
    if (progress >= 1) {
      anim.active = false;
      setIsAnimating(false);
    }
  });

  return {
    animateTo,
    resetCamera,
    isAnimating,
  };
};

/**
 * Custom hook for raycasting and object picking
 * Detects clicks on 3D objects in the scene
 */
export const useRaycaster = (objects, camera, domElement) => {
  const raycaster = useRef(new THREE.Raycaster());
  const mouse = useRef(new THREE.Vector2());

  /**
   * Cast ray from mouse position and return intersected objects
   */
  const cast = (event) => {
    if (!domElement || !camera || !objects.length) return [];

    // Calculate mouse position in normalized device coordinates
    const rect = domElement.getBoundingClientRect();
    mouse.current.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    mouse.current.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;

    // Update raycaster
    raycaster.current.setFromCamera(mouse.current, camera);

    // Calculate intersections
    const intersects = raycaster.current.intersectObjects(objects, true);
    
    return intersects;
  };

  return { cast };
};

/**
 * Custom hook for double-click detection with timeout
 */
export const useDoubleClick = (onDoubleClick, onSingleClick, delay = 250) => {
  const clickTimeout = useRef(null);
  const clickCount = useRef(0);

  const handleClick = (event) => {
    clickCount.current += 1;

    if (clickCount.current === 1) {
      // Start timeout for single click
      clickTimeout.current = setTimeout(() => {
        if (clickCount.current === 1 && onSingleClick) {
          onSingleClick(event);
        }
        clickCount.current = 0;
      }, delay);
    } else if (clickCount.current === 2) {
      // Double click detected
      clearTimeout(clickTimeout.current);
      clickCount.current = 0;
      if (onDoubleClick) {
        onDoubleClick(event);
      }
    }
  };

  return handleClick;
};
