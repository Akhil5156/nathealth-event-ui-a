"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import {
  motion, MotionConfig, type MotionStyle, type MotionValue, useAnimationFrame, useMotionValue, useReducedMotion,
  useScroll, useSpring, useTransform, useVelocity
} from "framer-motion";
import {
  ArrowDown, ArrowUpRight, CalendarDays, Lightbulb, MapPin, Menu, Plus, Users, Waypoints, X,
  ChevronLeft, ChevronRight, Instagram, Linkedin, Youtube
} from "lucide-react";

export const EASE = [0.16, 1, 0.3, 1] as const; // expo-out, the Vault-style "deliberate" curve

// Photos from the 11th NATHEALTH Annual Arogya Bharat Summit 2025 (nathealthindia.org/etn/annual-summit-2025/).
const gallery = [
  { image: "/images/summit-2025/panel.webp", alt: "Panel discussion on stage at the Arogya Bharat Summit 2025", title: "Ideas that move healthcare forward", type: "Panel discussions" },
  { image: "/images/summit-2025/audience.webp", alt: "Summit delegates applauding in the audience", title: "A room full of possibility", type: "Delegates" },
  { image: "/images/summit-2025/opening-address.webp", alt: "Opening address at the NATHEALTH summit podium", title: "Voices shaping the conversation", type: "Leadership" },
  { image: "/images/summit-2025/award.webp", alt: "Recognition presented on stage at the summit", title: "Building meaningful partnerships", type: "Recognition" }
];

// Placeholder wordmarks: replace with approved sponsor logo files (see README).
const sponsors = [
  { name: "Apollo Hospitals", tier: "Healthcare partner" },
  { name: "Medtronic", tier: "Knowledge partner" },
  { name: "Siemens Healthineers", tier: "Industry partner" },
  { name: "Dr. Lal PathLabs", tier: "Supporting partner" },
  { name: "Poly Medicure", tier: "Event partner" },
  { name: "Aster", tier: "Community partner" }
];

const pillars = [
  { n: "01", Icon: Users, title: "Collaboration, not just conversation", desc: "Leaders, policymakers and innovators at the same table, building partnerships that outlast the summit." },
  { n: "02", Icon: Waypoints, title: "Integration across the system", desc: "Connecting care journeys around people, access and outcomes, from policy to the point of care." },
  { n: "03", Icon: Lightbulb, title: "Reimagination for Bharat", desc: "New ideas and shared ambition for a healthier, more resilient and more inclusive health system." }
];

const themes = [
  { n: "01", title: "Integrated healthcare delivery", tags: "Care journeys • Access • Outcomes", color: "var(--magenta)" },
  { n: "02", title: "Digital health & innovation", tags: "Technology • Health experience", color: "var(--green)" },
  { n: "03", title: "Resilient health systems", tags: "Capacity • Responsiveness", color: "var(--orange)" },
  { n: "04", title: "Public–private collaboration", tags: "Stakeholders • Partnership", color: "var(--blue)" },
  { n: "05", title: "Sustainable & inclusive care", tags: "Accessibility • Quality", color: "var(--purple)" }
];

const faqs = [
  { q: "What is the NATHEALTH summit?", a: "A national platform where healthcare leaders, policymakers, innovators and organisations exchange ideas, build partnerships and move the industry forward." },
  { q: "Who attends?", a: "Leaders from across the healthcare ecosystem: providers, industry, policy, innovation and the wider community working toward health for all." },
  { q: "How can my organisation partner with the summit?", a: "Partnership opportunities span multiple tiers. Get in touch with the NATHEALTH team to discuss how your organisation can take part." },
  { q: "Where can I see past events?", a: "Highlights and recaps of previous NATHEALTH events are available in the event archive on nathealthindia.org." }
];

