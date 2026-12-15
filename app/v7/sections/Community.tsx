"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { Wow } from "../../v5/V5Page";
import { COMMUNITY, art, communityBenefits } from "../data";
import { SecTitle, ThemeBtn } from "../shared";
import "./b.css";

// index-2 "Feature dream Section2": blob photo and benefits of the digital community.
export function Community() {
  return (
    <section className="ez-section" id="community">
      <div className="ez-container ez-dream">
        {/* unclipped wrapper is watched, as in ImgReveal */}
        <motion.div initial="hide" whileInView="show" viewport={{ once: true, amount: 0.2 }}>
          <motion.svg className="ez-dream-thumb" viewBox="0 0 622 540" aria-hidden
            transition={{ duration: 1.3, delay: 0.2, ease: [0.645, 0.045, 0.355, 1] }}
            variants={{ hide: { clipPath: "inset(0% 100% 0% 0%)", opacity: 0, x: "-5%" }, show: { clipPath: "inset(0% 0% 0% 0%)", opacity: 1, x: "0%" } }}>
            <clipPath id="ez-blob"><path d="M18 320C20 220 90 110 190 45C270 0 420 0 500 55C560 95 578 150 580 205C582 265 606 290 606 345C606 410 560 455 518 456C450 458 410 392 352 392C290 394 250 487 173 487C80 487 16 410 18 320Z" /></clipPath>
            <path fill="#DBEAFE" d="M19 190C19 90 70 10 160 8C230 6 280 60 340 55C410 50 440 35 500 36C570 38 606 90 606 160C606 260 600 330 560 400C520 465 440 484 378 483C300 482 250 470 200 430C100 400 19 320 19 190Z" />
            <image href={art("network")} x="-75" y="5" width="772" height="483" preserveAspectRatio="xMidYMid slice" clipPath="url(#ez-blob)" />
            {/* two outlines with an uneven gap give the template's thick-to-thin line; the stroke closes it where they meet */}
            <path fill="var(--theme)" stroke="var(--theme)" fillRule="evenodd" d="M0 310C2 170 160 30 358 31C500 33 600 120 604 200C606 225 600 235 604 255C608 285 621 305 621 345C621 420 570 465 508 465C440 465 410 389 348 388C285 388 240 462 163 462C70 462 0 390 0 310ZM3 310C3 388 72 458 163 458C240 458 283 395 348 395C412 395 443 462 508 462C568 462 619 418 619 345C619 307 605 285 601 255C597 237 603 225 601 200C595 122 496 40 358 38C165 38 6 175 3 310Z" />
            <path fill="var(--theme)" d="M16 72C15 48 34 33 56 33C80 33 96 50 96 72C96 94 78 107 55 107C32 107 17 94 16 72Z" />
            <path fill="var(--accent)" fillRule="evenodd" d="M0 72C0 50 20 38 46 38C72 38 92 52 92 74C92 97 70 110 46 110C20 110 0 95 0 72ZM5 72C5 93 23 107 46 107C68 107 86 95 86 74C86 55 70 41 46 41C23 41 5 52 5 72Z" />
            <path fill="var(--theme)" d="M292 490C290 455 325 433 355 433C385 433 400 455 396 478C392 500 365 495 352 515C342 532 330 538 318 536C300 532 293 510 292 490Z" />
            <path fill="var(--accent)" fillRule="evenodd" d="M276 482C277 450 305 430 340 430C370 430 393 445 392 470C390 493 366 494 346 513C326 530 300 530 287 515C278 503 275 494 276 482ZM279 482C279 494 281 502 290 513C302 527 324 527 343 511C363 492 386 489 387 470C388 448 368 433 340 433C308 433 281 452 279 482Z" />
          </motion.svg>
        </motion.div>
        <div className="ez-dream-content">
          <SecTitle sub="One NATHEALTH Community" title="Turning Healthcare's Shared Ambition Into Reality" />
          <Wow delay={0.3}>
            <ul className="ez-dream-list">
              {communityBenefits.map((b) => <li key={b.title}><h5><Check size={18} strokeWidth={3.5} />{b.title}</h5><p>{b.desc}</p></li>)}
            </ul>
            <div className="ez-dream-actions">
              <ThemeBtn href={`${COMMUNITY}/register`}>Join The Community</ThemeBtn>
              <a href={COMMUNITY} target="_blank" rel="noreferrer">Already a member? Log in</a>
            </div>
          </Wow>
        </div>
      </div>
    </section>
  );
}
