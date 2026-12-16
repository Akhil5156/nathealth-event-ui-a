"use client";

import { Award, Gavel, Landmark, Lightbulb, MapPinned, Network, Users } from "lucide-react";
import { IMG, ImgReveal, Wow } from "../../v5/V5Page";
import { BrandSlider, Breadcrumb, N, SecTitle, ThemeBtn, V7Frame, leaders, social } from "../shared";

// /v7/about: the Evenza about page (evenzax/about.html), section for section, with text from nathealthindia.org
// about-us, become-a-member and our-team.
const unique = [["A Unified Apex Healthcare Body", "Represents Entire Healthcare Ecosystem"], ["Goto for Public Private Partnership", "A Decision Making Forum"]];

const milestones = [
  { year: "2012", Icon: Landmark, title: "NATHEALTH Established" },
  { year: "2023", Icon: MapPinned, title: "Regional Roadshows" },
  { year: "2025", Icon: Award, title: "11th Annual Summit" }
];

// "Why Join?" on nathealthindia.org/become-a-member/
const whyJoin = [
  { Icon: Gavel, title: "Make an Impact on Regulations", desc: "Engage with Government to shape industry policies and the healthcare agenda." },
  { Icon: MapPinned, title: "Strategise Regional Issues", desc: "Work on regional healthcare issues through NATHEALTH's chapters and roundtables." },
  { Icon: Lightbulb, title: "Channelize Innovations", desc: "Encourage innovation and help develop and optimize healthcare infrastructure." },
  { Icon: Network, title: "Skilling and Scaling Up", desc: "Help bridge the skill and capacity gap and boost integration of the supply chain." }
];

