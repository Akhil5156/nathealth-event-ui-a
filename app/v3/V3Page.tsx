"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { motion, MotionConfig, useScroll, useTransform } from "framer-motion";
import {
  ArrowLeft, ArrowRight, CalendarDays, Laptop, Leaf, MapPin, Menu, Play,
  ShieldCheck, Stethoscope, UsersRound, X
} from "lucide-react";
import { EASE, HeroRibbons, Reveal } from "../LandingPage";
import { SummitTree } from "../SummitTree";
import "./v3.css";

// Built from the client's mockup (11th NATHEALTH Annual Arogya Bharat Summit 2025 landing page).
// Speakers goes to the NATHEALTH Speaks page; the mockup has no speakers or sponsors section yet.
const nav = [["Home", "#top"], ["About", "#about"], ["Speakers", "/nathealth-speaks"], ["Agenda", "#agenda"], ["Sponsors", "#sponsors"], ["Past Events", "#past-events"]];

// Date and venue as shown in the client's mockup; confirm before launch.
const focus = [
  { Icon: Stethoscope, title: ["Integrated", "Healthcare Delivery"], tone: "pink" },
  { Icon: Laptop, title: ["Digital Health", "& Innovation"], tone: "green" },
  { Icon: ShieldCheck, title: ["Health Systems", "Resilience"], tone: "orange" },
  { Icon: UsersRound, title: ["Public–Private", "Collaboration"], tone: "blue" },
  { Icon: Leaf, title: ["Sustainable", "& Inclusive Care"], tone: "purple" }
];

const legacy = [
  { src: "/images/summit-2025/audience.webp", alt: "Delegates in the audience" },
  { src: "/images/summit-2025/opening-address.webp", alt: "Opening address at the summit podium" },
  { src: "/images/summit-2025/hero-hall.webp", alt: "Summit hall with delegates and stage" },
  { src: "/images/summit-2025/group.webp", alt: "Summit leaders group photo on stage" },
  { src: "/images/summit-2025/panel-wide.webp", alt: "Felicitation on stage" },
  { src: "/images/summit-2025/ministry-session.webp", alt: "Session with the Ministry of Health and Family Welfare" }
];


const Title = ({ children }: { children: React.ReactNode }) => (
  <motion.span className="v3-title-line" initial={{ y: "100%", opacity: 0 }} animate={{ y: "0%", opacity: 1 }} transition={{ duration: 1, ease: EASE }}>
    {children}
  </motion.span>
);

