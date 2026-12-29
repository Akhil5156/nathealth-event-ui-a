"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, animate, motion, useInView, useMotionValueEvent, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, ArrowUpRight, CalendarDays, ChevronLeft, ChevronRight, MapPin, Menu, Play, Plus, X } from "lucide-react";
import { COMMUNITY, INTEREST, N, SUMMIT, SUMMIT_LOGO, faqs, galleryTitle, photo, recordings, sponsorTiers, sponsorVideos } from "../v7/data";
import { social } from "../v7/social";
import { agenda, AGENDA_NOTE } from "../v8/agenda";
import { Cursor, Drift, EASE, Magnetic, Parallax, ProgressLine, Reveal, Scrub, Words } from "./motion";
import "./vnext.css";

// /vnext: the next landing page. Same content as / (everything comes from app/v7/data.ts and app/v8/agenda.ts), a quieter design:
// light surfaces, one navy band, no template boxes, and motion that follows the scroll and the pointer. See docs/context/nathealth-vnext.md.

const START = new Date(SUMMIT.start);
const [ED, ...REST] = SUMMIT.name.split(" ");
const HERO = "/images/summit-2026/hero-hall.webp";
const HERO_M = "/images/summit-2026/hero-hall-m.webp";
const FILM = `${N}/wp-content/uploads/2024/03/Annual-Summit-2024.mp4`;
const MAIL = "secretariat@nathealth.co.in";

const NAV = [["About", "#about"], ["Agenda", "#agenda"], ["Speakers", "#speakers"], ["Sponsors", "#sponsors"], ["Videos", "#videos"], ["Gallery", "#gallery"], ["FAQ", "#faq"]] as const;

// Real photos of the 11th (2025) and 12th (2026) summits, scene-only captions. First nine fill the gallery, the first six also drift in the photo band.
const G11 = (f: string, alt: string) => ({ src: `/images/summit-2025/${f}.webp`, alt: `${alt}, 11th Annual Summit 2025` });
const G12 = (f: string, alt: string) => ({ src: `/images/summit-2026/${f}.webp`, alt: `${alt}, 12th Annual Summit 2026` });
const photos = [
  G12("stage-group", "Group photograph on stage"), G11("stage-wide", "The stage during a session"), G11("front-row", "Delegates in the front row"),
  G12("award-group", "An award presentation"), G12("nathealth-team", "Group photograph with the NATHEALTH team"), G11("delegates", "Delegates listening"),
  G12("publication-release", "Release of a thought leadership publication"), G12("exhibition-group", "At the exhibition area"), G12("panel-group", "A panel group photograph")
];
const bandA = [photos[1], photos[4], photos[2], photos[0], photos[5]];
const bandB = [photos[7], photos[3], photos[8], photos[6], photos[1]];

const videos = [
  ...sponsorVideos.map((s) => ({ id: s.video, img: photo(s.slug), name: s.name, text: `${s.role}, ${s.org}`, tag: s.sponsor })),
  ...recordings.map((r) => ({ id: r.video, img: r.img, name: r.title, text: "12th Annual Arogya Bharat Summit", tag: "Session recording" }))
];

