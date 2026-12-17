"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CalendarDays, Check, MapPin, Play, Plus, X } from "lucide-react";
import { Counter, InlineVideo, SUMMIT_VIDEO, Wow, useCountdown } from "../v5/V5Page";
import { SUMMIT, art, galleryPhotos, galleryTitle, lineup } from "../v7/data";
import { AboutNat } from "../v7/sections/AboutNat";
import { Faq } from "../v7/sections/Faq";
import { SpeakerCard } from "../v7/sections/SpeakerCard";
import { Sponsors } from "../v7/sections/Sponsors";
import { Stories } from "../v7/sections/Stories";
import { BrandSlider, Parallax, SecTitle, ThemeBtn, V7Frame } from "../v7/shared";
import { AGENDA_NOTE, agenda } from "./agenda";
import "./v8.css";

// The main landing page (/), in the order the user set on 2026-12-17: hero with countdown, about NATHEALTH, schedule & agenda,
// vision & mission (moved below the agenda at the user's request), speakers, sponsors, leaders' videos, media, FAQ. No contact strip above the header.
// The hero and the agenda follow Evenza's other home page (demo.awaikenthemes.com/evenza). See docs/context/nathealth-v8.md.

const START = new Date(SUMMIT.start);
const [ED, ...REST_WORDS] = SUMMIT.name.split(" "); // "13th" | " Annual Arogya Bharat Summit"
const REST = ` ${REST_WORDS.join(" ")}`;
const HERO = "/images/summit-2026/hero-hall.webp";
const HERO_M = "/images/summit-2026/hero-hall-m.webp";
const UNITS = ["Days", "Hours", "Minutes", "Seconds"];

const objectives = [
  ["Be the voice of the healthcare ecosystem", "Help shape policy and regulations", "Encourage innovation"],
  ["Support best practices and accreditation", "Help bridge the skill and capacity gap", "Foster collaboration between federations"]
];

const homeLineup = [0, 1, 4, 5, 8].map((i) => lineup[i]); // two speakers, two experts, one special invitee
const gallery = galleryPhotos.slice(0, 8);

function VideoModal({ onClose }: { onClose: () => void }) {
  useEffect(() => {
    const esc = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", esc);
    document.documentElement.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", esc); document.documentElement.style.overflow = ""; };
  }, [onClose]);
  return (
    <motion.div className="v8-modal" role="dialog" aria-modal aria-label="Annual Summit 2024 film" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} data-lenis-prevent>
      <motion.div className="v8-modal-box" initial={{ scale: 0.94 }} animate={{ scale: 1 }} exit={{ scale: 0.94 }} onClick={(e) => e.stopPropagation()}>
        <video src={SUMMIT_VIDEO} controls autoPlay playsInline />
        <button type="button" className="v8-modal-close" aria-label="Close video" onClick={onClose}><X size={22} /></button>
      </motion.div>
    </motion.div>
  );
}

function Hero() {
  const { parts } = useCountdown(START);
  const [video, setVideo] = useState(false);
  const up = (delay: number) => ({ initial: { opacity: 0, y: 40 }, animate: { opacity: 1, y: 0 }, transition: { duration: 1, delay } });
  return (
    <section className="v8-hero">
      {/* the hall at the 12th summit (2026), sent by the user on 2026-12-17; 1280px copy for phones */}
      <img className="v8-hero-bg" src={HERO} srcSet={`${HERO_M} 1280w, ${HERO} 2560w`} sizes="100vw" alt="" fetchPriority="high" />
      <div className="v8-hero-shade" aria-hidden />
      <div className="ez-hero-light" aria-hidden /><div className="ez-hero-light2" aria-hidden />
      <div className="ez-container v8-hero-inner">
        <motion.p className="v8-hero-tag" {...up(0.8)}>NATHEALTH · Healthcare Federation of India</motion.p>
        <motion.h1 {...up(1)} aria-label={SUMMIT.name}><span className="v8-ed">{ED}</span>{REST}</motion.h1>
        <motion.ul className="v8-hero-meta" {...up(1.15)}>
          <li><CalendarDays size={18} />{SUMMIT.dateLabel}</li>
          <li><MapPin size={18} />{SUMMIT.city}</li>
        </motion.ul>
        <motion.p className="v8-hero-text" {...up(1.3)}>{SUMMIT.lead}</motion.p>
        <motion.div className="v8-hero-btns" {...up(1.45)}>
          <ThemeBtn href="#agenda">Explore Agenda</ThemeBtn>
          <button type="button" className="v8-watch" onClick={() => setVideo(true)}>
            <span><Play size={18} fill="currentColor" /></span>Watch Video
          </button>
        </motion.div>
        <motion.div className="v8-hero-count" {...up(1.6)}>
          <h2 className="v8-count-title">The Summit Begins In</h2>
          <div className="v8-count" role="timer" aria-label={`Time until ${SUMMIT.dateLabel}`}>
            {parts.map(([n], i) => <div key={UNITS[i]}><strong>{String(n).padStart(2, "0")}</strong><span>{UNITS[i]}</span></div>)}
          </div>
        </motion.div>
      </div>
      <p className="v8-hero-credit">Photo: 12th Annual Arogya Bharat Summit, New Delhi, 2026</p>
      <AnimatePresence>{video && <VideoModal onClose={() => setVideo(false)} />}</AnimatePresence>
    </section>
  );
}

