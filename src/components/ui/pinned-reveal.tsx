"use client";

import * as React from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

import { prefersReducedMotion, registerScrollTrigger } from "@/lib/scroll";
import { cn } from "@/lib/utils";

interface PinnedTextRevealProps {
  /** Revealed word by word across the pinned scroll. */
  text: string;
  /** Title / subtitle block, pinned above the text. */
  header?: React.ReactNode;
  /** Buttons or any trailing block, pinned below the text. */
  footer?: React.ReactNode;
  align?: "left" | "center" | "right";
  className?: string;
}

/**
 * Pins a section and maps the scroll through it onto a word-by-word reveal, so
 * the page cannot scroll past before the text has finished lighting up.
 *
 * Step 1: the heading holds in place.
 * Step 2: each word lights from dim to full, one after another.
 * Step 3: the pin releases into the next section.
 */
export function PinnedTextReveal({
  text,
  header,
  footer,
  align = "left",
  className,
}: Readonly<PinnedTextRevealProps>) {
  const root = React.useRef<HTMLDivElement | null>(null);
  const words = React.useMemo(() => text.split(" "), [text]);

  useGSAP(
    () => {
      registerScrollTrigger();

      const wordEls = gsap.utils.toArray<HTMLElement>("[data-reveal-word]");

      if (prefersReducedMotion()) {
        gsap.set(wordEls, { opacity: 1 });
        return;
      }

      gsap.timeline({
        scrollTrigger: {
          trigger: root.current,
          start: "top top",
          end: () => "+=" + window.innerHeight * 2,
          scrub: 1,
          pin: true,
          anticipatePin: 1,
        },
      }).fromTo(
        wordEls,
        { opacity: 0.2 },
        {
          opacity: 1,
          duration: 1,
          ease: "none",
          stagger: { each: 0.6 },
        }
      );
    },
    { scope: root, dependencies: [words.length] }
  );

  return (
    <div
      ref={root}
      className={cn(
        "relative z-20 flex h-screen w-full flex-col justify-center overflow-hidden",
        "px-4 py-10 sm:px-6 md:px-8 lg:px-12",
        align === "center" && "items-center text-center",
        align === "right" && "items-end text-right",
        align !== "center" && align !== "right" && "items-start text-left",
        className
      )}
    >
      <div className="w-full max-w-sm sm:max-w-lg md:max-w-2xl lg:max-w-4xl xl:max-w-5xl">
        {header}

        <p
          className={cn(
            "mb-8 flex flex-wrap text-2xl font-bold text-white/20 sm:mb-10 md:text-3xl lg:text-4xl xl:text-5xl",
            align === "center" && "justify-center"
          )}
        >
          {words.map((word, i) => (
            <span key={`${word}-${i}`} className="relative mx-1 lg:mx-2.5">
              <span aria-hidden="true" className="absolute text-white opacity-20">
                {word}
              </span>
              <span data-reveal-word className="relative text-white">
                {word}
              </span>
            </span>
          ))}
        </p>

        {footer}
      </div>
    </div>
  );
}

export default PinnedTextReveal;
