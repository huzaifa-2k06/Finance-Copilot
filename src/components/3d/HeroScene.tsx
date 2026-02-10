"use client";

import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, PerspectiveCamera, Environment } from "@react-three/drei";
import * as THREE from "three";

function NeonShape() {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += delta * 0.2;
      meshRef.current.rotation.y += delta * 0.3;
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
      <mesh ref={meshRef}>
        <icosahedronGeometry args={[2, 0]} />
        <meshStandardMaterial
          color="#00f3ff"
          emissive="#00f3ff"
          emissiveIntensity={2}
          roughness={0.1}
          metalness={0.8}
          wireframe
        />
      </mesh>
      <mesh ref={meshRef} scale={[0.9, 0.9, 0.9]}>
        <icosahedronGeometry args={[2, 0]} />
        <meshBasicMaterial color="#000000" />
      </mesh>
    </Float>
  );
}

export function HeroScene() {
  return (
    <div className="w-full h-full absolute inset-0 -z-10">
      <Canvas>
        <PerspectiveCamera makeDefault position={[0, 0, 8]} />
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={1} color="#00f3ff" />
        <NeonShape />
        <Environment preset="city" />
      </Canvas>
    </div>
  );
}
