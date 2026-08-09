import Component from "@/components/ui/landing-page";
import { WhySection } from "@/components/ui/why-section";
import { CertificatesScroll } from "@/components/ui/certificates-scroll";
import { ClientsSection } from "@/components/ui/clients-section";
import { LampDemo } from "@/components/ui/lamp";
import WorksAndContactSection from "@/components/ui/works-and-contact";
import { ScrollRefresh } from "@/components/ui/scroll-refresh";

/**
 * Every pinned section is wrapped in a plain block div.
 *
 * `<body>` is a flex column, and ScrollTrigger's pin-spacer collapses to zero
 * height when it is inserted as a direct flex child - the pin then has no
 * scroll distance and the sequence never plays. Wrapping gives the spacer a
 * normal block parent. The z-20 also keeps each section above the landing
 * page's fixed globe overlay (z-10).
 */
export default function HomePage() {
  return (
    <>
      <Component />

      <div className="relative z-20">
        <WhySection />
      </div>

      <div className="relative z-20">
        <CertificatesScroll />
      </div>

      <div className="relative z-20">
        <ClientsSection />
      </div>

      <div className="relative z-20">
        <LampDemo />
      </div>

      {/* Selected Works -> Contact, one pinned sequence. */}
      <div className="relative z-20">
        <WorksAndContactSection />
      </div>

      {/* Settles every pinned trigger once the full page has mounted. */}
      <ScrollRefresh />
    </>
  );
}
