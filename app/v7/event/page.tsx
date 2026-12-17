import type { Metadata } from "next";
import EventPage from "./EventPage";

const description = "NATHEALTH events by year: annual summits, roundtables, forums and roadshows from 2022 to 2026, with photos from the summit.";
export const metadata: Metadata = { title: "Events", description, openGraph: { title: "Events | NATHEALTH", description, images: ["/images/summit-2025/panel-wide.webp"] } };

export default function Page() {
  return <EventPage />;
}
