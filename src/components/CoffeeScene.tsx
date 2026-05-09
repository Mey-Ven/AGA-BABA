"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import {
  Float,
  Environment,
  ContactShadows,
  PresentationControls,
} from "@react-three/drei";
import { useRef, useState, useMemo, useEffect } from "react";
import * as THREE from "three";

// ─────────────────────────────────────────────────────────────────
// SCÈNE 1 — TASSE DE CAFÉ  (LatheGeometry = forme vraiment arrondie)
// ─────────────────────────────────────────────────────────────────

function Steam({ delay, xOff }: { delay: number; xOff: number }) {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((s) => {
    if (!ref.current) return;
    const t = (s.clock.elapsedTime + delay) % 3;
    ref.current.position.y = 0.65 + t * 0.55;
    ref.current.position.x = xOff + Math.sin(t * 2.8) * 0.1;
    (ref.current.material as THREE.MeshStandardMaterial).opacity = Math.max(
      0,
      0.3 - t * 0.11
    );
    ref.current.scale.setScalar(0.18 + t * 0.28);
  });
  return (
    <mesh ref={ref} position={[xOff, 0.65, 0]}>
      <sphereGeometry args={[0.2, 8, 8]} />
      <meshStandardMaterial
        color="#f0e8d8"
        transparent
        opacity={0.3}
        roughness={1}
        depthWrite={false}
      />
    </mesh>
  );
}

function CoffeeCup() {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((s) => {
    if (!groupRef.current) return;
    const t = s.clock.elapsedTime;
    groupRef.current.rotation.y = t * 0.28;                   // spin horizontal continu
    groupRef.current.rotation.x = Math.sin(t * 0.18) * 0.3;  // balancement vertical doux
  });

  // Profil de révolution : points (rayon, y) de bas en haut
  // → LatheGeometry tourne ça sur 360° → forme de tasse naturelle
  const cupProfile = useMemo(
    () => [
      new THREE.Vector2(0.53, -0.64),
      new THREE.Vector2(0.55, -0.48),
      new THREE.Vector2(0.57, -0.2),
      new THREE.Vector2(0.60, 0.08),
      new THREE.Vector2(0.65, 0.38),
      new THREE.Vector2(0.69, 0.56),
    ],
    []
  );

  // Profil de la soucoupe
  const saucerProfile = useMemo(
    () => [
      new THREE.Vector2(0.0, -0.9),
      new THREE.Vector2(0.2, -0.895),
      new THREE.Vector2(0.55, -0.885),
      new THREE.Vector2(0.78, -0.872),
      new THREE.Vector2(0.88, -0.858),
      new THREE.Vector2(0.9, -0.83),
      new THREE.Vector2(0.88, -0.81),
      new THREE.Vector2(0.75, -0.805),
      new THREE.Vector2(0.56, -0.802),
      new THREE.Vector2(0.3, -0.805),
      new THREE.Vector2(0.0, -0.81),
    ],
    []
  );

  const darkBrown = "#2a1a0a";
  const goldColor = "#c9a35a";

  return (
    <group ref={groupRef}>
      {/* ── Soucoupe (LatheGeometry) ── */}
      <mesh receiveShadow>
        <latheGeometry args={[saucerProfile, 64]} />
        <meshStandardMaterial
          color="#2e1c0c"
          roughness={0.2}
          metalness={0.55}
          side={THREE.DoubleSide}
        />
      </mesh>
      {/* Bord doré de la soucoupe */}
      <mesh position={[0, -0.81, 0]}>
        <torusGeometry args={[0.86, 0.022, 8, 64]} />
        <meshStandardMaterial color={goldColor} roughness={0.1} metalness={0.95} />
      </mesh>

      {/* ── Corps de la tasse (LatheGeometry) ── */}
      <mesh castShadow>
        <latheGeometry args={[cupProfile, 64]} />
        <meshStandardMaterial
          color={darkBrown}
          roughness={0.15}
          metalness={0.65}
        />
      </mesh>
      {/* Fond de la tasse */}
      <mesh position={[0, -0.64, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.52, 48]} />
        <meshStandardMaterial color={darkBrown} roughness={0.15} metalness={0.65} />
      </mesh>
      {/* Bord doré du haut */}
      <mesh position={[0, 0.58, 0]}>
        <torusGeometry args={[0.67, 0.032, 10, 64]} />
        <meshStandardMaterial color={goldColor} roughness={0.1} metalness={0.95} />
      </mesh>

      {/* ── Café + crema ── */}
      <mesh position={[0, 0.54, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.63, 48]} />
        <meshStandardMaterial
          color="#1c0e05"
          roughness={0.04}
          metalness={0.08}
          emissive="#0e0602"
          emissiveIntensity={0.6}
        />
      </mesh>
      {/* Crema anneau */}
      <mesh position={[0, 0.555, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.2, 0.60, 48]} />
        <meshStandardMaterial
          color="#9e7030"
          roughness={0.5}
          transparent
          opacity={0.85}
        />
      </mesh>
      {/* Crema centre */}
      <mesh position={[0, 0.56, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.18, 32]} />
        <meshStandardMaterial
          color="#5c3010"
          roughness={0.65}
          transparent
          opacity={0.75}
        />
      </mesh>

      {/* ── Anse — rotation Z pour un D vertical sur le côté droit ── */}
      {/*
        ┌─ COMMENT AJUSTER L'ESPACE ENTRE L'ANSE ET LA TASSE ─────────┐
        │  position={[X,  Y,  0]}                                      │
        │            ↑                                                  │
        │   Augmenter X → anse plus loin de la tasse                   │
        │   Diminuer  X → anse plus proche (coller à la paroi)         │
        │                                                               │
        │  torusGeometry args={[R, tube, ...]}                         │
        │                       ↑    ↑                                  │
        │   R    → rayon de l'arc (taille du D)                        │
        │   tube → épaisseur du fil de l'anse                          │
        │                                                               │
        │  Règle : gap ≈ X − rayon_paroi_tasse(y) − tube              │
        │  Paroi tasse à y≈0  →  x ≈ 0.59                             │
        │  Donc X = 0.69 donne gap ≈ 0.05 (quasi collé)               │
        └──────────────────────────────────────────────────────────────┘
      */}
      <mesh
        position={[0.58, -0.02, 0]}
        rotation={[0, 0, -Math.PI / 2]}
        castShadow
      >
        <torusGeometry args={[0.27, 0.052, 12, 32, Math.PI]} />
        <meshStandardMaterial color={darkBrown} roughness={0.15} metalness={0.65} />
      </mesh>
      {/* Accent doré anse */}
      <mesh position={[0.58, -0.02, 0]} rotation={[0, 0, -Math.PI / 2]}>
        <torusGeometry args={[0.27, 0.057, 4, 32, Math.PI * 0.14]} />
        <meshStandardMaterial color={goldColor} roughness={0.1} metalness={0.95} />
      </mesh>

      {/* ── Vapeur ── */}
      {([-0.13, 0, 0.13] as number[]).map((x, i) => (
        <Steam key={i} delay={i * 0.8} xOff={x} />
      ))}
    </group>
  );
}

