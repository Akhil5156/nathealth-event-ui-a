"use client";

import { useEffect, useRef, useState } from "react";
import { animate, motion, useInView } from "framer-motion";
import { ArrowRight, ArrowUp, ArrowUpRight, CalendarDays, Clock, Handshake, Lightbulb, Mail, MapPin, Phone, Play, Plus, Search, Target, Users } from "lucide-react";
import { SummitTree } from "../SummitTree";
import "./v5.css";

export const IMG = "/images/summit-2025";
export const UP = "https://nathealthindia.org/wp-content/uploads";
export const REGISTER = "/v7/contact"; // our own Show Interest page, not nathealthindia.org/contact-us/
// Summit year 2027 (user, 2026-12-15); 25 December kept from the date the user gave, year moved to 2027 — confirm. the 10:00 IST start is carried over from the 2025 edition. The countdown and every date label read these.
export const EVENT_START = new Date("2027-04-12T10:00:00+05:30");
export const DATE_SHORT = "12–13 Apr 2027";
const DATE_LONG = "12–13 April 2027";
const EASE = [0.645, 0.045, 0.355, 1] as const; // the template's img-custom-anim curve

const nav = [["Home", "#top"], ["About", "#about"], ["Sessions", "#sessions"], ["Gallery", "#gallery"], ["Media", "#media"], ["Contact", "#contact"]];

// Session titles verbatim from the source page; it lists no times or speakers per session.
const sessions = [
  { img: "opening-address", title: "Viksit Bharat – Catalyzing Stronger Partnerships between Public and Private Sector" },
  { img: "ministry-session", title: "A New Look at Healthcare Compliances in India and ways to accelerate sectorial momentum while ensuring adherence" },
  { img: "panel", title: "Realizing the full potential of MedTech Industry in India 2.0" },
  { img: "panel-wide", title: "Accelerating Digital Health Adoption & Creating Pathways for Scalable Healthcare Innovations" },
  { img: "speaker", title: "Role of National Health Claim Exchange (NHCX) in Digital Health Convergence" },
  { img: "audience", title: "Igniting Medical Value Travel (MVT) and Building the Heal in India Brand" }
];

const benefits = [
  { Icon: Users, title: "Top Decision Makers", desc: "Leaders who shape the national healthcare agenda, convened in one room." },
  { Icon: Handshake, title: "Public–Private Dialogue", desc: "The private sector as an important and legitimate stakeholder at the table." },
  { Icon: Target, title: "Roadblocks & Solutions", desc: "Deep-dives into what stands between India and Viksit Bharat by 2047." },
  { Icon: Lightbulb, title: "The Next Five Years", desc: "Kick-starting the plan for healthcare in India for five years and beyond." }
];

const gallery = ["hero-hall", "panel-wide", "opening-address", "audience", "ministry-session", "panel", "award", "group"];

export const media = [
  "2024/03/pti.png", "2022/12/et-healthworld.png", "2022/12/business-standard-logo.png", "2024/04/express-healthcare.png", "2024/03/the-week.png",
  "2024/12/print-hindi.webp", "2025/04/pharmabiz.jpg", "2025/04/medical-buyer.png", "2025/04/india-med-today.png", "2024/03/biovoice_logo.png",
  "2024/12/biospectrum.jpg", "2025/04/voice-of-healthcare.webp", "2025/04/republic-bharat.png", "2025/04/rediff.png", "2022/12/devdiscourse.png",
  "2024/04/latestly.png", "2024/04/newsdrum.webp", "2024/04/ibc24.png", "2025/04/msn.png"
];

