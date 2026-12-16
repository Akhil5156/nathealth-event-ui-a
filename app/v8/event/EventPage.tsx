"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, CalendarDays, MapPin, Plus, Tag, X } from "lucide-react";
import { IMG, Wow, ext } from "../../v5/V5Page";
import { SUMMIT, art, events, galleryPhotos, galleryTitle, kindArt } from "../data";
import { Breadcrumb, SecTitle, ThemeBtn, V7Frame } from "../shared";
import "../sections/c.css";

// /v8/event: the Evenza event list (event.html) by year, then its gallery (gallery.html), then the 2027 banner.
// Event rows show an illustration of the kind of event; the gallery is the only place with real photos, all from the 11th summit.
const photos = galleryPhotos;
const years = Object.keys(events).sort().reverse();

function Schedule() {
  const [year, setYear] = useState(years[0]);
  const tabs = useRef<HTMLDivElement>(null);
  const onKey = (e: React.KeyboardEvent) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (!step) return;
    const n = (years.indexOf(year) + step + years.length) % years.length;
    setYear(years[n]);
    (tabs.current?.children[n] as HTMLElement).focus();
  };
  return (
    <section className="ez-section ez-event3 ez-c">
      <div className="ez-container">
        <div className="ez-event3-head">
          <SecTitle sub="Our Events" title="Our Events, Year by Year" />
          <Wow delay={0.2}>
            <div ref={tabs} className="ez-tabs ez-tabs-left" role="tablist" aria-label="Events by year" onKeyDown={onKey}>
              {years.map((y) => <button key={y} type="button" role="tab" id={`ev-tab-${y}`} aria-controls="ev-panel" aria-selected={y === year} tabIndex={y === year ? 0 : -1} className={y === year ? "active" : ""} onClick={() => setYear(y)}>{y}</button>)}
            </div>
          </Wow>
        </div>
        <motion.div key={year} id="ev-panel" role="tabpanel" aria-labelledby={`ev-tab-${year}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4 }}>
          {events[year].map((e) => {
            const img = kindArt[e.kind];
            return (
              <article key={e.title} className="ez-event-row">
                <div className="ez-event-left">
                  <p className="ez-event-date"><strong>{e.day}</strong><span>{e.mon},<br /> {year}</span></p>
                  <div className="ez-event-thumb"><img src={img} alt="" /><img src={img} alt="" /></div>
                  <div className="ez-event-content">
                    <h3><a href={e.href} {...ext(e.href)}>{e.title}</a></h3>
                    <ul>{e.place && <li><MapPin size={16} />{e.place}</li>}<li><Tag size={16} />{e.kind}</li></ul>
                  </div>
                </div>
                <ThemeBtn href={e.href} className="ez-btn-dark">View Details</ThemeBtn>
              </article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}

function Gallery() {
  const [i, setI] = useState(0);
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDialogElement>(null);
  const step = (n: number) => setI((v) => (v + n + photos.length) % photos.length);

  // native dialog: focus stays inside, Escape closes it and focus returns to the photo
  useEffect(() => {
    if (!open) return;
    box.current?.showModal();
    document.documentElement.style.overflow = "hidden";
    return () => { document.documentElement.style.overflow = ""; };
  }, [open]);

  return (
    <section className="ez-section ez-c">
      <div className="ez-container">
        <SecTitle center sub="Gallery" title={galleryTitle} />
        <div className="ez-gallery2">
          {photos.map(([img, alt], n) => (
            <Wow key={img} delay={0.2 * ((n % 3) + 1)}>
              <button type="button" className="ez-gallery2-thumb" onClick={() => { setI(n); setOpen(true); }} aria-label={`Open photo: ${alt}`}>
                <img src={`${IMG}/${img}.webp`} alt="" loading="lazy" />
                <span className="ez-gallery2-icon"><Plus size={38} strokeWidth={1.5} /></span>
              </button>
            </Wow>
          ))}
        </div>
      </div>
      <dialog ref={box} className="ez-lb" aria-label="Photo gallery" data-lenis-prevent onClose={() => setOpen(false)} onClick={(e) => e.target === e.currentTarget && box.current?.close()}
        onKeyDown={(e) => { if (e.key === "ArrowRight") step(1); if (e.key === "ArrowLeft") step(-1); }}>
        {open && <motion.img key={i} src={`${IMG}/${photos[i][0]}.webp`} alt={photos[i][1]} initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.3 }} />}
        <p aria-live="polite">{photos[i][1]} <span>{i + 1} / {photos.length}</span></p>
        <button type="button" className="ez-lb-btn prev" aria-label="Previous photo" onClick={() => step(-1)}><ArrowLeft size={22} /></button>
        <button type="button" className="ez-lb-btn next" aria-label="Next photo" onClick={() => step(1)}><ArrowRight size={22} /></button>
        <button type="button" className="ez-lb-btn close" aria-label="Close" onClick={() => box.current?.close()}><X size={24} /></button>
      </dialog>
    </section>
  );
}

export default function EventPage() {
  return (
    <V7Frame inner>
      <Breadcrumb title="Events" img="panel" />
      <Schedule />
      <Gallery />
      <section className="ez-section ez-experience ez-ev-banner" style={{ backgroundImage: `url(${art("delhi")})` }}>
        <div className="ez-container">
          <div className="ez-experience-content">
            <SecTitle sub="Upcoming Summit" title={SUMMIT.name} light />
            <Wow delay={0.3}>
              <p className="ez-experience-text">{SUMMIT.lead}</p>
              <ul>
                <li><CalendarDays size={20} /><span>{SUMMIT.dateLabel}{!SUMMIT.confirmed && <small>{SUMMIT.dateNote}</small>}</span></li>
                <li><MapPin size={20} /><span>{SUMMIT.city}<small>{SUMMIT.venueLabel}</small></span></li>
              </ul>
            </Wow>
            <Wow delay={0.5}><ThemeBtn>Show Interest</ThemeBtn></Wow>
          </div>
        </div>
      </section>
    </V7Frame>
  );
}
