import React, { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Environment } from "@react-three/drei";

function WardrobeCabinet() {
  const closetRef = useRef();

  useFrame((state) => {
    const t = state.clock.elapsedTime;

    if (closetRef.current) {
      closetRef.current.rotation.y =
        0.2 + Math.sin(t * 0.4) * 0.12;
    }
  });

  return (
    <group ref={closetRef} position={[0, -0.15, 0]}>
      {/* Wardrobe Body */}
      <mesh>
        <boxGeometry args={[1.5, 2.2, 0.9]} />
        <meshStandardMaterial
          color="#2d2319"
          roughness={0.6}
          metalness={0.1}
        />
      </mesh>

      {/* Back Panel */}
      <mesh position={[0, 0, -0.42]}>
        <planeGeometry args={[1.4, 2.1]} />
        <meshStandardMaterial
          color="#fff4e0"
          emissive="#ffd59e"
          emissiveIntensity={0.6}
        />
      </mesh>

      {/* Top Shelf */}
      <mesh position={[0, 0.65, 0]}>
        <boxGeometry args={[1.4, 0.05, 0.8]} />
        <meshStandardMaterial color="#423425" />
      </mesh>

      {/* Bottom Shelf */}
      <mesh position={[0, -0.65, 0]}>
        <boxGeometry args={[1.4, 0.05, 0.8]} />
        <meshStandardMaterial color="#423425" />
      </mesh>

      {/* Hanging Rod */}
      <mesh
        position={[0, 0.55, 0]}
        rotation={[0, 0, Math.PI / 2]}
      >
        <cylinderGeometry args={[0.02, 0.02, 1.38, 16]} />
        <meshStandardMaterial
          color="#b38b59"
          metalness={0.9}
          roughness={0.1}
        />
      </mesh>

      {/* Clothes */}
      {[-0.4, -0.15, 0.1, 0.35].map((x, i) => (
        <group key={i} position={[x, 0.05, 0]}>
          <mesh position={[0, 0.48, 0]}>
            <torusGeometry args={[0.04, 0.008, 8, 16, Math.PI]} />
            <meshStandardMaterial
              color="#b38b59"
              metalness={0.9}
            />
          </mesh>

          <mesh position={[0, 0.1, 0]}>
            <boxGeometry args={[0.18, 0.65, 0.35]} />
            <meshStandardMaterial
              color={i % 2 === 0 ? "#efe8de" : "#1a1a1a"}
              roughness={0.5}
            />
          </mesh>
        </group>
      ))}

      {/* Folded Clothes */}
      <group position={[-0.3, -0.5, 0.1]}>
        <mesh position={[0, 0.04, 0]}>
          <boxGeometry args={[0.3, 0.08, 0.35]} />
          <meshStandardMaterial color="#f0eae1" />
        </mesh>

        <mesh position={[0, 0.12, 0]}>
          <boxGeometry args={[0.28, 0.08, 0.33]} />
          <meshStandardMaterial color="#d4c9b9" />
        </mesh>
      </group>

      <group position={[0.3, -0.5, 0.1]}>
        <mesh position={[0, 0.04, 0]}>
          <boxGeometry args={[0.3, 0.08, 0.35]} />
          <meshStandardMaterial color="#8c7a6b" />
        </mesh>
      </group>

      {/* LED Strip */}
      <mesh position={[0, 0.62, 0]}>
        <boxGeometry args={[1.35, 0.015, 0.05]} />
        <meshStandardMaterial
          color="#ffffff"
          emissive="#fff3e0"
          emissiveIntensity={3}
        />
      </mesh>
    </group>
  );
}

export default function ThreeWardrobe() {
  return (
    <Canvas
      style={{
        width: "100%",
        height: "100%",
        display: "block"
      }}
      camera={{
        position: [0, 0, 3.8],
        fov: 40
      }}
      gl={{
        antialias: true,
        alpha: true
      }}
      dpr={[1, 2]}
    >
      <color attach="background" args={["transparent"]} />

      <ambientLight intensity={1.2} />

      <directionalLight
        position={[4, 5, 4]}
        intensity={2}
      />

      <spotLight
        position={[0, 4, 3]}
        intensity={2.5}
        angle={0.5}
      />

      <Float
        speed={1.5}
        rotationIntensity={0.1}
        floatIntensity={0.2}
      >
        <WardrobeCabinet />
      </Float>

      <Environment preset="apartment" />
    </Canvas>
  );
}