function CupScene() {
  return (
    <>
      <ambientLight intensity={0.3} />
      <directionalLight
        position={[3, 5, 4]}
        intensity={2.5}
        color="#f5e0a0"
        castShadow
        shadow-mapSize={[1024, 1024]}
      />
      <pointLight position={[-3, 2, -1]} intensity={1.8} color="#c9a35a" />
      <pointLight position={[2, -1, 3]} intensity={0.8} color="#ffe8b0" />
      <spotLight
        position={[0, 6, 3]}
        angle={0.35}
        penumbra={1}
        intensity={2.5}
        color="#fff8ec"
        castShadow
      />

      <Float speed={1.4} rotationIntensity={0} floatIntensity={0.18}>
        <CoffeeCup />
      </Float>

      <ContactShadows
        position={[0, -1.55, 0]}
        opacity={0.45}
        scale={4}
        blur={1.8}
        far={2}
        color="#150800"
      />
      <Environment preset="city" />
    </>
  );
}

// ─────────────────────────────────────────────────────────────────
// SCÈNE 2 — SPIRALE DE GRAINS
// ─────────────────────────────────────────────────────────────────

function GoldenOrb() {
  const orbRef = useRef<THREE.Mesh>(null);
  const ring1 = useRef<THREE.Mesh>(null);
  const ring2 = useRef<THREE.Mesh>(null);

  useFrame((s) => {
    const t = s.clock.elapsedTime;
    if (orbRef.current) {
      orbRef.current.scale.setScalar(1 + Math.sin(t * 1.8) * 0.07);
      (orbRef.current.material as THREE.MeshStandardMaterial).emissiveIntensity =
        0.6 + Math.sin(t * 2.2) * 0.2;
    }
    if (ring1.current) {
      ring1.current.rotation.x = t * 0.5;
      ring1.current.rotation.z = t * 0.2;
    }
    if (ring2.current) {
      ring2.current.rotation.z = t * 0.35;
      ring2.current.rotation.x = -t * 0.22;
    }
  });

  return (
    <group>
      <mesh ref={orbRef}>
        <sphereGeometry args={[0.35, 32, 32]} />
        <meshStandardMaterial
          color="#c9a35a"
          emissive="#c9a35a"
          emissiveIntensity={0.6}
          roughness={0.05}
          metalness={0.95}
        />
      </mesh>
      <mesh ref={ring1}>
        <torusGeometry args={[0.68, 0.016, 8, 64]} />
        <meshStandardMaterial
          color="#c9a35a"
          roughness={0.08}
          metalness={0.95}
          emissive="#c9a35a"
          emissiveIntensity={0.3}
        />
      </mesh>
      <mesh ref={ring2}>
        <torusGeometry args={[0.95, 0.01, 8, 64]} />
        <meshStandardMaterial
          color="#e8c989"
          roughness={0.08}
          metalness={0.95}
          emissive="#e8c989"
          emissiveIntensity={0.2}
          transparent
          opacity={0.7}
        />
      </mesh>
      <pointLight color="#c9a35a" intensity={3.5} distance={8} />
    </group>
  );
}

