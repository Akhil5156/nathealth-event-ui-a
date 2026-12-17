// Single source of content for every /v7 page. No JSX and no "use client", so server files (metadata, sitemap) can import it.
// Sources are noted per block; anything unconfirmed is marked. See docs/context/nathealth-v7.md.

export const N = "https://nathealthindia.org";
export const COMMUNITY = "https://community.nathealthindia.org";
export const INTEREST = "/v7/contact"; // the Show Interest form
// 13th summit lockup in the style of the 12th summit logo; the official NATHEALTH logo inside is untouched. The tree is our redrawing:
// swap in NATHEALTH's own artwork when they send it. Dark text, so only on white. Made by docs/context/logo-13th-gen.py.
export const SUMMIT_LOGO = "/images/summit-2027/logo-13th-summit.svg";

// The 2027 summit: 12–13 April 2027, as the user gave it on 2026-12-17, so `confirmed` is true and no page says "tentative".
// To change it: edit `start` and the labels below; the countdown and all pages follow. Set `confirmed` to false to show `dateNote` again.
export const SUMMIT = {
  edition: 13,
  name: "13th NATHEALTH Annual Arogya Bharat Summit",
  start: "2027-04-12T10:00:00+05:30",
  confirmed: true,
  dateLabel: "12–13 April 2027",
  dateNote: "Tentative, to be confirmed",
  timeLabel: "Timings to be announced",
  city: "New Delhi",
  venueLabel: "Venue to be announced",
  lead: "The 13th Arogya Bharat Summit brings policymakers, healthcare leaders, clinicians, innovators and investors to one stage in New Delhi.",
  description: "Following the 12th edition's call for a true partnership towards Viksit Bharat 2047, the 2027 summit continues the work of catalysing value, stimulating innovation and strengthening healthcare service delivery and supply chains. Register your interest to hear first about dates, the agenda and delegate registration."
};

// 12th summit sponsors, in the order shown on one.nathealthindia.org/sponsored/ ("12th NATHEALTH Arogya Bharat Summit 2026").
// Logos are local copies of that page's files, all 750x313 on white.
const L = "/images/sponsors";
export type Sponsor = { name: string; logo: string };
export const sponsorTiers: { tier: string; sponsors: Sponsor[] }[] = [
  { tier: "Gold", sponsors: [
    { name: "Apollo Hospitals", logo: `${L}/gold-1.png` }, { name: "Indium Capital", logo: `${L}/gold-2.png` }, { name: "IQVIA", logo: `${L}/gold-3.png` },
    { name: "Jupiter Hospital", logo: `${L}/gold-4.png` }, { name: "Marengo Asia Hospitals", logo: `${L}/gold-5.png` }, { name: "Peerless Hospital", logo: `${L}/gold-6.png` },
    { name: "Philips", logo: `${L}/gold-7.png` }, { name: "Polymed", logo: `${L}/gold-8.jpg` }, { name: "Roche", logo: `${L}/gold-9.png` }, { name: "Thyrocare", logo: `${L}/gold-10.png` }
  ] },
  { tier: "Silver", sponsors: [
    { name: "Affordplan", logo: `${L}/silver-1.jpeg` }, { name: "Metropolis", logo: `${L}/silver-2.png` }, { name: "Quality Care India Ltd.", logo: `${L}/silver-3.png` }
  ] },
  { tier: "Bronze", sponsors: [
    { name: "BD", logo: `${L}/bronze-1.png` }, { name: "BPL Medical Technologies", logo: `${L}/bronze-2.png` }, { name: "Charnock Hospitals", logo: `${L}/bronze-3.png` },
    { name: "Dr Lal PathLabs", logo: `${L}/bronze-4.png` }, { name: "Fortis", logo: `${L}/bronze-5.png` }, { name: "Intuitive", logo: `${L}/bronze-6.jpeg` },
    { name: "P. D. Hinduja Hospital & Medical Research Centre", logo: `${L}/bronze-7.jpeg` }, { name: "Wipro GE HealthCare", logo: `${L}/bronze-8.png` }
  ] },
  { tier: "Session", sponsors: [
    { name: "Agilus Diagnostics", logo: `${L}/session-1.png` }, { name: "Ambuja Neotia Healthcare Venture Limited", logo: `${L}/session-2.png` }, { name: "Khaitan & Co", logo: `${L}/session-3.jpeg` },
    { name: "Mediversal", logo: `${L}/session-4.jpeg` }, { name: "RAD365", logo: `${L}/session-5.png` }, { name: "Stryker", logo: `${L}/session-6.png` }
  ] }
];

