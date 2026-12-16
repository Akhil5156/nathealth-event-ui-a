"use client";

import { CalendarDays, MapPin } from "lucide-react";
import { ImgReveal, Wow } from "../../v5/V5Page";
import { art, SUMMIT } from "../data";
import { Scrub, ThemeBtn } from "../shared";
import "./b.css";

// index-2 "About Section2": introduces the upcoming summit.
export function About2() {
  return (
    <section className="ez-section ez-about2" id="summit">
      <div className="ez-container">
        <div className="ez-about2-top"><Scrub text={SUMMIT.lead} o0={0.3} x0={-7} start="92%" /></div>
        <div className="ez-about2-main">
          <Wow delay={0.3} className="ez-about2-first">
            <Scrub as="h6" text="Upcoming Annual Summit" o0={0} x0={7} start="90%" className="ez-sub" />
            <svg className="ez-about2-star" viewBox="0 0 210 210" aria-hidden>
              <clipPath id="ez-star">{[0, 45, 90, 135].map((a) => <rect key={a} y="84" width="210" height="42" rx="5" transform={`rotate(${a} 105 105)`} />)}</clipPath>
              <image href={art("podium")} x="-63" y="0" width="336" height="210" preserveAspectRatio="xMidYMid slice" clipPath="url(#ez-star)" />
            </svg>
          </Wow>
          <Wow delay={0.5} className="ez-about2-middle">
            <p className="ez-about2-number">{SUMMIT.edition}<span>TH EDITION · {SUMMIT.start.slice(0, 4)}</span></p>
            <div className="ez-about2-faces">
              <span>{[0, 1, 2].map((n) => <img key={n} src={art("person")} alt="" loading="lazy" />)}</span>
              <h3>Speakers and special invitees to be announced</h3>
            </div>
          </Wow>
          <div className="ez-about2-last">
            <div className="ez-about2-img">
              <ImgReveal src={art("panel")} alt="" />
              <div className="ez-about2-notch"><ThemeBtn>Show Interest</ThemeBtn></div>
            </div>
            <Wow delay={0.3}>
              <p>{SUMMIT.description}</p>
              <ul className="ez-about2-meta">
                <li><CalendarDays size={18} /><span><b>{SUMMIT.dateLabel}</b> {!SUMMIT.confirmed && `(${SUMMIT.dateNote})`}</span></li>
                <li><MapPin size={18} /><b>{SUMMIT.city}</b></li>
              </ul>
            </Wow>
          </div>
        </div>
      </div>
    </section>
  );
}
