import React, { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Environment } from "@react-three/drei";

function CrystalGem() {
  const crystalRef = useRef();

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (crystalRef.current) {
      crystalRef.current.rotation.y = t * 0.6;
      crystalRef.current.rotation.x = Math.sin(t * 0.4) * 0.2;
    }
  });

  return (
    <group position={[0, -0.1, 0]}>
      {/* Dark Metallic Pedestal Stand */}
      <mesh position={[0, -0.75, 0]}>
        <cylinderGeometry args={[0.5, 0.55, 0.15, 32]} />
        <meshStandardMaterial color="#2b2622" roughness={0.2} metalness={0.9} />
      </mesh>
      <mesh position={[0, -0.65, 0]}>
        <cylinderGeometry args={[0.35, 0.4, 0.08, 32]} />
        <meshStandardMaterial color="#d4af37" roughness={0.15} metalness={0.95} />
      </mesh>

      {/* Faceted Crystal Diamond / Prism Mesh */}
      <mesh ref={crystalRef} position={[0, 0.05, 0]}>
        <octahedronGeometry args={[0.65, 0]} />
        <meshPhysicalMaterial
          color="#ffffff"
          emissive="#ffd79e"
          emissiveIntensity={0.6}
          transparent
          opacity={0.85}
          roughness={0.05}
          transmission={0.9}
          ior={2.4}
          thickness={1.2}
          clearcoat={1}
        />
      </mesh>

      {/* Internal Sparkle Core */}
      <mesh position={[0, 0.05, 0]}>
        <icosahedronGeometry args={[0.2, 0]} />
        <meshBasicMaterial color="#ffffff" transparent opacity={0.9} />
      </mesh>
    </group>
  );
}

export default function ThreeCrystal() {
  return (
    <div style={{ width: "100%", height: "100%", position: "relative" }}>
      <Canvas camera={{ position: [0, 0, 2.8], fov: 40 }} gl={{ antialias: true, alpha: true }}>
        <ambientLight intensity={1.5} />
        <directionalLight position={[3, 5, 4]} intensity={2.5} />
        <directionalLight position={[-3, -2, -2]} intensity={0.8} color="#d4af37" />
        <Float speed={2} rotationIntensity={0.2} floatIntensity={0.3}>
          <CrystalGem />
        </Float>
        <Environment preset="studio" />
      </Canvas>
    </div>
  );
}
