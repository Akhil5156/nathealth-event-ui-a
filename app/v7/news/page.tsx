"use client";

import { ArrowRight } from "lucide-react";
import { Wow } from "../../v5/V5Page";
import { kindArt } from "../data";
import { Breadcrumb, N, NEWS_HREF, V7Frame, news } from "../shared";

// /v7/news: the Evenza news grid (evenzax/news-grid.html). The press-releases list on nathealthindia.org renders no items
// in its HTML, so the grid is the three headlines already on /v7 plus recent events from nathealthindia.org/events/, each
// with its own link and an illustration of the kind of event.
const posts = [
  ...news.map((n) => ({ ...n, href: NEWS_HREF })),
  { img: kindArt.Roundtable, day: "18", mon: "Dec 2025", tag: "Roundtable", title: "Investment Workshop & Kolkata Roundtable", href: `${N}/etn/investment-workshop-kolkata-roundtable/` },
  { img: kindArt.Roundtable, day: "12", mon: "Sep 2025", tag: "Roundtable", title: "Cross Regional Roundtable, 12 September 2025", href: `${N}/etn/cross-regional-roundtable-12-september-2025/` },
  { img: kindArt.Roundtable, day: "04", mon: "Jun 2025", tag: "Roundtable", title: "Pune Roundtable, 4 June 2025", href: `${N}/etn/pune-roundtable-4-june-2025/` },
  { img: kindArt.Networking, day: "02", mon: "Jun 2025", tag: "Networking", title: "NATHEALTH Western Region Networking", href: `${N}/etn/nathealth-western-region-networking-june-2/` },
  { img: kindArt.Forum, day: "25", mon: "Apr 2025", tag: "Forum", title: "NATHEALTH Providers Forum, 25 April 2025", href: `${N}/etn/nathealth-providers-forum-25th-april-2025/` },
  { img: kindArt.Forum, day: "24", mon: "Apr 2025", tag: "Forum", title: "NATHEALTH Diagnostic Forum, 24 April 2025", href: `${N}/etn/nathealth-diagnostic-forum-24th-april-2025/` }
];

export default function NewsPage() {
  return (
    <V7Frame inner>
      <Breadcrumb title="News" img="audience" />
      <section className="ez-section">
        <div className="ez-container ez-news-grid ez-news-page">
          {posts.map((n, i) => (
            <Wow key={n.title} delay={0.3 + 0.2 * (i % 3)} className="ez-news-box">
              <div className="ez-news-thumb">
                <img src={n.img} alt="" loading="lazy" /><img src={n.img} alt="" loading="lazy" />
                <div className="ez-post-date"><h4>{n.day}</h4><p>{n.mon}</p></div>
              </div>
              <div className="ez-news-content">
                <p>{n.tag}</p>
                <h3><a href={n.href} target="_blank" rel="noreferrer">{n.title}</a></h3>
                <a href={n.href} target="_blank" rel="noreferrer" className="ez-link-btn">Read More <ArrowRight size={14} /></a>
              </div>
            </Wow>
          ))}
        </div>
      </section>
    </V7Frame>
  );
}
