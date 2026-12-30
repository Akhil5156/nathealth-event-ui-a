"use client";

import { useState } from "react";
import { Headset, Minus, Plus } from "lucide-react";
import { ImgReveal, Wow } from "../../v5/V5Page";
import { art, faqs } from "../data";
import { SecTitle } from "../shared";
import "./b.css";

const MAIL = "secretariat@nathealth.co.in";
const jsonLd = JSON.stringify({ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map(({ q, a }) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) });

// index-2 "Faq Section2": one answer open at a time, a second click closes it.
export function Faq({ img }: { img?: string } = {}) {
  const [open, setOpen] = useState(0);
  return (
    <section className="ez-section" id="faq">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />
      <div className="ez-container ez-faq2">
        <div className="ez-faq2-left">
          <SecTitle sub="Frequently Asked Questions" title="Have a Question? Find the Answer Below" />
          <div className="ez-faq2-list">
            {faqs.map(({ q, a }, i) => {
              const on = open === i;
              return (
                <Wow key={q} delay={0.2 * i} className="ez-faq2-item">
                  <h3><button type="button" id={`faq-q${i}`} aria-expanded={on} aria-controls={`faq-a${i}`} onClick={() => setOpen(on ? -1 : i)}>
                    {q}<span className="ez-faq2-icon">{on ? <Minus size={18} strokeWidth={2.5} /> : <Plus size={18} strokeWidth={2.5} />}</span>
                  </button></h3>
                  <div id={`faq-a${i}`} role="region" aria-labelledby={`faq-q${i}`} className={`ez-faq2-answer${on ? " open" : ""}`}><div><p>{a}</p></div></div>
                </Wow>
              );
            })}
          </div>
        </div>
        <div className="ez-faq2-thumb">
          <ImgReveal src={img ?? art("roundtable")} alt="" />
          <svg className="ez-faq2-wave" viewBox="0 0 513 176" preserveAspectRatio="none" aria-hidden>
            <defs><linearGradient id="ez-wave" x1="0" y1="1" x2="1" y2="0"><stop stopColor="#1E3A8A" /><stop offset=".6" stopColor="#2563EB" /></linearGradient></defs>
            <path fill="url(#ez-wave)" opacity=".88" d="M0 6C70 -8 150 8 220 42C310 86 410 130 513 140V176H0Z" />
            <path fill="#fff" opacity=".3" d="M0 80C70 58 150 78 216 160C150 102 70 84 0 94Z" />
          </svg>
          <Wow delay={0.3} className="ez-faq2-support">
            <Headset size={44} strokeWidth={1.5} />
            <h3>Ask Us</h3>
            <a href={`mailto:${MAIL}`}>{MAIL}</a>
          </Wow>
        </div>
      </div>
    </section>
  );
}
