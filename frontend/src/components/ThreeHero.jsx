import React, { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Float, ContactShadows, Environment } from "@react-three/drei";
import * as THREE from "three";

// ----------------------------------------------------
// Circular Marble Studio Podium & Curved Glass Backdrop
// ----------------------------------------------------
function PodiumAndArch() {
  return (
    <group position={[0, -1.35, 0]}>
      {/* Outer Floor Light Ring */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 0]}>
        <ringGeometry args={[1.5, 1.58, 64]} />
        <meshBasicMaterial color="#dfc59a" side={THREE.DoubleSide} transparent opacity={0.6} />
      </mesh>

      {/* Outer Pedestal Step */}
      <mesh position={[0, 0.08, 0]} receiveShadow castShadow>
        <cylinderGeometry args={[1.6, 1.65, 0.16, 64]} />
        <meshStandardMaterial color="#f0e9df" roughness={0.35} metalness={0.05} />
      </mesh>

      {/* LED Glowing Ring */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.17, 0]}>
        <torusGeometry args={[1.48, 0.025, 16, 64]} />
        <meshStandardMaterial color="#fff3e0" emissive="#ffd59e" emissiveIntensity={3} toneMapped={false} />
      </mesh>

      {/* Main Marble Pedestal Surface */}
      <mesh position={[0, 0.22, 0]} receiveShadow castShadow>
        <cylinderGeometry args={[1.45, 1.48, 0.12, 64]} />
        <meshStandardMaterial color="#f7f2ea" roughness={0.2} metalness={0.08} />
      </mesh>

      {/* Curved Glass Backdrop Panel Ring */}
      <group position={[0, 1.4, -0.4]}>
        <mesh position={[0, 0, 0]}>
          <cylinderGeometry args={[1.3, 1.3, 2.2, 64, 1, true, Math.PI * 0.25, Math.PI * 0.5]} />
          <meshPhysicalMaterial
            color="#ffffff"
            transparent
            opacity={0.4}
            roughness={0.08}
            transmission={0.88}
            thickness={0.6}
            ior={1.45}
            side={THREE.DoubleSide}
          />
        </mesh>
        {/* Curved Glass Arch Glowing Border Rim */}
        <mesh position={[0, 1.1, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[1.3, 0.015, 16, 64, Math.PI * 0.5]} />
          <meshStandardMaterial color="#ffffff" emissive="#ffeedd" emissiveIntensity={2} toneMapped={false} />
        </mesh>
      </group>
    </group>
  );
}

