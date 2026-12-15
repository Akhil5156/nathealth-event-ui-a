"use client";

import Image from "next/image";
import { ArrowRight, Award, Check, Handshake, Lightbulb, Mic, MessagesSquare, Users } from "lucide-react";
import { CountUp, Head, IMG, PageBanner, REGISTER, Reveal, Shell, SpeakerGrid, Sponsors } from "../shared";

// Template about.html: journey, milestones, why join, achieve success, speakers + sponsors.
const milestones = [
  { n: "11", label: "Annual Arogya Bharat Summits, the latest in 2025" },
  { n: "4", label: "Regional roadshows in 2023: Trivandrum, Kochi, Chandigarh, Chennai" },
  { n: "5", label: "Healthcare leaders featured on NATHEALTH Speaks" }
];

const join = [
  { Icon: Mic, title: "Experienced speakers", desc: "Leaders who run hospitals, labs, medtech companies and public health programmes." },
  { Icon: Users, title: "Live panel sessions", desc: "Focused panels on delivery, digital health, resilience and inclusive care." },
  { Icon: MessagesSquare, title: "Open Q&A with policy", desc: "Direct conversations between industry and the people shaping health policy." },
  { Icon: Award, title: "Recognition & awards", desc: "Celebrating the organisations moving Indian healthcare forward." }
];

export default function AboutPage() {
  return (
    <Shell>
      <PageBanner title="About Us" image="audience" />

      {/* Journey */}
      <section className="v4-section">
        <div className="v4-wrap v4-two">
          <Reveal className="v4-journey-img">
            <Image src={`${IMG}/opening-address.webp`} alt="Opening address at the summit podium" fill sizes="(max-width: 900px) 100vw, 50vw" className="v4-cover" />
            <div className="v4-badge"><strong><CountUp value="11th" /></strong><span>Annual<br />summit</span></div>
          </Reveal>
          <div>
            <Head kicker="Our journey" title="How *collaboration* became a national platform" />
            <Reveal delay={0.1}>
              <p className="v4-lead">NATHEALTH, the Healthcare Federation of India, brings providers, medtech, diagnostics, insurers and innovators together with policymakers, so the whole system can work toward quality care that every Indian can reach.</p>
              <ul className="v4-checks one">
                <li><Check size={16} /> Leaders from every part of healthcare</li>
                <li><Check size={16} /> Conversations that feed into policy</li>
                <li><Check size={16} /> Partnerships that outlast the summit</li>
              </ul>
              <a className="v4-btn" href={REGISTER} target="_blank" rel="noreferrer">Join the summit <ArrowRight size={16} /></a>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Milestones */}
      <section className="v4-section pt-0">
        <div className="v4-wrap v4-milestones">
          {milestones.map((m, i) => (
            <Reveal key={m.label} delay={i * 0.08} className="v4-milestone">
              <strong><CountUp value={m.n} /></strong>
              <p>{m.label}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Why join */}
      <section className="v4-section v4-soft">
        <div className="v4-wrap">
          <div className="v4-head-row">
            <Head kicker="Join the event" title="Why you should *join* the summit" />
            <p className="v4-lead v4-head-aside">Two days built around collaboration, integration and reimagination for a healthier Bharat.</p>
          </div>
          <div className="v4-benefits">
            {join.map(({ Icon, title, desc }, i) => (
              <Reveal key={title} delay={i * 0.08} className="v4-benefit">
                <span className="v4-ic lg"><Icon size={28} /></span>
                <h3>{title}</h3>
                <p>{desc}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Achieve success */}
      <section className="v4-section">
        <div className="v4-wrap v4-two">
          <div>
            <Head kicker="Why it matters" title="The healthcare summit with the most *impact*" />
            <Reveal delay={0.1}>
              <p className="v4-lead">Ideas only matter when they turn into action. The summit gives the health ecosystem one room to agree on priorities and start working on them together.</p>
              <div className="v4-features">
                <div><span className="v4-ic"><Lightbulb size={22} /></span><strong>Exclusive keynotes</strong></div>
                <div><span className="v4-ic"><Handshake size={22} /></span><strong>Industry roundtables</strong></div>
              </div>
              <a className="v4-btn" href={REGISTER} target="_blank" rel="noreferrer">Book a seat <ArrowRight size={16} /></a>
            </Reveal>
          </div>
          <Reveal className="v4-duo">
            <div><Image src={`${IMG}/panel.webp`} alt="Panel discussion on stage" fill sizes="(max-width: 900px) 50vw, 25vw" className="v4-cover" /></div>
            <div><Image src={`${IMG}/award.webp`} alt="Recognition presented on stage" fill sizes="(max-width: 900px) 50vw, 25vw" className="v4-cover" /></div>
          </Reveal>
        </div>
      </section>

      <section className="v4-section v4-soft">
        <div className="v4-wrap">
          <Head center kicker="Our speakers" title="Meet our *summit* speakers" />
          <SpeakerGrid />
        </div>
      </section>

      <Sponsors />
    </Shell>
  );
}
