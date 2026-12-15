"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Check, Clock, Lightbulb, MapPin, Mic, Phone, Play, Ticket, Users } from "lucide-react";
import {
  CountUp, days, EASE, ExperienceCta, Head, IMG, Parallax, PostCard, Pricing, REGISTER, Reveal, Shell, SpeakerGrid, Split, Sponsors, Swap, speakers, videos, watch
} from "./shared";

// Date and venue from the client's mockup; confirm before launch. The countdown reads this.
const EVENT_START = new Date("2025-02-12T09:30:00+05:30");

const benefits = [
  { Icon: Mic, title: "Leading voices", desc: "Hear directly from the people running India's hospitals, labs, medtech and policy." },
  { Icon: Lightbulb, title: "Ideas for Bharat", desc: "Practical thinking on access, quality and affordability across the health system." },
  { Icon: Users, title: "Real networking", desc: "Meet providers, industry, government and innovators in one room for two days." },
  { Icon: Ticket, title: "Inspiring keynotes", desc: "Keynotes and plenaries that set the agenda for healthcare in the year ahead." }
];

const reasons = ["Plenary & panel seating", "Curated networking breaks", "Idea-sharing roundtables", "Recognition & awards evening"];
const stats = [["11", "Annual editions"], ["2", "Days of sessions"], ["5", "Focus areas"]];

const gallery = ["hero-hall", "panel", "audience", "group", "opening-address", "panel-wide", "award", "ministry-session"];

function Countdown() {
  const [left, setLeft] = useState<number | null>(null); // null until mounted, so server and client HTML match
  useEffect(() => {
    const tick = () => setLeft(Math.max(0, EVENT_START.getTime() - Date.now()));
    tick();
    const t = setInterval(tick, 1000);
    return () => clearInterval(t);
  }, []);
  const s = Math.floor((left ?? 0) / 1000);
  const units = [[Math.floor(s / 86400), "Days"], [Math.floor(s / 3600) % 24, "Hrs"], [Math.floor(s / 60) % 60, "Mins"], [s % 60, "Secs"]] as const;
  return (
    <div className="v4-count">
      {units.map(([v, l]) => (
        <div key={l}><strong>{left === null ? "--" : String(v).padStart(2, "0")}</strong><span>{l}</span></div>
      ))}
    </div>
  );
}