// Every outbound link below is copied from nathealthindia.org/etn/annual-summit-2025; don't add links that aren't on the source site.
const related = [
  { img: "group", date: "19 Mar 25", tag: "Annual Summits AS25", title: "Pre Summit Breakfast Session", href: "https://nathealthindia.org/etn/pre-summit-breakfast-session/" },
  { img: "award", date: "19 Mar 25", tag: "Health Nexus", title: "Startup Certification for Health Nexus Accelerator Program", href: "https://nathealthindia.org/etn/startup-certification-for-health-nexus-accelerator-program/" },
  { img: "panel", date: "19 Mar 25", tag: "Media Coverage", title: "NATHEALTH presidency 2025 in the national press", href: "#media" }
];
export const YOUTUBE = "https://www.youtube.com/@nathealthindia"; // channel given by the user
export const SUMMIT_VIDEO = `${UP}/2024/03/Annual-Summit-2024.mp4`; // the summit film on nathealthindia.org

/* Play button that plays the video in place: the player covers the button's positioned parent, no new tab. */
export function InlineVideo({ src, className, label, size = 22 }: { src: string; className: string; label: string; size?: number }) {
  const [on, setOn] = useState(false);
  if (on) return <video src={src} controls autoPlay playsInline className="inline-video" aria-label={label} />;
  return <button type="button" className={className} aria-label={label} onClick={() => setOn(true)}><Play size={size} fill="currentColor" /></button>;
}
const quickLinks = [
  ["About us", "https://nathealthindia.org/about-us/"], ["Our Team", "https://nathealthindia.org/our-team/"], ["Careers", "https://nathealthindia.org/careers/"],
  ["Become a Member", "https://nathealthindia.org/become-a-member/"], ["NATHEALTH Speaks", "https://nathealthindia.org/nathealth-speaks/"], ["RFP Listings", "https://nathealthindia.org/rfps/"]
];
const moreLinks = [
  ["CSR Initiatives", "https://nathealthindia.org/csr-initiatives/"], ["Strategic Initiatives", "https://nathealthindia.org/nathealth-strategic-initiatives/"],
  ["Choose Safer Healthcare", "https://choosesaferhealthcare.org"], ["Impact Awards 2024", "https://nathealthindia.org/csr-initiatives/nathealth-impact-awards-2024/"],
  ["We Stand for Quality", "https://nathealthindia.org/csr-initiatives/we-stand-for-quality/"], ["Win with Vaccines", "https://nathealthindia.org/csr-initiatives/win-with-vaccines/"]
];
export const ext = (href: string) => (href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {});

/* ---------- template motion primitives ---------- */

// WOW.js fadeInUp / slideInUp.
export function Wow({ children, delay = 0, className = "", x = 0 }: { children: React.ReactNode; delay?: number; className?: string; x?: number }) {
  return (
    <motion.div className={className} initial={{ opacity: 0, y: x ? 0 : 50, x }} whileInView={{ opacity: 1, y: 0, x: 0 }}
      viewport={{ once: true, margin: "-60px" }} transition={{ duration: 1, delay, ease: "easeOut" }}>
      {children}
    </motion.div>
  );
}

// The template's SplitText title: chars start at opacity 0, x 7 and settle in with a stagger.
export function SplitTitle({ text, as: Tag = "h2", className = "" }: { text: string; as?: "h1" | "h2" | "h6"; className?: string }) {
  const MTag = motion[Tag];
  return (
    <MTag className={className} aria-label={text} initial="hide" whileInView="show" viewport={{ once: true, margin: "-40px" }}
      transition={{ staggerChildren: 0.018 }}>
      {text.split(" ").map((w, i) => (
        <span key={i} aria-hidden>
          <span className="v5-word">
            {[...w].map((c, j) => (
              <motion.span key={j} style={{ display: "inline-block" }} variants={{ hide: { opacity: 0, x: 7 }, show: { opacity: 1, x: 0 } }} transition={{ duration: 0.5 }}>{c}</motion.span>
            ))}
          </span>{" "/* outside the inline-block, where it can't be collapsed */}
        </span>
      ))}
    </MTag>
  );
}

