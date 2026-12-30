"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useAnimationFrame, useMotionValue, useReducedMotion, useScroll, useSpring, useVelocity } from "framer-motion";
import { CalendarDays, ChevronLeft, ChevronRight, MapPin, X } from "lucide-react";
import { Wow } from "../v5/V5Page";
import { galleryPhotos, galleryTitle, summits } from "../v7/data";
import { SecTitle } from "../v7/shared";

// "Previous summits": the last two summits as photo cards, then the earlier ones in a row. Facts (dates, venues, themes, topics) are from
// data.ts `summits`, which cites NATHEALTH's own pages. Photos are the 12th (2026) and 11th (2025) summits.
const CARD_PHOTO: Record<string, { src: string; alt: string }> = {
  "2026": { src: "/images/summit-2026/stage-group.webp", alt: "Group photograph on stage at the 12th Annual Summit, 2026" },
  "2025": { src: "/images/summit-2025/opening-address.webp", alt: "An address from the podium at the 11th Annual Summit, 2025" }
};

export function PastSummits() {
  const recent = summits.filter((s) => CARD_PHOTO[s.year]);
  const earlier = summits.filter((s) => !CARD_PHOTO[s.year]);
  return (
    <section className="ez-section v8-past" id="events">
      <div className="ez-container">
        <SecTitle center sub="Previous Summits" title="Highlights From Our Last Two Summits" />
        <Wow delay={0.3}><p className="v8-past-note">The 13th summit builds on twelve years of bringing policymakers and healthcare leaders to one stage. Here is where we left off.</p></Wow>
        <div className="v8-past-grid">
          {recent.map((s, i) => (
            <Wow key={s.year} delay={0.2 + 0.2 * i} className="v8-past-card">
              <div className="v8-past-photo">
                <img src={CARD_PHOTO[s.year].src} alt={CARD_PHOTO[s.year].alt} loading="lazy" />
                <span className="v8-past-badge"><b>{s.edition}</b>Summit</span>
              </div>
              <div className="v8-past-body">
                <ul className="v8-past-meta">
                  <li><CalendarDays size={16} />{s.date}</li>
                  <li><MapPin size={16} />{s.venue}</li>
                </ul>
                <h3>{s.theme}</h3>
                <ul className="v8-past-topics">{s.cards.slice(0, 3).map((c) => <li key={c}>{c}</li>)}</ul>
              </div>
            </Wow>
          ))}
        </div>
        <Wow delay={0.3} className="v8-past-earlier">
          <h4>Earlier summits</h4>
          <ul>
            {earlier.map((s) => (
              <li key={s.year}>
                <div className="v8-past-mini">
                  <b>{s.edition} · {s.year}</b>
                  <span>{s.date}, {s.venue}</span>
                  <em>{s.theme}</em>
                </div>
              </li>
            ))}
          </ul>
        </Wow>
      </div>
    </section>
  );
}

// Two rows of photos that drift in opposite directions and speed up with the scroll (the scrolling gallery from /vnext). Click a photo to open it.
function Drift({ children, speed = 40, dir = 1, hidden = false }: { children: (copy: number) => React.ReactNode; speed?: number; dir?: 1 | -1; hidden?: boolean }) {
  const x = useMotionValue(0);
  const track = useRef<HTMLDivElement>(null);
  const still = useReducedMotion();
  const { scrollY } = useScroll();
  const v = useSpring(useVelocity(scrollY), { stiffness: 60, damping: 30 });
  useAnimationFrame((_, delta) => {
    if (still || !track.current) return;
    const half = track.current.scrollWidth / 2;
    const boost = Math.max(-3, Math.min(3, v.get() / 600));
    let next = x.get() - dir * (speed + speed * boost * 2) * (delta / 1000);
    if (next <= -half) next += half;
    if (next > 0) next -= half;
    x.set(next);
  });
  return (
    <div className="v8-drift" aria-hidden={hidden || undefined}>
      <motion.div ref={track} className="v8-drift-track" style={{ x }}>{children(0)}<span className="v8-drift-copy" aria-hidden>{children(1)}</span></motion.div>
    </div>
  );
}

function Lightbox({ i, set }: { i: number | null; set: (i: number | null) => void }) {
  const n = galleryPhotos.length;
  const close = useCallback(() => set(null), [set]);
  useEffect(() => {
    if (i === null) return;
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") set((i + 1) % n);
      if (e.key === "ArrowLeft") set((i + n - 1) % n);
    };
    document.documentElement.style.overflow = "hidden";
    window.addEventListener("keydown", key);
    return () => { document.documentElement.style.overflow = ""; window.removeEventListener("keydown", key); };
  }, [i, n, close, set]);
  return (
    <AnimatePresence>
      {i !== null && (
        <motion.div className="v8-lb" role="dialog" aria-modal aria-label="Photo viewer" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }} onClick={close} data-lenis-prevent>
          <AnimatePresence mode="wait" initial={false}>
            <motion.figure key={i} initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.35 }} onClick={(e) => e.stopPropagation()}>
              <img src={galleryPhotos[i].src} alt={galleryPhotos[i].alt} /><figcaption>{galleryPhotos[i].alt}</figcaption>
            </motion.figure>
          </AnimatePresence>
          <button type="button" className="v8-lb-x" aria-label="Close" onClick={close}><X size={24} /></button>
          <button type="button" className="v8-lb-prev" aria-label="Previous photo" onClick={(e) => { e.stopPropagation(); set((i + n - 1) % n); }}><ChevronLeft size={26} /></button>
          <button type="button" className="v8-lb-next" aria-label="Next photo" onClick={(e) => { e.stopPropagation(); set((i + 1) % n); }}><ChevronRight size={26} /></button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function PhotoGallery() {
  const [open, setOpen] = useState<number | null>(null);
  // two rows with different photos, each long enough to fill a wide screen on its own
  const rows = [galleryPhotos.map((p, i) => [p, i] as const).filter(([, i]) => i % 2 === 0), galleryPhotos.map((p, i) => [p, i] as const).filter(([, i]) => i % 2 === 1)];
  return (
    <section className="ez-section v8-gallery" id="gallery">
      <div className="ez-container"><SecTitle center sub="Gallery" title={galleryTitle} /></div>
      <div className="v8-band">
        {rows.map((list, r) => (
          <Drift key={r} dir={r ? -1 : 1} speed={r ? 26 : 32}>
            {(copy) => list.map(([p, i]) => (
              <button type="button" key={p.src} className="v8-shot" tabIndex={copy ? -1 : 0} onClick={() => setOpen(i)} aria-label={`Open photo: ${p.alt}`}>
                <img src={p.src} alt={copy ? "" : p.alt} loading="lazy" draggable={false} />
              </button>
            ))}
          </Drift>
        ))}
      </div>
      <Lightbox i={open} set={setOpen} />
    </section>
  );
}
