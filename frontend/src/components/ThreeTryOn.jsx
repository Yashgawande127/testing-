import React, { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Environment } from "@react-three/drei";
import * as THREE from "three";

function PhoneAndDress() {
  const groupRef = useRef();

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (groupRef.current) {
      groupRef.current.rotation.y = -0.25 + Math.sin(t * 0.5) * 0.15;
      groupRef.current.rotation.x = 0.1 + Math.cos(t * 0.4) * 0.08;
    }
  });

  return (
    <group ref={groupRef} position={[0, -0.1, 0]}>
      {/* 3D Glass Phone Outer Frame */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[1.3, 2.3, 0.12]} />
        <meshPhysicalMaterial
          color="#222225"
          metalness={0.9}
          roughness={0.1}
          clearcoat={1}
          clearcoatRoughness={0.1}
        />
      </mesh>

      {/* Glass Screen Display Panel */}
      <mesh position={[0, 0, 0.065]}>
        <planeGeometry args={[1.2, 2.18]} />
        <meshPhysicalMaterial
          color="#15151b"
          transparent
          opacity={0.85}
          roughness={0.05}
          transmission={0.3}
        />
      </mesh>

      {/* Screen Glowing Arch Border */}
      <mesh position={[0, 0.05, 0.07]}>
        <ringGeometry args={[0.5, 0.52, 32, 1, 0, Math.PI]} />
        <meshBasicMaterial color="#dfc59a" side={THREE.DoubleSide} transparent opacity={0.6} />
      </mesh>

      {/* Glowing 3D Dress Wireframe inside Phone */}
      <group position={[0, -0.15, 0.1]}>
        {/* Dress Torso Wireframe */}
        <mesh position={[0, 0.35, 0]}>
          <cylinderGeometry args={[0.22, 0.18, 0.4, 16]} />
          <meshStandardMaterial
            color="#dfc59a"
            wireframe
            emissive="#c5a46d"
            emissiveIntensity={1.5}
          />
        </mesh>
        {/* Dress Skirt Flared Wireframe */}
        <mesh position={[0, -0.2, 0]}>
          <coneGeometry args={[0.42, 0.7, 16, 8, true]} />
          <meshStandardMaterial
            color="#efe8de"
            wireframe
            emissive="#dfc59a"
            emissiveIntensity={1.2}
          />
        </mesh>
        {/* Sparkle Nodes */}
        <mesh position={[0, 0.6, 0]}>
          <octahedronGeometry args={[0.06]} />
          <meshStandardMaterial color="#ffffff" emissive="#ffffff" emissiveIntensity={3} />
        </mesh>
      </group>
    </group>
  );
}

export default function ThreeTryOn() {
  return (
    <div style={{ width: "100%", height: "100%", position: "relative" }}>
      <Canvas camera={{ position: [0, 0, 3.8], fov: 40 }} gl={{ antialias: true, alpha: true }}>
        <ambientLight intensity={1.5} />
        <directionalLight position={[4, 5, 4]} intensity={2} />
        <directionalLight position={[-3, -2, -2]} intensity={0.6} color="#d4af37" />
        <Float speed={1.8} rotationIntensity={0.15} floatIntensity={0.25}>
          <PhoneAndDress />
        </Float>
        <Environment preset="studio" />
      </Canvas>
    </div>
  );
}
