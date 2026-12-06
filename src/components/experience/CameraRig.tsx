"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { useScroll } from "@react-three/drei";
import * as THREE from "three";
import { positionCurve, lookAtCurve } from "./path";

const smoothedOffset = { value: 0 };

export function CameraRig() {
  const scroll = useScroll();
  const targetPos = useRef(new THREE.Vector3());
  const targetLookAt = useRef(new THREE.Vector3());
  const currentLookAt = useRef(new THREE.Vector3(0, 2, -10));

  useFrame((state, delta) => {
    // damp the raw scroll offset so fast flicks/trackpad jitter don't snap the camera
    smoothedOffset.value = THREE.MathUtils.damp(smoothedOffset.value, scroll.offset, 4, delta);
    const t = Math.min(0.999, Math.max(0, smoothedOffset.value));

    positionCurve.getPoint(t, targetPos.current);
    lookAtCurve.getPoint(t, targetLookAt.current);

    state.camera.position.lerp(targetPos.current, 1 - Math.pow(0.001, delta));
    currentLookAt.current.lerp(targetLookAt.current, 1 - Math.pow(0.001, delta));
    state.camera.lookAt(currentLookAt.current);
  });

  return null;
}