// img-custom-anim-*: clip-path wipe plus a 5% slide.
export function ImgReveal({ src, alt = "", className = "", from = "right", delay = 0.4 }: { src: string; alt?: string; className?: string; from?: "left" | "right" | "top"; delay?: number }) {
  // Same units at both ends so the clip interpolates instead of snapping.
  const clip = { left: "inset(0% 100% 0% 0%)", right: "inset(0% 0% 0% 100%)", top: "inset(0% 0% 100% 0%)" }[from];
  // The unclipped wrapper is what's watched: a fully clipped target can read as "not visible" and never trigger.
  return (
    <motion.div initial="hide" whileInView="show" viewport={{ once: true, amount: 0.2 }}>
      <motion.img src={src} alt={alt} className={className} transition={{ duration: 1.3, delay, ease: EASE }}
        variants={{ hide: { clipPath: clip, opacity: 0, x: from === "right" ? "5%" : from === "left" ? "-5%" : 0 }, show: { clipPath: "inset(0% 0% 0% 0%)", opacity: 1, x: 0 } }} />
    </motion.div>
  );
}

// counterUp: counts over 4s once in view.
export function Counter({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  useEffect(() => {
    if (!inView) return;
    const c = animate(0, to, { duration: 4, ease: "easeOut", onUpdate: (v) => { if (ref.current) ref.current.textContent = Math.round(v) + suffix; } });
    return () => c.stop();
  }, [inView, to, suffix]);
  return <span ref={ref}>0{suffix}</span>;
}

export function Title({ sub, title, center = false, light = false }: { sub: string; title: string; center?: boolean; light?: boolean }) {
  return (
    <div className={`v5-title${center ? " center" : ""}${light ? " light" : ""}`}>
      <Wow><h6 className="v5-sub">{sub}</h6></Wow>
      <SplitTitle text={title} />
    </div>
  );
}

export function Btn({ children, href = REGISTER, className = "" }: { children: React.ReactNode; href?: string; className?: string }) {
  return <a href={href} className={`v5-btn ${className}`} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer">{children} <ArrowUpRight size={18} /></a>;
}

/* ---------- page-level behaviours ---------- */

// Template cursor: a 10px dot and a 30px translucent ring that both jump straight to the pointer (no lerp), growing over links.
function Cursor() {
  const outer = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!matchMedia("(pointer: fine)").matches) return;
    document.documentElement.classList.add("v5-has-cursor");
    const move = (e: MouseEvent) => {
      const t = `translate(${e.clientX}px, ${e.clientY}px)`;
      if (outer.current) outer.current.style.transform = t;
      if (inner.current) inner.current.style.transform = t;
    };
    const over = (e: MouseEvent) => {
      const hit = !!(e.target as Element).closest?.("a, button, .cursor-pointer");
      outer.current?.classList.toggle("cursor-hover", hit);
      inner.current?.classList.toggle("cursor-hover", hit);
    };
    window.addEventListener("mousemove", move);
    window.addEventListener("mouseover", over);
    return () => { window.removeEventListener("mousemove", move); window.removeEventListener("mouseover", over); document.documentElement.classList.remove("v5-has-cursor"); };
  }, []);
  return (
    <div className="v5-cursor" aria-hidden>
      <div ref={outer} className="cursor-outer"><span /></div>
      <div ref={inner} className="cursor-inner"><span /></div>
    </div>
  );
}

export function useCountdown(target: Date) {
  const [left, setLeft] = useState(0);
  useEffect(() => {
    const tick = () => setLeft(Math.max(0, target.getTime() - Date.now()));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [target]);
  const s = Math.floor(left / 1000);
  return { done: left === 0, parts: [[Math.floor(s / 86400), "Days"], [Math.floor(s / 3600) % 24, "Hrs"], [Math.floor(s / 60) % 60, "Mins"], [s % 60, "Secs"]] as const };
}

// SummitTree animates on mount, so mount it only once its box scrolls into view.
export function TreeOnView() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.3 });
  return <div ref={ref} className="v5-hero-tree">{inView && <SummitTree />}</div>;
}

