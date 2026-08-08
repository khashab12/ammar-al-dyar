"use client";
import React, { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function LampDemo() {
  const containerRef = useRef<HTMLDivElement>(null);
  const lampRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "+=200%", // مسافة سكرول مناسبة لمرحلتين
          scrub: 1,      // حركة سلسة مرتبطة بالسكرول
          pin: true,     // تثبيت الشاشة مكانها
          anticipatePin: 1,
        },
      });

      // 1. فتح المصباح والوهج
      tl.fromTo(
        lampRef.current,
        { opacity: 0, scale: 0.8 },
        { opacity: 1, scale: 1, duration: 1 }
      )
      // 2. ظهور النص تحت الخط الضوئي مباشرة
      .fromTo(
        textRef.current,
        { opacity: 0, y: 40, scale: 0.95 },
        { opacity: 1, y: 0, scale: 1, duration: 1 },
        "+=0.2"
      )
      // 3. ظهور اللوجو بحجم أضخم وفي منتصف الشاشة
      .fromTo(
        logoRef.current,
        { opacity: 0, scale: 0.7, y: 30 },
        { opacity: 1, scale: 1.3, y: 0, duration: 1 },
        "+=0.2"
      );
    },
    { scope: containerRef }
  );

  return (
    <div
      ref={containerRef}
      className="relative flex h-screen w-full flex-col items-center justify-center overflow-hidden bg-slate-950 text-white z-0"
    >
      {/* 1. المصباح والإضاءة المخروطية الكاملة */}
      <div
        ref={lampRef}
        className="absolute top-0 flex w-full flex-1 scale-y-125 items-center justify-center isolate z-10"
      >
        {/* الشعاع الأيسر
            Tailwind v4 conic utility, replacing v3's bg-gradient-conic plus the
            inline conic-gradient style. In v4 the gradient stops resolve to
            nothing unless a background-gradient utility also sets
            --tw-gradient-position, which left these cones unpainted. */}
        <div className="absolute inset-auto right-1/2 h-56 w-[30rem] bg-conic-[from_70deg_at_center_top] from-cyan-500 via-transparent to-transparent text-white">
          <div className="absolute w-[100%] left-0 bg-slate-950 h-40 bottom-0 z-20 [mask-image:linear-gradient(to_top,white,transparent)]" />
          <div className="absolute w-40 h-[100%] left-0 bg-slate-950 bottom-0 z-20 [mask-image:linear-gradient(to_right,white,transparent)]" />
        </div>

        {/* الشعاع الأيمن */}
        <div className="absolute inset-auto left-1/2 h-56 w-[30rem] bg-conic-[from_290deg_at_center_top] from-transparent via-transparent to-cyan-500 text-white">
          <div className="absolute w-40 h-[100%] right-0 bg-slate-950 bottom-0 z-20 [mask-image:linear-gradient(to_left,white,transparent)]" />
          <div className="absolute w-[100%] right-0 bg-slate-950 h-40 bottom-0 z-20 [mask-image:linear-gradient(to_top,white,transparent)]" />
        </div>

        {/* الوهج الضوئي والنيون */}
        <div className="absolute top-1/2 h-48 w-full translate-y-12 scale-x-150 bg-slate-950 blur-2xl"></div>
        <div className="absolute top-1/2 z-50 h-48 w-full bg-transparent opacity-10 backdrop-blur-md"></div>
        <div className="absolute inset-auto z-50 h-36 w-[28rem] -translate-y-1/2 rounded-full bg-cyan-500 opacity-50 blur-3xl"></div>

        <div className="absolute inset-auto z-30 h-36 w-64 -translate-y-[6rem] rounded-full bg-cyan-400 blur-2xl"></div>
        <div className="absolute inset-auto z-50 h-0.5 w-[30rem] -translate-y-[7rem] bg-cyan-400"></div>
        <div className="absolute inset-auto z-40 h-44 w-full -translate-y-[12.5rem] bg-slate-950"></div>
      </div>

      {/* 2. النصوص واللوجو مرفوعين لأعلى وتحت الإضاءة مباشرة */}
      <div className="relative z-50 flex flex-col items-center justify-center gap-10 px-5 -translate-y-16 text-center">

        {/* النص مرفوع لأعلى وتحت الإضاءة */}
        <div ref={textRef} className="flex flex-col items-center justify-center gap-2">
          <h1 className="bg-gradient-to-br from-slate-100 via-slate-200 to-slate-400 bg-clip-text text-4xl font-extrabold tracking-tight text-transparent md:text-6xl lg:text-7xl">
            Industrial Branch
          </h1>
          <p className="text-base sm:text-lg md:text-xl font-light text-slate-300 tracking-wider">
            Dar Al-Motakhasison Factory for Industry
          </p>
        </div>

        {/* اللوجو بحجم أكبر وبموقع متناسق */}
        <div ref={logoRef} className="flex justify-center items-center mt-2">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/logo.png"
            alt="Dar Al-Motakhasison Logo"
            className="h-28 w-auto md:h-40 object-contain drop-shadow-[0_0_40px_rgba(34,211,238,0.65)]"
          />
        </div>

      </div>
    </div>
  );
}

export default LampDemo;
