"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Clock, MapPin } from "lucide-react";
import { days, EASE, ExperienceCta, Head, IMG, PageBanner, Pricing, REGISTER, Shell, Swap } from "../shared";

// Template event.html: day tabs over a list of event rows, then the experience CTA and pricing.
export default function EventsPage() {
  const [day, setDay] = useState(0);
  const [d, month, year] = days[day].date.split(" ");

  return (
    <Shell>
      <PageBanner title="Events" image="panel-wide" />

      <section className="v4-section">
        <div className="v4-wrap">
          <div className="v4-head-row">
            <Head kicker="Our event" title="Summit *schedule*" />
            <div className="v4-tabs" role="tablist">
              {days.map((x, i) => (
                <button key={x.label} role="tab" aria-selected={day === i} className={day === i ? "on" : ""} onClick={() => setDay(i)}>
                  {x.label}<small>{x.date}</small>
                </button>
              ))}
            </div>
          </div>
          <AnimatePresence mode="wait">
            <motion.div key={day} className="v4-rows" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.5, ease: EASE }}>
              {days[day].sessions.map((s, i) => (
                <motion.article key={s.title} className="v4-row" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: i * 0.08, ease: EASE }}>
                  <div className="v4-row-date"><strong>{d}</strong><span>{month},<br />{year}</span></div>
                  <div className="v4-row-img"><Swap src={`${IMG}/${s.img}.webp`} sizes="(max-width: 860px) 100vw, 300px" /></div>
                  <div className="v4-row-body">
                    <h3><span className="v4-uline">{s.title}</span></h3>
                    <ul>
                      <li><MapPin size={16} /> New Delhi, India</li>
                      <li><Clock size={16} /> {s.time}</li>
                    </ul>
                  </div>
                  <a className="v4-btn" href={REGISTER} target="_blank" rel="noreferrer">Register <ArrowRight size={16} /></a>
                </motion.article>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      <ExperienceCta />
      <Pricing />
    </Shell>
  );
}