// Evenza (awaiken) "Our Event Schedule": day tabs in a pill, then one row per session.
function Agenda() {
  const [day, setDay] = useState(0);
  const d = agenda[day];
  return (
    <section className="ez-section v8-agenda" id="agenda">
      <div className="ez-container">
        <SecTitle center sub="Schedule & Agenda" title="Two Days of Ideas for Healthcare in India" />
        <Wow delay={0.3}><p className="v8-agenda-note">{AGENDA_NOTE}</p></Wow>
        <Wow delay={0.4}>
          <div className="v8-days" role="tablist" aria-label="Summit days">
            {agenda.map((x, i) => (
              <button key={x.day} type="button" role="tab" id={`v8-day-${i}`} aria-controls="v8-day-panel" aria-selected={i === day} className={i === day ? "active" : ""} onClick={() => setDay(i)}>
                <b>{x.day}</b><span>{x.date}</span>
              </button>
            ))}
          </div>
        </Wow>
        <motion.ul key={day} className="v8-sessions" role="tabpanel" id="v8-day-panel" aria-labelledby={`v8-day-${day}`} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45 }}>
          {d.sessions.map((x) => (
            <li key={x.title} className="v8-session">
              <span className="v8-session-img"><img src={x.img} alt="" loading="lazy" /></span>
              <div className="v8-session-time"><h3>{x.time}</h3><p>{d.date}</p></div>
              <div className="v8-session-body"><h4>{x.title}</h4><p>{x.desc}</p></div>
              <div className="v8-session-place"><span><MapPin size={22} strokeWidth={1.5} /></span><p><span>{x.place[0]}</span> <span>{x.place[1]}</span></p></div>
            </li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}

export default function V8Page() {
  return (
    <V7Frame topbar={false} className="v8">
      <Hero />
      <AboutNat />

      <Agenda />

      {/* Vision and mission */}
      <section className="ez-reasons" id="vision">
        <div className="ez-reasons-wrapper">
          <div className="ez-reasons-thumb">
            <Parallax src={art("audience")} alt="" />
            <InlineVideo src={SUMMIT_VIDEO} className="ez-video-btn" label="Play the Annual Summit 2024 video" size={20} />
            <span className="ez-film-note">Annual Summit 2024 film</span>
          </div>
          <div className="ez-reasons-content">
            <SecTitle sub="Our Vision & Mission" title="A Credible and Unified Voice for Healthcare" light />
            <Wow delay={0.3}><p className="ez-reasons-text"><b>Vision:</b> be the credible and unified voice of the healthcare ecosystem in improving access and quality of healthcare.</p></Wow>
            <Wow delay={0.4}><p className="ez-reasons-text v8-mission"><b>Mission:</b> work with every stakeholder to remove constraints of access, cost, equity and quality, and co-create solutions that deliver universal health coverage.</p></Wow>
            <Wow delay={0.5} className="ez-list-items">
              {objectives.map((col, i) => <ul key={i}>{col.map((o) => <li key={o}><span><Check size={20} strokeWidth={2.5} /></span>{o}</li>)}</ul>)}
            </Wow>
            <Wow delay={0.7} className="ez-counters">
              {[[SUMMIT.edition - 1, "Annual Summits"], [4, "Regional Chapters"], [5, "Strategic Pillars"]].map(([n, l]) => (
                <div key={l} className="ez-counter"><div className="ez-counter-ring"><h2><Counter to={n as number} /></h2></div><h5>{l}</h5></div>
              ))}
            </Wow>
          </div>
        </div>
      </section>

      {/* Speakers */}
      <section className="ez-section v8-speakers" id="speakers">
        <div className="ez-container">
          <div className="ez-title-area">
            <SecTitle sub="Summit Speakers" title="Speakers To Be Announced Soon" />
            <Wow delay={0.3}><ThemeBtn href="/v7/speakers">View The Line-Up</ThemeBtn></Wow>
          </div>
          <div className="ez-home-speakers">
            {homeLineup.map((x, i) => <SpeakerCard key={x.slug} profile={x} delay={0.15 * i} />)}
          </div>
        </div>
      </section>

      <Sponsors />

      <Stories sub="Leaders' Videos" title="Healthcare Leaders at the 12th Summit" />

      {/* Gallery, then press coverage */}
      <section className="ez-section v8-media" id="gallery">
        <div className="ez-container ez-gallery-title"><SecTitle sub="Gallery" title={galleryTitle} center /></div>
        <div className="ez-gallery">
          {gallery.map(({ src, alt }, i) => (
            <Wow key={src} delay={0.2 * ((i % 4) + 1)} className="ez-gallery-item">
              <img src={src} alt={alt} loading="lazy" />
              <span className="ez-gallery-icon"><Plus size={38} /></span>
            </Wow>
          ))}
        </div>
        <div className="ez-container v8-press">
          <h3 className="v8-press-title"><span>Our Summits in the News</span></h3>
          <BrandSlider />
        </div>
      </section>

      <Faq />
    </V7Frame>
  );
}
