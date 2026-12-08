"use client";

import { useEffect, useRef } from "react";

const INTERACTIVE =
  'a, button, [role="button"], [role="tab"], summary, label, select, input[type="checkbox"], input[type="file"], [data-cursor="hover"]';
const TEXT_INPUT =
  'input:not([type="checkbox"]):not([type="file"]):not([type="radio"]):not([type="submit"]), textarea, [contenteditable="true"]';

/**
 * The GridX "X" cursor. Moves with direct transform writes inside one requestAnimationFrame
 * loop (no React re-renders), and the loop stops as soon as the X has caught up with the
 * pointer, so it costs nothing while the mouse is still. Mouse/trackpad only — touch devices
 * keep their normal behaviour.
 */
export default function CustomCursor() {
  const xRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const xEl = xRef.current;
    const dotEl = dotRef.current;
    if (!xEl || !dotEl) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const root = document.documentElement;
    root.classList.add("gx-cursor-on");

    let mouseX = 0;
    let mouseY = 0;
    let x = 0;
    let y = 0;
    let tilt = 0;
    let raf = 0;
    let shown = false;

    function frame() {
      const follow = reduceMotion ? 1 : 0.24;
      const dx = mouseX - x;
      x += dx * follow;
      y += (mouseY - y) * follow;
      // lean into the direction of travel — the "walking" X
      const targetTilt = reduceMotion ? 0 : Math.max(-28, Math.min(28, dx * 0.7));
      tilt += (targetTilt - tilt) * 0.2;
      xEl!.style.transform = `translate3d(${x}px, ${y}px, 0) rotate(${tilt}deg)`;

      const settled = Math.abs(mouseX - x) < 0.1 && Math.abs(mouseY - y) < 0.1 && Math.abs(tilt) < 0.1;
      raf = settled ? 0 : requestAnimationFrame(frame);
    }

    function onMove(e: PointerEvent) {
      if (e.pointerType !== "mouse") return;
      mouseX = e.clientX;
      mouseY = e.clientY;
      dotEl!.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
      if (!shown) {
        shown = true;
        x = mouseX;
        y = mouseY;
        xEl!.style.opacity = "1";
        dotEl!.style.opacity = "1";
      }
      if (!raf) raf = requestAnimationFrame(frame);
    }

    function onOver(e: PointerEvent) {
      const target = e.target as Element | null;
      if (!target?.closest) return;
      xEl!.dataset.state = target.closest(TEXT_INPUT) ? "text" : target.closest(INTERACTIVE) ? "hover" : "";
    }

    function onDown() {
      xEl!.dataset.pressed = "true";
    }
    function onUp() {
      delete xEl!.dataset.pressed;
    }
    function onLeaveWindow() {
      shown = false;
      xEl!.style.opacity = "0";
      dotEl!.style.opacity = "0";
    }

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerover", onOver, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointerup", onUp, { passive: true });
    root.addEventListener("pointerleave", onLeaveWindow);

    return () => {
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerover", onOver);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      root.removeEventListener("pointerleave", onLeaveWindow);
      cancelAnimationFrame(raf);
      root.classList.remove("gx-cursor-on");
    };
  }, []);

  return (
    <>
      <div ref={xRef} className="gx-cursor-x" aria-hidden>
        <div className="gx-cursor-x-inner">
          {/* the X from the GridX logo: orange side wedges, white top/bottom wedges */}
          <svg viewBox="0 0 100 100" width="100%" height="100%">
            <polygon points="0,6 0,94 41,50" fill="#f0791f" />
            <polygon points="100,6 100,94 59,50" fill="#f0791f" />
            <polygon points="10,0 90,0 50,40" fill="#f4f6fb" />
            <polygon points="10,100 90,100 50,60" fill="#f4f6fb" />
          </svg>
        </div>
      </div>
      <div ref={dotRef} className="gx-cursor-dot" aria-hidden />
    </>
  );
}
