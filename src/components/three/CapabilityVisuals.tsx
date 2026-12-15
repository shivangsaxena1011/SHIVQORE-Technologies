"use client";

import React, { useMemo, useRef } from "react";
import * as THREE from "three";
import { Canvas, useFrame } from "@react-three/fiber";
import { useTheme } from "@/components/providers/ThemeProvider";

function CyberShieldMesh() {
  const groupRef = useRef<THREE.Group>(null);

  const shieldShape = useMemo(() => {
    const s = new THREE.Shape();
    s.moveTo(0, 1.25);
    s.lineTo(0.95, 0.85);
    s.lineTo(0.85, -0.2);
    s.quadraticCurveTo(0.55, -0.95, 0, -1.3);
    s.quadraticCurveTo(-0.55, -0.95, -0.85, -0.2);
    s.lineTo(-0.95, 0.85);
    s.closePath();
    return s;
  }, []);

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    const t = state.clock.getElapsedTime();
    groupRef.current.rotation.y = Math.sin(t * 0.55) * 0.32;
    groupRef.current.position.y = Math.sin(t * 1.1) * 0.06;
    void delta;
  });

  return (
    <>
      <ambientLight intensity={0.5} />
      <pointLight position={[3, 3, 3]} intensity={2} color="#25C8F5" />
      <pointLight position={[-3, -2, 2]} intensity={1.2} color="#A8F0FF" />
      <group ref={groupRef}>
        <mesh position={[0, 0, -0.06]}>
          <extrudeGeometry
            args={[
              shieldShape,
              { depth: 0.12, bevelEnabled: true, bevelThickness: 0.03, bevelSize: 0.03, bevelSegments: 2 },
            ]}
          />
          <meshBasicMaterial
            color="#25C8F5"
            wireframe
            transparent
            opacity={0.55}
          />
        </mesh>
        <mesh>
          <octahedronGeometry args={[0.35, 0]} />
          <meshStandardMaterial
            color="#25C8F5"
            emissive="#25C8F5"
            emissiveIntensity={0.45}
            roughness={0.25}
            metalness={0.6}
          />
        </mesh>
        <mesh rotation={[Math.PI / 2.4, 0.2, 0]}>
          <torusGeometry args={[1.45, 0.012, 10, 64]} />
          <meshBasicMaterial color="#A8F0FF" transparent opacity={0.35} />
        </mesh>
      </group>
    </>
  );
}

function NeuralNetworkMesh() {
  const groupRef = useRef<THREE.Group>(null);

  const { nodes, linesGeo } = useMemo(() => {
    const layers = [
      [-1.1, 0.55, 0.2],
      [-1.1, -0.55, -0.2],
      [-0.25, 0.85, -0.35],
      [-0.25, 0, 0.4],
      [-0.25, -0.85, -0.2],
      [0.6, 0.55, 0.3],
      [0.6, -0.55, -0.3],
      [1.25, 0, 0],
    ];
    const pts = layers.map((l) => new THREE.Vector3(l[0], l[1], l[2]));
    const edges: number[] = [];
    for (let i = 0; i < pts.length; i++) {
      for (let j = i + 1; j < pts.length; j++) {
        if (pts[i].distanceTo(pts[j]) < 1.45) {
          edges.push(pts[i].x, pts[i].y, pts[i].z, pts[j].x, pts[j].y, pts[j].z);
        }
      }
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.Float32BufferAttribute(edges, 3));
    return { nodes: pts, linesGeo: geo };
  }, []);

  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.getElapsedTime();
    groupRef.current.rotation.y = Math.sin(t * 0.45) * 0.38;
    groupRef.current.rotation.x = Math.cos(t * 0.35) * 0.12;
  });

  return (
    <>
      <ambientLight intensity={0.5} />
      <pointLight position={[3, 3, 3]} intensity={2} color="#9168F5" />
      <pointLight position={[-3, -2, 2]} intensity={1.2} color="#25C8F5" />
      <group ref={groupRef}>
        <lineSegments geometry={linesGeo}>
          <lineBasicMaterial color="#9168F5" transparent opacity={0.55} />
        </lineSegments>
        {nodes.map((pos, idx) => (
          <mesh key={idx} position={pos}>
            <sphereGeometry args={[0.1, 14, 14]} />
            <meshStandardMaterial
              color={idx % 2 === 0 ? "#9168F5" : "#A8F0FF"}
              emissive={idx % 2 === 0 ? "#9168F5" : "#25C8F5"}
              emissiveIntensity={0.65}
              roughness={0.2}
            />
          </mesh>
        ))}
      </group>
    </>
  );
}

export function CyberShieldCanvas() {
  const { reducedMotion } = useTheme();

  if (reducedMotion) {
    return (
      <div className="flex h-full w-full items-center justify-center rounded-xl border border-[#25C8F5]/20 bg-[#25C8F5]/5">
        <div className="h-16 w-16 rounded-2xl border border-[#25C8F5]/50 bg-[#25C8F5]/10" />
      </div>
    );
  }

  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, 3.8], fov: 40 }}
      gl={{ antialias: true, alpha: true }}
      className="h-full w-full"
    >
      <CyberShieldMesh />
    </Canvas>
  );
}

export function NeuralNetworkCanvas() {
  const { reducedMotion } = useTheme();

  if (reducedMotion) {
    return (
      <div className="flex h-full w-full items-center justify-center rounded-xl border border-[#9168F5]/20 bg-[#9168F5]/5">
        <div className="h-16 w-16 rounded-full border border-[#9168F5]/50 bg-[#9168F5]/10" />
      </div>
    );
  }

  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, 3.8], fov: 40 }}
      gl={{ antialias: true, alpha: true }}
      className="h-full w-full"
    >
      <NeuralNetworkMesh />
    </Canvas>
  );
}
