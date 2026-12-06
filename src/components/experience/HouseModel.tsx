"use client";

import { useMemo, useRef, useState, type RefObject } from "react";
import { useFrame } from "@react-three/fiber";
import { useRouter } from "next/navigation";
import * as THREE from "three";
import type { House, HouseStyle } from "./content";
import { housePosition } from "./content";
import { TEXTURE_PATHS, useTiledTexture } from "./textures";

function gableGeometry(width: number) {
  const half = width / 2;
  const shape = new THREE.Shape();
  shape.moveTo(-half, 0);
  shape.lineTo(half, 0);
  shape.lineTo(0, half * 0.65);
  shape.lineTo(-half, 0);
  return new THREE.ShapeGeometry(shape);
}

/** Half the door's width/height, and where its hinge edge sits — shared by the wall opening and the door leaf. */
const DOOR_WIDTH = 0.85;
const DOOR_HEIGHT = 1.5;
const DOOR_HINGE_X = -DOOR_WIDTH / 2;
const DOOR_OPEN_DISTANCE = 6; // world units: inside this, the door swings open
const DOOR_CLOSE_DISTANCE = 9; // outside this, it's fully closed again (hysteresis avoids flutter)

/**
 * Five houses, five different buildings — only the door/hinge mechanic and
 * the real photo textures are shared. Each style config drives a visibly
 * different silhouette so the plaza reads as a small street of distinct
 * destinations (Home / Work / Shop / About / Contact), not five copies of
 * the same box in different colors.
 */
const STYLE_CONFIG: Record<
  HouseStyle,
  {
    w: number;
    h: number;
    d: number;
    roof: "gable" | "flat" | "pyramid";
    windows: "small" | "large" | "wide" | "round" | "tall";
    extra?: "chimney" | "awning" | "porch" | "antenna" | "skylight";
  }
> = {
  cottage: { w: 3.4, h: 2.6, d: 3.2, roof: "gable", windows: "small", extra: "chimney" },
  loft: { w: 3.6, h: 3.1, d: 3.2, roof: "flat", windows: "large", extra: "skylight" },
  storefront: { w: 3.6, h: 2.4, d: 3.0, roof: "flat", windows: "wide", extra: "awning" },
  bungalow: { w: 3.2, h: 2.2, d: 3.2, roof: "gable", windows: "round", extra: "porch" },
  tower: { w: 2.4, h: 4.0, d: 2.4, roof: "pyramid", windows: "tall", extra: "antenna" },
};

