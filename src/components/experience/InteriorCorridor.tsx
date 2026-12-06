"use client";

import { ROOMS } from "./content";

const CORRIDOR_START = -8;
const CORRIDOR_END = -64;
const WIDTH = 6;
const HEIGHT = 4;

/** Floor/ceiling/wall strip for the whole corridor, with a colored accent band per room. */
export function InteriorCorridor() {
  const length = CORRIDOR_START - CORRIDOR_END;
  const centerZ = (CORRIDOR_START + CORRIDOR_END) / 2;

  return (
    <group>
      {/* floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, centerZ]}>
        <planeGeometry args={[WIDTH, length]} />
        <meshStandardMaterial color="#0F1838" roughness={0.95} />
      </mesh>
      {/* ceiling */}
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, HEIGHT, centerZ]}>
        <planeGeometry args={[WIDTH, length]} />
        <meshStandardMaterial color="#111C44" roughness={1} />
      </mesh>
      {/* walls */}
      <mesh rotation={[0, Math.PI / 2, 0]} position={[-WIDTH / 2, HEIGHT / 2, centerZ]}>
        <planeGeometry args={[length, HEIGHT]} />
        <meshStandardMaterial color="#17224F" roughness={0.9} />
      </mesh>
      <mesh rotation={[0, -Math.PI / 2, 0]} position={[WIDTH / 2, HEIGHT / 2, centerZ]}>
        <planeGeometry args={[length, HEIGHT]} />
        <meshStandardMaterial color="#17224F" roughness={0.9} />
      </mesh>

      {/* accent light strips per room, embedded in the floor */}
      {ROOMS.map((room, i) => {
        const z = CORRIDOR_START - (i + 1) * ((CORRIDOR_START - CORRIDOR_END) / (ROOMS.length + 1));
        return (
          <mesh key={room.id} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, z]}>
            <planeGeometry args={[WIDTH * 0.85, 1.2]} />
            <meshStandardMaterial color={room.accent} emissive={room.accent} emissiveIntensity={0.9} toneMapped={false} />
          </mesh>
        );
      })}

      {/* hairline grid overlay on walls, matching the 2D site's blueprint grid */}
      <gridHelper args={[length, 20, "#EF7B23", "#243366"]} rotation={[0, 0, Math.PI / 2]} position={[-WIDTH / 2 + 0.01, HEIGHT / 2, centerZ]} />
      <gridHelper args={[length, 20, "#EF7B23", "#243366"]} rotation={[0, 0, Math.PI / 2]} position={[WIDTH / 2 - 0.01, HEIGHT / 2, centerZ]} />
    </group>
  );
}