function CoffeeBean({
  position,
  rotation,
  size,
}: {
  position: [number, number, number];
  rotation: [number, number, number];
  size: number;
}) {
  return (
    <group position={position} rotation={rotation} scale={[size, size, size]}>
      {/* Corps ovale aplati */}
      <mesh scale={[0.55, 1.0, 0.38]} castShadow>
        <sphereGeometry args={[1, 20, 14]} />
        <meshStandardMaterial
          color="#4a2812"
          roughness={0.32}
          metalness={0.22}
          emissive="#1e0e04"
          emissiveIntensity={0.4}
        />
      </mesh>
      {/* Rainure centrale */}
      <mesh position={[0, 0, 0.37]}>
        <boxGeometry args={[0.07, 1.78, 0.06]} />
        <meshStandardMaterial color="#110602" roughness={0.95} />
      </mesh>
    </group>
  );
}

function OrbitingBeans() {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((s) => {
    if (groupRef.current)
      groupRef.current.rotation.y = s.clock.elapsedTime * 0.22;
  });

  const beans = Array.from({ length: 22 }, (_, i) => {
    const t = i / 22;
    const angle = t * Math.PI * 4;
    const r = 1.05 + t * 0.85;
    const y = (t - 0.5) * 3.2;
    return {
      pos: [Math.cos(angle) * r, y, Math.sin(angle) * r] as [
        number,
        number,
        number
      ],
      rot: [i * 0.65, i * 0.48, i * 0.3] as [number, number, number],
      size: 0.11 + (i % 3) * 0.04,
    };
  });

  return (
    <group ref={groupRef}>
      {beans.map((b, i) => (
        <CoffeeBean key={i} position={b.pos} rotation={b.rot} size={b.size} />
      ))}
    </group>
  );
}

function BeansScene() {
  return (
    <>
      <ambientLight intensity={0.5} />
      <directionalLight position={[3, 4, 3]} intensity={1.8} color="#f5e0a0" />
      <pointLight position={[0, 4, 4]} intensity={1.4} color="#f5e0a0" />
      <pointLight position={[-4, -2, -2]} intensity={1} color="#c9a35a" />
      <pointLight position={[3, 2, 2]} intensity={0.6} color="#e8c989" />
      <GoldenOrb />
      <OrbitingBeans />
      <Environment preset="city" />
    </>
  );
}

// ─────────────────────────────────────────────────────────────────
// EXPORT PRINCIPAL
// ─────────────────────────────────────────────────────────────────

export default function CoffeeScene() {
  const [scene, setScene] = useState<"cup" | "beans">("cup");

  // Bascule automatique toutes les 6 secondes
  useEffect(() => {
    const id = setInterval(
      () => setScene((s) => (s === "cup" ? "beans" : "cup")),
      6000
    );
    return () => clearInterval(id);
  }, []);

  return (
    <div className="relative w-full h-full">
      <Canvas
        shadows
        camera={{ position: [0.6, 0.1, 4.2], fov: 40 }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true }}
        style={{ background: "transparent" }}
      >
        {scene === "cup" ? <CupScene /> : <BeansScene />}
      </Canvas>

      {/* Indicateur discret — deux points */}
      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-2 z-10">
        {(["cup", "beans"] as const).map((s) => (
          <span
            key={s}
            className={`block rounded-full transition-all duration-500 ${
              scene === s
                ? "w-5 h-1.5 bg-gold"
                : "w-1.5 h-1.5 bg-cream/25"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
