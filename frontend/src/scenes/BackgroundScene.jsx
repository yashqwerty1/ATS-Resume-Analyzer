"use client";

import { Canvas } from "@react-three/fiber";

import { Stars, Sparkles } from "@react-three/drei";

export default function BackgroundScene() {
  return (
    <div className="fixed inset-0 -z-10">
      <Canvas
        camera={{ position: [0, 0, 8], fov: 50 }}
        dpr={[1.5, 2.5]}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
        }}
      >
        {/* BACKGROUND */}

        <color attach="background" args={["#040816"]} />

        <fog attach="fog" args={["#040816", 10, 30]} />

        {/* LIGHTING */}

        <ambientLight intensity={0.45} />

        <directionalLight
          position={[0, 0, 5]}
          intensity={1.5}
          color="#ffffff"
        />

        <pointLight position={[5, 5, 5]} intensity={10} color="#00E5FF" />

        <pointLight position={[-5, -5, 5]} intensity={8} color="#7C3AED" />

        <pointLight position={[0, -3, 2]} intensity={4} color="#67E8F9" />

        {/* STARS */}

        <Stars
          radius={100}
          depth={60}
          count={5000}
          factor={3.5}
          saturation={0}
          fade
          speed={0.35}
        />

        {/* PARTICLES */}

        <Sparkles
          count={90}
          scale={[14, 14, 14]}
          size={2}
          speed={0.15}
          opacity={0.45}
          color="#67E8F9"
        />
      </Canvas>
    </div>
  );
}
