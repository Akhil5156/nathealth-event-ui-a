"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Building2, CalendarDays, Check, Clock, Facebook, Globe, HeartPulse, Linkedin, MapPin, Mic, MonitorSmartphone, Phone, Plus, Rocket, Target, Users } from "lucide-react";
import { Counter, InlineVideo, SUMMIT_VIDEO, IMG, ImgReveal, Wow } from "../v5/V5Page";
import { BrandSlider, N, NEWS_HREF, Parallax, SecTitle, ThemeBtn, V7Frame, leaders, news, secretariat, social, summits } from "./shared";

// /v7: the Evenza home page (nayonacademy.com/html/evenzax), section for section, rebuilt in our own code with NATHEALTH content.
// Content and every outbound link come from nathealthindia.org (home, about-us, etn/annual-summit-2023/2024/2025). See docs/context/nathealth-v7.md.
const themes = [
  { Icon: Building2, title: "Capacity & Infrastructure", desc: "Health sector capacity expansion and infrastructure build up, with affordable care in Tier II–IV cities." },
  { Icon: MonitorSmartphone, title: "Digital Health", desc: "Tech infrastructure, EMR/HIS, Health ID, skilling and virtual care." },
  { Icon: Rocket, title: "Innovation at Scale", desc: "Scaling healthcare delivery with innovation across the value chain." },
  { Icon: Globe, title: "Globalizing Healthcare", desc: "Medical value travel, global supply chain and a data and analytics hub." },
  { Icon: HeartPulse, title: "Aarogya Bharat", desc: "New financing models, preventive and population health, value-based care." }
];

const objectives = [
  ["Be the voice of the healthcare ecosystem", "Help shape policy and regulations", "Encourage innovation"],
  ["Support best practices and accreditation", "Help bridge the skill and capacity gap", "Foster collaboration between federations"]
];

const pillars = [
  { tag: "People", name: "To People", points: ["Healthy India", "Safe Care Saving Lives", "India as a holistic healthcare destination"] },
  { tag: "Partners", name: "To Partners", points: ["Thought Partner", "Collaborator enabling success", "Innovator"] },
  { tag: "Policy", name: "To Policy Makers", points: ["Investment/Jobs", "Economic Growth", "Solution Provider"], active: true },
  { tag: "Members", name: "To Members", points: ["A Progressive Business Environment", "A Positive Industry Brand"] }
];

const gallery = ["hero-hall", "panel-wide", "opening-address", "audience", "ministry-session", "panel", "award", "group"];

