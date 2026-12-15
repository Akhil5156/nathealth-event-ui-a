"use client";

import { motion } from "framer-motion";
import { EASE } from "./LandingPage";

// Redrawn from the summit emblem (client photo of the backdrop), traced in the photo's own coordinates.
const C = { orange: "#ee8a4f", cyan: "#4cc6e6", pink: "#e260c4", green: "#86c46a", purple: "#7a52d1", blue: "#4aa8ec", lime: "#a6d873" };
// [x, y, colour, tilt in degrees (0 = pointing up), scale]
const leaves: [number, number, string, number, number][] = [
  [325, 215, C.orange, 10, 1], [418, 200, C.cyan, -20, 1],
  [172, 288, C.orange, -15, 1], [255, 272, C.green, 15, 1], [352, 318, C.pink, 0, 1.15], [410, 268, C.pink, -10, 1], [482, 285, C.cyan, -15, 1], [560, 295, C.blue, -10, 1],
  [130, 385, C.purple, 0, 1], [210, 375, C.pink, -20, 1], [305, 385, C.green, -50, 1.1], [432, 375, C.purple, 45, 1], [512, 375, C.orange, 30, 1], [608, 385, C.purple, -10, 1],
  [118, 478, C.orange, -30, 1], [190, 465, C.green, -40, 1.05], [265, 460, C.cyan, -50, 0.85], [500, 455, C.green, 40, 0.9], [568, 465, C.pink, 30, 1.05], [635, 478, C.green, 20, 1],
  [188, 565, C.pink, -70, 1.25], [602, 575, C.cyan, 72, 1.25]
];
const dots: [number, number, string, number][] = [[250, 520, C.cyan, 12], [315, 463, C.purple, 12], [380, 435, C.cyan, 14], [440, 475, C.lime, 12], [522, 550, C.orange, 12]];
const LEAF = "M0 -37 C29 -16 29 18 0 37 C-29 18 -29 -16 0 -37 Z"; // full leaf, pointed at both ends
const VEIN = "M5 28 Q8 5 2 -12"; // the white slit each emblem leaf has
const fingers = [[335, 640, 272, 562], [360, 612, 352, 524], [390, 606, 390, 486], [420, 612, 432, 524], [448, 632, 498, 594]];

export function SummitTree() {
  return (
    <svg viewBox="0 120 770 790" role="img" aria-label="Summit emblem: a hand growing a tree of colourful leaves, ringed by Collaboration, Integration, Reimagination">
      <defs><path id="v3-arc" d="M 30 470 A 355 355 0 0 1 734 470" /></defs>
      <motion.text fontSize="40" fontWeight="400" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1, delay: 1.2 }}>
        <textPath href="#v3-arc" textLength="1000" lengthAdjust="spacing">
          <tspan fill="#4dbfa0">COLLABORATION.</tspan><tspan fill="#3f5bd6">INTEGRATION.</tspan><tspan fill="#e8826a">REIMAGINATION.</tspan>
        </textPath>
      </motion.text>
      <motion.g animate={{ rotate: [-1, 1, -1] }} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }} style={{ originX: "50%", originY: "100%" }}>
        {leaves.map(([x, y, c, rot, k], i) => (
          <g key={i} transform={`translate(${x} ${y}) rotate(${rot}) scale(${k})`}>
            <motion.g initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ duration: 0.6, delay: 0.4 + i * 0.04, ease: EASE }}>
              <path d={LEAF} fill={c} />
              <path d={VEIN} fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" opacity="0.8" />
            </motion.g>
          </g>
        ))}
        {dots.map(([x, y, c, r], i) => <motion.circle key={i} cx={x} cy={y} r={r} fill={c} initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ duration: 0.5, delay: 1.1 + i * 0.05 }} />)}
      </motion.g>
      <motion.g fill="#6d45cf" initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 1, delay: 0.2, ease: EASE }}>
        {fingers.map(([x1, y1, x2, y2], i) => <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#6d45cf" strokeWidth="25" strokeLinecap="round" />)}
        <path d="M345 598 Q400 588 448 612 C460 650 432 685 422 705 C420 745 430 795 474 846 C440 836 400 820 362 810 C372 780 378 745 376 705 C356 690 330 668 328 640 C328 620 334 606 345 598 Z" />
      </motion.g>
      {/* bark notches on the trunk edges */}
      <g stroke="#fff" strokeWidth="4" strokeLinecap="round">
        <line x1="428" y1="768" x2="418" y2="784" /><line x1="447" y1="812" x2="437" y2="824" /><line x1="376" y1="758" x2="385" y2="773" />
      </g>
      {/* brush-stroke waves: filled crescents so the ends taper like the emblem */}
      <path d="M178 795 C240 770 330 800 420 850 C480 882 560 892 722 852 C565 902 470 902 408 870 C330 822 250 790 178 795 Z" fill="#3a52d4" />
      <path d="M200 812 C260 808 320 830 372 872 C322 844 262 822 200 812 Z" fill={C.lime} />
      <path d="M490 838 C560 866 660 858 734 794 C672 872 560 880 490 838 Z" fill="#ee8a4f" />
    </svg>
  );
}
