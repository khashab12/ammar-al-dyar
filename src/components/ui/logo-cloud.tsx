"use client";

import * as React from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

import { prefersReducedMotion, registerScrollTrigger } from "@/lib/scroll";
import { cn } from "@/lib/utils";

export interface ClientLogo {
  id?: number | string;
  name: string;
  /** Public path, e.g. "/logos/client-1.svg". Falls back to the name if absent. */
  logo?: string;
  /**
   * Per-logo scale utility, e.g. "scale-150". Use it to enlarge marks that
   * carry a lot of internal whitespace or a very wide aspect ratio.
   */
  scale?: string;
  /** Any extra classes for this logo's <img>. */
  className?: string;
}

export interface LogoCloudProps {
  logos: ClientLogo[];
  title?: string;
  className?: string;
}

/**
 * "Our Clients" - a pinned, scroll-driven logo cloud.
 *
 * Step 1: the title fades in and holds.
 * Step 2: the logos reveal one by one, each staying visible.
 * Step 3: the pin releases into the next section.
 */
export function LogoCloud({
  logos,
  title = "Our Clients",
  className,
}: Readonly<LogoCloudProps>) {
  const root = React.useRef<HTMLDivElement | null>(null);

  useGSAP(
    () => {
      registerScrollTrigger();

      const heading = root.current?.querySelectorAll("[data-cloud-head]");
      const tiles = gsap.utils.toArray<HTMLElement>("[data-cloud-tile]");

      if (prefersReducedMotion()) {
        gsap.set([...(heading ? Array.from(heading) : []), ...tiles], {
          opacity: 1,
          y: 0,
          scale: 1,
        });
        return;
      }

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: root.current,
          start: "top top",
          end: () => "+=" + window.innerHeight * 3,
          scrub: 1,
          pin: true,
          anticipatePin: 1,
        },
      });

      tl.fromTo(
        heading ?? [],
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 1, ease: "power2.out" }
      ).fromTo(
        tiles,
        { opacity: 0, y: 18, scale: 0.94 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 4,
          ease: "power2.out",
          stagger: { each: 0.35 },
        },
        "+=0.2"
      );
    },
    { scope: root, dependencies: [logos.length] }
  );

  return (
    <div
      ref={root}
      className={cn(
        "relative z-20 flex h-screen w-full flex-col items-center justify-center overflow-hidden bg-background px-4 py-10 sm:px-6",
        className
      )}
    >
      <div className="mx-auto flex w-full max-w-5xl flex-col items-center">
        <h2
          data-cloud-head
          className="text-center text-3xl font-semibold tracking-tight text-balance text-white sm:text-4xl md:text-5xl"
        >
          {title}
        </h2>

        <div
          data-cloud-head
          aria-hidden="true"
          className="mt-4 h-px w-24 bg-gradient-to-r from-transparent via-white/40 to-transparent"
        />

        {/* 3 columns on mobile, not 2: at 17 logos a 2-col grid is 9 rows,
            which overflowed the pinned h-screen panel on small phones. */}
        <ul className="mt-6 grid w-full grid-cols-3 gap-1.5 sm:mt-8 sm:gap-2.5 md:grid-cols-4 lg:mt-10 lg:grid-cols-6 lg:gap-3">
          {logos.map((logo) => (
            <li
              key={logo.id ?? logo.name}
              data-cloud-tile
              className={cn(
                "group flex items-center justify-center rounded-xl border transition-colors duration-300",
                logo.logo
                  ? // Client marks are full-colour and mostly dark, so they sit
                    // on a light plate to stay legible on the dark theme.
                    "overflow-hidden border-white/10 bg-white/90 p-2 hover:bg-white sm:p-3 md:p-4"
                  : "border-white/10 bg-white/5 px-2 py-3 backdrop-blur hover:border-white/20 hover:bg-white/10 sm:px-3 sm:py-4"
              )}
            >
              {logo.logo ? (
                /* eslint-disable-next-line @next/next/no-img-element */
                <img
                  src={logo.logo}
                  alt={logo.name}
                  decoding="async"
                  loading="lazy"
                  className={cn(
                    "h-8 max-h-14 w-auto max-w-full object-contain sm:h-12 md:h-14",
                    logo.scale,
                    logo.className
                  )}
                />
              ) : (
                <span className="line-clamp-2 text-center text-[11px] leading-tight font-medium tracking-tight text-white/70 transition-colors duration-300 group-hover:text-white sm:text-xs lg:text-sm">
                  {logo.name}
                </span>
              )}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default LogoCloud;
