"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Float, Lightformer } from "@react-three/drei";
import { useTheme } from "@/components/providers/ThemeProvider";

function CyberShieldMesh() {
  const groupRef = useRef<THREE.Group>(null);
  const ringRef = useRef<THREE.Mesh>(null);

  const shieldShape = useMemo(() => {
    const s = new THREE.Shape();
    s.moveTo(0, 1.22);
    s.lineTo(0.92, 0.84);
    s.lineTo(0.82, -0.2);
    s.quadraticCurveTo(0.52, -0.92, 0, -1.26);
    s.quadraticCurveTo(-0.52, -0.92, -0.82, -0.2);
    s.lineTo(-0.92, 0.84);
    s.closePath();
    return s;
  }, []);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(t * 0.6) * 0.34;
    }
    if (ringRef.current) {
      ringRef.current.rotation.z += delta * 0.4;
    }
  });

  return (
    <>
      <Environment resolution={64}>
        <Lightformer
          form="rect"
          intensity={2.6}
          color="#25C8F5"
          position={[3, 3, 4]}
          scale={[4, 2, 1]}
          target={[0, 0, 0]}
        />
        <Lightformer
          form="ring"
          intensity={2}
          color="#A8F0FF"
          position={[-3, -2, 3]}
          scale={3}
        />
      </Environment>
      <ambientLight intensity={0.4} />
      <pointLight position={[3, 3, 3]} intensity={2.2} color="#25C8F5" />

      <Float speed={1.8} rotationIntensity={0.2} floatIntensity={0.3}>
        <group ref={groupRef} scale={0.84}>
          {/* Chamfered Dark Titanium Shield Body */}
          <mesh position={[0, 0, -0.07]}>
            <extrudeGeometry
              args={[
                shieldShape,
                {
                  depth: 0.14,
                  bevelEnabled: true,
                  bevelThickness: 0.04,
                  bevelSize: 0.04,
                  bevelSegments: 3,
                },
              ]}
            />
            <meshPhysicalMaterial
              color="#0D1528"
              metalness={0.85}
              roughness={0.18}
              clearcoat={1}
              clearcoatRoughness={0.12}
            />
          </mesh>

          {/* Subtle Cyan Wireframe Crest */}
          <mesh position={[0, 0, -0.075]} scale={1.03}>
            <extrudeGeometry
              args={[
                shieldShape,
                { depth: 0.15, bevelEnabled: true, bevelThickness: 0.02, bevelSize: 0.02, bevelSegments: 1 },
              ]}
            />
            <meshBasicMaterial color="#25C8F5" wireframe transparent opacity={0.28} />
          </mesh>

          {/* Glowing Security Core */}
          <mesh position={[0, 0.05, 0.16]}>
            <octahedronGeometry args={[0.28, 0]} />
            <meshStandardMaterial
              color="#A8F0FF"
              emissive="#25C8F5"
              emissiveIntensity={1.2}
              metalness={0.5}
              roughness={0.1}
            />
          </mesh>

          <mesh ref={ringRef} rotation={[Math.PI / 2.4, 0.2, 0]}>
            <torusGeometry args={[1.42, 0.014, 12, 72]} />
            <meshStandardMaterial
              color="#25C8F5"
              emissive="#25C8F5"
              emissiveIntensity={0.8}
              metalness={0.85}
              roughness={0.2}
            />
          </mesh>
        </group>
      </Float>
    </>
  );
}

