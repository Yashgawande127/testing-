import React, { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Environment } from "@react-three/drei";
import * as THREE from "three";

function LayeredArchesSculpture() {
  const groupRef = useRef();

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(t * 0.35) * 0.25;
    }
  });

  return (
    <group ref={groupRef} position={[0, -0.2, 0]}>
      {/* Dark Circular Base */}
      <mesh position={[0, -0.9, 0]}>
        <cylinderGeometry args={[1.0, 1.1, 0.2, 32]} />
        <meshStandardMaterial color="#1f1e1b" roughness={0.3} metalness={0.8} />
      </mesh>

      {/* Back Outer Metallic Arch Fan */}
      <mesh position={[0, 0, -0.2]}>
        <ringGeometry args={[0.6, 1.1, 32, 1, 0, Math.PI]} />
        <meshStandardMaterial
          color="#d4af37"
          metalness={0.9}
          roughness={0.15}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Middle Frosted Glass Layer Arch */}
      <mesh position={[0, 0.05, 0]}>
        <ringGeometry args={[0.45, 0.85, 32, 1, 0, Math.PI]} />
        <meshPhysicalMaterial
          color="#fff8f0"
          transparent
          opacity={0.7}
          roughness={0.1}
          transmission={0.8}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Front Glowing Gold Arch Rim */}
      <mesh position={[0, 0.1, 0.2]}>
        <torusGeometry args={[0.55, 0.06, 16, 64, Math.PI]} />
        <meshStandardMaterial
          color="#f4e09f"
          emissive="#ffd59e"
          emissiveIntensity={1.2}
          metalness={0.9}
          roughness={0.1}
        />
      </mesh>
    </group>
  );
}

export default function ThreeCurated() {
  return (
    <div style={{ width: "100%", height: "100%", position: "relative" }}>
      <Canvas camera={{ position: [0, 0, 3.5], fov: 40 }} gl={{ antialias: true, alpha: true }}>
        <ambientLight intensity={1.5} />
        <directionalLight position={[3, 5, 4]} intensity={2} />
        <directionalLight position={[-3, -2, -2]} intensity={0.5} color="#ffd700" />
        <Float speed={1.8} rotationIntensity={0.15} floatIntensity={0.25}>
          <LayeredArchesSculpture />
        </Float>
        <Environment preset="city" />
      </Canvas>
    </div>
  );
}