export default function V4Page() {
  const [day, setDay] = useState(0);

  return (
    <Shell>
        {/* Hero */}
        <section className="v4-hero">
          <Image src={`${IMG}/hero-hall.webp`} alt="" fill priority sizes="100vw" className="v4-cover" />
          <div className="v4-hero-inner">
            <motion.p className="v4-hero-pre" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: EASE }}>11th NATHEALTH Annual</motion.p>
            <motion.h1 initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.1, ease: EASE }}>Arogya Bharat<br />Summit</motion.h1>
            <motion.div className="v4-year" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1, delay: 0.3 }}>2 0 2 5</motion.div>
            <motion.div className="v4-hero-row" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.45, ease: EASE }}>
              <div className="v4-hero-meta">
                <strong>12 – 13 Feb, 2025</strong>
                <span><MapPin size={16} /> New Delhi, India</span>
              </div>
              <a className="v4-btn v4-btn-lg" href={REGISTER} target="_blank" rel="noreferrer">Get a ticket <ArrowRight size={18} /></a>
              <a className="v4-avatars" href="#speakers">
                {["speaker", "opening-address", "award", "panel"].map(g => <Image key={g} src={`${IMG}/${g}.webp`} alt="" width={48} height={48} />)}
                <span>Speakers</span>
              </a>
            </motion.div>
          </div>
        </section>

        {/* About */}
        <section className="v4-section v4-about" id="about">
          <div className="v4-wrap v4-two">
            <Reveal className="v4-collage">
              <div className="c1"><Image src={`${IMG}/audience.webp`} alt="Delegates in the summit audience" fill sizes="30vw" className="v4-cover" /></div>
              <div className="c2"><Image src={`${IMG}/panel.webp`} alt="Panel discussion on stage" fill sizes="25vw" className="v4-cover" /></div>
              <div className="c3"><Image src={`${IMG}/opening-address.webp`} alt="Opening address at the podium" fill sizes="25vw" className="v4-cover" /></div>
              <div className="v4-badge"><strong><CountUp value="2" /></strong><span>Days of<br />ideas</span></div>
            </Reveal>
            <div>
              <Head kicker="What is the summit" title="Reasons to be part of *Arogya Bharat*" />
              <Reveal delay={0.1}>
                <p className="v4-lead">The Annual Summit is NATHEALTH&apos;s flagship gathering, where healthcare leaders, policymakers, innovators and organisations come together to shape a healthier, more inclusive Bharat.</p>
                <div className="v4-features">
                  <div><span className="v4-ic"><Users size={22} /></span><strong>Leaders from across the health ecosystem</strong></div>
                  <div><span className="v4-ic"><Mic size={22} /></span><strong>Connect with policy & industry</strong></div>
                </div>
                <div className="v4-about-cta">
                  <a className="v4-btn" href={REGISTER} target="_blank" rel="noreferrer">Book a seat <ArrowRight size={16} /></a>
                  <span className="v4-call"><span className="v4-ic sm"><Phone size={16} /></span><span><small>Get in touch</small>nathealthindia.org</span></span>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* Schedule */}
        <section className="v4-section v4-soft" id="schedule">
          <div className="v4-wrap">
            <div className="v4-head-row">
              <Head kicker="Schedule for the summit" title="Our event schedule plan" />
              <div className="v4-tabs" role="tablist">
                {days.map((d, i) => (
                  <button key={d.label} role="tab" aria-selected={day === i} className={day === i ? "on" : ""} onClick={() => setDay(i)}>
                    {d.label}<small>{d.date}</small>
                  </button>
                ))}
              </div>
            </div>
            <AnimatePresence mode="wait">
              <motion.div key={day} className="v4-sessions" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.5, ease: EASE }}>
                {days[day].sessions.map(s => (
                  <article key={s.title} className="v4-session">
                    <div className="v4-session-img"><Swap src={`${IMG}/${s.img}.webp`} sizes="(max-width: 900px) 100vw, 30vw" /><span>{days[day].date}</span></div>
                    <h3><span className="v4-uline">{s.title}</span></h3>
                    <ul>
                      <li><Ticket size={16} /> Entry: Registered delegates</li>
                      <li><Clock size={16} /> Timing: {s.time}</li>
                      <li><MapPin size={16} /> Location: New Delhi</li>
                    </ul>
                    <a className="v4-link" href={REGISTER} target="_blank" rel="noreferrer">View details <ArrowRight size={16} /></a>
                  </article>
                ))}
              </motion.div>
            </AnimatePresence>
          </div>
        </section>

        {/* Speakers */}
        <section className="v4-section" id="speakers">
          <div className="v4-wrap">
            <div className="v4-head-row">
              <Head kicker="Our speakers" title="Voices shaping *India's healthcare*" />
              <a className="v4-btn" href="/nathealth-speaks">All speakers <ArrowRight size={16} /></a>
            </div>
            <SpeakerGrid />
          </div>
        </section>

        <ExperienceCta />

        {/* Benefits */}
        <section className="v4-section">
          <div className="v4-wrap">
            <Head center kicker="Our benefits" title="What you will get" />
            <div className="v4-benefits">
              {benefits.map(({ Icon, title, desc }, i) => (
                <Reveal key={title} delay={i * 0.08} className="v4-benefit">
                  <span className="v4-ic lg"><Icon size={28} /></span>
                  <h3>{title}</h3>
                  <p>{desc}</p>
                  <a className="v4-link" href="/v4/about">Read more <ArrowRight size={16} /></a>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Reasons to attend */}
        <section className="v4-section v4-soft">
          <div className="v4-wrap v4-two">
            <Reveal className="v4-video">
              <Parallax className="v4-parallax-frame"><Image src={`${IMG}/panel-wide.webp`} alt="Summit session on stage" fill sizes="(max-width: 900px) 100vw, 50vw" className="v4-cover" /></Parallax>
              <a className="v4-video-btn" href={watch(speakers[0].id)} target="_blank" rel="noreferrer" aria-label="Watch the summit video"><Play size={26} fill="currentColor" /></a>
            </Reveal>
            <div>
              <Head kicker="Reasons to attend" title="Perspectives that turn into *action*" />
              <Reveal delay={0.1}>
                <p className="v4-lead">Every session is built around collaboration, integration and reimagination, so the ideas in the room become partnerships after it.</p>
                <ul className="v4-checks">{reasons.map(r => <li key={r}><Check size={16} /> {r}</li>)}</ul>
                <div className="v4-stats">{stats.map(([n, l]) => <div key={l}><strong><CountUp value={n} /></strong><span>{l}</span></div>)}</div>
              </Reveal>
            </div>
          </div>
        </section>

        <Pricing />

        {/* Gallery */}
        <section className="v4-gallery" id="gallery" aria-label="Summit gallery">
          {gallery.map((g, i) => (
            <motion.a key={g} href={`${IMG}/${g}.webp`} target="_blank" rel="noreferrer" initial={{ opacity: 0, scale: 0.94 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.7, delay: (i % 4) * 0.06, ease: EASE }}>
              <Image src={`${IMG}/${g}.webp`} alt="" fill sizes="25vw" className="v4-cover" />
            </motion.a>
          ))}
        </section>

        <Sponsors />

        {/* Countdown */}
        <section className="v4-countdown">
          <Image src={`${IMG}/audience.webp`} alt="" fill sizes="100vw" className="v4-cover" />
          <Reveal className="v4-wrap v4-count-inner">
            <span className="v4-kicker"><Split kind="sub" text="Countdown" /></span>
            <h2><Split kind="title" text="Countdown to the summit. *Register now*" /></h2>
            <Countdown />
          </Reveal>
        </section>

        {/* News */}
        <section className="v4-section">
          <div className="v4-wrap">
            <Head center kicker="NATHEALTH Speaks" title="Latest conversations" />
            <div className="v4-news">{videos.slice(0, 3).map((v, i) => <PostCard key={v.id} v={v} delay={i * 0.08} />)}</div>
          </div>
        </section>
    </Shell>
  );
}
