"use client";

import * as React from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { MapPin, Phone } from "lucide-react";

import { prefersReducedMotion, registerScrollTrigger } from "@/lib/scroll";

const LOCATIONS = [
  {
    label: "Main Factory",
    line: "Al-Kharj Industrial City",
    detail: "Postal Code: 16416",
  },
  { label: "Riyadh Branch", line: "Riyadh, Al Mansourah" },
  { label: "Shifa Industrial", line: "Shifa Industrial, Riyadh" },
];

const PHONE = "0504181925";

/**
 * Pinned contact sequence.
 *
 * Step 1: the "Get In Touch" heading animates in.
 * Step 2: the phone card follows.
 * Step 3: the locations card follows, then the pin releases.
 */
export function ContactSection() {
  const root = React.useRef<HTMLDivElement | null>(null);

  useGSAP(
    () => {
      registerScrollTrigger();

      // Scoped selector string + toArray: the same pattern every other pinned
      // section here uses, and it reliably picks up all three steps.
      const steps = gsap.utils.toArray<HTMLElement>("[data-contact-step]");
      if (!steps.length) return;

      if (prefersReducedMotion()) {
        gsap.set(steps, { opacity: 1, y: 0 });
        return;
      }

      gsap
        .timeline({
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: () => "+=" + window.innerHeight * 2.5,
            scrub: 1,
            pin: true,
            anticipatePin: 1,
          },
        })
        .fromTo(
          steps,
          { opacity: 0, y: 50 },
          {
            opacity: 1,
            y: 0,
            duration: 1.5,
            ease: "power2.out",
            // Each step lands well before the next begins, so the heading,
            // phone and locations arrive one at a time as you scroll.
            stagger: { each: 1.5 },
          }
        );
    },
    { scope: root }
  );

  return (
    <div
      ref={root}
      className="relative z-20 flex h-screen w-full flex-col items-center justify-center overflow-hidden px-4 py-10 text-white sm:px-6"
    >
      <div className="mx-auto flex w-full max-w-4xl flex-col items-center gap-6 text-center sm:gap-8">
        {/* Step 1 */}
        <div data-contact-step className="opacity-0">
          <span className="mb-2 block text-xs font-semibold tracking-[0.2em] text-amber-400/90 uppercase sm:text-sm">
            Contact Us
          </span>
          <h2 className="text-3xl font-bold tracking-tight text-balance sm:text-4xl md:text-6xl">
            Get In Touch
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-sm text-gray-400 text-balance sm:text-base md:text-lg">
            Reach out to discuss your next infrastructure and industrial
            projects.
          </p>
        </div>

        {/* Step 2 */}
        <div
          data-contact-step
          className="flex w-full max-w-md items-center justify-center opacity-0"
        >
          <a
            href={`tel:${PHONE}`}
            className="group flex w-full items-center justify-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-4 transition-colors duration-300 hover:border-amber-400/50 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400/60 sm:gap-5 sm:p-6"
          >
            <div className="rounded-xl bg-white/10 p-3 transition-colors group-hover:bg-amber-400 group-hover:text-black sm:p-3.5">
              <Phone className="h-6 w-6 sm:h-7 sm:w-7" aria-hidden="true" />
            </div>
            <div className="text-left">
              <span className="mb-0.5 block text-[10px] tracking-wider text-gray-400 uppercase sm:text-xs">
                Phone Number
              </span>
              <span className="text-lg font-semibold tracking-wide text-white sm:text-xl">
                {PHONE}
              </span>
            </div>
          </a>
        </div>

        {/* Step 3 */}
        <div
          data-contact-step
          className="w-full rounded-2xl border border-white/10 bg-white/5 p-4 opacity-0 backdrop-blur-sm sm:p-6 md:p-8"
        >
          <div className="mb-5 flex items-center justify-center gap-2 sm:mb-6">
            <MapPin className="h-5 w-5 text-amber-400" aria-hidden="true" />
            <h3 className="text-lg font-semibold tracking-wide sm:text-xl">
              Locations &amp; Factory
            </h3>
          </div>

          <div className="grid grid-cols-1 gap-3 text-left sm:grid-cols-3 sm:gap-4">
            {LOCATIONS.map((loc) => (
              <div
                key={loc.label}
                className="rounded-xl border border-white/5 bg-white/5 p-3 sm:p-4"
              >
                <span className="mb-1 block text-[10px] font-semibold tracking-wider text-amber-400 uppercase sm:text-xs">
                  {loc.label}
                </span>
                <p className="text-sm font-medium text-gray-200">{loc.line}</p>
                {loc.detail && (
                  <p className="mt-1 text-xs text-gray-400">{loc.detail}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default ContactSection;
