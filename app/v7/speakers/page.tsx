import type { Metadata } from "next";
import { Megaphone } from "lucide-react";
import { Wow } from "../../v5/V5Page";
import { SUMMIT, lineup } from "../data";
import { Breadcrumb, SecTitle, ThemeBtn, V7Frame } from "../shared";
import { SpeakerCard } from "../sections/SpeakerCard";

const description = "Speakers, experts and special invitees of the 13th NATHEALTH Annual Arogya Bharat Summit 2027. Names will be announced.";
export const metadata: Metadata = { title: "Speakers", description, openGraph: { title: "Speakers | NATHEALTH", description } };

const groups = [...new Set(lineup.map((p) => p.group))];

// /v7/speakers: the Evenza team page (team.html). Nobody is confirmed yet, so each group shows labelled placeholders.
export default function SpeakersPage() {
  return (
    <V7Frame inner>
      <Breadcrumb title="Speakers" img="podium" />
      <section className="ez-section ez-c">
        <div className="ez-container">
          <Wow className="ez-spk-note">
            <Megaphone size={26} aria-hidden />
            <p>Speakers, experts and special invitees for the {SUMMIT.name} will be announced here once they are confirmed.</p>
            <ThemeBtn>Show Interest</ThemeBtn>
          </Wow>
          {groups.map((g) => (
            <div key={g} className="ez-spk-group">
              <SecTitle center sub="Annual Summit 2027" title={g} />
              <div className="ez-spk-grid">{lineup.filter((p) => p.group === g).map((p, i) => <SpeakerCard key={p.slug} profile={p} delay={[0, 0.2, 0.3, 0.5][i % 4]} />)}</div>
            </div>
          ))}
        </div>
      </section>
    </V7Frame>
  );
}
