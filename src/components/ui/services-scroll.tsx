"use client";

import * as React from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

import { prefersReducedMotion, registerScrollTrigger } from "@/lib/scroll";
import { cn } from "@/lib/utils";

export interface ServiceFeature {
  title: string;
  description: string;
}

interface ServicesScrollRevealProps {
  features: ServiceFeature[];
  /** Title / subtitle / description block, pinned above the grid. */
  header?: React.ReactNode;
  className?: string;
}

/**
 * Pinned Services panel.
 *
 * Step 1: the header holds in place.
 * Step 2: the service cards reveal one per scroll step.
 * Step 3: the pin releases into the next section.
 */
export function ServicesScrollReveal({
  features,
  header,
  className,
}: Readonly<ServicesScrollRevealProps>) {
  const root = React.useRef<HTMLDivElement | null>(null);

  useGSAP(
    () => {
      registerScrollTrigger();

      const cards = gsap.utils.toArray<HTMLElement>("[data-service-card]");

      if (prefersReducedMotion()) {
        gsap.set(cards, { opacity: 1, y: 0, scale: 1 });
        return;
      }

      gsap.timeline({
        scrollTrigger: {
          trigger: root.current,
          start: "top top",
          end: () => "+=" + window.innerHeight * 3,
          scrub: 1,
          pin: true,
          anticipatePin: 1,
        },
      }).fromTo(
        cards,
        { opacity: 0, y: 30, scale: 0.96 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 3,
          ease: "power2.out",
          stagger: { each: 0.5 },
        }
      );
    },
    { scope: root, dependencies: [features.length] }
  );

  return (
    <div
      ref={root}
      className={cn(
        "relative z-20 flex h-screen w-full flex-col items-center justify-center overflow-hidden px-4 py-10 sm:px-6 lg:px-12",
        className
      )}
    >
      <div className="w-full max-w-5xl">
        {header}

        <div className="grid grid-cols-2 gap-2.5 sm:gap-3 lg:grid-cols-3 lg:gap-4">
          {features.map((feature) => (
            <div
              key={feature.title}
              data-service-card
              className={cn(
                "group rounded-lg p-3 sm:rounded-xl sm:p-4 lg:p-5",
                "border border-white/10 bg-white/5 backdrop-blur-sm",
                "transition-colors duration-300 hover:border-white/20 hover:bg-white/10"
              )}
            >
              <div className="flex items-start gap-2.5 sm:gap-3">
                <div className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-primary/60 transition-colors group-hover:bg-primary" />
                <div className="min-w-0 flex-1 space-y-1">
                  <h3 className="text-sm leading-snug font-semibold text-white sm:text-base">
                    {feature.title}
                  </h3>
                  <p className="text-xs leading-relaxed text-white/60 sm:text-sm">
                    {feature.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default ServicesScrollReveal;