export function HouseModel({ house }: { house: House }) {
  const router = useRouter();
  const cfg = STYLE_CONFIG[house.style];
  const [x, , z] = housePosition(house);
  const scale = house.isMain ? 1.5 : 1;
  const [hovered, setHovered] = useState(false);

  const windowGlowRef = useRef<THREE.Mesh>(null);
  const doorPivotRef = useRef<THREE.Group>(null);
  const doorOpenAmount = useRef(0);
  const doorWorldPos = useMemo(() => new THREE.Vector3(), []);
  const gable = useMemo(() => gableGeometry(cfg.w), [cfg.w]);
  const brick = useTiledTexture(TEXTURE_PATHS.brick, 2, 1.5);
  const roofTiles = useTiledTexture(TEXTURE_PATHS.roof, 3, 2);

  useFrame(({ clock, camera }, delta) => {
    if (windowGlowRef.current) {
      const t = clock.getElapsedTime();
      const mat = windowGlowRef.current.material as THREE.MeshStandardMaterial;
      const base = hovered ? 1.6 : 1.1;
      // a gentle flicker, like a lamp behind curtains, not a neon pulse
      mat.emissiveIntensity = base + Math.sin(t * 1.2 + house.angle * 3) * 0.15;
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
  const wallMat = { map: brick, color: wallTint, roughness: 0.95 };
  const pillarW = (cfg.w - DOOR_WIDTH) / 2;

  return (
    <group
      position={[x, 0, z]}
      scale={hovered ? scale * 1.03 : scale}
      rotation={[0, -house.angle * 0.5, 0]}
      onClick={(e) => {
        if (!house.href) return;
        e.stopPropagation();
        router.push(house.href);
      }}
      onPointerOver={(e) => {
        if (!house.href) return;
        e.stopPropagation();
        setHovered(true);
        document.body.style.cursor = "pointer";
      }}
      onPointerOut={() => {
        setHovered(false);
        document.body.style.cursor = "auto";
      }}
    >
      {/* walls — a real shell with an open doorway, not a solid box with a decal door */}
      <mesh position={[0, cfg.h / 2, -cfg.d / 2 + 0.05]} receiveShadow castShadow>
        <boxGeometry args={[cfg.w, cfg.h, 0.1]} />
        <meshStandardMaterial {...wallMat} />
      </mesh>
      <mesh position={[-cfg.w / 2 + 0.05, cfg.h / 2, 0]} receiveShadow castShadow>
        <boxGeometry args={[0.1, cfg.h, cfg.d]} />
        <meshStandardMaterial {...wallMat} />
      </mesh>
      <mesh position={[cfg.w / 2 - 0.05, cfg.h / 2, 0]} receiveShadow castShadow>
        <boxGeometry args={[0.1, cfg.h, cfg.d]} />
        <meshStandardMaterial {...wallMat} />
      </mesh>
      {/* front wall, split around the doorway — the gap between these three pieces IS the opening */}
      <mesh position={[-(DOOR_WIDTH / 2 + pillarW / 2), cfg.h / 2, cfg.d / 2 - 0.05]} receiveShadow castShadow>
        <boxGeometry args={[pillarW, cfg.h, 0.1]} />
        <meshStandardMaterial {...wallMat} />
      </mesh>
      <mesh position={[DOOR_WIDTH / 2 + pillarW / 2, cfg.h / 2, cfg.d / 2 - 0.05]} receiveShadow castShadow>
        <boxGeometry args={[pillarW, cfg.h, 0.1]} />
        <meshStandardMaterial {...wallMat} />
      </mesh>
      <mesh position={[0, DOOR_HEIGHT + (cfg.h - DOOR_HEIGHT) / 2, cfg.d / 2 - 0.05]} receiveShadow castShadow>
        <boxGeometry args={[DOOR_WIDTH, cfg.h - DOOR_HEIGHT, 0.1]} />
        <meshStandardMaterial {...wallMat} />
      </mesh>

      <Roof cfg={cfg} gable={gable} roofTiles={roofTiles} brick={brick} wallTint={wallTint} />
      <Extra cfg={cfg} accent={house.accent} />

      {/* door — hinged on its left edge, swings open as the camera approaches and closes as it leaves */}
      <group ref={doorPivotRef} position={[DOOR_HINGE_X, 0, cfg.d / 2]}>
        <mesh position={[DOOR_WIDTH / 2, 0.75, 0]}>
          <boxGeometry args={[DOOR_WIDTH, DOOR_HEIGHT, 0.06]} />
          <meshStandardMaterial color="#3E2A1F" roughness={0.7} />
        </mesh>
        <mesh position={[DOOR_WIDTH - 0.07, 0.75, 0.04]}>
          <sphereGeometry args={[0.04, 8, 8]} />
          <meshStandardMaterial color="#D9B36C" metalness={0.6} roughness={0.3} />
        </mesh>
      </group>

      <Windows cfg={cfg} accent={house.accent} glowRef={windowGlowRef} />

      {/* small wall sign in the house accent color — GridX branding, not neon */}
      <mesh position={[0, cfg.h - 0.35, cfg.d / 2 + 0.01]}>
        <planeGeometry args={[1.1, 0.22]} />
        <meshStandardMaterial color="#17224F" roughness={0.6} />
      </mesh>
    </group>
  );
}

type Cfg = (typeof STYLE_CONFIG)[HouseStyle];

function Roof({
  cfg,
  gable,
  roofTiles,
  brick,
  wallTint,
}: {
  cfg: Cfg;
  gable: THREE.BufferGeometry;
  roofTiles: THREE.Texture;
  brick: THREE.Texture;
  wallTint: string;
}) {
  if (cfg.roof === "gable") {
    const ridgeRun = cfg.d * 0.42;
    const slopeLen = Math.sqrt(ridgeRun * ridgeRun + (cfg.h * 0.4) * (cfg.h * 0.4)) + cfg.w * 0.08;
    return (
      <>
        <mesh position={[0, cfg.h + cfg.h * 0.13, -cfg.d * 0.21]} rotation={[Math.PI / 2 - 0.6, 0, 0]} castShadow>
          <boxGeometry args={[cfg.w + 0.3, slopeLen, 0.08]} />
          <meshStandardMaterial map={roofTiles} roughness={0.85} />
        </mesh>
        <mesh position={[0, cfg.h + cfg.h * 0.13, cfg.d * 0.21]} rotation={[-(Math.PI / 2 - 0.6), 0, 0]} castShadow>
          <boxGeometry args={[cfg.w + 0.3, slopeLen, 0.08]} />
          <meshStandardMaterial map={roofTiles} roughness={0.85} />
        </mesh>
        <mesh position={[-cfg.w / 2, cfg.h + cfg.h * 0.13, 0]} rotation={[0, Math.PI / 2, 0]} geometry={gable}>
          <meshStandardMaterial map={brick} color={wallTint} roughness={0.95} />
        </mesh>
        <mesh position={[cfg.w / 2, cfg.h + cfg.h * 0.13, 0]} rotation={[0, Math.PI / 2, 0]} geometry={gable}>
          <meshStandardMaterial map={brick} color={wallTint} roughness={0.95} />
        </mesh>
      </>
    );
  }

  if (cfg.roof === "pyramid") {
    return (
      <mesh position={[0, cfg.h + cfg.w * 0.4, 0]} rotation={[0, Math.PI / 4, 0]} castShadow>
        <coneGeometry args={[cfg.w * 0.75, cfg.w * 0.8, 4]} />
        <meshStandardMaterial map={roofTiles} roughness={0.85} />
      </mesh>
    );
  }

  // flat — a slab plus a slightly smaller raised cap, a simple parapet silhouette
  return (
    <>
      <mesh position={[0, cfg.h + 0.05, 0]} castShadow>
        <boxGeometry args={[cfg.w + 0.25, 0.1, cfg.d + 0.25]} />
        <meshStandardMaterial map={roofTiles} roughness={0.85} />
      </mesh>
      <mesh position={[0, cfg.h + 0.2, 0]}>
        <boxGeometry args={[cfg.w + 0.05, 0.2, cfg.d + 0.05]} />
        <meshStandardMaterial map={brick} color={wallTint} roughness={0.95} />
      </mesh>
    </>
  );
}

function Extra({ cfg, accent }: { cfg: Cfg; accent: string }) {
  switch (cfg.extra) {
    case "chimney":
      return (
        <mesh position={[cfg.w * 0.32, cfg.h + cfg.h * 0.4, -cfg.d * 0.15]}>
          <boxGeometry args={[0.35, 1, 0.35]} />
          <meshStandardMaterial color="#6B6B6B" roughness={1} />
        </mesh>
      );
    case "skylight":
      return (
        <group position={[0, cfg.h + 0.45, -cfg.d * 0.15]}>
          <mesh>
            <boxGeometry args={[1.1, 0.5, 1.1]} />
            <meshStandardMaterial color="#9C978C" roughness={0.9} />
          </mesh>
          <mesh position={[0, 0.26, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[0.9, 0.9]} />
            <meshStandardMaterial color="#CFE8F5" emissive="#CFE8F5" emissiveIntensity={0.5} toneMapped={false} />
          </mesh>
        </group>
      );
    case "awning": {
      const halfW = cfg.w / 2;
      return (
        <group position={[0, DOOR_HEIGHT + 0.15, cfg.d / 2]}>
          <mesh position={[0, 0, 0.55]} rotation={[-0.4, 0, 0]} castShadow>
            <boxGeometry args={[DOOR_WIDTH + 0.7, 0.05, 1.1]} />
            <meshStandardMaterial color={accent} roughness={0.8} />
          </mesh>
          {[-halfW * 0.28, halfW * 0.28].map((rx) => (
            <mesh key={rx} position={[rx, -0.35, 1.0]}>
              <cylinderGeometry args={[0.03, 0.03, 0.7, 6]} />
              <meshStandardMaterial color="#6B6B6B" roughness={0.6} />
            </mesh>
          ))}
        </group>
      );
    }
    case "porch": {
      const halfW = cfg.w / 2;
      return (
        <group position={[0, 0, cfg.d / 2]}>
          <mesh position={[0, DOOR_HEIGHT + 0.25, 0.9]} castShadow>
            <boxGeometry args={[cfg.w * 0.75, 0.08, 1.4]} />
            <meshStandardMaterial color="#5B4632" roughness={0.9} />
          </mesh>
          {[-halfW * 0.5, halfW * 0.5].map((px) => (
            <mesh key={px} position={[px, DOOR_HEIGHT / 2 + 0.1, 1.5]}>
              <cylinderGeometry args={[0.05, 0.05, DOOR_HEIGHT + 0.3, 6]} />
              <meshStandardMaterial color="#5B4632" roughness={0.9} />
            </mesh>
          ))}
        </group>
      );
    }
    case "antenna":
      return (
        <group position={[0, cfg.h + cfg.w * 0.8, 0]}>
          <mesh position={[0, 0.5, 0]}>
            <cylinderGeometry args={[0.02, 0.02, 1, 6]} />
            <meshStandardMaterial color="#6B6B6B" metalness={0.6} roughness={0.4} />
          </mesh>
          <mesh position={[0, 1.05, 0]}>
            <sphereGeometry args={[0.08, 10, 10]} />
            <meshStandardMaterial color={accent} emissive={accent} emissiveIntensity={1.4} toneMapped={false} />
          </mesh>
        </group>
      );
    default:
      return null;
  }
}

function Windows({
  cfg,
  accent,
  glowRef,
}: {
  cfg: Cfg;
  accent: string;
  glowRef: RefObject<THREE.Mesh | null>;
}) {
  const mat = (
    <meshStandardMaterial color={accent} emissive={accent} emissiveIntensity={1.1} toneMapped={false} />
  );

  if (cfg.windows === "tall") {
    return (
      <mesh ref={glowRef} position={[0, DOOR_HEIGHT + (cfg.h - DOOR_HEIGHT) / 2, cfg.d / 2 + 0.01]}>
        <planeGeometry args={[0.4, cfg.h - DOOR_HEIGHT - 0.3]} />
        {mat}
      </mesh>
    );
  }

  if (cfg.windows === "round") {
    return (
      <>
        {[-1.0, 1.0].map((wx, i) => (
          <mesh key={wx} ref={i === 1 ? glowRef : undefined} position={[wx, cfg.h * 0.55, cfg.d / 2 + 0.01]}>
            <circleGeometry args={[0.28, 16]} />
            {mat}
          </mesh>
        ))}
      </>
    );
  }

  const size = cfg.windows === "wide" ? 1.0 : cfg.windows === "large" ? 0.95 : 0.6;
  const inset = cfg.windows === "wide" ? 0.75 : 1.15;

  return (
    <>
      {[-inset, inset].map((wx, i) => (
        <group key={wx}>
          <mesh ref={i === 1 ? glowRef : undefined} position={[wx, cfg.h * 0.5, cfg.d / 2 + 0.01]}>
            <planeGeometry args={[size, size]} />
            {mat}
          </mesh>
          <group position={[wx, cfg.h * 0.5, cfg.d / 2 + 0.03]}>
            <mesh>
              <boxGeometry args={[size + 0.02, 0.04, 0.02]} />
              <meshStandardMaterial color="#3E2A1F" />
            </mesh>
            <mesh rotation={[0, 0, Math.PI / 2]}>
              <boxGeometry args={[size + 0.02, 0.04, 0.02]} />
              <meshStandardMaterial color="#3E2A1F" />
            </mesh>
          </group>
        </group>
      ))}
    </>
  );
}