function useCountdown(target: Date) {
  const [left, setLeft] = useState<number | null>(null);
  useEffect(() => {
    const tick = () => setLeft(Math.max(0, target.getTime() - Date.now()));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [target]);
  const s = Math.floor((left ?? 0) / 1000);
  return [[Math.floor(s / 86400), "Days"], [Math.floor(s / 3600) % 24, "Hours"], [Math.floor(s / 60) % 60, "Minutes"], [s % 60, "Seconds"]] as const;
}

function Count({ to }: { to: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const seen = useInView(ref, { once: true });
  const [n, setN] = useState(0);
  useEffect(() => { if (seen) { const a = animate(0, to, { duration: 1.8, ease: EASE, onUpdate: (v) => setN(Math.round(v)) }); return () => a.stop(); } }, [seen, to]);
  return <span ref={ref}>{n}</span>;
}

function useLock(on: boolean, onClose: () => void) {
  useEffect(() => {
    if (!on) return;
    const esc = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", esc);
    document.documentElement.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", esc); document.documentElement.style.overflow = ""; };
  }, [on, onClose]);
}

/* ---------- header ---------- */

function Header() {
  const [hidden, setHidden] = useState(false);
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setSolid(y > 40);
    setHidden(y > 600 && y > prev && !open);
  });
  useEffect(() => {
    const els = NAV.map(([, h]) => document.querySelector(h)).filter(Boolean) as Element[];
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setActive(`#${e.target.id}`)), { rootMargin: "-45% 0px -50% 0px" });
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, []);
  useLock(open, () => setOpen(false));
  return (
    <>
      <motion.header className={`nx-header${solid ? " solid" : ""}`} animate={{ y: hidden ? "-130%" : "0%" }} transition={{ duration: 0.6, ease: EASE }}>
        <a href="#top" className="nx-logo" aria-label={`${SUMMIT.name}, back to top`}><img src={SUMMIT_LOGO} alt="" width={1587} height={788} /></a>
        <nav className="nx-nav" aria-label="Sections">
          {NAV.map(([l, h]) => <a key={h} href={h} className={active === h ? "on" : ""}>{l}</a>)}
        </nav>
        <div className="nx-header-r">
          <Magnetic><a href={INTEREST} className="nx-btn nx-btn-dark nx-btn-sm">Show Interest</a></Magnetic>
          <button type="button" className="nx-burger" aria-label="Open menu" aria-expanded={open} onClick={() => setOpen(true)}><Menu size={22} /></button>
        </div>
      </motion.header>
      <AnimatePresence>
        {open && (
          <motion.div className="nx-menu" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.35 }} role="dialog" aria-modal aria-label="Menu" data-lenis-prevent>
            <button type="button" className="nx-menu-x" aria-label="Close menu" onClick={() => setOpen(false)}><X size={26} /></button>
            <ul>
              {NAV.map(([l, h], i) => (
                <motion.li key={h} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.08 + i * 0.05, duration: 0.7, ease: EASE }}>
                  <a href={h} onClick={() => setOpen(false)}>{l}</a>
                </motion.li>
              ))}
            </ul>
            <a href={INTEREST} className="nx-btn nx-btn-light">Show Interest</a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

/* ---------- hero ---------- */

function Hero({ onFilm }: { onFilm: () => void }) {
  const ref = useRef<HTMLElement>(null);
  const still = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "16%"]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.04, 1.16]);
  const copyY = useTransform(scrollYProgress, [0, 1], [0, -90]);
  const copyOpacity = useTransform(scrollYProgress, [0, 0.65], [1, 0]);
  const count = useCountdown(START);
  const rise = (d: number) => ({ initial: { opacity: 0, y: 22 }, animate: { opacity: 1, y: 0 }, transition: { duration: 1.1, delay: d, ease: EASE } });
  return (
    <section ref={ref} className="nx-hero" id="top">
      <motion.div className="nx-hero-bg" style={still ? undefined : { y: bgY, scale: bgScale }}>
        <img src={HERO} srcSet={`${HERO_M} 1280w, ${HERO} 2560w`} sizes="100vw" alt="" fetchPriority="high" />
      </motion.div>
      <div className="nx-hero-shade" aria-hidden />
      <motion.div className="nx-hero-copy nx-wrap" style={still ? undefined : { y: copyY, opacity: copyOpacity }}>
        <motion.p className="nx-eyebrow nx-eyebrow-light" {...rise(0.5)}>NATHEALTH · Healthcare Federation of India</motion.p>
        <Words as="h1" now delay={0.6} className="nx-h1" text={`*${ED}* ${REST.join(" ")}`} />
        <motion.ul className="nx-meta" {...rise(1.2)}>
          <li><CalendarDays size={17} />{SUMMIT.dateLabel}</li>
          <li><MapPin size={17} />{SUMMIT.city}</li>
        </motion.ul>
        <motion.div className="nx-hero-btns" {...rise(1.35)}>
          <Magnetic><a href={INTEREST} className="nx-btn nx-btn-light">Show Interest <ArrowRight size={17} /></a></Magnetic>
          <Magnetic><button type="button" className="nx-btn nx-btn-ghost" onClick={onFilm}><span className="nx-play"><Play size={12} fill="currentColor" /></span>Watch the 2024 film</button></Magnetic>
        </motion.div>
      </motion.div>
      <motion.div className="nx-count nx-wrap" {...rise(1.6)} role="timer" aria-label={`Time until ${SUMMIT.dateLabel}`}>
        <span className="nx-count-label">Summit begins in</span>
        <div>{count.map(([n, u]) => <p key={u}><b>{String(n).padStart(2, "0")}</b><small>{u}</small></p>)}</div>
      </motion.div>
      <p className="nx-credit">Photo: 12th Annual Arogya Bharat Summit, New Delhi, 2026</p>
      <span className="nx-scroll" aria-hidden><i /></span>
    </section>
  );
}