export default function V3Page() {
  const [menuOpen, setMenuOpen] = useState(false);
  const focusRef = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll();
  const ribbonY = useTransform(scrollY, [0, 800], [0, -80]);
  const photoY = useTransform(scrollY, [0, 800], [0, 60]);
  const slide = (dir: number) => focusRef.current?.scrollBy({ left: dir * focusRef.current.clientWidth * 0.6, behavior: "smooth" });

  return (
    <MotionConfig reducedMotion="user">
      <main className="v3" id="top">
        <header className="v3-header">
          <a className="v3-logo" href="#top" aria-label="NATHEALTH home">
            <span><b>NAT</b><strong>HEALTH</strong><sup>®</sup></span>
            <small>Healthcare Federation of India</small>
          </a>
          <nav className={menuOpen ? "v3-nav open" : "v3-nav"} aria-label="Primary">
            {nav.map(([n, href], i) => <a key={n} href={href} className={i === 0 ? "active" : undefined} onClick={() => setMenuOpen(false)}>{n}</a>)}
          </nav>
          <div className="v3-header-cta">
            <a className="v3-btn v3-btn-outline" href="#sponsors">Become a Partner</a>
            <a className="v3-btn v3-btn-primary" href="#register">Register Now <ArrowRight size={14} /></a>
          </div>
          <button className="v3-menu" aria-label="Toggle navigation" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
        </header>

        <section className="v3-hero">
          <HeroRibbons y={ribbonY} />
          <div className="v3-hero-grid">
            <div className="v3-hero-copy">
              <h1 className="v3-title">
                <span className="v3-mask"><Title><span className="v3-11">11<sup>th</sup></span> <span className="v3-nat">NAT<b>+</b><strong>HEALTH</strong></span></Title></span>
                <span className="v3-federation">Healthcare Federation of India</span>
                <span className="v3-mask"><Title><span className="c-purple">ANNUAL</span></Title></span>
                <span className="v3-mask"><Title><span className="c-orange">AROGYA</span> <span className="c-green">BHARAT</span></Title></span>
                <span className="v3-mask"><Title><span className="c-navy">SUMMIT 2025</span></Title></span>
              </h1>
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.4, ease: EASE }}>
                <p className="v3-lead">India’s Premier Healthcare Leadership Summit</p>
                <p className="v3-sub">Driving Collaboration, Integration and Reimagination<br />for a Healthier Bharat</p>
                <div className="v3-ctas" id="register">
                  <a className="v3-btn v3-btn-primary v3-btn-lg" href="https://nathealthindia.org/contact-us/" target="_blank" rel="noreferrer">Register Now <ArrowRight size={16} /></a>
                  <a className="v3-btn v3-btn-outline v3-btn-lg" href="#agenda"><CalendarDays size={16} /> View Agenda</a>
                </div>
                <div className="v3-meta">
                  <span><CalendarDays size={18} /> 12 – 13 February 2025</span>
                  <i aria-hidden />
                  <span><MapPin size={18} /> New Delhi, India</span>
                </div>
              </motion.div>
            </div>
            <motion.div className="v3-hero-tree" style={{ y: photoY }}>
              <SummitTree />
            </motion.div>
          </div>
        </section>

        <section className="v3-about v3-wrap" id="about">
          <Reveal>
            <span className="v3-kicker">About the Summit</span>
            <h2>A National Platform for<br />Healthcare Transformation</h2>
            <p>The NATHEALTH Annual Arogya Bharat Summit brings together industry leaders, policy makers, innovators and healthcare stakeholders to shape the future of healthcare in India.</p>
            <a className="v3-btn v3-btn-outline v3-btn-lg" href="https://nathealthindia.org/about-us/" target="_blank" rel="noreferrer">Learn More <ArrowRight size={16} /></a>
          </Reveal>
          <Reveal className="v3-video" delay={0.1}>
            <a href="https://nathealthindia.org/etn/annual-summit-2025/" target="_blank" rel="noreferrer" aria-label="Watch summit highlights">
              <Image src="/images/summit-2025/panel.webp" alt="Panel discussion at the Arogya Bharat Summit 2025" fill sizes="(max-width: 900px) 100vw, 45vw" className="cover" />
              <span className="v3-play"><Play size={22} fill="currentColor" /></span>
            </a>
          </Reveal>
        </section>

        <section className="v3-focus" id="agenda">
          <div className="v3-wrap">
            <div className="v3-head-row">
              <Reveal>
                <span className="v3-kicker">Key Themes</span>
                <h2>Focus Areas for <span className="c-purple">Arogya Bharat</span></h2>
              </Reveal>
              <div className="v3-arrows">
                <button onClick={() => slide(-1)} aria-label="Previous focus areas"><ArrowLeft size={18} /></button>
                <button className="filled" onClick={() => slide(1)} aria-label="Next focus areas"><ArrowRight size={18} /></button>
              </div>
            </div>
            <div className="v3-focus-row" ref={focusRef}>
              {focus.map(({ Icon, title, tone }, i) => (
                <Reveal key={title[0]} delay={i * 0.06}>
                  <article className={`v3-focus-card tone-${tone}`}>
                    <Icon size={30} strokeWidth={1.6} aria-hidden />
                    <h3>{title[0]}<br />{title[1]}</h3>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="v3-legacy" id="past-events">
          <div className="v3-wrap v3-head-row">
            <Reveal>
              <span className="v3-kicker">Past Events</span>
              <h2>A Legacy of Impactful Summits</h2>
            </Reveal>
            <a className="v3-btn v3-btn-outline" href="https://nathealthindia.org/events/" target="_blank" rel="noreferrer">View All Events <ArrowRight size={14} /></a>
          </div>
          <div className="v3-legacy-row">
            {legacy.map((l, i) => (
              <motion.figure
                key={l.src}
                className={`v3-legacy-card pos-${i}`}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.9, delay: i * 0.08, ease: EASE }}
              >
                <Image src={l.src} alt={l.alt} fill sizes="(max-width: 900px) 50vw, 20vw" className="cover" />
              </motion.figure>
            ))}
          </div>
        </section>

        <footer className="v3-footer v3-wrap" id="sponsors">
          <span>© {new Date().getFullYear()} Healthcare Federation of India. All rights reserved.</span>
          <a href="#top">Back to top ↑</a>
        </footer>
      </main>
    </MotionConfig>
  );
}
