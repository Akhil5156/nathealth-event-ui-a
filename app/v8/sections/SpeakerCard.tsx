import Link from "next/link";
import { UserRound } from "lucide-react";
import { Wow } from "../../v5/V5Page";
import { TBA, art, type Profile } from "../data";
import "./c.css";

// Template team-box-items-3: circular portrait, blur wipe and gradient on hover. "View profile" replaces its social icons.
export function SpeakerCard({ profile: p, delay = 0 }: { profile: Profile; delay?: number }) {
  const img = p.photo ?? art("person");
  return (
    <Wow delay={delay} className="ez-spk">
      <Link href={`/v8/speakers/${p.slug}`}>
        <div className="ez-spk-thumb">
          <img src={img} alt="" loading="lazy" /><img src={img} alt="" loading="lazy" />
          <span className="ez-spk-view"><UserRound size={18} />View profile</span>
        </div>
        <h3><span>{p.name ?? p.label}</span></h3>
        <p>{p.role ?? TBA}</p>
        {p.org && <p className="ez-spk-org">{p.org}</p>}
      </Link>
    </Wow>
  );
}