/* ---------- sections ---------- */

function Intro() {
  return (
    <section className="nx-sec nx-intro" id="about">
      <div className="nx-wrap">
        <Reveal><p className="nx-eyebrow">About NATHEALTH</p></Reveal>
        <Scrub className="nx-statement" text="NATHEALTH brings hospitals, diagnostics, MedTech, insurers and startups together with one aim: to be the credible and unified voice of Indian healthcare, improving access and quality of care for all." />
        <div className="nx-facts">
          {[[2012, "Established in", false], [SUMMIT.edition - 1, "Annual summits held", true], [5, "Strategic pillars, 2026–27", true]].map(([n, l, c]) => (
            <Reveal key={String(l)} className="nx-fact">
              <b>{c ? <Count to={n as number} /> : n}</b><span>{l}</span>
            </Reveal>
          ))}
          <Reveal className="nx-fact nx-fact-link"><a href="/v7/about">About NATHEALTH <ArrowUpRight size={18} /></a></Reveal>
        </div>
      </div>
    </section>
  );
}

function Band() {
  return (
    <section className="nx-band" aria-label="Photographs from the 11th and 12th summits">
      {[[bandA, 1], [bandB, -1]].map(([list, dir], r) => (
        <Drift key={r} dir={dir as 1 | -1} speed={r ? 26 : 32}>
          {(list as typeof bandA).map((p, i) => <img key={i} src={p.src} alt={r === 0 && i < bandA.length ? p.alt : ""} loading="lazy" draggable={false} />)}
        </Drift>
      ))}
    </section>
  );
}

function Agenda() {
  const [day, setDay] = useState(0);
  const d = agenda[day];
  return (
    <section className="nx-sec" id="agenda">
      <div className="nx-wrap">
        <div className="nx-head">
          <div><Reveal><p className="nx-eyebrow">Schedule &amp; Agenda</p></Reveal><Words className="nx-h2" text="Two days of ideas for healthcare in *India*" /></div>
          <Reveal delay={0.15} className="nx-head-side"><p>{AGENDA_NOTE}</p></Reveal>
        </div>
        <Reveal><div className="nx-tabs" role="tablist" aria-label="Summit days">
          {agenda.map((x, i) => (
            <button key={x.day} type="button" role="tab" id={`nx-tab-${i}`} aria-controls="nx-panel" aria-selected={i === day} onClick={() => setDay(i)}>
              {i === day && <motion.i layoutId="nx-tab" className="nx-tab-pill" transition={{ duration: 0.5, ease: EASE }} />}
              <span><b>{x.day}</b> {x.date}</span>
            </button>
          ))}
        </div></Reveal>
        <AnimatePresence mode="wait" initial={false}>
          <motion.ol key={day} id="nx-panel" role="tabpanel" aria-labelledby={`nx-tab-${day}`} className="nx-rows"
            initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.4, ease: EASE }}>
            {d.sessions.map((s, i) => (
              <motion.li key={s.title} className="nx-row" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.06 * i, ease: EASE }}>
                <span className="nx-row-n">{String(i + 1).padStart(2, "0")}</span>
                <time>{s.time}</time>
                <div><h3>{s.title}</h3><p>{s.desc}</p></div>
                <span className="nx-row-go" aria-hidden><ArrowUpRight size={20} /></span>
              </motion.li>
            ))}
          </motion.ol>
        </AnimatePresence>
        <p className="nx-place"><MapPin size={15} />{SUMMIT.city} · {SUMMIT.venueLabel}</p>
      </div>
    </section>
  );
}

