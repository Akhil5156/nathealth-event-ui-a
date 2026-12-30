import { SUMMIT } from "../v7/data";

// PROVISIONAL agenda for the 13th summit (12–13 April 2027). NATHEALTH has published no agenda yet: the sessions follow its five
// strategic pillars for 2026–27 (data.ts `pillars`) and the 12th summit's topics, and the timings follow earlier editions (10:00–16:00).
// The page says so above the list. Replace with NATHEALTH's agenda when it is released.
export const AGENDA_NOTE = "Provisional agenda. Sessions, speakers and timings will be confirmed by NATHEALTH.";
const PLACE = [SUMMIT.city, SUMMIT.venueLabel] as const;

export type Session = { time: string; title: string; desc: string; img: string; place: readonly [string, string] };
// Session photos are real pictures of the 11th (2025) and 12th (2026) summits, chosen to match each topic (user, 2026-12-29).
const P25 = (f: string) => `/images/summit-2025/${f}.webp`;
const P26 = (f: string) => `/images/summit-2026/${f}.webp`;
const s = (time: string, title: string, desc: string, img: string): Session => ({ time, title, desc, img, place: PLACE });

export const agenda: { day: string; date: string; sessions: Session[] }[] = [
  { day: "Day 01", date: "12 April 2027", sessions: [
    s("9:00 AM – 10:00 AM", "Registration and Networking", "Delegate check-in, exhibition area and a morning of introductions across the healthcare ecosystem.", P25("delegates")),
    s("10:00 AM – 11:15 AM", "Inaugural Session: Towards a Swasth, Viksit Bharat", "Opening addresses on the partnership between government and the private sector on the road to 2047.", P25("opening-address")),
    s("11:30 AM – 12:45 PM", "Quality and Patient Safety", "A national roadmap for clinical governance and patient safety, and how providers put patients at the centre.", P25("panel")),
    s("2:00 PM – 3:15 PM", "Compliance and Ease of Doing Business", "Phase II of deregulation: nursing and allied health, the Clinical Establishments Act and simpler compliance.", P25("stage-wide")),
    s("3:30 PM – 4:30 PM", "Digital Integration and AI in Healthcare", "AI and digital health at population scale, NHCX claims adoption and the One NATHEALTH Community.", P25("ministry-session"))
  ] },
  { day: "Day 02", date: "13 April 2027", sessions: [
    s("10:00 AM – 11:15 AM", "Health Financing and Sustainable Delivery", "Clearing CGHS and PMJAY payment bottlenecks and shaping the PMJAY 2.0 roadmap.", P26("publication-release")),
    s("11:30 AM – 12:45 PM", "Exports, Medical Value Travel and Supply Chain", "Heal in India, international partnerships and India as a global healthcare destination.", P26("exhibition-group")),
    s("2:00 PM – 3:00 PM", "Startups and Innovation", "Healthcare startups and innovators meet providers, MedTech leaders and investors.", "/images/speakers/summit-2026-startup.webp"),
    s("3:15 PM – 4:00 PM", "Valedictory Session", "Key takeaways, the recommendations NATHEALTH will take to policymakers, and a vote of thanks.", P26("award-group"))
  ] }
];
