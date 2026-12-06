"use client";

import { Suspense, useMemo, useRef, type RefObject } from "react";
import Link from "next/link";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { ScrollControls, useScroll } from "@react-three/drei";
import { EffectComposer, Bloom } from "@react-three/postprocessing";
import * as THREE from "three";
import { HOUSES, ROOMS, TOTAL_PAGES } from "./content";
import { ROOM_Z } from "./path";
import { ExteriorPlaza, ExteriorPlazaTitleLogic, ExteriorPlazaTitleCard } from "./ExteriorPlaza";
import { InteriorCorridor } from "./InteriorCorridor";
import { RoomContentPanelLogic, RoomContentCard } from "./RoomContentPanel";
import { RoomFurniture } from "./RoomFurniture";
import { HouseLabelCard } from "./HouseLabel";
import { FloatingXGhost } from "./FloatingXGhost";
import { CameraRig } from "./CameraRig";
import { useScreenProjector } from "./useScreenProjector";

type Refs = RefObject<HTMLDivElement | null>;

/** Logic-only: projects the "scroll to walk in" prompt and fades it out early. The markup lives in EnterPromptCard. */
function EnterPromptLogic({ domRef }: { domRef: Refs }) {
  const scroll = useScroll();
  useScreenProjector([0, 1.6, 4], domRef);

  useFrame(() => {
    if (!domRef.current) return;
    const t = 1 - Math.min(1, scroll.offset / 0.12);
    domRef.current.style.opacity = String(t);
  });

  return null;
}

function EnterPromptCard({ domRef }: { domRef: Refs }) {
  return (
    <div ref={domRef} className="pointer-events-none absolute left-0 top-0 text-center">
      <p className="animate-bounce font-mono text-xs uppercase tracking-[0.3em] text-orange">
        Scroll to Walk In ↓
      </p>
    </div>
  );
}

/** Logic-only: projects the finale panel and drives its reveal fade/slide. The markup lives in FinaleCard. */
function FinalePanelLogic({ domRef }: { domRef: Refs }) {
  const scroll = useScroll();
  const extraRef = useRef("");
  useScreenProjector([0, 1.8, ROOM_Z.finale], domRef, () => extraRef.current);

  useFrame(() => {
    if (!domRef.current) return;
    const t = Math.min(1, Math.max(0, (scroll.offset - 0.88) / 0.12));
    domRef.current.style.opacity = String(t);
    extraRef.current = `translateY(${(1 - t) * 20}px)`;
  });

  return null;
}

function FinaleCard({ domRef }: { domRef: Refs }) {
  return (
    <div ref={domRef} className="pointer-events-none absolute left-0 top-0 w-[380px] text-center" style={{ opacity: 0 }}>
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

type SceneRefs = {
  titleRef: Refs;
  enterRef: Refs;
  finaleRef: Refs;
  roomRefs: Record<string, Refs>;
  houseLabelRefs: Record<string, Refs>;
};

function Scene({ titleRef, enterRef, finaleRef, roomRefs, houseLabelRefs }: SceneRefs) {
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
          Only the texture-loading geometry sits inside Suspense — no <Html>
          involved anywhere in this experience anymore (see
          useScreenProjector.ts for why: drei's Html portal crashes React 19
          on first load, not just on remount, so it's avoided entirely
          rather than patched around).
        */}
        <Suspense fallback={null}>
          <ExteriorPlaza houseLabelRefs={houseLabelRefs} />
        </Suspense>
        <ExteriorPlazaTitleLogic domRef={titleRef} />
        <Suspense fallback={null}>
          <InteriorCorridor />
        </Suspense>
        <EnterPromptLogic domRef={enterRef} />
        {ROOMS.map((room) => (
          <RoomFurniture key={`furniture-${room.id}`} room={room} />
        ))}
        {ROOMS.map((room) => (
          <RoomContentPanelLogic key={room.id} room={room} domRef={roomRefs[room.id]} />
        ))}
        <FinalePanelLogic domRef={finaleRef} />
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
  const titleRef = useRef<HTMLDivElement>(null);
  const enterRef = useRef<HTMLDivElement>(null);
  const finaleRef = useRef<HTMLDivElement>(null);
  const roomRefsObj = useMemo(
    () => Object.fromEntries(ROOMS.map((room) => [room.id, { current: null } as { current: HTMLDivElement | null }])),
    []
  );
  const houseLabelRefsObj = useMemo(
    () =>
      Object.fromEntries(
        HOUSES.filter((house) => !house.isMain).map((house) => [
          house.id,
          { current: null } as { current: HTMLDivElement | null },
        ])
      ),
    []
  );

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
          <Scene
            titleRef={titleRef}
            enterRef={enterRef}
            finaleRef={finaleRef}
            roomRefs={roomRefsObj}
            houseLabelRefs={houseLabelRefsObj}
          />
        </Suspense>
      </Canvas>

      {/*
        Plain DOM overlay, a sibling of the Canvas rather than inside it —
        each card below is positioned every frame by its matching *Logic
        component (via useScreenProjector), not by any React-DOM portal.
      */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <ExteriorPlazaTitleCard domRef={titleRef} />
        <EnterPromptCard domRef={enterRef} />
        {HOUSES.filter((house) => !house.isMain).map((house) => (
          <HouseLabelCard key={house.id} house={house} domRef={houseLabelRefsObj[house.id]} />
        ))}
        {ROOMS.map((room) => (
          <RoomContentCard key={room.id} room={room} domRef={roomRefsObj[room.id]} />
        ))}
        <FinaleCard domRef={finaleRef} />
      </div>
    </div>
  );
}
