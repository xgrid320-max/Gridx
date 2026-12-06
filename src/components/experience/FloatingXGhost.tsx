"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

const WHITE = new THREE.Color("#ffffff");
const ORANGE = new THREE.Color("#EF7B23");

function buildXGeometry() {
  const geometry = new THREE.BufferGeometry();
  // 4 triangles meeting at the center — the same construction as the logo mark.
  const positions = new Float32Array([
    // top (white)
    -0.5, 0.5, 0, 0.5, 0.5, 0, 0, 0, 0,
    // bottom (white)
    -0.5, -0.5, 0, 0.5, -0.5, 0, 0, 0, 0,
    // left (orange)
    -0.5, 0.5, 0, -0.5, -0.5, 0, 0, 0, 0,
    // right (orange)
    0.5, 0.5, 0, 0.5, -0.5, 0, 0, 0, 0,
  ]);
  const colors = new Float32Array(12 * 3);
  const setColor = (start: number, c: THREE.Color) => {
    for (let i = 0; i < 3; i++) {
      colors[(start + i) * 3] = c.r;
      colors[(start + i) * 3 + 1] = c.g;
      colors[(start + i) * 3 + 2] = c.b;
    }
  };
  setColor(0, WHITE);
  setColor(3, WHITE);
  setColor(6, ORANGE);
  setColor(9, ORANGE);

  geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));
  geometry.computeVertexNormals();
  return geometry;
}

/**
 * A ghostly drifting copy of the GridX mark that phases in and out as it
 * floats down the corridor — the "AR apparition" easter egg. Harmless and
 * on-brand: no jump-scares, just an unexpected glowing mark drifting by.
 */
export function FloatingXGhost({ zStart, zEnd, speed = 0.015, scale = 1.1 }: { zStart: number; zEnd: number; speed?: number; scale?: number }) {
  const geometry = useMemo(() => buildXGeometry(), []);
  const meshRef = useRef<THREE.Mesh>(null);
  const materialRef = useRef<THREE.MeshBasicMaterial>(null);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    const mesh = meshRef.current;
    const mat = materialRef.current;
    if (!mesh || !mat) return;

    const cycle = (t * speed) % 1;
    mesh.position.z = THREE.MathUtils.lerp(zStart, zEnd, cycle);
    mesh.position.x = Math.sin(t * 0.4) * 1.6;
    mesh.position.y = 1.8 + Math.cos(t * 0.3) * 0.5;
    mesh.rotation.z = t * 0.3;
    mesh.rotation.y = Math.sin(t * 0.2) * 0.4;

    // fades in/out near the start and end of its drift, and gently pulses
    const edgeFade = Math.min(1, cycle * 6, (1 - cycle) * 6);
    mat.opacity = edgeFade * (0.45 + Math.sin(t * 2.2) * 0.2);
  });

  return (
    <mesh ref={meshRef} geometry={geometry} scale={scale}>
      <meshBasicMaterial ref={materialRef} vertexColors transparent opacity={0} toneMapped={false} side={THREE.DoubleSide} />
    </mesh>
  );
}
