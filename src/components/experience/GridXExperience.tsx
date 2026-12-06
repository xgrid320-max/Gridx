"use client";

import { Suspense, useMemo, useRef, type RefObject } from "react";
import Link from "next/link";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Html, ScrollControls, useScroll } from "@react-three/drei";
import { EffectComposer, Bloom } from "@react-three/postprocessing";
import * as THREE from "three";
import { ROOMS, TOTAL_PAGES } from "./content";
import { ROOM_Z } from "./path";
import { ExteriorPlaza, ExteriorPlazaTitle } from "./ExteriorPlaza";
import { InteriorCorridor } from "./InteriorCorridor";
import { RoomContentPanel } from "./RoomContentPanel";
import { RoomFurniture } from "./RoomFurniture";
import { FloatingXGhost } from "./FloatingXGhost";
import { CameraRig } from "./CameraRig";

function EnterPrompt() {
  const scroll = useScroll();
  const ref = useRef<HTMLDivElement>(null);

  useFrame(() => {
    if (!ref.current) return;
    const t = 1 - Math.min(1, scroll.offset / 0.12);
    ref.current.style.opacity = String(t);
  });

  return (
    <Html position={[0, 1.6, 4]} center transform distanceFactor={10} wrapperClass="pointer-events-none">
      <div ref={ref} className="text-center">
        <p className="animate-bounce font-mono text-xs uppercase tracking-[0.3em] text-orange">
          Scroll to Walk In ↓
        </p>
      </div>
    </Html>
  );
}

function FinalePanel() {
  const scroll = useScroll();
  const ref = useRef<HTMLDivElement>(null);

  useFrame(() => {
    if (!ref.current) return;
    const t = Math.max(0, (scroll.offset - 0.88) / 0.12);
    ref.current.style.opacity = String(Math.min(1, t));
    ref.current.style.transform = `translateY(${(1 - Math.min(1, t)) * 20}px)`;
  });

  return (
    <Html position={[0, 1.8, ROOM_Z.finale]} center transform distanceFactor={6} wrapperClass="pointer-events-none">
      <div ref={ref} className="w-[380px] text-center" style={{ opacity: 0 }}>
        <p className="font-mono text-[10px] uppercase tracking-widest text-orange">End of the Tour</p>
        <h3 className="mt-2 font-display text-2xl font-bold text-white">Let&apos;s build yours.</h3>
        <div className="pointer-events-auto mt-5 flex justify-center gap-3">
          <Link
            href="/shop"
            className="border border-orange bg-orange px-5 py-2 font-mono text-[10px] uppercase tracking-widest text-navy-deep"
          >
            Shop
          </Link>
          <Link
            href="/contact"
            className="border border-white/30 px-5 py-2 font-mono text-[10px] uppercase tracking-widest text-white"
          >
            Start a Project
          </Link>
        </div>
      </div>
    </Html>
  );
}

function smoothstep(x: number, edge0: number, edge1: number) {
  const t = THREE.MathUtils.clamp((x - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
}

const SKY_COLOR = "#E8E2D6";
const SITE_NAVY = "#0f1838"; // --navy-deep, so the floor of the page below picks up exactly where the scene left off

/**
 * The experience IS the homepage, not an intro to it — so its colors fade
 * from daylight into the site's own navy as you walk deeper in, instead of
 * cutting hard into the 2D navy sections the moment you scroll past it.
 */
function ThemeBridge({ fogRef }: { fogRef: RefObject<THREE.Fog | null> }) {
  const scroll = useScroll();
  const { gl } = useThree();
  const warm = useMemo(() => new THREE.Color(SKY_COLOR), []);
  const deep = useMemo(() => new THREE.Color(SITE_NAVY), []);
  const current = useMemo(() => new THREE.Color(), []);

  useFrame(() => {
    const t = smoothstep(scroll.offset, 0.32, 0.95);
    current.copy(warm).lerp(deep, t);
    gl.setClearColor(current);
    if (fogRef.current) fogRef.current.color.copy(current);
  });

  return null;
}

function Scene() {
  const fogRef = useRef<THREE.Fog>(null);

  return (
    <>
      <fog ref={fogRef} attach="fog" args={[SKY_COLOR, 12, 70]} />
      <ambientLight intensity={0.6} color="#FFF3E0" />
      <hemisphereLight args={["#BFD9F0", "#8A5A33", 0.45]} />

      <ScrollControls pages={TOTAL_PAGES} damping={0.25}>
        <ThemeBridge fogRef={fogRef} />
        <CameraRig />
        {/*
          Only the texture-loading geometry sits inside Suspense. Every
          <Html> overlay below (title, prompts, content cards, finale)
          stays permanently mounted outside it — if they were inside a
          boundary that suspends/resolves, drei's Html portal unmounting
          mid-resolution is exactly what crashes React 19 ("Attempted to
          synchronously unmount a root while React was already rendering").
        */}
        <Suspense fallback={null}>
          <ExteriorPlaza />
        </Suspense>
        <ExteriorPlazaTitle />
        <Suspense fallback={null}>
          <InteriorCorridor />
        </Suspense>
        <EnterPrompt />
        {ROOMS.map((room) => (
          <RoomFurniture key={`furniture-${room.id}`} room={room} />
        ))}
        {ROOMS.map((room) => (
          <RoomContentPanel key={room.id} room={room} />
        ))}
        <FinalePanel />
        <FloatingXGhost zStart={-10} zEnd={-60} speed={0.012} />
        <FloatingXGhost zStart={-55} zEnd={-15} speed={0.018} scale={0.7} />
      </ScrollControls>

      <EffectComposer multisampling={0}>
        <Bloom intensity={0.4} luminanceThreshold={0.6} luminanceSmoothing={0.3} mipmapBlur />
      </EffectComposer>
    </>
  );
}

export function GridXExperience() {
  return (
    <div className="relative h-screen w-full overflow-hidden border-b border-white/10 bg-navy-deep">
      <Canvas
        shadows
        dpr={[1, 1.5]}
        gl={{ antialias: true, powerPreference: "high-performance" }}
        camera={{ fov: 55, near: 0.1, far: 100, position: [0, 5.5, 16] }}
        onCreated={({ gl }) => gl.setClearColor(new THREE.Color(SKY_COLOR))}
      >
        <Suspense fallback={null}>
          <Scene />
        </Suspense>
      </Canvas>
    </div>
  );
}