// Neutral illustrations (no real people, no event branding). Used wherever we hold no photo that truly belongs to the text beside it.
export const art = (name: "stage" | "audience" | "panel" | "podium" | "network" | "roundtable" | "award" | "delhi" | "person") => `/images/generic/${name}.svg`;

// NATHEALTH's own publications on one.nathealthindia.org, read 2026-12-17. `impact`, `quote` and `pillars` below quote them; the cards
// show which one each fact comes from. See docs/context/nathealth-reports.md.
const R = "https://one.nathealthindia.org/wp-content/uploads";
export const reports = {
  annual: { title: "Annual Report 2025", desc: "Together Towards Tomorrow: NATHEALTH's 2025 year in review", date: "June 2026", size: "4 MB", href: `${R}/2026/06/NATHEALTH-Annual-Report-2025-2.pdf` },
  policy: { title: "Healthcare 2047", desc: "A policy framework for universal health coverage, from the NATHEALTH–Praxis initiative", date: "March 2026", size: "3 MB", href: `${R}/2026/03/NATHealth_V4_Printable.pdf` },
  quarterly: { title: "NATHEALTH Insider", desc: "Quarterly newsletter: key wins and the 2026–27 leadership team", date: "July 2026", size: "24 MB", href: `${R}/2026/07/Nathealth-Insider_Quarterly_July26-2.pdf` },
  halfYearly: { title: "Half-Yearly Report", desc: "NATHEALTH Insider: wins, strategic pillars and the road ahead", date: "September 2026", size: "99 MB", href: `${R}/2026/09/Half-Yearly-Report_sept26-final.pdf` }
};
export type ReportKey = keyof typeof reports;

// The year since the 12th summit. The 12th summit's themes (deregulation, healthcare innovations, Viksit Bharat) are from the
// President's note in the Annual Report 2025; every figure below is as printed in the report named in `src`.
// A card with `srcLabel`/`srcHref` names that source instead of a report.
export const impact: { value: string; title: string; desc: string; src?: ReportKey; srcLabel?: string; srcHref?: string }[] = [
  { value: "15 yrs", title: "First CGHS Rate Revision", desc: "The first revision of CGHS package rates in fifteen years, with the government agreeing in principle to link future revisions to inflation.", src: "halfYearly" },
  { value: "4–5M", title: "Hospital Beds Unlocked", desc: "In May 2026 the Bureau of Indian Standards removed the 45-metre height cap on hospital buildings, a change NATHEALTH had long pressed for.", src: "halfYearly" },
  { value: "12→5%", title: "Lower GST on Care", desc: "The 56th GST Council cut GST on medicaments, and on select instruments and X-ray devices, from 12% to 5%.", src: "halfYearly" },
  { value: "13", title: "Compliances Reformed", desc: "Phase 1 of NATHEALTH's deregulation agenda. Under the Jan Vishwas Act, procedural lapses are now civil matters, not criminal ones.", src: "halfYearly" },
  // 80,017+ is the community's own counter, sent by the user on 2026-12-17 (the September 2026 report said 32,000+).
  { value: "80,017+", title: "Community Members", desc: "The One NATHEALTH Community, launched in 2025, now links healthcare leaders across India and added an e-Marketplace in September 2026.", srcLabel: "One NATHEALTH Community", srcHref: COMMUNITY },
  { value: "500+", title: "Providers Trained", desc: "The Digital Health Masterclass trained providers in 12 cities on Ayushman Bharat Digital Mission integration.", src: "annual" }
];

// From the President's note in the Half-Yearly Report (September 2026).
export const quote = { text: "The road to Viksit Bharat runs through a Swasth, safer Bharat.", name: "Dr. Sangita Reddy", role: "President, NATHEALTH" };

// "NATHEALTH Strategic Themes & Initiatives 2026-27" in the Half-Yearly Report (its five numbered pillars, in its order). Texts are ours, shortened.
export const pillars = [
  { title: "Quality & Patient Safety", desc: "A national roadmap for clinical governance and patient safety with NITI Aayog, and a campaign that puts patients at the centre." },
  { title: "Compliance & Ease of Doing Business", desc: "Phase II of deregulation across eight domains, from nursing and allied health to the Clinical Establishments Act." },
  { title: "Digital Integration", desc: "The national SAHI roadmap for AI in healthcare, NHCX claims adoption and the One NATHEALTH Community." },
  { title: "Health Financing & Sustainable Delivery", desc: "Clearing CGHS and PMJAY payment bottlenecks and shaping the PMJAY 2.0 roadmap." },
  { title: "Exports, Medical Value Travel & Supply Chain", desc: "Heal in India, the partnership with Medical Excellence JAPAN and India as a global healthcare destination." }
];

