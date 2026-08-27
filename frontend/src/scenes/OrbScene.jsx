"use client";

import { Canvas, useFrame } from "@react-three/fiber";

import { Float, OrbitControls } from "@react-three/drei";

import { EffectComposer, Bloom } from "@react-three/postprocessing";

import { useRef } from "react";

function Orb() {
  const group = useRef();

  const ring1 = useRef();

  const ring2 = useRef();

  const ring3 = useRef();

  const ring4 = useRef();

  useFrame((state) => {
    const t = state.clock.elapsedTime;

    if (group.current) {
      group.current.rotation.y = t * 0.28;
    }

    if (ring1.current) {
      ring1.current.rotation.y += 0.01;
    }

    if (ring2.current) {
      ring2.current.rotation.x -= 0.008;
    }

    if (ring3.current) {
      ring3.current.rotation.z += 0.009;
    }

    if (ring4.current) {
      ring4.current.rotation.y -= 0.007;
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.18} floatIntensity={0.45}>
      <group ref={group} scale={1.15}>
        {/* MAIN GLASS ORB */}

        <mesh>
          <sphereGeometry args={[1.55, 256, 256]} />

          <meshPhysicalMaterial
            color="#dffcff"
            transparent
            opacity={0.16}
            roughness={0.02}
            metalness={0}
            transmission={0.92}
            thickness={0.2}
            ior={1.08}
            clearcoat={1}
            clearcoatRoughness={0}
          />
        </mesh>

        {/* SOFT OUTER GLOW */}

        <mesh>
          <sphereGeometry args={[1.48, 128, 128]} />

          <meshBasicMaterial color="#67E8F9" transparent opacity={0.035} />
        </mesh>

        {/* CENTER CORE */}

        <mesh position={[0, 0, 0]}>
          <sphereGeometry args={[0.28, 128, 128]} />

          <meshStandardMaterial
            color="#67E8F9"
            emissive="#67E8F9"
            emissiveIntensity={1.5}
            toneMapped={false}
          />
        </mesh>

        {/* INNER ATOM RING */}

        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.72, 0.012, 64, 300]} />

          <meshStandardMaterial
            color="#67E8F9"
            emissive="#67E8F9"
            emissiveIntensity={0.4}
            transparent
            opacity={0.7}
          />
        </mesh>

        {/* OUTER RING 1 */}

        <mesh ref={ring1} rotation={[0.6, 0, 0]}>
          <torusGeometry args={[2.05, 0.01, 64, 420]} />

          <meshStandardMaterial
            color="#ffffff"
            emissive="#ffffff"
            emissiveIntensity={0.22}
            transparent
            opacity={0.42}
          />
        </mesh>

        {/* OUTER RING 2 */}

        <mesh ref={ring2} rotation={[Math.PI / 2, 0, 0.4]}>
          <torusGeometry args={[2.05, 0.01, 64, 420]} />

          <meshStandardMaterial
            color="#67E8F9"
            emissive="#67E8F9"
            emissiveIntensity={0.28}
            transparent
            opacity={0.42}
          />
        </mesh>

        {/* OUTER RING 3 */}

        <mesh ref={ring3} rotation={[0.4, 1, 0]}>
          <torusGeometry args={[2.05, 0.009, 64, 420]} />

          <meshStandardMaterial
            color="#c084fc"
            emissive="#c084fc"
            emissiveIntensity={0.18}
            transparent
            opacity={0.32}
          />
        </mesh>

        {/* OUTER RING 4 */}

        <mesh ref={ring4} rotation={[1, 0.4, 0]}>
          <torusGeometry args={[2.05, 0.009, 64, 420]} />

          <meshStandardMaterial
            color="#ffffff"
            emissive="#ffffff"
            emissiveIntensity={0.14}
            transparent
            opacity={0.24}
          />
        </mesh>

        {/* PARTICLES */}

        <mesh position={[1, -0.9, 0.1]}>
          <sphereGeometry args={[0.02, 32, 32]} />
          <meshBasicMaterial color="#ffffff" />
        </mesh>

        <mesh position={[-0.8, 0.5, 0.2]}>
          <sphereGeometry args={[0.015, 32, 32]} />
          <meshBasicMaterial color="#67E8F9" />
        </mesh>

        <mesh position={[0.9, 0.3, 0.4]}>
          <sphereGeometry args={[0.012, 32, 32]} />
          <meshBasicMaterial color="#c084fc" />
        </mesh>
      </group>
    </Float>
  );
}

export default function OrbScene() {
  return (
    <div className="relative flex h-[560px] w-[560px] items-center justify-center overflow-visible">
      <Canvas
        camera={{ position: [0, 0, 8], fov: 48 }}
        dpr={[1, 1.5]}
        frameloop="always"
        shadows={false}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
        }}
        style={{
          width: "100%",
          height: "100%",
          background: "transparent",
          overflow: "visible",
        }}
      >
        {/* LIGHTS */}

        <ambientLight intensity={0.08} />

        <directionalLight
          position={[0, 0, 5]}
          intensity={0.8}
          color="#ffffff"
        />

        <pointLight position={[4, 0, 3]} intensity={1.4} color="#67E8F9" />

        <pointLight position={[-4, 0, 3]} intensity={1} color="#c084fc" />

        <pointLight position={[0, -3, 2]} intensity={0.5} color="#ffffff" />

        {/* ORB */}

        <Orb />

        {/* CONTROLS */}

        <OrbitControls
          enableZoom={false}
          enablePan={false}
          autoRotate
          autoRotateSpeed={1.2}
        />

        {/* BLOOM */}

        <EffectComposer>
          <Bloom intensity={0.05} luminanceThreshold={0.9} mipmapBlur />
        </EffectComposer>
      </Canvas>
    </div>
  );
}
