import React, { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial, PerspectiveCamera, Environment } from "@react-three/drei";
import * as THREE from "three";

function LeafMesh() {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.005;
      meshRef.current.position.y = Math.sin(state.clock.elapsedTime) * 0.2;
    }
  });

  return (
    <Float speed={2} rotationIntensity={1} floatIntensity={1}>
      <mesh ref={meshRef}>
        {/* Simple leaf-like geometry using a distorted plane or double-sided shape */}
        <sphereGeometry args={[1, 32, 32]} />
        <MeshDistortMaterial
          color="#22c55e"
          speed={2}
          distort={0.4}
          radius={1}
          emissive="#14532d"
          emissiveIntensity={0.5}
        />
      </mesh>
    </Float>
  );
}

export default function LeafScene() {
  return (
    <div className="w-full h-[500px] relative">
      <Canvas>
        <PerspectiveCamera makeDefault position={[0, 0, 5]} />
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={1} />
        <spotLight position={[-10, 10, 10]} angle={0.15} penumbra={1} intensity={1} />
        
        <LeafMesh />
        
        <Environment preset="forest" />
        
        {/* Heatmap glow overlay effect using a large sphere with additive blending */}
        <mesh scale={[1.2, 1.2, 1.2]}>
          <sphereGeometry args={[1, 32, 32]} />
          <meshBasicMaterial 
            color="#4ade80" 
            transparent 
            opacity={0.1} 
            side={THREE.BackSide}
          />
        </mesh>
      </Canvas>
      
      {/* Heatmap glow overlay (CSS) */}
      <div className="absolute inset-0 pointer-events-none bg-radial-gradient from-green-500/10 to-transparent" />
    </div>
  );
}
