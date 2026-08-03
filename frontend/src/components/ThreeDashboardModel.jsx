import React, { useRef, useEffect, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Float, ContactShadows, Environment } from "@react-three/drei";
import * as THREE from "three";

// ----------------------------------------------------
// Personalized 3D Mannequin & Stage Component
// ----------------------------------------------------
function PersonalizedStage({ userProfile }) {
  const mannequinRef = useRef();

  // Extract custom skin tone and body proportion from profile
  const skinColor = userProfile?.skinTone || "#F3D0B5";
  const bodyShape = userProfile?.bodyType || "Hourglass";

  // Slow luxury rotation
  useFrame((state, delta) => {
    if (mannequinRef.current) {
      mannequinRef.current.rotation.y += delta * 0.3;
    }
  });

  // Calculate mannequin scale based on body shape selection
  const bodyScale = bodyShape === "Curvy" ? [1.12, 1, 1.1] : bodyShape === "Pear" ? [1.08, 1, 1.15] : [1, 1, 1];

  return (
    <group position={[0, -1.2, 0]}>
      {/* Outer Golden Floor Ring */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 0]}>
        <ringGeometry args={[1.5, 1.58, 64]} />
        <meshBasicMaterial color="#dfc59a" side={THREE.DoubleSide} transparent opacity={0.6} />
      </mesh>

      {/* Main Pedestal Surface */}
      <mesh position={[0, 0.15, 0]} receiveShadow castShadow>
        <cylinderGeometry args={[1.5, 1.55, 0.2, 64]} />
        <meshStandardMaterial color="#f7f2ea" roughness={0.25} metalness={0.08} />
      </mesh>

      {/* Glowing Inner Ring */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.26, 0]}>
        <torusGeometry args={[1.45, 0.02, 16, 64]} />
        <meshStandardMaterial color="#fff3e0" emissive="#ffd59e" emissiveIntensity={2.5} toneMapped={false} />
      </mesh>

      {/* Golden Arch Frame */}
      <group position={[0, 1.6, -0.5]}>
        <mesh position={[0, 0, 0]}>
          <tubeGeometry
            args={[
              new THREE.CatmullRomCurve3([
                new THREE.Vector3(-1.3, -1.3, 0),
                new THREE.Vector3(-1.3, 0.9, 0),
                new THREE.Vector3(-0.8, 1.6, 0),
                new THREE.Vector3(0, 1.8, 0),
                new THREE.Vector3(0.8, 1.6, 0),
                new THREE.Vector3(1.3, 0.9, 0),
                new THREE.Vector3(1.3, -1.3, 0),
              ]),
              64,
              0.03,
              16,
              false
            ]}
          />
          <meshStandardMaterial color="#ffffff" emissive="#ffeedd" emissiveIntensity={2} toneMapped={false} />
        </mesh>
      </group>

      {/* Personalized 3D Mannequin Torso */}
      <group ref={mannequinRef} position={[0, 0.25, 0]} scale={bodyScale}>
        {/* Head / Neck Base */}
        <mesh position={[0, 1.9, 0]}>
          <sphereGeometry args={[0.22, 32, 32]} />
          <meshStandardMaterial color={skinColor} roughness={0.3} metalness={0.1} />
        </mesh>

        <mesh position={[0, 1.6, 0]}>
          <cylinderGeometry args={[0.1, 0.14, 0.3, 32]} />
          <meshStandardMaterial color={skinColor} roughness={0.3} metalness={0.1} />
        </mesh>

        {/* Tailored White Blazer Jacket */}
        <mesh position={[0, 1.05, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[0.38, 0.44, 0.85, 32]} />
          <meshStandardMaterial color="#FAF8F5" roughness={0.3} metalness={0.05} />
        </mesh>

        {/* Gold Lapel Accents */}
        <mesh position={[0, 1.2, 0.2]} rotation={[0.2, 0, 0]}>
          <boxGeometry args={[0.26, 0.5, 0.05]} />
          <meshStandardMaterial color="#d4b896" roughness={0.2} metalness={0.8} />
        </mesh>

        {/* Lower Hips / Skirt Stand */}
        <mesh position={[0, 0.45, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[0.44, 0.38, 0.5, 32]} />
          <meshStandardMaterial color="#FAF8F5" roughness={0.35} metalness={0.05} />
        </mesh>

        {/* Metallic Stand Support Pole */}
        <mesh position={[0, -0.1, 0]}>
          <cylinderGeometry args={[0.03, 0.03, 0.7, 16]} />
          <meshStandardMaterial color="#C8A47E" roughness={0.2} metalness={0.8} />
        </mesh>
      </group>

      {/* Accessories on Stage */}
      {/* Luxury Handbag */}
      <mesh position={[-0.85, 0.42, 0.2]} rotation={[0, 0.4, 0]}>
        <boxGeometry args={[0.4, 0.32, 0.22]} />
        <meshStandardMaterial color="#d4b896" roughness={0.35} metalness={0.2} />
      </mesh>

      {/* High Heels */}
      <group position={[0.85, 0.32, 0.2]} rotation={[0, -0.3, 0]}>
        <mesh position={[-0.1, 0, 0]}>
          <coneGeometry args={[0.08, 0.25, 16]} />
          <meshStandardMaterial color="#cfae88" roughness={0.2} metalness={0.4} />
        </mesh>
        <mesh position={[0.1, 0, 0]}>
          <coneGeometry args={[0.08, 0.25, 16]} />
          <meshStandardMaterial color="#cfae88" roughness={0.2} metalness={0.4} />
        </mesh>
      </group>

      <ContactShadows position={[0, 0.01, 0]} opacity={0.55} scale={4} blur={1.8} far={2} />
    </group>
  );
}

export default function ThreeDashboardModel() {
  const [userProfile, setUserProfile] = useState(null);

  useEffect(() => {
    const saved = localStorage.getItem("userStyleProfile");
    if (saved) {
      try {
        setUserProfile(JSON.parse(saved));
      } catch (e) {
        console.error(e);
      }
    }
  }, []);

  return (
    <div style={{ width: "100%", height: "100%", position: "relative" }}>
      <Canvas
        camera={{ position: [0, 0.5, 4.2], fov: 45 }}
        shadows
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={1.2} />
        <directionalLight position={[5, 8, 5]} intensity={1.8} castShadow />
        <pointLight position={[-4, 3, -2]} intensity={0.8} color="#ffd59e" />

        <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.3}>
          <PersonalizedStage userProfile={userProfile} />
        </Float>

        <OrbitControls
          enableZoom={false}
          enablePan={false}
          minPolarAngle={Math.PI / 3}
          maxPolarAngle={Math.PI / 2.1}
          autoRotate
          autoRotateSpeed={0.8}
        />

        <Environment preset="studio" />
      </Canvas>
    </div>
  );
}
