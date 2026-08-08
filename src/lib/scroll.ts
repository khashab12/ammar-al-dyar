"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * Registers ScrollTrigger exactly once, on the client only.
 *
 * GSAP warns if a plugin is registered repeatedly, and `registerPlugin` touches
 * `document`, so every component that builds a ScrollTrigger calls this from
 * inside `useGSAP` rather than at module scope.
 */
let registered = false;

export function registerScrollTrigger() {
  if (registered || typeof window === "undefined") return;
  gsap.registerPlugin(ScrollTrigger);
  registered = true;
}

/** True when the visitor asked the OS to reduce motion. */
export function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}
