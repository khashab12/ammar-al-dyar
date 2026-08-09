"use client";

import * as React from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

import { PinnedTextReveal } from "@/components/ui/pinned-reveal";
import { ServicesScrollReveal } from "@/components/ui/services-scroll";
import { registerScrollTrigger } from "@/lib/scroll";
import { cn } from "@/lib/utils";

interface SectionAction {
  label: string;
  variant: "primary" | "secondary";
  onClick?: () => void;
}

interface SectionData {
  id: string;
  badge?: string;
  title: string;
  subtitle?: string;
  description: string;
  align?: "left" | "center" | "right";
  /** Reveal the description word-by-word across a pinned scroll. */
  reveal?: boolean;
  /** Pin this section and reveal its feature cards one per scroll step. */
  stickyFeatures?: boolean;
  features?: { title: string; description: string }[];
  actions?: SectionAction[];
}

interface GlobePosition {
  top: string;
  left: string;
  scale: number;
}

interface ScrollGlobeProps {
  sections: SectionData[];
  globeConfig?: { positions: GlobePosition[] };
  className?: string;
}

const defaultGlobeConfig = {
  positions: [
    { top: "50%", left: "75%", scale: 1.4 }, // Hero: Right side, balanced
    { top: "25%", left: "50%", scale: 0.9 }, // About: Top side, subtle
    { top: "15%", left: "90%", scale: 2 }, // Services: Left side, medium
    { top: "50%", left: "50%", scale: 1.8 }, // Why: Center, large backdrop
  ],
};

const parsePercent = (str: string): number => parseFloat(str.replace("%", ""));

/** The h1 block, shared by the standard and pinned layouts. */
function SectionTitle({
  section,
  index,
}: {
  section: SectionData;
  index: number;
}) {
  return (
    <h1
      className={cn(
        "font-bold mb-6 sm:mb-8 leading-[1.1] tracking-tight",
        index === 0
          ? "text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl 2xl:text-8xl"
          : "text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl 2xl:text-7xl"
      )}
    >
      {section.subtitle ? (
        <div className="space-y-1 sm:space-y-2">
          <div className="bg-gradient-to-r from-foreground to-foreground/80 bg-clip-text text-transparent">
            {section.title}
          </div>
          <div className="text-muted-foreground/90 text-[0.6em] sm:text-[0.7em] font-medium tracking-wider">
            {section.subtitle}
          </div>
        </div>
      ) : (
        <div className="bg-gradient-to-r from-foreground via-foreground to-foreground/80 bg-clip-text text-transparent">
          {section.title}
        </div>
      )}
    </h1>
  );
}

