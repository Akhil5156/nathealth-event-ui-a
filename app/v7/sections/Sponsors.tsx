"use client";

import { Wow } from "../../v5/V5Page";
import { sponsorTiers } from "../data";
import { SecTitle } from "../shared";
import "./a.css";

// Template "Brand Section": touching bordered boxes; on hover the logo drops out and a second copy falls in. One grid per tier.
export function Sponsors() {
  return (
    <section className="ez-section ez-spon" id="sponsors">
      <div className="ez-container">
        <SecTitle center sub="12th Arogya Bharat Summit 2026" title="Our Official Sponsors" />
        {sponsorTiers.map(({ tier, sponsors }) => (
          <Wow key={tier} delay={0.3} className={`ez-spon-tier ez-spon-${tier.toLowerCase()}`}>
            <h3><span>{tier} Sponsors</span></h3>
            <ul>
              {sponsors.map((s) => (
                <li key={s.name}>
                  <img src={s.logo} alt={s.name} width={750} height={313} loading="lazy" />
                  <img src={s.logo} alt="" width={750} height={313} loading="lazy" />
                </li>
              ))}
            </ul>
          </Wow>
        ))}
      </div>
    </section>
  );
}