// NATHEALTH leadership team, as listed on nathealthindia.org (names, roles and photo links unchanged). The President comes first.
const UPLOADS = `${N}/wp-content/uploads`;
// whiteIcons: the photo is too dark or warm for the red outlined icons.
export const leaders: { name: string; role: string; org: string; img: string; whiteIcons?: boolean }[] = [
  { name: "Dr. Sangita Reddy", role: "President, NATHEALTH", org: "Group Managing Director, Apollo Hospitals Group", img: `${UPLOADS}/2026/03/Dr-Sangita-Reddy-scaled.jpg` },
  { name: "Mr. Himanshu Baid", role: "Senior Vice President, NATHEALTH", org: "Managing Director, Poly Medicure", img: `${UPLOADS}/2025/03/Himanshu-Baid.jpg` },
  { name: "Mr. Varun Khanna", role: "Vice President, NATHEALTH", org: "Managing Director & Group CEO, Aster DM Quality Care", img: `${UPLOADS}/2025/03/Varun-Khanna-Photo.jpg` },
  { name: "Mr. Shankha Banerjee", role: "Treasurer, NATHEALTH", org: "CEO, Dr. Lal PathLabs", img: `${UPLOADS}/2026/05/Picture_Mr-Shankha-Banerjee.png`, whiteIcons: true },
  { name: "Mr. Mandeep Singh Kumar", role: "Secretary, NATHEALTH", org: "Managing Director & Vice President, Medtronic", img: `${UPLOADS}/2026/05/Mandeep-Singh-Kumar.jpg`, whiteIcons: true }
];

// Nobody is confirmed for 2027 yet, so every profile is a placeholder. When someone is confirmed, fill in name, role, org and photo.
export type Profile = { slug: string; group: string; label: string; kind: string; name?: string; role?: string; org?: string; photo?: string; about?: string };
const slots = (group: string, kind: string, slug: string, n: number): Profile[] =>
  Array.from({ length: n }, (_, i) => ({ slug: `${slug}-${i + 1}`, group, kind, label: `${kind} ${String(i + 1).padStart(2, "0")}` }));
export const lineup: Profile[] = [...slots("Speakers", "Speaker", "speaker", 4), ...slots("Experts", "Expert", "expert", 4), ...slots("Special Invitees", "Special Invitee", "special-invitee", 4)];
export const TBA = "To be announced";

// Sponsor videos of the 12th summit (2026) on youtube.com/@nathealthindia. Names and roles are the captions inside the videos, stills are frames of them.
export const photo = (slug: string) => `/images/speakers/${slug}.webp`;
export const sponsorVideos = [
  { slug: "varun-khanna", name: "Mr. Varun Khanna", role: "Group Managing Director", org: "Quality Care India Ltd.", video: "S1nXx_2fHAg", sponsor: "Silver Sponsor" },
  { slug: "himanshu-baid", name: "Mr. Himanshu Baid", role: "Managing Director", org: "Poly Medicure Ltd.", video: "VLZoO-ARBc0", sponsor: "Gold Sponsor" },
  { slug: "rishubh-gupta", name: "Dr. Rishubh Gupta", role: "Managing Director", org: "Roche Diagnostics India and Neighbouring Markets", video: "ytRR8s7P1TY", sponsor: "Gold Sponsor" },
  { slug: "shravan-subramanyam", name: "Dr. Shravan Subramanyam", role: "Managing Director & Group CEO", org: "BPL Medical Technologies", video: "1MMDtVLP_E0", sponsor: "Bronze Sponsor" },
  { slug: "prashant-sharma", name: "Mr. Prashant Sharma", role: "Managing Director", org: "Charnock Hospitals", video: "TyRh1BaJ6Sk", sponsor: "Bronze Sponsor" }
];

// 12th summit session recordings on the same channel.
export const recordings = [
  { title: "Session 1: Allied Healthcare Professionals", video: "0MbjhtbQR-E", img: "/images/speakers/summit-2026-session1.webp" },
  { title: "Startup Session", video: "-ZOvoxmAcnA", img: "/images/speakers/summit-2026-startup.webp" }
];