// ----------------------------------------------------
// Full 3D Mannequin Model in Ivory Tailored Suit
// ----------------------------------------------------
function OutfitModel() {
  const outfitRef = useRef();

  // Subtle natural Y-rotation oscillation
  useFrame((state) => {
    if (outfitRef.current) {
      outfitRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.4) * 0.12;
    }
  });

  return (
    <group ref={outfitRef} position={[0, -0.25, 0]}>

      {/* --- Sleek 3D Mannequin Head & Neck --- */}
      <group position={[0, 0.88, 0]}>
        {/* Head */}
        <mesh scale={[0.85, 1.15, 0.9]} castShadow>
          <sphereGeometry args={[0.15, 32, 32]} />
          <meshStandardMaterial color="#e5ded5" roughness={0.4} metalness={0.05} />
        </mesh>
        {/* Neck */}
        <mesh position={[0, -0.15, 0]} castShadow>
          <cylinderGeometry args={[0.065, 0.075, 0.14, 32]} />
          <meshStandardMaterial color="#e5ded5" roughness={0.4} metalness={0.05} />
        </mesh>
      </group>

      {/* --- Tailored Ivory Blazer Jacket --- */}
      <group position={[0, 0.35, 0]}>
        {/* Main Torso & Waist Fit */}
        <mesh position={[0, 0.06, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[0.3, 0.28, 0.48, 32]} />
          <meshStandardMaterial color="#f0eae1" roughness={0.4} metalness={0.03} />
        </mesh>

        {/* Blazer Lapel & V-Neck Opening */}
        <mesh position={[0.07, 0.1, 0.16]} rotation={[0, 0.25, -0.3]} castShadow>
          <boxGeometry args={[0.1, 0.3, 0.03]} />
          <meshStandardMaterial color="#e5ded4" roughness={0.35} />
        </mesh>
        <mesh position={[-0.07, 0.1, 0.16]} rotation={[0, -0.25, 0.3]} castShadow>
          <boxGeometry args={[0.1, 0.3, 0.03]} />
          <meshStandardMaterial color="#e5ded4" roughness={0.35} />
        </mesh>

        {/* Gold Single-Breasted Waist Button */}
        <mesh position={[0, -0.05, 0.17]} castShadow>
          <cylinderGeometry args={[0.016, 0.016, 0.01, 16]} rotation={[Math.PI / 2, 0, 0]} />
          <meshStandardMaterial color="#b38b59" metalness={0.9} roughness={0.1} />
        </mesh>

        {/* Left Sleeve */}
        <group position={[-0.34, 0.1, 0]} rotation={[0, 0, 0.1]}>
          <mesh position={[0, -0.22, 0]} castShadow receiveShadow>
            <cylinderGeometry args={[0.085, 0.095, 0.48, 32]} />
            <meshStandardMaterial color="#f0eae1" roughness={0.4} />
          </mesh>
          {/* Hand */}
          <mesh position={[0, -0.48, 0]} castShadow>
            <sphereGeometry args={[0.045, 16, 16]} />
            <meshStandardMaterial color="#e5ded5" roughness={0.4} />
          </mesh>
        </group>

        {/* Right Sleeve */}
        <group position={[0.34, 0.1, 0]} rotation={[0, 0, -0.1]}>
          <mesh position={[0, -0.22, 0]} castShadow receiveShadow>
            <cylinderGeometry args={[0.085, 0.095, 0.48, 32]} />
            <meshStandardMaterial color="#f0eae1" roughness={0.4} />
          </mesh>
          {/* Hand */}
          <mesh position={[0, -0.48, 0]} castShadow>
            <sphereGeometry args={[0.045, 16, 16]} />
            <meshStandardMaterial color="#e5ded5" roughness={0.4} />
          </mesh>
        </group>
      </group>

      {/* --- High-Waisted Wide-Leg Suit Trousers --- */}
      <group position={[0, -0.38, 0]}>
        {/* Waist & Hip Silhouette */}
        <mesh position={[0, 0.12, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[0.26, 0.32, 0.32, 32]} />
          <meshStandardMaterial color="#efe8de" roughness={0.45} metalness={0.02} />
        </mesh>

        {/* Left Trouser Leg */}
        <mesh position={[-0.14, -0.42, 0]} rotation={[0, 0, -0.03]} castShadow receiveShadow>
          <cylinderGeometry args={[0.15, 0.23, 0.82, 32]} />
          <meshStandardMaterial color="#efe8de" roughness={0.45} metalness={0.02} />
        </mesh>

        {/* Right Trouser Leg */}
        <mesh position={[0.14, -0.42, 0]} rotation={[0, 0, 0.03]} castShadow receiveShadow>
          <cylinderGeometry args={[0.15, 0.23, 0.82, 32]} />
          <meshStandardMaterial color="#efe8de" roughness={0.45} metalness={0.02} />
        </mesh>

        {/* Front Trouser Pleat Line */}
        <mesh position={[-0.14, -0.42, 0.16]} scale={[0.008, 0.8, 0.008]}>
          <boxGeometry />
          <meshStandardMaterial color="#ded4c6" />
        </mesh>
        <mesh position={[0.14, -0.42, 0.16]} scale={[0.008, 0.8, 0.008]}>
          <boxGeometry />
          <meshStandardMaterial color="#ded4c6" />
        </mesh>
      </group>

      {/* --- Cream Pointed High Heel Shoes --- */}
      <group position={[0, -0.85, 0]}>
        <mesh position={[-0.14, 0, 0.05]} castShadow>
          <boxGeometry args={[0.08, 0.04, 0.2]} />
          <meshStandardMaterial color="#f5efe6" roughness={0.25} metalness={0.1} />
        </mesh>
        <mesh position={[0.14, 0, 0.05]} castShadow>
          <boxGeometry args={[0.08, 0.04, 0.2]} />
          <meshStandardMaterial color="#f5efe6" roughness={0.25} metalness={0.1} />
        </mesh>
      </group>

    </group>
  );
}

// ----------------------------------------------------
// Main Exported ThreeHero Canvas Component
// ----------------------------------------------------
export default function ThreeHero() {
  return (
    <div style={{ width: "100%", height: "100%", position: "relative" }}>
      <Canvas
        shadows
        camera={{ position: [0, 0.3, 4.2], fov: 38 }}
        gl={{ antialias: true, alpha: true }}
      >
        <color attach="background" args={["transparent"]} />

        {/* Studio Lighting */}
        <ambientLight intensity={1.3} />
        <directionalLight
          position={[4, 6, 5]}
          intensity={2.2}
          castShadow
          shadow-mapSize-width={1024}
          shadow-mapSize-height={1024}
        />
        <directionalLight position={[-4, 4, -2]} intensity={0.9} color="#ffe8d6" />
        <spotLight
          position={[0, 5, 2]}
          intensity={1.8}
          angle={0.6}
          penumbra={0.8}
          castShadow
        />

        {/* Floating Animation Wrapper */}
        <Float speed={1.4} rotationIntensity={0.04} floatIntensity={0.15}>
          <PodiumAndArch />
          <OutfitModel />
        </Float>

        {/* Ground Shadow */}
        <ContactShadows
          position={[0, -1.36, 0]}
          opacity={0.55}
          scale={5}
          blur={2}
          far={4}
        />

        {/* Orbit Controls */}
        <OrbitControls
          enableZoom={false}
          enablePan={false}
          minPolarAngle={Math.PI / 3}
          maxPolarAngle={Math.PI / 2.1}
          rotateSpeed={0.5}
        />

        <Environment preset="studio" />
      </Canvas>
    </div>
  );
}
