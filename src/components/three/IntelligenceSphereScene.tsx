"use client";

import React, { useMemo, useRef } from "react";
import * as THREE from "three";
import { useFrame, useThree } from "@react-three/fiber";
import { Environment, Float, Lightformer } from "@react-three/drei";

interface IntelligenceSphereSceneProps {
  scrollProgressRef: React.MutableRefObject<number>;
  isMobile: boolean;
}

const coreVertexShader = /* glsl */ `
  uniform float uTime;
  uniform float uHover;
  varying vec3 vNormal;
  varying vec3 vViewPosition;
  varying float vDisplacement;

  // Compact 3D hash-based noise for smooth organic displacement
  vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
  vec4 mod289(vec4 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
  vec4 permute(vec4 x) { return mod289(((x * 34.0) + 1.0) * x); }
  vec4 taylorInvSqrt(vec4 r) { return 1.79284291400159 - 0.85373472095314 * r; }

  float snoise(vec3 v) {
    const vec2 C = vec2(1.0 / 6.0, 1.0 / 3.0);
    const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);
    vec3 i  = floor(v + dot(v, C.yyy));
    vec3 x0 = v - i + dot(i, C.xxx);
    vec3 g = step(x0.yzx, x0.xyz);
    vec3 l = 1.0 - g;
    vec3 i1 = min(g.xyz, l.zxy);
    vec3 i2 = max(g.xyz, l.zxy);
    vec3 x1 = x0 - i1 + C.xxx;
    vec3 x2 = x0 - i2 + C.yyy;
    vec3 x3 = x0 - D.yyy;
    i = mod289(i);
    vec4 p = permute(permute(permute(
              i.z + vec4(0.0, i1.z, i2.z, 1.0))
            + i.y + vec4(0.0, i1.y, i2.y, 1.0))
            + i.x + vec4(0.0, i1.x, i2.x, 1.0));
    float n_ = 0.142857142857;
    vec3 ns = n_ * D.wyz - D.xzx;
    vec4 j = p - 49.0 * floor(p * ns.z * ns.z);
    vec4 x_ = floor(j * ns.z);
    vec4 y_ = floor(j - 7.0 * x_);
    vec4 x = x_ * ns.x + ns.yyyy;
    vec4 y = y_ * ns.x + ns.yyyy;
    vec4 h = 1.0 - abs(x) - abs(y);
    vec4 b0 = vec4(x.xy, y.xy);
    vec4 b1 = vec4(x.zw, y.zw);
    vec4 s0 = floor(b0) * 2.0 + 1.0;
    vec4 s1 = floor(b1) * 2.0 + 1.0;
    vec4 sh = -step(h, vec4(0.0));
    vec4 a0 = b0.xzyw + s0.xzyw * sh.xxyy;
    vec4 a1 = b1.xzyw + s1.xzyw * sh.zzww;
    vec3 p0 = vec3(a0.xy, h.x);
    vec3 p1 = vec3(a0.zw, h.y);
    vec3 p2 = vec3(a1.xy, h.z);
    vec3 p3 = vec3(a1.zw, h.w);
    vec4 norm = taylorInvSqrt(vec4(dot(p0,p0), dot(p1,p1), dot(p2,p2), dot(p3,p3)));
    p0 *= norm.x; p1 *= norm.y; p2 *= norm.z; p3 *= norm.w;
    vec4 m = max(0.6 - vec4(dot(x0,x0), dot(x1,x1), dot(x2,x2), dot(x3,x3)), 0.0);
    m = m * m;
    return 42.0 * dot(m*m, vec4(dot(p0,x0), dot(p1,x1), dot(p2,x2), dot(p3,x3)));
  }

  void main() {
    float n = snoise(position * 1.45 + vec3(uTime * 0.32, uTime * 0.24, -uTime * 0.2));
    float amp = 0.095 + uHover * 0.04;
    vec3 displaced = position + normal * (n * amp);
    vDisplacement = n;
    vNormal = normalize(normalMatrix * normal);
    vec4 mvPos = modelViewMatrix * vec4(displaced, 1.0);
    vViewPosition = -mvPos.xyz;
    gl_Position = projectionMatrix * mvPos;
  }
`;