// shortcut: the hero renders twice (photo, then tree) so the client can compare; delete the losing one.
export function Hero({ tree, second = false }: { tree: boolean; second?: boolean }) {
  const [day, mon, yr] = DATE_SHORT.split(" "); // "12–13 Apr 2027" -> 12–13 / APR, 27, as the template prints "10-18 OCT, 25"
  return (
    <section className={`v5-hero${second ? " v5-hero-alt" : ""}`} style={{ backgroundImage: `url(${IMG}/audience.webp)` }}>
      <div className="v5-hero-shape" aria-hidden />
      <div className="v5-wrap v5-hero-grid">
        <div>
          <Wow><h6 className="v5-hero-pre">13th NATHEALTH Arogya Bharat Summit</h6></Wow>
          <motion.h1 initial={{ opacity: 0, y: 60 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.1, delay: 0.8, ease: EASE }}>
            Annual Summit
          </motion.h1>
          <motion.div className="v5-hero-yearrow" initial={{ opacity: 0, y: 60 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.1, delay: 1, ease: EASE }}>
            <span className="v5-hero-year" role="img" aria-label="2027"><span aria-hidden>2</span><span className="v5-year-zero" aria-hidden /><span aria-hidden>27</span></span>
            <div className="v5-hero-when">
              <p className="v5-hero-date"><strong>{day}</strong> {mon.toUpperCase()}, {yr.slice(2)}</p>
              <p>Shangri La Eros, New Delhi</p>
              <p>10:00 – 16:00 IST</p>
            </div>
          </motion.div>
          <Wow delay={1.1} className="v5-hero-cta">
            <Btn>Contact The Secretariat</Btn>
            {/* template's speaker avatar stack. Faces are NATHEALTH Speaks leaders (as on /v4); shortcut: "10+" and these faces are placeholders until the 2027 speakers are confirmed. */}
            <a href="/nathealth-speaks" className="v5-stack">
              <span className="v5-stack-imgs">
                {["YpWfkBJ-yUg", "ZP3P4yrf89Q", "DApfyl2O5oA"].map((id) => <img key={id} src={`https://i.ytimg.com/vi/${id}/mqdefault.jpg`} alt="" />)}
                <span className="v5-stack-more">10+</span>
              </span>
              Speakers
            </a>
          </Wow>
        </div>
        <div className="v5-hero-media">
          {tree
            /* summit emblem from /v3; grows in once scrolled into view, since it now sits below the fold */
            ? <TreeOnView />
            : <ImgReveal src={`${IMG}/hero-hall.webp`} alt="Delegates at the NATHEALTH Annual Summit" className="v5-hero-img" delay={0.3} />}
        </div>
      </div>
    </section>
  );
}

