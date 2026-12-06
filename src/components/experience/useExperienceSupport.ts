"use client";

import { useEffect, useState } from "react";

/**
 * Gates the 3D walkthrough behind real capability checks instead of just
 * screen width: no WebGL, "prefers-reduced-motion", or Save-Data all fall
 * back to the plain 2D homepage sections further down the page.
 */
export function useExperienceSupport(): "checking" | "supported" | "unsupported" {
  const [state, setState] = useState<"checking" | "supported" | "unsupported">("checking");

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;

    let hasWebGL = false;
    try {
      const canvas = document.createElement("canvas");
      hasWebGL = Boolean(
        window.WebGLRenderingContext &&
          (canvas.getContext("webgl2") || canvas.getContext("webgl") || canvas.getContext("experimental-webgl"))
      );
    } catch {
      hasWebGL = false;
    }

    // One-time capability detection after mount — window/navigator/WebGL
    // aren't available during SSR, so this can't be a lazy initializer.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setState(hasWebGL && !reducedMotion && !saveData ? "supported" : "unsupported");
  }, []);

  return state;
}