/** The CTA button row, shared by the standard and pinned layouts. */
function SectionActions({ section }: { section: SectionData }) {
  if (!section.actions) return null;

  return (
    <div
      className={cn(
        "flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4",
        section.align === "center" && "justify-center",
        section.align === "right" && "justify-end",
        (!section.align || section.align === "left") && "justify-start"
      )}
    >
      {section.actions.map((action) => (
        <button
          key={action.label}
          onClick={action.onClick}
          className={cn(
            "group relative px-6 sm:px-8 py-3 sm:py-4 rounded-lg sm:rounded-xl font-medium transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] text-sm sm:text-base",
            "hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-primary/20 w-full sm:w-auto",
            action.variant === "primary"
              ? "bg-primary text-primary-foreground hover:bg-primary/90 shadow-lg shadow-primary/20 hover:shadow-primary/30"
              : "border-2 border-border/60 bg-background/50 backdrop-blur-sm hover:bg-accent/50 hover:border-primary/30 text-foreground"
          )}
        >
          <span className="relative z-10">{action.label}</span>
          {action.variant === "primary" && (
            <div className="absolute inset-0 rounded-lg sm:rounded-xl bg-gradient-to-r from-primary to-primary/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          )}
        </button>
      ))}
    </div>
  );
}

function ScrollGlobe({
  sections,
  globeConfig = defaultGlobeConfig,
  className,
}: ScrollGlobeProps) {
  const containerRef = React.useRef<HTMLDivElement>(null);
  const globeRef = React.useRef<HTMLDivElement>(null);
  const progressRef = React.useRef<HTMLDivElement>(null);
  const sectionRefs = React.useRef<(HTMLElement | null)[]>([]);
  const [activeSection, setActiveSection] = React.useState(0);

  const positions = React.useMemo(
    () =>
      globeConfig.positions.map((pos) => ({
        top: parsePercent(pos.top),
        left: parsePercent(pos.left),
        scale: pos.scale,
      })),
    [globeConfig.positions]
  );

  useGSAP(
    () => {
      registerScrollTrigger();

      // Page progress bar, scrubbed against total document scroll.
      if (progressRef.current) {
        gsap.fromTo(
          progressRef.current,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: "none",
            scrollTrigger: {
              trigger: document.documentElement,
              start: "top top",
              end: "bottom bottom",
              scrub: 0.15,
            },
          }
        );
      }

      // Globe position/scale per section. Each section owns a trigger that
      // tweens the globe to that section's slot when it becomes the active one
      // - replaces the old scroll listener + setState, which re-rendered the
      // whole tree on every frame.
      const setGlobe = (index: number) => {
        const pos = positions[Math.min(index, positions.length - 1)];
        if (!pos || !globeRef.current) return;
        gsap.to(globeRef.current, {
          xPercent: -50,
          yPercent: -50,
          left: `${pos.left}vw`,
          top: `${pos.top}vh`,
          scale: pos.scale,
          duration: 1.4,
          ease: "power3.out",
          overwrite: "auto",
        });
        setActiveSection(index);
      };

      sectionRefs.current.forEach((el, index) => {
        if (!el) return;
        ScrollTrigger.create({
          trigger: el,
          start: "top center",
          end: "bottom center",
          onEnter: () => setGlobe(index),
          onEnterBack: () => setGlobe(index),
        });
      });

      // Initial placement, without waiting for a scroll event.
      const first = positions[0];
      if (first && globeRef.current) {
        gsap.set(globeRef.current, {
          xPercent: -50,
          yPercent: -50,
          left: `${first.left}vw`,
          top: `${first.top}vh`,
          scale: first.scale,
        });
      }
    },
    { scope: containerRef, dependencies: [positions] }
  );

  return (
    <div
      ref={containerRef}
      className={cn(
        // overflow-x-clip, not -hidden: `hidden` forces overflow-y to auto,
        // turning this into a scroll container and breaking pinned sections.
        "relative w-full max-w-screen overflow-x-clip min-h-screen bg-background text-foreground",
        className
      )}
    >
      {/* Progress Bar */}
      <div className="fixed top-0 left-0 w-full h-0.5 bg-gradient-to-r from-border/20 via-border/40 to-border/20 z-50">
        <div
          ref={progressRef}
          className="h-full origin-left bg-gradient-to-r from-primary via-blue-600 to-blue-900 will-change-transform shadow-sm"
          style={{ filter: "drop-shadow(0 0 2px rgba(59, 130, 246, 0.3))" }}
        />
      </div>

      {/* Section navigation dots */}
      <div className="hidden sm:flex fixed right-2 sm:right-4 lg:right-8 top-1/2 -translate-y-1/2 z-40">
        <div className="space-y-3 sm:space-y-4 lg:space-y-6">
          {sections.map((section, index) => (
            <div key={section.id} className="relative group">
              <div
                className={cn(
                  "nav-label absolute right-5 sm:right-6 lg:right-8 top-1/2 -translate-y-1/2",
                  "px-2 sm:px-3 lg:px-4 py-1 sm:py-1.5 lg:py-2 rounded-md sm:rounded-lg text-xs sm:text-sm font-medium whitespace-nowrap",
                  "bg-background/95 backdrop-blur-md border border-border/60 shadow-xl z-50",
                  activeSection === index ? "animate-fadeOut" : "opacity-0"
                )}
              >
                <div className="flex items-center gap-1 sm:gap-1.5 lg:gap-2">
                  <div className="w-1 sm:w-1.5 lg:w-2 h-1 sm:h-1.5 lg:h-2 rounded-full bg-primary animate-pulse" />
                  <span className="text-xs sm:text-sm lg:text-base">
                    {section.badge || `Section ${index + 1}`}
                  </span>
                </div>
              </div>

              <button
                onClick={() =>
                  sectionRefs.current[index]?.scrollIntoView({
                    behavior: "smooth",
                    block: "center",
                  })
                }
                className={cn(
                  "relative w-2 h-2 sm:w-2.5 sm:h-2.5 lg:w-3 lg:h-3 rounded-full border-2 transition-all duration-300 hover:scale-125",
                  "before:absolute before:inset-0 before:rounded-full before:transition-all before:duration-300",
                  activeSection === index
                    ? "bg-primary border-primary shadow-lg before:animate-ping before:bg-primary/20"
                    : "bg-transparent border-muted-foreground/40 hover:border-primary/60 hover:bg-primary/10"
                )}
                aria-label={`Go to ${section.badge || `section ${index + 1}`}`}
              />
            </div>
          ))}
        </div>

        <div className="absolute left-1/2 top-0 bottom-0 w-0.5 lg:w-px bg-gradient-to-b from-transparent via-primary/20 to-transparent -translate-x-1/2 -z-10" />
      </div>

      {/* Globe, moved between section slots by GSAP */}
      <div
        ref={globeRef}
        className="fixed z-10 pointer-events-none will-change-transform"
        style={{ filter: `opacity(${activeSection === sections.length - 1 ? 0.4 : 0.85})` }}
      >
        <div className="scale-75 sm:scale-90 lg:scale-100">
          {/* Same box the Globe occupied - a 250px square centred in a
              full-height flex wrapper - so the existing GSAP scale values
              (0.9 - 2.0) land identically.

              Rotation lives in the video itself and loops on its own clock, so
              it keeps spinning while the page is idle. GSAP only drives the
              wrapper above (position + scale); the two never touch. */}
          <div className="flex h-screen items-center justify-center">
            <video
              src="/videos/logo.webm"
              autoPlay
              loop
              muted
              playsInline
              preload="auto"
              aria-hidden="true"
              className="h-[250px] w-[250px] shrink-0 object-contain"
            />
          </div>
        </div>
      </div>

      {sections.map((section, index) => {
        const setRef = (el: HTMLElement | null) => {
          sectionRefs.current[index] = el;
        };

        // Pinned Services panel.
        if (section.stickyFeatures && section.features) {
          return (
            <section
              key={section.id}
              ref={setRef}
              className={cn(
                "relative w-full max-w-full z-20",
                section.align === "center" && "text-center",
                section.align === "right" && "text-right",
                section.align !== "center" &&
                  section.align !== "right" &&
                  "text-left"
              )}
            >
              <ServicesScrollReveal
                features={section.features}
                header={
                  <>
                    <SectionTitle section={section} index={index} />
                    <p className="text-muted-foreground/80 leading-relaxed mb-8 sm:mb-10 text-base sm:text-lg lg:text-xl font-light">
                      {section.description}
                    </p>
                  </>
                }
              />
            </section>
          );
        }

        // Pinned word-by-word reveal.
        if (section.reveal) {
          return (
            <section
              key={section.id}
              ref={setRef}
              className="relative w-full max-w-full z-20"
            >
              <PinnedTextReveal
                text={section.description}
                align={section.align}
                header={<SectionTitle section={section} index={index} />}
                footer={<SectionActions section={section} />}
              />
            </section>
          );
        }

        // Standard section (the hero).
        return (
          <section
            key={section.id}
            ref={setRef}
            className={cn(
              "relative min-h-screen flex flex-col justify-center px-4 sm:px-6 md:px-8 lg:px-12 z-20 py-12 sm:py-16 lg:py-20",
              "w-full max-w-full overflow-hidden",
              section.align === "center" && "items-center text-center",
              section.align === "right" && "items-end text-right",
              section.align !== "center" &&
                section.align !== "right" &&
                "items-start text-left"
            )}
          >
            <div className="w-full max-w-sm sm:max-w-lg md:max-w-2xl lg:max-w-4xl xl:max-w-5xl">
              <SectionTitle section={section} index={index} />

              <div
                className={cn(
                  "text-muted-foreground/80 leading-relaxed mb-8 sm:mb-10 text-base sm:text-lg lg:text-xl font-light",
                  section.align === "center"
                    ? "max-w-full mx-auto text-center"
                    : "max-w-full"
                )}
              >
                <p className="mb-3 sm:mb-4">{section.description}</p>
                {index === 0 && (
                  <div className="flex flex-wrap items-center gap-3 sm:gap-4 text-xs sm:text-sm text-muted-foreground/60 mt-4 sm:mt-6">
                    <div className="flex items-center gap-1.5 sm:gap-2">
                      <div className="w-1 h-1 rounded-full bg-primary animate-pulse" />
                      <span>Banking &amp; Government Projects</span>
                    </div>
                    <div className="flex items-center gap-1.5 sm:gap-2">
                      <div
                        className="w-1 h-1 rounded-full bg-primary animate-pulse"
                        style={{ animationDelay: "0.5s" }}
                      />
                      <span>Turnkey Solutions</span>
                    </div>
                  </div>
                )}
              </div>

              <SectionActions section={section} />
            </div>
          </section>
        );
      })}
    </div>
  );
}

export default function GlobeScrollDemo() {
  const demoSections: SectionData[] = [
    {
      id: "hero",
      badge: "Welcome",
      title: "Building Saudi's",
      subtitle: "Future",
      description:
        "Delivering integrated contracting, metal fabrication, ATM solutions, signage, façades, kiosks, and turnkey execution for banks, government entities, and leading companies across Saudi Arabia.",
      align: "left",
      actions: [
        { label: "View Projects", variant: "primary" },
        { label: "Contact Us", variant: "secondary" },
      ],
    },
    {
      id: "innovation",
      badge: "About",
      title: "Who We Are",
      subtitle: "Since 2007",
      description:
        "Ammar Al-Dyar General Contracting is a leading Saudi company specializing in banking and government projects. We provide integrated execution solutions from planning through handover with a strong commitment to quality, compliance, professionalism, and client satisfaction.",
      align: "center",
      reveal: true,
    },
    {
      id: "discovery",
      badge: "Services",
      title: "Our",
      subtitle: "Services",
      description:
        "We deliver comprehensive contracting and industrial solutions for banks, government entities, and major commercial developments throughout Saudi Arabia.",
      align: "left",
      stickyFeatures: true,
      features: [
        {
          title: "Civil & Structural Works",
          description:
            "Professional construction and structural execution for commercial and governmental projects.",
        },
        {
          title: "Architectural Finishes",
          description:
            "Premium interior and exterior finishing with exceptional quality standards.",
        },
        {
          title: "Metal Fabrication",
          description:
            "Custom structural steel and architectural metal fabrication solutions.",
        },
        {
          title: "ATM & Bank Branch Solutions",
          description:
            "Complete construction, renovation, and installation of ATM sites and bank branches.",
        },
        {
          title: "Façades & Signage",
          description:
            "Modern façades, illuminated signage, kiosks, pylons, and branding systems.",
        },
        {
          title: "Infrastructure Works",
          description:
            "Supporting infrastructure and site development for large-scale projects.",
        },
      ],
    },
    {
      id: "future",
      badge: "Excellence",
      title: "Why",
      subtitle: "Ammar Al-Dyar",
      description:
        "Our success is built on professionalism, innovation, quality, reliability, and complete commitment to every project we deliver.",
      align: "center",
      reveal: true,
      actions: [
        { label: "View Portfolio", variant: "primary" },
        { label: "Get In Touch", variant: "secondary" },
      ],
    },
  ];

  return (
    <ScrollGlobe
      sections={demoSections}
      className="bg-gradient-to-br from-background via-muted/20 to-background"
    />
  );
}

export { ScrollGlobe };
export type { ScrollGlobeProps };
