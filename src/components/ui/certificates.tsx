"use client";

import * as React from "react";
import { createPortal } from "react-dom";

export interface Certificate {
  id: number;
  title: string;
  subtitle: string;
  image: string;
}

/**
 * Company certificates, served from `public/images/certificates/`.
 * NOTE: the files carry a `.png` extension but are actually JPEG data. That
 * works (browsers sniff the content), but rename to `.jpg` if you want the
 * extension to be truthful - and update these paths to match.
 */
export const CERTIFICATES: Certificate[] = [
  {
    id: 1,
    title: "ISO 9001:2015",
    subtitle: "Quality Management System",
    image: "/images/certificates/cert-1.png",
  },
  {
    id: 2,
    title: "ISO 45001:2018",
    subtitle: "Occupational Health & Safety",
    image: "/images/certificates/cert-2.png",
  },
  {
    id: 3,
    title: "ISO 14001:2015",
    subtitle: "Environmental Management",
    image: "/images/certificates/cert-3.png",
  },
];

export function CertificateModal({
  cert,
  onClose,
}: Readonly<{ cert: Certificate | null; onClose: () => void }>) {
  // Close on Escape, and stop the page behind from scrolling while open.
  React.useEffect(() => {
    if (!cert) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [cert, onClose]);

  // `cert` is null until a click, so this never runs during SSR - no mount
  // guard needed, and no hydration mismatch.
  if (!cert || typeof document === "undefined") return null;

  // Portalled to <body>. A `position: fixed` element inside a transformed
  // ancestor (GSAP writes transforms on the scroll-revealed cards) would be
  // positioned against that ancestor instead of the viewport, so the overlay
  // has to leave the subtree entirely.
  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${cert.title} - ${cert.subtitle}`}
      onClick={onClose}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative max-h-[90vh] w-full max-w-3xl overflow-hidden rounded-2xl bg-white p-2"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          autoFocus
          className="absolute top-4 right-4 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-black/70 text-white transition-colors hover:bg-black focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
        >
          ✕
        </button>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={cert.image}
          alt={`${cert.title} - ${cert.subtitle}`}
          className="mx-auto h-auto max-h-[85vh] w-full rounded-xl object-contain"
        />
      </div>
    </div>,
    document.body
  );
}