// Page frame shared by /v5, /v6 and /v7: preloader, cursor, sticky header, footer, back-to-top.
// header: replaces the default header; it gets whether the page has scrolled past the hero top.
// preloaderLogo: the image inside the loading ring (default: the NATHEALTH logo).
export function Shell({ className = "", nav = [], children, topBar, header, footer, preloaderLogo = "/images/nathealth-logo.webp" }: { className?: string; nav?: string[][]; children: React.ReactNode; topBar?: React.ReactNode; header?: (sticky: boolean) => React.ReactNode; footer?: React.ReactNode; preloaderLogo?: string }) {
  const [loading, setLoading] = useState(true);
  const [sticky, setSticky] = useState(false);
  const [atBottom, setAtBottom] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 700); // template: preloader.delay(700).fadeOut
    const onScroll = () => {
      setSticky(window.scrollY > 250);
      setAtBottom(window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 10);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { clearTimeout(t); window.removeEventListener("scroll", onScroll); };
  }, []);

  return (
    <div className={`v5 ${className}`} id="top">
      <motion.div className="v5-preloader" initial={{ opacity: 1 }} animate={{ opacity: loading ? 1 : 0 }} transition={{ duration: 0.6 }}
        style={{ pointerEvents: loading ? "auto" : "none" }} aria-hidden>
        <div className="v5-spinner-wrap">
          <div className="v5-spinner" />
          <img className="v5-preloader-logo" src={preloaderLogo} alt="" />
        </div>
      </motion.div>
      <Cursor />

      {/* Header: rounded white bar, fixed white strip after 250px */}
      {header ? header(sticky) : (
      <header className={`v5-header${sticky ? " sticky" : ""}`}>
        {topBar && !sticky && <div className="v5-wrap">{topBar}</div>}
        <div className="v5-wrap v5-header-bar">
          <a href="#top" className="v5-logo"><img src={`${UP}/2022/08/nathealth-logo.webp`} alt="NATHEALTH" /><img className="v5-logo-light" src="/images/nathealth-logo-light.png" alt="" /></a>
          <nav className="v5-nav">{nav.map(([l, h]) => <a key={h} href={h}>{l}</a>)}</nav>
          <div className="v5-header-right">
            <a href="#contact" className="v5-icon-btn" aria-label="Contact"><Search size={18} /></a>
            <Btn className="v5-header-btn">Show Interest</Btn>
          </div>
        </div>
      </header>
      )}

      <main>{children}</main>

      {footer ?? (
      <footer className="v5-footer" id="contact" style={{ backgroundImage: `url(${IMG}/audience.webp)` }}>
        <div className="v5-wrap v5-footer-grid">
          <div>
            <img src={`${UP}/2022/08/nathealth-logo.webp`} alt="NATHEALTH" className="v5-footer-logo" />
            <p>Healthcare Federation of India. Organisers of the annual NATHEALTH Arogya Bharat Summit.</p>
          </div>
          <div>
            <h4>Quick Links</h4>
            <ul>{quickLinks.map(([l, h]) => <li key={l}><a href={h} target="_blank" rel="noreferrer">{l}</a></li>)}</ul>
          </div>
          <div>
            <h4>Find Out More</h4>
            <ul>{moreLinks.map(([l, h]) => <li key={l}><a href={h} target="_blank" rel="noreferrer">{l}</a></li>)}</ul>
          </div>
          <div>
            <h4>Contact</h4>
            <ul className="v5-contact">
              <li><MapPin size={18} /><span>Surya Kiran Building, Flat No. 112, 1st Floor, K.G. Marg, New Delhi - 110002</span></li>
              <li><Phone size={18} /><a href="tel:0800999988">0-800 999-988</a></li>
              <li><Mail size={18} /><a href="mailto:secretariat@nathealth.co.in">secretariat@nathealth.co.in</a></li>
            </ul>
          </div>
        </div>
        <div className="v5-footer-bottom">
          <div className="v5-wrap">
            <p>©2026 Healthcare Federation of India. All rights reserved.</p>
            <div><a href="https://nathealthindia.org/" target="_blank" rel="noreferrer">nathealthindia.org</a></div>
          </div>
        </div>
      </footer>
      )}

      <button className={`v5-top${atBottom ? " show" : ""}`} aria-label="Back to top" onClick={() => animate(window.scrollY, 0, { duration: 0.8, ease: "easeInOut", onUpdate: (v) => window.scrollTo({ top: v, behavior: "instant" }) })}><ArrowUp size={20} /></button>
    </div>
  );
}