// Summits by year: nathealthindia.org/etn/annual-summit-20xx/. 2026 date, venue and theme are from the summit's own video artwork,
// its topics from NATHEALTH's pre-event release (biovoicenews.com). 2024 cards are photo-gallery headings (the page lists no sessions).
export const summits = [
  { year: "2026", edition: "12th", date: "24–25 Mar 2026", time: "", venue: "The Lalit, New Delhi", href: "https://www.youtube.com/@nathealthindia", theme: "True partnership towards Viksit Bharat 2047",
    cards: ["Scaling Allied Healthcare Professionals", "Startups and Innovation", "AI and Digital Health at Population Scale", "Provider–MedTech Convergence", "Financing Access and Affordability", "Healthcare Deregulation and Structural Reform"] },
  { year: "2025", edition: "11th", date: "19 Mar 2025", time: "10:00 – 16:00", venue: "Shangri La Eros, New Delhi", href: `${N}/etn/annual-summit-2025/`, theme: "Ideas to propel healthcare in India towards Viksit Bharat",
    cards: ["Viksit Bharat – Catalyzing Stronger Partnerships between Public and Private Sector", "A New Look at Healthcare Compliances in India and ways to accelerate sectorial momentum while ensuring adherence", "Realizing the full potential of MedTech Industry in India 2.0", "Accelerating Digital Health Adoption & Creating Pathways for Scalable Healthcare Innovations", "Role of National Health Claim Exchange (NHCX) in Digital Health Convergence", "Igniting Medical Value Travel (MVT) and Building the Heal in India Brand"] },
  { year: "2024", edition: "10th", date: "21–22 Mar 2024", time: "10:00 – 16:00", venue: "The Lalit, New Delhi", href: `${N}/etn/annual-summit-2024/`, theme: "Building Blocks and Role of Private Sector Ecosystem",
    cards: ["Curtain Raiser", "Health Financing", "Digital Health", "Patient Safety", "NATHEALTH Healthcare CSR Awards", "Startup Pavilion"] },
  { year: "2023", edition: "9th", date: "22–23 Mar 2023", time: "10:00 – 16:00", venue: "The Lalit, New Delhi", href: `${N}/etn/annual-summit-2023/`, theme: "Addressing current barriers & unlocking critical pathways towards universal health coverage", cards: [] as string[] }
];

// Other events by year, from nathealthindia.org/events/.
export type Ev = { day: string; mon: string; title: string; kind: string; place?: string; href: string };
const E = (slug: string) => `${N}/etn/${slug}/`;
export const events: Record<string, Ev[]> = {
  "2026": [{ day: "24", mon: "March", title: "12th Annual Arogya Bharat Summit", kind: "Annual Summit", place: "The Lalit, New Delhi", href: "https://www.youtube.com/@nathealthindia" }],
  "2025": [
    { day: "18", mon: "December", title: "Investment Workshop & Kolkata Roundtable", kind: "Roundtable", place: "Kolkata", href: E("investment-workshop-kolkata-roundtable") },
    { day: "12", mon: "September", title: "Cross Regional Roundtable", kind: "Roundtable", href: E("cross-regional-roundtable-12-september-2025") },
    { day: "04", mon: "June", title: "Pune Roundtable", kind: "Roundtable", place: "Pune", href: E("pune-roundtable-4-june-2025") },
    { day: "02", mon: "June", title: "NATHEALTH Western Region Networking", kind: "Networking", href: E("nathealth-western-region-networking-june-2") },
    { day: "25", mon: "April", title: "NATHEALTH Providers Forum", kind: "Forum", href: E("nathealth-providers-forum-25th-april-2025") },
    { day: "24", mon: "April", title: "NATHEALTH Diagnostic Forum", kind: "Forum", href: E("nathealth-diagnostic-forum-24th-april-2025") },
    { day: "19", mon: "March", title: "11th Annual Arogya Bharat Summit", kind: "Annual Summit", place: "Shangri La Eros, New Delhi", href: E("annual-summit-2025") }
  ],
  "2024": [{ day: "21", mon: "March", title: "10th Annual Arogya Bharat Summit", kind: "Annual Summit", place: "The Lalit, New Delhi", href: E("annual-summit-2024") }],
  "2023": [
    { day: "08", mon: "December", title: "Northern Region Roadshow: UKGIS Dehradun", kind: "Roadshow", place: "Dehradun", href: E("northern-region-roadshow-ukgis-dehradun") },
    { day: "29", mon: "September", title: "Guwahati Roadshow", kind: "Roadshow", place: "Guwahati", href: E("guwahati-roadshow-29-september") },
    { day: "27", mon: "July", title: "Chennai Roadshow", kind: "Roadshow", place: "Chennai", href: E("chennai-roadshow-27-july") },
    { day: "21", mon: "July", title: "Mohali Roadshow", kind: "Roadshow", place: "Mohali", href: E("mohali-roadshow-21-july") },
    { day: "22", mon: "March", title: "9th Annual Summit", kind: "Annual Summit", place: "The Lalit, New Delhi", href: E("annual-summit-2023") }
  ],
  "2022": [
    { day: "25", mon: "November", title: "Western Region Roadshow", kind: "Roadshow", place: "Nagpur", href: E("western-region-roadshow-2022") },
    { day: "28", mon: "March", title: "Annual Summit 2022", kind: "Annual Summit", place: "Hybrid", href: E("annual-summit-2022") }
  ]
};

