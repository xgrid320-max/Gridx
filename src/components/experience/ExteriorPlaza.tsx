"use client";

import type { RefObject } from "react";
import { Sky } from "@react-three/drei";
import { HOUSES } from "./content";
import { HouseModel } from "./HouseModel";
import { HouseLabelLogic } from "./HouseLabel";
import { TEXTURE_PATHS, useTiledTexture } from "./textures";
import { useScreenProjector } from "./useScreenProjector";

const TREE_POSITIONS: [number, number][] = [
  [-10, -2], [10, -2], [-16, -8], [16, -8], [-6, -14], [6, -14],
  [-13, -16], [13, -16],
];

function Tree({ x, z }: { x: number; z: number }) {
  return (
    <group position={[x, 0, z]}>
      <mesh position={[0, 0.6, 0]} castShadow>
        <cylinderGeometry args={[0.12, 0.16, 1.2, 6]} />
        <meshStandardMaterial color="#5B4632" roughness={1} />
      </mesh>
      <mesh position={[0, 1.6, 0]} castShadow>
        <sphereGeometry args={[0.9, 8, 8]} />
        <meshStandardMaterial color="#3E6B3A" roughness={0.9} />
      </mesh>
    </group>
  );
}

export function ExteriorPlaza({ houseLabelRefs }: { houseLabelRefs: Record<string, RefObject<HTMLDivElement | null>> }) {
  const grass = useTiledTexture(TEXTURE_PATHS.grass, 26, 26);

  return (
    <group>
      <Sky sunPosition={[40, 25, -20]} turbidity={6} rayleigh={1.2} mieCoefficient={0.01} mieDirectionalG={0.9} />
      <directionalLight
        position={[40, 25, -20]}
        intensity={1.8}
        color="#FFE9C8"
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-camera-left={-25}
        shadow-camera-right={25}
        shadow-camera-top={25}
        shadow-camera-bottom={-25}
      />

      {/* grass ground — real photographed turf, not a flat color */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, -10]} receiveShadow>
        <planeGeometry args={[90, 90]} />
        <meshStandardMaterial map={grass} roughness={1} />
      </mesh>

      {/* stone pathway up to the main door */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 2]} receiveShadow>
        <planeGeometry args={[1.6, 10]} />
        <meshStandardMaterial color="#9C978C" roughness={0.9} />
      </mesh>

      {TREE_POSITIONS.map(([x, z], i) => (
        <Tree key={i} x={x} z={z} />
      ))}

      {HOUSES.map((house) => (
        <HouseModel key={house.id} house={house} />
      ))}
      {HOUSES.filter((house) => !house.isMain).map((house) => (
        <HouseLabelLogic key={house.id} house={house} domRef={houseLabelRefs[house.id]} />
      ))}
    </group>
  );
}

/** Projects the plaza title's screen position every frame — the actual markup is ExteriorPlazaTitleCard, a plain DOM sibling of the Canvas. */
export function ExteriorPlazaTitleLogic({ domRef }: { domRef: RefObject<HTMLDivElement | null> }) {
  useScreenProjector([0, 6.8, 4], domRef);
  return null;
}

export function ExteriorPlazaTitleCard({ domRef }: { domRef: RefObject<HTMLDivElement | null> }) {
  return (
    <div ref={domRef} className="pointer-events-none absolute left-0 top-0 select-none text-center">
      <p className="font-mono text-[10px] uppercase tracking-[0.4em] text-orange drop-shadow">
        A Studio You Can Walk Through
      </p>
      <p className="mt-1 font-display text-4xl font-bold text-white drop-shadow-lg">
        GRID<span className="text-orange">X</span>
      </p>
    </div>
  );
}
