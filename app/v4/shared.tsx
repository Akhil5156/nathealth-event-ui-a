"use client";

// Pieces shared by /v4 and its inner pages (about, events, news, contact), which follow the Evenzax template's pages.
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { animate, AnimatePresence, motion, MotionConfig, useInView, useMotionValueEvent, useScroll, useTransform } from "framer-motion";
import { ArrowRight, ArrowUpRight, CalendarDays, Check, ChevronRight, Mail, MapPin, Menu, Play, X } from "lucide-react";
import { EASE, Reveal } from "../LandingPage";
import "./v4.css";

export { EASE, Reveal };
export const IMG = "/images/summit-2025";
export const yt = (id: string) => `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
export const watch = (id: string) => `https://www.youtube.com/watch?v=${id}`;
export const REGISTER = "https://nathealthindia.org/contact-us/";

const nav = [["Home", "/v4"], ["About", "/v4/about"], ["Events", "/v4/events"], ["Speakers", "/nathealth-speaks"], ["News", "/v4/news"], ["Contact", "/v4/contact"]];

// Real leaders from nathealthindia.org/nathealth-speaks; photos are their video thumbnails.
export const speakers = [
  { id: "YpWfkBJ-yUg", name: "Dr. Prathap C Reddy", role: "Founder & Chairman, Apollo Hospitals" },
  { id: "ZP3P4yrf89Q", name: "Dr. Girdhar Gyani", role: "Director General, AHPI" },
  { id: "DApfyl2O5oA", name: "Dr. Alok Roy", role: "Chairman, Medica Group of Hospitals" },
  { id: "xFAcEP3YgIw", name: "Dr. Om Manchanda", role: "Managing Director, Dr. Lal PathLabs" }
];

// shortcut: placeholder agenda built from the summit's focus areas; replace with the confirmed programme.
export const days = [
  {
    label: "Day 01", date: "12 Feb 2025", sessions: [
      { img: "opening-address", title: "Inaugural address: Arogya Bharat 2047", time: "09:30 AM – 11:00 AM" },
      { img: "panel", title: "Integrated healthcare delivery", time: "11:30 AM – 01:00 PM" },
      { img: "ministry-session", title: "Public–private collaboration for health", time: "02:30 PM – 04:00 PM" }
    ]
  },
  {
    label: "Day 02", date: "13 Feb 2025", sessions: [
      { img: "panel-wide", title: "Digital health & innovation", time: "09:30 AM – 11:00 AM" },
      { img: "speaker", title: "Building resilient health systems", time: "11:30 AM – 01:00 PM" },
      { img: "award", title: "Sustainable & inclusive care, and awards", time: "02:30 PM – 05:00 PM" }
    ]
  }
];

// shortcut: no published pricing; tiers say "on request" until the client confirms fees.
const tiers = [
  { name: "Delegate", sub: "Full summit access", items: ["All plenary sessions", "Panel discussions", "Networking lunch", "Delegate kit"] },
  { name: "Member", sub: "For NATHEALTH members", featured: true, items: ["Everything in Delegate", "Reserved seating", "Members' roundtable", "Awards evening"] },
  { name: "Partner", sub: "For organisations", items: ["Team passes", "Brand visibility", "Speaking opportunities", "Dedicated support"] }
];

// Placeholder wordmarks: replace with approved sponsor logo files.
const sponsors = ["Apollo Hospitals", "Medtronic", "Siemens Healthineers", "Dr. Lal PathLabs", "Poly Medicure", "Aster", "Medica", "AHPI"];

