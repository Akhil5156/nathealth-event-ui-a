"use client";

import { ArrowUpRight, FileText, Quote } from "lucide-react";
import { Wow } from "../../v5/V5Page";
import { impact, leaders, quote, reports } from "../data";
import { SecTitle } from "../shared";
import "./d.css";

// "Since the 12th summit": what NATHEALTH's advocacy delivered in the year after the summit, the President's line and the reports
// these facts come from. All content is in data.ts (impact, quote, reports), quoted from NATHEALTH's own publications.
const president = leaders[0];

export function Impact() {
  return (
    <section className="ez-section ez-impact" id="impact">
      <div className="ez-container">
        <div className="ez-impact-head">
          <SecTitle sub="Since the 12th Summit" title="From Dialogue to Delivery" />
          <Wow delay={0.3}>
            <p className="ez-impact-lead">The 12th summit set the agenda around deregulation, healthcare innovation and Viksit Bharat. Since then NATHEALTH has signed a Statement of Intent with NITI Aayog on patient safety and been asked to lead a working group of the national strategy for AI in healthcare. These are the results so far.</p>
          </Wow>
        </div>

        <div className="ez-impact-grid">
          {impact.map((x, i) => (
            <Wow key={x.title} delay={0.1 * (i % 3) + 0.2} className="ez-impact-card">
              <p className="ez-impact-value">{x.value}</p>
              <h3>{x.title}</h3>
              <p className="ez-impact-desc">{x.desc}</p>
              <a className="ez-impact-src" href={x.src ? reports[x.src].href : x.srcHref} target="_blank" rel="noreferrer">
                Source: {x.src ? `${reports[x.src].title}, ${reports[x.src].date}` : x.srcLabel} <ArrowUpRight size={14} />
              </a>
            </Wow>
          ))}
        </div>

        <Wow delay={0.2} className="ez-impact-band">
          <figure className="ez-impact-quote">
            <img src={president.img} alt={president.name} />
            <blockquote>
              <Quote size={34} aria-hidden />
              <p>{quote.text}</p>
              <figcaption><strong>{quote.name}</strong><span>{quote.role}</span></figcaption>
            </blockquote>
          </figure>
          <div className="ez-impact-reports">
            <h4>Read the Reports</h4>
            <ul>
              {Object.values(reports).map((r) => (
                <li key={r.href}>
                  <a href={r.href} target="_blank" rel="noreferrer">
                    <span className="ez-impact-file"><FileText size={20} /></span>
                    <span className="ez-impact-rep"><strong>{r.title}</strong><small>{r.date} · PDF, {r.size}</small></span>
                    <ArrowUpRight size={16} className="ez-impact-go" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </Wow>
      </div>
    </section>
  );
}
