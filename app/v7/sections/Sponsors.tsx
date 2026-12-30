"use client";

import { Wow } from "../../v5/V5Page";
import { sponsorTiers, type Sponsor } from "../data";
import { SecTitle } from "../shared";
import "./a.css";

// Template "Brand Section": touching bordered boxes; on hover the logo drops out and a second copy falls in. One grid per tier.
// Defaults to the 12th summit's sponsors; the landing page passes the 13th summit's partners.
export function Sponsors({ tiers = sponsorTiers, sub = "12th Arogya Bharat Summit 2026", title = "Our Official Sponsors", noun = "Sponsors" }: { tiers?: { tier: string; sponsors: Sponsor[] }[]; sub?: string; title?: string; noun?: string } = {}) {
  return (
    <section className="ez-section ez-spon" id="sponsors">
      <div className="ez-container">
        <SecTitle center sub={sub} title={title} />
        {tiers.map(({ tier, sponsors }) => (
          <Wow key={tier} delay={0.3} className={`ez-spon-tier ez-spon-${tier.toLowerCase()}`}>
            <h3><span>{tier} {noun}</span></h3>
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