// Real NATHEALTH Speaks videos (nathealthindia.org/nathealth-speaks), used as news posts.
export const videos = [
  { id: "9Zu1dQUxdUA", tag: "Expert Speak", title: "Antimicrobial Resistance" },
  { id: "3xeK-5jrPhg", tag: "Expert Speak", title: "Digital Personal Data Protection Act 2023" },
  { id: "pDz2DLMYyAk", tag: "ABDM Series", title: "Ayushman Bharat Digital Mission Series" },
  { id: "N2z6J14RAgY", tag: "Roadshow 2023", title: "Southern Region Roadshow, Trivandrum" },
  { id: "dVaznIQ6lWo", tag: "Roadshow 2023", title: "Southern Region Roadshow, Kochi" },
  { id: "A_zLn88NaRA", tag: "Roadshow 2023", title: "Northern Region Roadshow, Chandigarh" },
  { id: "AKa2IF_nWGY", tag: "Roadshow 2023", title: "Southern Regional Roadshow, Chennai" },
  { id: "YpWfkBJ-yUg", tag: "Leadership", title: "Dr. Prathap C Reddy, Founder & Chairman, Apollo Hospitals" },
  { id: "ZP3P4yrf89Q", tag: "Leadership", title: "Dr. Girdhar Gyani, Director General, AHPI" },
  { id: "DApfyl2O5oA", tag: "Leadership", title: "Dr. Alok Roy, Chairman, Medica Group of Hospitals" },
  { id: "yZM53YNUsVc", tag: "Leadership", title: "Isabel Nieto Alvarez, Siemens Healthineers" },
  { id: "xFAcEP3YgIw", tag: "Leadership", title: "Dr. Om Manchanda, Managing Director, Dr. Lal PathLabs" }
];

// Template's SplitText scrub: each character slides and fades in while the line scrolls from 92% to 60% of the viewport.
// Text in *stars* is emphasised. Only animates at 1200px+ (as the template does); see .v4-split in v4.css.
export function Split({ text, kind }: { text: string; kind: "title" | "sub" }) {
  const ref = useRef<HTMLSpanElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.92", "start 0.6"] });
  useMotionValueEvent(scrollYProgress, "change", p => ref.current?.style.setProperty("--p", p.toFixed(3)));
  const parts = text.split(/(\*[^*]+\*)/).filter(Boolean).map(part => ({ em: part.startsWith("*"), words: part.replace(/\*/g, "").split(/(\s+)/) }));
  const n = text.replace(/[*\s]/g, "").length;
  let i = 0;
  return (
    <span ref={ref} className={`v4-split ${kind}`} style={{ "--n": n } as React.CSSProperties}>
      <span className="v4-sr">{text.replace(/\*/g, "")}</span>
      {parts.map((part, pi) => {
        const words = part.words.map((w, wi) => /^\s*$/.test(w) ? w : (
          <span key={wi} className="v4-word" aria-hidden>{[...w].map((c, ci) => <span key={ci} className="v4-ch" style={{ "--i": i++ } as React.CSSProperties}>{c}</span>)}</span>
        ));
        return part.em ? <em key={pi}>{words}</em> : <span key={pi}>{words}</span>;
      })}
    </span>
  );
}

export function Head({ kicker, title, light = false, center = false }: { kicker: string; title: string; light?: boolean; center?: boolean }) {
  return (
    <div className={`v4-head${light ? " light" : ""}${center ? " center" : ""}`}>
      <span className="v4-kicker"><Split kind="sub" text={kicker} /></span>
      <h2><Split kind="title" text={title} /></h2>
    </div>
  );
}

// Template's counterUp: counts from 0 when scrolled into view.
export function CountUp({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const target = parseInt(value, 10);
  const [n, setN] = useState(target); // server renders the final number; it resets to 0 only once animating
  useEffect(() => {
    if (!inView || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const c = animate(0, target, { duration: 2.5, ease: "easeOut", onUpdate: v => setN(Math.round(v)) });
    return () => c.stop();
  }, [inView, target]);
  return <span ref={ref}>{n}{value.replace(/^\d+/, "")}</span>;
}

// Template's hover swap: a second copy of the photo slides in, stretched and blurred, over the first.
export const Swap = ({ src, sizes, alt = "" }: { src: string; sizes: string; alt?: string }) => (
  <>
    <Image src={src} alt={alt} fill sizes={sizes} className="v4-cover v4-swap-out" />
    <Image src={src} alt="" fill sizes={sizes} className="v4-cover v4-swap-in" />
  </>
);

export function Parallax({ children, className }: { children: React.ReactNode; className: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);
  return <div ref={ref} className={className}><motion.div className="v4-parallax" style={{ y }}>{children}</motion.div></div>;
}

/* ---------- Sections reused across pages ---------- */

// Template's breadcrumb banner at the top of every inner page.
export function PageBanner({ title, image = "hero-hall" }: { title: string; image?: string }) {
  return (
    <section className="v4-banner">
      <Image src={`${IMG}/${image}.webp`} alt="" fill priority sizes="100vw" className="v4-cover" />
      <motion.div className="v4-wrap" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease: EASE }}>
        <h1>{title}</h1>
        <nav aria-label="Breadcrumb"><Link href="/v4">Home</Link><ChevronRight size={16} /><span>{title}</span></nav>
      </motion.div>
    </section>
  );
}

