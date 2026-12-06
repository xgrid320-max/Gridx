"use client";

import { Suspense, useRef } from "react";
import Link from "next/link";
import { Canvas, useFrame } from "@react-three/fiber";
import { Html, ScrollControls, useScroll } from "@react-three/drei";
import { EffectComposer, Bloom } from "@react-three/postprocessing";
import * as THREE from "three";
import { ROOMS, TOTAL_PAGES } from "./content";
import { ROOM_Z } from "./path";
import { ExteriorPlaza } from "./ExteriorPlaza";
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

function Scene() {
  return (
    <>
      <fog attach="fog" args={["#E8E2D6", 12, 70]} />
      <ambientLight intensity={0.6} color="#FFF3E0" />
      <hemisphereLight args={["#BFD9F0", "#8A5A33", 0.45]} />

      <ScrollControls pages={TOTAL_PAGES} damping={0.25}>
        <CameraRig />
        <ExteriorPlaza />
        <InteriorCorridor />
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
        onCreated={({ gl }) => gl.setClearColor(new THREE.Color("#E8E2D6"))}
      >
        <Suspense fallback={null}>
          <Scene />
        </Suspense>
      </Canvas>

      <SkipButton />
    </div>
  );
}

function SkipButton() {
  const wrapperRef = useRef<HTMLDivElement>(null);

  function handleSkip() {
    const root = wrapperRef.current?.parentElement; // the experience's own h-screen wrapper
    const top = (root?.getBoundingClientRect().bottom ?? window.innerHeight) + window.scrollY;
    window.scrollTo({ top, behavior: "smooth" });
  }

  return (
    <div ref={wrapperRef} className="absolute bottom-6 right-6 z-10">
      <button
        onClick={handleSkip}
        className="border border-white/20 bg-navy-deep/70 px-4 py-2 font-mono text-[10px] uppercase tracking-widest text-ink-secondary backdrop-blur transition hover:border-orange hover:text-orange"
      >
        Skip Intro ↓
      </button>
    </div>
  );
}
