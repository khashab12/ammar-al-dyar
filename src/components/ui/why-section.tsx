"use client";

import * as React from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import {
  Award,
  BadgeCheck,
  Compass,
  Layers,
  Lightbulb,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";

import { prefersReducedMotion, registerScrollTrigger } from "@/lib/scroll";
import { cn } from "@/lib/utils";

interface Pillar {
  label: string;
  Icon: LucideIcon;
}

const PILLARS: Pillar[] = [
  { label: "Expertise & Professionalism", Icon: Award },
  { label: "Comprehensive Turnkey Solutions", Icon: Layers },
  { label: "Innovation & Development", Icon: Lightbulb },
  { label: "Quality & Compliance", Icon: ShieldCheck },
  { label: "Reputation & Credibility", Icon: BadgeCheck },
  { label: "Engineering Excellence", Icon: Compass },
];

/**
 * "Why Ammar Al-Dyar" - pinned.
 *
 * Step 1: the title fades and scales in.
 * Step 2: the six pillars reveal one by one.
 * Step 3: the pin releases into the next section.
 */
export function WhySection() {
  const root = React.useRef<HTMLDivElement | null>(null);

  useGSAP(
    () => {
      registerScrollTrigger();

      const head = gsap.utils.toArray<HTMLElement>("[data-why-head]");
      const pillars = gsap.utils.toArray<HTMLElement>("[data-why-pillar]");

      if (prefersReducedMotion()) {
        gsap.set([...head, ...pillars], { opacity: 1, y: 0, scale: 1 });
        return;
      }

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: root.current,
          start: "top top",
          end: () => "+=" + window.innerHeight * 2.5,
          scrub: 1,
          pin: true,
          anticipatePin: 1,
        },
      });

      tl.fromTo(
        head,
        { opacity: 0, y: 24, scale: 0.94 },
        { opacity: 1, y: 0, scale: 1, duration: 1, ease: "power2.out" }
      ).fromTo(
        pillars,
        { opacity: 0, y: 28, scale: 0.97 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 3,
          ease: "power2.out",
          stagger: { each: 0.5 },
        },
        "+=0.2"
      );
    },
    { scope: root }
  );

  return (
    <div
      ref={root}
      className="relative z-20 flex h-screen w-full flex-col items-center justify-center overflow-hidden px-4 py-10 sm:px-6"
    >
      {/* Seamless blend: transparent at the top so the globe fades out
          gradually instead of being cut by a hard horizontal edge, then
          solid background behind the content. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-transparent via-background/80 to-background"
      />

      <div className="mx-auto flex w-full max-w-5xl flex-col items-center">
        <h2
          data-why-head
          className="text-center text-3xl font-semibold tracking-tight text-balance text-white sm:text-4xl md:text-5xl"
        >
          Why Ammar Al-Dyar
        </h2>

        <div
          data-why-head
          aria-hidden="true"
          className="mt-4 h-px w-24 bg-gradient-to-r from-transparent via-white/40 to-transparent"
        />

        <ul className="mt-8 grid w-full grid-cols-2 gap-2.5 sm:mt-10 sm:gap-3 lg:grid-cols-3 lg:gap-4">
          {PILLARS.map(({ label, Icon }) => (
            <li
              key={label}
              data-why-pillar
              className={cn(
                "group flex items-center gap-3 rounded-xl px-3 py-3 sm:px-4 sm:py-4",
                "border border-white/10 bg-white/5 backdrop-blur",
                "shadow-[0_0_24px_-12px_rgba(255,255,255,0.25)]",
                "transition-colors duration-300 hover:border-white/20 hover:bg-white/10"
              )}
            >
              <span className="flex size-8 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-white/70 transition-colors duration-300 group-hover:text-white sm:size-9">
                <Icon className="size-4" strokeWidth={1.75} aria-hidden="true" />
              </span>
              <span className="text-xs leading-snug font-medium tracking-tight text-white/85 transition-colors duration-300 group-hover:text-white sm:text-sm">
                {label}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default WhySection;