const coreFragmentShader = /* glsl */ `
  uniform float uTime;
  varying vec3 vNormal;
  varying vec3 vViewPosition;
  varying float vDisplacement;

  void main() {
    vec3 normal = normalize(vNormal);
    vec3 viewDir = normalize(vViewPosition);
    float fresnel = pow(1.0 - max(dot(normal, viewDir), 0.0), 2.4);

    vec3 deepCore = vec3(0.04, 0.07, 0.16);
    vec3 electricBlue = vec3(0.145, 0.784, 0.961);
    vec3 violet = vec3(0.569, 0.408, 0.961);
    vec3 iceBlue = vec3(0.659, 0.941, 1.0);

    float wave = 0.5 + 0.5 * sin(vDisplacement * 4.5 + uTime * 1.2);
    vec3 energy = mix(electricBlue, violet, wave);
    vec3 color = mix(deepCore, energy, 0.35 + fresnel * 0.85);
    color += iceBlue * pow(fresnel, 3.6) * 0.7;

    float alpha = 0.86 + fresnel * 0.14;
    gl_FragColor = vec4(color, alpha);
  }
`;

function createSoftGlowTexture(): THREE.CanvasTexture | null {
  if (typeof document === "undefined") return null;
  const size = 64;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;
  const grad = ctx.createRadialGradient(
    size / 2,
    size / 2,
    0,
    size / 2,
    size / 2,
    size / 2
  );
  grad.addColorStop(0, "rgba(255,255,255,1)");
  grad.addColorStop(0.28, "rgba(168,240,255,0.85)");
  grad.addColorStop(0.65, "rgba(37,200,245,0.22)");
  grad.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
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
  const heroCoreGroupRef = useRef<THREE.Group>(null);
  const shardsGroupRef = useRef<THREE.Group>(null);
  const gimbal1Ref = useRef<THREE.Mesh>(null);
  const gimbal2Ref = useRef<THREE.Mesh>(null);
  const gimbal3Ref = useRef<THREE.Mesh>(null);
  const pointsRef = useRef<THREE.Points>(null);
  const packetsRef = useRef<THREE.Group>(null);
  const shieldClusterRef = useRef<THREE.Group>(null);
  const neuralClusterRef = useRef<THREE.Group>(null);
  const bridgeRef = useRef<THREE.LineSegments>(null);
  const shaderMatRef = useRef<THREE.ShaderMaterial>(null);

  const { pointer } = useThree();
  const particleCount = isMobile ? 120 : 260;
  const glowTex = useMemo(() => createSoftGlowTexture(), []);

  const shaderUniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uHover: { value: 0 },
    }),
    []
  );

  // Orbiting obsidian-titanium monolith shards (inspired by Awwwards SOTD)
  const shardTransforms = useMemo(() => {
    const count = isMobile ? 8 : 14;
    return Array.from({ length: count }, (_, i) => {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / count);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      const dist = 1.68 + (i % 3) * 0.16;
      return {
        pos: new THREE.Vector3(
          Math.sin(phi) * Math.cos(theta) * dist,
          Math.cos(phi) * dist * 0.85,
          Math.sin(phi) * Math.sin(theta) * dist
        ),
        rot: new THREE.Euler(i * 0.7, i * 1.1, i * 0.4),
        scale: 0.11 + (i % 3) * 0.035,
      };
    });
  }, [isMobile]);

  const { basePositions, particleGeo, networkGeo, packetSeeds } = useMemo(() => {
    const base = buildFibonacciSphere(particleCount, 1.92);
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

    const maxDist = isMobile ? 0.82 : 0.62;
    const linePositions: number[] = [];
    for (let i = 0; i < base.length; i++) {
      let links = 0;
      for (let j = i + 1; j < base.length; j++) {
        if (links >= 3) break;
        if (base[i].distanceTo(base[j]) < maxDist) {
          linePositions.push(base[i].x, base[i].y, base[i].z);
          linePositions.push(base[j].x, base[j].y, base[j].z);
          links++;
        }
      }
    }
    const nGeo = new THREE.BufferGeometry();
    nGeo.setAttribute("position", new THREE.Float32BufferAttribute(linePositions, 3));

    const seeds = Array.from({ length: isMobile ? 6 : 12 }, (_, idx) => ({
      offset: (idx / (isMobile ? 6 : 12)) * Math.PI * 2,
      speed: 0.55 + (idx % 3) * 0.25,
      ring: idx % 3,
    }));

    return {
      basePositions: base,
      particleGeo: pGeo,
      networkGeo: nGeo,
      packetSeeds: seeds,
    };
  }, [particleCount, isMobile]);

  const bridgeGeo = useMemo(() => {
    const pts: number[] = [];
    for (let i = 0; i < 12; i++) {
      const y = ((i - 5.5) / 5.5) * 0.65;
      const z = Math.sin(i * 1.2) * 0.28;
      pts.push(-1.05, y, z, 1.05, -y * 0.55, -z);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(pts, 3));
    return g;
  }, []);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    const scroll = THREE.MathUtils.clamp(scrollProgressRef.current, 0, 1);

    if (shaderMatRef.current) {
      shaderMatRef.current.uniforms.uTime.value = t;
      const pointerMag = isMobile ? 0 : Math.min(1, Math.hypot(pointer.x, pointer.y));
      shaderMatRef.current.uniforms.uHover.value = THREE.MathUtils.lerp(
        shaderMatRef.current.uniforms.uHover.value,
        pointerMag,
        0.08
      );
    }

    if (rootRef.current) {
      const targetRotY = isMobile ? 0 : pointer.x * 0.28;
      const targetRotX = isMobile ? 0 : -pointer.y * 0.18;
      rootRef.current.rotation.y = THREE.MathUtils.lerp(
        rootRef.current.rotation.y,
        targetRotY,
        0.055
      );
      rootRef.current.rotation.x = THREE.MathUtils.lerp(
        rootRef.current.rotation.x,
        targetRotX,
        0.055
      );
    }

    if (heroCoreGroupRef.current) {
      heroCoreGroupRef.current.rotation.y += delta * 0.12;
      const heroScale = THREE.MathUtils.lerp(1, 0.38, scroll);
      heroCoreGroupRef.current.scale.setScalar(heroScale);
    }

    if (shardsGroupRef.current) {
      shardsGroupRef.current.rotation.y -= delta * 0.16;
      shardsGroupRef.current.rotation.x = Math.sin(t * 0.25) * 0.1;
    }

    if (gimbal1Ref.current) gimbal1Ref.current.rotation.z += delta * 0.34;
    if (gimbal2Ref.current) gimbal2Ref.current.rotation.z -= delta * 0.24;
    if (gimbal3Ref.current) gimbal3Ref.current.rotation.y += delta * 0.28;

    if (pointsRef.current) {
      const posAttr = pointsRef.current.geometry.getAttribute(
        "position"
      ) as THREE.BufferAttribute;
      for (let i = 0; i < basePositions.length; i++) {
        const b = basePositions[i];
        const wave = 1 + Math.sin(t * 1.2 + i * 0.41) * 0.04;
        posAttr.setXYZ(i, b.x * wave, b.y * wave, b.z * wave);
      }
      posAttr.needsUpdate = true;
    }

    if (packetsRef.current) {
      packetsRef.current.children.forEach((child, idx) => {
        const s = packetSeeds[idx];
        if (!s) return;
        const a = t * s.speed + s.offset;
        const r = s.ring === 0 ? 2.15 : s.ring === 1 ? 2.38 : 2.58;
        if (s.ring === 0) {
          child.position.set(Math.cos(a) * r, Math.sin(a) * r * 0.52, Math.sin(a) * r * 0.44);
        } else if (s.ring === 1) {
          child.position.set(Math.cos(a) * r * 0.84, Math.sin(a) * r, Math.cos(a) * r * 0.48);
        } else {
          child.position.set(Math.sin(a) * r * 0.62, Math.cos(a) * r * 0.45, Math.cos(a) * r);
        }
      });
    }

    // Dual-system scroll morph (Cybersecurity Monolith <-> AI Neural Core)
    const dualReveal = THREE.MathUtils.smoothstep(scroll, 0.22, 0.85);
    if (shieldClusterRef.current && neuralClusterRef.current) {
      shieldClusterRef.current.position.x = THREE.MathUtils.lerp(0, -1.42, dualReveal);
      shieldClusterRef.current.scale.setScalar(THREE.MathUtils.lerp(0.001, 0.95, dualReveal));
      shieldClusterRef.current.rotation.y = t * 0.35;

      neuralClusterRef.current.position.x = THREE.MathUtils.lerp(0, 1.42, dualReveal);
      neuralClusterRef.current.scale.setScalar(THREE.MathUtils.lerp(0.001, 0.95, dualReveal));
      neuralClusterRef.current.rotation.y = -t * 0.3;
    }

    if (bridgeRef.current) {
      const mat = bridgeRef.current.material as THREE.LineBasicMaterial;
      mat.opacity = dualReveal * 0.65;
    }
  });

  return (
    <>
      {/* Studio HDRI Lightformers for liquid-titanium & glass reflections */}
      <Environment resolution={128}>
        <Lightformer
          form="ring"
          intensity={2.4}
          color="#25C8F5"
          position={[0, 4, 2]}
          scale={5}
          rotation={[Math.PI / 2, 0, 0]}
        />
        <Lightformer
          form="rect"
          intensity={2.8}
          color="#9168F5"
          position={[-5, 1, 3]}
          scale={[6, 2, 1]}
          target={[0, 0, 0]}
        />
        <Lightformer
          form="rect"
          intensity={2.2}
          color="#A8F0FF"
          position={[5, -2, 3]}
          scale={[4, 4, 1]}
          target={[0, 0, 0]}
        />
      </Environment>

      <ambientLight intensity={0.35} />
      <pointLight position={[4, 4, 4]} intensity={2.6} color="#25C8F5" />
      <pointLight position={[-4, -3, 3]} intensity={2.1} color="#9168F5" />

      <group ref={rootRef}>
        <Float speed={1.5} rotationIntensity={0.18} floatIntensity={0.28}>
          <group ref={heroCoreGroupRef}>
            {/* Custom GLSL Iridescent Intelligence Kernel */}
            <mesh>
              <icosahedronGeometry args={[0.92, isMobile ? 16 : 32]} />
              <shaderMaterial
                ref={shaderMatRef}
                vertexShader={coreVertexShader}
                fragmentShader={coreFragmentShader}
                uniforms={shaderUniforms}
                transparent
              />
            </mesh>

            {/* Refractive Glass Outer Shell */}
            <mesh>
              <icosahedronGeometry args={[1.24, 2]} />
              <meshPhysicalMaterial
                color="#0E172B"
                roughness={0.08}
                metalness={0.15}
                transmission={0.78}
                thickness={0.8}
                ior={1.48}
                clearcoat={1}
                clearcoatRoughness={0.1}
                transparent
                opacity={0.55}
              />
            </mesh>

            {/* Orbiting Anodized Obsidian-Titanium Shards */}
            <group ref={shardsGroupRef}>
              {shardTransforms.map((s, idx) => (
                <mesh
                  key={idx}
                  position={s.pos}
                  rotation={s.rot}
                  scale={s.scale}
                >
                  <octahedronGeometry args={[1, 0]} />
                  <meshStandardMaterial
                    color="#111B31"
                    metalness={0.92}
                    roughness={0.18}
                    emissive={idx % 2 === 0 ? "#25C8F5" : "#9168F5"}
                    emissiveIntensity={0.22}
                  />
                </mesh>
              ))}
            </group>

            {/* Luminous Soft-Sprite Particle Constellation */}
            <points ref={pointsRef} geometry={particleGeo}>
              <pointsMaterial
                map={glowTex ?? undefined}
                size={isMobile ? 0.12 : 0.1}
                vertexColors
                transparent
                opacity={0.92}
                depthWrite={false}
                blending={THREE.AdditiveBlending}
                sizeAttenuation
              />
            </points>

            {/* Fine Network Edges */}
            <lineSegments geometry={networkGeo}>
              <lineBasicMaterial
                color="#25C8F5"
                transparent
                opacity={0.18}
                blending={THREE.AdditiveBlending}
              />
            </lineSegments>

            {/* Precision Metallic Gimbal Rings */}
            <mesh ref={gimbal1Ref} rotation={[Math.PI / 3, 0.3, 0]}>
              <torusGeometry args={[2.15, 0.014, 16, 110]} />
              <meshStandardMaterial
                color="#25C8F5"
                emissive="#25C8F5"
                emissiveIntensity={0.75}
                metalness={0.85}
                roughness={0.2}
              />
            </mesh>
            <mesh ref={gimbal2Ref} rotation={[-Math.PI / 4, -0.45, 0.2]}>
              <torusGeometry args={[2.38, 0.011, 16, 110]} />
              <meshStandardMaterial
                color="#9168F5"
                emissive="#9168F5"
                emissiveIntensity={0.65}
                metalness={0.85}
                roughness={0.2}
              />
            </mesh>
            <mesh ref={gimbal3Ref} rotation={[Math.PI / 6, Math.PI / 2.5, 0]}>
              <torusGeometry args={[2.58, 0.008, 12, 110]} />
              <meshBasicMaterial color="#A8F0FF" transparent opacity={0.32} />
            </mesh>

            {/* Orbiting Energy Packets */}
            <group ref={packetsRef}>
              {packetSeeds.map((seed, idx) => (
                <mesh key={idx}>
                  <sphereGeometry args={[0.042, 10, 10]} />
                  <meshBasicMaterial
                    color={seed.ring === 1 ? "#9168F5" : "#A8F0FF"}
                  />
                </mesh>
              ))}
            </group>
          </group>
        </Float>

        {/* Scroll-revealed Dual System: Left = Cybersecurity Titanium/Cyan Monolith */}
        <group ref={shieldClusterRef} scale={0.001}>
          <mesh>
            <octahedronGeometry args={[0.72, 0]} />
            <meshStandardMaterial
              color="#10182A"
              metalness={0.9}
              roughness={0.15}
              emissive="#25C8F5"
              emissiveIntensity={0.35}
            />
          </mesh>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.96, 0.018, 12, 64]} />
            <meshBasicMaterial color="#25C8F5" transparent opacity={0.75} />
          </mesh>
        </group>

        {/* Scroll-revealed Dual System: Right = AI Neural Kernel */}
        <group ref={neuralClusterRef} scale={0.001}>
          <mesh>
            <dodecahedronGeometry args={[0.65, 0]} />
            <meshStandardMaterial
              color="#141F36"
              metalness={0.85}
              roughness={0.18}
              emissive="#9168F5"
              emissiveIntensity={0.45}
            />
          </mesh>
          <mesh>
            <sphereGeometry args={[0.28, 16, 16]} />
            <meshBasicMaterial color="#A8F0FF" />
          </mesh>
        </group>

        <lineSegments ref={bridgeRef} geometry={bridgeGeo}>
          <lineBasicMaterial
            color="#25C8F5"
            transparent
            opacity={0}
            blending={THREE.AdditiveBlending}
          />
        </lineSegments>
      </group>
    </>
  );
}
