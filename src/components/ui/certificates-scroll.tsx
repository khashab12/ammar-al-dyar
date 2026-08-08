"use client";

import * as React from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

import {
  CERTIFICATES,
  CertificateModal,
  type Certificate,
} from "@/components/ui/certificates";
import { prefersReducedMotion, registerScrollTrigger } from "@/lib/scroll";

/**
 * Pinned certificate deck.
 *
 * Step 1: the centre certificate scales up.
 * Step 2: certificate 2 slides out to the RIGHT.
 * Step 3: certificate 3 slides out to the LEFT.
 * Step 4: the deck rests, then the pin releases.
 *
 * Scrolling back up reverses the whole sequence, because the timeline is
 * scrubbed rather than played.
 */
export function CertificatesScroll() {
  const root = React.useRef<HTMLDivElement | null>(null);
  const [activeCert, setActiveCert] = React.useState<Certificate | null>(null);

  useGSAP(
    () => {
      registerScrollTrigger();

      const cards = gsap.utils.toArray<HTMLElement>("[data-cert-card]");
      const [center, right, left] = cards;
      if (!center) return;

      if (prefersReducedMotion()) {
        gsap.set(cards, { opacity: 1, scale: 1, x: 0, y: 0, rotate: 0 });
        gsap.set(right, { xPercent: 105, rotate: 3 });
        gsap.set(left, { xPercent: -105, rotate: -3 });
        return;
      }

      // Percentage offsets resolve against each card's own width, so the fan
      // spacing stays correct at every breakpoint. Narrower screens keep the
      // deck overlapped so the outer cards peek instead of being clipped.
      const w = window.innerWidth;
      const offset = w >= 1024 ? 105 : w >= 640 ? 88 : 58;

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

      tl.fromTo(center, { scale: 1 }, { scale: 1.05, duration: 1, ease: "power2.out" })
        .fromTo(
          right,
          { opacity: 0, xPercent: 0, yPercent: 4, scale: 0.9, rotate: 0 },
          {
            opacity: 1,
            xPercent: offset,
            yPercent: -1,
            scale: 1,
            rotate: 3,
            duration: 1.4,
            ease: "power2.out",
          },
          "+=0.2"
        )
        .fromTo(
          left,
          { opacity: 0, xPercent: 0, yPercent: 4, scale: 0.9, rotate: 0 },
          {
            opacity: 1,
            xPercent: -offset,
            yPercent: -1,
            scale: 1,
            rotate: -3,
            duration: 1.4,
            ease: "power2.out",
          },
          "+=0.2"
        );
    },
    { scope: root }
  );

  const [center, right, left] = CERTIFICATES;
  const ordered: Array<{ cert: Certificate; z: number }> = [
    { cert: center, z: 30 },
    { cert: right, z: 20 },
    { cert: left, z: 10 },
  ];

  return (
    <div
      ref={root}
      className="relative z-20 flex h-screen w-full flex-col items-center justify-center overflow-hidden bg-background px-4 py-10"
    >
      <div className="z-20 mb-6 px-4 text-center sm:mb-8">
        <span className="rounded-full border border-amber-400/20 bg-amber-400/10 px-3 py-1 text-xs font-semibold text-amber-400">
          اعتمادات الجودة العالمية
        </span>
        <h3 className="mt-2 text-2xl font-semibold tracking-tight text-white sm:text-3xl md:text-4xl">
          Our Certified ISO Standards
        </h3>
        <p className="mt-1 text-xs text-slate-400 sm:text-sm">
          اضغط على أي شهادة للتكبير والمعاينة الكاملة
        </p>
      </div>

      <div className="relative flex w-full max-w-7xl flex-1 items-center justify-center">
        {ordered.map(({ cert, z }) => (
          <div
            key={cert.id}
            data-cert-card
            style={{ zIndex: z }}
            className="absolute"
          >
            <button
              type="button"
              onClick={() => setActiveCert(cert)}
              aria-label={`View ${cert.title} certificate`}
              className="group block cursor-pointer overflow-hidden rounded-2xl border-8 border-white bg-white shadow-[0_25px_50px_-12px_rgba(0,0,0,0.7),0_0_30px_rgba(212,175,55,0.15)] transition-shadow duration-300 hover:shadow-[0_30px_60px_-10px_rgba(0,0,0,0.9),0_0_40px_rgba(212,175,55,0.3)] focus:outline-none focus-visible:ring-4 focus-visible:ring-amber-400/60"
            >
              <div className="relative h-[300px] w-[210px] overflow-hidden rounded-lg border-2 border-slate-200 sm:h-[400px] sm:w-[290px] lg:h-[520px] lg:w-[380px]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={cert.image}
                  alt={cert.title}
                  decoding="async"
                  loading="lazy"
                  className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-[1.03]"
                />

                <div className="pointer-events-none absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/70 via-black/10 to-transparent p-3 text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100 sm:p-4">
                  <span className="mb-1 w-max rounded-full bg-white/20 px-2 py-0.5 text-[10px] backdrop-blur-md sm:px-3 sm:py-1 sm:text-xs">
                    🔍 اضغط للتكبير
                  </span>
                  <h4 className="text-xs font-bold sm:text-sm">{cert.title}</h4>
                  <p className="text-[10px] text-slate-300 sm:text-xs">
                    {cert.subtitle}
                  </p>
                </div>
              </div>
            </button>
          </div>
        ))}
      </div>

      <CertificateModal cert={activeCert} onClose={() => setActiveCert(null)} />
    </div>
  );
}

export default CertificatesScroll;