export function Reveal({ children, className = "", delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.9, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

// Masked line-by-line headline reveal with stagger.
// Vault-style word-by-word reveal. Wrap words in *asterisks* for the italic serif accent.
// Observe the heading, not the words: words start clipped by their mask, so they never intersect.
export function SplitHeading({ lines, className = "", id }: { lines: string[]; className?: string; id?: string }) {
  let italic = false;
  return (
    <motion.h2
      id={id}
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.4 }}
      variants={{ hidden: {}, show: { transition: { staggerChildren: 0.06 } } }}
    >
      {lines.map((line, li) => (
        <span className="split-line" key={li}>
          {line.split(" ").map((raw, wi) => {
            if (raw.startsWith("*")) italic = true;
            const isItalic = italic;
            if (raw.endsWith("*")) italic = false;
            const word = raw.replaceAll("*", "");
            return (
              <span key={wi}>
                <span className="word-mask">
                  <motion.span className="word" variants={{ hidden: { y: "115%" }, show: { y: "0%" } }} transition={{ duration: 1, ease: EASE }}>
                    {isItalic ? <em>{word}</em> : word}
                  </motion.span>
                </span>{" "}
              </span>
            );
          })}
        </span>
      ))}
    </motion.h2>
  );
}

// Vault-style logo strip: drifts on its own and speeds up / reverses with scroll velocity.
const wrapX = (v: number) => (((v % 50) + 50) % 50) - 50; // keep within one copy of the doubled track
function Marquee() {
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const velocity = useSpring(useVelocity(scrollY), { damping: 50, stiffness: 400 });
  const reduce = useReducedMotion();
  const dir = useRef(1);
  const x = useTransform(baseX, v => `${v}%`);
  useAnimationFrame((_, delta) => {
    if (reduce) return;
    const v = velocity.get() / 1000;
    if (v < -0.05) dir.current = -1; else if (v > 0.05) dir.current = 1;
    baseX.set(wrapX(baseX.get() - dir.current * (1.5 + Math.abs(v) * 5) * (delta / 1000)));
  });
  return (
    <div className="marquee" aria-label="Summit partners">
      <motion.div className="marquee-track" style={{ x }}>
        {[...sponsors, ...sponsors].map((s, i) => (
          <span key={i} aria-hidden={i >= sponsors.length}>{s.name}</span>
        ))}
      </motion.div>
    </div>
  );
}

// Vault "use-case" section, measured live: a tall wrapper pins a full-screen panel. While pinned,
// the row slides from 20% to its end, and each card rises from 37vw below to 0, staggered by scroll.
// One timeline from the moment the wrapper enters (0) to its end (1), 250vh of scroll; the panel pins at 0.4.
// Card 01 is already half up when it pins, so the panel is never empty.
const CARD_START = 0.28, CARD_RISE = 0.24, CARD_STAGGER = 0.14, PIN = 0.4, DONE = 0.8;

// Same colour coding as the summit emblem: Collaboration green, Integration blue, Reimagination orange.
const PILLAR_ACCENTS = ["var(--green)", "var(--blue)", "var(--orange)"];

function PillarCard({ p, i, progress }: { p: (typeof pillars)[number]; i: number; progress: MotionValue<number> }) {
  const from = CARD_START + i * CARD_STAGGER;
  const y = useTransform(progress, [from, from + CARD_RISE], ["37vw", "0vw"]);
  return (
    <motion.article className="pillar" style={{ y, "--accent": PILLAR_ACCENTS[i] } as MotionStyle}>
      <p.Icon className="pillar-icon" size={44} strokeWidth={1.25} aria-hidden />
      <h3>{p.title}</h3>
      <p>{p.desc}</p>
      <span className="pillar-n">{p.n}</span>
    </motion.article>
  );
}

