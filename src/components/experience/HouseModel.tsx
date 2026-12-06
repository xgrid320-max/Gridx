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
/** Half the door's width/height, and where its hinge edge sits — shared by the wall opening and the door leaf. */
const DOOR_WIDTH = 0.85;
const DOOR_HEIGHT = 1.5;
const DOOR_HINGE_X = -DOOR_WIDTH / 2;
const DOOR_OPEN_DISTANCE = 6; // world units: inside this, the door swings open
const DOOR_CLOSE_DISTANCE = 9; // outside this, it's fully closed again (hysteresis avoids flutter)

export function HouseModel({ house }: { house: House }) {
  const x = Math.sin(house.angle) * RADIUS;
  const z = -10 - Math.cos(house.angle) * RADIUS * 0.35;
  const scale = house.isMain ? 1.5 : 1;
  const windowGlowRef = useRef<THREE.Mesh>(null);
  const doorPivotRef = useRef<THREE.Group>(null);
  const doorOpenAmount = useRef(0);
  const doorWorldPos = useMemo(() => new THREE.Vector3(), []);
  const gableGeometry = useMemo(() => buildGableGeometry(), []);
  const brick = useTiledTexture(TEXTURE_PATHS.brick, 2, 1.5);
  const roofTiles = useTiledTexture(TEXTURE_PATHS.roof, 3, 2);

  useFrame(({ clock, camera }, delta) => {
    if (windowGlowRef.current) {
      const t = clock.getElapsedTime();
      const mat = windowGlowRef.current.material as THREE.MeshStandardMaterial;
      // a gentle flicker, like a lamp behind curtains, not a neon pulse
      mat.emissiveIntensity = 1.1 + Math.sin(t * 1.2 + house.angle * 3) * 0.15;
    }
    if (doorPivotRef.current) {
      doorPivotRef.current.getWorldPosition(doorWorldPos);
      const dist = camera.position.distanceTo(doorWorldPos);
      const target =
        dist < DOOR_OPEN_DISTANCE ? 1 : dist > DOOR_CLOSE_DISTANCE ? 0 : doorOpenAmount.current;
      doorOpenAmount.current = THREE.MathUtils.damp(doorOpenAmount.current, target, 4, delta);
      doorPivotRef.current.rotation.y = doorOpenAmount.current * (Math.PI / 2.1);
    }
  });

  const wallTint = house.isMain ? "#F4E4CC" : "#E8DCC8";

  return (
    <group position={[x, 0, z]} scale={scale} rotation={[0, -house.angle * 0.5, 0]}>
      {/* walls — a real shell with an open doorway, not a solid box with a decal door */}
      <mesh position={[0, 1.3, -1.55]} receiveShadow castShadow>
        <boxGeometry args={[3.4, 2.6, 0.1]} />
        <meshStandardMaterial map={brick} color={wallTint} roughness={0.95} />
      </mesh>
      <mesh position={[-1.65, 1.3, 0]} receiveShadow castShadow>
        <boxGeometry args={[0.1, 2.6, 3.2]} />
        <meshStandardMaterial map={brick} color={wallTint} roughness={0.95} />
      </mesh>
      <mesh position={[1.65, 1.3, 0]} receiveShadow castShadow>
        <boxGeometry args={[0.1, 2.6, 3.2]} />
        <meshStandardMaterial map={brick} color={wallTint} roughness={0.95} />
      </mesh>
      {/* front wall, split around the doorway — the gap between these three pieces IS the opening */}
      <mesh position={[-(DOOR_WIDTH / 2 + (3.4 - DOOR_WIDTH) / 4), 1.3, 1.55]} receiveShadow castShadow>
        <boxGeometry args={[(3.4 - DOOR_WIDTH) / 2, 2.6, 0.1]} />
        <meshStandardMaterial map={brick} color={wallTint} roughness={0.95} />
      </mesh>
      <mesh position={[DOOR_WIDTH / 2 + (3.4 - DOOR_WIDTH) / 4, 1.3, 1.55]} receiveShadow castShadow>
        <boxGeometry args={[(3.4 - DOOR_WIDTH) / 2, 2.6, 0.1]} />
        <meshStandardMaterial map={brick} color={wallTint} roughness={0.95} />
      </mesh>
      <mesh position={[0, DOOR_HEIGHT + (2.6 - DOOR_HEIGHT) / 2, 1.55]} receiveShadow castShadow>
        <boxGeometry args={[DOOR_WIDTH, 2.6 - DOOR_HEIGHT, 0.1]} />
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

      {/* door — hinged on its left edge, swings open as the camera approaches and closes as it leaves */}
      <group ref={doorPivotRef} position={[DOOR_HINGE_X, 0, 1.6]}>
        <mesh position={[DOOR_WIDTH / 2, 0.75, 0]}>
          <boxGeometry args={[DOOR_WIDTH, DOOR_HEIGHT, 0.06]} />
          <meshStandardMaterial color="#3E2A1F" roughness={0.7} />
        </mesh>
        <mesh position={[DOOR_WIDTH - 0.07, 0.75, 0.04]}>
          <sphereGeometry args={[0.04, 8, 8]} />
          <meshStandardMaterial color="#D9B36C" metalness={0.6} roughness={0.3} />
        </mesh>
      </group>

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
