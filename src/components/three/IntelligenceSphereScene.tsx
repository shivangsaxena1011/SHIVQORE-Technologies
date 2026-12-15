"use client";

import React, { useMemo, useRef } from "react";
import * as THREE from "three";
import { useFrame, useThree } from "@react-three/fiber";

interface IntelligenceSphereSceneProps {
  scrollProgressRef: React.MutableRefObject<number>;
  isMobile: boolean;
}

function buildFibonacciSphere(count: number, radius: number) {
  const pts: THREE.Vector3[] = [];
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < count; i++) {
    const y = 1 - (i / (count - 1)) * 2;
    const r = Math.sqrt(Math.max(0, 1 - y * y));
    const theta = goldenAngle * i;
    pts.push(
      new THREE.Vector3(
        Math.cos(theta) * r * radius,
        y * radius,
        Math.sin(theta) * r * radius
      )
    );
  }
  return pts;
}

export function IntelligenceSphereScene({
  scrollProgressRef,
  isMobile,
}: IntelligenceSphereSceneProps) {
  const rootRef = useRef<THREE.Group>(null);
  const sphereGroupRef = useRef<THREE.Group>(null);
  const shieldClusterRef = useRef<THREE.Group>(null);
  const neuralClusterRef = useRef<THREE.Group>(null);
  const bridgeRef = useRef<THREE.LineSegments>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);
  const ring3Ref = useRef<THREE.Mesh>(null);
  const packetsRef = useRef<THREE.Group>(null);
  const pointsRef = useRef<THREE.Points>(null);

  const { pointer } = useThree();

  const particleCount = isMobile ? 110 : 240;
  const radius = 1.65;

  // Base Fibonacci positions + network connections
  const { basePositions, particleGeo, networkGeo, packetSeeds } = useMemo(() => {
    const base = buildFibonacciSphere(particleCount, radius);
    const posArray = new Float32Array(particleCount * 3);
    const colorArray = new Float32Array(particleCount * 3);

    const blue = new THREE.Color("#25C8F5");
    const violet = new THREE.Color("#9168F5");
    const ice = new THREE.Color("#A8F0FF");

    base.forEach((v, i) => {
      posArray[i * 3] = v.x;
      posArray[i * 3 + 1] = v.y;
      posArray[i * 3 + 2] = v.z;

      const c = i % 5 === 0 ? violet : i % 3 === 0 ? ice : blue;
      colorArray[i * 3] = c.r;
      colorArray[i * 3 + 1] = c.g;
      colorArray[i * 3 + 2] = c.b;
    });

    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute("position", new THREE.BufferAttribute(posArray, 3));
    pGeo.setAttribute("color", new THREE.BufferAttribute(colorArray, 3));

    // Build fine network edges between neighboring points
    const maxDist = isMobile ? 0.78 : 0.58;
    const linePositions: number[] = [];
    for (let i = 0; i < base.length; i++) {
      let connections = 0;
      for (let j = i + 1; j < base.length; j++) {
        if (connections >= 4) break;
        if (base[i].distanceTo(base[j]) < maxDist) {
          linePositions.push(base[i].x, base[i].y, base[i].z);
          linePositions.push(base[j].x, base[j].y, base[j].z);
          connections++;
        }
      }
    }

    const nGeo = new THREE.BufferGeometry();
    nGeo.setAttribute(
      "position",
      new THREE.Float32BufferAttribute(linePositions, 3)
    );

    const seeds = Array.from({ length: isMobile ? 6 : 12 }, (_, idx) => ({
      angleOffset: (idx / (isMobile ? 6 : 12)) * Math.PI * 2,
      speed: 0.45 + (idx % 3) * 0.22,
      ringIndex: idx % 3,
    }));

    return {
      basePositions: base,
      particleGeo: pGeo,
      networkGeo: nGeo,
      packetSeeds: seeds,
    };
  }, [particleCount, isMobile]);

  // Dual-system bridge lines (connects Cyber Shield cluster on left to AI Neural cluster on right)
  const bridgeGeo = useMemo(() => {
    const pts: number[] = [];
    for (let i = 0; i < 10; i++) {
      const y = ((i - 4.5) / 4.5) * 0.65;
      const z = Math.sin(i * 1.1) * 0.25;
      pts.push(-0.95, y, z, 0.95, -y * 0.6, -z);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(pts, 3));
    return g;
  }, []);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    const scroll = THREE.MathUtils.clamp(scrollProgressRef.current, 0, 1);

    // Subtle mouse parallax on desktop
    if (rootRef.current) {
      const targetRotY = isMobile ? 0 : pointer.x * 0.22;
      const targetRotX = isMobile ? 0 : -pointer.y * 0.14;
      rootRef.current.rotation.y = THREE.MathUtils.lerp(
        rootRef.current.rotation.y,
        targetRotY,
        0.05
      );
      rootRef.current.rotation.x = THREE.MathUtils.lerp(
        rootRef.current.rotation.x,
        targetRotX,
        0.05
      );
    }

    // Main sphere rotation & organic particle breathing
    if (sphereGroupRef.current) {
      sphereGroupRef.current.rotation.y += delta * 0.14;
      sphereGroupRef.current.rotation.z = Math.sin(t * 0.2) * 0.06;

      // Scale down slightly and fade into dual-system as user scrolls
      const sphereScale = THREE.MathUtils.lerp(1, 0.45, scroll);
      sphereGroupRef.current.scale.setScalar(sphereScale);
      sphereGroupRef.current.position.y = THREE.MathUtils.lerp(0, 0.2, scroll);
    }

    // Organic particle motion
    if (pointsRef.current) {
      const posAttr = pointsRef.current.geometry.getAttribute(
        "position"
      ) as THREE.BufferAttribute;
      for (let i = 0; i < basePositions.length; i++) {
        const b = basePositions[i];
        const wave = Math.sin(t * 1.15 + i * 0.37) * 0.035;
        const factor = 1 + wave;
        posAttr.setXYZ(i, b.x * factor, b.y * factor, b.z * factor);
      }
      posAttr.needsUpdate = true;
    }

    // Orbital rings at different speeds
    if (ring1Ref.current) ring1Ref.current.rotation.z += delta * 0.28;
    if (ring2Ref.current) ring2Ref.current.rotation.z -= delta * 0.19;
    if (ring3Ref.current) ring3Ref.current.rotation.y += delta * 0.22;

    // Moving data packets along orbital rings
    if (packetsRef.current) {
      packetsRef.current.children.forEach((child, idx) => {
        const seed = packetSeeds[idx];
        if (!seed) return;
        const angle = t * seed.speed + seed.angleOffset;
        const r =
          seed.ringIndex === 0 ? 2.05 : seed.ringIndex === 1 ? 2.28 : 2.48;
        if (seed.ringIndex === 0) {
          child.position.set(
            Math.cos(angle) * r,
            Math.sin(angle) * r * 0.55,
            Math.sin(angle) * r * 0.42
          );
        } else if (seed.ringIndex === 1) {
          child.position.set(
            Math.cos(angle) * r * 0.85,
            Math.sin(angle) * r,
            Math.cos(angle) * r * 0.48
          );
        } else {
          child.position.set(
            Math.sin(angle) * r * 0.65,
            Math.cos(angle) * r * 0.45,
            Math.cos(angle) * r
          );
        }
      });
    }

    // Dual-system transition on scroll (Cybersecurity Shield <-> AI Neural Core)
    const dualReveal = THREE.MathUtils.smoothstep(scroll, 0.22, 0.85);
    if (shieldClusterRef.current && neuralClusterRef.current) {
      shieldClusterRef.current.position.x = THREE.MathUtils.lerp(
        0,
        -1.35,
        dualReveal
      );
      shieldClusterRef.current.scale.setScalar(
        THREE.MathUtils.lerp(0.001, 0.92, dualReveal)
      );
      shieldClusterRef.current.rotation.y = t * 0.35;

      neuralClusterRef.current.position.x = THREE.MathUtils.lerp(
        0,
        1.35,
        dualReveal
      );
      neuralClusterRef.current.scale.setScalar(
        THREE.MathUtils.lerp(0.001, 0.92, dualReveal)
      );
      neuralClusterRef.current.rotation.y = -t * 0.3;
    }

    if (bridgeRef.current) {
      const mat = bridgeRef.current.material as THREE.LineBasicMaterial;
      mat.opacity = dualReveal * 0.55;
    }
  });

  return (
    <>
      <ambientLight intensity={0.45} />
      <pointLight position={[4, 4, 4]} intensity={2.2} color="#25C8F5" />
      <pointLight position={[-4, -3, 3]} intensity={1.8} color="#9168F5" />
      <pointLight position={[0, 2, -4]} intensity={1.1} color="#A8F0FF" />

      <group ref={rootRef}>
        {/* Primary Intelligence Sphere */}
        <group ref={sphereGroupRef}>
          {/* Transparent glass-like inner core */}
          <mesh>
            <icosahedronGeometry args={[0.92, 1]} />
            <meshPhysicalMaterial
              color="#111B31"
              emissive="#25C8F5"
              emissiveIntensity={0.14}
              roughness={0.15}
              metalness={0.1}
              transparent
              opacity={0.42}
              transmission={0.55}
              ior={1.45}
            />
          </mesh>

          {/* Subtle wireframe geometric cage */}
          <mesh>
            <icosahedronGeometry args={[1.18, 1]} />
            <meshBasicMaterial
              color="#9168F5"
              wireframe
              transparent
              opacity={0.16}
            />
          </mesh>

          {/* Fibonacci particle cloud */}
          <points ref={pointsRef} geometry={particleGeo}>
            <pointsMaterial
              size={isMobile ? 0.055 : 0.045}
              vertexColors
              transparent
              opacity={0.9}
              sizeAttenuation
            />
          </points>

          {/* Fine glowing network connections */}
          <lineSegments geometry={networkGeo}>
            <lineBasicMaterial
              color="#25C8F5"
              transparent
              opacity={0.22}
            />
          </lineSegments>

          {/* Orbital Ring 1 */}
          <mesh ref={ring1Ref} rotation={[Math.PI / 3, 0.3, 0]}>
            <torusGeometry args={[2.05, 0.008, 12, 96]} />
            <meshBasicMaterial color="#25C8F5" transparent opacity={0.45} />
          </mesh>

          {/* Orbital Ring 2 */}
          <mesh ref={ring2Ref} rotation={[-Math.PI / 4, -0.45, 0.2]}>
            <torusGeometry args={[2.28, 0.007, 12, 96]} />
            <meshBasicMaterial color="#9168F5" transparent opacity={0.38} />
          </mesh>

          {/* Orbital Ring 3 */}
          <mesh ref={ring3Ref} rotation={[Math.PI / 6, Math.PI / 2.5, 0]}>
            <torusGeometry args={[2.48, 0.006, 12, 96]} />
            <meshBasicMaterial color="#A8F0FF" transparent opacity={0.25} />
          </mesh>

          {/* Orbiting data packets */}
          <group ref={packetsRef}>
            {packetSeeds.map((seed, idx) => (
              <mesh key={idx}>
                <sphereGeometry args={[0.032, 8, 8]} />
                <meshBasicMaterial
                  color={seed.ringIndex === 1 ? "#9168F5" : "#A8F0FF"}
                />
              </mesh>
            ))}
          </group>
        </group>

        {/* Scroll-revealed Dual System: Left = Cybersecurity Shield Node */}
        <group ref={shieldClusterRef} scale={0.001}>
          <mesh>
            <octahedronGeometry args={[0.72, 1]} />
            <meshBasicMaterial
              color="#25C8F5"
              wireframe
              transparent
              opacity={0.65}
            />
          </mesh>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.92, 0.014, 12, 48]} />
            <meshBasicMaterial color="#A8F0FF" transparent opacity={0.55} />
          </mesh>
        </group>

        {/* Scroll-revealed Dual System: Right = AI Neural Core Node */}
        <group ref={neuralClusterRef} scale={0.001}>
          <mesh>
            <dodecahedronGeometry args={[0.68, 0]} />
            <meshBasicMaterial
              color="#9168F5"
              wireframe
              transparent
              opacity={0.7}
            />
          </mesh>
          <mesh>
            <sphereGeometry args={[0.26, 16, 16]} />
            <meshBasicMaterial color="#A8F0FF" transparent opacity={0.8} />
          </mesh>
        </group>

        {/* Connecting data bridges between dual systems */}
        <lineSegments ref={bridgeRef} geometry={bridgeGeo}>
          <lineBasicMaterial color="#25C8F5" transparent opacity={0} />
        </lineSegments>
      </group>
    </>
  );
}
