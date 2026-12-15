"use client";

import { useRef, useState } from "react";
import { PageBanner, PostCard, Shell, videos } from "../shared";

const PER_PAGE = 6;

// Template news-grid.html: a 3-column post grid with numbered pagination.
export default function NewsPage() {
  const [page, setPage] = useState(0);
  const gridRef = useRef<HTMLDivElement>(null);
  const pages = Math.ceil(videos.length / PER_PAGE);
  const go = (p: number) => { setPage(p); gridRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }); };

  return (
    <Shell>
      <PageBanner title="News" image="panel" />
      <section className="v4-section">
        <div className="v4-wrap" ref={gridRef}>
          <div className="v4-news" key={page}>
            {videos.slice(page * PER_PAGE, (page + 1) * PER_PAGE).map((v, i) => <PostCard key={v.id} v={v} delay={(i % 3) * 0.08} />)}
          </div>
          <nav className="v4-pages" aria-label="Pagination">
            {Array.from({ length: pages }, (_, i) => (
              <button key={i} className={page === i ? "on" : ""} aria-current={page === i ? "page" : undefined} onClick={() => go(i)}>{String(i + 1).padStart(2, "0")}</button>
            ))}
          </nav>
        </div>
      </section>
    </Shell>
  );
}
