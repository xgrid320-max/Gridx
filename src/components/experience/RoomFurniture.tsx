"use client";

import type { Room } from "./content";

const WOOD = "#6B4A33";
const FABRIC = "#D9CBB8";

function Sofa({ z }: { z: number }) {
  return (
    <group position={[-1.6, 0, z]}>
      <mesh position={[0, 0.3, 0]} castShadow>
        <boxGeometry args={[1.6, 0.5, 0.7]} />
        <meshStandardMaterial color={FABRIC} roughness={0.9} />
      </mesh>
      <mesh position={[0, 0.65, -0.3]} castShadow>
        <boxGeometry args={[1.6, 0.5, 0.15]} />
        <meshStandardMaterial color={FABRIC} roughness={0.9} />
      </mesh>
      {/* floor lamp */}
      <group position={[1.1, 0, 0.5]}>
        <mesh position={[0, 0.7, 0]}>
          <cylinderGeometry args={[0.03, 0.03, 1.4, 8]} />
          <meshStandardMaterial color="#2B2B2B" />
        </mesh>
        <mesh position={[0, 1.4, 0]}>
          <coneGeometry args={[0.22, 0.28, 12, 1, true]} />
          <meshStandardMaterial color="#FFE9C2" emissive="#FFE9C2" emissiveIntensity={0.8} side={2} toneMapped={false} />
        </mesh>
        <pointLight position={[0, 1.3, 0]} color="#FFE4B5" intensity={2} distance={4} />
      </group>
    </group>
  );
}

function WallLightbox({ z, accent }: { z: number; accent: string }) {
  return (
    <group position={[2.6, 1.5, z]} rotation={[0, -Math.PI / 2, 0]}>
      <mesh>
        <boxGeometry args={[1.3, 0.9, 0.12]} />
        <meshStandardMaterial color="#111C44" roughness={0.6} />
      </mesh>
      <mesh position={[0, 0, 0.07]}>
        <planeGeometry args={[1.1, 0.7]} />
        <meshStandardMaterial color={accent} emissive={accent} emissiveIntensity={1.3} toneMapped={false} />
      </mesh>
      <pointLight position={[0.3, 0, 0.4]} color={accent} intensity={1.5} distance={3} />
    </group>
  );
}

function DisplayShelf({ z }: { z: number }) {
  return (
    <group position={[-2.6, 0, z]} rotation={[0, Math.PI / 2, 0]}>
      {[0.6, 1.2, 1.8].map((y) => (
        <mesh key={y} position={[0, y, 0]} castShadow>
          <boxGeometry args={[1.2, 0.06, 0.3]} />
          <meshStandardMaterial color={WOOD} roughness={0.7} />
        </mesh>
      ))}
      {/* a couple of small framed pieces + a potted plant */}
      <mesh position={[-0.3, 0.85, 0.05]}>
        <boxGeometry args={[0.3, 0.22, 0.03]} />
        <meshStandardMaterial color="#F3EDE0" roughness={0.6} />
      </mesh>
      <mesh position={[0.35, 1.45, 0.08]}>
        <cylinderGeometry args={[0.1, 0.08, 0.2, 10]} />
        <meshStandardMaterial color="#7A4A2E" roughness={0.9} />
      </mesh>
      <mesh position={[0.35, 1.6, 0.08]}>
        <sphereGeometry args={[0.14, 8, 8]} />
        <meshStandardMaterial color="#3E6B3A" roughness={0.9} />
      </mesh>
    </group>
  );
}

function ClothingRack({ z }: { z: number }) {
  const shirtColors = ["#17224F", "#EF7B23", "#B98F6B", "#3E6B3A"];
  return (
    <group position={[1.8, 0, z]}>
      {[-0.9, 0.9].map((x) => (
        <mesh key={x} position={[x, 0.75, 0]} castShadow>
          <cylinderGeometry args={[0.03, 0.03, 1.5, 8]} />
          <meshStandardMaterial color="#2B2B2B" />
        </mesh>
      ))}
      <mesh position={[0, 1.5, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.025, 0.025, 1.8, 8]} />
        <meshStandardMaterial color="#2B2B2B" />
      </mesh>
      {shirtColors.map((c, i) => (
        <mesh key={c} position={[-0.7 + i * 0.47, 1.15, 0]}>
          <planeGeometry args={[0.35, 0.55]} />
          <meshStandardMaterial color={c} roughness={0.8} side={2} />
        </mesh>
      ))}
      {/* rolled banner leaning nearby */}
      <mesh position={[-1.8, 0.55, 0.3]} rotation={[0, 0, 0.15]} castShadow>
        <cylinderGeometry args={[0.08, 0.08, 1.1, 10]} />
        <meshStandardMaterial color="#EAEAE7" roughness={0.6} />
      </mesh>
    </group>
  );
}

export function RoomFurniture({ room }: { room: Room }) {
  switch (room.category) {
    case "branding":
      return <Sofa z={room.z} />;
    case "lightboxes":
      return <WallLightbox z={room.z} accent={room.accent} />;
    case "interiors":
      return <DisplayShelf z={room.z} />;
    case "apparel":
      return <ClothingRack z={room.z} />;
    default:
      return null;
  }
}