function NeuralNetworkMesh() {
  const groupRef = useRef<THREE.Group>(null);
  const pulseRef = useRef<THREE.Mesh>(null);

  const { nodes, linesGeo } = useMemo(() => {
    const layers = [
      [-1.12, 0.56, 0.22],
      [-1.12, -0.56, -0.22],
      [-0.28, 0.88, -0.35],
      [-0.28, 0, 0.42],
      [-0.28, -0.88, -0.22],
      [0.58, 0.56, 0.32],
      [0.58, -0.56, -0.32],
      [1.24, 0, 0],
    ];
    const pts = layers.map((l) => new THREE.Vector3(l[0], l[1], l[2]));
    const edges: number[] = [];
    for (let i = 0; i < pts.length; i++) {
      for (let j = i + 1; j < pts.length; j++) {
        if (pts[i].distanceTo(pts[j]) < 1.48) {
          edges.push(pts[i].x, pts[i].y, pts[i].z, pts[j].x, pts[j].y, pts[j].z);
        }
      }
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.Float32BufferAttribute(edges, 3));
    return { nodes: pts, linesGeo: geo };
  }, []);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(t * 0.5) * 0.42;
      groupRef.current.rotation.x = Math.cos(t * 0.35) * 0.14;
    }
    if (pulseRef.current) {
      const s = 1 + Math.sin(t * 2.4) * 0.16;
      pulseRef.current.scale.setScalar(s);
    }
  });

  return (
    <>
      <Environment resolution={64}>
        <Lightformer
          form="rect"
          intensity={2.8}
          color="#9168F5"
          position={[3, 3, 4]}
          scale={[4, 2, 1]}
          target={[0, 0, 0]}
        />
        <Lightformer
          form="ring"
          intensity={2}
          color="#25C8F5"
          position={[-3, -2, 3]}
          scale={3}
        />
      </Environment>
      <ambientLight intensity={0.4} />
      <pointLight position={[3, 3, 3]} intensity={2.2} color="#9168F5" />

      <Float speed={1.8} rotationIntensity={0.2} floatIntensity={0.28}>
        <group ref={groupRef}>
          <lineSegments geometry={linesGeo}>
            <lineBasicMaterial
              color="#9168F5"
              transparent
              opacity={0.65}
              blending={THREE.AdditiveBlending}
            />
          </lineSegments>

          {nodes.map((pos, idx) => (
            <mesh key={idx} position={pos}>
              <sphereGeometry args={[idx === 3 ? 0.15 : 0.1, 16, 16]} />
              <meshPhysicalMaterial
                color={idx % 2 === 0 ? "#9168F5" : "#25C8F5"}
                emissive={idx % 2 === 0 ? "#9168F5" : "#25C8F5"}
                emissiveIntensity={0.85}
                roughness={0.12}
                metalness={0.4}
                clearcoat={1}
              />
            </mesh>
          ))}

          {/* Pulsing Central Halo */}
          <mesh ref={pulseRef} position={[-0.28, 0, 0.42]}>
            <torusGeometry args={[0.28, 0.012, 12, 48]} />
            <meshBasicMaterial color="#A8F0FF" transparent opacity={0.65} />
          </mesh>
        </group>
      </Float>
    </>
  );
}

function useContainerInView(ref: React.RefObject<HTMLDivElement | null>) {
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { rootMargin: "120px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [ref]);

  return inView;
}

export function CyberShieldCanvas() {
  const { reducedMotion } = useTheme();
  const containerRef = useRef<HTMLDivElement>(null);
  const inView = useContainerInView(containerRef);

  if (reducedMotion) {
    return (
      <div className="flex h-full w-full items-center justify-center rounded-xl border border-[#25C8F5]/20 bg-[#25C8F5]/5">
        <div className="h-16 w-16 rounded-2xl border border-[#25C8F5]/50 bg-[#25C8F5]/10" />
      </div>
    );
  }

  return (
    <div ref={containerRef} className="h-full w-full">
      <Canvas
        frameloop={inView ? "always" : "never"}
        dpr={[1, 1.35]}
        camera={{ position: [0, 0, 3.8], fov: 40 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        className="h-full w-full"
      >
        <CyberShieldMesh />
      </Canvas>
    </div>
  );
}

export function NeuralNetworkCanvas() {
  const { reducedMotion } = useTheme();
  const containerRef = useRef<HTMLDivElement>(null);
  const inView = useContainerInView(containerRef);

  if (reducedMotion) {
    return (
      <div className="flex h-full w-full items-center justify-center rounded-xl border border-[#9168F5]/20 bg-[#9168F5]/5">
        <div className="h-16 w-16 rounded-full border border-[#9168F5]/50 bg-[#9168F5]/10" />
      </div>
    );
  }

  return (
    <div ref={containerRef} className="h-full w-full">
      <Canvas
        frameloop={inView ? "always" : "never"}
        dpr={[1, 1.35]}
        camera={{ position: [0, 0, 3.8], fov: 40 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        className="h-full w-full"
      >
        <NeuralNetworkMesh />
      </Canvas>
    </div>
  );
}
