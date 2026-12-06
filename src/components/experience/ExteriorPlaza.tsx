"use client";

import { Html, Sparkles } from "@react-three/drei";
import { HOUSES } from "./content";
import { HouseModel } from "./HouseModel";

export function ExteriorPlaza() {
  return (
    <group>
      {/* ground grid */}
      <gridHelper args={[80, 40, "#EF7B23", "#1D2C5C"]} position={[0, 0.01, -8]} />
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, -8]}>
        <planeGeometry args={[80, 80]} />
        <meshStandardMaterial color="#0F1838" roughness={1} />
      </mesh>

      <Sparkles count={120} scale={[40, 10, 40]} position={[0, 4, -10]} size={2} speed={0.25} color="#EF7B23" opacity={0.5} />

      {HOUSES.map((house) => (
        <HouseModel key={house.id} house={house} />
      ))}

      <Html position={[0, 6.5, 2]} center distanceFactor={14} transform occlude={false}>
        <div className="pointer-events-none select-none text-center">
          <p className="font-mono text-[10px] uppercase tracking-[0.4em] text-orange">A Studio You Can Walk Through</p>
          <p className="mt-1 font-display text-4xl font-bold text-white">
            GRID<span className="text-orange">X</span>
          </p>
        </div>
      </Html>
    </group>
  );
}
