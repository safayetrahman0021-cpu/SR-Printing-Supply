import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, MeshDistortMaterial, MeshWobbleMaterial, Sphere, Torus, Box, Octahedron } from '@react-three/drei';
import * as THREE from 'three';

function AnimatedSphere({ position, color, speed, distort }: { position: [number, number, number]; color: string; speed: number; distort: number }) {
  const meshRef = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.elapsedTime * speed * 0.3;
      meshRef.current.rotation.y = state.clock.elapsedTime * speed * 0.2;
    }
  });
  return (
    <Float speed={2} rotationIntensity={1} floatIntensity={2}>
      <Sphere ref={meshRef} args={[1, 64, 64]} position={position}>
        <MeshDistortMaterial color={color} distort={distort} speed={speed} roughness={0.2} metalness={0.8} />
      </Sphere>
    </Float>
  );
}

function AnimatedTorus({ position, color }: { position: [number, number, number]; color: string }) {
  const meshRef = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.elapsedTime * 0.4;
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.2;
    }
  });
  return (
    <Float speed={1.5} rotationIntensity={2} floatIntensity={1.5}>
      <Torus ref={meshRef} args={[1.2, 0.15, 32, 100]} position={position}>
        <meshStandardMaterial color={color} roughness={0.1} metalness={0.9} />
      </Torus>
    </Float>
  );
}

function AnimatedBox({ position, color }: { position: [number, number, number]; color: string }) {
  const meshRef = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.elapsedTime * 0.3;
      meshRef.current.rotation.z = state.clock.elapsedTime * 0.5;
    }
  });
  return (
    <Float speed={2} rotationIntensity={1.5} floatIntensity={2}>
      <Box ref={meshRef} args={[1, 1, 1]} position={position}>
        <MeshWobbleMaterial color={color} factor={0.4} speed={2} roughness={0.2} metalness={0.8} />
      </Box>
    </Float>
  );
}

function AnimatedOctahedron({ position, color }: { position: [number, number, number]; color: string }) {
  const meshRef = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.5;
      meshRef.current.rotation.z = state.clock.elapsedTime * 0.3;
    }
  });
  return (
    <Float speed={1.8} rotationIntensity={1.5} floatIntensity={1.8}>
      <Octahedron ref={meshRef} args={[0.8]} position={position}>
        <meshStandardMaterial color={color} roughness={0.1} metalness={0.9} wireframe />
      </Octahedron>
    </Float>
  );
}

function Particles({ count = 200 }: { count?: number }) {
  const points = useRef<THREE.Points>(null);
  
  const particlePositions = useMemo(() => {
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 20;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 20;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 20;
    }
    return positions;
  }, [count]);

  const particleColors = useMemo(() => {
    const colors = new Float32Array(count * 3);
    const colorOptions = [
      new THREE.Color('#6C63FF'),
      new THREE.Color('#00D2FF'),
      new THREE.Color('#FF6584'),
      new THREE.Color('#FFD700'),
    ];
    for (let i = 0; i < count; i++) {
      const color = colorOptions[Math.floor(Math.random() * colorOptions.length)];
      colors[i * 3] = color.r;
      colors[i * 3 + 1] = color.g;
      colors[i * 3 + 2] = color.b;
    }
    return colors;
  }, [count]);

  useFrame((state) => {
    if (points.current) {
      points.current.rotation.y = state.clock.elapsedTime * 0.02;
      points.current.rotation.x = state.clock.elapsedTime * 0.01;
    }
  });

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[particlePositions, 3]}
        />
        <bufferAttribute
          attach="attributes-color"
          args={[particleColors, 3]}
        />
      </bufferGeometry>
      <pointsMaterial size={0.05} vertexColors transparent opacity={0.8} sizeAttenuation />
    </points>
  );
}

function RingShape({ position, color }: { position: [number, number, number]; color: string }) {
  const meshRef = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.elapsedTime * 0.2;
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.6;
    }
  });
  return (
    <Float speed={1.2} rotationIntensity={2} floatIntensity={1}>
      <Torus ref={meshRef} args={[0.7, 0.05, 16, 100]} position={position}>
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.5} roughness={0} metalness={1} />
      </Torus>
    </Float>
  );
}

export default function Scene3D() {
  return (
    <Canvas
      camera={{ position: [0, 0, 8], fov: 60 }}
      style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }}
      gl={{ antialias: true, alpha: true }}
    >
      <ambientLight intensity={0.3} />
      <directionalLight position={[5, 5, 5]} intensity={1} color="#ffffff" />
      <pointLight position={[-5, -5, -5]} intensity={0.5} color="#6C63FF" />
      <pointLight position={[5, -5, 5]} intensity={0.5} color="#00D2FF" />
      <pointLight position={[-5, 5, -5]} intensity={0.3} color="#FF6584" />
      
      <AnimatedSphere position={[-3.5, 1.5, -2]} color="#6C63FF" speed={2} distort={0.4} />
      <AnimatedSphere position={[3.5, -1, -3]} color="#00D2FF" speed={1.5} distort={0.3} />
      <AnimatedTorus position={[3, 2, -1]} color="#FF6584" />
      <AnimatedBox position={[-3, -1.5, -1]} color="#FFD700" />
      <AnimatedOctahedron position={[0, 2.5, -2]} color="#6C63FF" />
      <RingShape position={[1.5, 0.5, -1.5]} color="#00D2FF" />
      <RingShape position={[-1.5, -2, -2]} color="#FF6584" />
      
      <Particles count={300} />
    </Canvas>
  );
}
