"use client";

import { useMemo, useRef } from "react";

import { useFrame } from "@react-three/fiber";

import * as THREE from "three";

export default function FloatingDust() {

  const points = useRef();

  // =====================================================
  // DETERMINISTIC PARTICLES
  // =====================================================

  const particles = useMemo(() => {

    const count = 2500;

    const positions = new Float32Array(
      count * 3
    );

    for (let i = 0; i < count; i++) {

      // Deterministic pseudo-random generation

      const x =
        Math.sin(i * 12.9898) *
        43758.5453;

      const y =
        Math.sin(i * 78.233) *
        12345.6789;

      const z =
        Math.sin(i * 45.164) *
        98765.4321;

      positions[i * 3] =
        (x - Math.floor(x) - 0.5) * 40;

      positions[i * 3 + 1] =
        (y - Math.floor(y) - 0.5) * 40;

      positions[i * 3 + 2] =
        (z - Math.floor(z) - 0.5) * 40;

    }

    return positions;

  }, []);

  // =====================================================
  // ANIMATION
  // =====================================================

  useFrame((state) => {

    const time =
      state.clock.getElapsedTime();

    if (points.current) {

      points.current.rotation.y =
        time * 0.01;

      points.current.rotation.x =
        Math.sin(time * 0.03) * 0.05;

    }

  });

  return (

    <points ref={points}>

      <bufferGeometry>

        <bufferAttribute
          attach="attributes-position"
          count={particles.length / 3}
          array={particles}
          itemSize={3}
        />

      </bufferGeometry>

      <pointsMaterial
        size={0.03}
        color="#8BE9FD"
        transparent
        opacity={0.8}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />

    </points>

  );
}