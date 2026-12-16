"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight, Building2, CalendarDays, Check, MapPin, Mic } from "lucide-react";
import { Wow } from "../../../v5/V5Page";
import { SUMMIT, TBA, art, lineup } from "../../data";
import { Breadcrumb, SecTitle, ThemeBtn, V7Frame } from "../../shared";
import { SpeakerCard } from "../../sections/SpeakerCard";

// /v8/speakers/<slug>: the Evenza team-details page. Fields fall back to "To be announced" until data.ts has the person.
export function SpeakerDetails({ slug }: { slug: string }) {
  const i = lineup.findIndex((x) => x.slug === slug);
  const p = lineup[i];
  const name = p.name ?? p.label;
  const at = (n: number) => lineup[(i + n + lineup.length) % lineup.length];
  const label = (n: number) => at(n).name ?? at(n).label;
  const info = [
    { Icon: Building2, label: "Organisation", value: p.org ?? TBA },
    { Icon: Mic, label: "Taking Part As", value: p.kind },
    { Icon: CalendarDays, label: "Summit Date", value: SUMMIT.dateLabel + (SUMMIT.confirmed ? "" : " (tentative)") },
    { Icon: MapPin, label: "Venue", value: `${SUMMIT.city}, ${SUMMIT.venueLabel.toLowerCase()}` }
  ];

  return (
    <V7Frame inner>
      <Breadcrumb title={name} img="podium" />

      <section className="ez-section ez-c">
        <div className="ez-container">
          <div className="ez-spd">
            <Wow className="ez-spd-photo"><img src={p.photo ?? art("person")} alt={p.photo ? name : ""} /></Wow>
            <Wow delay={0.2} className="ez-spd-content">
              <h2>{name}</h2>
              <p className="ez-spd-role">{p.role ?? "Name and designation to be announced"}</p>
              <p>{p.about ?? `This profile will be published once the ${p.kind.toLowerCase()} is confirmed for the ${SUMMIT.name}.`}</p>
              <ul className="ez-spd-info">
                {info.map(({ Icon, label, value }) => <li key={label}><span className="ez-spd-icon"><Icon size={18} /></span><div><span>{label}</span><strong>{value}</strong></div></li>)}
              </ul>
              <ThemeBtn>Show Interest</ThemeBtn>
            </Wow>
          </div>

          <div className="ez-spd-cols">
            <Wow>
              <h3>About</h3>
              <p>A short biography will appear here.</p>
              <h4>This page will include</h4>
              <ul>{["Professional background", "Area of expertise", "Session topic and timing"].map((c) => <li key={c}><Check size={16} />{c}</li>)}</ul>
            </Wow>
            <Wow delay={0.2}>
              <h3>Session</h3>
              <div className="ez-spd-video"><img src={art("panel")} alt="" /></div>
              <p className="ez-spd-session">Session details to be announced.</p>
            </Wow>
          </div>

          <nav className="ez-spd-nav" aria-label="Speakers">
            <Link href={`/v8/speakers/${at(-1).slug}`} rel="prev"><span className="ez-spd-arrow"><ArrowLeft size={18} /></span><span><small>Previous</small>{label(-1)}</span></Link>
            <Link href={`/v8/speakers/${at(1).slug}`} rel="next"><span><small>Next</small>{label(1)}</span><span className="ez-spd-arrow"><ArrowRight size={18} /></span></Link>
          </nav>
        </div>
      </section>

      <section className="ez-section ez-c ez-spd-more">
        <div className="ez-container">
          <SecTitle center sub="Annual Summit 2027" title="More From the Line-Up" />
          <div className="ez-spk-grid">{[1, 2, 3, 4].map((n) => <SpeakerCard key={at(n).slug} profile={at(n)} delay={[0, 0.2, 0.3, 0.5][n - 1]} />)}</div>
        </div>
      </section>
    </V7Frame>
  );
}
