"use client";

import {
  ScrollPortraitWall,
  type Speaker,
} from "@/components/ui/scroll-portrait-wall";

/**
 * Portfolio images from `public/portfolio/`.
 *
 * `name` is not displayed (captions are off) but is still used as the image
 * `alt` text, so it stays meaningful for screen readers.
 */
const works: Speaker[] = Array.from({ length: 15 }, (_, i) => ({
  name: `Ammar Al-Dyar project ${i + 1}`,
  role: "",
  src: `/portfolio/work-${i + 1}.png`,
}));

export function OurWorksSection() {
  return (
    <ScrollPortraitWall
      title="Selected Works"
      date="2025 — 2026"
      hint="scroll down to explore portfolio"
      speakers={works}
      showCaptions={false}
    />
  );
}

export default OurWorksSection;