export default function V5Page({ className = "" }: { className?: string }) {
  const { done, parts } = useCountdown(EVENT_START);
  return (
    <Shell className={className} nav={nav}>
      <Hero tree={false} />
      <div className="v5-compare-label">Hero option A: the summit tree instead of the photo</div>
      <Hero tree second />

      {/* About */}
      <section className="v5-section" id="about">
        <div className="v5-wrap v5-two">
          <div className="v5-about-media">
            <div className="v5-about-img1"><ImgReveal src={`${IMG}/opening-address.webp`} alt="Opening address" from="left" /></div>
            <div className="v5-about-img2"><ImgReveal src={`${IMG}/panel.webp`} alt="Panel discussion" from="top" delay={0.5} /></div>
            <div className="v5-about-counter">
              <h2><Counter to={13} suffix="th" /></h2>
              <p>Edition of the Arogya Bharat Summit</p>
            </div>
          </div>
          <div>
            <Title sub="About The Summit" title="Ideas to propel healthcare in India towards Viksit Bharat" />
            <Wow delay={0.2}>
              <p className="v5-text">The 13th NATHEALTH Arogya Bharat Summit is a platform for meaningful dialogue and collaboration between every stakeholder in healthcare. With the sector at a crossroads, it sets out to kick-start planning for the next five years and beyond, and to put the pieces back together so everyone can live the new normal.</p>
            </Wow>
            <div className="v5-about-items">
              <Wow delay={0.3} className="v5-about-item">
                <div className="v5-about-icon"><Users size={26} /></div>
                <div><h5>Top decision makers</h5><p>NATHEALTH convenes the leaders who shape the national healthcare agenda.</p></div>
              </Wow>
              <Wow delay={0.5} className="v5-about-item">
                <div className="v5-about-icon"><Target size={26} /></div>
                <div><h5>Roadmap to 2047</h5><p>Deep-dives into roadblocks and solutions on the road to Viksit Bharat by 2047.</p></div>
              </Wow>
            </div>
            <Wow delay={0.6} className="v5-about-cta">
              <Btn href="#sessions">View Sessions</Btn>
              <a href="tel:0800999988" className="v5-call">
                <span className="v5-call-avatar"><img src={`${IMG}/speaker.webp`} alt="" /><span className="v5-call-ic"><Phone size={16} fill="currentColor" /></span></span>
                <span><small>Call Us:</small><strong>0-800 999-988</strong></span>
              </a>
            </Wow>
          </div>
        </div>
      </section>

      {/* Sessions (template's schedule list) */}
      <section className="v5-section v5-schedule" id="sessions">
        <div className="v5-wrap">
          <div className="v5-schedule-head">
            <Title sub="Summit Agenda" title="Our Summit Session Plan" />
            <Wow className="v5-tabs" delay={0.2}><span className="active">{DATE_LONG}</span><span>Shangri La Eros</span></Wow>
          </div>
          {sessions.map((s, i) => (
            <Wow key={s.title} delay={0.05 * i} className="v5-event-row">
              <div className="v5-event-date"><h2>{String(i + 1).padStart(2, "0")}</h2><span>Session</span></div>
              <div className="v5-event-thumb"><img src={`${IMG}/${s.img}.webp`} alt="" /><img src={`${IMG}/${s.img}.webp`} alt="" /></div>
              <div className="v5-event-body">
                <h3><a href="#contact">{s.title}</a></h3>
                <ul>
                  <li><CalendarDays size={18} /><span><small>Date</small>{DATE_SHORT}</span></li>
                  <li><Clock size={18} /><span><small>Timing</small>10:00 – 16:00</span></li>
                  <li><MapPin size={18} /><span><small>Location</small>Shangri La Eros, New Delhi</span></li>
                </ul>
              </div>
              <a href="#contact" className="v5-btn v5-btn-line">View Details <ArrowRight size={16} /></a>
            </Wow>
          ))}
        </div>
      </section>

      {/* Experience CTA */}
      <section className="v5-exp" style={{ backgroundImage: `url(${IMG}/panel-wide.webp)` }}>
        <div className="v5-wrap">
          <Wow><h6 className="v5-sub light">Summit Framework</h6></Wow>
          <SplitTitle as="h2" text="Accelerating progress toward Viksit Bharat by 2047" className="v5-exp-title" />
          <Wow delay={0.3}><Btn>Partner With Us</Btn></Wow>
        </div>
      </section>

      {/* Benefits */}
      <section className="v5-section v5-benefits">
        <div className="v5-wrap">
          <Title sub="Why Attend" title="What The Summit Brings" center />
          <div className="v5-feature-grid">
            {benefits.map(({ Icon, title, desc }, i) => (
              <Wow key={title} delay={0.15 * i} className="v5-feature">
                <div className="v5-feature-icon"><Icon size={30} /></div>
                <h4>{title}</h4>
                <p>{desc}</p>
                <a href="#sessions" className="v5-link">Read More <Plus size={14} /></a>
              </Wow>
            ))}
          </div>
        </div>
      </section>

      {/* Reasons to attend: video + stats */}
      <section className="v5-section v5-reasons">
        <div className="v5-wrap v5-two">
          <div className="v5-video">
            <ImgReveal src={`${IMG}/award.webp`} alt="Recognition at the summit" from="left" />
            <InlineVideo src={SUMMIT_VIDEO} className="v5-video-btn" label="Play the Annual Summit 2024 video" />
          </div>
          <div>
            <Title sub="Reasons To Attend" title="Where public and private healthcare meet" />
            <Wow delay={0.2}><p className="v5-text">Six focused sessions cover partnerships, compliance, MedTech, digital health, claims exchange and medical value travel, in one day of conversation with the people who set policy and run the system.</p></Wow>
            <div className="v5-stats">
              <Wow><h2><Counter to={6} /></h2><p>Focused sessions</p></Wow>
              <Wow delay={0.15}><h2><Counter to={13} suffix="th" /></h2><p>Summit edition</p></Wow>
              <Wow delay={0.3}><h2><Counter to={2047} /></h2><p>The roadmap year</p></Wow>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="v5-gallery" id="gallery">
        {gallery.map((g, i) => (
          <Wow key={g} delay={0.06 * i} className="v5-gallery-item cursor-pointer">
            <img src={`${IMG}/${g}.webp`} alt="" />
            <div className="v5-gallery-overlay"><Plus size={38} /></div>
          </Wow>
        ))}
      </section>

      {/* Media coverage: template's brand slider */}
      <section className="v5-section v5-brands" id="media">
        <div className="v5-wrap"><Title sub="In The News" title="Coverage of the 2025 Summit" center /></div>
        <div className="v5-marquee">
          <div className="v5-marquee-track">
            {[...media, ...media].map((m, i) => (
              <div key={i} className="v5-brand-box"><img src={`${UP}/${m}`} alt="" loading="lazy" /></div>
            ))}
          </div>
        </div>
        <div className="v5-wrap v5-partner-imgs">
          <Wow><h4>2025 Sponsors</h4><img src={`${UP}/2025/05/sponsors.png`} alt="Summit sponsors" loading="lazy" /></Wow>
          <Wow delay={0.2}><h4>2025 Partners</h4><img src={`${UP}/2025/05/partners.png`} alt="Summit partners" loading="lazy" /></Wow>
        </div>
      </section>

      {/* Countdown */}
      <section className="v5-countdown">
        <div className="v5-wrap v5-countdown-inner">
          <Wow><h3>{done ? "The 2027 summit has concluded. Stay tuned for the next edition." : "Countdown until the summit. Register now."}</h3></Wow>
          <div className="v5-timer">
            {parts.map(([n, l]) => <div key={l} className="v5-timer-box"><h2>{String(n).padStart(2, "0")}</h2><span>{l}</span></div>)}
          </div>
        </div>
      </section>

      {/* Related events, as the template's news cards */}
      <section className="v5-section">
        <div className="v5-wrap">
          <Title sub="Previous Edition" title="Highlights from Annual Summit 2025" center />
          <div className="v5-news-grid">
            {related.map((r, i) => (
              <Wow key={r.title} delay={0.15 * i} className="v5-news">
                <div className="v5-news-img"><img src={`${IMG}/${r.img}.webp`} alt="" /><span className="v5-news-date">{r.date}</span></div>
                <div className="v5-news-body">
                  <small>{r.tag}</small>
                  <h4><a href={r.href} {...ext(r.href)}>{r.title}</a></h4>
                  <a href={r.href} {...ext(r.href)} className="v5-link">Read More <Plus size={14} /></a>
                </div>
              </Wow>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="v5-newsletter">
        <div className="v5-wrap v5-newsletter-inner">
          <SplitTitle text="Subscribe for NATHEALTH summit updates" />
          {/* shortcut: not wired to a mailing service; hook up before launch. */}
          <form className="v5-subscribe" onSubmit={(e) => e.preventDefault()}>
            <input type="email" required placeholder="Enter your email" aria-label="Email address" />
            <button type="submit" className="v5-btn">Subscribe Now</button>
          </form>
        </div>
      </section>
    </Shell>
  );
}