export default function V7Page() {
  const [tab, setTab] = useState(0);
  // const { done, parts } = useCountdown(EVENT_START); // countdown hidden, see below
  const s = summits[tab];

  return (
    <V7Frame>
      {/* Hero */}
      <section className="ez-hero" style={{ backgroundImage: `url(${IMG}/hero-hall.webp)` }}>
        <div className="ez-hero-light" aria-hidden /><div className="ez-hero-light2" aria-hidden />
        <div className="ez-container ez-hero-container">
          <div className="ez-hero-content">
            <motion.h2 initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.8 }}>AROGYA BHARAT</motion.h2>
            <motion.h1 initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 1.1 }}>SUMMIT</motion.h1>
            <motion.div className="ez-year-area" initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 1.3 }}>
              <h3 className="ez-hero-text" aria-label="2027"><span aria-hidden>2</span><span className="ez-zero" aria-hidden /><span aria-hidden>27</span></h3>
              <div className="ez-year-content">
                <p className="ez-upcoming"><CalendarDays size={14} /> Upcoming Summit</p>
                <h4>Coming Soon <span>Dates to be announced</span></h4>
                <h5>13th NATHEALTH Annual Arogya Bharat Summit, New Delhi</h5>
              </div>
            </motion.div>
            <motion.div className="ez-hero-bottom" initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 1.5 }}>
              <ThemeBtn className="ez-btn-white-fill">Show Interest</ThemeBtn>
              <a href="#leadership" className="ez-client-image">
                <span>{leaders.slice(0, 3).map((l) => <img key={l.name} src={l.img} alt="" />)}</span>
                <p>Our Leaders</p>
              </a>
            </motion.div>
          </div>
          <motion.div className="ez-hero-image" initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 1.2 }}>
            <img src="/images/leaders/sangita-reddy.jpg" alt="Dr. Sangita Reddy, President, NATHEALTH" />
            <div className="ez-hero-tag"><strong>Dr. Sangita Reddy</strong><span>President, NATHEALTH</span></div>
          </motion.div>
        </div>
      </section>

      {/* About */}
      <section className="ez-section" id="about">
        <div className="ez-container ez-about">
          <div className="ez-about-images">
            <Wow delay={0.3}>
              <div className="ez-about-image1"><ImgReveal src={`${IMG}/group.webp`} alt="NATHEALTH leaders on stage" from="left" /></div>
              <div className="ez-about-counters">
                <Mic size={52} strokeWidth={1.25} aria-hidden />
                <h2><Counter to={15} suffix="+" /></h2>
                <p>Iconic<br />Speakers</p>
              </div>
            </Wow>
            <Wow delay={0.5}>
              <div className="ez-about-image2"><img src={`${IMG}/award.webp`} alt="Award presentation" /></div>
              <div className="ez-about-image3"><img src={`${IMG}/panel.webp`} alt="Panel discussion" /></div>
            </Wow>
          </div>
          <div className="ez-about-content">
            <SecTitle sub="About NATHEALTH" title="A Credible And Unified Voice of the Healthcare Ecosystem" />
            <Wow delay={0.3}><p className="ez-about-text">Established in 2012, the Healthcare Federation of India (NATHEALTH) brings healthcare stakeholders together and works with policy makers toward better healthcare for all.</p></Wow>
            <Wow delay={0.5} className="ez-icon-items-area">
              <div className="ez-icon-items"><span className="ez-chip"><Target size={44} strokeWidth={1.5} /></span><h4>Improving access and quality of care</h4></div>
              <div className="ez-icon-items"><span className="ez-chip"><Users size={44} strokeWidth={1.5} /></span><h4>Working with policy makers</h4></div>
            </Wow>
            <Wow delay={0.7}><p className="ez-about-text-2">Our vision: be the credible and unified voice of the healthcare ecosystem in improving access and quality of healthcare.</p></Wow>
            <Wow delay={0.9} className="ez-about-bottom">
              <ThemeBtn href={`${N}/about-us/`}>About Us</ThemeBtn>
              <div className="ez-client-phn">
                <span className="ez-client-avatar"><span className="ez-phone-icon"><Phone size={22} fill="currentColor" /></span></span>
                <span><p>Call Us:</p><strong>000000000</strong></span>
              </div>
            </Wow>
          </div>
        </div>
      </section>

      {/* Schedule: previous summits */}
      <section className="ez-section ez-service" id="summits">
        <div className="ez-title-center-wrap">
          <SecTitle sub="Previous Events" title="Our Annual Summits So Far" center />
          <Wow delay={0.3}><p className="ez-service-lead">A cross sectorial thought leadership conclave for the Healthcare 2047 roadmap and beyond.</p></Wow>
          <ul className="ez-tabs">
            {summits.map((x, i) => (
              <Wow key={x.year} delay={0.2 * (i + 1)}><li><button type="button" className={i === tab ? "active" : ""} onClick={() => setTab(i)} aria-pressed={i === tab}>{x.year}</button></li></Wow>
            ))}
          </ul>
        </div>
        <motion.div key={s.year} className="ez-service-grid" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }}>
          {s.cards.map(([img, title], i) => (
            <Wow key={title} delay={0.1 * (i % 4)} className="ez-service-box">
              <div className="ez-service-thumb">
                {img ? <><img src={`${IMG}/${img}.webp`} alt="" /><img src={`${IMG}/${img}.webp`} alt="" /></> : <div className="ez-year-tile">{s.year}</div>}
                <span className="ez-date-item"><CalendarDays size={14} />{s.date}</span>
              </div>
              <div className="ez-service-content">
                <h3><a href={s.href} target="_blank" rel="noreferrer">{title}</a></h3>
                <ul>
                  <li><span className="ez-svc-icon"><CalendarDays size={16} /></span><p>Edition: <span>{s.year} Annual Summit</span></p></li>
                  <li><span className="ez-svc-icon"><Clock size={16} /></span><p>Timing: <span>10:00 – 16:00</span></p></li>
                  <li><span className="ez-svc-icon"><MapPin size={16} /></span><p>Location: <span>{s.venue}</span></p></li>
                </ul>
                <div className="ez-service-bottom">
                  <a href={s.href} target="_blank" rel="noreferrer" className="ez-events-btn"><span className="icon"><ArrowRight size={16} /></span><span className="text">View Details</span></a>
                  <a href="#leadership" className="ez-speakers" aria-label="Speakers">
                    <span className="ez-speakers-faces">{leaders.slice(0, 3).map((l) => <img key={l.name} src={l.img} alt="" />)}</span>
                    <span className="ez-speakers-label"><span>Sp</span>eakers</span>
                  </a>
                </div>
              </div>
            </Wow>
          ))}
        </motion.div>
      </section>

      {/* Team: leadership */}
      <section className="ez-section" id="leadership">
        <div className="ez-container">
          <div className="ez-title-area">
            <SecTitle sub="The Leadership Team" title="Leaders From Every Facet of Healthcare" />
            <Wow delay={0.3}><ThemeBtn href="/v7/experts">Meet All Experts</ThemeBtn></Wow>
          </div>
          <div className="ez-team">
            <Wow delay={0.3} className="ez-team-left">
              <div className="ez-team-image"><img src={leaders[0].img} alt="" /><img src={leaders[0].img} alt={leaders[0].name} /></div>
              <div className="ez-team-content">
                <h3><a href={`${N}/our-team/`} target="_blank" rel="noreferrer">{leaders[0].name}</a></h3>
                <p>{leaders[0].role}</p>
                <div className="ez-team-line" />
                <span className="ez-team-org">{leaders[0].org}</span>
                <div className="ez-team-social">
                  <a href={social[0].href} target="_blank" rel="noreferrer" aria-label="NATHEALTH on Facebook"><Facebook size={16} /></a>
                  <a href={social[2].href} target="_blank" rel="noreferrer" aria-label="NATHEALTH on LinkedIn" className="color-2"><Linkedin size={16} /></a>
                </div>
              </div>
            </Wow>
            <div className="ez-team-right">
              {leaders.slice(1, 3).map((l, i) => (
                <Wow key={l.name} delay={0.5 + 0.2 * i} className="ez-team-thumb">
                  <img src={l.img} alt="" /><img src={l.img} alt={l.name} />
                  <ul className="ez-team-icons">{social.slice(0, 3).map(({ Icon, href, label }) => <li key={label}><a href={href} target="_blank" rel="noreferrer" aria-label={`NATHEALTH on ${label}`}><Icon size={15} /></a></li>)}</ul>
                  <div className="ez-team-name"><h3><a href={`${N}/our-team/`} target="_blank" rel="noreferrer">{l.name}</a></h3><p>{l.role}</p></div>
                </Wow>
              ))}
            </div>
          </div>
          <div className="ez-team-more">
            {[...leaders.slice(3), ...secretariat].map((l, i) => (
              <Wow key={l.name} delay={0.2 + 0.15 * i} className="ez-team3">
                <div className="ez-team3-thumb">
                  <img src={l.img} alt="" /><img src={l.img} alt={l.name} />
                  <div className="ez-team3-social">{social.slice(0, 3).map(({ Icon, href, label }) => <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={`NATHEALTH on ${label}`}><Icon size={16} /></a>)}</div>
                </div>
                <h3><a href={`${N}/our-team/`} target="_blank" rel="noreferrer">{l.name}</a></h3>
                <p>{l.role.replace(" - NATHEALTH", "")}</p>
              </Wow>
            ))}
          </div>
        </div>
      </section>

      {/* Experience */}
      <section className="ez-section ez-experience" style={{ backgroundImage: `url(${IMG}/panel-wide.webp)` }}>
        <div className="ez-container">
          <div className="ez-experience-content">
            <SecTitle sub="Healthcare Federation of India" title="The Voice that Leads Indian Healthcare" light />
            <Wow delay={0.3}><p className="ez-experience-text">This is the time to collaborate, innovate and reimagine healthcare. NATHEALTH brings providers, medtech, diagnostics, insurance, home care, senior care, education and investors together as one unified industry voice.</p></Wow>
            <Wow delay={0.5}><ThemeBtn href={`${N}/become-a-member/`}>Become a Member</ThemeBtn></Wow>
          </div>
        </div>
      </section>

      {/* Features: key themes */}
      <section className="ez-section" id="themes">
        <div className="ez-container">
          <SecTitle sub="NATHEALTH 3.0" title="Creating the Winning Agenda" center />
          <div className="ez-feature-grid">
            {themes.map(({ Icon, title, desc }, i) => (
              <Wow key={title} delay={0.2 * (i + 1)} className="ez-feature-box">
                <div className="ez-feature-icon"><Icon size={46} strokeWidth={1.5} /></div>
                <div className="ez-feature-content">
                  <h4>{title}</h4>
                  <p>{desc}</p>
                  <a href={`${N}/key-themes/`} target="_blank" rel="noreferrer" className="ez-link-btn">Read More <Plus size={14} /></a>
                </div>
              </Wow>
            ))}
          </div>
        </div>
      </section>

      {/* Reasons: vision and mission */}
      <section className="ez-reasons">
        <div className="ez-reasons-wrapper">
          <div className="ez-reasons-thumb">
            <Parallax src={`${IMG}/hero-hall.webp`} alt="Delegates at the NATHEALTH Annual Summit" />
            <InlineVideo src={SUMMIT_VIDEO} className="ez-video-btn" label="Play the Annual Summit 2024 video" size={20} />
          </div>
          <div className="ez-reasons-content">
            <SecTitle sub="Vision and Mission" title="Navigating Challenges, Together" light />
            <Wow delay={0.3}><p className="ez-reasons-text">NATHEALTH works with every stakeholder to remove constraints of access, cost, equity and quality, and to co-create solutions that deliver universal health coverage.</p></Wow>
            <Wow delay={0.5} className="ez-list-items">
              {objectives.map((col, i) => <ul key={i}>{col.map((o) => <li key={o}><span><Check size={20} strokeWidth={2.5} /></span>{o}</li>)}</ul>)}
            </Wow>
            <Wow delay={0.7} className="ez-counters">
              {[[11, "Annual Summits"], [4, "Regional Chapters"], [5, "Key Themes"]].map(([n, l]) => (
                <div key={l} className="ez-counter"><div className="ez-counter-ring"><h2><Counter to={n as number} /></h2></div><h5>{l}</h5></div>
              ))}
            </Wow>
          </div>
        </div>
      </section>

      {/* Pricing: what NATHEALTH stands for */}
      <section className="ez-section">
        <div className="ez-container">
          <SecTitle sub="Value Proposition" title="What We Stand For" center />
          <div className="ez-pricing-grid">
            {pillars.map((p, i) => (
              <Wow key={p.name} delay={0.2 * (i + 1)} className={`ez-pricing-box${p.active ? " active" : ""}`}>
                <span className="ez-pricing-tag">{p.tag}</span>
                <div className="ez-pricing-header"><h3>{p.name}</h3><p>What NATHEALTH delivers</p></div>
                <h4>WHAT WE STAND FOR</h4>
                <ul>{p.points.map((pt) => <li key={pt}><Check size={16} />{pt}</li>)}</ul>
                <ThemeBtn href={`${N}/about-us/`}>Read More</ThemeBtn>
              </Wow>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery */}
      <div className="ez-gallery" id="gallery">
        {gallery.map((g, i) => (
          <Wow key={g} delay={0.2 * ((i % 4) + 1)} className="ez-gallery-item cursor-pointer">
            <img src={`${IMG}/${g}.webp`} alt="" />
            <span className="ez-gallery-icon"><Plus size={38} /></span>
          </Wow>
        ))}
      </div>

      {/* Brands: media coverage */}
      <section className="ez-section">
        <div className="ez-container">
          <SecTitle sub="In The News" title="Media Coverage of Our Summits" center />
          <BrandSlider />
        </div>
      </section>

      {/* Countdown: hidden until the 2027 date is announced
      <section className="ez-section ez-cta-countdown" style={{ backgroundImage: `url(${IMG}/audience.webp)` }}>
        <div className="ez-container ez-countdown-wrapper">
          <SecTitle sub="Countdown" title={done ? "The 2027 Summit Has Concluded" : "Countdown Until The Annual Summit 2027"} light />
          <Wow delay={0.3} className="ez-timer">
            {parts.map(([n, l]) => <div key={l} className="ez-timer-box"><h2>{String(n).padStart(2, "0")}<span>{l}</span></h2></div>)}
          </Wow>
        </div>
      </section>
      */}

      {/* News */}
      <section className="ez-section">
        <div className="ez-container">
          <SecTitle sub="In The News" title="NATHEALTH Press Releases" center />
          <div className="ez-news-grid">
            {news.map((n, i) => (
              <Wow key={n.title} delay={0.2 * (i + 1)} className="ez-news-box">
                <div className="ez-news-thumb">
                  <img src={n.img} alt="" loading="lazy" /><img src={n.img} alt="" loading="lazy" />
                  <div className="ez-post-date"><h4>{n.day}</h4><p>{n.mon}</p></div>
                </div>
                <div className="ez-news-content">
                  <p>{n.tag}</p>
                  <h3><a href={NEWS_HREF} target="_blank" rel="noreferrer">{n.title}</a></h3>
                  <a href={NEWS_HREF} target="_blank" rel="noreferrer" className="ez-link-btn">Read More <ArrowRight size={14} /></a>
                </div>
              </Wow>
            ))}
          </div>
        </div>
      </section>

    </V7Frame>
  );
}
