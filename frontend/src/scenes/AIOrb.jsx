"use client";

import { Float, MeshTransmissionMaterial } from "@react-three/drei";

import { useFrame } from "@react-three/fiber";

import { useRef } from "react";

import * as THREE from "three";

export default function AIOrb({ mouse }) {
  const group = useRef();

  const sphere = useRef();

  const ring1 = useRef();
  const ring2 = useRef();
  const ring3 = useRef();
  const ring4 = useRef();

  useFrame((state) => {
    const t = state.clock.elapsedTime;

    if (group.current) {
      group.current.rotation.y += 0.002;

      group.current.position.x = THREE.MathUtils.lerp(
        group.current.position.x,
        mouse.x * 0.5,
        0.03,
      );

      group.current.position.y = THREE.MathUtils.lerp(
        group.current.position.y,
        mouse.y * 0.35,
        0.03,
      );
    }

    if (sphere.current) {
      sphere.current.rotation.y += 0.0015;
    }

    if (ring1.current) {
      ring1.current.rotation.x += 0.004;
      ring1.current.rotation.y += 0.002;
    }

    if (ring2.current) {
      ring2.current.rotation.z -= 0.005;
    }

    if (ring3.current) {
      ring3.current.rotation.x -= 0.004;
    }

    if (ring4.current) {
      ring4.current.rotation.y += 0.006;
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.4} floatIntensity={1.5}>
      <group ref={group}>
        {/* MAIN ENERGY SPHERE */}

        <mesh ref={sphere}>
          <sphereGeometry args={[2.8, 64, 64]} />

          <MeshTransmissionMaterial
            color="#b9ffff"
            transparent
            opacity={0.12}
            roughness={0}
            metalness={0.1}
            transmission={1}
            thickness={1}
            clearcoat={1}
            emissive="#67e8f9"
            emissiveIntensity={0.5}
          />
        </mesh>

        {/* CENTER CORE */}

        <mesh>
          <torusGeometry args={[0.9, 0.08, 32, 200]} />

          <meshBasicMaterial color="#c084fc" />
        </mesh>

        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[1.25, 0.06, 32, 200]} />

          <meshBasicMaterial color="#ffffff" />
        </mesh>

        {/* OUTER HOLOGRAPHIC RINGS */}

        <mesh ref={ring1} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[3.4, 0.08, 32, 300]} />

          <meshStandardMaterial
            color="#d8b4fe"
            emissive="#d8b4fe"
            emissiveIntensity={4}
          />
        </mesh>

        <mesh ref={ring2} rotation={[0, 0, Math.PI / 4]}>
          <torusGeometry args={[3.9, 0.06, 32, 300]} />

          <meshStandardMaterial
            color="#a7f3d0"
            emissive="#a7f3d0"
            emissiveIntensity={3}
            transparent
            opacity={0.9}
          />
        </mesh>

        <mesh ref={ring3} rotation={[Math.PI / 3, 0, 0]}>
          <torusGeometry args={[4.3, 0.03, 32, 300]} />

          <meshBasicMaterial color="#ffffff" transparent opacity={0.5} />
        </mesh>

        <mesh ref={ring4} rotation={[0, Math.PI / 2, 0]}>
          <torusGeometry args={[3.1, 0.04, 32, 300]} />

          <meshStandardMaterial
            color="#67e8f9"
            emissive="#67e8f9"
            emissiveIntensity={5}
          />
        </mesh>
      </group>
    </Float>
  );
}
