"use client";

import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import type { RefObject } from "react";

const worldVec = new THREE.Vector3();
const ndcVec = new THREE.Vector3();

/**
 * Projects a fixed 3D world position into 2D screen space every frame and
 * writes the result straight onto a plain DOM element via a ref — no
 * drei <Html> portal involved. That combination (Html + React 19 concurrent
 * rendering) crashes reliably ("Attempted to synchronously unmount a root
 * while React was already rendering"), on first load and not only on
 * remounts, so it's avoided entirely here rather than patched around.
 *
 * The DOM element itself renders as an ordinary sibling of the <Canvas>,
 * not inside it — this hook just moves it to match the 3D camera.
 *
 * `getExtraTransform`, if given, returns an additional CSS transform
 * string (e.g. a scroll-driven translateY/scale for a reveal animation)
 * appended after the projector's own position/scale, so callers can layer
 * their own motion on top without the two fighting over `style.transform`.
 */
export function useScreenProjector(
  world: [number, number, number],
  domRef: RefObject<HTMLDivElement | null>,
  getExtraTransform?: () => string
) {
  useFrame(({ camera, size }) => {
    const el = domRef.current;
    if (!el) return;

    worldVec.set(world[0], world[1], world[2]);
    ndcVec.copy(worldVec).project(camera);

    if (ndcVec.z > 1 || ndcVec.z < -1) {
      el.style.display = "none";
      return;
    }
    el.style.display = "";

    const x = (ndcVec.x * 0.5 + 0.5) * size.width;
    const y = (-ndcVec.y * 0.5 + 0.5) * size.height;
    const dist = camera.position.distanceTo(worldVec);
    const scale = THREE.MathUtils.clamp(9 / dist, 0.5, 1.5);
    const extra = getExtraTransform ? getExtraTransform() : "";

    el.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%) scale(${scale}) ${extra}`;
  });
}