export function SpeakerGrid() {
  return (
    <div className="v4-speakers">
      {speakers.map((s, i) => (
        <Reveal key={s.id} delay={i * 0.08}>
          <a className="v4-speaker" href={watch(s.id)} target="_blank" rel="noreferrer">
            <div className="v4-speaker-img"><Swap src={yt(s.id)} alt={s.name} sizes="(max-width: 900px) 50vw, 25vw" /><span className="v4-play"><Play size={16} fill="currentColor" /></span></div>
            <h3><span className="v4-uline">{s.name}</span></h3>
            <p>{s.role}</p>
          </a>
        </Reveal>
      ))}
    </div>
  );
}

export function ExperienceCta() {
  return (
    <section className="v4-cta">
      <Image src={`${IMG}/group.webp`} alt="" fill sizes="100vw" className="v4-cover" />
      <Reveal className="v4-wrap v4-cta-inner">
        <span className="v4-kicker"><Split kind="sub" text="Get the experience" /></span>
        <h2><Split kind="title" text="Two days that set the *agenda for health* in Bharat" /></h2>
        <p>Join the conversations, partnerships and commitments that carry into the year ahead.</p>
        <a className="v4-btn v4-btn-lg" href={REGISTER} target="_blank" rel="noreferrer">Register now <ArrowRight size={18} /></a>
      </Reveal>
    </section>
  );
}

