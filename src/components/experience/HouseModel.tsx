"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import type * as THREE from "three";
import type { House } from "./content";

const RADIUS = 13;

/** A simple low-poly house: box body, pyramid roof, a lit doorway, and a glowing X above the door. */
export function HouseModel({ house }: { house: House }) {
  const x = Math.sin(house.angle) * RADIUS;
  const z = -8 - Math.cos(house.angle) * RADIUS * 0.4;
  const scale = house.isMain ? 1.6 : 1;
  const glowRef = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    if (glowRef.current) {
      const t = clock.getElapsedTime();
      const mat = glowRef.current.material as THREE.MeshStandardMaterial;
      mat.emissiveIntensity = 1.4 + Math.sin(t * 2 + house.angle) * 0.4;
    }
  });

  return (
    <group position={[x, 0, z]} scale={scale} rotation={[0, -house.angle * 0.6, 0]}>
      {/* body */}
      <mesh position={[0, 1.2, 0]} castShadow={false}>
        <boxGeometry args={[3, 2.4, 3]} />
        <meshStandardMaterial color="#1D2C5C" roughness={0.8} metalness={0.1} />
      </mesh>
      {/* roof */}
      <mesh position={[0, 2.8, 0]} rotation={[0, Math.PI / 4, 0]}>
        <coneGeometry args={[2.3, 1.4, 4]} />
        <meshStandardMaterial color="#0F1838" roughness={0.9} />
      </mesh>
      {/* doorway glow */}
      <mesh position={[0, 0.8, 1.52]}>
        <planeGeometry args={[0.9, 1.6]} />
        <meshStandardMaterial
          color={house.accent}
          emissive={house.accent}
          emissiveIntensity={1.2}
          toneMapped={false}
        />
      </mesh>
      {/* glowing X above the door */}
      <mesh ref={glowRef} position={[0, 2.1, 1.53]} rotation={[0, 0, Math.PI / 4]}>
        <planeGeometry args={[0.55, 0.12]} />
        <meshStandardMaterial color={house.accent} emissive={house.accent} emissiveIntensity={1.4} toneMapped={false} />
      </mesh>
      <mesh position={[0, 2.1, 1.53]} rotation={[0, 0, -Math.PI / 4]}>
        <planeGeometry args={[0.55, 0.12]} />
        <meshStandardMaterial color={house.accent} emissive={house.accent} emissiveIntensity={1.4} toneMapped={false} />
      </mesh>
    </group>
  );
}