function Vision() {
  return (
    <section className="nx-vision" id="vision">
      <div className="nx-vision-img"><Parallax src="/images/summit-2025/front-row.webp" alt="Delegates in the front row, 11th Annual Summit 2025" strength={10} /></div>
      <div className="nx-vision-copy">
        <Reveal><p className="nx-eyebrow nx-eyebrow-light">Our Vision &amp; Mission</p></Reveal>
        <Words className="nx-h2 nx-h2-light" text="A credible and unified voice for *healthcare*" />
        <Reveal delay={0.1}><p className="nx-lead"><b>Vision.</b> Be the credible and unified voice of the healthcare ecosystem in improving access and quality of healthcare.</p></Reveal>
        <Reveal delay={0.2}><p className="nx-lead"><b>Mission.</b> Work with every stakeholder to remove constraints of access, cost, equity and quality, and co-create solutions that deliver universal health coverage.</p></Reveal>
      </div>
    </section>
  );
}

function Speakers() {
  const groups = [["Speakers", "Policymakers and healthcare leaders on the main stage."], ["Experts", "Clinicians, researchers and operators leading the sessions."], ["Special Invitees", "Guests of honour and invited dignitaries."]];
  return (
    <section className="nx-sec" id="speakers">
      <div className="nx-wrap">
        <div className="nx-head">
          <div><Reveal><p className="nx-eyebrow">Summit Speakers</p></Reveal><Words className="nx-h2" text="The line-up will be announced *soon*" /></div>
          <Reveal delay={0.15} className="nx-head-side"><Link href="/v7/speakers" className="nx-link">View the line-up <ArrowRight size={17} /></Link></Reveal>
        </div>
        <ul className="nx-groups">
          {groups.map(([t, d], i) => (
            <Reveal as="li" key={t} delay={0.1 * i} className="nx-group">
              <Link href="/v7/speakers" data-cursor="Open">
                <span className="nx-group-n">{String(i + 1).padStart(2, "0")}</span>
                <h3>{t}</h3><p>{d}</p>
                <em>To be announced <ArrowUpRight size={16} /></em>
              </Link>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Sponsors() {
  const rows = [sponsorTiers.slice(0, 2).flatMap((t) => t.sponsors), sponsorTiers.slice(2).flatMap((t) => t.sponsors)];
  return (
    <section className="nx-sec nx-sponsors" id="sponsors">
      <div className="nx-wrap">
        <div className="nx-head nx-head-center">
          <div><Reveal><p className="nx-eyebrow">12th Arogya Bharat Summit 2026</p></Reveal><Words className="nx-h2" text="Our official *sponsors*" /></div>
        </div>
      </div>
      {rows.map((list, r) => (
        <Drift key={r} dir={r ? -1 : 1} speed={30} className="nx-logos">
          {list.map((s) => <span key={s.name} className="nx-logo-tile"><img src={s.logo} alt={s.name} width={750} height={313} loading="lazy" draggable={false} /></span>)}
        </Drift>
      ))}
      <Reveal className="nx-wrap nx-sponsor-note"><p>Gold, Silver, Bronze and Session sponsors of the 12th summit.</p></Reveal>
    </section>
  );
}

function Videos({ onPlay }: { onPlay: (v: (typeof videos)[number]) => void }) {
  const track = useRef<HTMLDivElement>(null);
  const by = (dir: 1 | -1) => {
    const el = track.current!;
    animate(el.scrollLeft, el.scrollLeft + dir * Math.min(520, el.clientWidth * 0.8), { duration: 0.8, ease: EASE, onUpdate: (v) => { el.scrollLeft = v; } });
  };
  return (
    <section className="nx-sec nx-videos" id="videos">
      <div className="nx-wrap">
        <div className="nx-head">
          <div><Reveal><p className="nx-eyebrow">Leaders&rsquo; Videos</p></Reveal><Words className="nx-h2" text="Healthcare leaders at the 12th *summit*" /></div>
          <Reveal delay={0.15} className="nx-head-side nx-arrows">
            <button type="button" aria-label="Previous videos" onClick={() => by(-1)}><ChevronLeft size={20} /></button>
            <button type="button" aria-label="Next videos" onClick={() => by(1)}><ChevronRight size={20} /></button>
          </Reveal>
        </div>
      </div>
      <div className="nx-track" ref={track}>
        {videos.map((v, i) => (
          <Reveal key={v.id} delay={0.06 * i} className="nx-vcard-wrap">
            <button type="button" className="nx-vcard" onClick={() => onPlay(v)} data-cursor="Play" aria-label={`Play video: ${v.name}`}>
              <span className="nx-vimg"><img src={v.img} alt="" loading="lazy" draggable={false} /><span className="nx-vplay"><Play size={18} fill="currentColor" /></span></span>
              <span className="nx-vtag">{v.tag}</span>
              <strong>{v.name}</strong>
              <small>{v.text}</small>
            </button>
          </Reveal>
        ))}
        <span className="nx-track-end" aria-hidden />
      </div>
    </section>
  );
}

function Gallery({ onOpen }: { onOpen: (i: number) => void }) {
  const spans = ["a", "b", "c", "c", "c", "d", "e", "f", "f"];
  return (
    <section className="nx-sec" id="gallery">
      <div className="nx-wrap">
        <div className="nx-head">
          <div><Reveal><p className="nx-eyebrow">Gallery</p></Reveal><Words className="nx-h2" text={galleryTitle.replace("Annual Summits", "*Summits*")} /></div>
        </div>
        <div className="nx-gallery">
          {photos.map((p, i) => (
            <button type="button" key={p.src} className={`nx-shot nx-s-${spans[i]}`} onClick={() => onOpen(i)} data-cursor="View" aria-label={`Open photo: ${p.alt}`}>
              <Parallax src={p.src} alt={p.alt} strength={6} />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

function Lightbox({ i, set }: { i: number | null; set: (i: number | null) => void }) {
  const close = useCallback(() => set(null), [set]);
  useLock(i !== null, close);
  useEffect(() => {
    if (i === null) return;
    const key = (e: KeyboardEvent) => { if (e.key === "ArrowRight") set((i + 1) % photos.length); if (e.key === "ArrowLeft") set((i + photos.length - 1) % photos.length); };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [i, set]);
  return (
    <AnimatePresence>
      {i !== null && (
        <motion.div className="nx-modal" role="dialog" aria-modal aria-label="Photo viewer" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }} onClick={close} data-lenis-prevent>
          <AnimatePresence mode="wait" initial={false}>
            <motion.figure key={i} initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.35, ease: EASE }} onClick={(e) => e.stopPropagation()}>
              <img src={photos[i].src} alt={photos[i].alt} /><figcaption>{photos[i].alt}</figcaption>
            </motion.figure>
          </AnimatePresence>
          <button type="button" className="nx-modal-x" aria-label="Close" onClick={close}><X size={24} /></button>
          <button type="button" className="nx-modal-prev" aria-label="Previous photo" onClick={(e) => { e.stopPropagation(); set((i + photos.length - 1) % photos.length); }}><ChevronLeft size={26} /></button>
          <button type="button" className="nx-modal-next" aria-label="Next photo" onClick={(e) => { e.stopPropagation(); set((i + 1) % photos.length); }}><ChevronRight size={26} /></button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function VideoModal({ v, onClose }: { v: { kind: "film" } | { kind: "yt"; id: string; name: string } | null; onClose: () => void }) {
  useLock(v !== null, onClose);
  return (
    <AnimatePresence>
      {v && (
        <motion.div className="nx-modal" role="dialog" aria-modal aria-label="Video" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }} onClick={onClose} data-lenis-prevent>
          <motion.div className="nx-video" initial={{ scale: 0.96 }} animate={{ scale: 1 }} exit={{ scale: 0.96 }} transition={{ duration: 0.45, ease: EASE }} onClick={(e) => e.stopPropagation()}>
            {v.kind === "film"
              ? <video src={FILM} controls autoPlay playsInline />
              : <iframe src={`https://www.youtube-nocookie.com/embed/${v.id}?autoplay=1&rel=0&playsinline=1`} title={v.name} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen />}
          </motion.div>
          <button type="button" className="nx-modal-x" aria-label="Close video" onClick={onClose}><X size={24} /></button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function Faq() {
  const [open, setOpen] = useState(0);
  return (
    <section className="nx-sec nx-faq" id="faq">
      <div className="nx-wrap nx-faq-grid">
        <div>
          <Reveal><p className="nx-eyebrow">Frequently Asked Questions</p></Reveal>
          <Words className="nx-h2" text="Have a question? *Ask* away" />
          <Reveal delay={0.15}><p className="nx-faq-mail">Not here? Write to <a href={`mailto:${MAIL}`}>{MAIL}</a></p></Reveal>
        </div>
        <div className="nx-faq-list">
          {faqs.map(({ q, a }, i) => {
            const on = open === i;
            return (
              <Reveal key={q} delay={0.06 * i} className={`nx-qa${on ? " on" : ""}`}>
                <h3><button type="button" id={`nx-q${i}`} aria-expanded={on} aria-controls={`nx-a${i}`} onClick={() => setOpen(on ? -1 : i)}>{q}<span><Plus size={18} /></span></button></h3>
                <div id={`nx-a${i}`} role="region" aria-labelledby={`nx-q${i}`} className="nx-a"><div><p>{a}</p></div></div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Cta() {
  return (
    <section className="nx-cta" id="interest">
      <div className="nx-wrap">
        <Reveal><p className="nx-eyebrow nx-eyebrow-light">{SUMMIT.dateLabel} · {SUMMIT.city}</p></Reveal>
        <Words className="nx-cta-title" text={`Be part of the *${ED}* ${REST.join(" ")}`} />
        <Reveal delay={0.2} className="nx-cta-row">
          <Magnetic pull={0.3}><a href={INTEREST} className="nx-btn nx-btn-light nx-btn-lg">Show Interest <ArrowRight size={18} /></a></Magnetic>
          <a href={COMMUNITY} className="nx-link nx-link-light" target="_blank" rel="noreferrer">Join the One NATHEALTH Community <ArrowUpRight size={17} /></a>
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="nx-footer">
      <div className="nx-wrap nx-foot-grid">
        <div>
          <img src="/images/nathealth-logo.webp" alt="NATHEALTH, Healthcare Federation of India" className="nx-foot-logo" width={220} height={60} />
          <p>The Healthcare Federation of India. Organisers of the annual Arogya Bharat Summit.</p>
        </div>
        <nav aria-label="Footer">
          <h4>Explore</h4>
          <ul>{[["About", "/v7/about"], ["Speakers", "/v7/speakers"], ["Events", "/v7/event"], ["Contact", "/v7/contact"]].map(([l, h]) => <li key={h}><a href={h}>{l}</a></li>)}</ul>
        </nav>
        <nav aria-label="NATHEALTH">
          <h4>NATHEALTH</h4>
          <ul>{[["nathealthindia.org", N], ["One NATHEALTH Community", COMMUNITY], ["NATHEALTH Speaks", `${N}/nathealth-speaks/`]].map(([l, h]) => <li key={h}><a href={h} target="_blank" rel="noreferrer">{l}</a></li>)}</ul>
        </nav>
        <div>
          <h4>Follow</h4>
          <ul>{social.map((s) => <li key={s.href}><a href={s.href} target="_blank" rel="noreferrer">{s.label}</a></li>)}</ul>
        </div>
      </div>
      <div className="nx-wrap nx-foot-bottom">
        <p>©2026 Healthcare Federation of India. All rights reserved.</p>
        <p>Surya Kiran Building, Flat No. 112, 1st Floor, K.G. Marg, New Delhi - 110002</p>
      </div>
    </footer>
  );
}

export default function VNextPage() {
  const [light, setLight] = useState<number | null>(null);
  const [vid, setVid] = useState<{ kind: "film" } | { kind: "yt"; id: string; name: string } | null>(null);
  return (
    <div className="nx">
      <ProgressLine />
      <Cursor />
      <Header />
      <main>
        <Hero onFilm={() => setVid({ kind: "film" })} />
        <Intro />
        <Band />
        <Agenda />
        <Vision />
        <Speakers />
        <Sponsors />
        <Videos onPlay={(v) => setVid({ kind: "yt", id: v.id, name: v.name })} />
        <Gallery onOpen={setLight} />
        <Faq />
        <Cta />
      </main>
      <Footer />
      <Lightbox i={light} set={setLight} />
      <VideoModal v={vid} onClose={() => setVid(null)} />
    </div>
  );
}
