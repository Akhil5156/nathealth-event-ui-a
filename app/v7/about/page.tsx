"use client";

import { Award, Facebook, Gavel, Landmark, Lightbulb, Linkedin, MapPinned, Network, Users } from "lucide-react";
import { ImgReveal, Wow } from "../../v5/V5Page";
import { art, leaders, lineup } from "../data";
import { SpeakerCard } from "../sections/SpeakerCard";
import { BrandSlider, Breadcrumb, N, SecTitle, ThemeBtn, V7Frame, social } from "../shared";

// /v7/about: the Evenza about page (evenzax/about.html), section for section, with text from nathealthindia.org
// about-us and become-a-member.
const unique = [["A Unified Apex Healthcare Body", "Represents Entire Healthcare Ecosystem"], ["Goto for Public Private Partnership", "A Decision Making Forum"]];

const milestones = [
  { year: "2012", Icon: Landmark, title: "NATHEALTH Established" },
  { year: "2025", Icon: Users, title: "One NATHEALTH Community" },
  { year: "2026", Icon: Award, title: "12th Annual Summit" }
];

const TEAM = `${N}/our-team/`;

// Photo card with the name plate; hover zooms the photo inside the frame.
const LeaderCard = ({ leader, delay }: { leader: (typeof leaders)[number]; delay: number }) => (
  <Wow delay={delay} className="ez-team-thumb">
    <img src={leader.img} alt={leader.name} />
    <ul className={`ez-team-icons ${leader.whiteIcons ? "on-dark" : ""}`}>{social.slice(0, 3).map(({ Icon, href, label }) => <li key={label}><a href={href} target="_blank" rel="noreferrer" aria-label={`NATHEALTH on ${label}`}><Icon size={15} /></a></li>)}</ul>
    <div className="ez-team-name"><h3><a href={TEAM} target="_blank" rel="noreferrer">{leader.name}</a></h3><p>{leader.role}</p><span className="ez-team-org">{leader.org}</span></div>
  </Wow>
);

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
      <Breadcrumb title="About Us" img="audience" />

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
                <ImgReveal src={art("roundtable")} alt="" />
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
      <section className="ez-section ez-join" style={{ backgroundImage: `url(${art("network")})` }}>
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
            <img src={art("podium")} alt="" />
            <div className="ez-achieve-sm"><img src={art("award")} alt="" /></div>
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

      {/* Team: leadership */}
      <section className="ez-section" id="leadership">
        <div className="ez-container">
          <div className="ez-title-area">
            <SecTitle sub="The Leadership Team" title="Leaders From Every Facet of Healthcare" />
            <Wow delay={0.3}><ThemeBtn href={TEAM}>Meet The Full Team</ThemeBtn></Wow>
          </div>
          <div className="ez-team">
            <Wow delay={0.3} className="ez-team-left">
              <div className="ez-team-image"><img src={leaders[0].img} alt={leaders[0].name} /></div>
              <div className="ez-team-content">
                <h3><a href={TEAM} target="_blank" rel="noreferrer">{leaders[0].name}</a></h3>
                <p>{leaders[0].role}</p>
                <div className="ez-team-line" />
                <span className="ez-team-org">{leaders[0].org}</span>
                <div className="ez-team-social">
                  <a href={social[0].href} target="_blank" rel="noreferrer" aria-label="NATHEALTH on Facebook"><Facebook size={16} /></a>
                  <a href={social[2].href} target="_blank" rel="noreferrer" aria-label="NATHEALTH on LinkedIn" className="color-2"><Linkedin size={16} /></a>
                </div>
              </div>
            </Wow>
            <div className="ez-team-right">{leaders.slice(1).map((l, i) => <LeaderCard key={l.name} leader={l} delay={0.4 + 0.15 * i} />)}</div>
          </div>
        </div>
      </section>

      {/* Team: the 2027 line-up */}
      <section className="ez-section ez-soft">
        <div className="ez-container">
          <SecTitle sub="Summit Speakers" title="The 2027 Line-Up Will Be Announced Soon" center />
          <div className="ez-home-speakers">
            {[0, 1, 4, 5, 8].map((n, i) => <SpeakerCard key={lineup[n].slug} profile={lineup[n]} delay={0.15 * i} />)}
          </div>
          <Wow delay={0.3} className="ez-center ez-mt-btn"><ThemeBtn href="/v7/speakers">View The Line-Up</ThemeBtn></Wow>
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