function PillarsScroller() {
  const ref = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: enterProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });
  const x = useTransform(enterProgress, p => {
    const t = trackRef.current;
    if (!t || typeof window === "undefined") return 0;
    const start = t.scrollWidth * 0.2;
    const end = Math.min(0, window.innerWidth - t.scrollWidth);
    return start + (end - start) * Math.min(1, Math.max(0, (p - PIN) / (DONE - PIN)));
  });
  const barScale = useTransform(enterProgress, [CARD_START, DONE], [0, 1]);
  const count = useTransform(enterProgress, p => String(Math.max(1, Math.min(pillars.length, Math.floor((p - CARD_START) / CARD_STAGGER) + 1))).padStart(2, "0"));
  const headOpacity = useTransform(enterProgress, [0.7, 0.85], [1, 0.25]);
  return (
    <section className="pillars-band" aria-labelledby="pillars-title">
      <div className="pillars-scroll" ref={ref}>
        <div className="pillars-sticky">
          {/* Heading lives in the pinned panel so the screen is never empty while cards rise */}
          <div className="wrap pillars-head">
            <motion.div style={{ opacity: headOpacity }}>
              <Reveal className="kicker kicker-light">Why the summit matters</Reveal>
              <SplitHeading id="pillars-title" lines={["Three ideas,", "*one agenda.*"]} />
            </motion.div>
            <Reveal className="pillars-aside" delay={0.15}>
              <p>Every NATHEALTH summit is built around three commitments that shape the conversations, the partnerships and what happens after.</p>
              <div className="pillars-progress" aria-hidden>
                <span className="pillars-count"><motion.span>{count}</motion.span> / {String(pillars.length).padStart(2, "0")}</span>
                <span className="pillars-bar"><motion.span style={{ scaleX: barScale }} /></span>
              </div>
            </Reveal>
          </div>
          <motion.div className="pillars-track" ref={trackRef} style={{ x }}>
            {pillars.map((p, i) => <PillarCard key={p.n} p={p} i={i} progress={enterProgress} />)}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export function Brand({ className = "", href = "#top" }: { className?: string; href?: string }) {
  return (
    <a className={`brand ${className}`} href={href} aria-label="NATHEALTH home">
      <span className="brand-name"><b>NAT</b><strong>HEALTH</strong><i>+</i></span>
      <small>HEALTHCARE FEDERATION OF INDIA</small>
    </a>
  );
}

// Glossy ribbon waves from the client's summit key visual (used by the /v2 hero).
export function HeroRibbons({ y }: { y: MotionValue<number> }) {
  return (
    <motion.svg className="hero-ribbons-art" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMax slice" style={{ y }} aria-hidden>
      <defs>
        <linearGradient id="rb-purple" x1="0" x2="1"><stop offset="0" stopColor="#7200b5" /><stop offset=".55" stopColor="#9b37d4" /><stop offset="1" stopColor="#c58cf2" /></linearGradient>
        <linearGradient id="rb-orange" x1="0" x2="1"><stop offset="0" stopColor="#ffb08a" /><stop offset=".5" stopColor="#f4773c" /><stop offset="1" stopColor="#ed484d" /></linearGradient>
        <linearGradient id="rb-pink" x1="0" x2="1"><stop offset="0" stopColor="#f6b6ee" /><stop offset="1" stopColor="#d84acb" /></linearGradient>
        <linearGradient id="rb-green" x1="0" x2="1"><stop offset="0" stopColor="#27ae82" /><stop offset="1" stopColor="#7fe0bd" /></linearGradient>
        <linearGradient id="rb-gloss" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff" stopOpacity=".55" /><stop offset=".5" stopColor="#fff" stopOpacity="0" /></linearGradient>
        <radialGradient id="rb-glow" cx=".8" cy=".2" r=".6"><stop offset="0" stopColor="#e9d6ff" /><stop offset="1" stopColor="#e9d6ff" stopOpacity="0" /></radialGradient>
      </defs>
      <filter id="rb-soft" x="-5%" y="-20%" width="110%" height="140%"><feGaussianBlur stdDeviation="1.5" /></filter>
      <rect width="1440" height="900" fill="url(#rb-glow)" />
      {/* right-hand ribbons sweeping up, kept below the headline */}
      <g transform="translate(0 210)" filter="url(#rb-soft)">
        <path d="M900 560 C1080 490 1240 450 1440 360 L1440 420 C1250 500 1100 550 920 610 Z" fill="url(#rb-orange)" opacity=".7" />
        <path d="M940 600 C1120 530 1270 490 1440 430 L1440 480 C1270 540 1130 590 970 640 Z" fill="url(#rb-purple)" opacity=".6" />
        <path d="M1120 540 C1250 495 1340 470 1440 450 L1440 478 C1340 500 1250 530 1140 570 Z" fill="url(#rb-green)" opacity=".6" />
      </g>
      {/* lower ribbons from the left, behind the info card */}
      <g transform="translate(0 130)" filter="url(#rb-soft)">
        <path d="M0 610 C260 560 520 700 820 690 C1080 680 1260 600 1440 560 L1440 640 C1260 680 1080 760 820 770 C520 780 260 660 0 690 Z" fill="url(#rb-purple)" opacity=".7" />
        <path d="M0 690 C300 640 560 790 880 770 C1120 755 1300 680 1440 640 L1440 685 C1300 725 1120 805 880 820 C560 840 300 715 0 745 Z" fill="url(#rb-orange)" opacity=".65" />
        <path d="M0 745 C320 705 600 835 920 820 C1160 810 1320 745 1440 715 L1440 742 C1320 778 1160 845 920 855 C600 870 320 765 0 785 Z" fill="url(#rb-pink)" opacity=".6" />
        <path d="M0 610 C260 560 520 700 820 690 C1080 680 1260 600 1440 560 L1440 595 C1260 635 1080 715 820 725 C520 735 260 605 0 645 Z" fill="url(#rb-gloss)" />
      </g>
    </motion.svg>
  );
}

export default function LandingPage({ heroVariant = "photo" }: { heroVariant?: "photo" | "ribbons" }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activePhoto, setActivePhoto] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const { scrollY } = useScroll();
  const heroScale = useTransform(scrollY, [0, 800], [1, 1.15]);
  const heroFade = useTransform(scrollY, [0, 600], [1, 0.35]);
  const ribbonY = useTransform(scrollY, [0, 800], [0, -120]);
  const ribbons = heroVariant === "ribbons";

  const movePhoto = (d: number) => setActivePhoto(c => (c + d + gallery.length) % gallery.length);
  const close = () => setMenuOpen(false);

  return (
    <MotionConfig reducedMotion="user">
      <main className={ribbons ? "v-ribbons" : undefined}>
        <header className="site-header">
          <Brand />
          <nav className={menuOpen ? "nav nav-open" : "nav"} aria-label="Primary">
            <a href="#about" onClick={close}>About</a>
            <a href="#themes" onClick={close}>Focus areas</a>
            <a href="#moments" onClick={close}>Past events</a>
            <a href="#partners" onClick={close}>Partners</a>
            <a href="#faq" onClick={close}>FAQ</a>
          </nav>
          <a className="pill pill-light header-cta" href="#contact">Register interest <ArrowUpRight size={15} /></a>
          <button className="menu-toggle" aria-label="Toggle navigation" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X /> : <Menu />}
          </button>
        </header>

        {/* Elena Voss: full-bleed image + oversized type. Prax: date/location bar under the title. */}
        <section className={ribbons ? "hero hero-light" : "hero"} id="top">
          {ribbons ? <HeroRibbons y={ribbonY} /> : (
            <>
              <motion.div className="hero-media" style={{ scale: heroScale, opacity: heroFade }}>
                <Image
                  src="/images/summit-2025/hero-hall.webp"
                  alt="Delegates and stage at the NATHEALTH Annual Arogya Bharat Summit 2025"
                  fill priority sizes="100vw" className="cover"
                />
              </motion.div>
              <div className="hero-shade" />
            </>
          )}
          <div className="hero-inner">
            <motion.span className="eyebrow" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1, delay: 0.2 }}>
              <span className="dot" /> Annual Healthcare Leadership Summit
            </motion.span>
            <h1 className="hero-title">
              {["Where healthcare", <em key="e">moves forward.</em>].map((line, i) => (
                <span className="line-mask" key={i}>
                  <motion.span className="line" initial={{ y: "110%" }} animate={{ y: "0%" }} transition={{ duration: 1.2, delay: 0.3 + i * 0.14, ease: EASE }}>
                    {line}
                  </motion.span>
                </span>
              ))}
            </h1>
            <motion.div className="hero-foot" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.75, ease: EASE }}>
              <div className="hero-meta">
                <span><CalendarDays size={16} /> Annual summit · Dates to be announced</span>
                <span><MapPin size={16} /> India</span>
              </div>
              <p className="hero-copy">A national platform for collaboration, integration and reimagining a healthier Bharat.</p>
              <div className="cta-pair">
                <a className="pill pill-accent pill-lg" href="#contact">Register interest <ArrowUpRight size={18} /></a>
                <a className="pill pill-ghost pill-lg" href="#about">Explore the summit <ArrowDown size={16} /></a>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Prax sponsor row + Vault logo strip, as a marquee */}
        <Marquee />

        <section className="about wrap" id="about">
          <Reveal className="kicker">01 — The platform</Reveal>
          <SplitHeading className="statement" lines={[
            "Healthcare transformation",
            "happens when the right",
            "people share *the same table.*"
          ]} />
          <Reveal className="about-link">
            <a className="underline-link" href="https://nathealthindia.org/about-us/" target="_blank" rel="noreferrer">Discover NATHEALTH <ArrowUpRight size={16} /></a>
          </Reveal>
        </section>

        <PillarsScroller />

        <section className="themes" id="themes">
          <div className="wrap">
            <div className="section-head">
              <div>
                <Reveal className="kicker">02 — The agenda</Reveal>
                <SplitHeading lines={["Ideas shaping", "*what comes next.*"]} />
              </div>
              <Reveal delay={0.1}><p className="section-lede">Five focus areas. One shared ambition: a healthier, more resilient Bharat.</p></Reveal>
            </div>
            <ol className="theme-list">
              {themes.map((t, i) => (
                <Reveal key={t.n} delay={i * 0.05}>
                  <li className="theme-row" style={{ "--accent": t.color } as React.CSSProperties}>
                    <span className="theme-n">{t.n}</span>
                    <h3>{t.title}</h3>
                    <span className="theme-tags">{t.tags}</span>
                    <ArrowUpRight className="theme-arrow" size={26} />
                  </li>
                </Reveal>
              ))}
            </ol>
          </div>
        </section>

        <section className="moments wrap" id="moments">
          <div className="section-head">
            <div>
              <Reveal className="kicker">03 — The experience</Reveal>
              <SplitHeading lines={["Moments that", "*move us forward.*"]} />
            </div>
            <div className="carousel-controls">
              <span className="counter">{String(activePhoto + 1).padStart(2, "0")} / {String(gallery.length).padStart(2, "0")}</span>
              <button onClick={() => movePhoto(-1)} aria-label="Previous image"><ChevronLeft /></button>
              <button onClick={() => movePhoto(1)} aria-label="Next image"><ChevronRight /></button>
            </div>
          </div>
          <div className="gallery-stage">
            <motion.div className="gallery-track" animate={{ x: `${activePhoto * -100}%` }} transition={{ duration: 0.9, ease: EASE }}>
              {gallery.map((g, i) => (
                <figure className="gallery-card" key={g.title} aria-hidden={i !== activePhoto}>
                  <div className="gallery-image"><Image src={g.image} alt={g.alt} fill sizes="(max-width: 760px) 100vw, 86vw" className="cover" /></div>
                  <figcaption><span>{g.type}</span><h3>{g.title}</h3></figcaption>
                </figure>
              ))}
            </motion.div>
          </div>
          <div className="gallery-foot">
            <span>Past summit moments</span>
            <a className="underline-link" href="https://nathealthindia.org/events/" target="_blank" rel="noreferrer">Explore event archive <ArrowUpRight size={15} /></a>
          </div>
        </section>

        <section className="speaks" id="speakers">
          <div className="wrap speaks-grid">
            <div>
              <Reveal className="kicker">04 — The voices</Reveal>
              <SplitHeading lines={["Conversations", "that create *change.*"]} />
              <Reveal delay={0.1}>
                <p className="section-lede">Hear from the people shaping healthcare through expert conversations, leadership perspectives and shared experience.</p>
                <a className="pill pill-light" href="/nathealth-speaks">Explore NATHEALTH Speaks <ArrowUpRight size={16} /></a>
              </Reveal>
            </div>
            <Reveal className="speaks-visual" delay={0.15}>
              <div className="speaks-photo"><Image src="/images/summit-2025/speaker.webp" alt="Panellist speaking at the Arogya Bharat Summit 2025" fill sizes="(max-width: 760px) 100vw, 40vw" className="cover" /></div>
              <span className="speaks-badge">NATHEALTH <b>Speaks</b></span>
            </Reveal>
          </div>
        </section>

        <section className="partners wrap" id="partners">
          <div className="section-head">
            <div>
              <Reveal className="kicker">05 — The ecosystem</Reveal>
              <SplitHeading lines={["Progress is a *partnership.*"]} />
            </div>
            <Reveal delay={0.1}><p className="section-lede">Recognising the organisations and leaders who make collective progress possible.</p></Reveal>
          </div>
          <div className="sponsor-grid">
            {sponsors.map((s, i) => (
              <Reveal key={s.name} delay={i * 0.05}>
                <div className="sponsor-card"><span>{s.tier}</span><strong>{s.name}</strong></div>
              </Reveal>
            ))}
          </div>
        </section>

        <section className="faq wrap" id="faq">
          <div className="faq-grid">
            <div>
              <Reveal className="kicker">06 — Questions</Reveal>
              <SplitHeading lines={["Good to", "*know.*"]} />
            </div>
            <div className="faq-list">
              {faqs.map((f, i) => {
                const open = openFaq === i;
                return (
                  <div className={open ? "faq-item open" : "faq-item"} key={f.q}>
                    <button aria-expanded={open} aria-controls={`faq-${i}`} onClick={() => setOpenFaq(open ? null : i)}>
                      <span>{f.q}</span><Plus className="faq-icon" size={22} />
                    </button>
                    <motion.div id={`faq-${i}`} role="region" initial={false} animate={{ height: open ? "auto" : 0, opacity: open ? 1 : 0 }} transition={{ duration: 0.5, ease: EASE }} className="faq-answer">
                      <p>{f.a}</p>
                    </motion.div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Elena Voss: dark closing CTA */}
        <section className="closing" id="contact">
          <div className="wrap">
            <Reveal className="kicker kicker-light">The next chapter starts together</Reveal>
            <SplitHeading className="closing-title" lines={["Let’s shape a", "*healthier tomorrow.*"]} />
            <Reveal delay={0.2} className="cta-pair">
              <a className="pill pill-accent pill-lg" href="https://nathealthindia.org/contact-us/" target="_blank" rel="noreferrer">Connect with NATHEALTH <ArrowUpRight size={18} /></a>
              <a className="pill pill-ghost pill-lg" href="#partners">Become a partner</a>
            </Reveal>
          </div>
          <footer className="footer wrap">
            <div className="footer-top">
              <Brand className="brand-light" />
              <p>A unified voice for the healthcare ecosystem.</p>
              <div className="socials">
                <a href="https://www.linkedin.com/company/nathealthindia/" aria-label="LinkedIn"><Linkedin /></a>
                <a href="https://www.youtube.com/@nathealthindia" aria-label="YouTube"><Youtube /></a>
                <a href="https://www.instagram.com/" aria-label="Instagram"><Instagram /></a>
              </div>
            </div>
            <div className="footer-bottom">
              <span>© {new Date().getFullYear()} NATHEALTH. All rights reserved.</span>
              <a href="#top">Back to top ↑</a>
            </div>
          </footer>
        </section>
      </main>
    </MotionConfig>
  );
}
