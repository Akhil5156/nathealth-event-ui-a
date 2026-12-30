import type { Sponsor } from "../v7/data";

// Partners of the 13th summit (2027), from the partner sheet the user sent on 2026-12-29 ("Our Summit Partners": Platinum, Gold, Silver, Bronze;
// contact Ms Vrinda Chaturvedi at NATHEALTH). Only the companies on that sheet are listed.
// Seven logos are the files already used for the 12th summit (public/images/sponsors). Aster DM Quality Care (Aster, CARE Hospitals, evercare and
// KIMS Health shown together, as on the sheet), Quickclean, Danaher and PharmEasy are cropped from the sheet itself (public/images/partners-13th),
// so they are low resolution: replace them with NATHEALTH's logo files when available.
const S = "/images/sponsors";
const P = "/images/partners-13th";
export const partnerTiers: { tier: string; sponsors: Sponsor[] }[] = [
  { tier: "Platinum", sponsors: [
    { name: "Apollo Hospitals", logo: `${S}/gold-1.png` }, { name: "Polymed", logo: `${S}/gold-8.jpg` },
    { name: "Aster DM Quality Care Limited (Aster, CARE Hospitals, evercare, KIMS Health)", logo: `${P}/aster-dm-quality-care.png` }, { name: "Quickclean Laundry Systems", logo: `${P}/quickclean.png` }
  ] },
  { tier: "Gold", sponsors: [{ name: "Philips", logo: `${S}/gold-7.png` }] },
  { tier: "Silver", sponsors: [
    { name: "Dr Lal PathLabs", logo: `${S}/bronze-4.png` }, { name: "Stryker", logo: `${S}/session-6.png` }, { name: "Fortis", logo: `${S}/bronze-5.png` },
    { name: "Danaher", logo: `${P}/danaher.png` }, { name: "PharmEasy", logo: `${P}/pharmeasy.png` }
  ] },
  { tier: "Bronze", sponsors: [{ name: "P. D. Hinduja Hospital & Medical Research Centre", logo: `${S}/bronze-7.jpeg` }] }
];
