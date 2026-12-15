"use client";

import { Wow } from "../../v5/V5Page";
import { Breadcrumb, N, SecTitle, ThemeBtn, V7Frame, leaders, secretariat, social } from "../shared";

// /v7/experts: the leadership team and secretariat from nathealthindia.org/our-team/.
export default function ExpertsPage() {
  const people = [...leaders, ...secretariat.map((s) => ({ ...s, org: "" }))];
  return (
    <V7Frame inner>
      <Breadcrumb title="Experts" img="speaker" />

      <section className="ez-section">
        <div className="ez-container">
          <div className="ez-center"><SecTitle sub="The Leadership Team" title="Leaders From Every Facet of Healthcare" /></div>
          <div className="ez-team3-grid ez-experts-grid">
            {people.map((l, i) => (
              <Wow key={l.name} delay={0.1 * (i + 1)} className="ez-team3">
                <div className="ez-team3-thumb">
                  <img src={l.img} alt="" /><img src={l.img} alt={l.name} />
                  <div className="ez-team3-social">{social.slice(0, 3).map(({ Icon, href, label }) => <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={`NATHEALTH on ${label}`}><Icon size={16} /></a>)}</div>
                </div>
                <h3><a href={`${N}/our-team/`} target="_blank" rel="noreferrer">{l.name}</a></h3>
                <p>{l.role.replace(" - NATHEALTH", "")}</p>
                {l.org && <span>{l.org}</span>}
              </Wow>
            ))}
          </div>

          <Wow delay={0.3} className="ez-center ez-mt"><ThemeBtn href={`${N}/our-team/`}>View Full Team</ThemeBtn></Wow>
        </div>
      </section>
    </V7Frame>
  );
}
