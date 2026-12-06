"use client";

import { ROOMS } from "./content";
import { TEXTURE_PATHS, useTiledTexture } from "./textures";

const CORRIDOR_START = -8;
const CORRIDOR_END = -64;
const WIDTH = 6;
const HEIGHT = 3.4;

const WALL_COLOR = "#EDE6D9";
const CEILING_COLOR = "#F6F1E7";
const TRIM_COLOR = "#5B3A2E";

/** A window flush with the wall: a warm-toned wood frame around a softly lit "glass" pane. */
function WallWindow({ x, y, z, rotationY }: { x: number; y: number; z: number; rotationY: number }) {
  return (
    <group position={[x, y, z]} rotation={[0, rotationY, 0]}>
      <mesh>
        <boxGeometry args={[1.1, 1.3, 0.06]} />
        <meshStandardMaterial color={TRIM_COLOR} roughness={0.8} />
      </mesh>
      <mesh position={[0, 0, 0.04]}>
        <planeGeometry args={[0.9, 1.1]} />
        <meshStandardMaterial color="#CFE8F5" emissive="#CFE8F5" emissiveIntensity={0.6} toneMapped={false} />
      </mesh>
    </group>
  );
}

/** A small pendant ceiling light — an emissive disc plus a real point light, spaced out for performance. */
function CeilingLight({ z }: { z: number }) {
  return (
    <group position={[0, HEIGHT - 0.05, z]}>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.22, 16]} />
        <meshStandardMaterial color="#FFF3DD" emissive="#FFE9C2" emissiveIntensity={1.2} toneMapped={false} />
      </mesh>
      <pointLight color="#FFE4B5" intensity={3.5} distance={6} decay={2} />
    </group>
  );
}

/** Floor/ceiling/wall strip for the whole corridor — a warm hallway, not a sci-fi tunnel. */
export function InteriorCorridor() {
  const length = CORRIDOR_START - CORRIDOR_END;
  const centerZ = (CORRIDOR_START + CORRIDOR_END) / 2;
  const lightCount = Math.round(length / 7);
  const windowCount = Math.round(length / 9);
  const woodFloor = useTiledTexture(TEXTURE_PATHS.woodFloor, 2, 16);

  return (
    <group>
      {/* floor — real wood-plank photo texture */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, centerZ]} receiveShadow>
        <planeGeometry args={[WIDTH, length]} />
        <meshStandardMaterial map={woodFloor} roughness={0.55} />
      </mesh>
      {/* ceiling */}
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, HEIGHT, centerZ]}>
        <planeGeometry args={[WIDTH, length]} />
        <meshStandardMaterial color={CEILING_COLOR} roughness={1} />
      </mesh>
      {/* walls */}
      <mesh rotation={[0, Math.PI / 2, 0]} position={[-WIDTH / 2, HEIGHT / 2, centerZ]}>
        <planeGeometry args={[length, HEIGHT]} />
        <meshStandardMaterial color={WALL_COLOR} roughness={0.95} />
      </mesh>
      <mesh rotation={[0, -Math.PI / 2, 0]} position={[WIDTH / 2, HEIGHT / 2, centerZ]}>
        <planeGeometry args={[length, HEIGHT]} />
        <meshStandardMaterial color={WALL_COLOR} roughness={0.95} />
      </mesh>
      {/* skirting board */}
      {[-WIDTH / 2 + 0.02, WIDTH / 2 - 0.02].map((wx) => (
        <mesh key={wx} position={[wx, 0.1, centerZ]} rotation={[0, wx < 0 ? Math.PI / 2 : -Math.PI / 2, 0]}>
          <planeGeometry args={[length, 0.2]} />
          <meshStandardMaterial color={TRIM_COLOR} roughness={0.8} />
        </mesh>
      ))}

      {/* ceiling pendant lights, evenly spaced */}
      {Array.from({ length: lightCount }, (_, i) => CORRIDOR_START - (i + 1) * (length / (lightCount + 1))).map((z) => (
        <CeilingLight key={z} z={z} />
      ))}

      {/* windows letting daylight in, alternating walls */}
      {Array.from({ length: windowCount }, (_, i) => CORRIDOR_START - (i + 1) * (length / (windowCount + 1))).map(
        (z, i) => (
          <WallWindow
            key={z}
            x={i % 2 === 0 ? -WIDTH / 2 + 0.02 : WIDTH / 2 - 0.02}
            y={1.8}
            z={z}
            rotationY={i % 2 === 0 ? Math.PI / 2 : -Math.PI / 2}
          />
        )
      )}

      {/* a soft area rug per room, in that room's accent color */}
      {ROOMS.map((room) => (
        <mesh key={room.id} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.015, room.z]} receiveShadow>
          <planeGeometry args={[WIDTH * 0.7, 3]} />
          <meshStandardMaterial color={room.accent} roughness={1} />
        </mesh>
      ))}

      {/* door-frame trim marking the threshold into each room */}
      {ROOMS.map((room) => (
        <group key={`frame-${room.id}`} position={[0, 0, room.z + 2.2]}>
          {[-WIDTH / 2, WIDTH / 2].map((fx) => (
            <mesh key={fx} position={[fx, HEIGHT / 2, 0]}>
              <boxGeometry args={[0.15, HEIGHT, 0.15]} />
              <meshStandardMaterial color={TRIM_COLOR} roughness={0.8} />
            </mesh>
          ))}
          <mesh position={[0, HEIGHT - 0.08, 0]}>
            <boxGeometry args={[WIDTH, 0.16, 0.15]} />
            <meshStandardMaterial color={TRIM_COLOR} roughness={0.8} />
          </mesh>
        </group>
      ))}
    </group>
  );
}
