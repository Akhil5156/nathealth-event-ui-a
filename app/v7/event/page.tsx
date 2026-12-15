"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { CalendarDays, MapPin } from "lucide-react";
import { IMG, Wow } from "../../v5/V5Page";
import { Breadcrumb, N, SecTitle, ThemeBtn, V7Frame, leaders } from "../shared";

// /v7/event: the Evenza events page (evenzax/event.html). Events, dates and links are from nathealthindia.org/events/ and
// the annual-summit pages; the site gives no venue for roundtables and forums, so those rows show the city only when the title names it.
// Photos are from the 2025 summit and are decorative for the other events.
type Ev = { day: string; mon: string; yr: string; title: string; place?: string; kind: string; href: string; img: string };
const tabs: { label: string; items: Ev[] }[] = [
  {
    label: "Annual Summits",
    items: [
      { day: "19", mon: "March", yr: "2025", title: "NATHEALTH Annual Summit 2025", place: "Shangri La Eros, New Delhi", kind: "Annual Summit", href: `${N}/etn/annual-summit-2025/`, img: "opening-address" },
      { day: "21", mon: "March", yr: "2024", title: "NATHEALTH Annual Summit 2024", place: "The Lalit, New Delhi", kind: "Annual Summit", href: `${N}/etn/annual-summit-2024/`, img: "panel-wide" },
      { day: "22", mon: "March", yr: "2023", title: "NATHEALTH Annual Summit 2023", place: "The Lalit, New Delhi", kind: "Annual Summit", href: `${N}/etn/annual-summit-2023/`, img: "audience" }
    ]
  },
  {
    label: "Forums & Meetings",
    items: [
      { day: "12", mon: "September", yr: "2025", title: "GC Meet 12 September 2025", kind: "Governing Council", href: `${N}/etn/gc-meet-12-september-2025/`, img: "group" },
      { day: "02", mon: "June", yr: "2025", title: "NATHEALTH Western Region Networking", kind: "Networking", href: `${N}/etn/nathealth-western-region-networking-june-2/`, img: "speaker" },
      { day: "25", mon: "April", yr: "2025", title: "NATHEALTH Providers Forum", kind: "Forum", href: `${N}/etn/nathealth-providers-forum-25th-april-2025/`, img: "panel" },
      { day: "24", mon: "April", yr: "2025", title: "NATHEALTH Diagnostic Forum", kind: "Forum", href: `${N}/etn/nathealth-diagnostic-forum-24th-april-2025/`, img: "ministry-session" }
    ]
  },
  {
    label: "Roadshows",
    items: [
      { day: "18", mon: "December", yr: "2025", title: "Investment Workshop & Kolkata Roundtable", place: "Kolkata", kind: "Roundtable", href: `${N}/etn/investment-workshop-kolkata-roundtable/`, img: "panel-wide" },
      { day: "12", mon: "September", yr: "2025", title: "Cross Regional Roundtable", kind: "Roundtable", href: `${N}/etn/cross-regional-roundtable-12-september-2025/`, img: "audience" },
      { day: "04", mon: "June", yr: "2025", title: "Pune Roundtable", place: "Pune", kind: "Roundtable", href: `${N}/etn/pune-roundtable-4-june-2025/`, img: "speaker" },
      { day: "08", mon: "December", yr: "2023", title: "Northern Region Roadshow: UKGIS Dehradun", place: "Dehradun", kind: "Roadshow", href: `${N}/etn/northern-region-roadshow-ukgis-dehradun/`, img: "hero-hall" }
    ]
  }
];

export default function EventPage() {
  const [tab, setTab] = useState(0);
  return (
    <V7Frame inner>
      <Breadcrumb title="Events" img="panel-wide" />

      {/* Event schedule */}
      <section className="ez-section ez-event3">
        <div className="ez-container">
          <div className="ez-event3-head">
            <SecTitle sub="Our Events" title="Summits, Forums and Roadshows" />
            <ul className="ez-tabs ez-tabs-left">
              {tabs.map((t, i) => (
                <Wow key={t.label} delay={0.2 * (i + 1)}><li><button type="button" className={i === tab ? "active" : ""} onClick={() => setTab(i)} aria-pressed={i === tab}>{t.label}</button></li></Wow>
              ))}
            </ul>
          </div>
          <motion.div key={tab} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }}>
            {tabs[tab].items.map((e) => (
              <div key={e.href} className="ez-event-row">
                <div className="ez-event-left">
                  <div className="ez-event-date"><h2>{e.day}</h2><span>{e.mon},<br />{e.yr}</span></div>
                  <div className="ez-event-thumb"><img src={`${IMG}/${e.img}.webp`} alt="" /><img src={`${IMG}/${e.img}.webp`} alt="" /></div>
                  <div className="ez-event-content">
                    <h3><a href={e.href} target="_blank" rel="noreferrer">{e.title}</a></h3>
                    <ul>
                      {e.place && <li><MapPin size={16} />{e.place}</li>}
                      <li><CalendarDays size={16} />{e.kind}</li>
                    </ul>
                    <span className="ez-speakers-faces">{leaders.slice(0, 3).map((l) => <img key={l.name} src={l.img} alt="" />)}</span>
                  </div>
                </div>
                <ThemeBtn href={e.href} className="ez-btn-dark">View Details</ThemeBtn>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Experience */}
      <section className="ez-section ez-experience" style={{ backgroundImage: `url(${IMG}/audience.webp)` }}>
        <div className="ez-container">
          <div className="ez-experience-content">
            <SecTitle sub="Annual Arogya Bharat Summit" title="The Greatest Gathering of Indian Healthcare" light />
            <Wow delay={0.3}><p className="ez-experience-text">A cross sectorial thought leadership conclave for the Healthcare 2047 roadmap and beyond, bringing policy makers and every segment of the healthcare industry to one stage.</p></Wow>
            <Wow delay={0.5}><ThemeBtn>Show Interest</ThemeBtn></Wow>
          </div>
        </div>
      </section>

    </V7Frame>
  );
}
