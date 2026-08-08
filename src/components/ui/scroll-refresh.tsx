"use client";

import * as React from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { registerScrollTrigger } from "@/lib/scroll";

/**
 * Recalculates every ScrollTrigger once the whole page has mounted.
 *
 * Each pinned section measures itself when its own component mounts, but every
 * later pin inserts a spacer that changes the document height - so triggers
 * created early can end up with a zero-length pin. One refresh after the last
 * section mounts (and again once images have loaded) settles them all.
 */
export function ScrollRefresh() {
  React.useEffect(() => {
    registerScrollTrigger();

    const refresh = () => ScrollTrigger.refresh();
    const raf = requestAnimationFrame(refresh);
    window.addEventListener("load", refresh);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("load", refresh);
    };
  }, []);

  return null;
}

export default ScrollRefresh;