// "What are the BENEFITS?" on community.nathealthindia.org/register. The headings are the page's own wording; the one-line texts are ours.
export const communityBenefits = [
  { title: "Leverage the Expertise of the Ecosystem", desc: "Connect with providers, diagnostics, MedTech, insurance and startups in one digital community." },
  { title: "Learn From Industry's Best Practices", desc: "Upgrade your professional skill sets and pick up strategies to scale up your business." },
  { title: "Play a Part in Improving Policies & Systems", desc: "Add your voice to the issues NATHEALTH takes to policymakers." },
  { title: "Stay Ahead With Latest Innovations and Trends", desc: "Get access to vital thought leadership papers, and create social impact through collaborative philanthropy." }
];

// nathealthindia.org publishes no FAQ (checked 2026-12-15: no page, no search result), so these answers restate facts published on
// nathealthindia.org and the community portal. Replace with NATHEALTH's approved FAQ when there is one.
export const faqs = [
  { q: "What is the Arogya Bharat Summit?", a: "It is NATHEALTH's annual flagship: a cross-sectoral thought leadership conclave for the Healthcare 2047 roadmap and beyond, bringing policymakers and every segment of the healthcare industry to one stage." },
  { q: "When and where is the 2027 summit?", a: "The 13th edition is on 12–13 April 2027 in New Delhi. The venue will be announced by NATHEALTH. Show your interest and we will write to you when it is confirmed." },
  { q: "How do I take part or become a sponsor?", a: "Fill in the Show Interest form with your name, organisation and designation, or write to secretariat@nathealth.co.in. The NATHEALTH secretariat will get back to you." },
  { q: "What is the One NATHEALTH Community?", a: "It is NATHEALTH's digital membership: an online community where healthcare organisations and startups learn from best practices, access thought leadership papers and take part in improving policies and systems. You can register on the community portal." },
  { q: "Who are NATHEALTH's members?", a: "Hospitals, labs and diagnostics, home care, senior care, suppliers, investors, technology companies, academia and not-for-profit organisations. NATHEALTH was established in 2012." }
];

// Illustration per 2025/2024 session title and per event kind, so picture and text always agree.
export const sessionArt: Record<string, ReturnType<typeof art>[]> = {
  "2025": [art("roundtable"), art("podium"), art("stage"), art("network"), art("panel"), art("delhi")],
  "2024": [art("stage"), art("podium"), art("network"), art("audience"), art("award"), art("roundtable")],
  "2023": [art("panel")]
};
export const kindArt: Record<string, string> = { "Annual Summit": art("stage"), Roundtable: art("roundtable"), Networking: art("network"), Forum: art("panel"), Roadshow: art("podium") };

// The only real event photos on the site, from the 11th (2025) and 12th (2026) summits; the backdrops in the pictures show which.
// The people are not identified by NATHEALTH, so captions describe the scene only.
export const galleryTitle = "Moments From the 11th and 12th Annual Summits";
const G11 = (file: string, alt: string) => ({ src: `/images/summit-2025/${file}.webp`, alt: `${alt}, 11th Annual Summit 2025` });
const G12 = (file: string, alt: string) => ({ src: `/images/summit-2026/${file}.webp`, alt: `${alt}, 12th Annual Summit 2026` }); // from NATHEALTH's Kwikpic gallery of the 12th summit
// The landing page shows the first 8; the events page shows all.
export const galleryPhotos = [
  G12("stage-group", "Group photograph on stage"), G11("opening-address", "An address from the podium"), G12("nathealth-team", "Group photograph with the NATHEALTH team"), G11("hero-hall", "The summit hall"),
  G11("group", "Group photograph"), G12("award-group", "An award presentation"), G11("award", "An award presentation"), G12("publication-release", "Release of a thought leadership publication"),
  G12("panel-group", "A panel group photograph"), G11("audience", "Delegates applauding"), G12("exhibition-group", "At the exhibition area"), G11("panel", "A panel session on stage"),
  G11("ministry-session", "A session joined by video"), G11("panel-wide", "A felicitation on stage"), G11("speaker", "A speaker on stage")
];