export function Pricing() {
  return (
    <section className="v4-section" id="tickets">
      <div className="v4-wrap">
        <Head center kicker="Passes" title="Get your summit pass" />
        <div className="v4-tiers">
          {tiers.map((t, i) => (
            <Reveal key={t.name} delay={i * 0.08} className={`v4-tier${t.featured ? " featured" : ""}`}>
              <h3>{t.name}</h3>
              <p>{t.sub}</p>
              <div className="v4-price">On request</div>
              <h4>What&apos;s included</h4>
              <ul>{t.items.map(it => <li key={it}><Check size={16} /> {it}</li>)}</ul>
              <a className="v4-btn" href={REGISTER} target="_blank" rel="noreferrer">Enquire now <ArrowRight size={16} /></a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Sponsors() {
  return (
    <section className="v4-section" id="sponsors">
      <div className="v4-wrap"><Head center kicker="Our partners" title="Our official partners" /></div>
      <div className="v4-marquee" aria-label="Partners">
        <div className="v4-marquee-track">
          {[...sponsors, ...sponsors].map((s, i) => <span key={i} className="v4-brand" aria-hidden={i >= sponsors.length}><b>{s}</b><b aria-hidden>{s}</b></span>)}
        </div>
      </div>
    </section>
  );
}

export function PostCard({ v, delay = 0 }: { v: (typeof videos)[number]; delay?: number }) {
  return (
    <Reveal delay={delay}>
      <a className="v4-post" href={watch(v.id)} target="_blank" rel="noreferrer">
        <div className="v4-post-img"><Swap src={yt(v.id)} sizes="(max-width: 900px) 100vw, 33vw" /></div>
        <span className="v4-tag"><CalendarDays size={14} /> {v.tag}</span>
        <h3><span className="v4-uline">{v.title}</span></h3>
        <span className="v4-link">Watch now <ArrowRight size={16} /></span>
      </a>
    </Reveal>
  );
}

function Newsletter() {
  const [subscribed, setSubscribed] = useState(false);
  return (
    <section className="v4-wrap">
      <Reveal className="v4-newsletter">
        <h2>Subscribe for summit updates</h2>
        {subscribed ? <p className="v4-thanks">Thanks, you&apos;re on the list.</p> : (
          // shortcut: not wired to a mailing service; connect before launch.
          <form onSubmit={e => { e.preventDefault(); setSubscribed(true); }}>
            <input type="email" required placeholder="Your email address" aria-label="Email address" />
            <button className="v4-btn" type="submit">Subscribe now</button>
          </form>
        )}
      </Reveal>
    </section>
  );
}

/* ---------- Page frame: header, off-canvas menu, newsletter, footer ---------- */

export function Shell({ children }: { children: React.ReactNode }) {
  const [menu, setMenu] = useState(false);
  return (
    <MotionConfig reducedMotion="user">
      <main className="v4" id="top">
        <header className="v4-header">
          <Link className="v4-logo" href="/v4" aria-label="NATHEALTH home"><b>NAT</b>HEALTH</Link>
          <nav className="v4-nav" aria-label="Primary">
            {nav.map(([l, h]) => <Link key={l} href={h}>{l}</Link>)}
          </nav>
          <a className="v4-btn" href={REGISTER} target="_blank" rel="noreferrer">Get a ticket <ArrowUpRight size={16} /></a>
          <button className="v4-icon-btn" onClick={() => setMenu(true)} aria-label="Open menu"><Menu size={20} /></button>
        </header>

        <AnimatePresence>
          {menu && (
            <>
              <motion.div className="v4-scrim" onClick={() => setMenu(false)} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} />
              <motion.aside className="v4-panel" aria-label="Menu" initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }} transition={{ duration: 0.5, ease: EASE }}>
                <button className="v4-icon-btn" onClick={() => setMenu(false)} aria-label="Close menu"><X size={20} /></button>
                <nav className="v4-panel-nav">{nav.map(([l, h]) => <Link key={l} href={h} onClick={() => setMenu(false)}>{l}</Link>)}</nav>
                <p>NATHEALTH, the Healthcare Federation of India, brings the health ecosystem together to make quality care accessible for every Indian.</p>
                <h4>Contact info</h4>
                <ul className="v4-info">
                  <li><MapPin size={16} /> New Delhi, India</li>
                  <li><Mail size={16} /> <a href={REGISTER} target="_blank" rel="noreferrer">nathealthindia.org/contact-us</a></li>
                </ul>
                <a className="v4-btn" href={REGISTER} target="_blank" rel="noreferrer">Get a ticket <ArrowUpRight size={16} /></a>
              </motion.aside>
            </>
          )}
        </AnimatePresence>

        {children}

        <Newsletter />
        <footer className="v4-footer">
          <div className="v4-wrap v4-footer-grid">
            <div>
              <Link className="v4-logo light" href="/v4"><b>NAT</b>HEALTH</Link>
              <p>Healthcare Federation of India: bringing providers, industry and policy together for health for all.</p>
            </div>
            <div>
              <h4>Quick links</h4>
              {nav.slice(1).map(([l, h]) => <Link key={l} href={h}>{l}</Link>)}
            </div>
            <div>
              <h4>Information</h4>
              <Link href="/v4/contact"><Mail size={14} /> Contact NATHEALTH</Link>
              <span><MapPin size={14} /> New Delhi, India</span>
              <span><CalendarDays size={14} /> 12 – 13 Feb 2025</span>
            </div>
            <div>
              <h4>Past events</h4>
              <a href="https://nathealthindia.org/etn/annual-summit-2025/" target="_blank" rel="noreferrer">Annual Summit 2025 recap</a>
              <Link href="/nathealth-speaks">NATHEALTH Speaks</Link>
            </div>
          </div>
          <div className="v4-wrap v4-footer-bottom">© {new Date().getFullYear()} NATHEALTH. All rights reserved.</div>
        </footer>
      </main>
    </MotionConfig>
  );
}
