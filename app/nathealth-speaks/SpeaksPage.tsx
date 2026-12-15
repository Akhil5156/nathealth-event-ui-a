"use client";

import Image from "next/image";
import Link from "next/link";
import { MotionConfig } from "framer-motion";
import { ArrowLeft, ArrowUpRight, Play } from "lucide-react";
import { Brand, Reveal, SplitHeading } from "../LandingPage";

// Content mirrors https://nathealthindia.org/nathealth-speaks/ (Dec 2026). Videos open on YouTube.
type Video = { id: string; title: string; meta?: string };

const leadership: Video[] = [
  { id: "YpWfkBJ-yUg", title: "Dr. Prathap C Reddy", meta: "Founder & Chairman, Apollo Hospitals; Founding President, NATHEALTH" },
  { id: "ZP3P4yrf89Q", title: "Dr. Girdhar Gyani", meta: "Director General, AHPI" },
  { id: "DApfyl2O5oA", title: "Dr. Alok Roy", meta: "Chairman, Medica Group of Hospitals" },
  { id: "yZM53YNUsVc", title: "Isabel Nieto Alvarez", meta: "Sr. Key Expert, Improving Patient Experience, Siemens Healthineers" },
  { id: "xFAcEP3YgIw", title: "Dr. Om Manchanda", meta: "Managing Director, Dr. Lal PathLabs" }
];

const series: { id: string; kicker: string; lines: string[]; videos: Video[] }[] = [
  {
    id: "expert-series", kicker: "Expert Speak Series", lines: ["Expert *perspectives.*"],
    videos: [
      { id: "9Zu1dQUxdUA", title: "Antimicrobial Resistance" },
      { id: "3xeK-5jrPhg", title: "Digital Personal Data Protection Act 2023" }
    ]
  },
  {
    id: "roadshow-series", kicker: "Roadshow 2023 Series", lines: ["On the road *across India.*"],
    videos: [
      { id: "N2z6J14RAgY", title: "Southern Region Roadshow, Trivandrum" },
      { id: "dVaznIQ6lWo", title: "Southern Region Roadshow, Kochi" },
      { id: "A_zLn88NaRA", title: "Northern Region Roadshow, Chandigarh" },
      { id: "AKa2IF_nWGY", title: "Southern Regional Roadshow, Chennai" }
    ]
  },
  {
    id: "abdm-series", kicker: "Ayushman Bharat Digital Mission", lines: ["Building *digital health.*"],
    videos: [{ id: "pDz2DLMYyAk", title: "Ayushman Bharat Digital Mission Series" }]
  }
];

const news = [
  { title: "Opinion pieces & articles", desc: "Views from NATHEALTH leadership and members, published in the media.", href: "https://nathealthindia.org/in-the-news/opinion-pieces/" },
  { title: "Press releases", desc: "Official announcements and statements from NATHEALTH.", href: "https://nathealthindia.org/in-the-news/press-releases/" },
  { title: "NATHEALTH in industry", desc: "Where NATHEALTH shows up across the healthcare ecosystem.", href: "https://nathealthindia.org/in-the-news/nathealth-in-industry/" }
];

const subnav = [
  ["Leadership", "#leadership-series"], ["Expert series", "#expert-series"], ["Roadshows", "#roadshow-series"],
  ["ABDM", "#abdm-series"], ["In the news", "#in-the-news"]
];

const yt = (id: string) => `https://www.youtube.com/watch?v=${id}`;

function VideoCard({ v, delay = 0, dark = false }: { v: Video; delay?: number; dark?: boolean }) {
  return (
    <Reveal delay={delay}>
      <a className={dark ? "video-card video-card-dark" : "video-card"} href={yt(v.id)} target="_blank" rel="noreferrer">
        <span className="video-thumb">
          <Image src={`https://i.ytimg.com/vi/${v.id}/hqdefault.jpg`} alt="" fill sizes="(max-width: 760px) 100vw, 33vw" className="cover" />
          <span className="video-play" aria-hidden><Play size={20} fill="currentColor" /></span>
        </span>
        <span className="video-text">
          <strong>{v.title}</strong>
          {v.meta && <span>{v.meta}</span>}
          <em className="video-cta">Watch on YouTube <ArrowUpRight size={14} /></em>
        </span>
      </a>
    </Reveal>
  );
}

