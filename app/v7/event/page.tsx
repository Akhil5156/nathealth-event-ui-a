"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus, X } from "lucide-react";
import { IMG, Wow } from "../../v5/V5Page";
import { Breadcrumb, V7Frame } from "../shared";

// /v7/event: the Evenza event gallery (evenzax/gallery.html): a 3-column grid of rounded photos, a gradient and "+" on hover,
// and a pop-up of the full photo on click. Photos are from the NATHEALTH Annual Summit 2025.
const photos: [string, string][] = [
  ["opening-address", "Opening address at the NATHEALTH Annual Summit 2025"],
  ["panel-wide", "Panel discussion on stage"],
  ["audience", "Delegates in the audience"],
  ["group", "NATHEALTH leaders on stage"],
  ["ministry-session", "Session with the Ministry"],
  ["speaker", "Speaker at the summit"],
  ["panel", "Panelists in conversation"],
  ["award", "Award presentation"],
  ["hero-hall", "The summit hall"]
];

export default function EventPage() {
  const [open, setOpen] = useState<number | null>(null);

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") setOpen((i) => (i! + 1) % photos.length);
      if (e.key === "ArrowLeft") setOpen((i) => (i! - 1 + photos.length) % photos.length);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <V7Frame inner>
      <Breadcrumb title="Event Gallery" img="panel-wide" />

      <section className="ez-section">
        <div className="ez-container ez-gallery2">
          {photos.map(([img, alt], i) => (
            <Wow key={img} delay={0.2 * ((i % 3) + 1)}>
              <button type="button" className="ez-gallery2-thumb" onClick={() => setOpen(i)} aria-label={`Open photo: ${alt}`}>
                <img src={`${IMG}/${img}.webp`} alt={alt} />
                <span className="ez-gallery2-icon"><Plus size={38} strokeWidth={1.5} /></span>
              </button>
            </Wow>
          ))}
        </div>
      </section>

      <AnimatePresence>
        {open !== null && (
          <motion.div className="ez-lightbox" role="dialog" aria-modal aria-label={photos[open][1]} onClick={() => setOpen(null)}
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
            <motion.img key={open} src={`${IMG}/${photos[open][0]}.webp`} alt={photos[open][1]} onClick={(e) => e.stopPropagation()}
              initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.3 }} />
            <button type="button" className="ez-lightbox-close" aria-label="Close" onClick={() => setOpen(null)}><X size={28} /></button>
          </motion.div>
        )}
      </AnimatePresence>
    </V7Frame>
  );
}
