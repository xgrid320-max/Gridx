"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import type { House } from "./content";
import { TEXTURE_PATHS, useTiledTexture } from "./textures";

function buildGableGeometry() {
  const shape = new THREE.Shape();
  shape.moveTo(-1.6, 0);
  shape.lineTo(1.6, 0);
  shape.lineTo(0, 1.05);
  shape.lineTo(-1.6, 0);
  return new THREE.ShapeGeometry(shape);
}

const RADIUS = 14;

/**
 * A real-proportioned house: brick-toned walls, a gabled roof (two angled
 * planes, not a cone), a wooden door, warm lit windows and a chimney. Scale
 * and window-light color vary by house so the plaza reads as a small street,
 * not a set of identical sci-fi props.
 */
export function HouseModel({ house }: { house: House }) {
  const x = Math.sin(house.angle) * RADIUS;
  const z = -10 - Math.cos(house.angle) * RADIUS * 0.35;
  const scale = house.isMain ? 1.5 : 1;
  const windowGlowRef = useRef<THREE.Mesh>(null);
  const gableGeometry = useMemo(() => buildGableGeometry(), []);
  const brick = useTiledTexture(TEXTURE_PATHS.brick, 2, 1.5);
  const roofTiles = useTiledTexture(TEXTURE_PATHS.roof, 3, 2);

  useFrame(({ clock }) => {
    if (windowGlowRef.current) {
      const t = clock.getElapsedTime();
      const mat = windowGlowRef.current.material as THREE.MeshStandardMaterial;
      // a gentle flicker, like a lamp behind curtains, not a neon pulse
      mat.emissiveIntensity = 1.1 + Math.sin(t * 1.2 + house.angle * 3) * 0.15;
    }
  });

  const wallTint = house.isMain ? "#F4E4CC" : "#E8DCC8";

  return (
    <group position={[x, 0, z]} scale={scale} rotation={[0, -house.angle * 0.5, 0]}>
      {/* body — real brick photo texture */}
      <mesh position={[0, 1.3, 0]} receiveShadow castShadow>
        <boxGeometry args={[3.4, 2.6, 3.2]} />
        <meshStandardMaterial map={brick} color={wallTint} roughness={0.95} />
      </mesh>

      {/* gabled roof — two angled planes meeting at a ridge, real roof-tile photo texture */}
      <mesh position={[0, 2.95, -0.85]} rotation={[Math.PI / 2 - 0.6, 0, 0]} castShadow>
        <boxGeometry args={[3.7, 2.05, 0.08]} />
        <meshStandardMaterial map={roofTiles} roughness={0.85} />
      </mesh>
      <mesh position={[0, 2.95, 0.85]} rotation={[-(Math.PI / 2 - 0.6), 0, 0]} castShadow>
        <boxGeometry args={[3.7, 2.05, 0.08]} />
        <meshStandardMaterial map={roofTiles} roughness={0.85} />
      </mesh>
      {/* gable end triangles */}
      <mesh position={[-1.7, 2.95, 0]} rotation={[0, Math.PI / 2, 0]} geometry={gableGeometry}>
        <meshStandardMaterial map={brick} color={wallTint} roughness={0.95} />
      </mesh>
      <mesh position={[1.7, 2.95, 0]} rotation={[0, Math.PI / 2, 0]} geometry={gableGeometry}>
        <meshStandardMaterial map={brick} color={wallTint} roughness={0.95} />
      </mesh>

      {/* chimney */}
      <mesh position={[1.1, 3.6, -0.3]}>
        <boxGeometry args={[0.35, 1, 0.35]} />
        <meshStandardMaterial color="#6B6B6B" roughness={1} />
      </mesh>

      {/* door */}
      <mesh position={[0, 0.75, 1.61]}>
        <boxGeometry args={[0.85, 1.5, 0.06]} />
        <meshStandardMaterial color="#3E2A1F" roughness={0.7} />
      </mesh>
      <mesh position={[0.3, 0.75, 1.65]}>
        <sphereGeometry args={[0.04, 8, 8]} />
        <meshStandardMaterial color="#D9B36C" metalness={0.6} roughness={0.3} />
      </mesh>

      {/* lit window either side of the door */}
      {[-1.15, 1.15].map((wx) => (
        <mesh key={wx} ref={wx === 1.15 ? windowGlowRef : undefined} position={[wx, 1.3, 1.61]}>
          <planeGeometry args={[0.6, 0.6]} />
          <meshStandardMaterial
            color={house.accent}
            emissive={house.accent}
            emissiveIntensity={1.1}
            toneMapped={false}
          />
        </mesh>
      ))}
      {/* window mullions */}
      {[-1.15, 1.15].map((wx) => (
        <group key={`mullion-${wx}`} position={[wx, 1.3, 1.63]}>
          <mesh>
            <boxGeometry args={[0.62, 0.04, 0.02]} />
            <meshStandardMaterial color="#3E2A1F" />
          </mesh>
          <mesh rotation={[0, 0, Math.PI / 2]}>
            <boxGeometry args={[0.62, 0.04, 0.02]} />
            <meshStandardMaterial color="#3E2A1F" />
          </mesh>
        </group>
      ))}

      {/* small wall sign in the house accent color — GridX branding, not neon */}
      <mesh position={[0, 2.25, 1.62]}>
        <planeGeometry args={[1.1, 0.22]} />
        <meshStandardMaterial color="#17224F" roughness={0.6} />
      </mesh>
    </group>
  );
}
