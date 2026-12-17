"use client";

import { Wow, useCountdown } from "../../v5/V5Page";
import { SUMMIT } from "../data";
import { SecTitle, ThemeBtn } from "../shared";
import "./a.css";

const START = new Date(SUMMIT.start);
const PLUS = "M11 0h8v11h11v8H19v11h-8V19H0v-8h11z";
const DOTS = Array.from({ length: 6 }, (_, r) => Array.from({ length: 5 - (r % 2) }, (_, c) => [113 + (r % 2) * 21 + c * 41.5, 7 + r * 31.7])).flat();
const WAVES = Array.from({ length: 7 }, (_, i) => `M${-i * 16} ${12 + i * 42}C${75 - i * 6} ${80 + i * 34} ${72 - i * 6} ${230 + i * 18} ${114 - i * 16} 372`);

// The template's background picture (1920x369, cover) redrawn: diagonal lines, dots, waves, arrow and plus shapes.
const Backdrop = () => (
  <svg className="ez-cdown-bg" viewBox="0 0 1920 369" preserveAspectRatio="xMidYMid slice" aria-hidden>
    <defs>
      <linearGradient id="cdown-g" x1="0" y1="0" x2="1" y2=".25">
        <stop stopColor="#0B2C7A" /><stop offset=".2" stopColor="#000D44" /><stop offset=".5" stopColor="#04135A" /><stop offset="1" stopColor="#173FA8" />
      </linearGradient>
      <pattern id="cdown-l" width="11" height="11" patternUnits="userSpaceOnUse" patternTransform="rotate(28)"><path d="M0 0v11" stroke="#fff" strokeOpacity=".035" strokeWidth="2" /></pattern>
    </defs>
    <path d="M0 0h1920v369H0z" fill="url(#cdown-g)" />
    <path d="M0 0h1920v369H0z" fill="url(#cdown-l)" />
    <path d="M0 0h58L0 40z" fill="#2563EB" />
    <path d="M1663 177 1920 22v302z" fill="#2563EB" fillOpacity=".35" />
    <path d="M1540 369c70-120 190-190 380-178v178z" fill="#2563EB" fillOpacity=".22" />
    <g fill="#fff" fillOpacity=".28">{DOTS.map(([x, y]) => <circle key={`${x} ${y}`} cx={x} cy={y} r="3" />)}</g>
    <g fill="none" stroke="#fff" strokeOpacity=".28" strokeWidth="2">{WAVES.map((d) => <path key={d} d={d} />)}</g>
    <path d={PLUS} transform="translate(463 333)" fill="#2563EB" fillOpacity=".7" />
    <path d={PLUS} transform="translate(1682 32)" fill="none" stroke="#5B8DF5" strokeWidth="3" />
  </svg>
);

export function Countdown() {
  const { parts } = useCountdown(START);
  return (
    <section className="ez-cdown">
      <Backdrop />
      <div className="ez-container ez-cdown-wrap">
        <SecTitle light sub="Countdown" title="Countdown Until The Summit. Register Your Interest" />
        <Wow delay={0.3} className="ez-cdown-side">
          <div className="ez-cdown-time" role="timer">
            {parts.map(([n, label]) => <div key={label}><strong>{String(n).padStart(2, "0")}</strong><span>{label}</span></div>)}
          </div>
          <p>{SUMMIT.dateLabel}{!SUMMIT.confirmed && ` · ${SUMMIT.dateNote}`}</p>
          <ThemeBtn>Show Interest</ThemeBtn>
        </Wow>
      </div>
    </section>
  );
}
