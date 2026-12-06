import { useMemo } from "react";
import { useTexture } from "@react-three/drei";
import * as THREE from "three";

/**
 * Real CC0 photographic textures from Poly Haven (polyhaven.com) — public
 * domain, no attribution required. See AGENTS/README for provenance:
 * leafy_grass, red_brick, roof_tiles, wood_floor (all 1k JPG diffuse maps).
 */
export const TEXTURE_PATHS = {
  grass: "/textures/leafy_grass_1k.jpg",
  brick: "/textures/red_brick_1k.jpg",
  roof: "/textures/roof_tiles_1k.jpg",
  woodFloor: "/textures/wood_floor_1k.jpg",
} as const;

// Kick off loading as soon as this module does, so by the time ExteriorPlaza
// and InteriorCorridor actually render, useTexture usually resolves from
// cache instead of suspending — fewer Suspense mount/unmount cycles for
// drei's <Html> portals to race against.
useTexture.preload(Object.values(TEXTURE_PATHS));

/**
 * Loads a texture and sets it to tile repeatX/repeatY times. `useTexture`
 * caches and shares one texture object per path, so it's cloned before any
 * per-usage tiling is applied to it — otherwise one caller's repeat/wrap
 * settings would stomp on every other caller of the same path.
 */
export function useTiledTexture(path: string, repeatX: number, repeatY: number) {
  const source = useTexture(path);
  return useMemo(() => {
    const texture = source.clone();
    texture.wrapS = THREE.RepeatWrapping;
    texture.wrapT = THREE.RepeatWrapping;
    texture.repeat.set(repeatX, repeatY);
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.anisotropy = 4;
    texture.needsUpdate = true;
    return texture;
  }, [source, repeatX, repeatY]);
}
