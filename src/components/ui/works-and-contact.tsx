'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Phone, MapPin } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

/** Portfolio images from `public/portfolio/`. */
const WORKS = Array.from({ length: 15 }, (_, i) => ({
  src: `/portfolio/work-${i + 1}.png`,
  alt: `Ammar Al-Dyar project ${i + 1}`,
}));

export default function WorksAndContactSection() {
  const containerRef = useRef(null);

  // Selected Works Refs
  const worksHeadingRef = useRef(null);
  const worksImagesRef = useRef(null);

  // Contact Refs
  const contactHeadingRef = useRef(null);
  const phoneRef = useRef(null);
  const addressRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // 1. إنشاء Master Timeline بتثبيت كامل الشاشة (Pinning)
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: '+=3500', // مسافة السكرول الإجمالية لجميع المراحل
          pin: true,
          scrub: 1,
          anticipatePin: 1,
        },
      });

      // --- المرحلة الأولى: أنيميشن Selected Works والصور ---
      tl.fromTo(
        worksHeadingRef.current,
        { opacity: 0, scale: 0.9 },
        { opacity: 1, scale: 1, duration: 1 }
      )
      .fromTo(
        worksImagesRef.current,
        { opacity: 0, y: 100 },
        { opacity: 1, y: 0, duration: 1.5 },
        '<'
      )
      .to({}, { duration: 1 }) // ثبات لحظي لمشاهدة الصور

      // خروج سكشن Selected Works
      .to([worksHeadingRef.current, worksImagesRef.current], {
        opacity: 0,
        y: -50,
        duration: 1,
      })

      // --- المرحلة الثانية: أنيميشن Contact Us بالتتابع ---
      // 1. عنوان Get In Touch
      .fromTo(
        contactHeadingRef.current,
        { opacity: 0, y: 50 },
        { opacity: 1, y: 0, duration: 1 }
      )
      .to({}, { duration: 0.5 })

      // 2. ظهور الرقم
      .fromTo(
        phoneRef.current,
        { opacity: 0, y: 50 },
        { opacity: 1, y: 0, duration: 1 }
      )
      .to({}, { duration: 0.5 })

      // 3. ظهور المصنع والعناوين
      .fromTo(
        addressRef.current,
        { opacity: 0, y: 50 },
        { opacity: 1, y: 0, duration: 1 }
      );

    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={containerRef}
      className="h-screen w-full bg-[#0B0B0E] text-white relative overflow-hidden flex flex-col justify-center items-center px-6"
    >
      {/* ==================== 1. SELECTED WORKS LAYER ==================== */}
      <div className="absolute inset-0 flex flex-col justify-center items-center pointer-events-none z-10">
        <div ref={worksHeadingRef} className="text-center z-20">
          <h2 className="text-5xl md:text-7xl font-bold tracking-tight">
            Selected Works
          </h2>
          <span className="text-amber-400/80 text-sm tracking-widest mt-2 block">
            2025 — 2026
          </span>
        </div>

        {/* شبكة الصور */}
        <div ref={worksImagesRef} className="absolute inset-0 w-full h-full pointer-events-auto">
          <div className="grid h-full w-full grid-cols-3 gap-1 sm:grid-cols-4 lg:grid-cols-5">
            {WORKS.map((work) => (
              /* eslint-disable-next-line @next/next/no-img-element */
              <img
                key={work.src}
                src={work.src}
                alt={work.alt}
                decoding="async"
                loading="lazy"
                className="h-full w-full object-cover"
              />
            ))}
          </div>
          {/* Scrim so the pinned heading stays legible over the photos. */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[#0B0B0E]/70"
          />
        </div>
      </div>

      {/* ==================== 2. CONTACT SECTION LAYER ==================== */}
      <div className="max-w-4xl w-full flex flex-col items-center gap-8 text-center z-20">

        {/* Step 1: Heading */}
        <div ref={contactHeadingRef} className="opacity-0">
          <span className="text-amber-400/90 text-sm uppercase tracking-[0.2em] font-semibold mb-2 block">
            Contact Us
          </span>
          <h2 className="text-4xl md:text-6xl font-bold tracking-tight">
            Get In Touch
          </h2>
          <p className="text-gray-400 text-base md:text-lg mt-3 max-w-lg mx-auto">
            Reach out to discuss your next infrastructure and industrial projects.
          </p>
        </div>

        {/* Step 2: Phone */}
        <div ref={phoneRef} className="opacity-0 flex justify-center items-center w-full max-w-md">
          <a
            href="tel:0504181925"
            className="flex items-center gap-5 bg-white/5 border border-white/10 hover:border-amber-400/50 p-6 rounded-2xl transition-all duration-300 group w-full text-left justify-center"
          >
            <div className="p-3.5 bg-white/10 rounded-xl group-hover:bg-amber-400 group-hover:text-black transition-colors">
              <Phone className="w-7 h-7" />
            </div>
            <div>
              <span className="text-xs text-gray-400 block uppercase tracking-wider mb-0.5">
                Phone Number
              </span>
              <span className="text-xl font-semibold tracking-wide text-white">
                0504181925
              </span>
            </div>
          </a>
        </div>

        {/* Step 3: Factory & Locations */}
        <div ref={addressRef} className="opacity-0 w-full bg-white/5 border border-white/10 rounded-2xl p-6 md:p-8 backdrop-blur-sm">
          <div className="flex items-center justify-center gap-2 mb-6">
            <MapPin className="w-5 h-5 text-amber-400" />
            <h3 className="text-xl font-semibold tracking-wide">
              Locations &amp; Factory
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-left">
            <div className="p-4 bg-white/5 rounded-xl border border-white/5">
              <span className="text-xs text-amber-400 font-semibold uppercase tracking-wider block mb-1">
                Main Factory
              </span>
              <p className="text-sm font-medium text-gray-200">
                Al-Kharj Industrial City
              </p>
              <p className="text-xs text-gray-400 mt-1">Postal Code: 16416</p>
            </div>

            <div className="p-4 bg-white/5 rounded-xl border border-white/5">
              <span className="text-xs text-amber-400 font-semibold uppercase tracking-wider block mb-1">
                Riyadh Branch
              </span>
              <p className="text-sm font-medium text-gray-200">
                Riyadh, Al Mansourah
              </p>
            </div>

            <div className="p-4 bg-white/5 rounded-xl border border-white/5">
              <span className="text-xs text-amber-400 font-semibold uppercase tracking-wider block mb-1">
                Shifa Industrial
              </span>
              <p className="text-sm font-medium text-gray-200">
                Shifa Industrial, Riyadh
              </p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
