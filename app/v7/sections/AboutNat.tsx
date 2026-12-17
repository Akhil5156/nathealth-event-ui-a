"use client";

import { Mic, Phone, Target, Users } from "lucide-react";
import { Counter, ImgReveal, Wow } from "../../v5/V5Page";
import { SUMMIT, art } from "../data";
import { SecTitle, ThemeBtn } from "../shared";

// Template "About" section: NATHEALTH in brief, beside a three-picture collage. Used on /v7 and, below the hero, on the main page (/).
export function AboutNat() {
  return (
    <section className="ez-section" id="about">
      <div className="ez-container ez-about">
        <div className="ez-about-images">
          <Wow delay={0.3}>
            <div className="ez-about-image1"><ImgReveal src={art("podium")} alt="" from="left" /></div>
            <div className="ez-about-counters">
              <Mic size={52} strokeWidth={1.25} aria-hidden />
              <h2><Counter to={SUMMIT.edition - 1} /></h2>
              <p>Annual Summits<br />Held</p>
            </div>
          </Wow>
          <Wow delay={0.5}>
            <div className="ez-about-image2"><img src={art("award")} alt="" /></div>
            <div className="ez-about-image3"><img src={art("panel")} alt="" /></div>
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
            <ThemeBtn href="/v7/about">About Us</ThemeBtn>
            <div className="ez-client-phn">
              <span className="ez-client-avatar"><span className="ez-phone-icon"><Phone size={22} fill="currentColor" /></span></span>
              <span><p>Call Us:</p><strong>000000000</strong></span>
            </div>
          </Wow>
        </div>
      </div>
    </section>
  );
}