export default function AboutPage() {
  return (
    <V7Frame inner>
      <Breadcrumb title="About Us" />

      {/* About creativity: the NATHEALTH story */}
      <section className="ez-section">
        <div className="ez-container ez-creativity">
          <div className="ez-creativity-left">
            <SecTitle sub="Our Story" title="How Healthcare Stakeholders Came Together as One Voice" />
            <Wow delay={0.2}><p className="ez-creativity-text">A credible and unified voice of the healthcare ecosystem, working to improve access and quality of healthcare in India.</p></Wow>
            <Wow delay={0.4}><p className="ez-mt">Established in 2012, NATHEALTH brings together healthcare stakeholders in India and works along with policy makers. Our role is to unify industry actors, own key issues, forge partnerships and engage with Government to shape industry policies.</p></Wow>
            <Wow delay={0.6}><ThemeBtn href={`${N}/become-a-member/`} className="ez-mt-btn">Become a Member</ThemeBtn></Wow>
            <div className="ez-dot-list">
              {unique.map((col, i) => <Wow key={i} delay={0.2 * (i + 1)}><ul>{col.map((u) => <li key={u}>{u}</li>)}</ul></Wow>)}
            </div>
          </div>
          <div className="ez-creativity-right">
            <Wow delay={0.2}>
              <div className="ez-creativity-thumb">
                <ImgReveal src={`${IMG}/group.webp`} alt="NATHEALTH leaders on stage" />
                <div className="ez-est-badge"><h2>2012</h2><p>Established</p></div>
              </div>
            </Wow>
            <Wow delay={0.4}><p className="ez-mt">Our members span hospitals, labs and diagnostics, home care, senior care, suppliers, investors, tech companies, academia and not for profit organisations.</p></Wow>
          </div>
        </div>
      </section>

      {/* Feature award: milestones */}
      <section className="ez-section ez-pt-0">
        <div className="ez-container ez-award">
          {milestones.map(({ year, Icon, title }, i) => (
            <div key={year} className="ez-award-cell">
              {i > 0 && <div className="ez-award-line" aria-hidden />}
              <Wow delay={0.3 + 0.2 * i} className="ez-award-wrap">
                <div className="ez-award-number">{year}</div>
                <div className="ez-award-item"><span className="ez-award-icon"><Icon size={56} strokeWidth={1.25} /></span><h3>{title}</h3></div>
              </Wow>
            </div>
          ))}
        </div>
      </section>

      {/* Join event: why join NATHEALTH */}
      <section className="ez-section ez-join" style={{ backgroundImage: `url(${IMG}/audience.webp)` }}>
        <div className="ez-container">
          <SecTitle sub="Join NATHEALTH" title="Why You Should Join Our Federation" center light />
          <Wow delay={0.2}><p className="ez-join-lead">Shaping India&apos;s health system by owning and influencing strategic healthcare agenda and being at epicentre of health ecosystem.</p></Wow>
          <div className="ez-join-grid">
            {whyJoin.map(({ Icon, title, desc }, i) => (
              <Wow key={title} delay={0.2 * (i + 1)} className="ez-join-box">
                <span className="ez-join-icon"><Icon size={30} strokeWidth={1.5} /></span>
                <h3>{title}</h3>
                <p>{desc}</p>
              </Wow>
            ))}
          </div>
        </div>
      </section>

      {/* Achieve success: vision and value proposition */}
      <section className="ez-section">
        <div className="ez-container ez-achieve">
          <Wow delay={0.2} className="ez-achieve-thumb">
            <img src={`${IMG}/opening-address.webp`} alt="Opening address at the NATHEALTH Annual Summit" />
            <div className="ez-achieve-sm"><img src={`${IMG}/award.webp`} alt="" /></div>
          </Wow>
          <div className="ez-achieve-content">
            <SecTitle sub="Vision and Mission" title="Navigating Challenges, Together" />
            <Wow delay={0.2}><p className="ez-creativity-text">Be the voice of the healthcare ecosystem, recommend action points to Government on important areas for the industry, and enable the environment to fund long term growth.</p></Wow>
            <div className="ez-achieve-list">
              <Wow delay={0.4} className="ez-achieve-item"><span className="ez-achieve-icon"><Users size={44} strokeWidth={1.25} /></span><div><h5>To People</h5><p>A healthy India, safe care saving lives, and India as a holistic healthcare destination.</p></div></Wow>
              <Wow delay={0.6} className="ez-achieve-item"><span className="ez-achieve-icon"><Landmark size={44} strokeWidth={1.25} /></span><div><h5>To Policy Makers</h5><p>Investment and jobs, economic growth, and a solution provider for the healthcare system.</p></div></Wow>
            </div>
            <Wow delay={0.8}><h3 className="ez-achieve-quote">We provide quality platforms to smaller and medium healthcare providers.</h3></Wow>
            <Wow delay={0.9}><ThemeBtn className="ez-mt-btn">Show Interest</ThemeBtn></Wow>
          </div>
        </div>
      </section>

      {/* Team: office bearers */}
      <section className="ez-section ez-soft">
        <div className="ez-container">
          <SecTitle sub="Office Bearers" title="Meet the NATHEALTH Leadership" center />
          <div className="ez-team3-grid">
            {leaders.map((l, i) => (
              <Wow key={l.name} delay={0.2 * (i + 1)} className="ez-team3">
                <div className="ez-team3-thumb">
                  <img src={l.img} alt="" /><img src={l.img} alt={l.name} />
                  <div className="ez-team3-social">{social.slice(0, 3).map(({ Icon, href, label }) => <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={`NATHEALTH on ${label}`}><Icon size={16} /></a>)}</div>
                </div>
                <h3><a href={`${N}/our-team/`} target="_blank" rel="noreferrer">{l.name}</a></h3>
                <p>{l.role.replace(" - NATHEALTH", "")}</p>
                <span>{l.org}</span>
              </Wow>
            ))}
          </div>
          <Wow delay={0.3} className="ez-center"><ThemeBtn href={`${N}/our-team/`}>View Full Team</ThemeBtn></Wow>
        </div>
      </section>

      {/* Brands: media coverage */}
      <section className="ez-section">
        <div className="ez-container">
          <SecTitle sub="In The News" title="Media Coverage of Our Summits" center />
          <BrandSlider />
        </div>
      </section>
    </V7Frame>
  );
}
