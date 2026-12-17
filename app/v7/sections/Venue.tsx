"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { CalendarDays, Check, Clock, MapPin, Ticket } from "lucide-react";
import { Wow, ext } from "../../v5/V5Page";
import { INTEREST, SUMMIT, art, summits } from "../data";
import { SecTitle, ThemeBtn } from "../shared";
import "./a.css";

// No day-by-day 2027 agenda exists yet, so the template's four day tabs are the four latest editions.
const PICTURES = [art("stage"), art("panel"), art("podium"), art("audience")];
const NOTE = SUMMIT.confirmed ? "" : SUMMIT.dateNote;

const editions = [
  { year: SUMMIT.start.slice(0, 4), edition: `${SUMMIT.edition}th`, tab: SUMMIT.start.slice(0, 4), name: SUMMIT.name, date: SUMMIT.dateLabel, dateSub: NOTE || SUMMIT.timeLabel, note: NOTE,
    time: SUMMIT.timeLabel, place: SUMMIT.city, placeSub: SUMMIT.venueLabel, location: `${SUMMIT.city} (${SUMMIT.venueLabel})`, text: [SUMMIT.lead, SUMMIT.description], cards: [] as string[], href: INTEREST, cta: "Show Interest" },
  ...summits.slice(0, 3).map((s) => {
    const [place, ...city] = s.venue.split(", ");
    return { year: s.year, edition: s.edition, tab: s.date, name: `${s.edition} Annual Arogya Bharat Summit`, date: s.date, dateSub: s.time, note: "",
      time: s.time, place, placeSub: city.join(", "), location: s.venue, text: [s.theme], cards: s.cards, href: s.href, cta: "View Edition" };
  })
];

export function Venue() {
  const [tab, setTab] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const e = editions[tab];
  const img = PICTURES[tab];

  const onKey = (k: React.KeyboardEvent) => {
    const last = editions.length - 1;
    const to = { ArrowRight: tab === last ? 0 : tab + 1, ArrowDown: tab === last ? 0 : tab + 1, ArrowLeft: tab ? tab - 1 : last, ArrowUp: tab ? tab - 1 : last, Home: 0, End: last }[k.key];
    if (to === undefined) return;
    k.preventDefault();
    setTab(to);
    tabs.current[to]?.focus();
  };

  return (
    <section className="ez-venue" id="schedule">
      <div className="ez-venue-banner" style={{ backgroundImage: `url(${art("audience")})` }}>
        <div className="ez-container">
          <div className="ez-venue-top">
            <SecTitle light sub="Our Event Venue" title="Detailed Information On Event Schedule & Timings" />
            <Wow delay={0.3}>
              <ul className="ez-venue-pills">
                <li><span><CalendarDays size={18} /></span><div><h4>{e.date}</h4>{e.dateSub && <p>{e.dateSub}</p>}</div></li>
                <li><span><MapPin size={18} /></span><div><h4>{e.place}</h4><p>{e.placeSub}</p></div></li>
              </ul>
            </Wow>
          </div>
          <div className="ez-venue-bar">
            <div className="ez-venue-tabs" role="tablist" aria-label="Summit editions" onKeyDown={onKey}>
              {editions.map((ed, i) => (
                <Wow key={ed.year} delay={0.2 * (i + 1)}>
                  <button ref={(el) => { tabs.current[i] = el; }} type="button" role="tab" id={`venue-tab-${i}`} aria-controls="venue-panel" aria-selected={i === tab} tabIndex={i === tab ? 0 : -1} onClick={() => setTab(i)}>
                    <b>{ed.edition} Summit</b><span>{ed.tab}</span>
                  </button>
                </Wow>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="ez-container ez-venue-panel" role="tabpanel" id="venue-panel" aria-labelledby={`venue-tab-${tab}`}>
        <motion.div key={tab} className="ez-venue-box" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4 }}>
          <div className="ez-venue-main">
            <div className="ez-venue-thumb"><img src={img} alt="" loading="lazy" /><img src={img} alt="" loading="lazy" /></div>
            <div className="ez-venue-content">
              <div className="ez-venue-date"><CalendarDays size={16} />{e.date}{e.note && ` (${e.note})`}</div>
              <h3><a href={e.href} {...ext(e.href)}>{e.name}</a></h3>
              {e.text.map((t) => <p key={t}>{t}</p>)}
              {e.cards.length > 0 && <ul className="ez-venue-list">{e.cards.map((c) => <li key={c}><Check size={16} />{c}</li>)}</ul>}
              <ThemeBtn href={e.href}>{e.cta}</ThemeBtn>
            </div>
          </div>
          <div className="ez-venue-line" />
          <div className="ez-venue-info">
            <ul>
              <li><Ticket size={18} /><p>Edition: <span>{e.edition}</span></p></li>
              {e.time && <li><Clock size={18} /><p>Timing: <span>{e.time}</span></p></li>}
              <li><MapPin size={18} /><p>Location: <span>{e.location}</span></p></li>
            </ul>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