export default function SpeaksPage() {
  return (
    <MotionConfig reducedMotion="user">
      <main className="speaks-page" id="top">
        <header className="site-header speaks-header">
          <Brand href="/" />
          <Link className="nav-back" href="/"><ArrowLeft size={16} /> Summit home</Link>
          <a className="pill pill-dark" href="https://www.youtube.com/@nathealthindia" target="_blank" rel="noreferrer">YouTube channel <ArrowUpRight size={15} /></a>
        </header>

        <section className="speaks-hero wrap">
          <Reveal className="kicker">NATHEALTH Speaks</Reveal>
          <h1 className="visually-hidden">NATHEALTH Speaks</h1>
          <SplitHeading className="speaks-title" lines={["A unified voice", "for *Indian healthcare.*"]} />
          <Reveal delay={0.15}>
            <p className="speaks-intro">
              NATHEALTH works to be a credible, unified voice for better access to and quality of healthcare in India,
              engaging Government on policy and building thought leadership across the sector. Here you’ll find
              conversations with healthcare leaders, the Expert Series, regional roadshows, and NATHEALTH’s opinion pieces and press.
            </p>
          </Reveal>
          <nav className="speaks-subnav" aria-label="NATHEALTH Speaks sections">
            {subnav.map(([label, href]) => <a key={href} href={href}>{label}</a>)}
          </nav>
        </section>

        {/* Leadership series: dark Vault-style band with orange-bar cards */}
        <section className="speaks-leaders" id="leadership-series">
          <div className="wrap">
            <div className="section-head">
              <div>
                <Reveal className="kicker kicker-light">Healthcare Leadership Reach Out Series</Reveal>
                <SplitHeading lines={["Conversations with", "*the people leading it.*"]} />
              </div>
              <Reveal delay={0.1}><p className="section-lede">Leaders from hospitals, diagnostics, industry and associations on where Indian healthcare goes next.</p></Reveal>
            </div>
            <div className="video-grid">
              {leadership.map((v, i) => <VideoCard key={v.id} v={v} delay={i * 0.06} dark />)}
            </div>
          </div>
        </section>

        {series.map(s => (
          <section className="speaks-series wrap" id={s.id} key={s.id}>
            <div className="section-head">
              <div>
                <Reveal className="kicker">{s.kicker}</Reveal>
                <SplitHeading lines={s.lines} />
              </div>
              <Reveal delay={0.1}><span className="series-count">{String(s.videos.length).padStart(2, "0")} {s.videos.length === 1 ? "video" : "videos"}</span></Reveal>
            </div>
            <div className="video-grid">
              {s.videos.map((v, i) => <VideoCard key={v.id} v={v} delay={i * 0.06} />)}
            </div>
          </section>
        ))}

        <section className="speaks-news wrap" id="in-the-news">
          <div className="section-head">
            <div>
              <Reveal className="kicker">In the news</Reveal>
              <SplitHeading lines={["Read what we’re *saying.*"]} />
            </div>
          </div>
          <div className="news-list">
            {news.map((n, i) => (
              <Reveal key={n.href} delay={i * 0.06}>
                <a className="news-row" href={n.href} target="_blank" rel="noreferrer">
                  <span className="theme-n">0{i + 1}</span>
                  <strong>{n.title}</strong>
                  <span>{n.desc}</span>
                  <ArrowUpRight className="theme-arrow" size={26} />
                </a>
              </Reveal>
            ))}
          </div>
        </section>

        <section className="closing">
          <div className="wrap">
            <Reveal className="kicker kicker-light">Become a member</Reveal>
            <SplitHeading className="closing-title" lines={["Add your voice", "to *the conversation.*"]} />
            <Reveal delay={0.2} className="cta-pair">
              <a className="pill pill-accent pill-lg" href="https://nathealthindia.org/contact-us/" target="_blank" rel="noreferrer">Let’s get started <ArrowUpRight size={18} /></a>
              <Link className="pill pill-ghost pill-lg" href="/">Back to the summit</Link>
            </Reveal>
          </div>
          <footer className="footer wrap">
            <div className="footer-bottom">
              <span>© {new Date().getFullYear()} Healthcare Federation of India. All rights reserved.</span>
              <a href="#top">Back to top ↑</a>
            </div>
          </footer>
        </section>
      </main>
    </MotionConfig>
  );
}
