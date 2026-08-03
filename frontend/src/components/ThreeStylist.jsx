import React, { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Float } from "@react-three/drei";

function GoldRingsSculpture() {
  const outerRingRef = useRef(null);
  const innerRingRef = useRef(null);

  useFrame((state) => {
    const time = state.clock.elapsedTime;

    if (outerRingRef.current) {
      outerRingRef.current.rotation.x = Math.sin(time * 0.4) * 0.3;
      outerRingRef.current.rotation.y = time * 0.5;
    }

    if (innerRingRef.current) {
      innerRingRef.current.rotation.x = Math.cos(time * 0.5) * 0.4;
      innerRingRef.current.rotation.z = time * 0.6;
    }
  });

  return (
    <group position={[0, -0.2, 0]}>
      {/* Dark pedestal */}
      <mesh position={[0, -1, 0]}>
        <cylinderGeometry args={[1.1, 1.2, 0.25, 32]} />

        <meshStandardMaterial
          color="#1a1917"
          roughness={0.3}
          metalness={0.8}
        />
      </mesh>

      {/* Gold pedestal top */}
      <mesh position={[0, -0.86, 0]}>
        <cylinderGeometry args={[0.95, 0.95, 0.05, 32]} />

        <meshStandardMaterial
          color="#b38b59"
          roughness={0.2}
          metalness={0.9}
        />
      </mesh>

      {/* Outer gold ring */}
      <mesh ref={outerRingRef}>
        <torusGeometry args={[0.95, 0.16, 32, 64]} />

        <meshStandardMaterial
          color="#d4af37"
          roughness={0.15}
          metalness={0.95}
          envMapIntensity={1.5}
        />
      </mesh>

      {/* Inner gold ring */}
      <mesh ref={innerRingRef}>
        <torusGeometry args={[0.65, 0.12, 32, 64]} />

        <meshStandardMaterial
          color="#e6ca65"
          roughness={0.1}
          metalness={0.9}
          envMapIntensity={2}
        />
      </mesh>

      {/* Center sphere */}
      <mesh>
        <sphereGeometry args={[0.22, 32, 32]} />

        <meshStandardMaterial
          color="#ffffff"
          emissive="#ffd59e"
          emissiveIntensity={2}
        />
      </mesh>
    </group>
  );
}

export default function ThreeStylist() {
  return (
    <div className="threeStylistContainer">
      <Canvas
        className="threeStylistCanvas"
        camera={{
          position: [0, 0.2, 3.5],
          fov: 40,
          near: 0.1,
          far: 100,
        }}
        gl={{
          antialias: true,
          alpha: true,
        }}
        dpr={[1, 2]}
        resize={{
          scroll: false,
          debounce: {
            scroll: 0,
            resize: 0,
          },
        }}
      >
        <ambientLight intensity={1.2} />

        <directionalLight
          position={[3, 5, 4]}
          intensity={2}
        />

        <directionalLight
          position={[-3, -2, -2]}
          intensity={0.5}
          color="#ffeaa7"
        />

        <Float
          speed={2}
          rotationIntensity={0.2}
          floatIntensity={0.3}
        >
          <GoldRingsSculpture />
        </Float>

        <Environment preset="city" />
      </Canvas>
    </div>
  );
}